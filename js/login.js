// Array de usuarios válidos (se podría expandir desde un JSON o API simulada)
const usuarios = [
  { username: "juan", password: "1234" },
  { username: "maria", password: "abcd" },
  { username: "pedro", password: "qwerty" }
];

// Referencias DOM
const form = document.getElementById("loginForm");
const btnLogin = document.getElementById("loginBtn");
const divMensaje = document.getElementById("mensaje");
const divUsuarioActivo = document.getElementById("usuarioActivo");

// Mostrar mensaje en el DOM
function mostrarMensaje(texto, tipo = "error") {
  divMensaje.textContent = texto;
  divMensaje.className = `mensaje ${tipo}`;
}

// Guardar usuario en localStorage
function guardarUsuario(usuario) {
  localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
}

// Mostrar usuario guardado
function mostrarUsuarioActivo() {
  const usuarioGuardado = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (usuarioGuardado) {
    divUsuarioActivo.innerHTML = `Usuario logueado: <b>${usuarioGuardado.username}</b>`;
  }
}

// Evento de login
btnLogin.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    mostrarMensaje("Por favor, completa todos los campos", "error");
    return;
  }

  // Validación con filter (función de orden superior)
  const usuarioValido = usuarios.filter(u => u.username === username && u.password === password);

  if (usuarioValido.length > 0) {
    guardarUsuario(usuarioValido[0]);
    mostrarMensaje("¡Login exitoso!", "exito");
    mostrarUsuarioActivo();
  } else {
    mostrarMensaje("Usuario o contraseña incorrectos", "error");
  }
});

// Mostrar usuario guardado al cargar la página
document.addEventListener("DOMContentLoaded", mostrarUsuarioActivo);
