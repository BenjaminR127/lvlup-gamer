function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let contenedor = document.getElementById("carrito");
  let total = 0;
  contenedor.innerHTML = "";
  carrito.forEach((p, i) => {
    total += p.precio;
    contenedor.innerHTML += `<p>${p.nombre} - $${p.precio} 
      <button onclick="eliminar(${i})">❌</button></p>`;
  });
  document.getElementById("total").textContent = "Total: $" + total;
}

function eliminar(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function vaciarCarrito() {
  localStorage.removeItem("carrito");
  mostrarCarrito();
}

mostrarCarrito();
