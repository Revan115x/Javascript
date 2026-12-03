// =====================================================
// 10 - ERRORES HABITUALES CON EVENTOS
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="10_errores_habituales_eventos.js"></script>
//
/* ===== HTML NECESARIO =====
<button id="b1">Botón 1</button>
<button id="b2">Botón 2</button>
<a id="enlace1" href="#destino1" onclick="confirmarSiempreNo()">enlace sin return</a>
<a id="enlace2" href="#destino2" onclick="return confirmarSiempreNo()">enlace con return</a>
<p id="texto" style="color:blue">Texto</p>
===== FIN HTML ===== */

let veces = 0;
function suma() {
  veces++;
}

// ERROR 1: poner PARÉNTESIS al pasar la función a addEventListener (la ejecuta YA, no al hacer clic)
const b1 = document.getElementById("b1");
b1.addEventListener("click", suma());          // ✘ suma() se ejecuta AHORA y se pasa undefined
console.log(veces);                            // 1   (ya se había ejecutado sin pulsar nada)
b1.click();                                    // simulamos un clic
console.log(veces);                            // 1   (el clic no hace nada)
b1.addEventListener("click", suma);            // ✔ sin paréntesis: se ejecutará al pulsar
b1.click();
console.log(veces);                            // 2
// Lo mismo con la propiedad:  elemento.onclick = funcion   (✔)   /   elemento.onclick = funcion()  (✘)

// ERROR 2: escribir mal el nombre del manejador en JavaScript (hay que usar minúsculas)
const b2 = document.getElementById("b2");
b2.onClick = suma;                             // ✘ crea una propiedad inventada; no es un manejador
console.log(typeof b2.onclick);                // object   (null: sigue sin manejador)
b2.onclick = suma;                             // ✔
console.log(typeof b2.onclick);                // function
// Con addEventListener el nombre va SIN "on": "click" (✔)  /  "onclick" (✘)

// ERROR 3: creer que asignar onclick varias veces añade manejadores (se SUSTITUYE el anterior)
let a = 0, b = 0;
b2.onclick = function () { a++; };
b2.onclick = function () { b++; };             // sustituye al anterior
b2.click();
console.log(a + " " + b);                      // 0 1   (solo se ejecutó el último)
// Con addEventListener SÍ se acumulan los dos:
let c = 0, d = 0;
b2.onclick = null;
b2.addEventListener("click", function () { c++; });
b2.addEventListener("click", function () { d++; });
b2.click();
console.log(c + " " + d);                      // 1 1

// ERROR 4: intentar eliminar con removeEventListener una función ANÓNIMA
let n = 0;
b2.addEventListener("click", function () { n++; });
b2.removeEventListener("click", function () { n++; });   // ✘ es OTRA función distinta (no se elimina)
b2.click();
console.log(n);                                // 1   (el manejador sigue activo)
// ✔ Hay que darle nombre a la función y usar el mismo nombre en add y remove.

// ERROR 5: "this" en una función flecha no es el elemento
b1.addEventListener("click", function () {
  console.log("función normal: " + this.id);   // b1
});
b1.addEventListener("click", () => {
  console.log("flecha: " + this.id);           // undefined (this no es el botón)
});
b1.click();

// ERROR 6: olvidar "return" en el atributo onclick: el enlace se abre aunque se cancele
function confirmarSiempreNo() {
  return false;                                // (simula que el usuario pulsó Cancelar)
}
document.getElementById("enlace1").click();    // onclick="confirmarSiempreNo()" -> sin return
console.log(location.hash);                    // #destino1   (¡se siguió el enlace!)
location.hash = "";
document.getElementById("enlace2").click();    // onclick="return confirmarSiempreNo()"
console.log(location.hash === "" || location.hash === "#");   // true   (no se siguió el enlace)

// ERROR 7: estilos
const t = document.getElementById("texto");
t.style.fontSize = 24;                         // ✘ sin unidad: se ignora
console.log("[" + t.style.fontSize + "]");     // []
t.style.fontSize = "24px";                     // ✔
console.log(t.style.fontSize);                 // 24px
// t.style.font-size = "24px";                 // ✘ error de sintaxis: es fontSize (camelCase)
// t.style.textAling = "center";               // ✘ typo: no da error pero no hace nada (es textAlign)

// ERROR 8: el script se ejecuta antes de que exista el elemento (script en <head> sin esperar)
//   document.getElementById("b1") devuelve null y null.addEventListener(...) da TypeError.
//   Solución: script al final del body, o  window.onload = function () { ... };

// ERROR 9: onchange espera que se pierda el foco (no salta mientras se escribe).
//   Para reaccionar mientras se escribe, usa keyup.
// ERROR 10: mouseover/mouseout "parpadean" al pasar por los hijos; mouseenter/mouseleave no.
// ERROR 11: usar keyCode/keypress (en desuso): preferible keydown + event.key.
// ERROR 12: función del manejador no definida a nivel global (definida dentro de otra función):
//   onclick="miFuncion()" da ReferenceError: miFuncion is not defined.
