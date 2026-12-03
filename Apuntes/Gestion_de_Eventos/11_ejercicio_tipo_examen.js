// =====================================================
// 11 - EJERCICIO TIPO EXAMEN (resuelto): TARJETA DE CONTACTO CON EVENTOS
// =====================================================
// ENUNCIADO:
//  Crea una página con un título, un formulario con un campo "nombre" (máximo 20 caracteres),
//  un botón ENVIAR y una zona de ratón. Programa:
//   1) Al obtener el foco el campo "nombre" se pone con fondo amarillo claro (focus).
//   2) Al perder el foco se quita el fondo; si está vacío, el borde se pone rojo (blur).
//   3) Mientras se escribe, mostrar cuántos caracteres lleva (keyup).
//   4) Al pasar el ratón por el botón ENVIAR, mostrar un texto de ayuda; al salir, quitarlo
//      (mouseover / mouseout).
//   5) Al hacer doble clic en el título, ocultar/mostrar el formulario (dblclick, display).
//   6) En la zona de ratón mostrar las coordenadas del puntero dentro de ella (mousemove)
//      y "fuera" cuando salga (mouseleave). Usa addEventListener.
//   7) Al enviar: si el nombre está vacío, alert, foco al campo y no enviar; si no, pedir
//      confirmación con confirm (si el usuario cancela, no se envía).
//
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="11_ejercicio_tipo_examen.js"></script>
//
/* ===== HTML NECESARIO =====
<h3 id="titulo" ondblclick="alternarFormulario()">Contacto (doble clic para ocultar/mostrar el formulario)</h3>
<form name="contacto" id="formulario" onsubmit="return enviar()">
  Nombre: <input type="text" id="nombre" maxlength="20"
          onfocus="resaltar(this)" onblur="comprobar(this)" onkeyup="contarCaracteres()"><br>
  Caracteres: <span id="contador">0</span>/20<br><br>
  <input type="submit" value="ENVIAR" onmouseover="mostrarAyuda('Pulsa para enviar')" onmouseout="mostrarAyuda('')">
  <span id="textoAyuda"></span>
</form>
<br>
<div id="zona" style="width:200px;height:80px;background:#b0c4de">Mueve el ratón aquí</div>
<p id="coordenadas"></p>
===== FIN HTML ===== */

// ---------- 1) y 2) focus / blur ----------
function resaltar(campo) {
  campo.style.backgroundColor = "lightyellow";
}
function comprobar(campo) {
  campo.style.backgroundColor = "";
  if (campo.value.length == 0) {
    campo.style.borderColor = "red";
  } else {
    campo.style.borderColor = "";
  }
}

// ---------- 3) keyup ----------
function contarCaracteres() {
  document.getElementById("contador").innerHTML = document.getElementById("nombre").value.length;
}

// ---------- 4) mouseover / mouseout ----------
function mostrarAyuda(texto) {
  document.getElementById("textoAyuda").innerHTML = texto;
}

// ---------- 5) dblclick ----------
function alternarFormulario() {
  const f = document.getElementById("formulario");
  if (f.style.display === "none") {
    f.style.display = "block";
  } else {
    f.style.display = "none";
  }
}

// ---------- 6) mousemove / mouseleave con addEventListener ----------
const zona = document.getElementById("zona");
zona.addEventListener("mousemove", function (evento) {
  document.getElementById("coordenadas").innerHTML = "x: " + evento.clientX + "  y: " + evento.clientY;
});
zona.addEventListener("mouseleave", function () {
  document.getElementById("coordenadas").innerHTML = "fuera";
});

// ---------- 7) submit ----------
function enviar() {
  const nombre = document.getElementById("nombre");
  if (nombre.value.length == 0) {
    alert("El nombre es obligatorio");
    nombre.focus();
    return false;                                      // no se envía
  }
  return window.confirm("¿Enviar los datos de " + nombre.value + "?");   // Aceptar: true / Cancelar: false
}

// Resultados esperados:
//  - Clic en el campo: fondo amarillo claro. Salir con el campo vacío: borde rojo y sin fondo.
//  - Escribir "Ana": el contador pasa de 0 a 3.
//  - Ratón sobre ENVIAR: aparece "Pulsa para enviar"; al salir desaparece.
//  - Doble clic en el título: el formulario se oculta; otro doble clic: se muestra.
//  - Ratón dentro de la zona azul: "x: 120  y: 300" (cambia al moverlo); al salir: "fuera".
//  - ENVIAR vacío: alert y foco en el campo. ENVIAR con "Ana": pregunta "¿Enviar los datos de Ana?".
