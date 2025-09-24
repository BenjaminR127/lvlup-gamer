function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let usuario = JSON.parse(localStorage.getItem("usuario"));
  let contenedor = document.getElementById("carrito");
  let total = 0;

  contenedor.innerHTML = "";
  carrito.forEach((p, i) => {
    total += p.precio;
    contenedor.innerHTML += `
      <p>${p.nombre} - $${p.precio.toLocaleString()}
      <button onclick="eliminar(${i})">❌</button></p>
    `;
  });

  // Descuento DUOC
  let descuento = 0;
  if (usuario && usuario.email.endsWith("@duoc.cl")) {
    descuento = total * 0.2;
    document.getElementById("descuento").textContent =
      "Descuento DUOC (20%): -$" + descuento.toLocaleString();
  } else {
    document.getElementById("descuento").textContent = "";
  }

  let totalFinal = total - descuento;
  document.getElementById("total").textContent = "Total a pagar: $" + totalFinal.toLocaleString();
}

function eliminar(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito.length === 0) {
    alert("Tu carrito está vacío 😅");
    return;
  }

  let usuario = JSON.parse(localStorage.getItem("usuario"));
  let total = carrito.reduce((acc, p) => acc + p.precio, 0);
  let descuento = (usuario && usuario.email.endsWith("@duoc.cl")) ? total * 0.2 : 0;
  let totalFinal = total - descuento;

  alert("✅ Compra realizada con éxito\nTotal pagado: $" + totalFinal.toLocaleString());

  localStorage.removeItem("carrito"); 
  mostrarCarrito(); 
}


mostrarCarrito();
