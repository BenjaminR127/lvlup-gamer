const productos = [
  // Juegos de mesa
  { id: 1, nombre: "Catan", precio: 29990, categoria: "juegos", img: "imgs/catan.jpg" },
  { id: 2, nombre: "Carcassonne", precio: 24990, categoria: "juegos", img: "imgs/carcassonne.jpg" },

  // Accesorios
  { id: 3, nombre: "Auriculares HyperX Cloud II", precio: 79990, categoria: "accesorios", img: "imgs/hyperx.jpg" },
  { id: 4, nombre: "Control Xbox Series X", precio: 59990, categoria: "accesorios", img: "imgs/xbox-controller.jpg" },

  // Consolas
  { id: 5, nombre: "PlayStation 5", precio: 549990, categoria: "consolas", img: "imgs/ps5.jpg" },
  { id: 6, nombre: "Nintendo Switch OLED", precio: 349990, categoria: "consolas", img: "imgs/switch.jpg" },

  // Computadores Gamers
  { id: 7, nombre: "PC Gamer ASUS ROG Strix", precio: 1299990, categoria: "computadores", img: "imgs/pc-asus.jpg" },
  { id: 8, nombre: "PC Gamer MSI Trident 3", precio: 1099990, categoria: "computadores", img: "imgs/pc-msi.jpg" },

  // Sillas Gamers
  { id: 9, nombre: "Silla Gamer Secretlab Titan", precio: 349990, categoria: "sillas", img: "imgs/secretlab.jpg" },
  { id: 10, nombre: "Silla Gamer Cougar Armor", precio: 299990, categoria: "sillas", img: "imgs/cougar.jpg" },

  // Mouse
  { id: 11, nombre: "Mouse Logitech G502 Hero", precio: 49990, categoria: "mouse", img: "imgs/logitech-g502.jpg" },
  { id: 12, nombre: "Mouse Razer DeathAdder V2", precio: 59990, categoria: "mouse", img: "imgs/razer-deathadder.jpg" },

  // Mousepad
  { id: 13, nombre: "Mousepad Razer Goliathus Extended", precio: 29990, categoria: "mousepad", img: "imgs/razer-goliathus.jpg" },
  { id: 14, nombre: "Mousepad Logitech G840 XL", precio: 39990, categoria: "mousepad", img: "imgs/logitech-g840.jpg" },

  // Poleras Personalizadas
  { id: 15, nombre: "Polera Gamer 'Level-Up'", precio: 14990, categoria: "poleras", img: "imgs/polera-levelup.jpg" },
  { id: 16, nombre: "Polera Gamer Retro NES", precio: 15990, categoria: "poleras", img: "imgs/polera-nes.jpg" },

  // Polerones Gamers
  { id: 17, nombre: "Polerón Gamer Overwatch", precio: 24990, categoria: "polerones", img: "imgs/poleron-overwatch.jpg" },
  { id: 18, nombre: "Polerón Gamer League of Legends", precio: 26990, categoria: "polerones", img: "imgs/poleron-lol.jpg" },

  // Servicio Técnico
  { id: 19, nombre: "Reparación de Consolas", precio: 39990, categoria: "servicio", img: "imgs/repair-console.jpg" },
  { id: 20, nombre: "Armado de PC Gamer", precio: 49990, categoria: "servicio", img: "imgs/repair-pc.jpg" }
];


function mostrarProductos(categoria = "all") {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  let filtrados = categoria === "all" ? productos : productos.filter(p => p.categoria === categoria);
  filtrados.forEach(p => {
    contenedor.innerHTML += `
      <div class="card">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
        <button onclick="agregarAlCarrito(${p.id})">Agregar al carrito</button>
      </div>
    `;
  });
}

document.getElementById("categoriaSelect").addEventListener("change", (e) => {
  mostrarProductos(e.target.value);
});

mostrarProductos();

function agregarAlCarrito(id) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let producto = productos.find(p => p.id === id);
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert("Producto agregado al carrito");
}
