// =====================================================
// 05 - CHECKBOX: propiedad checked
// (Ejemplos "ej 04 03 con checkbox" del profesor: contar con id y calcular con name)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="05_checkbox.js"></script>
//
/* ===== HTML NECESARIO =====
<form name="miformulario">
  <b>Indica cuántos lenguajes conoces</b>
  <br><br>
  JavaScript<input type="checkbox" id="leng1"> <br><br>
  JSP<input type="checkbox" id="leng2"> <br><br>
  PHP<input type="checkbox" id="leng3"> <br><br>
  Java<input type="checkbox" id="leng4"> <br><br>
  <input type="button" value="CONTABILIZAR" onclick="contar()">

  <hr>
  <b>Clica los productos que quieres comprar</b>
  <br><br>
  Uno 100€<input type="checkbox" name="producto" value="100"> <br><br>
  Dos 50€<input type="checkbox" name="producto" value="50"> <br><br>
  Tres 40€<input type="checkbox" name="producto" value="40"> <br><br>
  Cuatro 100€<input type="checkbox" name="producto" value="100"> <br><br>
  <input type="button" value="CALCULAR PRECIO" id="bott" onclick="calcular()">
</form>
===== FIN HTML ===== */

// ---------- 1) Cada checkbox con su ID: se pregunta uno a uno ----------
function contar() {
  let cuantos = 0;
  if (document.getElementById("leng1").checked)    // checked vale true o false
    cuantos++;
  if (document.getElementById("leng2").checked)
    cuantos++;
  if (document.getElementById("leng3").checked)
    cuantos++;
  if (document.getElementById("leng4").checked)
    cuantos++;
  alert("Sabes " + cuantos + " lenguajes");
}
// Resultado: marcando JavaScript y PHP -> alert "Sabes 2 lenguajes"

// ---------- 2) Varios checkbox con el MISMO name: getElementsByName + for ----------
// Tiene sentido cuando todos "hacen lo mismo" (aquí, sumar el precio de lo marcado).
function calcular() {
  let cuanto = 0;
  const productos = document.getElementsByName("producto");   // lista con los 4 checkbox
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].checked) {
      cuanto += Number(productos[i].value);       // value es texto: Number()
    }
  }
  alert("Te va a costar " + cuanto + "€");
}
// Resultado: marcando Uno (100) y Tres (40) -> alert "Te va a costar 140€"
//            sin marcar ninguno             -> alert "Te va a costar 0€"

// ---------- Ampliaciones ----------
// Marcar / desmarcar todos desde JavaScript (checked se puede MODIFICAR):
function marcarTodos(estado) {                    // marcarTodos(true)  /  marcarTodos(false)
  const productos = document.getElementsByName("producto");
  for (let i = 0; i < productos.length; i++) {
    productos[i].checked = estado;
  }
}
// Crear la lista de los valores marcados:
function valoresMarcados() {
  const productos = document.getElementsByName("producto");
  const marcados = [];
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].checked) {
      marcados.push(productos[i].value);
    }
  }
  console.log(marcados);                          // p. ej. [ '100', '40' ]
}
