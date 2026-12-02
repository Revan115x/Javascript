// =====================================================
// 09 - CREAR, ELIMINAR, REEMPLAZAR E INTERCALAR NODOS
// (Ejemplo 08 "crear y eliminar nodos" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="09_crear_eliminar_nodos.js"></script>
//
/* ===== HTML NECESARIO =====
<input type="button" value="Añadir nodo al final del primer div" onclick="añadir()">
<input type="button" value="Elimina nodo (siempre el primer parrafo)" onclick="eliminar()">
<input type="button" value="Cambiar nodo (cambia el primer párrafo)" onclick="cambiar()">
<input type="button" value="Poner nodo entre 1º y 2º" onclick="intercalar()">
<div id="principal">
  <p>Primer párrafo</p>
  <p>Segundo párrafo</p>
  <p>Tercer párrafo</p>
</div>
<div id="otro">
  <p>Primer párrafo de otro</p>
  <p>Segundo párrafo de otro </p>
  <p>Tercer párrafo de otro</p>
</div>
===== FIN HTML ===== */

let n = 1;

// Función de ayuda (solo para ver el resultado): muestra los <p> del div "principal"
function verEstado() {
  const ps = document.getElementById('principal').getElementsByTagName('p');
  const textos = [];
  for (let i = 0; i < ps.length; i++) {
    textos.push(ps[i].innerHTML.trim());
  }
  console.log(textos.join(' | '));
}

// ---------- 1) AÑADIR un nodo al final: createElement + appendChild ----------
function añadir() {
  const nuevo = document.createElement('p');      // crea el <p> (aún no se ve)
  nuevo.innerHTML = 'Este párrafo no existía en el HTML original ' + n;
  const padre = document.getElementById("principal");
  padre.appendChild(nuevo);                       // lo coloca como ÚLTIMO hijo -> ahora sí se ve
  n++;
  verEstado();
}

// ---------- 2) ELIMINAR un nodo: removeChild (se llama desde el PADRE) ----------
function eliminar() {
  // borra siempre el primer párrafo DE TODO EL DOCUMENTO
  const pborrar = document.getElementsByTagName('p')[0];
  const padre = pborrar.parentNode;               // buscamos el padre de ese párrafo...
  padre.removeChild(pborrar);                     // ...y le decimos que elimine a su hijo
  verEstado();
}

// ---------- 3) REEMPLAZAR un nodo: replaceChild(nuevo, viejo) ----------
function cambiar() {
  const pReemplazo = document.getElementsByTagName('p')[0];
  const pCreo = document.createElement('p');
  pCreo.innerHTML = 'Este párrafo sustituye al anterior';
  const padre = pReemplazo.parentNode;
  padre.replaceChild(pCreo, pReemplazo);          // primero el NUEVO, después el VIEJO
  verEstado();
}

// ---------- 4) INTERCALAR un nodo: insertBefore(nuevo, referencia) ----------
function intercalar() {
  const pSeQuedaDetras = document.getElementsByTagName('p')[1];
  const pCreo = document.createElement('p');
  pCreo.innerHTML = 'Este se intercala';
  const padre = pSeQuedaDetras.parentNode;
  padre.insertBefore(pCreo, pSeQuedaDetras);      // queda JUSTO ANTES de pSeQuedaDetras
  verEstado();
}

// Resultados pulsando los botones en este orden (estado del div "principal"):
//  inicio     : Primer párrafo | Segundo párrafo | Tercer párrafo
//  añadir()   : Primer párrafo | Segundo párrafo | Tercer párrafo | Este párrafo no existía en el HTML original 1
//  eliminar() : Segundo párrafo | Tercer párrafo | Este párrafo no existía en el HTML original 1
//  cambiar()  : Este párrafo sustituye al anterior | Tercer párrafo | Este párrafo no existía en el HTML original 1
//  intercalar(): Este párrafo sustituye al anterior | Este se intercala | Tercer párrafo | Este párrafo no existía en el HTML original 1
//
// ⚠️ Si borras todos los <p> de la página, eliminar() dará error (no hay [0] -> undefined).
// ⚠️ En el PDF la variable "padre" no se declara (se crea como variable global sin querer);
//    aquí se declara con const.
