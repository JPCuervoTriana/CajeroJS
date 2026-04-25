const usuario = localStorage.getItem("userLogin");

if (!usuario) {
    window.location.href = "../Iniciarsesion/iniciarsesion.html";
}

const cuentaAhorros = new CuentaAhorros(usuario);
const cuentaCorriente = new CuentaCorriente(usuario);
const tarjetaCredito = new TarjetaCredito(usuario);

const userName = document.getElementById("userName") || { textContent: "" };
const saldoMostrado = document.getElementById("saldoMostrado");
const zonaDinamica = document.getElementById("zonaDinamica");

const linkSaldo = document.getElementById("linkSaldo");
const linkConsignar = document.getElementById("linkConsignar");
const linkRetirar = document.getElementById("linkRetirar");
const linkMovimientos = document.getElementById("linkMovimientos");
const linkTransferir = document.getElementById("linkTransferir");
const linkCerrarSesion = document.getElementById("linkCerrarSesion");
const linkPerfil = document.getElementById("linkPerfil");
const linkTC = document.getElementById("linkTC");

function formatPesos(valor) {
    return Math.round(valor).toLocaleString("es-CO", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function setActiveLink(linkActivo) {
    document.querySelectorAll(".nav-link-custom").forEach(l => l.classList.remove("active"));
    linkActivo.classList.add("active");
}

function setActiveSub(btn) {
    document.querySelectorAll(".active-sub").forEach(b => {
        b.classList.remove("active-sub");
        b.classList.remove("btn-verde");
        b.classList.add("btn-outline-secondary");
    });
    btn.classList.add("active-sub");
    btn.classList.remove("btn-outline-secondary");
    btn.classList.add("btn-verde");
}

function actualizarTarjetas() {
    saldoMostrado.textContent = "$" + cuentaAhorros.getSaldo().toLocaleString("es-CO");
    document.getElementById("saldoAhorrosCard").textContent =
        cuentaAhorros.getSaldo().toLocaleString("es-CO");

    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario);
    let divCorriente = document.getElementById("cardCorriente");
    if (corrienteActiva === "activa") {
        divCorriente.innerHTML = `
            <div class="card-body">
                <div class="text-white-50 text-uppercase small fw-bold mb-1">Cuenta Corriente</div>
                <div class="fs-3 fw-bold mb-2">$${cuentaCorriente.getSaldo().toLocaleString("es-CO")}</div>
                <div class="text-white-50 small">Sobregiro permitido 20%</div>
            </div>`;
    } else {
        divCorriente.innerHTML = `
            <div class="card-body">
                <div class="text-white-50 text-uppercase small fw-bold mb-1">Cuenta Corriente</div>
                <div class="fs-3 fw-bold mb-2">No activa</div>
                <button id="btnActivarCorriente" class="btn btn-sm btn-outline-light btn-rounded w-100 mt-2">
                    Solicitar
                </button>
            </div>`;
        document.getElementById("btnActivarCorriente").addEventListener("click", solicitarCorriente);
    }

    let tcActiva = localStorage.getItem("tarjetaCredito_" + usuario);
    let divTC = document.getElementById("cardTC");
    if (tcActiva === "activa") {
        let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
        tarjetaCredito.cupo = cupoGuardado;
        let disponible = tarjetaCredito.getCupoDisponible();
        let usado = tarjetaCredito.getUsado();
        divTC.innerHTML = `
            <div class="card-body">
                <div class="text-white-50 text-uppercase small fw-bold mb-1">Tarjeta de Crédito</div>
                <div class="fs-3 fw-bold mb-2">$${disponible.toLocaleString("es-CO")}</div>
                <div class="text-white-50 small">
                    Cupo: $${cupoGuardado.toLocaleString("es-CO")} • Usado: $${usado.toLocaleString("es-CO")}
                </div>
            </div>`;
    } else {
        divTC.innerHTML = `
            <div class="card-body">
                <div class="text-white-50 text-uppercase small fw-bold mb-1">Tarjeta de Crédito</div>
                <div class="fs-3 fw-bold mb-2">No activa</div>
                <button id="btnActivarTC" class="btn btn-sm btn-outline-light btn-rounded w-100 mt-2">
                    Solicitar
                </button>
            </div>`;
        document.getElementById("btnActivarTC").addEventListener("click", solicitarTC);
    }
    
}
actualizarTarjetas();