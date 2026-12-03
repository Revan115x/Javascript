// =====================================================
// 06 - BOTONES DE RADIO: uno y solo uno por grupo
// (Ejemplo "ej 04 05 con radio" del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="06_radio.js"></script>
// Nota: en el PDF no existe un "ej 04 04": la numeración salta del 04 03 al 04 05.
//
/* ===== HTML NECESARIO =====
<form name="miformulario">
  <b>Nivel de estudios</b>
  <br><br>
  <input type="radio" name="nivel" value="1"> Primaria
  <input type="radio" name="nivel" value="2"> Secundaria
  <input type="radio" name="nivel" value="3"> Ciclos Formativos
  <br><br><br>
  <input type="radio" name="sexo" value="1"> Hombre
  <input type="radio" name="sexo" value="2"> Mujer
  <br><br><br>
  <input type="button" value="Mostrar Nivel" onclick="mostrarnivel()">
  <input type="button" value="Inicializar" onclick="inicializar()">
</form>
<div id="div1">
</div>
===== FIN HTML ===== */

// Reglas:
//  - Todos los botones del MISMO grupo llevan el MISMO name (así solo se puede elegir uno).
//  - Grupos distintos (nivel / sexo) llevan names distintos.
//  - Cada radio tiene su value distinto.

function mostrarnivel() {
  // getElementsByName devuelve la lista con todos los radio del grupo "nivel"
  const elementos = document.getElementsByName("nivel");
  let i;
  for (i = 0; i < elementos.length; i++) {
    if (elementos[i].checked) {                       // checked == true -> es el seleccionado
      document.getElementById("div1").innerHTML = "<br>Nivel <br>" + elementos[i].value;
      break;                                          // ya lo hemos encontrado: salimos del bucle
    }
  }
  // Si el bucle terminó sin break, i vale elementos.length: no había ninguno marcado
  if (i == elementos.length) {
    alert("No ha seleccionado nada");
  }
}
// Resultados:
//  Secundaria marcada -> en el div aparece:  Nivel  2
//  Nada marcado       -> alert "No ha seleccionado nada"
// (value vale "1", "2" o "3": es el VALOR del radio, no el texto que ve el usuario)

function inicializar() {
  const elementos = document.getElementsByName("nivel");
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].checked = false;                     // desmarca cada radio
  }
  document.getElementById("div1").innerHTML = "";     // vacía el div del resultado
}

// ➕ ALTERNATIVA MÁS CORTA con querySelector (ver 07_querySelector.js):
// devuelve directamente el radio marcado (o null si no hay ninguno)
function mostrarnivel2() {
  const marcado = document.querySelector('input[name="nivel"]:checked');
  if (marcado === null) {
    alert("No ha seleccionado nada");
  } else {
    document.getElementById("div1").innerHTML = "<br>Nivel <br>" + marcado.value;
  }
}
