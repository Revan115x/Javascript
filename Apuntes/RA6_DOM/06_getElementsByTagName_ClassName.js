// =====================================================
// 06 - getElementsByTagName() Y getElementsByClassName()
// (Ejemplo 06 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="06_getElementsByTagName_ClassName.js"></script>
//
/* ===== HTML NECESARIO =====
<h3>Título</h3>
<p>Primero</p>
<p class="destacado">Segundo</p>
<p class="destacado">Tercero</p>
<div id="caja"><p>Dentro de caja</p></div>
===== FIN HTML ===== */

function probar() {
  // ---------- getElementsByTagName: por nombre de etiqueta ----------
  const parrafos = document.getElementsByTagName('p');   // empieza a buscar en "document"
  console.log(String(parrafos));        // [object HTMLCollection]   (no es un array real)
  console.log(parrafos.length);         // 4
  console.log(parrafos[0].innerHTML);   // Primero

  for (let i = 0; i < parrafos.length; i++) {
    console.log(i + ' -> ' + parrafos[i].innerHTML);
  }
  // 0 -> Primero
  // 1 -> Segundo
  // 2 -> Tercero
  // 3 -> Dentro de caja

  // También se puede buscar SOLO dentro de un elemento (el punto de partida es ese elemento)
  const caja = document.getElementById('caja');
  console.log(caja.getElementsByTagName('p').length);    // 1

  // ---------- getElementsByClassName: por valor del atributo class ----------
  const destacados = document.getElementsByClassName('destacado');
  console.log(String(destacados));      // [object HTMLCollection]
  console.log(destacados.length);       // 2
  console.log(destacados[1].innerHTML); // Tercero

  // Aplicar un cambio a todos los elementos de la colección
  for (let i = 0; i < destacados.length; i++) {
    destacados[i].style.color = 'red';  // ampliación: cambiar el estilo con la propiedad style
  }
  console.log(destacados[0].style.color);   // red

  // -----------------------------------------------------
  // ➕ Detalles que conviene saber sobre las colecciones
  // -----------------------------------------------------
  // 1) No son arrays: no tienen map, filter, push... (HTMLCollection tampoco tiene forEach)
  console.log(typeof parrafos.forEach);                        // undefined
  // 2) Se pueden convertir en array con Array.from
  const lista = Array.from(parrafos);
  console.log(lista.map(function (p) { return p.innerHTML; }).join(', '));
  // Primero, Segundo, Tercero, Dentro de caja
  // 3) Son "vivas": se actualizan solas cuando el documento cambia
  const nuevo = document.createElement('p');
  document.body.appendChild(nuevo);
  console.log(parrafos.length);         // 5   (ya incluye el párrafo nuevo)
}

window.onload = probar;
