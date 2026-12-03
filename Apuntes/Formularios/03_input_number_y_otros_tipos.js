// =====================================================
// 03 - type="number" Y OTROS TIPOS DE input (date, time, color, range, file)
// (Ejemplo "ej 04 01 con input number" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="03_input_number_y_otros_tipos.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="form_suma">
  <b>Introduce dos números</b>
  <br>
  <p>Número 1 <input type="number" id="id1"></p>
  <p>Número 2 <input type="number" id="id2"></p>
  <p>Resultado <input type="number" id="idres" readonly="readonly"></p>
  <input type="button" value="SUMAR" onclick="calcular()">
  <input type="reset" value="BORRAR">

  <hr>
  Fecha: <input type="date" id="fecha" value="2026-12-03"><br>
  Hora: <input type="time" id="hora" value="18:30"><br>
  Color: <input type="color" id="color" value="#ff0000"><br>
  Barra: <input type="range" id="barra" min="0" max="100" value="50"><br>
  Archivo: <input type="file" id="archivo"><br>
  <input type="button" value="LEER OTROS TIPOS" onclick="leerOtros()">
  <input type="button" value="CAMBIAR OTROS TIPOS" onclick="cambiarOtros()">
</form>
===== FIN HTML ===== */

function calcular() {
  const campo1 = document.getElementById("id1");
  const campo2 = document.getElementById("id2");

  if (campo1.value.length == 0) {
    alert("campo vacio");
    campo1.focus();
    return;
  }
  if (campo2.value.length == 0) {
    alert("campo vacio");
    campo2.focus();
    return;
  }

  // Aunque el campo sea type="number", value devuelve un TEXTO
  console.log(typeof campo1.value);                       // string
  console.log("Suma sin hacer Number " + (campo1.value + campo2.value));   // si escribes 3 y 4 -> 34
  let suma = Number(campo1.value) + Number(campo2.value);                  // 7
  console.log("Suma con Number " + suma);
  document.getElementById("idres").value = suma;
}
// Ventaja de type="number": el navegador NO deja escribir letras (solo cifras, signo y punto decimal).
// Si hay algo no válido, value devuelve "" (cadena vacía), por eso se sigue comprobando value.length.

// ---------- Otros tipos de input: todos se leen con .value (que siempre es texto) ----------
function leerOtros() {
  console.log(document.getElementById("fecha").value);    // 2026-12-03   (formato año-mes-día)
  console.log(document.getElementById("hora").value);     // 18:30        (formato hh:mm)
  console.log(document.getElementById("color").value);    // #ff0000      (color en hexadecimal)
  console.log(document.getElementById("barra").value);    // 50           (texto, no número: usa Number())
  console.log(Number(document.getElementById("barra").value) + 10);   // 60

  // type="file": el valor es la ruta falsa; los archivos elegidos están en .files
  const archivo = document.getElementById("archivo");
  console.log(archivo.files.length);                      // 0  (si no se ha elegido ninguno)
  // Si hay uno elegido:  archivo.files[0].name  -> nombre del archivo
}

// Cambiar valores desde JavaScript
function cambiarOtros() {
  document.getElementById("fecha").value = "2027-01-15";
  document.getElementById("barra").value = 80;
  document.getElementById("color").value = "#00ff00";
}
