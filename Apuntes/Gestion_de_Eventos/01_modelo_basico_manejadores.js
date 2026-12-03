// =====================================================
// 01 - MODELO BÁSICO DE EVENTOS: MANEJADORES, this Y event
// (Ejemplo 1.html del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="01_modelo_basico_manejadores.js"></script>
//
/* ===== HTML NECESARIO =====
<h4> EJERCICIO 1 </h4>
CAJA 1<input type="text" size="10" onclick="alert('Has entrado en la caja 1')"><br><br><br>
CAJA 2<input type="text" size="10" name="caja2" onclick="contarClicks()"><br><br><br>
CAJA 3<input type="text" size="10" name="caja3" onclick="quienClica(this)"><br><br><br>
CAJA 4<input type="text" size="10" name="caja4" onclick="quienClica(this)"><br><br><br>
CAJA 5<input type="text" size="10" onmouseover="quePasa(event)" onmouseout="quePasa(event)"><br><br><br>
CLICKS <input type="text" id="idclick" readonly="readonly"><br><br>
<div id="id5">
Lo que pasa en la caja 5
</div>
===== FIN HTML ===== */

let cont = 0;                                   // contador de clicks

// Manejador 1: llamada a una función SIN parámetros
function contarClicks() {
  cont++;
  document.getElementById("idclick").value = cont;
}

// Manejador 2: la función recibe "this" (el elemento HTML que ha provocado el evento)
function quienClica(elemento) {
  alert("Clica " + elemento.name);              // caja3 / caja4
}

// Manejador 3: la función recibe "event" (el objeto que describe el evento)
function quePasa(evento) {
  document.getElementById("id5").innerHTML = evento.type;   // mouseover / mouseout
}

// El profesor pone onclick="contarClicks()" en la etiqueta <body>. Es lo mismo que:
document.body.onclick = contarClicks;

// Resultados:
//  Clic en CAJA 1  -> alert "Has entrado en la caja 1" (y suma 1 al contador del body)
//  Clic en CAJA 2  -> el contador sube de 2 en 2 (contarClicks se ejecuta en la caja y otra vez en el body)
//  Clic en CAJA 3  -> alert "Clica caja3"      Clic en CAJA 4 -> alert "Clica caja4"
//  Pasar por encima de CAJA 5 -> el div muestra "mouseover"; al salir "mouseout"
//  (El evento "sube" desde el elemento hasta el body: por eso el body también cuenta los clics.
//   Esto se llama propagación o "bubbling".)

// -----------------------------------------------------
// ➕ Otros detalles del modelo básico
// -----------------------------------------------------
// 1) En el manejador pueden ir VARIAS instrucciones separadas por ;
//    <input type="text" size="10" onclick="alert('Hola'); contarClicks();">
// 2) Se puede pasar this Y event a la vez, y más parámetros:
//    <input type="text" id="caja6" onclick="info(this, event, 'extra')">
function info(elemento, evento, texto) {
  console.log(elemento.id + ' / ' + evento.type + ' / ' + texto);
  // caja6 / click / extra
}
// 3) El nombre del manejador = "on" + nombre del evento en inglés:
//    click -> onclick   mouseover -> onmouseover   keyup -> onkeyup
