// =====================================================
// 01 - RECORRER EL DOM: PROPIEDADES Y MÉTODOS DE Node
// (Ejemplo 01 "recorriendo el DOM" del profesor)
// =====================================================
// CÓMO PROBARLO: crea un index.html, copia dentro del <body> el HTML
// de abajo y añade al final del <body>:  <script src="01_recorrer_dom_node.js"></script>
// Abre la consola del navegador (F12) para ver los console.log.
// (Si prefieres ver ventanas emergentes, cambia console.log por alert).
//
/* ===== HTML NECESARIO =====
<div id="id0">DOM: Entrando a sus nodos</div>
<div id="id1"><p> Primero </p><p id="p2"> Segundo </p><p> Tercero </p></div>
<ul id="lista">
  <li>Uno</li>
  <li>Dos</li>
</ul>
===== FIN HTML ===== */

function comprobar() {
  const nodoDiv = document.getElementById("id1");
  const nodosDiv = document.getElementsByTagName("div");
  console.log(String(nodoDiv));    // [object HTMLDivElement]
  console.log(String(nodosDiv));   // [object HTMLCollection]

  console.log('Nodo div tiene hijos ' + nodoDiv.hasChildNodes());  // Nodo div tiene hijos true
  const hijos = nodoDiv.childNodes;                // NodeList con los hijos de nodoDiv
  console.log('Tiene ' + hijos.length);            // Tiene 3
  console.log('Primero ' + nodoDiv.firstChild.innerHTML);  // Primero  Primero    (el texto lleva espacios)
  console.log('Último ' + nodoDiv.lastChild.innerHTML);    // Último  Tercero

  const p = document.getElementById("p2");
  console.log('Hermano izdo de p2 ' + p.previousSibling.innerHTML); // Hermano izdo de p2  Primero
  console.log('Hermano drcho de p2 ' + p.nextSibling.innerHTML);    // Hermano drcho de p2  Tercero
  console.log('Padre de p2 ' + p.parentNode.id);                     // Padre de p2 id1

  // Un primer hijo no tiene hermano anterior: devuelve null
  console.log(nodoDiv.firstChild.previousSibling);   // null
  console.log(nodoDiv.lastChild.nextSibling);        // null

  // -----------------------------------------------------
  // ➕ AMPLIACIÓN IMPORTANTE: los ESPACIOS y SALTOS DE LÍNEA del HTML
  // también son nodos (nodos de TEXTO). En el <ul> de arriba hay saltos de línea
  // entre los <li>, así que childNodes NO cuenta solo los <li>.
  // -----------------------------------------------------
  const ul = document.getElementById("lista");
  console.log(ul.childNodes.length);               // 5  (texto, li, texto, li, texto)
  console.log(ul.firstChild.nodeType);             // 3  (3 = nodo de texto, no es un <li>)
  console.log(ul.firstChild.innerHTML);            // undefined (los nodos de texto no tienen innerHTML)

  // Para contar/recorrer SOLO los elementos hay varias opciones:
  console.log(ul.getElementsByTagName('li').length);   // 2   (la que vimos en clase)
  console.log(ul.children.length);                     // 2   (ampliación: solo hijos elemento)
  console.log(ul.firstElementChild.innerHTML);         // Uno (ampliación: primer hijo ELEMENTO)

  // Recorrer childNodes mostrando tipo y nombre de cada nodo
  for (let i = 0; i < ul.childNodes.length; i++) {
    console.log(i + ': ' + ul.childNodes[i].nodeName + ' (tipo ' + ul.childNodes[i].nodeType + ')');
  }
  // 0: #text (tipo 3)
  // 1: LI (tipo 1)
  // 2: #text (tipo 3)
  // 3: LI (tipo 1)
  // 4: #text (tipo 3)
}

// El árbol DOM solo está completo cuando la página ha terminado de cargar.
// Equivale a <body onload="comprobar()"> del profesor.
window.onload = comprobar;
