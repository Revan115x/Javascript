// =====================================================
// 08 - EVENTOS DEL TECLADO: keydown, keypress, keyup (y event.key / event.keyCode)
// (Ejemplo 7.html del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="08_eventos_teclado.js"></script>
//
/* ===== HTML NECESARIO =====
<!-- Ejemplo del profesor (con las erratas corregidas): acción al salir de la caja o al pulsar Intro -->
Caja 1: <input type="text" id="caja1" size="25"
        onblur="realizarAccion('blur')"
        onkeypress="if (event.keyCode==13) realizarAccion('Intro con keypress')">
<br><br>
<!-- ➕ Versión con keydown/keyup y event.key -->
Caja 2: <input type="text" id="caja2" size="25" onkeydown="teclaAbajo(event)" onkeyup="teclaArriba(event)">
<p>Caracteres escritos en la caja 2: <span id="contador">0</span></p>
<div id="registro"></div>
===== FIN HTML ===== */

function anotar(texto) {
  document.getElementById("registro").innerHTML += texto + "<br>";
  console.log(texto);
}

function realizarAccion(motivo) {
  anotar("Acción realizada (" + motivo + ")");
}

// keydown: se pulsa una tecla (antes de que el texto cambie)
function teclaAbajo(evento) {
  anotar("keydown -> key: " + evento.key + " | keyCode: " + evento.keyCode);
  if (evento.key === "Enter") {                       // Intro (keyCode 13)
    realizarAccion("Intro con keydown");
  }
}

// keyup: se suelta la tecla (el texto YA contiene el carácter nuevo): útil para validar
function teclaArriba(evento) {
  const caja = document.getElementById("caja2");
  document.getElementById("contador").innerHTML = caja.value.length;
}

// Resultados (escribiendo "a" y pulsando Intro en la Caja 2):
//   keydown -> key: a | keyCode: 65
//   keydown -> key: Enter | keyCode: 13
//   Acción realizada (Intro con keydown)
//   y el contador de caracteres muestra 1
// Resultados en la Caja 1:
//   pulsar Intro   -> Acción realizada (Intro con keypress)
//   salir con Tab  -> Acción realizada (blur)
//
// Propiedades de event en los eventos de teclado (📘):
//   keyCode -> código numérico de la tecla (13 = Intro)
//   key     -> valor de la tecla ("a", "Enter", "Backspace"...)
// ⚠️ keypress está en desuso (📘 "preferible usar onkeydown") y keyCode también;
//    hoy se recomienda keydown + event.key. Sus valores: a -> 65, Enter -> 13, Backspace -> 8.
