// =====================================================
// 09 - ERRORES HABITUALES CON FORMULARIOS
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="09_errores_habituales_formularios.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="f1">
  <input type="text" id="a" value="3">
  <input type="text" id="b" value="4">
  <input type="text" id="vacio" value="">
  <input type="text" id="decimal" value="3,5">
  <input type="checkbox" id="chk" checked>
  <input type="checkbox" id="chk2" value="si">
  <select id="sel">
    <option value="10">Diez euros</option>
    <option value="20" selected>Veinte euros</option>
  </select>
  <input type="radio" name="grupo" value="x">
  <input type="radio" name="grupo" value="y">
  <input type="text" id="campo">
</form>
===== FIN HTML ===== */

function probar() {

  // ERROR 1: sumar sin convertir con Number(): value es TEXTO, y texto + texto = texto unido
  const a = document.getElementById("a");
  const b = document.getElementById("b");
  console.log(a.value + b.value);                  // 34   ✘
  console.log(Number(a.value) + Number(b.value));  // 7    ✔

  // ERROR 2: fiarse de isNaN con un campo vacío (el texto vacío se convierte en 0)
  const vacio = document.getElementById("vacio");
  console.log(isNaN(vacio.value));                 // false  <- ¡parece un número!
  console.log(Number(vacio.value));                // 0
  console.log(isNaN("abc"));                       // true
  console.log(isNaN("12"));                        // false
  console.log(isNaN("  "));                        // false  (solo espacios -> también 0)
  // Solución: comprobar ANTES value.length == 0 (como hace el profesor)

  // ERROR 3: el decimal con coma no es un número en JavaScript: se escribe con PUNTO
  console.log(Number(document.getElementById("decimal").value));   // NaN   ("3,5")
  console.log(Number("3.5"));                                      // 3.5

  // ERROR 4: usar .value de un checkbox para saber si está marcado (hay que usar .checked)
  console.log(document.getElementById("chk").value);    // on     (no dice si está marcado)
  console.log(document.getElementById("chk").checked);  // true   ✔
  console.log(document.getElementById("chk2").value);   // si     (es el value del HTML, esté marcado o no)

  // ERROR 5: confundir el value de un select con el texto que ve el usuario
  const sel = document.getElementById("sel");
  console.log(sel.value);                               // 20
  console.log(sel.options[sel.selectedIndex].text);     // Veinte euros
  console.log(sel.selectedIndex);                       // 1   (empieza en 0)

  // ERROR 6: tratar la lista de getElementsByName como si fuera UN elemento
  const radios = document.getElementsByName("grupo");
  console.log(radios.value);                            // undefined  ✘ (la lista no tiene value)
  console.log(radios[0].value);                         // x          ✔ (con índice)
  // Y para saber cuál está marcado hay que RECORRER la lista preguntando por .checked

  // ERROR 7: escribir readonly en minúsculas en JavaScript (la propiedad es readOnly)
  const campo = document.getElementById("campo");
  campo.readonly = true;                                // no hace nada: crea una propiedad inventada
  console.log(campo.readOnly);                          // false  ✘
  campo.readOnly = true;                                // ✔
  console.log(campo.readOnly);                          // true
  // (En el HTML sí se escribe en minúsculas: <input readonly>)

  // ERROR 8: disabled en lugar de readOnly cuando quieres que el dato SE ENVÍE
  //   disabled -> no se envía al servidor      readOnly -> sí se envía

  // ERROR 9: id y name mezclados
  //   document.getElementById("nombre")  -> busca por ID
  //   document.f1.nombre                 -> busca por NAME dentro del formulario f1
  //   Si el campo solo tiene id (sin name), document.f1.a NO funciona.

  // ERROR 10: olvidar el "return" tras un alert de validación: la función seguiría calculando
  // ERROR 11: errores de escritura en el HTML ("cheked" en vez de "checked", comillas sin cerrar...)
  //           y radios del mismo grupo con name distinto (entonces se pueden marcar varios)
  // ERROR 12: ejecutar getElementById con un id que no existe -> null -> .value da TypeError
  try {
    document.getElementById("noExiste").value;
  } catch (e) {
    console.log(e.name);                                // TypeError
  }
}

window.onload = probar;
