// ── CLASE PADRE ──────────────────────────────────

function formatPesos(valor) {
    return Math.round(valor).toLocaleString("es-CO", { 
        minimumFractionDigits: 0, 
        maximumFractionDigits: 0 
    });
}
class Cuenta { 
    constructor(usuario) {
        this.usuario = usuario;
    }

getSaldo() {
    return parseFloat(localStorage.getItem(this.clave() + this.usuario)) || 0;
}

 setSaldo(nuevoSaldo) {
    localStorage.setItem(this.clave() + this.usuario, parseFloat(nuevoSaldo));
}

   guardarMovimiento(texto) {
    let key = this.claveMovimiento() + this.usuario;
    let historial = localStorage.getItem(key) || "";
    let fecha = new Date().toLocaleString();
    historial += fecha + " - " + texto + "\n";
    localStorage.setItem(key, historial);

}

    getMovimientos() {
        let historial = localStorage.getItem(this.claveMovimiento() + this.usuario) || "";
        return historial.trim().split("\n").filter(l => l !== "");
    }

    // Métodos que cada hijo sobreescribe
    clave() {
        return "Saldo_";
    }

    claveMovimiento() {
        return "movimientos_";
    }

    // Método polimórfico — cada hijo lo implementa diferente
    calcularRetiro(monto) {
        throw new Error("calcularRetiro debe implementarse en cada subclase");
    }
}

// ── CUENTA AHORROS ───────────────────────────────

class CuentaAhorros extends Cuenta {
    constructor(usuario) {
        super(usuario);
        this.tasa = 0.015; // 1.5% mensual
    }

    clave() {
        return "SaldoAhorros_";
    }

    claveMovimiento() {
        return "movimientos_ahorros_";
    }

depositar(monto) {
    monto = parseFloat(monto); // Asegura que sea número
    if (isNaN(monto) || monto <= 0) {
        return { ok: false, mensaje: "Ingresa un monto válido mayor a 0." };
    }
let nuevoSaldo = Math.round(this.getSaldo() + monto);
    this.setSaldo(nuevoSaldo);
    this.guardarMovimiento("Depósito: $" + monto);
    return { ok: true, mensaje: "Depósito exitoso. Nuevo saldo: $" + nuevoSaldo.toLocaleString("es-CO") };
}

    // Polimorfismo — aplica intereses al retirar
    calcularRetiro(monto) {
    let saldoActual = this.getSaldo();

    if (isNaN(monto) || monto <= 0) {
        return { ok: false, mensaje: "Ingresa un monto válido mayor a 0." };
    }

    if (monto > saldoActual) {
        return { 
            ok: false, 
            mensaje: "Saldo insuficiente. Tu saldo es $" + 
                saldoActual.toLocaleString("es-CO")
        };
    }

let nuevoSaldo = Math.round(saldoActual - monto);
    this.setSaldo(nuevoSaldo);
    this.guardarMovimiento("Retiro: $" + monto);
    return { 
        ok: true, 
        mensaje: "Retiro exitoso. Nuevo saldo: $" + nuevoSaldo.toLocaleString("es-CO") 
    };
}
}

// ── CUENTA CORRIENTE ─────────────────────────────

class CuentaCorriente extends Cuenta {
    constructor(usuario) {
        super(usuario);
        this.sobregiro = 0.20; // 20% adicional
    }

    clave() {
        return "SaldoCorriente_";
    }

    claveMovimiento() {
        return "movimientos_corriente_";
    }

  depositar(monto) {
    monto = parseFloat(monto); // Asegura que sea número
    if (isNaN(monto) || monto <= 0) {
        return { ok: false, mensaje: "Ingresa un monto válido mayor a 0." };
    }
let nuevoSaldo = Math.round(this.getSaldo() + monto);
    this.setSaldo(nuevoSaldo);
    this.guardarMovimiento("Depósito: $" + monto);
    return { ok: true, mensaje: "Depósito exitoso. Nuevo saldo: $" + nuevoSaldo.toLocaleString("es-CO") };
}
    // Polimorfismo — permite retirar hasta 20% extra del saldo
    calcularRetiro(monto) {
        let saldoActual = this.getSaldo();
        let limiteRetiro = saldoActual + (saldoActual * this.sobregiro);

        if (isNaN(monto) || monto <= 0) {
            return { ok: false, mensaje: "Ingresa un monto válido mayor a 0." };
        }

        if (monto > limiteRetiro) {
            return { 
                ok: false, 
                mensaje: "Supera el límite permitido. Puedes retirar hasta $" + 
                    limiteRetiro.toLocaleString("es-CO") + " (sobregiro 20%)" 
            };
        }

let nuevoSaldo = Math.round(saldoActual - monto);
        this.setSaldo(nuevoSaldo);
        this.guardarMovimiento("Retiro: $" + monto);
        return { ok: true, mensaje: "Retiro exitoso. Nuevo saldo: $" + nuevoSaldo.toLocaleString("es-CO") };
    }
}

// ── TARJETA DE CRÉDITO ───────────────────────────

class TarjetaCredito extends Cuenta {
    constructor(usuario, cupo) {
        super(usuario);
        this.cupo = cupo;
    }

    clave() {
        return "SaldoTC_";
    }

    claveMovimiento() {
        return "movimientos_tc_";
    }

  getCupoDisponible() {
    let cupoGuardado = parseFloat(localStorage.getItem("cupoTC_" + this.usuario)) || this.cupo;
    let usado = this.getUsado();
    return Math.round(cupoGuardado - usado); // Agrega Math.round()
}

  getUsado() {
    return Math.round(parseFloat(localStorage.getItem("usadoTC_" + this.usuario)) || 0);
}

    calcularCuota(capital, cuotas) {
    let tasa;
    if (cuotas <= 2) {
        tasa = 0;
    } else if (cuotas <= 6) {
        tasa = 0.019;
    } else {
        tasa = 0.023;
    }

    if (tasa === 0) {
        return Math.round(capital / cuotas);
    }

    return Math.round((capital * tasa) / (1 - Math.pow(1 + tasa, -cuotas)));
}

comprar(monto, cuotas) {
    let disponible = this.getCupoDisponible();

    if (isNaN(monto) || monto <= 0) {
        return { ok: false, mensaje: "Ingresa un monto válido." };
    }

    if (monto > disponible) {
        return {
            ok: false,
            mensaje: "Cupo insuficiente. Disponible: $" + disponible.toLocaleString("es-CO")
        };
    }

    let tasa;
    if (cuotas <= 2) {
        tasa = 0;
    } else if (cuotas <= 6) {
        tasa = 0.019;
    } else {
        tasa = 0.023;
    }

    let cuotaMensual = Math.round(this.calcularCuota(monto, cuotas));
    let totalAPagar = cuotaMensual * cuotas;
    let nuevoUsado = Math.round(this.getUsado() + monto);
    localStorage.setItem("usadoTC_" + this.usuario, nuevoUsado);

    let deudas = JSON.parse(localStorage.getItem("deudasTC_" + this.usuario) || "[]");
    let nuevaDeuda = {
        id: Date.now(),
        fecha: new Date().toLocaleString(),
        capital: monto,
        cuotas: cuotas,
        cuotasPagadas: 0,
        cuotaMensual: cuotaMensual,
        totalAPagar: totalAPagar,
        pagado: 0,
        tasa: tasa,
        saldoPendiente: totalAPagar
    };
    deudas.push(nuevaDeuda);
    localStorage.setItem("deudasTC_" + this.usuario, JSON.stringify(deudas));

  this.guardarMovimiento(
    "Compra: $" + monto +
    " en " + cuotas + " cuota(s) de $" +
    cuotaMensual + "/mes" +
    (tasa > 0 ? " (tasa " + (tasa * 100).toFixed(1) + "%)" : " (sin interés)")
);

    return {
        ok: true,
        mensaje: "Compra registrada.",
        cuotaMensual: cuotaMensual,
        totalAPagar: totalAPagar,
        tasa: tasa,
        cuotas: cuotas
    };
}


    pagarCuota(deudaId, cuentaOrigen) {
    let deudas = JSON.parse(localStorage.getItem("deudasTC_" + this.usuario) || "[]");
    let deuda = deudas.find(d => d.id === deudaId);

    if (!deuda) {
        return { ok: false, mensaje: "Deuda no encontrada." };
    }

    if (deuda.cuotasPagadas >= deuda.cuotas) {
        return { ok: false, mensaje: "Esta deuda ya está completamente pagada." };
    }

    let claveOrigen = cuentaOrigen === "ahorros"
        ? "SaldoAhorros_" + this.usuario
        : "SaldoCorriente_" + this.usuario;

    let saldoCuenta = parseFloat(localStorage.getItem(claveOrigen)) || 0;

    if (saldoCuenta < deuda.cuotaMensual) {
        return {
            ok: false,
            mensaje: "Saldo insuficiente. Necesitas $" +
                deuda.cuotaMensual.toLocaleString("es-CO")
        };
    }

    // Descontar de la cuenta origen
    localStorage.setItem(claveOrigen, Math.round(saldoCuenta - deuda.cuotaMensual));

    // Actualizar cuotas pagadas
    deuda.cuotasPagadas++;
    deuda.pagado = Math.round(deuda.pagado + deuda.cuotaMensual);

    // Calcular saldo pendiente
    if (deuda.cuotasPagadas >= deuda.cuotas) {
        deuda.saldoPendiente = 0;
    } else {
        let cuotasRestantes = deuda.cuotas - deuda.cuotasPagadas;
        deuda.saldoPendiente = Math.round(cuotasRestantes * deuda.cuotaMensual);
    }

    // Liberar cupo solo cuando está completamente pagada
    if (deuda.cuotasPagadas >= deuda.cuotas) {
        let usadoActual = this.getUsado();
        localStorage.setItem("usadoTC_" + this.usuario,
            Math.max(0, Math.round(usadoActual - deuda.capital))
        );
    }

    // Guardar deudas actualizadas
    localStorage.setItem("deudasTC_" + this.usuario, JSON.stringify(deudas));

    this.guardarMovimiento(
    "Pago cuota " + deuda.cuotasPagadas + "/" + deuda.cuotas +
    " compra $" + deuda.capital +
    ": $" + deuda.cuotaMensual +
    " desde " + (cuentaOrigen === "ahorros" ? "Cuenta de Ahorros" : "Cuenta Corriente")
);

    return {
        ok: true,
        mensaje: "Cuota pagada correctamente.",
        cuotasPagadas: deuda.cuotasPagadas,
        cuotasTotal: deuda.cuotas,
        saldoPendiente: deuda.saldoPendiente,
        pagada: deuda.cuotasPagadas >= deuda.cuotas
    };
}

pagarTotal(deudaId, cuentaOrigen) {
    let deudas = JSON.parse(localStorage.getItem("deudasTC_" + this.usuario) || "[]");
    let deuda = deudas.find(d => d.id === deudaId);

    if (!deuda) {
        return { ok: false, mensaje: "Deuda no encontrada." };
    }

    if (deuda.cuotasPagadas >= deuda.cuotas) {
        return { ok: false, mensaje: "Esta deuda ya está completamente pagada." };
    }

    let claveOrigen = cuentaOrigen === "ahorros"
        ? "SaldoAhorros_" + this.usuario
        : "SaldoCorriente_" + this.usuario;

    let saldoCuenta = parseFloat(localStorage.getItem(claveOrigen)) || 0;

    if (saldoCuenta < deuda.saldoPendiente) {
        return {
            ok: false,
            mensaje: "Saldo insuficiente. Necesitas $" +
                deuda.saldoPendiente.toLocaleString("es-CO") + " para pagar el total."
        };
    }

    // Descontar total pendiente de la cuenta origen
    localStorage.setItem(claveOrigen, Math.round(saldoCuenta - deuda.saldoPendiente));

    // Marcar deuda como completamente pagada
    deuda.pagado = deuda.totalAPagar;
    deuda.cuotasPagadas = deuda.cuotas;
    deuda.saldoPendiente = 0;

    // Liberar cupo completo
    let usadoActual = this.getUsado();
    localStorage.setItem("usadoTC_" + this.usuario,
        Math.max(0, Math.round(usadoActual - deuda.capital))
    );

    localStorage.setItem("deudasTC_" + this.usuario, JSON.stringify(deudas));
  
this.guardarMovimiento(
    "Pago total deuda compra $" + deuda.capital +
    " desde " + (cuentaOrigen === "ahorros" ? "Cuenta de Ahorros" : "Cuenta Corriente")
);


    return {
        ok: true,
        mensaje: "Deuda pagada completamente.",
        pagada: true
    };
}

}
