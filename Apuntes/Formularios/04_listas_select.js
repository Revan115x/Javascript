// =====================================================
// 04 - LISTAS DE VALORES: <select>
// (Ejemplo "ej 04 02 con select" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="04_listas_select.js"></script>
// ➕ El PDF solo muestra una parte del código de este ejemplo (el select y el inicio de calcular()).
//    La parte que calcula el total y escribe el resultado la he completado yo.
//
/* ===== HTML NECESARIO =====
<form name="form_suma">
  <b>Introduce un importe</b>
  <br>
  <p>Importe <input type="text" id="id1" size="4"></p>
  <b>Seleccione un IVA</b>
  <br>
  <select name="campoiva" id="iva" onchange="calcular()">
    <option value="4" selected>4%</option>
    <option value="10">10%</option>
    <option value="21">21%</option>
  </select>
  <p>Resultado <input type="text" id="res" size="8" readonly="readonly"></p>
  <input type="button" value="CALCULAR" onclick="calcular()">
  <p><input type="reset" value="BORRAR"></p>
</form>
===== FIN HTML ===== */

function calcular() {
  // El campo de id="iva" puede tomar los valores 4, 10 o 21
  let iva = Number(document.getElementById("iva").value);
  // o podemos utilizar el name:
  // let iva = Number(document.form_suma.campoiva.value);

  let importe = Number(document.getElementById("id1").value);
  document.getElementById("res").value = importe + importe * iva / 100;
}
// onchange="calcular()" en el select: se recalcula SOLO al cambiar de opción.
// Resultado: importe 100 + IVA 21% -> 121     (100 + 100*21/100)

// ---------- Cómo leer una lista (resumen del profesor) ----------
function leerLista() {
  const dato = document.getElementById("iva");     // "dato" es el elemento select

  console.log(dato.value);                         // 4        valor (atributo value) de la opción seleccionada
  console.log(dato.selectedIndex);                 // 0        posición de la opción seleccionada (empieza en 0)
  console.log(dato.options[dato.selectedIndex].text);   // 4%  texto que ve el usuario
  alert("Has elegido " + dato.options[dato.selectedIndex].text);

  // Forma larga, sin variable (la misma que la anterior):
  // document.getElementById("iva").options[document.getElementById("iva").selectedIndex].text

  console.log(dato.options.length);                // 3        número de opciones
  console.log(dato.options[2].value);              // 21       value de la tercera opción
}

// ---------- Cambiar la selección desde JavaScript ----------
function cambiarLista() {
  const dato = document.getElementById("iva");
  dato.selectedIndex = 1;                          // selecciona por POSICIÓN (la 2.ª opción)
  console.log(dato.value);                         // 10
  dato.value = "21";                               // selecciona por VALUE
  console.log(dato.selectedIndex);                 // 2
}

// ---------- Recorrer todas las opciones ----------
function recorrerOpciones() {
  const dato = document.getElementById("iva");
  for (let i = 0; i < dato.options.length; i++) {
    console.log(i + ": value=" + dato.options[i].value + "  texto=" + dato.options[i].text);
  }
  // 0: value=4  texto=4%
  // 1: value=10  texto=10%
  // 2: value=21  texto=21%
}
