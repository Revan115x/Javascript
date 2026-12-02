// =====================================================
// 03 - COLECCIÓN document.forms (FORMULARIOS Y SUS CAMPOS)
// (Ejemplo 03 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y, al final: <script src="03_document_forms.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="form1">
  Un campo <input type="text" name="campo1" value="20">
  <br><br>
  Otro campo <input type="text" name="campo2" value="40">
  <br><br>
  Y otro más<input type="text" name="campo3" value="50">
  <br><br>
</form>
<form name="form2">
  <input type="button" value="limpiar" onclick="limpiar()">
</form>
<form name="form3">
</form>
===== FIN HTML ===== */

function mostrar() {
  console.log(document.forms.length);                 // 3  (formularios del documento)

  // Recorremos formularios (i) y los elementos de cada formulario (j)
  // OJO: el PDF escribe "for (i=0; ...)" sin let; aquí se declara con let.
  for (let i = 0; i < document.forms.length; i++) {
    console.log(document.forms[i].name + ' ' + document.forms[i].elements);
    // form1 [object HTMLFormControlsCollection]
    // form2 [object HTMLFormControlsCollection]
    // form3 [object HTMLFormControlsCollection]
    for (let j = 0; j < document.forms[i].elements.length; j++) {
      console.log(document.forms[i].name + ' ' + document.forms[i].elements[j].value);
    }
    // form1 20
    // form1 40
    // form1 50
    // form2 limpiar      (el botón también es un elemento del formulario)
    // (form3 no tiene elementos, no imprime nada)
  }

  // Otra forma: por NOMBRE, con corchetes (name del formulario y name del campo)
  console.log(document.forms["form1"]["campo2"].value);    // 40

  // Otras formas equivalentes (ampliación)
  console.log(document.forms[0].elements["campo2"].value); // 40
  console.log(document.forms.form1.campo2.value);          // 40  (con puntos, sin comillas)
  console.log(document.forms[0].elements.length);          // 3
  console.log(document.forms[0].elements[0].name);         // campo1
}

// reset() devuelve los campos a sus valores INICIALES (los del atributo value del HTML).
// ⚠️ NO los deja vacíos: aquí volverían a 20, 40 y 50.
// OJO: se escribe con el ÍNDICE o el nombre del formulario: document.forms[0].reset()
//      (el PDF pone document.forms[].reset() a modo de plantilla, pero así no funciona).
function limpiar() {
  document.forms[0].reset();
}

window.onload = mostrar;
