// =====================================================
// 13 - EJERCICIO TIPO EXAMEN (resuelto): GESTOR DE UNA LISTA
// =====================================================
// ENUNCIADO:
//  Tienes una lista <ul> con dos elementos y un campo de texto. Programa en JavaScript:
//   1) "Añadir al final": crea un <li> con el texto escrito y lo añade al final.
//   2) "Añadir al principio": igual, pero lo coloca el primero.
//   3) "Eliminar último": borra el último <li> (si la lista está vacía, no hace nada).
//   4) "Reemplazar primero": sustituye el primer <li> por uno nuevo con el texto escrito.
//   5) "Destacar primero": ponle al primer <li> el atributo class="destacado".
//   6) Después de cada operación, el párrafo #contador debe mostrar "Elementos: N".
//
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="13_ejercicio_tipo_examen.js"></script>
// En el <head> puedes poner:  <style> .destacado { color: red; } </style>
//
/* ===== HTML NECESARIO =====
<input type="text" id="texto">
<button type="button" onclick="anadir()">Añadir al final</button>
<button type="button" onclick="insertarAlPrincipio()">Añadir al principio</button>
<button type="button" onclick="eliminarUltimo()">Eliminar último</button>
<button type="button" onclick="reemplazarPrimero()">Reemplazar primero</button>
<button type="button" onclick="destacarPrimero()">Destacar primero</button>
<ul id="lista"><li>Pan</li><li>Leche</li></ul>
<p id="contador"></p>
===== FIN HTML ===== */

// ---------- Funciones de ayuda ----------

// Devuelve el texto escrito (sin espacios sobrantes) o null si está vacío
function leerTexto() {
  const valor = document.getElementById('texto').value.trim();
  if (valor === '') {
    return null;
  }
  return valor;
}

// Crea un <li> nuevo con el texto indicado
function crearItem(texto) {
  const li = document.createElement('li');
  li.appendChild(document.createTextNode(texto));
  return li;
}

// Escribe el nº de <li> en el párrafo #contador
function actualizarContador() {
  const total = document.getElementById('lista').getElementsByTagName('li').length;
  document.getElementById('contador').innerHTML = 'Elementos: ' + total;
}

// Muestra el contenido de la lista (solo para ver el resultado en la consola)
function verLista() {
  const items = document.getElementById('lista').getElementsByTagName('li');
  const textos = [];
  for (let i = 0; i < items.length; i++) {
    textos.push(items[i].innerHTML);
  }
  console.log(textos.join(', ') + ' -> ' + document.getElementById('contador').innerHTML);
}

// ---------- Apartados del ejercicio ----------

// 1) Añadir al final: appendChild
function anadir() {
  const texto = leerTexto();
  if (texto === null) return;
  document.getElementById('lista').appendChild(crearItem(texto));
  actualizarContador();
  verLista();
}

// 2) Añadir al principio: insertBefore(nuevo, primerHijo)
function insertarAlPrincipio() {
  const texto = leerTexto();
  if (texto === null) return;
  const lista = document.getElementById('lista');
  const items = lista.getElementsByTagName('li');
  if (items.length === 0) {
    lista.appendChild(crearItem(texto));            // lista vacía: no hay nadie delante de quien insertar
  } else {
    lista.insertBefore(crearItem(texto), items[0]);
  }
  actualizarContador();
  verLista();
}

// 3) Eliminar último: removeChild
function eliminarUltimo() {
  const lista = document.getElementById('lista');
  const items = lista.getElementsByTagName('li');
  if (items.length > 0) {
    lista.removeChild(items[items.length - 1]);
  }
  actualizarContador();
  verLista();
}

// 4) Reemplazar primero: replaceChild(nuevo, viejo)
function reemplazarPrimero() {
  const texto = leerTexto();
  if (texto === null) return;
  const lista = document.getElementById('lista');
  const items = lista.getElementsByTagName('li');
  if (items.length > 0) {
    lista.replaceChild(crearItem(texto), items[0]);
  }
  actualizarContador();
  verLista();
}

// 5) Destacar primero: setAttribute
function destacarPrimero() {
  const items = document.getElementById('lista').getElementsByTagName('li');
  if (items.length > 0) {
    items[0].setAttribute('class', 'destacado');
  }
}

// 6) Al cargar la página, mostrar el contador inicial
window.onload = actualizarContador;

// Resultado esperado al cargar: "Elementos: 2".
// Secuencia de prueba (escribiendo el texto indicado antes de pulsar):
//   "Huevos"  + Añadir al final        -> Pan, Leche, Huevos        (Elementos: 3)
//   "Fruta"   + Añadir al principio    -> Fruta, Pan, Leche, Huevos (Elementos: 4)
//   Eliminar último                    -> Fruta, Pan, Leche         (Elementos: 3)
//   "Arroz"   + Reemplazar primero     -> Arroz, Pan, Leche         (Elementos: 3)
//   Destacar primero                   -> "Arroz" sale en rojo
