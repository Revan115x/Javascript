const usuarios = [];

function Usuario(usuario_in, contraseña_in) {
    this.usuario = usuario_in;
    this.contraseña = contraseña_in;
    this.estado = false;
    this.ultimaConexion = null;
    this.tiempoTotal = 0;
    this.numAccesos = 0;
    this.inicioConexion = null;

    this.conectar = function () {
        if (this.estado == false) {
            this.estado = true;
            this.numAccesos++;
            this.inicioConexion = new Date();
            this.ultimaConexion = new Date();
        } else
            alert("Ya esta Conectado")
    };

    this.desconectar = function () {
        let fechaActual = new Date();
        if (this.estado == true) {
            this.estado = false;
            this.tiempoTotal += fechaActual - this.inicioConexion;
            let segundos = this.tiempoTotal / 1000;
        } else
            alert("Ya esta desconectado")
    };
}

function altaUsuario() {
    let nombre = document.getElementById("usuario").value.trim();
    let contraseña = document.getElementById("contrasena").value;
    let existe = false;

    if (nombre == "") {
        document.getElementById("usuario").focus();
        alert("RELLENA EL CAMPO NOMBRE");
        return;
    }

    if (nombre == " ") {
        document.getElementById("usuario").focus();
        alert("RELLENA EL CAMPO SIN ESPACIOS");
        return;
    }

    if (contraseña == "") {
        document.getElementById("contrasena").focus();
        alert("RELLENA EL CAMPO CONTRASEÑA");
        return;
    }

    if (contraseña.length < 6) {
        document.getElementById("contrasena").focus();
        alert("RELLENA EL CAMPO CONTRASEÑA CON 6 CARACTERES");
        return;
    }

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario == nombre) {
            existe = true;
            break;
        }
    }

    if (existe == true) {
        alert("EL USUARIO YA EXISTE")
        return;
    }

    let nuevoUsuario = new Usuario(nombre, contraseña);
    usuarios.push(nuevoUsuario);

    listarUsuarios();
}

function BajaUsuario(){
    let nombre = document.getElementById("usuarioBaja").value.trim();
    let existe = false;

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario == nombre) {
            usuarios.splice(i, 1);
            existe=true;
            break;
        }
    }

    if(existe == true){
        alert("USUARIO "+nombre+" ELIMINADO");
    }else{
        alert("EL USUARIO NO EXISTE");
    }

    listarUsuarios();
}

function conectarUsuario() {
    let nombre = document.getElementById("usuarioConexion").value.trim();
    let existe = false;

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario == nombre) {
            usuarios[i].conectar();
            existe = true;
            break;
        }
    }

    if (existe == false) {
        alert("EL USUARIO NO EXISTE");
    }

    listarUsuarios();
}

function desconectarUsuario(){
        let nombre = document.getElementById("usuarioConexion").value.trim();
    let existe = false;

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario == nombre) {
            usuarios[i].desconectar();
            existe = true;
            break;
        }
    }

    if (existe == false) {
        alert("EL USUARIO NO EXISTE");
    }

    listarUsuarios();
}

// USUARIO DE PRUEBA
let usuario1 = new Usuario("Jose", "123456");

usuarios.push(usuario1);

function listarUsuarios() {
    let tabla = document.getElementById("tablaUsuarios");
    tabla.innerHTML = "";
    for (let i = 0; i < usuarios.length; i++) {
        tabla.innerHTML += "<tr>"+
            "<th>" +usuarios[i].usuario+" </th>"+
            "<th>" +usuarios[i].contraseña+" </th>"+
            "<th>" +usuarios[i].estado+" </th>"+
            "<th>" +usuarios[i].ultimaConexion+" </th>"+
            "<th>" +usuarios[i].tiempoTotal+" </th>"+
            "<th>" +usuarios[i].numAccesos+" </th>"+
        "</tr>";
    }
}