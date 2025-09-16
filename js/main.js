const productos = [
  { id: 1, nombre: "Catan", precio: 29990, categoria: "juegos" },
  { id: 2, nombre: "PlayStation 5", precio: 549990, categoria: "consolas" },
  { id: 3, nombre: "Silla Gamer Secretlab", precio: 349990, categoria: "sillas" },
  { id: 4, nombre: "Auriculares HyperX", precio: 79990, categoria: "accesorios" }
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
