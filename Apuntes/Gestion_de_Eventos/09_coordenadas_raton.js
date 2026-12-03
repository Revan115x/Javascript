// =====================================================
// 09 - INFORMACIÓN DE LOS EVENTOS DE RATÓN: COORDENADAS
//      (clientX/clientY, screenX/screenY, pageX/pageY)
// (Ejemplo del profesor "coordenadas")
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="09_coordenadas_raton.js"></script>
// Haz scroll hacia abajo y pulsa en cualquier punto de la página.
//
/* ===== HTML NECESARIO =====
<div style="height:2000px">
  Haz clic en cualquier sitio. Esta página tiene scroll vertical.
</div>
===== FIN HTML ===== */

// El origen de coordenadas (0,0) siempre es la esquina SUPERIOR IZQUIERDA. Hay tres tipos:
//   clientX, clientY -> respecto a la VENTANA del navegador (la parte visible)
//   screenX, screenY -> respecto a la PANTALLA del ordenador
//   pageX,   pageY   -> respecto a la PÁGINA completa (cuenta lo que se ha desplazado con el scroll)

function coordenadas(evento) {
  let coordenadaX;
  let coordenadaY;
  if (isNaN(evento.pageX)) {
    // Para navegadores antiguos que no tienen pageX (Internet Explorer):
    // posición en la ventana + desplazamiento (scroll) de la página
    coordenadaX = evento.clientX + document.body.scrollLeft;
    coordenadaY = evento.clientY + document.body.scrollTop;
  } else {
    coordenadaX = evento.pageX;
    coordenadaY = evento.pageY;
  }
  alert('Coordenadas respecto Navegador [' + evento.clientX + ',' + evento.clientY + ']' + '\n' +
        'Coordenadas respecto Pantalla [' + evento.screenX + ',' + evento.screenY + ']' + '\n' +
        'Coordenadas respecto Página [' + coordenadaX + ',' + coordenadaY + ']');
}

// El profesor pone onclick="coordenadas(event)" en el <body>. Es lo mismo que:
document.body.onclick = function (evento) {
  coordenadas(evento);
};

// Resultado de ejemplo: ventana sin scroll, clic a 100 píxeles de la izquierda y 50 de arriba:
//   Navegador [100,50]   Página [100,50]   (Pantalla depende de dónde esté la ventana)
// Con la página desplazada 300 píxeles hacia abajo y el mismo clic:
//   Navegador [100,50]   Página [100,350]   <- pageY = clientY + scroll
//
// ➕ Hoy todos los navegadores tienen pageX/pageY, así que el "if" no hace falta.
//    El scroll actual también se puede leer con window.scrollX y window.scrollY.
