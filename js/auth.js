document.getElementById("registroForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let email = document.getElementById("email").value;
  let edad = parseInt(document.getElementById("edad").value);
  let password = document.getElementById("password").value;

  if (edad < 18) {
    alert("Debes ser mayor de 18 años para registrarte.");
    return;
  }

  let usuario = { nombre, email, edad, password };
  localStorage.setItem("usuario", JSON.stringify(usuario));
  alert("Registro exitoso!");
  window.location.href = "login.html";
});

document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  let email = document.getElementById("emailLogin").value;
  let password = document.getElementById("passwordLogin").value;

  let usuario = JSON.parse(localStorage.getItem("usuario"));
  if (usuario && usuario.email === email && usuario.password === password) {
    localStorage.setItem("logeado", "true");
    alert("Bienvenido " + usuario.nombre);
    window.location.href = "index.html";
  } else {
    alert("Correo o contraseña incorrectos");
  }
});

function cerrarSesion() {
  localStorage.removeItem("logeado");
  window.location.href = "login.html";
}

if (document.getElementById("perfilInfo")) {
  let usuario = JSON.parse(localStorage.getItem("usuario"));
  if (usuario) {
    document.getElementById("perfilInfo").textContent = 
      `Nombre: ${usuario.nombre}, Email: ${usuario.email}, Edad: ${usuario.edad}`;
  }
}
