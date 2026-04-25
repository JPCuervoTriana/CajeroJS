function depositar() {
    let monto = parseFloat(document.getElementById("inputDeposito").value);
    let cuenta = document.getElementById("selectCuentaDeposito").value;
    let alerta = document.getElementById("alertaDeposito");

    let resultado = cuenta === "ahorros"
        ? cuentaAhorros.depositar(monto)
        : cuentaCorriente.depositar(monto);

    if (!resultado.ok) {
        alerta.style.display = "block";
        alerta.textContent = resultado.mensaje;
        return;
    }
    actualizarTarjetas();
    alerta.style.display = "block";
    alerta.style.color = "green";
    alerta.textContent = resultado.mensaje;
    document.getElementById("inputDeposito").value = "";
}

function retirar() {
    let monto = parseFloat(document.getElementById("inputRetiro").value);
    let cuenta = document.getElementById("selectCuentaRetiro").value;
    let alerta = document.getElementById("alertaRetiro");

    let resultado = cuenta === "ahorros"
        ? cuentaAhorros.calcularRetiro(monto)
        : cuentaCorriente.calcularRetiro(monto);

    if (!resultado.ok) {
        alerta.style.display = "block";
        alerta.textContent = resultado.mensaje;
        return;
    }
    actualizarTarjetas();
    alerta.style.display = "block";
    alerta.style.color = "green";
    alerta.textContent = resultado.mensaje;
    document.getElementById("inputRetiro").value = "";
}
function formatearMonto(mov) {
    return mov.replace(/\$([\d.,]+)/g, (_, num) => {
        const limpio = parseFloat(num.replace(/\./g, "").replace(",", "."));
        return "$" + limpio.toLocaleString("es-CO");
    });
}
function verMovimientos() {
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";
    let tcActiva = localStorage.getItem("tarjetaCredito_" + usuario) === "activa";

    let movAhorros = cuentaAhorros.getMovimientos();
    let movCorriente = corrienteActiva ? cuentaCorriente.getMovimientos() : [];
    let movTC = tcActiva ? tarjetaCredito.getMovimientos() : [];

    document.getElementById("contenedorMovimientos").innerHTML = `
        <div class="d-flex gap-2 mb-4 flex-wrap">
            <button id="tabAhorros" class="btn btn-verde btn-rounded px-3 py-2 active-sub">
                <i class="fa-solid fa-piggy-bank me-1"></i> Ahorros
            </button>
            ${corrienteActiva ? `
            <button id="tabCorriente" class="btn btn-outline-secondary btn-rounded px-3 py-2">
                <i class="fa-solid fa-building-columns me-1"></i> Corriente
            </button>` : ""}
            ${tcActiva ? `
            <button id="tabTC" class="btn btn-outline-secondary btn-rounded px-3 py-2">
                <i class="fa-solid fa-credit-card me-1"></i> Tarjeta Crédito
            </button>` : ""}
        </div>
        <div id="contenidoMovimientos"></div>
    `;

    function mostrarMovs(lista) {
        let contenido = document.getElementById("contenidoMovimientos");
        if (lista.length === 0) {
            contenido.innerHTML = `<p class="text-muted">Sin movimientos registrados.</p>`;
            return;
        }
        let html = `<ul class="list-group">`;
        lista.forEach(l => {
   
    const esEntrada = /depósito|recibida|activación|traslado desde|pago/i.test(l);

    html += `
        <li class="list-group-item">
            <span class="small fw-bold ${esEntrada ? 'text-success' : 'text-danger'}">
                ${formatearMonto(l)}
            </span>
        </li>`;
});
        html += `</ul>`;
        contenido.innerHTML = html;
    }

    // Mostrar ahorros por defecto
    mostrarMovs(movAhorros);

    // Eventos de las pestañas
    document.getElementById("tabAhorros").addEventListener("click", function () {
        setActiveSub(this);
        mostrarMovs(movAhorros);
    });

    if (corrienteActiva) {
        document.getElementById("tabCorriente").addEventListener("click", function () {
            setActiveSub(this);
            mostrarMovs(movCorriente);
        });
    }

    if (tcActiva) {
        document.getElementById("tabTC").addEventListener("click", function () {
            setActiveSub(this);
            mostrarMovs(movTC);
        });
    }
}

function transferir() {
    let cuentaOrigen = document.getElementById("selectCuentaOrigen").value;
    let destinatario = document.getElementById("inputDestinatario").value.trim();
    let monto = parseFloat(document.getElementById("inputMontoTransferir").value);
    let alerta = document.getElementById("alertaTransferir");

    // Determina la cuenta origen
    let cuentaEmisor = cuentaOrigen === "ahorros" ? cuentaAhorros : cuentaCorriente;
    let saldoActual = cuentaEmisor.getSaldo();

    if (!destinatario) {
        alerta.style.display = "block";
        alerta.textContent = "Ingresa el usuario destinatario.";
        return;
    }

    if (destinatario === usuario) {
        alerta.style.display = "block";
        alerta.textContent = "No puedes transferirte a ti mismo.";
        return;
    }

    if (localStorage.getItem("usuario_" + destinatario) === null) {
        alerta.style.display = "block";
        alerta.textContent = "El usuario destinatario no existe.";
        return;
    }

    if (isNaN(monto) || monto <= 0) {
        alerta.style.display = "block";
        alerta.textContent = "Ingresa un monto válido.";
        return;
    }

    if (monto > saldoActual) {
        alerta.style.display = "block";
        alerta.textContent = "Saldo insuficiente. Tu saldo es $" + 
            saldoActual.toLocaleString("es-CO");
        return;
    }

    // Transferencia — siempre llega a ahorros del destinatario
    let cuentaDestinatario = new CuentaAhorros(destinatario);
    cuentaEmisor.setSaldo(saldoActual - monto);
    cuentaEmisor.guardarMovimiento("Transferencia enviada a " + destinatario + 
        ": $" + monto + " desde " + (cuentaOrigen === "ahorros" ? "Ahorros" : "Corriente"));
    cuentaDestinatario.setSaldo(cuentaDestinatario.getSaldo() + monto);
    cuentaDestinatario.guardarMovimiento("Transferencia recibida de " + usuario + 
        ": $" + monto);

    actualizarTarjetas();
  
alerta.style.display = "block";
alerta.style.color = "green";
alerta.textContent = "Transferencia exitosa. Nuevo saldo: $" + 
    formatPesos(cuentaEmisor.getSaldo());
document.getElementById("inputMontoTransferir").value = "";
document.getElementById("inputDestinatario").value = "";
}

function renderizarFormularioTransferencia(tipo) {
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";
    let zona = document.getElementById("zonaTransferencia");

    if (tipo === "externo") {
        zona.innerHTML = `
            <label class="form-label">Cuenta origen</label>
            <select id="selectCuentaOrigen" class="form-select mb-3">
                <option value="ahorros">Cuenta Ahorros 
                    ($${cuentaAhorros.getSaldo().toLocaleString("es-CO")})</option>
                ${corrienteActiva ? `
                <option value="corriente">Cuenta Corriente 
                    ($${cuentaCorriente.getSaldo().toLocaleString("es-CO")})</option>` : ""}
            </select>
            <input type="text" id="inputDestinatario" class="form-control mb-3" 
                placeholder="Usuario destinatario">
            <input type="number" id="inputMontoTransferir" class="form-control mb-3" 
                placeholder="Monto a transferir">
            <div id="alertaTransferir" style="display:none; color:red;" class="mb-2"></div>
            <button id="btnTransferir" class="btn btn-verde btn-rounded w-100 py-2 fw-bold">
                Transferir
            </button>
        `;
        document.getElementById("btnTransferir").addEventListener("click", transferir);

    } else {
        zona.innerHTML = `
            <label class="form-label">Desde</label>
            <select id="selectOrigenInterno" class="form-select mb-3">
                <option value="ahorros">Cuenta Ahorros 
                    ($${cuentaAhorros.getSaldo().toLocaleString("es-CO")})</option>
                <option value="corriente">Cuenta Corriente 
                    ($${cuentaCorriente.getSaldo().toLocaleString("es-CO")})</option>
            </select>
            <label class="form-label">Hacia</label>
            <select id="selectDestinoInterno" class="form-select mb-3">
                <option value="corriente">Cuenta Corriente</option>
                <option value="ahorros">Cuenta Ahorros</option>
            </select>
            <input type="number" id="inputMontoInterno" class="form-control mb-3" 
                placeholder="Monto a trasladar">
            <div id="alertaInterno" style="display:none; color:red;" class="mb-2"></div>
            <button id="btnTransferirInterno" class="btn btn-verde btn-rounded w-100 py-2 fw-bold">
                Trasladar
            </button>
        `;
        document.getElementById("btnTransferirInterno").addEventListener("click", trasladarInterno);
    }
}

function trasladarInterno() {
    let origen = document.getElementById("selectOrigenInterno").value;
    let destino = document.getElementById("selectDestinoInterno").value;
    let monto = parseFloat(document.getElementById("inputMontoInterno").value);
    let alerta = document.getElementById("alertaInterno");

    if (origen === destino) {
        alerta.style.display = "block";
        alerta.textContent = "La cuenta origen y destino no pueden ser la misma.";
        return;
    }

    if (isNaN(monto) || monto <= 0) {
        alerta.style.display = "block";
        alerta.textContent = "Ingresa un monto válido.";
        return;
    }

    let cuentaOrigen = origen === "ahorros" ? cuentaAhorros : cuentaCorriente;
    let cuentaDestino = destino === "ahorros" ? cuentaAhorros : cuentaCorriente;
    let saldoActual = cuentaOrigen.getSaldo();

    if (monto > saldoActual) {
        alerta.style.display = "block";
        alerta.textContent = "Saldo insuficiente. Tu saldo es $" + 
            saldoActual.toLocaleString("es-CO");
        return;
    }

    cuentaOrigen.setSaldo(saldoActual - monto);
    cuentaOrigen.guardarMovimiento("Traslado a " + 
        (destino === "ahorros" ? "Ahorros" : "Corriente") + ": $" + monto);
    cuentaDestino.setSaldo(cuentaDestino.getSaldo() + monto);
    cuentaDestino.guardarMovimiento("Traslado desde " + 
        (origen === "ahorros" ? "Ahorros" : "Corriente") + ": $" + monto);

    actualizarTarjetas();
alerta.style.display = "block";
alerta.style.color = "green";
alerta.textContent = "Traslado exitoso. Nuevo saldo " + 
    (origen === "ahorros" ? "Ahorros" : "Corriente") + 
    ": $" + formatPesos(cuentaOrigen.getSaldo());
document.getElementById("inputMontoInterno").value = "";
}