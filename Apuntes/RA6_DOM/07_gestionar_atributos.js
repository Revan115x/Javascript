// =====================================================
// 07 - GESTIONAR ATRIBUTOS: getAttribute, setAttribute, removeAttribute, hasAttribute
// (Ejemplo 07 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="07_gestionar_atributos.js"></script>
// Además, en el <head> añade este estilo:  <style> .claseParrafo { color: red; } </style>
//
/* ===== HTML NECESARIO =====
<p id='parrafo'>El estilo de este párrafo está controlado por los botones</p>
<button type='button' onclick='crearClase();'>Crear clase</button>
<button type='button' onclick='leerClase();'>Leer clase</button>
<button type='button' onclick='borrarClase();'>Borrar clase</button>
===== FIN HTML ===== */

function crearClase() {
  // setAttribute(nombre, valor): crea el atributo (o lo modifica si ya existe)
  document.getElementById('parrafo').setAttribute('class', 'claseParrafo');
}

function borrarClase() {
  // removeAttribute(nombre): elimina el atributo
  document.getElementById('parrafo').removeAttribute('class');
}

function leerClase() {
  // hasAttribute(nombre): true/false según exista
  if (document.getElementById('parrafo').hasAttribute('class')) {
    // getAttribute(nombre): lee el valor
    console.log(document.getElementById('parrafo').getAttribute('class'));
  } else {
    console.log('No tiene clase');
  }
}
// Resultados al pulsar los botones, en este orden:
//   Leer clase   -> No tiene clase
//   Crear clase  -> (el párrafo se pone rojo)
//   Leer clase   -> claseParrafo
//   Borrar clase -> (el párrafo vuelve a su color normal)
//   Leer clase   -> No tiene clase

// -----------------------------------------------------
// Otros ejemplos con atributos cualquiera (se ejecutan al cargar la página)
// -----------------------------------------------------
function otrosAtributos() {
  const p = document.getElementById('parrafo');
  console.log(p.getAttribute('title'));      // null  (si el atributo no existe devuelve null)
  console.log(p.hasAttribute('title'));      // false
  p.setAttribute('title', 'Hola');           // crear
  console.log(p.getAttribute('title'));      // Hola
  p.setAttribute('title', 'Adiós');          // modificar (misma sintaxis)
  console.log(p.getAttribute('title'));      // Adiós
  p.removeAttribute('title');                // eliminar
  console.log(p.hasAttribute('title'));      // false

  // Se usa igual con cualquier etiqueta: por ejemplo, cambiar la imagen de un <img>
  // document.getElementById('foto').setAttribute('src', 'otra.png');
}

window.onload = otrosAtributos;
