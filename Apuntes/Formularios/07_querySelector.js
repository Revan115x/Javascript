// =====================================================
// 07 - querySelector() Y querySelectorAll(): seleccionar con selectores CSS
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="07_querySelector.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="f1">
  <input type="text" id="nombre" class="campo" value="Ana">
  <input type="text" id="apellido" class="campo" value="López">
  <input type="checkbox" name="extra" value="a" checked>
  <input type="checkbox" name="extra" value="b">
  <input type="checkbox" name="extra" value="c" checked>
  <input type="radio" name="nivel" value="1">
  <input type="radio" name="nivel" value="2" checked>
  <input type="radio" name="nivel" value="3">
  <p id="mensaje">Hola</p>
</form>
===== FIN HTML ===== */

function probar() {
  // ---------- querySelector: devuelve el PRIMER elemento que coincide ----------
  // Por id (con #)
  const nombre = document.querySelector('#nombre');
  console.log(nombre.value);                       // Ana
  // Por clase (con punto)
  const primero = document.querySelector('.campo');
  console.log(primero.id);                         // nombre   (el primero de los dos con esa clase)
  // Por etiqueta (sin nada)
  const p = document.querySelector('p');
  console.log(p.innerHTML);                        // Hola
  // Combinaciones: etiqueta + atributo
  const check = document.querySelector('input[type="checkbox"]');
  console.log(check.value);                        // a

  // Sirve para LEER y para MODIFICAR (contenido, atributos, estilo...)
  document.querySelector('#mensaje').innerHTML = 'Hola mundo';
  document.querySelector('#mensaje').style.color = 'blue';
  console.log(document.querySelector('#mensaje').innerHTML);   // Hola mundo

  // Si no existe ningún elemento que coincida, devuelve null
  console.log(document.querySelector('#noExiste'));            // null

  // ---------- querySelectorAll: devuelve TODOS los que coinciden (lista de nodos) ----------
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  console.log(String(checkboxes));                 // [object NodeList]
  console.log(checkboxes.length);                  // 3

  let marcados = 0;
  for (let i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) marcados++;
  }
  console.log(marcados);                           // 2

  // ➕ Una NodeList sí admite forEach (una HTMLCollection no)
  checkboxes.forEach(function (c) {
    console.log(c.value + ' -> ' + c.checked);
  });
  // a -> true
  // b -> false
  // c -> true

  // Si no hay coincidencias, querySelectorAll devuelve una lista VACÍA (no null)
  console.log(document.querySelectorAll('.noExiste').length);  // 0

  // ---------- Muy útil con formularios: el radio MARCADO de un grupo ----------
  const nivel = document.querySelector('input[name="nivel"]:checked');
  console.log(nivel.value);                        // 2
  // (si no hubiera ninguno marcado, nivel sería null)

  // ---------- Equivalencias con lo que ya conocemos ----------
  // document.querySelector('#nombre')       <->  document.getElementById('nombre')
  // document.querySelectorAll('.campo')     <->  document.getElementsByClassName('campo')
  // document.querySelectorAll('p')          <->  document.getElementsByTagName('p')
  // document.querySelectorAll('[name="extra"]') <-> document.getElementsByName('extra')
}

window.onload = probar;
