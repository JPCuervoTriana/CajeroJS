function solicitarCorriente() {
    let saldoActual = cuentaAhorros.getSaldo();
    zonaDinamica.innerHTML = `
        <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 560px;">
            <div class="card border-0 shadow-sm overflow-hidden" style="border-radius: 15px;">
                <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                    <i class="fa-solid fa-building-columns me-2"></i> Activar Cuenta Corriente
                </div>
                <div class="card-body p-4">

                    <div class="d-flex align-items-center justify-content-between px-4 py-3 rounded-3 border-2 border mb-4">
                        <div class="d-flex align-items-center gap-3">
                            <i class="fa-solid fa-piggy-bank fa-lg" style="color:#0891b2;"></i>
                            <div>
                                <p class="text-muted small mb-0">Saldo disponible en Cuenta de Ahorros : </p>
                                <p class="fw-bold mb-0">$${saldoActual.toLocaleString("es-CO")}</p>
                            </div>
                        </div>
                    </div>

                    <label class="form-label fw-bold small">Monto a trasladar a Cuenta Corriente</label>
                    <input type="number" id="inputTraslado" class="form-control mb-3"
                        placeholder="Ej: 500.000">

                    <div id="alertaCorriente" style="display:none;" class="mb-3 small"></div>

                    <button id="btnConfirmarCorriente"
                        class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm">
                        <i class="fa-solid fa-check me-2"></i> Activar Cuenta Corriente
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("btnConfirmarCorriente").addEventListener("click", function () {
        let monto = parseFloat(document.getElementById("inputTraslado").value);
        let alerta = document.getElementById("alertaCorriente");

        if (isNaN(monto) || monto <= 0) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "Ingresa un monto válido mayor a 0.";
            return;
        }

        if (monto > saldoActual) {
            alerta.style.display = "block";
            alerta.style.color = "red";
            alerta.textContent = "No puedes trasladar más de tu saldo en ahorros ($" +
                saldoActual.toLocaleString("es-CO") + ").";
            return;
        }

        cuentaAhorros.setSaldo(saldoActual - monto);
        cuentaAhorros.guardarMovimiento("Traslado a Cuenta Corriente: $" + monto);
        cuentaCorriente.setSaldo(monto);
        cuentaCorriente.guardarMovimiento("Activación con saldo inicial: $" + monto);
        localStorage.setItem("cuentaCorriente_" + usuario, "activa");
        actualizarTarjetas();

        zonaDinamica.innerHTML = `
            <div class="animate__animated animate__fadeIn mx-auto" style="max-width: 560px;">
                <div class="card border-0 shadow-sm overflow-hidden" style="border-radius:15px;">
                    <div class="p-3 text-white fw-bold" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                        <i class="fa-solid fa-building-columns me-2"></i> Activar Cuenta Corriente
                    </div>
                    <div class="card-body p-4 text-center">
                        <i class="fa-solid fa-circle-check fa-3x mb-3" style="color:#0891b2;"></i>
                        <h5 class="fw-bold">¡Cuenta Corriente activada!</h5>
                        <p class="text-muted small">Tu saldo inicial es de</p>
                        <p class="fw-bold fs-3" style="color:#0891b2;">
                            $${monto.toLocaleString("es-CO")}
                        </p>
                        <button class="btn btn-verde btn-rounded w-100 py-2 fw-bold shadow-sm mt-2"
                            onclick="linkSaldo.click()">
                            <i class="fa-solid fa-wallet me-2"></i> Ver mi saldo
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}