// =====================================================
// 08 - LEER/MODIFICAR value, disabled, readOnly Y VALIDACIÓN
// (Apartado "Para acabar" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="08_value_disabled_readonly_validacion.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="f1">
  Nombre: <input type="text" id="nombre"><br><br>
  Edad (18-99): <input type="number" id="edad" min="18" max="99" required><br><br>
  <input type="button" id="enviar" value="ENVIAR" onclick="validar()">
</form>
===== FIN HTML ===== */

function probar() {
  // ---------- 1) LEER y MODIFICAR value ----------
  const nombre = document.getElementById("nombre");
  nombre.value = "Ana";                      // modificar: asignación
  console.log(nombre.value);                 // Ana     (leer)

  // ---------- 2) disabled y readOnly ----------
  // disabled: el control queda DESACTIVADO (no se puede usar ni modificar y NO se envía al servidor)
  document.getElementById("enviar").disabled = true;
  console.log(document.getElementById("enviar").disabled);    // true

  // readOnly: se ve y se puede leer/seleccionar, pero NO se puede editar (sí se envía al servidor)
  document.getElementById("nombre").readOnly = true;          // ¡OJO!: readOnly con O mayúscula
  console.log(document.getElementById("nombre").readOnly);    // true

  // Volver a activarlos
  document.getElementById("enviar").disabled = false;
  document.getElementById("nombre").readOnly = false;
}

// ---------- 3) VALIDACIÓN: la que se hace desde HTML ----------
// <input type="number" id="edad" min="18" max="99" required>
//   required -> obligatorio       min / max -> valores permitidos
// Estas reglas SOLO las aplica el navegador al ENVIAR el formulario (botón type="submit").
// Con un botón type="button" + onclick NO se aplican solas.

// ---------- 4) VALIDACIÓN: comprobaciones adicionales y personalizadas con JavaScript ----------
function validar() {
  const nombre = document.getElementById("nombre");
  const edad = document.getElementById("edad");

  if (nombre.value.length == 0) {
    alert("El nombre es obligatorio");
    nombre.focus();
    return;
  }
  if (edad.value.length == 0 || isNaN(edad.value)) {
    alert("La edad debe ser un número");
    edad.focus();
    return;
  }
  if (Number(edad.value) < 18 || Number(edad.value) > 99) {
    alert("La edad debe estar entre 18 y 99");
    edad.focus();
    return;
  }
  alert("Datos correctos");
}

// ➕ AMPLIACIÓN: pedirle al navegador que aplique las reglas HTML (required, min, max...)
// desde JavaScript: checkValidity() devuelve true / false.
function validarConHTML() {
  const edad = document.getElementById("edad");
  console.log(edad.checkValidity());
}
// edad vacía (required)  -> false
// edad = 17 (min 18)     -> false
// edad = 30              -> true

// ⚠️ La validación del navegador NO sustituye a la del servidor: el usuario puede
// desactivar JavaScript o modificar la página, así que el servidor siempre debe volver a validar.

window.onload = probar;
