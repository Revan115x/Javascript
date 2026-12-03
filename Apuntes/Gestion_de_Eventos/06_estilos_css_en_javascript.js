// =====================================================
// 06 - CAMBIAR ESTILOS CSS DESDE JAVASCRIPT: elemento.style.propiedad
// (Tabla "Correspondencia entre las propiedades de los estilos en CSS y en JavaScript")
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="06_estilos_css_en_javascript.js"></script>
//
/* ===== HTML NECESARIO =====
<p id="texto" style="color:blue">Texto de prueba</p>
<div id="caja" style="width:100px; height:50px; background:#b0c4de">Caja</div>
<div id="siguiente">Elemento siguiente</div>
<br>
<button type="button" onclick="cambiarTexto()">Cambiar texto</button>
<button type="button" onclick="medidasYPosicion()">Medidas y posición</button>
<button type="button" onclick="ocultarConDisplay()">Ocultar (display)</button>
<button type="button" onclick="ocultarConVisibility()">Ocultar (visibility)</button>
<button type="button" onclick="mostrar()">Mostrar</button>
<button type="button" onclick="alternarColor()">Alternar color</button>
===== FIN HTML ===== */

// REGLA DE CORRESPONDENCIA CSS -> JavaScript:
//   - Si el nombre CSS no tiene guion, es igual:           color -> color,  width -> width
//   - Si tiene guion, se quita y la letra siguiente va en MAYÚSCULA (camelCase):
//        background-color -> backgroundColor      font-size -> fontSize
//        border-top-width -> borderTopWidth       z-index   -> zIndex
//   - Excepción: float -> cssFloat
//   - Los valores son los mismos que en CSS (siempre como TEXTO, con sus unidades: '20px').

function cambiarTexto() {
  const t = document.getElementById("texto");
  t.style.color = "red";                    // color
  t.style.backgroundColor = "yellow";       // background-color
  t.style.fontSize = "24px";                // font-size   (¡con unidad!)
  t.style.fontWeight = "bold";              // font-weight
  t.style.fontFamily = "monospace";         // font-family
  t.style.textAlign = "center";             // text-align
  t.style.textDecoration = "underline";     // text-decoration
  t.style.textTransform = "uppercase";      // text-transform
  t.style.border = "2px dashed green";      // border: ancho estilo color
  t.style.padding = "10px";                 // padding
  t.style.marginLeft = "30px";              // margin-left

  console.log(t.style.color);               // red
  console.log(t.style.fontSize);            // 24px
  console.log(t.style.textTransform);       // uppercase
}

function medidasYPosicion() {
  const c = document.getElementById("caja");
  c.style.width = "200px";                  // width
  c.style.height = "80px";                  // height
  c.style.cssFloat = "right";               // float (se escribe cssFloat)
  c.style.position = "relative";            // position
  c.style.left = "20px";                    // left
  c.style.zIndex = "5";                     // z-index
  console.log(c.style.width);               // 200px
  console.log(c.style.cssFloat);            // right
}

// ---------- display y visibility ----------
function ocultarConDisplay() {
  document.getElementById("caja").style.display = "none";       // oculta Y no ocupa sitio
}
function ocultarConVisibility() {
  document.getElementById("caja").style.visibility = "hidden";  // oculta pero SIGUE ocupando sitio
}
function mostrar() {
  document.getElementById("caja").style.display = "block";      // inline / block / none
  document.getElementById("caja").style.visibility = "visible"; // visible / hidden
}
// Diferencia:  display:none  -> el siguiente elemento "sube" a ocupar su hueco.
//              visibility:hidden -> se deja el hueco vacío.

// ---------- Cuando se pasa el ratón / se hace clic ----------
function alternarColor() {
  const t = document.getElementById("texto");
  t.style.color = (t.style.color === "red") ? "blue" : "red";
}

// -----------------------------------------------------
// ⚠️ Cosas a tener en cuenta
// -----------------------------------------------------
//  1) Sin unidad el valor se ignora:       t.style.width = 100      -> NO funciona
//                                          t.style.width = "100px"  -> funciona
//  2) El nombre con guion NO existe:       t.style.font-size        -> error de sintaxis (se lee como una resta)
//  3) element.style solo lee los estilos escritos en el atributo style (inline) o asignados desde JS.
//     Los de una hoja CSS se leen con getComputedStyle (ampliación):
//        getComputedStyle(document.getElementById("texto")).color
//  4) Para quitar un estilo puesto desde JS:   t.style.color = "";
