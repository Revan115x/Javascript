// =====================================================
// 02 - addEventListener() Y removeEventListener()
// (Ejemplo 2.html del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="02_addEventListener_removeEventListener.js"></script>
// (el script debe ir al FINAL del body para que los botones ya existan)
//
/* ===== HTML NECESARIO =====
<h2>JavaScript addEventListener()</h2>
<p>Podemos añadir varios manejadores de eventos mediante addEventListener</p>
<button id="boton" onclick="alert('Ahora verás')">Púlsame</button>
<button id="botonaux" onclick="alert('Ahora verás')">Soy un auxiliar</button>
<button id="boton3">Con parámetros</button>
===== FIN HTML ===== */

var x = document.getElementById("boton");
x.addEventListener("click", funcionUna);        // 1.er manejador añadido (se AÑADE, no sustituye)
x.addEventListener("click", funcionOtra);       // 2.º manejador para el MISMO evento
document.getElementById("botonaux").onclick = funcionCambio;   // asignar a onclick SUSTITUYE al anterior

function funcionUna() {
  alert("Hola, soy Una.\nMe ejecuto primero ");
}
function funcionOtra() {
  alert("Hola, soy Otra.\nMe ejecuto después");
  x.removeEventListener("click", funcionOtra);  // se elimina a sí misma: solo se ejecuta UNA vez
}
function funcionCambio() {
  alert("Hola, soy anulador.\nAnulo el onclick inicial del elemento");
}

// Resultados al pulsar el botón "Púlsame":
//  1.ª vez: "Ahora verás"  ->  "Hola, soy Una..."  ->  "Hola, soy Otra..."
//           (primero el onclick escrito en el HTML, luego los añadidos con addEventListener, en orden)
//  2.ª vez y siguientes: "Ahora verás"  ->  "Hola, soy Una..."   (funcionOtra ya fue eliminada)
// Resultado al pulsar "Soy un auxiliar":
//  solo "Hola, soy anulador..."  (el onclick="alert('Ahora verás')" del HTML fue sustituido)

// -----------------------------------------------------
// ➕ Sintaxis y detalles
// -----------------------------------------------------
//   elemento.addEventListener("evento", funcion);      // el evento SIN "on": "click", no "onclick"
//   elemento.removeEventListener("evento", funcion);   // hay que pasar la MISMA función
//
// La función se pasa SIN paréntesis (se pasa la función, no su resultado).
// Si necesitas pasarle parámetros, se envuelve en otra función:
function saludar(nombre) {
  console.log("Hola " + nombre);
}
document.getElementById("boton3").addEventListener("click", function () {
  saludar("Ana");                                // al pulsar -> Hola Ana
});

// Los manejadores reciben automáticamente el objeto event como parámetro,
// y dentro de una función normal "this" es el elemento:
document.getElementById("boton3").addEventListener("click", function (evento) {
  console.log(evento.type + " en " + this.id);   // click en boton3
});

// ⚠️ Una función anónima NO se puede eliminar después: para poder usar
//    removeEventListener hay que dar un nombre a la función (como funcionOtra).
