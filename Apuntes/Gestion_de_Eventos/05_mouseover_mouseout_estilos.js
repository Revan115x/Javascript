// =====================================================
// 05 - USOS DE onmouseover Y onmouseout (informar y cambiar la apariencia)
// (Ejemplos 4.html y 5.html del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="05_mouseover_mouseout_estilos.js"></script>
//
/* ===== HTML NECESARIO =====
<!-- Ejemplo 5 del profesor, primera versión: todo en el HTML con this -->
<div id="d1" style="width:150px; height:60px; border:thin solid silver; background:#b0c4de"
     onmouseover="this.style.background='silver'"
     onmouseout="this.style.background='#b0c4de'">
  Pasa por encima...
</div>
<br>
<!-- Ejemplo 5 del profesor, segunda versión: con la función resalta(this) -->
<div id="d2" style="width:150px; height:60px; border:thin solid silver"
     onmouseover="resalta(this)" onmouseout="resalta(this)">
  Sección de contenidos...
</div>
<br>
<!-- ➕ Ejemplo 4: dar información sobre un enlace -->
<a id="enlace" href="#" onmouseover="mostrarInfo('Ir a la página de inicio')" onmouseout="mostrarInfo('')">Inicio</a>
<span id="info"></span>
<br><br>
<input type="text" id="caja" value="hola">
<div id="parrafo">texto original</div>
===== FIN HTML ===== */

// ---------- Versión 2: función que alterna el color del borde ----------
function resalta(elemento) {
  switch (elemento.style.borderColor) {
    case 'silver':
      elemento.style.borderColor = 'black';
      break;
    case 'black':
      elemento.style.borderColor = 'silver';
      break;
  }
}
// Resultado: al pasar el ratón por encima el borde pasa de silver a black; al salir, vuelve a silver.
// (La función se llama dos veces: en mouseover y en mouseout. Cada llamada cambia al otro color.)

// ---------- Ejemplo 4: información al pasar por encima ----------
function mostrarInfo(texto) {
  document.getElementById("info").innerHTML = texto;
}
// Resultado: al pasar por "Inicio" aparece al lado "Ir a la página de inicio"; al salir desaparece.

// ---------- Resumen del profesor: acceder a un elemento y ver/cambiar propiedades ----------
function propiedades() {
  var e = document.getElementById("caja");       // elemento identificado por un id
  console.log(e.value);                          // hola          (e.value: para un <input text>)
  e.value = "adiós";
  console.log(e.value);                          // adiós

  var p = document.getElementById("parrafo");
  console.log(p.innerHTML);                      // texto original   (e.innerHTML: para <div>, <p>...)
  p.innerHTML = "texto <b>nuevo</b>";
  console.log(p.innerHTML);                      // texto <b>nuevo</b>

  p.style.color = "red";                         // e.style.propiedad: propiedades de estilo
  console.log(p.style.color);                    // red
}
window.onload = propiedades;

// ⚠️ resalta() solo funciona si el borde está escrito en el atributo style del elemento
//    (así lo leen style.borderColor). Si el color viene de una hoja de estilos, style.borderColor
//    está vacío y el switch no hace nada.
