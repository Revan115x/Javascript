function obligatorios() {
    nombreInput = document.getElementById("idnom").style.backgroundColor = "#F5B7B1";
    telefonoInput = document.getElementById("idtel").style.backgroundColor = "#F5B7B1";
    dniInput = document.getElementById("iddni").style.backgroundColor = "#F5B7B1"
}

function comprobar() {
    let nombreInput = document.getElementById("idnom").value;
    let telefonoInput = document.getElementById("idtel").value;
    let dniInput = document.getElementById("iddni").value;
    // let DirecciónInput = document.getElementById("iddir").value;
    let EmpleadoInput = document.getElementById("idcod").value;
    let Alineacion = document.getElementsByName("seguro");
    let contador = 0;
    let suma = 0
    let Servicio = "";
    let total = 0;
    let pareja = document.getElementById("idpar");
    let Adulto = 1;
    let hijos = parseInt(document.getElementById("idhij").value);

    //validaciones campos vacios obligatorios

    for (let i = 0; i < Alineacion.length; i++) {
        if (Alineacion[i].checked) {
            contador++;
        }
    }

    if (contador == 0) {
        alert("SELECCIONA UN TIPOO DE SEGURO")
        return;
    }


    if (pareja.checked) {
        Adulto = 2;
    }

    /* NO ME DA TIEMPO A TERMINAR LOS CALCULOS */

    if (Alineacion[0].checked) {
        suma = 50 * Adulto;
        Servicio = "Basico"
        total = suma + (suma/2) * hijos ;
    } else if (Alineacion[1].checked) {
        suma = 60 * Adulto;
        Servicio = "MAS DENTAL"
        total = suma + (suma/2) * hijos ;
    } else if (Alineacion[2].checked) {
        suma = 75 * Adulto;
        Servicio = "TODO INCLUIDO"
    }

    console.log(suma)

    if (nombreInput == "") {
        nombreInput = document.getElementById("idnom").focus();
        alert("RELLENE EL CAMPO NOMBRE")
        return;
    }

    if (nombreInput == " ") {
        nombreInput = document.getElementById("idnom").focus();
        alert("RELLENE EL CAMPO NOMBRE SIN ESPACIOS EN BLANCO")
        return;
    }

    if (telefonoInput == "") {
        nombreInput = document.getElementById("idtel").focus();
        alert("RELLENE EL CAMPO TELEFONO")
        return;
    }

    if (dniInput == "") {
        nombreInput = document.getElementById("iddni").focus();
        alert("RELLENE EL CAMPO DNI")
        return;
    }

    //validaciones patrones 

    let patronDni = /^(?:\d{8}[A-Za-z]|[XYZ]\d{7}[A-Za-z])$/i

    if (!patronDni.test(dniInput)) {
        EmpleadoInput = document.getElementById("iddni").focus();
        alert("ERROR CAMPO DNI")
        return;
    }

    let boton = document.getElementById("idreset").style.display = "block";

    let factura = document.getElementById("calculos");

    factura.innerHTML =
        "CON EL SEGURO SELECIONADO : " + Servicio + "<br>" +
        "Adulto " + Adulto + " --> " + suma + "<br>" +
        "Hijos " +hijos+ "<br>" +
        "Total " + suma + "<br>" +
        "Total a pagar " + total + "<br>"
}

function añoEntrada() {
    let AñoInput = parseInt(document.getElementById("idanio").value);
    let añoActual = new Date().getFullYear();

    if (AñoInput <= 1990) {
        AñoInput = document.getElementById("idanio").focus;
        alert("Error fecha inferiro de 1990")
        return;
    }

    if (AñoInput > añoActual) {
        AñoInput = document.getElementById("idanio").focus;
        alert("Error fecha superior de " + añoActual)
        return;
    }

    let añosTrabajados = añoActual - AñoInput;
    let trienios = Math.floor(añosTrabajados / 3);

    document.getElementById("idtrienios").value = trienios;
}

function limpiar() {
    let factura = document.getElementById("calculos");
    factura.innerHTML = ""
    return (window.confirm("QUIERES BORRAR?"));
}

/* let patronEmpledo= /^[0-9]{3}\-[A-Z]+$/ */

/* 
    if(!patronEmpledo.test(EmpleadoInput)){
        EmpleadoInput = document.getElementById("iddni").focus();
        alert("ERROR CAMPO EMPLEADO")
        return;
    } */