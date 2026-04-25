let attempts = 0;
let block = false;

const btnIngresar = document.getElementById("btnIngresar");
const inputUsuario = document.getElementById("inputUsuario");
const inputPassword = document.getElementById("inputPassword");
const alertaError = document.getElementById("alertaError");
const alertaIntentos = document.getElementById("alertaIntentos");
const textoIntentos = document.getElementById("textoIntentos");
const dot1 = document.getElementById("dot1");
const dot2 = document.getElementById("dot2");
const dot3 = document.getElementById("dot3");

alertaError.style.display = "none";
alertaIntentos.style.display = "none";

btnIngresar.addEventListener("click", function () {
    login();
});

function actualizarDots() {
    const todosLosDots = [dot1, dot2, dot3];
    let restantes = 3 - attempts;

    alertaIntentos.style.display = "block";
    textoIntentos.textContent = restantes;

    todosLosDots.forEach((dot, index) => {
        if (index < restantes) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

function login() {

    if (block) {
        alertaError.style.display = "block";
        alertaError.textContent = "Cuenta bloqueada. Intente más tarde.";
        return;
    }

    let usuario = inputUsuario.value.trim();
    let password = inputPassword.value.trim();

    if (usuario === "" || password === "") {
        alertaError.style.display = "block";
        alertaError.textContent = "No puede dejar campos vacíos.";
        return;
    }

    // Usamos la clase Cliente
    let cliente = new Cliente(usuario, password);

    if (cliente.login()) {
        cliente.iniciarSesion();
        attempts = 0;
        window.location.href = "../Panel/panelcajero.html";
        return;
    }

    attempts++;
    actualizarDots();

    if (attempts >= 3) {
        block = true;
        alertaError.style.display = "block";
        alertaError.textContent = "Cuenta bloqueada por 3 intentos fallidos.";
        btnIngresar.disabled = true;
        return;
    }

    alertaError.style.display = "block";
    alertaError.textContent = "Usuario o contraseña incorrectos.";
}