// =====================================================
// 05 - getElementById() Y getElementsByName()
// (Ejemplo 05 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="05_getElementById_getElementsByName.js"></script>
//
/* ===== HTML NECESARIO =====
<p id="saludo">Hola</p>
<input type="text" name="nombre" value="Ana">
<input type="radio" name="color" value="rojo"> Rojo
<input type="radio" name="color" value="verde" checked> Verde
<input type="radio" name="color" value="azul"> Azul
===== FIN HTML ===== */

function probar() {
  // ---------- getElementById: devuelve UN elemento (o null si no existe) ----------
  const saludo = document.getElementById('saludo');
  console.log(saludo.innerHTML);              // Hola
  saludo.innerHTML = 'Hola mundo';            // modificar el contenido
  console.log(saludo.innerHTML);              // Hola mundo

  console.log(document.getElementById('noExiste'));   // null  (no da error, devuelve null)

  // ---------- getElementsByName: devuelve una COLECCIÓN (aunque solo haya uno) ----------
  const nombres = document.getElementsByName('nombre');
  console.log(String(nombres));               // [object NodeList]
  console.log(nombres.length);                // 1
  console.log(nombres[0].value);              // Ana     <- hay que poner [0]
  console.log(nombres.value);                 // undefined  <- ERROR TÍPICO: la colección no tiene value

  // ---------- Radio buttons: comparten el mismo name ----------
  const colores = document.getElementsByName('color');
  console.log(colores.length);                // 3
  let elegido = null;
  for (let i = 0; i < colores.length; i++) {
    if (colores[i].checked) {                 // checked: true si está marcado
      elegido = colores[i].value;
    }
  }
  console.log(elegido);                       // verde

  // Cambiar el valor de un input
  document.getElementsByName('nombre')[0].value = 'Luis';
  console.log(document.getElementsByName('nombre')[0].value);   // Luis
}

window.onload = probar;
