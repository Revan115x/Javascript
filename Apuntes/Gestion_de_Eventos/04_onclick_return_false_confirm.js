// =====================================================
// 04 - USO PARTICULAR DE onclick: return false Y window.confirm
// (Apartado "Uso particular de onclick" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="04_onclick_return_false_confirm.js"></script>
//
/* ===== HTML NECESARIO =====
<a id="enlace1" href="http://www.google.com" onclick="return false">1) ir a google (no abre nunca)</a><br><br>
<a id="enlace2" href="http://www.google.com" onclick="return window.confirm('Seguro??')">2) ir a google (pregunta)</a><br><br>
<a id="enlace3" href="http://www.google.com" onclick="return confirmar('¿Quieres salir de esta página?')">3) con una función</a><br><br>
<a id="enlace4" href="http://www.google.com" onclick="confirmar('¿Quieres salir de esta página?')">4) ERROR: sin return</a><br><br>
<a id="enlace5" href="http://www.google.com">5) con addEventListener</a><br><br>
<form id="formulario" action="http://www.google.com">
  <input type="text" name="q" value="prueba">
  <input type="submit" id="enviar" value="ENVIAR" onclick="return window.confirm('¿Enviar el formulario?')">
</form>
===== FIN HTML ===== */

// Regla (📘): si el manejador onclick DEVUELVE false, se cancela la acción por defecto:
//   - en un enlace (<a>): no se va a la dirección del href
//   - en un botón submit: no se envían los datos del formulario
//   - cualquier otro valor (true, undefined...) deja que la acción continúe

// Enlace 1: return false -> nunca se abre.
// Enlace 2: window.confirm('...') muestra Aceptar/Cancelar y DEVUELVE true (Aceptar) o false (Cancelar).
//           Con "return" delante, el valor llega al navegador: Aceptar -> abre, Cancelar -> no abre.

// Enlace 3: lo mismo, pero con una función propia
function confirmar(mensaje) {
  return window.confirm(mensaje);      // devuelve true / false
}

// Enlace 4: ⚠️ ERROR TÍPICO. onclick="confirmar(...)" SIN "return": el valor se pierde
//           y el enlace se abre aunque el usuario pulse Cancelar.

// Botón submit: onclick="return window.confirm('¿Enviar el formulario?')"
//   Aceptar -> se envía el formulario.   Cancelar -> no se envía.

// ➕ Enlace 5: con addEventListener, "return false" NO cancela la acción.
//    Hay que llamar a evento.preventDefault():
document.getElementById("enlace5").addEventListener("click", function (evento) {
  if (!window.confirm("¿Seguro?")) {
    evento.preventDefault();            // cancela la acción por defecto (ir al enlace)
  }
});

// Resultados:
//  1) Clic -> no pasa nada.
//  2) Clic -> aparece "Seguro??": Aceptar abre Google, Cancelar no.
//  3) Igual con el mensaje "¿Quieres salir de esta página?".
//  4) Aparece la pregunta, pero SIEMPRE abre Google (fallo por falta de return).
//  5) Aparece "¿Seguro?": Aceptar abre Google, Cancelar no.
