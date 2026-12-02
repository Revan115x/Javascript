// =====================================================
// 10 - createTextNode, NODOS "SUELTOS" Y RECUPERAR UN NODO ELIMINADO
// (Basado en el Ejemplo 09 "crear y eliminar nodos" del profesor.
//  ➕ El PDF solo cita ese ejemplo por su nombre, sin código: este lo he escrito yo
//  usando solo los métodos de la tabla del profesor.)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="10_createTextNode_y_removeChild.js"></script>
//
/* ===== HTML NECESARIO =====
<div id="contenedor"></div>
<div id="otro"></div>
===== FIN HTML ===== */

function probar() {
  const contenedor = document.getElementById('contenedor');

  // ---------- Crear elemento + nodo de texto ----------
  const p = document.createElement('p');                         // nodo ELEMENTO <p>
  const texto = document.createTextNode('Hola desde createTextNode');   // nodo TEXTO
  p.appendChild(texto);                                          // el texto pasa a ser hijo del <p>

  // Mientras no se inserte en el documento, NO es visible y no tiene padre
  console.log(p.parentNode);                // null
  console.log(contenedor.hasChildNodes());  // false

  contenedor.appendChild(p);                // ahora SÍ se ve
  console.log(contenedor.innerHTML);        // <p>Hola desde createTextNode</p>
  console.log(p.parentNode.id);             // contenedor

  // ---------- removeChild: elimina y DEVUELVE el nodo ----------
  const quitado = contenedor.removeChild(p);
  console.log(contenedor.hasChildNodes());  // false
  console.log(quitado.innerHTML);           // Hola desde createTextNode   (el nodo sigue existiendo en memoria)

  // ...y se puede rescatar más tarde
  contenedor.appendChild(quitado);
  console.log(contenedor.innerHTML);        // <p>Hola desde createTextNode</p>

  // ---------- Crear un elemento con atributos ----------
  const enlace = document.createElement('a');
  enlace.setAttribute('href', 'https://developer.mozilla.org');
  enlace.appendChild(document.createTextNode('MDN'));
  contenedor.appendChild(enlace);
  console.log(contenedor.innerHTML);
  // <p>Hola desde createTextNode</p><a href="https://developer.mozilla.org">MDN</a>

  // ---------- insertBefore con un nodo creado: ponerlo el PRIMERO ----------
  const titulo = document.createElement('h3');
  titulo.appendChild(document.createTextNode('Título'));
  contenedor.insertBefore(titulo, contenedor.firstChild);
  console.log(contenedor.firstChild.nodeName);   // H3
  console.log(contenedor.childNodes.length);     // 3

  // ---------- ➕ Un nodo solo puede estar en UN sitio: appendChild lo MUEVE ----------
  const otro = document.getElementById('otro');
  otro.appendChild(quitado);                // quitado estaba en "contenedor"; ahora está en "otro"
  console.log(contenedor.childNodes.length);     // 2   (ya no está aquí)
  console.log(otro.innerHTML);              // <p>Hola desde createTextNode</p>
  // Si quieres COPIARLO en vez de moverlo: otro.appendChild(quitado.cloneNode(true));
}

window.onload = probar;
