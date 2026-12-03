// =====================================================
// 10 - EJERCICIO TIPO EXAMEN (resuelto): FORMULARIO DE PEDIDO
// =====================================================
// ENUNCIADO:
//  Crea un formulario de pedido con: nombre (text), cantidad (number, de 1 a 10),
//  producto (select con precios), extras (checkbox con el mismo name) y tipo de envío (radio).
//  Al pulsar CALCULAR:
//   1) Valida que el nombre no esté vacío y que la cantidad sea un número entre 1 y 10
//      (si falla: alert, el foco al campo y salir).
//   2) Valida que se haya elegido un tipo de envío (si no: alert "Elige un tipo de envío").
//   3) Total = cantidad x precio del producto + extras marcados + coste del envío.
//   4) Muestra el total en el campo "Total" (solo lectura) y un resumen en un <div>.
//  El botón BORRAR debe dejar el formulario y el resumen vacíos.
//
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="10_ejercicio_tipo_examen.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="pedido">
  Nombre: <input type="text" id="nombre" size="20"><br><br>
  Cantidad: <input type="number" id="cantidad" min="1" max="10"><br><br>
  Producto:
  <select id="producto">
    <option value="10">Libreta (10€)</option>
    <option value="25">Mochila (25€)</option>
    <option value="40">Auriculares (40€)</option>
  </select><br><br>
  Extras:
  <input type="checkbox" name="extra" value="5"> Regalo (5€)
  <input type="checkbox" name="extra" value="3"> Tarjeta (3€)<br><br>
  Envío:
  <input type="radio" name="envio" value="0"> Recogida (0€)
  <input type="radio" name="envio" value="4"> Estándar (4€)
  <input type="radio" name="envio" value="9"> Urgente (9€)<br><br>
  Total: <input type="text" id="total" size="8" readonly><br><br>
  <input type="button" value="CALCULAR" onclick="calcular()">
  <input type="reset" value="BORRAR" onclick="limpiarResumen()">
</form>
<div id="resumen"></div>
===== FIN HTML ===== */

function calcular() {
  // ---------- 1) Validar nombre y cantidad ----------
  const nombre = document.getElementById("nombre");
  const cantidad = document.getElementById("cantidad");

  if (nombre.value.length == 0) {
    alert("Escribe tu nombre");
    nombre.focus();
    return;
  }
  if (cantidad.value.length == 0 || isNaN(cantidad.value)) {
    alert("La cantidad debe ser un número");
    cantidad.focus();
    return;
  }
  if (Number(cantidad.value) < 1 || Number(cantidad.value) > 10) {
    alert("La cantidad debe estar entre 1 y 10");
    cantidad.focus();
    return;
  }

  // ---------- 2) Radio: ¿hay un envío elegido? ----------
  const envios = document.getElementsByName("envio");
  let envio = -1;                                   // -1 = ninguno elegido
  for (let i = 0; i < envios.length; i++) {
    if (envios[i].checked) {
      envio = Number(envios[i].value);
      break;
    }
  }
  if (envio == -1) {
    alert("Elige un tipo de envío");
    return;
  }

  // ---------- 3) Calcular el total ----------
  const lista = document.getElementById("producto");           // select
  const precio = Number(lista.value);                          // value de la opción elegida
  const nombreProducto = lista.options[lista.selectedIndex].text;   // texto que ve el usuario

  let extras = 0;                                              // checkbox con el mismo name
  const checks = document.getElementsByName("extra");
  for (let i = 0; i < checks.length; i++) {
    if (checks[i].checked) {
      extras += Number(checks[i].value);
    }
  }

  const total = Number(cantidad.value) * precio + extras + envio;

  // ---------- 4) Mostrar resultados ----------
  document.getElementById("total").value = total;
  document.getElementById("resumen").innerHTML =
    "<p>" + nombre.value + " ha pedido " + cantidad.value + " x " + nombreProducto +
    " (extras: " + extras + "€, envío: " + envio + "€). Total: " + total + "€</p>";
}

function limpiarResumen() {
  document.getElementById("resumen").innerHTML = "";
}

// Resultado esperado (nombre Ana, cantidad 2, Mochila, los dos extras, envío Estándar):
//   Total = 2 x 25 + (5 + 3) + 4 = 62
//   Resumen: "Ana ha pedido 2 x Mochila (25€) (extras: 8€, envío: 4€). Total: 62€"
// Otros casos:
//   nombre vacío                 -> alert "Escribe tu nombre" y el cursor vuelve al nombre
//   cantidad = 11                -> alert "La cantidad debe estar entre 1 y 10"
//   ningún radio marcado         -> alert "Elige un tipo de envío"
