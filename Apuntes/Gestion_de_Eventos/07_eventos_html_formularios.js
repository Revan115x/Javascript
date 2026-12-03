// =====================================================
// 07 - EVENTOS HTML: blur, focus, change, select, submit, reset, load, resize, unload
// (Tabla "Eventos HTML" y Ejemplo 6.html del profesor)
// ➕ El PDF solo cita el Ejemplo 6.html por su nombre, sin código: este ejemplo lo he escrito yo
//    con los eventos de la tabla.
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="07_eventos_html_formularios.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="f1" onsubmit="return validar()" onreset="return confirmarReset()">
  Nombre:
  <input type="text" name="nombre" id="nombre"
         onfocus="enFoco(this)" onblur="sinFoco(this)"
         onchange="cambio(this)" onselect="seleccion(this)"><br><br>
  País:
  <select id="pais" onchange="cambio(this)">
    <option value="es">España</option>
    <option value="fr">Francia</option>
  </select><br><br>
  <input type="submit" value="ENVIAR">
  <input type="reset" value="BORRAR">
</form>
<div id="registro"></div>
===== FIN HTML ===== */

function anotar(texto) {
  document.getElementById("registro").innerHTML += texto + "<br>";
  console.log(texto);
}

// ---------- focus y blur ----------
function enFoco(elemento) {                         // focus: el elemento OBTIENE el foco
  elemento.style.backgroundColor = "lightyellow";
  anotar("focus en " + elemento.id);
}
function sinFoco(elemento) {                        // blur: el elemento PIERDE el foco
  elemento.style.backgroundColor = "";
  anotar("blur en " + elemento.id);
}

// ---------- change: el valor cambió Y el elemento pierde el foco ----------
function cambio(elemento) {
  anotar("change en " + elemento.id + " -> " + elemento.value);
}
// Con un <input type="text"> el evento change NO salta mientras se escribe:
// salta al pasar al siguiente campo (el campo "pierde el foco").
// Con un <select> salta al elegir otra opción.

// ---------- select: se selecciona texto dentro del campo ----------
function seleccion(elemento) {
  anotar("select en " + elemento.id);
}

// ---------- submit: se envía el formulario (onsubmit del <form>) ----------
function validar() {
  const nombre = document.getElementById("nombre");
  if (nombre.value.length == 0) {
    alert("El nombre es obligatorio");
    nombre.focus();
    return false;                                   // false -> NO se envía el formulario
  }
  anotar("enviando " + nombre.value);
  return true;                                      // true -> se envía
}

// ---------- reset: se pulsa el botón de tipo reset (onreset del <form>) ----------
function confirmarReset() {
  return window.confirm("¿Borrar todos los datos?");   // false -> NO se inicializa el formulario
}

// ---------- load: la página se ha cargado por completo ----------
// Equivale a <body onload="...">. Es la forma más sencilla de asegurar que el código
// se ejecuta cuando ya existe todo el HTML.
window.onload = function () {
  anotar("load: página cargada");
};

// load también existe para las imágenes (<img>): se crea una imagen y se avisa cuando se carga
const imagen = new Image();
imagen.onload = function () {
  anotar("load: imagen cargada");
};
imagen.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

// ---------- resize: cambia el tamaño de la ventana (onresize, para <body>/window) ----------
window.onresize = function () {
  anotar("resize: " + window.innerWidth + " x " + window.innerHeight);
};

// ---------- unload: se abandona la página (onunload) ----------
// window.onunload = function () { ... };
// 📘 El profesor avisa de que no funcionaba en algunos navegadores; hoy se recomienda
// "beforeunload" / "pagehide". No se usa en estos ejemplos.

// Resultados (en el registro):
//  Al cargar              -> "load: imagen cargada" y "load: página cargada"
//  Clic en Nombre         -> focus en nombre
//  Escribir Ana y pulsar Tab -> change en nombre -> Ana   y   blur en nombre
//  Seleccionar el texto   -> select en nombre
//  Cambiar el país        -> change en pais -> fr
//  ENVIAR con nombre vacío-> alert "El nombre es obligatorio" y no se envía
//  BORRAR                 -> pregunta "¿Borrar todos los datos?" (Cancelar: no se borra nada)
//  Cambiar tamaño ventana -> resize: ancho x alto
