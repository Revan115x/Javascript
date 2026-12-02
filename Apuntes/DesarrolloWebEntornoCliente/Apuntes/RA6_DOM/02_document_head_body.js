// =====================================================
// 02 - ACCESO DIRECTO A head Y body, nodeType Y nodeName
// (Ejemplo 02 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con el HTML de abajo y, al final del <body>:
// <script src="02_document_head_body.js"></script>
//
/* ===== HTML NECESARIO =====
<h3>Conociendo el DOM </h3>
<p>Esta página es <b>muy sencilla</b></p>
===== FIN HTML ===== */
// (Además, el <head> debe tener:  <title>Página sencilla</title>)

function ver() {
  const nodobody = document.body;
  const nodohead = document.head;
  console.log("body : tipo " + nodobody.nodeType + " nombre " + nodobody.nodeName);
  // body : tipo 1 nombre BODY
  console.log("head : tipo " + nodohead.nodeType + " nombre " + nodohead.nodeName);
  // head : tipo 1 nombre HEAD

  // -----------------------------------------------------
  // ➕ Más nodeType / nodeName útiles (para entender el árbol de nodos)
  // -----------------------------------------------------
  console.log(document.nodeType, document.nodeName);   // 9 #document   (el nodo raíz "Documento")
  console.log(document.documentElement.nodeName);      // HTML          (la etiqueta <html>)

  const p = document.getElementsByTagName('p')[0];
  console.log(p.childNodes.length);                    // 2  (texto "Esta página es " + elemento <b>)
  console.log(p.firstChild.nodeType);                  // 3  (nodo de texto)
  console.log(p.firstChild.nodeName);                  // #text
  console.log(p.firstChild.nodeValue);                 // Esta página es     (contenido del nodo de texto)
  console.log(p.lastChild.nodeName);                   // B
  console.log(p.lastChild.firstChild.nodeValue);       // muy sencilla

  // -----------------------------------------------------
  // ➕ Dibujar el árbol de un nodo en la consola (función recursiva)
  // -----------------------------------------------------
  function mostrarArbol(nodo, nivel) {
    let linea = '  '.repeat(nivel) + nodo.nodeName + ' (tipo ' + nodo.nodeType + ')';
    if (nodo.nodeType === 3) {
      linea += ': ' + nodo.nodeValue;
    }
    console.log(linea);
    for (let i = 0; i < nodo.childNodes.length; i++) {
      mostrarArbol(nodo.childNodes[i], nivel + 1);
    }
  }
  mostrarArbol(p, 0);
  // P (tipo 1)
  //   #text (tipo 3): Esta página es
  //   B (tipo 1)
  //     #text (tipo 3): muy sencilla
}

window.onload = ver;     // equivale a <body onload="ver()">
