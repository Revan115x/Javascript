// =====================================================
// 02 - CAMPOS TEXT: FORMULARIO QUE SUMA DOS NÚMEROS
// (Ejemplo ej 04 01 del profesor: sumar con name, con id y validando primero)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="02_campos_text_suma.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="form_suma">
  <b>Introduce dos números</b>
  <br>
  <p>Número 1 <input type="text" name="n1" id="id1" size="4">
     Número 2 <input type="text" name="n2" id="id2" size="4"></p>
  <p>Resultado <input type="text" name="res" id="idres" size="4" readonly="readonly"></p>
  <input type="button" value="SUMAR con name" onclick="calcular1()">
  <input type="button" value="SUMAR con id" onclick="calcular2()">
  <input type="button" value="SUMAR validando (con id)" onclick="calcular3()">
  <input type="reset" value="BORRAR">
</form>
===== FIN HTML ===== */

// ---------- 1) SUMAR con name ----------
function calcular1() {
  // value SIEMPRE es texto: hay que convertirlo con Number()
  let suma = Number(document.form_suma.n1.value) + Number(document.form_suma.n2.value);
  document.form_suma.res.value = suma;
}

// ---------- 2) SUMAR con id ----------
function calcular2() {
  let suma = Number(document.getElementById("id1").value)
           + Number(document.getElementById("id2").value);
  document.getElementById("idres").value = suma;
}

// ---------- 3) SUMAR validando primero ----------
function calcular3() {
  // Campo 1
  if (document.getElementById("id1").value.length == 0) {   // ¿han escrito algo?
    alert("campo vacio");
    document.getElementById("id1").focus();                 // pone el cursor en el campo
    return;                                                 // sale de la función: no sigue calculando
  }
  if (isNaN(document.getElementById("id1").value)) {        // ¿NO es un número?
    alert("campo no numérico");
    document.getElementById("id1").focus();
    return;
  }

  // Campo 2 (guardamos el elemento en una variable para escribir menos)
  let campo = document.getElementById("id2");               // (el PDF no pone let: sería variable global)
  if (campo.value.length == 0) {
    alert("campo vacio");
    campo.focus();
    return;
  }
  if (isNaN(campo.value)) {
    alert("campo no numérico");
    campo.focus();
    return;
  }

  // Si llegamos aquí, los dos campos son correctos
  let suma = Number(document.getElementById("id1").value) + Number(campo.value);
  document.getElementById("idres").value = suma;
}

// Resultados:
//  n1 = 3, n2 = 4    -> calcular1(), calcular2() y calcular3() ponen 7 en el campo Resultado
//  n1 = 2.5, n2 = 1  -> 3.5      (el decimal se escribe con PUNTO)
//  n1 vacío          -> calcular3(): alert "campo vacio" y el cursor vuelve a Número 1
//  n1 = "abc"        -> calcular3(): alert "campo no numérico"
//  n1 vacío, n2 = 5  -> calcular1() NO avisa: Number("") vale 0, así que muestra 5 (por eso se valida)
//
// ¿Por qué comprobar primero value.length y luego isNaN?
//  Porque isNaN("") devuelve false (el texto vacío se convierte en 0): sin el primer if,
//  un campo vacío se aceptaría como si fuera un número.
//
// Para ver cómo se concatenan los textos si NO se usa Number():
console.log("3" + "4");            // 34   (texto + texto = texto unido)
console.log(Number("3") + Number("4"));   // 7
