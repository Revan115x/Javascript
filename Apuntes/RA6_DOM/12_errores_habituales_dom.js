// =====================================================
// 12 - ERRORES HABITUALES CON EL DOM (y cómo evitarlos)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="12_errores_habituales_dom.js"></script>
//
/* ===== HTML NECESARIO =====
<div id="contenedor">
  <p id="uno" class="x">Uno</p>
  <p class="x">Dos</p>
  <p class="x">Tres</p>
  <p class="x">Cuatro</p>
</div>
<p id="otro">Otro</p>
===== FIN HTML ===== */

function probar() {

  // ERROR 1: usar un id que no existe (o escribirlo con "#")
  //          getElementById devuelve null y al usar null.innerHTML salta un error.
  console.log(document.getElementById('#uno'));       // null   (con getElementById NO se pone #)
  try {
    document.getElementById('noExiste').innerHTML = 'x';
  } catch (e) {
    console.log('Error 1:', e.name);                  // Error 1: TypeError
  }
  // Solución: comprobar antes  ->  if (elemento !== null) { ... }

  // ERROR 2: escribir mal el nombre del método (JavaScript distingue mayúsculas)
  console.log(typeof document.getElementByID);        // undefined   (el correcto es getElementById)

  // ERROR 3: tratar una COLECCIÓN como si fuera UN elemento
  console.log(document.getElementsByTagName('p').innerHTML);      // undefined
  console.log(document.getElementsByTagName('p')[0].innerHTML);   // Uno   (hay que indicar el índice)
  console.log(document.getElementsByName('nada').length);         // 0     (colección vacía)

  // ERROR 4: creer que firstChild es el primer elemento (puede ser un nodo de texto con espacios)
  const cont = document.getElementById('contenedor');
  console.log(cont.firstChild.nodeType);              // 3        (texto: el salto de línea del HTML)
  console.log(cont.firstChild.innerHTML);             // undefined
  console.log(cont.getElementsByTagName('p')[0].innerHTML);   // Uno   (así se evita el problema)

  // ERROR 5: crear un elemento y olvidar insertarlo (createElement NO lo muestra)
  const suelto = document.createElement('p');
  suelto.innerHTML = 'No me ve nadie';
  console.log(suelto.parentNode);                     // null   (no está en el documento)
  // Solución: cont.appendChild(suelto);

  // ERROR 6: removeChild desde un padre que NO es el padre real
  try {
    document.getElementById('otro').removeChild(document.getElementById('uno'));
  } catch (e) {
    console.log('Error 6:', e.name);                  // Error 6: NotFoundError
  }
  // Solución: pborrar.parentNode.removeChild(pborrar);

  // ERROR 7: confundir el orden de los parámetros
  //   replaceChild(NUEVO, VIEJO)
  //   insertBefore(NUEVO, REFERENCIA)   -> el nuevo va primero en las dos

  // ERROR 8: borrar elementos recorriendo una colección "viva" hacia delante
  const xs = document.getElementsByClassName('x');
  console.log(xs.length);                             // 4
  for (let i = 0; i < xs.length; i++) {
    xs[i].parentNode.removeChild(xs[i]);              // al borrar, la colección se acorta sola
  }
  console.log(xs.length);                             // 2   ¡No se han borrado todos!
  // Solución: borrar siempre el primero mientras queden elementos
  while (xs.length > 0) {
    xs[0].parentNode.removeChild(xs[0]);
  }
  console.log(xs.length);                             // 0

  // ERROR 9: ejecutar el script ANTES de que exista el HTML (script en <head> sin esperar).
  //   Los elementos aún no existen y getElementById devuelve null.
  //   Solución: window.onload = funcion;  o  <body onload="funcion()">  o poner el <script> al final del <body>.
}

window.onload = probar;
