const btnRegistrarse = document.getElementById("btnRegistrarse");
const inputIdentificacion = document.getElementById("inputIdentificacion");
const inputNombre = document.getElementById("inputNombre");
const inputCelular = document.getElementById("inputCelular");
const inputUsuario = document.getElementById("inputUsuario");
const inputPassword = document.getElementById("inputPassword");
const inputConfirmarPassword = document.getElementById("inputConfirmarPassword");
const inputSaldo = document.getElementById("inputSaldo");
const alertaRegistro = document.getElementById("alertaRegistro");



function nextStep(stepNumber) {
    // 1. Ocultar todos los contenedores
    document.querySelectorAll('.step-container').forEach(step => {
        step.classList.remove('active');
    });

    // 2. Mostrar el paso deseado
    document.getElementById('step' + stepNumber).classList.add('active');
}

btnRegistrarse.addEventListener("click", function () {
    registrar();
});

function mostrarAlerta(mensaje, esError = true) {
    alertaRegistro.style.display = "block";
    alertaRegistro.textContent = mensaje;
    alertaRegistro.style.color = esError ? "red" : "green";
}

function registrar() {

    let identificacion = inputIdentificacion.value.trim();
    let nombre = inputNombre.value.trim();
    let celular = inputCelular.value.trim();
    let usuario = inputUsuario.value.trim();
    let password = inputPassword.value.trim();
    let confirmar = inputConfirmarPassword.value.trim();
    let saldo = parseFloat(inputSaldo.value);

    // Validación 1: campos vacíos
    if (identificacion === "" || nombre === "" || celular === "" ||
        usuario === "" || password === "" || confirmar === "" ||
        inputSaldo.value.trim() === "") {
        mostrarAlerta("Todos los campos son requeridos.");
        return;
    }

    // Validación 2: solo números en identificación y celular
    if (isNaN(identificacion)) {
        mostrarAlerta("El número de identificación solo puede contener números.");
        return;
    }

    if (isNaN(celular)) {
        mostrarAlerta("El número de celular solo puede contener números.");
        return;
    }

    // Validación 3: usuario ya existe
    if (Cliente.existe(usuario)) {
        mostrarAlerta("Ese nombre de usuario ya está en uso.");
        return;
    }

    // Validación 4: contraseñas no coinciden
    if (password !== confirmar) {
        mostrarAlerta("Las contraseñas no coinciden.");
        return;
    }

    // Validación 5: saldo inválido
    if (isNaN(saldo) || saldo <= 0) {
        mostrarAlerta("Ingresa un saldo inicial válido mayor a 0.");
        return;
    }

    // Crear el cliente con todos sus datos y registrar
    let cliente = new Cliente(usuario, password, nombre, identificacion, celular);
    cliente.registrar(saldo);

    // Guardar movimiento inicial
    localStorage.setItem("userLogin", usuario);
    guardarMovimiento("ahorros", "Depósito Inicial: $" + saldo);
    localStorage.removeItem("userLogin");

    // ... (dentro de la función registrar, después del registro exitoso)
const formBox = document.querySelector(".form-box");
formBox.innerHTML = `
    <div style="text-align: center; padding: 40px;">
        <i class="fa-solid fa-circle-check" style="font-size: 80px; color: #10b981; margin-bottom: 20px;"></i>
        <h2 style="color: #0f172a;">¡Bienvenido a Mi Plata!</h2>
        <p style="color: #64748b;">Tu cuenta ha sido creada con éxito. Estamos preparando tu panel...</p>
    </div>
`;
    mostrarAlerta("¡Cuenta creada exitosamente! Redirigiendo...", false);
setTimeout(() => {
    window.location.href = "../IniciarSesion/iniciarSesion.html";
}, 3000); // 3 segundos de espera para que vea el éxito



   
}

function guardarMovimiento(producto, texto) {
    let usuario = localStorage.getItem("userLogin");
    let key = "movimientos_" + producto + "_" + usuario;
    let historial = localStorage.getItem(key) || "";
    let fecha = new Date().toLocaleString();
    historial += fecha + " - " + texto + "\n";
    localStorage.setItem(key, historial);
}
function nextStep(stepNumber) {
    // Obtenemos el paso actual (el que queremos dejar atrás)
    const currentStep = stepNumber - 1;

    // --- VALIDACIÓN DEL PASO 1 ---
    if (currentStep === 1) {
        const id = document.getElementById("inputIdentificacion").value.trim();
        const nombre = document.getElementById("inputNombre").value.trim();
        
        if (id === "" || nombre === "") {
            mostrarAlerta("Por favor, completa tu identificación y nombre para continuar.");
            return; // Bloquea el avance
        }
        if (isNaN(id)) {
            mostrarAlerta("La identificación debe ser numérica.");
            return;
        }
    }

    // --- VALIDACIÓN DEL PASO 2 ---
    if (currentStep === 2) {
        const celular = document.getElementById("inputCelular").value.trim();
        const usuario = document.getElementById("inputUsuario").value.trim();
        const pass = document.getElementById("inputPassword").value.trim();
        const conf = document.getElementById("inputConfirmarPassword").value.trim();

        if (celular === "" || usuario === "" || pass === "" || conf === "") {
            mostrarAlerta("Todos los campos de seguridad son obligatorios.");
            return;
        }
        if (pass !== conf) {
            mostrarAlerta("Las contraseñas no coinciden.");
            return;
        }
        // Validación extra: usuario único antes de seguir
        if (Cliente.existe(usuario)) {
            mostrarAlerta("Ese nombre de usuario ya está en uso.");
            return;
        }
    }

    // --- SI TODO ESTÁ BIEN, CAMBIAMOS DE PASO ---
    alertaRegistro.style.display = "none";

    document.querySelectorAll('.step-container').forEach(step => {
        step.classList.remove('active');
    });

    const nextStepEl = document.getElementById('step' + stepNumber);
    if (nextStepEl) {
        nextStepEl.classList.add('active');
    }
}