function renderizarSaludoYSaldo() {
    const usr = localStorage.getItem("userLogin");
    if (!usr) return;

    const nombre = localStorage.getItem("nombre_" + usr) || usr;

    const elSaludo = document.getElementById("saludoNombre");
    if (elSaludo) elSaludo.textContent = nombre.split(" ").slice(0, 2).join(" ");

    const elNombreCompleto = document.getElementById("userNombreCompleto");
    if (elNombreCompleto) elNombreCompleto.textContent = nombre;

    const elUsuarioLabel = document.getElementById("userUsuarioLabel");
    if (elUsuarioLabel) elUsuarioLabel.textContent = "@" + usr;

    const elSidebarNombre = document.getElementById("userName");
    if (elSidebarNombre) elSidebarNombre.textContent = nombre;
}

function formatearMonto(mov) {
    return mov.replace(/\$([\d.,]+)/g, (_, num) => {
        const limpio = parseFloat(num.replace(/\./g, "").replace(",", "."));
        return "$" + limpio.toLocaleString("es-CO");
    });
}

function mostrarMovimientosAlInicio() {
    if (!zonaDinamica) return;

    const movimientos = [
        ...cuentaAhorros.getMovimientos(),
        ...cuentaCorriente.getMovimientos(),
        ...tarjetaCredito.getMovimientos()
    ];

    if (movimientos.length === 0) {
        zonaDinamica.innerHTML = `
            <div class="text-center py-5">
                <p class="text-muted">Bienvenido. Aún no tienes movimientos registrados.</p>
            </div>`;
        return;
    }

    movimientos.sort((a, b) => b.localeCompare(a));
    const ultimosCinco = movimientos.slice(0, 5);

    let html = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 600px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-clock-rotate-left me-2"></i> Actividad Reciente
                </div>
                <div class="list-group list-group-flush">`;

    ultimosCinco.forEach(mov => {
        const esEntrada = /depósito|recibida|activación|traslado desde/i.test(mov);
        const partes = mov.split(" - ");
        const fecha = partes[0];
        const descripcion = partes.slice(1).join(" - ");
        const montoRaw = mov.match(/\$([\d.,]+)/)?.[1] || "0";
        const monto = "$" + parseFloat(montoRaw.replace(/\./g, "").replace(",", "."))
            .toLocaleString("es-CO");

        html += `
            <div class="list-group-item d-flex justify-content-between align-items-center px-3 py-3">
                <div>
                    <div class="fw-bold small">${descripcion}</div>
                    <div class="text-muted" style="font-size: 0.75rem;">${fecha}</div>
                </div>
                <span class="fw-bold ${esEntrada ? 'text-success' : 'text-danger'}">
                    ${esEntrada ? '+' : '-'} ${monto}
                </span>
            </div>`;
    });

    html += `</div></div></div>`;
    zonaDinamica.innerHTML = html;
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

    mostrarMovs(movAhorros);

    document.getElementById("tabAhorros").addEventListener("click", function () {
        setActiveSub(this); mostrarMovs(movAhorros);
    });
    if (corrienteActiva) {
        document.getElementById("tabCorriente").addEventListener("click", function () {
            setActiveSub(this); mostrarMovs(movCorriente);
        });
    }
    if (tcActiva) {
        document.getElementById("tabTC").addEventListener("click", function () {
            setActiveSub(this); mostrarMovs(movTC);
        });
    }
}

setTimeout(mostrarMovimientosAlInicio, 100);
renderizarSaludoYSaldo();