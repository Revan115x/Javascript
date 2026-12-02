// =====================================================
// 08 - MODIFICAR EL DOM CON CÓDIGO HTML: innerHTML
// (Técnica 6.1 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="08_modificar_con_innerHTML.js"></script>
//
/* ===== HTML NECESARIO =====
<div id="caja">Texto inicial</div>
<ul id="lista"></ul>
===== FIN HTML ===== */

function probar() {
  const caja = document.getElementById('caja');

  // ---------- LEER ----------
  console.log(caja.innerHTML);            // Texto inicial

  // ---------- SUSTITUIR el contenido (se interpreta como HTML) ----------
  caja.innerHTML = 'Nuevo <b>texto</b>';
  console.log(caja.innerHTML);            // Nuevo <b>texto</b>
  console.log(caja.childNodes.length);    // 2   (nodo de texto "Nuevo " + elemento <b>)
  console.log(caja.lastChild.nodeName);   // B

  // ---------- AÑADIR al final del contenido actual ----------
  caja.innerHTML += ' y más <i>cosas</i>';
  console.log(caja.innerHTML);            // Nuevo <b>texto</b> y más <i>cosas</i>

  // ---------- Construir una lista con un bucle ----------
  const lista = document.getElementById('lista');
  const frutas = ['Uno', 'Dos', 'Tres'];
  for (let i = 0; i < frutas.length; i++) {
    lista.innerHTML += '<li>' + frutas[i] + '</li>';
  }
  console.log(lista.innerHTML);           // <li>Uno</li><li>Dos</li><li>Tres</li>
  console.log(lista.childNodes.length);   // 3

  // ---------- VACIAR un elemento ----------
  lista.innerHTML = '';
  console.log(lista.hasChildNodes());     // false

  // -----------------------------------------------------
  // ➕ AMPLIACIÓN: textContent (cuando NO quieres interpretar HTML)
  // innerHTML interpreta las etiquetas; textContent las muestra como texto.
  // -----------------------------------------------------
  caja.textContent = '<b>no se interpreta</b>';
  console.log(caja.childNodes.length);    // 1   (un único nodo de texto)
  console.log(caja.innerHTML);            // &lt;b&gt;no se interpreta&lt;/b&gt;
  // Importante: no uses innerHTML con texto que haya escrito el usuario (riesgo de seguridad).
}

window.onload = probar;
