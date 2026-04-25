function solicitarTC() {
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 560px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-credit-card me-2"></i> Solicitar Tarjeta de Crédito
                </div>
                <div class="card-body p-4">
                    <p class="text-muted small mb-3">Selecciona el cupo que deseas para tu tarjeta:</p>

                    <div class="d-flex flex-column gap-3 mb-4">

                        <div class="cupo-opcion d-flex align-items-center justify-content-between px-4 py-3 rounded-3 border-2 border"
                            data-cupo="1000000" style="cursor:pointer; transition: all 0.2s;">
                            <div class="d-flex align-items-center gap-3">
                                <i class="fa-solid fa-credit-card fa-lg text-muted"></i>
                                <div>
                                    <p class="fw-bold mb-0">$1.000.000</p>
                                    <p class="text-muted small mb-0">Cupo básico</p>
                                </div>
                            </div>
                            <i class="fa-solid fa-circle check-icon" style="color:#dee2e6; font-size:1.2rem;"></i>
                        </div>

                        <div class="cupo-opcion d-flex align-items-center justify-content-between px-4 py-3 rounded-3 border-2 border"
                            data-cupo="2000000" style="cursor:pointer; transition: all 0.2s;">
                            <div class="d-flex align-items-center gap-3">
                                <i class="fa-solid fa-credit-card fa-lg text-muted"></i>
                                <div>
                                    <p class="fw-bold mb-0">$2.000.000</p>
                                    <p class="text-muted small mb-0">Cupo intermedio</p>
                                </div>
                            </div>
                            <i class="fa-solid fa-circle check-icon" style="color:#dee2e6; font-size:1.2rem;"></i>
                        </div>

                        <div class="cupo-opcion d-flex align-items-center justify-content-between px-4 py-3 rounded-3 border-2 border"
                            data-cupo="3000000" style="cursor:pointer; transition: all 0.2s;">
                            <div class="d-flex align-items-center gap-3">
                                <i class="fa-solid fa-credit-card fa-lg text-muted"></i>
                                <div>
                                    <p class="fw-bold mb-0">$3.000.000</p>
                                    <p class="text-muted small mb-0">Cupo premium</p>
                                </div>
                            </div>
                            <i class="fa-solid fa-circle check-icon" style="color:#dee2e6; font-size:1.2rem;"></i>
                        </div>

                    </div>

                    <div id="alertaCupo" style="display:none; color:red;" class="mb-3 small"></div>

                    <button id="btnConfirmarTC"
                        class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm"
                        style="opacity:0.45; cursor:not-allowed;"
                        disabled>
                        <i class="fa-solid fa-check me-2"></i> Selecciona un cupo
                    </button>
                </div>
            </div>
        </div>
    `;

    let cupoSeleccionado = null;

    document.querySelectorAll(".cupo-opcion").forEach(function (div) {
        div.addEventListener("click", function () {
            document.querySelectorAll(".cupo-opcion").forEach(d => {
                d.style.background = "";
                d.style.borderColor = "#dee2e6";
                d.querySelector(".fa-credit-card").style.color = "";
                d.querySelector(".fw-bold").style.color = "";
                d.querySelector(".small").style.color = "";
                d.querySelector(".check-icon").style.color = "#dee2e6";
            });

            this.style.background = "linear-gradient(135deg, #06b6d4, #0891b2)";
            this.style.borderColor = "#0891b2";
            this.querySelector(".fa-credit-card").style.color = "white";
            this.querySelector(".fw-bold").style.color = "white";
            this.querySelector(".small").style.color = "rgba(255,255,255,0.8)";
            this.querySelector(".check-icon").style.color = "white";

            cupoSeleccionado = parseInt(this.dataset.cupo);

            const btn = document.getElementById("btnConfirmarTC");
            btn.disabled = false;
            btn.style.opacity = "1";
            btn.style.cursor = "pointer";
            btn.style.background = "";
            btn.innerHTML = `<i class="fa-solid fa-check me-2"></i> 
                Confirmar — $${cupoSeleccionado.toLocaleString("es-CO")}`;
        });
    });

    document.getElementById("btnConfirmarTC").addEventListener("click", function () {
        if (!cupoSeleccionado) return;
        localStorage.setItem("tarjetaCredito_" + usuario, "activa");
        localStorage.setItem("cupoTC_" + usuario, cupoSeleccionado);
        localStorage.setItem("usadoTC_" + usuario, 0);
        tarjetaCredito.cupo = cupoSeleccionado;
        tarjetaCredito.guardarMovimiento("Tarjeta de Crédito activada. Cupo: $" +
            cupoSeleccionado.toLocaleString("es-CO"));
        actualizarTarjetas();
        zonaDinamica.innerHTML = `
            <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 480px;">
                <div class="card border-0 shadow-sm overflow-hidden" style="border-radius:15px;">
                    <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                        <i class="fa-solid fa-credit-card me-2"></i> Solicitar Tarjeta de Crédito
                    </div>
                    <div class="card-body p-4 text-center">
                        <i class="fa-solid fa-circle-check fa-3x mb-3" style="color:#0891b2;"></i>
                        <h5 class="fw-bold">¡Tarjeta activada!</h5>
                        <p class="text-muted small">Tu cupo aprobado es de</p>
                        <p class="fw-bold fs-3" style="color:#0891b2;">
                            $${cupoSeleccionado.toLocaleString("es-CO")}
                        </p>
                        <button class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm mt-2"
                            onclick="linkTC.click()">
                            <i class="fa-solid fa-credit-card me-2"></i> Ir a mi tarjeta
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}
function actualizarResumenTC() {
    let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
    tarjetaCredito.cupo = cupoGuardado;
    let disponible = tarjetaCredito.getCupoDisponible();
    let usado = tarjetaCredito.getUsado();

    let elUsado = document.getElementById("resumenUsado");
    let elDisponible = document.getElementById("resumenDisponible");
    let elCupo = document.getElementById("resumenCupoTotal");

    if (elUsado) elUsado.textContent = "$" + formatPesos(usado);
    if (elDisponible) elDisponible.textContent = "$" + formatPesos(disponible);
    if (elCupo) elCupo.textContent = "$" + formatPesos(cupoGuardado);

    actualizarTarjetas();
}
function mostrarSaldoTC() {
    let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
    tarjetaCredito.cupo = cupoGuardado;
    let disponible = tarjetaCredito.getCupoDisponible();
    let usado = tarjetaCredito.getUsado();

    document.getElementById("subZonaTC").innerHTML = `
        <div style="max-width: 480px;">
            <p class="fw-bold mb-3">Saldo pendiente</p>
            <div class="mb-3 p-3 rounded border">
                <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Cupo total</span>
                    <span class="fw-bold text-success">$${cupoGuardado.toLocaleString("es-CO")}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Monto usado</span>
                    <span class="fw-bold text-danger">$${usado.toLocaleString("es-CO")}</span>
                </div>
                <hr class="my-2">
                <div class="d-flex justify-content-between">
                    <span class="text-muted">Disponible para comprar</span>
                    <span class="fw-bold text-success">$${disponible.toLocaleString("es-CO")}</span>
                </div>
            </div>
        </div>
    `;
}

function mostrarCompraTC() {
    document.getElementById("subZonaTC").innerHTML = `
        <div style="max-width: 480px;">
            <p class="fw-bold mb-3">Realizar compra</p>
            <input type="number" id="inputCompra" class="form-control mb-3" 
                placeholder="Valor de la compra">
            <label class="form-label">Número de cuotas</label>
            <select id="selectCuotas" class="form-select mb-3">
                <option value="1">1 cuota (sin interés)</option>
                <option value="2">2 cuotas (sin interés)</option>
                <option value="3">3 cuotas (1.9% mensual)</option>
                <option value="6">6 cuotas (1.9% mensual)</option>
                <option value="7">7 cuotas (2.3% mensual)</option>
                <option value="12">12 cuotas (2.3% mensual)</option>
                <option value="24">24 cuotas (2.3% mensual)</option>
            </select>
            <div id="previsualizacion" style="display:none;" class="p-3 rounded border mb-3">
                <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted small">Cuota mensual</span>
                    <span class="fw-bold small text-danger" id="prevCuota"></span>
                </div>
                <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted small">Total a pagar</span>
                    <span class="fw-bold small text-danger" id="prevTotal"></span>
                </div>
                <div class="d-flex justify-content-between">
                    <span class="text-muted small">Intereses generados</span>
                    <span class="fw-bold small text-danger" id="prevIntereses"></span>
                </div>
            </div>
            <div id="alertaCompra" style="display:none; color:red;" class="mb-2"></div>
            <button id="btnComprar" class="btn btn-verde btn-rounded w-100 py-2 fw-bold">
                Realizar compra
            </button>
        </div>
    `;

    function actualizarPreview() {
        let monto = parseFloat(document.getElementById("inputCompra").value);
        let cuotas = parseInt(document.getElementById("selectCuotas").value);
        let preview = document.getElementById("previsualizacion");

        if (isNaN(monto) || monto <= 0) {
            preview.style.display = "none";
            return;
        }

        let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
        tarjetaCredito.cupo = cupoGuardado;
        let cuotaMensual = Math.round(tarjetaCredito.calcularCuota(monto, cuotas));
        let totalAPagar = Math.round(cuotaMensual * cuotas);
        let intereses = Math.round(totalAPagar - monto);

        document.getElementById("prevCuota").textContent =
            "$" + cuotaMensual.toLocaleString("es-CO") + " × " + cuotas;
        document.getElementById("prevTotal").textContent =
            "$" + totalAPagar.toLocaleString("es-CO");
        document.getElementById("prevIntereses").textContent =
            intereses > 0 ? "$" + intereses.toLocaleString("es-CO") : "Sin intereses";

        preview.style.display = "block";
    }

    document.getElementById("inputCompra").addEventListener("input", actualizarPreview);
    document.getElementById("selectCuotas").addEventListener("change", actualizarPreview);

    document.getElementById("btnComprar").addEventListener("click", function () {
        let monto = parseFloat(document.getElementById("inputCompra").value);
        let cuotas = parseInt(document.getElementById("selectCuotas").value);
        let alerta = document.getElementById("alertaCompra");
        let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + usuario)) || 3000000;
        tarjetaCredito.cupo = cupoGuardado;

        let resultado = tarjetaCredito.comprar(monto, cuotas);

        if (!resultado.ok) {
            alerta.style.display = "block";
            alerta.textContent = resultado.mensaje;
            return;
        }

        actualizarTarjetas();
        actualizarResumenTC();
        alerta.style.display = "none";

        document.getElementById("subZonaTC").innerHTML = `
            <div style="max-width: 480px;">
                <div class="p-3 rounded border">
                    <p class="text-success fw-bold mb-2">¡Compra realizada exitosamente!</p>
                    <div class="d-flex justify-content-between mb-1">
                        <span class="text-muted">Valor compra</span>
                        <span class="fw-bold">$${monto.toLocaleString("es-CO")}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-1">
                        <span class="text-muted">Cuotas</span>
                        <span class="fw-bold">${cuotas}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-1">
                        <span class="text-muted">Cuota mensual</span>
                        <span class="small fw-bold text-danger">
                            $${resultado.cuotaMensual.toLocaleString("es-CO")}
                        </span>
                    </div>
                    <div class="d-flex justify-content-between">
                        <span class="text-muted">Total a pagar</span>
                           <span class="fw-bold text-danger">
                            $${resultado.totalAPagar.toLocaleString("es-CO")}</span>
                    </div>
                </div>
                <button id="btnOtraCompra" class="btn btn-verde btn-rounded w-100 py-2 fw-bold mt-3">
                    Realizar otra compra
                </button>
            </div>
        `;
        document.getElementById("btnOtraCompra").addEventListener("click", mostrarCompraTC);
    });
}

function mostrarMovimientosTC() {
    let movimientos = tarjetaCredito.getMovimientos();
    let html = `
        <div style="max-width: 680px;">
            <p class="fw-bold mb-3">Movimientos de Tarjeta de Crédito</p>
            <ul class="list-group">
    `;
    movimientos.length > 0
        ? movimientos.forEach(l => {
            const esEntrada = /pago/i.test(l);
            html += `
                <li class="list-group-item">
                    <span class="small fw-bold ${esEntrada ? 'text-success' : 'text-danger'}">
                        ${formatearMonto(l)}
                    </span>
                </li>`;
        })
        : html += `<li class="list-group-item small">Sin movimientos registrados.</li>`;
    html += `</ul></div>`;
    document.getElementById("subZonaTC").innerHTML = html;
}
function mostrarPagosTC() {
    let deudas = JSON.parse(localStorage.getItem("deudasTC_" + usuario) || "[]");
    let deudasActivas = deudas.filter(d => d.cuotasPagadas < d.cuotas);
    let corrienteActiva = localStorage.getItem("cuentaCorriente_" + usuario) === "activa";

    if (deudasActivas.length === 0) {
        document.getElementById("subZonaTC").innerHTML = `
            <div style="max-width: 680px;">
                <p class="fw-bold mb-3">Pagar cuotas</p>
                <p class="text-muted">No tienes deudas activas pendientes de pago.</p>
            </div>
        `;
        return;
    }

    let html = `
        <div style="max-width: 680px;">
            <p class="fw-bold mb-3">Pagar cuotas</p>
            <label class="form-label">Pagar desde</label>
            <select id="selectCuentaPago" class="form-select mb-4" style="max-width:300px;">
                <option value="ahorros">Cuenta Ahorros
                    ($${cuentaAhorros.getSaldo().toLocaleString("es-CO")})</option>
                ${corrienteActiva ? `
                <option value="corriente">Cuenta Corriente
                    ($${cuentaCorriente.getSaldo().toLocaleString("es-CO")})</option>` : ""}
            </select>
    `;

    deudasActivas.forEach(deuda => {
        let progreso = Math.round((deuda.cuotasPagadas / deuda.cuotas) * 100);
        let cuotasRestantes = deuda.cuotas - deuda.cuotasPagadas;
        html += `
            <div class="p-3 rounded border mb-3">
                <div class="d-flex justify-content-between mb-2">
                    <span class="fw-bold small">Compra del ${deuda.fecha}</span>
                    <span class="small text-muted">Cuota ${deuda.cuotasPagadas + 1} de ${deuda.cuotas}</span>
                </div>
                <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted small">Capital</span>
                     <span class="small fw-bold text-danger">$${deuda.capital.toLocaleString("es-CO")}</span>
                </div>
                <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted small">Cuota mensual</span>
                    <span class="small fw-bold text-danger">
                        $${deuda.cuotaMensual.toLocaleString("es-CO")}</span>
                </div>
                <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted small">Cuotas restantes</span>
                   <span class="small fw-bold text-danger">${cuotasRestantes} × 
                        $${deuda.cuotaMensual.toLocaleString("es-CO")}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted small">Total pendiente</span>
                    <span class="small fw-bold text-danger">
                        $${deuda.saldoPendiente.toLocaleString("es-CO")}</span>
                </div>
                <div class="progress mb-3" style="height: 6px;">
                    <div class="progress-bar bg-success" style="width: ${progreso}%"></div>
                </div>
                <div id="alertaPago_${deuda.id}" style="display:none;" class="mb-2 small"></div>
                <div class="d-flex gap-2">
                    <button class="btn btn-verde btn-rounded w-100 py-2 fw-bold btnPagarCuota"
                        data-id="${deuda.id}">
                        Pagar cuota — $${deuda.cuotaMensual.toLocaleString("es-CO")}
                    </button>
                    <button class="btn btn-outline-danger btn-rounded w-100 py-2 fw-bold btnPagarTotal"
                        data-id="${deuda.id}">
                        Pagar total — $${deuda.saldoPendiente.toLocaleString("es-CO")}
                    </button>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    document.getElementById("subZonaTC").innerHTML = html;

    document.querySelectorAll(".btnPagarCuota").forEach(btn => {
        btn.addEventListener("click", function () {
            let deudaId = parseInt(this.dataset.id);
            let cuentaOrigen = document.getElementById("selectCuentaPago").value;
            let alerta = document.getElementById("alertaPago_" + deudaId);
            let resultado = tarjetaCredito.pagarCuota(deudaId, cuentaOrigen);

            if (!resultado.ok) {
                alerta.style.display = "block";
                alerta.style.color = "red";
                alerta.textContent = resultado.mensaje;
                return;
            }
            actualizarTarjetas();
            mostrarPagosTC();
            actualizarResumenTC();
         
        });
    });

    document.querySelectorAll(".btnPagarTotal").forEach(btn => {
        btn.addEventListener("click", function () {
            let deudaId = parseInt(this.dataset.id);
            let cuentaOrigen = document.getElementById("selectCuentaPago").value;
            let alerta = document.getElementById("alertaPago_" + deudaId);
            let resultado = tarjetaCredito.pagarTotal(deudaId, cuentaOrigen);

            if (!resultado.ok) {
                alerta.style.display = "block";
                alerta.style.color = "red";
                alerta.textContent = resultado.mensaje;
                return;
            }
            actualizarTarjetas();
            mostrarPagosTC();
            actualizarResumenTC();
            
        });
    });
}