
/* =========================================
   1. MOSTRAR Y OCULTAR IMAGEN Y HORARIOS
========================================= */

let img = document.getElementById("imagenSpa");
let horario = document.getElementById("textoHorarios");

function horarioSi(a) {
    img.style.display = "none";
    horario.style.display = "block";
}

function horarioNo(a) {
    img.style.display = "block";
    horario.style.display = "none";
}


/* =========================================
   2. COMPROBAR SERVICIO, SEXO, EDAD Y PRECIO
========================================= */

function comprobar() {

    let contador = 0;
    let radios = document.getElementsByName("a");

    // Comprobar que hay exactamente un servicio seleccionado
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            contador++;
        }
    }

    if (contador != 1) {
        alert("Selecciona un servicio");
        return;
    }

    // Recoger sexo y edad
    let genero = document.getElementById("genero");
    let edadInput = document.getElementById("edad");

    let sexo = parseInt(genero.value);
    let edad = parseInt(edadInput.value);

    // Comprobar los datos
    if (sexo == 0 || isNaN(edad) || edad <= 0) {
        alert("Selecciona sexo e introduce una edad válida");
        return;
    }

    // Recoger los servicios
    let Alineacion = document.getElementsByName("a");

    let Estetica = parseInt(document.getElementById("est").value);
    let Masajes = parseInt(document.getElementById("mas").value);
    let termal = 40;

    let suma = 0;

    if (Alineacion[1].checked) {
        suma = Estetica;
        categoria = Alineacion[1].parentElement.textContent.trim();
        servicio = document.getElementById("est").options[document.getElementById("est").selectedIndex].text;
    } else if (Alineacion[0].checked) {
        suma = termal;
        categoria = Alineacion[0].parentElement.textContent.trim();
        servicio = "Circuito Termal";
    } else {
        suma = Masajes;
        categoria = Alineacion[2].parentElement.textContent.trim();
        servicio = document.getElementById("mas").options[document.getElementById("mas").selectedIndex].text;
    }

    // Calcular descuento por edad
    let descuento = 0;

    if (edad >= 60) {
        descuento = suma * 0.20;
    } else if (edad <= 25) {
        descuento = suma * 0.10;
    }

    // Descuento para mujeres
    let vale = 0;

    if (sexo == 2) {
        vale = 5;
    }

    // Calcular precio final
    let total = suma - descuento - vale;

    // Mostrar factura
    let factura = document.getElementById("desc");

    factura.innerHTML =
        "Precio inicial: " + suma + " €<br>" +
        "Categoria: "+ categoria + " <br>" +
        "Servicio: "+ servicio + " <br>" +
        "Descuento por edad: " + descuento.toFixed(2) + " €<br>" +
        "Vale descuento: " + vale + " €<br>" +
        "Precio final: " + total.toFixed(2) + " €";
    

    // Cambiar fondo si hay algún descuento
    if (descuento > 0 || vale > 0) {
        factura.style.backgroundColor = "#BDBDBD";
    } else {
        factura.style.backgroundColor = "white";
    }

    // Mostrar fecha
    document.getElementById("divFecha").style.display = "block";
}


/* =========================================
   3. COMPROBAR NÚMERO DE SOCIO
========================================= */

function comprobar2() {

    let socio = document.getElementById("numSocio").value;

    // Obtener el año actual del sistema
    let anio = new Date().getFullYear();

    // El número debe tener el año actual + 6 dígitos
    let patronSocio = new RegExp("^" + anio + "[0-9]{6}$");

    let ventana = window.open("", "", "width=200,height=400");

    if (patronSocio.test(socio)) {
        ventana.document.write("Número de socio correcto");
    } else {
        ventana.document.write("Número de socio incorrecto");
    }
}


/* =========================================
   4. COMPROBAR CÓDIGO REGALO
========================================= */

function comprobar3() {

    let regalo = document.getElementById("codigoRegalo").value;

    // 3 mayúsculas + // + 4 o 5 números pares + * o &
    let patronRegalo = /^[A-Z]{3}\/\/[02468]{4,5}[*&]$/;

    if (patronRegalo.test(regalo)) {
        alert("GRATIS!!");
    } else {
        alert("Código regalo incorrecto");
    }

    // Ventana de confirmación
    confirm("¿Quieres continuar?");
}


/* =========================================
   5. COMPROBAR CARACTERES DEL NÚMERO DE SOCIO
========================================= */

function comprobarCaracter(evento) {

    let caracter = String.fromCharCode(evento.keyCode);

    if (isNaN(caracter)) {
        document.getElementById("numSocio").style.color = "red";
    } else {
        document.getElementById("numSocio").style.color = "black";
    }
}
