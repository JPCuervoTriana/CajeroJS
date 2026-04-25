
class Cliente {
    constructor(usuario, password, nombre, identificacion, celular) {
        this.usuario = usuario;
        this.password = password;
        this.nombre = nombre;
        this.identificacion = identificacion;
        this.celular = celular;
    }

    registrar(saldo) {
        localStorage.setItem("usuario_" + this.usuario, this.usuario);
        localStorage.setItem("password_" + this.usuario, this.password);
        localStorage.setItem("nombre_" + this.usuario, this.nombre);
        localStorage.setItem("identificacion_" + this.usuario, this.identificacion);
        localStorage.setItem("celular_" + this.usuario, this.celular);
        localStorage.setItem("SaldoAhorros_" + this.usuario, saldo);
        localStorage.setItem("cuentaCorriente_" + this.usuario, "inactiva");
        localStorage.setItem("tarjetaCredito_" + this.usuario, "inactiva");
    }

    login() {
        let usuarioGuardado = localStorage.getItem("usuario_" + this.usuario);
        let passwordGuardado = localStorage.getItem("password_" + this.usuario);
        return this.usuario === usuarioGuardado && this.password === passwordGuardado;
    }

    iniciarSesion() {
        localStorage.setItem("userLogin", this.usuario);
    }

    cerrarSesion() {
        localStorage.removeItem("userLogin");
    }

    static existe(usuario) {
        return localStorage.getItem("usuario_" + usuario) !== null;
    }

    // Retorna los datos de un usuario guardado
    static cargar(usuario) {
        return {
            nombre: localStorage.getItem("nombre_" + usuario),
            identificacion: localStorage.getItem("identificacion_" + usuario),
            celular: localStorage.getItem("celular_" + usuario)
        };
    }
}