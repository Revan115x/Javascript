// =====================================================
// 04 - COLECCIONES document.images, document.links (y scripts, styleSheets)
// (Ejemplo 04 del profesor)
// =====================================================
// CÓMO PROBARLO: index.html con este <body> y al final: <script src="04_document_images_links.js"></script>
//
/* ===== HTML NECESARIO =====
<a href="https://www.w3schools.com">W3Schools</a>
<a href="https://developer.mozilla.org">MDN</a>
<a name="ancla">Ancla SIN href</a>
<img src="imagen1.png" alt="Imagen 1">
<img src="imagen2.png" alt="Imagen 2">
===== FIN HTML ===== */

function mostrar() {
  // ---------- document.links: todos los enlaces con href ----------
  console.log(document.links.length);        // 2   (el <a> sin href NO cuenta como enlace)
  for (let i = 0; i < document.links.length; i++) {
    console.log(document.links[i].href + ' -> ' + document.links[i].textContent);
  }
  // https://www.w3schools.com/ -> W3Schools
  // https://developer.mozilla.org/ -> MDN
  // (el navegador añade la barra final "/")

  console.log(document.links[0]);            // en la consola aparece el elemento <a ...>

  // ---------- document.images: todas las imágenes ----------
  console.log(document.images.length);       // 2
  for (let i = 0; i < document.images.length; i++) {
    console.log(document.images[i].src);     // ruta COMPLETA de la imagen, p. ej. http://.../imagen1.png
    console.log(document.images[i].alt);     // Imagen 1  /  Imagen 2
  }
  // Para ver la ruta tal cual está escrita en el HTML:
  console.log(document.images[0].getAttribute('src'));   // imagen1.png

  // ---------- Otras colecciones del objeto document ----------
  console.log(document.scripts.length);      // nº de <script> (1 si solo tienes este)
  console.log(document.styleSheets.length);  // nº de hojas de estilo (0 si no hay CSS)
  console.log(document.forms.length);        // 0   (no hay formularios en esta página)
}

window.onload = mostrar;
