// =====================================================
// 11 - LISTA ORDENADA: añadir elementos a un <ol> manteniendo el orden alfabético
// (Basado en el Ejemplo 10 "Lista ordenada" del profesor.
//  ➕ El PDF solo cita ese ejemplo por su nombre, sin código: esta es mi versión,
//  hecha solo con createElement, createTextNode, appendChild, insertBefore y removeChild.)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="11_lista_ordenada.js"></script>
//
/* ===== HTML NECESARIO =====
<input type="text" id="texto">
<button type="button" onclick="anadirOrdenado()">Añadir</button>
<button type="button" onclick="eliminarPrimero()">Eliminar primero</button>
<ol id="lista"></ol>
===== FIN HTML ===== */

function anadirOrdenado() {
  const caja = document.getElementById('texto');
  const valor = caja.value.trim();
  if (valor === '') {
    return;                                  // si está vacío, no hacemos nada
  }

  // 1) Crear el <li> con su texto
  const li = document.createElement('li');
  li.appendChild(document.createTextNode(valor));

  // 2) Buscar el primer elemento de la lista que debe ir DESPUÉS del nuevo
  const lista = document.getElementById('lista');
  const items = lista.getElementsByTagName('li');
  let posicion = null;
  for (let i = 0; i < items.length; i++) {
    if (valor.localeCompare(items[i].innerHTML) < 0) {   // valor va antes que items[i]
      posicion = items[i];
      break;
    }
  }

  // 3) Insertar en su sitio
  if (posicion === null) {
    lista.appendChild(li);                   // va el último
  } else {
    lista.insertBefore(li, posicion);        // va justo antes de "posicion"
  }

  caja.value = '';                           // vaciar el campo de texto
}

function eliminarPrimero() {
  const lista = document.getElementById('lista');
  const items = lista.getElementsByTagName('li');
  if (items.length > 0) {                    // comprobar antes de borrar
    lista.removeChild(items[0]);
  }
}

// Resultado: si escribes y añades "Pera", "Manzana", "Naranja" y "Banana" (en ese orden),
// la lista numerada queda:
//   1. Banana
//   2. Manzana
//   3. Naranja
//   4. Pera
// Y si pulsas "Eliminar primero", desaparece "Banana".
