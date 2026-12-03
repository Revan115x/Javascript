// =====================================================
// 03 - EVENTOS DEL RATÓN (click, dblclick, mousedown, mouseup, mousemove,
//      mouseenter, mouseleave, mouseover, mouseout)
// (Ejemplo 3.html del profesor: tabla de eventos del ratón)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="03_eventos_raton.js"></script>
// Interactúa con las cajas y mira el registro que aparece en pantalla y en la consola.
//
/* ===== HTML NECESARIO =====
<div id="zonaClicks" style="width:200px;height:40px;border:1px solid black;padding:10px">
  Haz clic / doble clic aquí
</div>
<br>
<div id="caja" style="width:200px;height:100px;border:1px solid black;padding:20px;background:#eee">
  Caja externa
  <div id="hijo" style="width:100px;height:40px;background:#b0c4de">Hijo</div>
</div>
<p>Movimientos del ratón dentro de la caja: <span id="movs">0</span></p>
<div id="registro"></div>
===== FIN HTML ===== */

function anotar(texto) {
  document.getElementById("registro").innerHTML += texto + "<br>";
  console.log(texto);
}

// ---------- Eventos de pulsación: click, dblclick, mousedown, mouseup ----------
const zona = document.getElementById("zonaClicks");
const eventosClic = ["mousedown", "mouseup", "click", "dblclick"];
for (let i = 0; i < eventosClic.length; i++) {
  zona.addEventListener(eventosClic[i], function (evento) {
    anotar(evento.type);
  });
}
// Un clic simple genera, en este orden:   mousedown -> mouseup -> click
// Un doble clic genera:  mousedown, mouseup, click, mousedown, mouseup, click, dblclick

// ---------- Eventos de entrada/salida: mouseenter, mouseleave, mouseover, mouseout ----------
const caja = document.getElementById("caja");
const eventosEntrada = ["mouseenter", "mouseleave", "mouseover", "mouseout"];
for (let i = 0; i < eventosEntrada.length; i++) {
  caja.addEventListener(eventosEntrada[i], function (evento) {
    anotar(evento.type + " (target: " + evento.target.id + ")");
  });
}

// ---------- mousemove: cada vez que el puntero se mueve dentro del elemento ----------
let movimientos = 0;
caja.addEventListener("mousemove", function () {
  movimientos++;
  document.getElementById("movs").innerHTML = movimientos;
});

// -----------------------------------------------------
// Resultados (el puntero entra desde fuera por la "Caja externa"):
//   mouseover (target: caja)
//   mouseenter (target: caja)
// Después el puntero pasa de la caja al "Hijo":
//   mouseout (target: caja)
//   mouseover (target: hijo)        <- NO aparece mouseenter ni mouseleave
// Después el puntero sale del Hijo hacia fuera de todo:
//   mouseout (target: hijo)
//   mouseleave (target: caja)
//
// DIFERENCIA (📘 tabla del profesor):
//   mouseenter / mouseleave -> solo cuando el puntero entra o sale del elemento en sí.
//   mouseover  / mouseout   -> también se disparan al pasar a (o desde) alguno de sus HIJOS.
// Si solo quieres "entrar y salir" del elemento, usa mouseenter / mouseleave.
// -----------------------------------------------------
