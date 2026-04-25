linkSaldo.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkSaldo);
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 500px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-wallet me-2"></i> Mi Saldo
                </div>
                <div class="card-body p-4">
                    <div class="d-flex justify-content-between py-2 border-bottom">
                        <span class="text-muted">Cuenta Ahorros</span>
                        <span class="fw-bold text-success">$${formatPesos(cuentaAhorros.getSaldo())}</span>
                    </div>
                    ${localStorage.getItem("cuentaCorriente_" + usuario) === "activa" ? `
                    <div class="d-flex justify-content-between py-2 border-bottom">
                        <span class="text-muted">Cuenta Corriente</span>
                        <span class="fw-bold text-success">$${formatPesos(cuentaCorriente.getSaldo())}</span>
                    </div>` : ""}
                    ${localStorage.getItem("tarjetaCredito_" + usuario) === "activa" ? `
                    <div class="d-flex justify-content-between py-2">
                        <span class="text-muted">TC Disponible</span>
                        <span class="fw-bold text-success">$${formatPesos(tarjetaCredito.getCupoDisponible())}</span>
                    </div>` : ""}
                </div>
            </div>
        </div>
    `;
});

linkConsignar.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkConsignar);
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 480px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-circle-arrow-up me-2"></i> Consignar dinero
                </div>
                <div class="card-body p-4">
                    <label class="form-label fw-bold small">Cuenta destino</label>
                    <select id="selectCuentaDeposito" class="form-select mb-3">
                        <option value="ahorros">Cuenta Ahorros</option>
                        ${corrienteActiva ? `<option value="corriente">Cuenta Corriente</option>` : ""}
                    </select>
                    <label class="form-label fw-bold small">Monto a depositar</label>
                    <input type="number" id="inputDeposito" class="form-control mb-3" placeholder="Ej: 100.000">
                    <div id="alertaDeposito" style="display:none; color:red;" class="mb-2 small"></div>
                    <button id="btnDepositar" class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm">
                        Confirmar Depósito
                    </button>
                </div>
            </div>
        </div>
    `;
    document.getElementById("btnDepositar").addEventListener("click", depositar);
});

linkRetirar.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkRetirar);
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 480px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-circle-arrow-down me-2"></i> Retirar dinero
                </div>
                <div class="card-body p-4">
                    <label class="form-label fw-bold small">Cuenta origen</label>
                    <select id="selectCuentaRetiro" class="form-select mb-3">
                        <option value="ahorros">Cuenta Ahorros</option>
                        ${corrienteActiva ? `<option value="corriente">Cuenta Corriente</option>` : ""}
                    </select>
                    <label class="form-label fw-bold small">Monto a retirar</label>
                    <input type="number" id="inputRetiro" class="form-control mb-3" placeholder="Ej: 50.000">
                    <div id="alertaRetiro" style="display:none; color:red;" class="mb-2 small"></div>
                    <button id="btnRetirar" class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm">
                        Confirmar Retiro
                    </button>
                </div>
            </div>
        </div>
    `;
    document.getElementById("btnRetirar").addEventListener("click", retirar);
});

linkMovimientos.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkMovimientos);
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 600px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-list-ul me-2"></i> Movimientos
                </div>
                <div class="card-body p-4" id="contenedorMovimientos"></div>
            </div>
        </div>
    `;
    verMovimientos();
});

linkTransferir.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkTransferir);
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 500px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-money-bill-transfer me-2"></i> Transferir dinero
                </div>
                <div class="card-body p-4">
                    <label class="form-label fw-bold small">Tipo de transferencia</label>
                    <select id="selectTipoTransferencia" class="form-select mb-4">
                        <option value="externo">A otro usuario</option>
                        ${corrienteActiva ? `<option value="interno">Entre mis cuentas</option>` : ""}
                    </select>
                    <div id="zonaTransferencia"></div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("selectTipoTransferencia").addEventListener("change", function () {
        renderizarFormularioTransferencia(this.value);
    });
    renderizarFormularioTransferencia("externo");
});

linkTC.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkTC);
    let tcActiva = localStorage.getItem("tarjetaCredito_" + usuario) === "activa";

    if (!tcActiva) {
        zonaDinamica.innerHTML = `
            <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 480px;">
                <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                    <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                        <i class="fa-solid fa-credit-card me-2"></i> Tarjeta de Crédito
                    </div>
                    <div class="card-body p-4 text-center">
                        <i class="fa-solid fa-credit-card fa-3x mb-3 text-muted opacity-50"></i>
                        <p class="text-muted">Aún no cuentas con una tarjeta de crédito activa.</p>
                        <button id="btnSolicitarTC" class="btn btn-verde btn-rounded py-2 fw-bold w-100 shadow-sm">
                            Solicitar mi tarjeta ahora
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById("btnSolicitarTC").addEventListener("click", solicitarTC);
        return;
    }

    let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
    tarjetaCredito.cupo = cupoGuardado;
    let disponible = tarjetaCredito.getCupoDisponible();
    let usado = tarjetaCredito.getUsado();

    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 700px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-credit-card me-2"></i> Gestión de Tarjeta de Crédito
                </div>
                <div class="card-body p-4">
                    <div class="row g-3 mb-4">
                        <div class="col-md-4">
                            <div class="p-3 rounded bg-light text-center border-0 shadow-sm">
                                <p class="text-muted small mb-1">Cupo total</p>
                                <p class="fw-bold mb-0 text-dark" id="resumenCupoTotal">$${cupoGuardado.toLocaleString("es-CO")}</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="p-3 rounded bg-light text-center border-0 shadow-sm">
                                <p class="text-muted small mb-1">Usado</p>
                                <p class="fw-bold mb-0 text-danger" id="resumenUsado">$${usado.toLocaleString("es-CO")}</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="p-3 rounded bg-light text-center border-0 shadow-sm">
                                <p class="text-muted small mb-1">Disponible</p>
                                <p class="fw-bold mb-0 text-success" id="resumenDisponible">$${disponible.toLocaleString("es-CO")}</p>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex gap-2 mb-4 flex-wrap justify-content-center">
                        <button id="btnSubSaldo" class="btn btn-sm btn-verde btn-rounded px-3 active-sub">Saldo pendiente</button>
                        <button id="btnSubCompra" class="btn btn-sm btn-outline-secondary btn-rounded px-3">Realizar compra</button>
                        <button id="btnSubPagar" class="btn btn-sm btn-outline-secondary btn-rounded px-3">Pagar cuotas</button>
                        <button id="btnSubMovimientos" class="btn btn-sm btn-outline-secondary btn-rounded px-3">Movimientos</button>
                    </div>
                    <div id="subZonaTC" class="p-3 bg-light rounded" style="min-height: 200px;"></div>
                </div>
            </div>
        </div>
    `;

    mostrarSaldoTC();
    document.getElementById("btnSubSaldo").addEventListener("click", function () { setActiveSub(this); mostrarSaldoTC(); });
    document.getElementById("btnSubCompra").addEventListener("click", function () { setActiveSub(this); mostrarCompraTC(); });
    document.getElementById("btnSubPagar").addEventListener("click", function () { setActiveSub(this); mostrarPagosTC(); });
    document.getElementById("btnSubMovimientos").addEventListener("click", function () { setActiveSub(this); mostrarMovimientosTC(); });
});

linkCerrarSesion.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("userLogin");
    window.location.href = "../index.html";
});

linkPerfil.addEventListener("click", function (e) {
    e.preventDefault();
    setActiveLink(linkPerfil);
    let nombre = localStorage.getItem("nombre_" + usuario) || "";
    let celular = localStorage.getItem("celular_" + usuario) || "";
    let identificacion = localStorage.getItem("identificacion_" + usuario) || "";

    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 700px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-user-gear me-2"></i> Perfil y Seguridad
                </div>
                <div class="card-body p-4">
                    <div class="row g-4">
                        <div class="col-md-6">
                            <p class="fw-bold mb-3">Editar perfil</p>
                            <div class="mb-3">
                                <label class="form-label">Nombre completo</label>
                                <input type="text" id="perfilNombre" class="form-control" value="${nombre}">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Número de identificación</label>
                                <input type="text" id="perfilIdentificacion" class="form-control" value="${identificacion}">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Número de celular</label>
                                <input type="tel" id="perfilCelular" class="form-control" value="${celular}">
                            </div>
                            <div id="alertaPerfil" style="display:none;" class="mb-2"></div>
                            <button id="btnGuardarPerfil" class="btn btn-verde btn-rounded w-100 py-2 fw-bold">
                                Guardar cambios
                            </button>
                        </div>
                        <div class="col-md-6">
                            <p class="fw-bold mb-3">Cambio de contraseña</p>
                            <div class="mb-3">
                                <label class="form-label">Contraseña actual</label>
                                <input type="password" id="passActual" class="form-control">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Nueva contraseña</label>
                                <input type="password" id="passNueva" class="form-control">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Confirmar nueva contraseña</label>
                                <input type="password" id="passConfirmar" class="form-control">
                            </div>
                            <div id="alertaPassword" style="display:none;" class="mb-2"></div>
                            <button id="btnCambiarPassword" class="btn btn-verde btn-rounded w-100 py-2 fw-bold">
                                Cambiar contraseña
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById("btnGuardarPerfil").addEventListener("click", function () {
        let nuevoNombre = document.getElementById("perfilNombre").value.trim();
        let nuevaIdentificacion = document.getElementById("perfilIdentificacion").value.trim();
        let nuevoCelular = document.getElementById("perfilCelular").value.trim();
        let alerta = document.getElementById("alertaPerfil");

        if (!nuevoNombre || !nuevaIdentificacion || !nuevoCelular) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "Todos los campos son requeridos.";
            return;
        }

        localStorage.setItem("nombre_" + usuario, nuevoNombre);
        localStorage.setItem("identificacion_" + usuario, nuevaIdentificacion);
        localStorage.setItem("celular_" + usuario, nuevoCelular);

        const elUserName = document.getElementById("userName");
        if (elUserName) elUserName.textContent = nuevoNombre;
        const elSaludo = document.getElementById("saludoNombre");
        if (elSaludo) elSaludo.textContent = nuevoNombre.split(" ").slice(0, 2).join(" ");
        const elNombreCompleto = document.getElementById("userNombreCompleto");
        if (elNombreCompleto) elNombreCompleto.textContent = nuevoNombre;

        alerta.style.display = "block";
        alerta.style.color = "green";
        alerta.textContent = "Perfil actualizado correctamente.";
    });

    document.getElementById("btnCambiarPassword").addEventListener("click", function () {
        let actual = document.getElementById("passActual").value.trim();
        let nueva = document.getElementById("passNueva").value.trim();
        let confirmar = document.getElementById("passConfirmar").value.trim();
        let alerta = document.getElementById("alertaPassword");

        if (!actual || !nueva || !confirmar) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "Todos los campos son requeridos.";
            return;
        }
        if (actual !== localStorage.getItem("password_" + usuario)) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "La contraseña actual es incorrecta.";
            return;
        }
        if (nueva !== confirmar) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "Las contraseñas no coinciden.";
            return;
        }
        if (nueva.length < 4) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "Mínimo 4 caracteres.";
            return;
        }

        localStorage.setItem("password_" + usuario, nueva);
        alerta.style.display = "block";
        alerta.style.color = "green";
        alerta.textContent = "Contraseña cambiada correctamente.";
        document.getElementById("passActual").value = "";
        document.getElementById("passNueva").value = "";
        document.getElementById("passConfirmar").value = "";
    });
});