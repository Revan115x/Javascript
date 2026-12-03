# RA5 – Gestión de eventos (Eventos y Formularios III)

**Módulo:** Desarrollo Web en Entorno Cliente (DAW2)
**Fuente principal:** apuntes del profesor (PDF *RA5 Gestión de Eventos*).

> **Leyenda**
> - 📘 **Del profesor**: contenido que aparece en el PDF.
> - ➕ **Ampliación**: lo he añadido yo para entender mejor o evitar errores. Es poco y sencillo.
> - ⚠️ **Aclaración/errata**: algo del PDF que está incompleto, confuso, desfasado o mal escrito, explicado.
> - Los ejemplos están en los archivos `01_...js` a `11_...js` de esta carpeta (solo `.js`).

---

## Índice

0. [Cómo probar los ejemplos](#0-cómo-probar-los-ejemplos)
1. [Gestión de eventos: ideas básicas](#1-gestión-de-eventos-ideas-básicas)
2. [Modelo básico de eventos](#2-modelo-básico-de-eventos) → `01_modelo_basico_manejadores.js`
3. [addEventListener() y removeEventListener()](#3-addeventlistener-y-removeeventlistener) → `02_addEventListener_removeEventListener.js`
4. [Eventos del ratón](#4-eventos-del-ratón) → `03_eventos_raton.js`
5. [Uso particular de onclick: return false y confirm](#5-uso-particular-de-onclick-return-false-y-confirm) → `04_onclick_return_false_confirm.js`
6. [onmouseover y onmouseout: informar y cambiar la apariencia](#6-onmouseover-y-onmouseout-informar-y-cambiar-la-apariencia) → `05_mouseover_mouseout_estilos.js`
7. [Estilos CSS desde JavaScript](#7-estilos-css-desde-javascript) → `06_estilos_css_en_javascript.js`
8. [Eventos HTML (formularios, página y ventana)](#8-eventos-html-formularios-página-y-ventana) → `07_eventos_html_formularios.js`
9. [Eventos del teclado](#9-eventos-del-teclado) → `08_eventos_teclado.js`
10. [Información de los eventos de ratón: coordenadas](#10-información-de-los-eventos-de-ratón-coordenadas) → `09_coordenadas_raton.js`
11. [Tabla resumen de eventos](#11-tabla-resumen-de-eventos)
12. [Diferencias entre elementos que se confunden](#12-diferencias-entre-elementos-que-se-confunden)
13. [Errores habituales](#13-errores-habituales) → `10_errores_habituales_eventos.js`
14. [Trucos y recomendaciones para el examen](#14-trucos-y-recomendaciones-para-el-examen) → `11_ejercicio_tipo_examen.js`
15. [Errores y erratas detectados en el material del profesor](#15-errores-y-erratas-detectados-en-el-material-del-profesor)
16. [Chuleta rápida](#16-chuleta-rápida)

---

## 0. Cómo probar los ejemplos

Como los ejemplos son solo `.js`, **cada archivo lleva en un comentario el HTML que necesita** (entre `===== HTML NECESARIO =====` y `===== FIN HTML =====`).

1. Crea un `index.html` con esta plantilla:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Prueba eventos</title>
</head>
<body>

  <!-- 1) Pega aquí el HTML que indica el comentario del ejemplo -->

  <!-- 2) El script, al FINAL del body -->
  <script src="01_modelo_basico_manejadores.js"></script>
</body>
</html>
```

2. Ábrelo en el navegador, interactúa (clic, ratón, teclado) y mira la consola (**F12 → Consola**).

> 📘 Los mensajes al usuario se muestran con `alert(...)`, como en el PDF. Muchos ejemplos también escriben en un `<div id="registro">` o en la consola.
> En los ejemplos, lo que el profesor pone en la etiqueta `<body>` (`onclick`, `onload`) lo escribo desde JavaScript (`document.body.onclick = ...`, `window.onload = ...`), que es equivalente.

---

## 1. Gestión de eventos: ideas básicas

📘 Una vez cargada la página, **comienza la actividad del usuario**: hace clic, mueve el ratón, pulsa teclas... Estas acciones se materializan en **eventos**, que se tratan mediante **manejadores de eventos** (*event handlers*).

- **Evento**: algo que ocurre (un clic, una tecla, cargar la página, cambiar el tamaño de la ventana, seleccionar un elemento de un formulario...).
- **Manejador de eventos**: la **función (o código)** que se ejecuta cuando ocurre el evento. Ejemplo: para el evento `click`, el manejador es `onclick`.
- 📘 **Programación basada en eventos**: el script **espera** a que el usuario "haga algo" y **responde** a esa acción, normalmente procesando la información y generando un resultado.

**Explicado desde cero:** en JavaScript, tú no decides cuándo se ejecuta tu código: *dices* "cuando el usuario haga clic en este botón, ejecuta esta función", y el navegador la ejecuta en el momento adecuado.

⚠️ El PDF avisa de que la mayor incompatibilidad entre navegadores estaba en el modelo de eventos. Hoy `addEventListener` funciona en todos los navegadores actuales.

---

## 2. Modelo básico de eventos

📘 Es el modelo simple de **HTML 4**, pensado para funcionar igual en todos los navegadores.

**Reglas (📘):**

- Cada elemento HTML define **su propia lista de eventos** posibles.
- Un mismo evento (p. ej. el clic) puede estar definido para **varios elementos** y un mismo elemento puede tener **varios eventos**.
- El nombre del **manejador** = prefijo **`on`** + **nombre en inglés** del evento: `click` → `onclick`, `mouseover` → `onmouseover`, `keyup` → `onkeyup`.

### Qué se puede poner en el manejador (📘)

```html
<!-- una instrucción JavaScript, o varias separadas por ; -->
<input type="text" size="10" onclick="alert('Has entrado en la caja');">

<!-- o la llamada a una función (a la que se le pueden pasar parámetros) -->
<input type="text" size="10" onclick="contarClicks()">
```

### La variable `this` (📘)

Se crea automáticamente en los eventos y **se refiere al elemento HTML que ha provocado el evento**. Se puede pasar a la función:

```html
<input type="text" name="caja3" onclick="quienClica(this)">
```
```js
function quienClica(elemento) {
  alert("Clica " + elemento.name);     // Clica caja3
}
```

### El objeto `event` (📘)

Se crea automáticamente en los eventos y **se refiere al evento**. Se puede pasar a la función y usar, por ejemplo, su propiedad **`type`** (el tipo de evento):

```html
<input type="text" onmouseover="quePasa(event)" onmouseout="quePasa(event)">
```
```js
function quePasa(evento) {
  document.getElementById("id5").innerHTML = evento.type;    // mouseover / mouseout
}
```

### Ejemplo 1 del profesor (resumen)

```js
cont = 0;
function contarClicks() { cont++; document.getElementById("idclick").value = cont; }
function quienClica(elemento) { alert("Clica " + elemento.name); }
function quePasa(evento) { document.getElementById("id5").innerHTML = evento.type; }
```
```html
<body onclick="contarClicks()">
  CAJA 1<input type="text" size="10" onclick="alert('Has entrado en la caja 1')">
  CAJA 2<input type="text" size="10" name="caja2" onclick="contarClicks()">
  CAJA 3<input type="text" size="10" name="caja3" onclick="quienClica(this)">
  CAJA 4<input type="text" size="10" name="caja4" onclick="quienClica(this)">
  CAJA 5<input type="text" size="10" onmouseover="quePasa(event)" onmouseout="quePasa(event)">
  CLICKS <input type="text" id="idclick" readonly="readonly">
  <div id="id5">Lo que pasa en la caja 5</div>
</body>
```

**Resultados:**

| Acción | Resultado |
|---|---|
| Clic en CAJA 1 | alert "Has entrado en la caja 1" (y el contador del body sube 1) |
| Clic en CAJA 2 | el contador sube **de 2 en 2** |
| Clic en CAJA 3 / 4 | alert `Clica caja3` / `Clica caja4` |
| Ratón sobre CAJA 5 | el div muestra `mouseover`; al salir, `mouseout` |

➕ **¿Por qué la CAJA 2 cuenta de 2 en 2?** Porque el evento **"sube"** desde el elemento hasta sus padres (propagación o *bubbling*): se ejecuta el `onclick` de la caja y después el del `<body>`. Por eso el `body` cuenta **todos** los clics de la página.

📄 Ejemplo completo: `01_modelo_basico_manejadores.js`

---

## 3. addEventListener() y removeEventListener()

📘
- **`addEventListener`** permite asignar **uno, dos o más** manejadores a un mismo evento.
- **`removeEventListener`** permite **eliminar** un manejador de un elemento.

**Sintaxis (➕):**

```js
elemento.addEventListener("evento", funcion);       // evento SIN "on": "click", no "onclick"
elemento.removeEventListener("evento", funcion);    // la MISMA función
```

**Ejemplo 2 del profesor:**

```html
<button id="boton" onclick="alert('Ahora verás')">Púlsame</button>
<button id="botonaux" onclick="alert('Ahora verás')">Soy un auxiliar</button>
```
```js
var x = document.getElementById("boton");
x.addEventListener("click", funcionUna);
x.addEventListener("click", funcionOtra);
document.getElementById("botonaux").onclick = funcionCambio;

function funcionUna() { alert("Hola, soy Una.\nMe ejecuto primero "); }
function funcionOtra() {
  alert("Hola, soy Otra.\nMe ejecuto después");
  x.removeEventListener("click", funcionOtra);     // se elimina a sí misma
}
function funcionCambio() { alert("Hola, soy anulador.\nAnulo el onclick inicial del elemento"); }
```

**Resultados:**

| Acción | Avisos que aparecen |
|---|---|
| 1.ª vez en "Púlsame" | `Ahora verás` → `Hola, soy Una…` → `Hola, soy Otra…` |
| 2.ª vez y siguientes | `Ahora verás` → `Hola, soy Una…` (funcionOtra ya está eliminada) |
| "Soy un auxiliar" | solo `Hola, soy anulador…` |

**Qué enseña el ejemplo:**
- `addEventListener` **añade** manejadores y **no borra** el `onclick` escrito en el HTML (se ejecuta primero).
- Asignar con `.onclick = funcion` **sustituye** el manejador que hubiera (por eso el botón auxiliar ya no muestra "Ahora verás").
- Los manejadores de un mismo evento se ejecutan **en el orden en que se añadieron**.

➕ **Detalles:**
- La función se pasa **sin paréntesis**. Para pasarle parámetros se envuelve: `addEventListener("click", function () { saludar("Ana"); });`.
- Dentro de una función normal, `this` es el elemento; el manejador recibe el objeto `event` como parámetro: `function (evento) { ... evento.type ... }`.
- Una función **anónima no se puede eliminar** después: para `removeEventListener` hay que usar una función con nombre.

### `onclick` en HTML vs `.onclick` vs `addEventListener`

| Forma | Ejemplo | Varios manejadores del mismo evento |
|---|---|---|
| Atributo HTML | `<button onclick="f()">` | No |
| Propiedad JS | `boton.onclick = f;` | **No** (sustituye) |
| `addEventListener` | `boton.addEventListener("click", f);` | **Sí** (se acumulan) |

📄 Ejemplo completo: `02_addEventListener_removeEventListener.js`

---

## 4. Eventos del ratón

📘 **Definidos para todos los elementos:**

| Evento | Manejador | Descripción |
|---|---|---|
| `click` | `onclick` | Pulsar sobre el botón izquierdo del ratón |
| `dblclick` | `ondblclick` | **Doble clic** sobre el botón izquierdo |
| `mousedown` | `onmousedown` | **Pulsar (sin soltar)** un botón del ratón |
| `mousemove` | `onmousemove` | **Mover** el puntero dentro de un elemento |
| `mouseenter` | `onmouseenter` | El puntero **entra** en el elemento (pasa por encima) |
| `mouseleave` | `onmouseleave` | El puntero está dentro del elemento y **sale** de él |
| `mouseout` | `onmouseout` | El puntero está dentro y **sale** del elemento **o de alguno de sus hijos** |
| `mouseover` | `onmouseover` | El puntero **entra** en el elemento **o en alguno de sus hijos** |
| `mouseup` | `onmouseup` | **Soltar** el botón que estaba pulsado |

**Qué orden siguen (➕):**
- Un clic simple: `mousedown` → `mouseup` → `click`.
- Un doble clic: `mousedown`, `mouseup`, `click`, `mousedown`, `mouseup`, `click`, **`dblclick`**.

### Diferencia clave: `mouseenter/mouseleave` vs `mouseover/mouseout`

Con un elemento que tiene un hijo dentro:

| El puntero... | Eventos |
|---|---|
| Entra desde fuera en la caja | `mouseover` + `mouseenter` |
| Pasa de la caja a su **hijo** | `mouseout` (caja) + `mouseover` (hijo). **No** hay `mouseenter` ni `mouseleave` |
| Sale del hijo hacia fuera | `mouseout` + `mouseleave` |

→ `mouseenter/mouseleave` solo se activan al entrar/salir del elemento **en conjunto**; `mouseover/mouseout` también al pasar por los **hijos** (por eso "parpadean").

📄 Ejemplo completo: `03_eventos_raton.js`

---

## 5. Uso particular de onclick: return false y confirm

📘 `onclick` puede **devolver `true` o `false`** tras ejecutar una función. Si el valor devuelto es **`false`**:

- en un **enlace**: **no se va** a ese enlace.
- en un botón **submit**: **no se envían** los datos del formulario.

```html
<a href="http://www.google.com" onclick="return false"> ir a google</a>
<!-- No abrirá la página -->
```

📘 Combinando `window.confirm` con `onclick` se puede ofrecer al usuario **cancelar** ciertas acciones (visitar una página, enviar un formulario):

```html
<a href="http://www.google.com" onclick="return window.confirm('Seguro??')"> ir a google</a>
```

`window.confirm(mensaje)` muestra una ventana con **Aceptar / Cancelar** y **devuelve `true` (Aceptar) o `false` (Cancelar)**.

| Código | Qué pasa |
|---|---|
| `onclick="return false"` | Nunca se abre el enlace |
| `onclick="return window.confirm('Seguro??')"` | Aceptar → abre. Cancelar → no abre |
| `onclick="window.confirm('Seguro??')"` (**sin return**) | ⚠️ Abre **siempre**: el valor se pierde |
| `<input type="submit" onclick="return confirm('¿Enviar?')">` | Cancelar → no se envía el formulario |

➕ Con `addEventListener`, escribir `return false` **no cancela** nada: hay que llamar a **`evento.preventDefault()`**.

📄 Ejemplo completo: `04_onclick_return_false_confirm.js`

---

## 6. onmouseover y onmouseout: informar y cambiar la apariencia

📘 Su principal uso es **dar información** sobre un enlace, una imagen, etc. cuando el usuario se coloca encima, o **modificar la apariencia** del elemento sobre el que se mueve el ratón.

**Ejemplo 5 – con `this` directamente en el HTML (📘):**

```html
<div style="width:150px; height:60px; border:thin solid silver; background:#b0c4de"
     onmouseover="this.style.background='silver'"
     onmouseout="this.style.background='#b0c4de'">
  Pasa por encima...
</div>
```

**Ejemplo 5 – con una función (📘):**

```js
function resalta(elemento) {
  switch (elemento.style.borderColor) {
    case 'silver':
      elemento.style.borderColor = 'black';
      break;
    case 'black':
      elemento.style.borderColor = 'silver';
      break;
  }
}
```
```html
<div style="width:150px; height:60px; border:thin solid silver"
     onmouseover="resalta(this)" onmouseout="resalta(this)">
  Sección de contenidos...
</div>
```

**Resultado:** al entrar el borde pasa de `silver` a `black`; al salir, vuelve a `silver` (la función se llama dos veces y cada vez cambia al otro color).

### Resumen del profesor: acceder a un elemento y cambiar sus propiedades

```js
var e = document.getElementById("id");
```

| Propiedad | Para qué elementos |
|---|---|
| `e.value` | Un `<input text>` |
| `e.innerHTML` | Un `<div>`, `<p>`... |
| `e.style.propiedad` | Propiedades de estilo |

⚠️ `resalta` solo funciona si el color del borde está escrito en el atributo `style` del elemento; si viene de una hoja CSS, `style.borderColor` está vacío y el `switch` no hace nada.

📄 Ejemplo completo: `05_mouseover_mouseout_estilos.js`

---

## 7. Estilos CSS desde JavaScript

📘 Se accede a los estilos con **`elemento.style.propiedad`**. 📘 *Los valores que pueden tomar las propiedades son los ya vistos en CSS.*

**Regla de correspondencia (➕):**
- Sin guion → igual: `color` → `color`, `width` → `width`.
- Con guion → se quita el guion y la letra siguiente va en **mayúscula** (camelCase): `background-color` → `backgroundColor`.
- Excepción: **`float` → `cssFloat`**.

```js
t.style.color = "red";
t.style.backgroundColor = "yellow";
t.style.fontSize = "24px";                 // los valores son TEXTO y con unidades
t.style.border = "2px dashed green";
```

### 📘 Tabla de correspondencia CSS → JavaScript

| Propiedad CSS | Propiedad DOM en JavaScript |
|---|---|
| background | background |
| background-attachment | backgroundAttachment |
| background-color | backgroundColor |
| background-image | backgroundImage |
| background-position | backgroundPosition |
| background-repeat | backgroundRepeat |
| border | border |
| border-color | borderColor |
| border-style | borderStyle |
| border-top / -right / -left / -bottom | borderTop / borderRight / borderLeft / borderBottom |
| border-top-color / -right- / -bottom- / -left- | borderTopColor / borderRightColor / borderBottomColor / borderLeftColor |
| border-top-style / -right- / -bottom- / -left- | borderTopStyle / borderRightStyle / borderBottomStyle / borderLeftStyle |
| border-top-width / -right- / -bottom- / -left- | borderTopWidth / borderRightWidth / borderBottomWidth / borderLeftWidth |
| border-width | borderWidth |
| clear | clear |
| clip | clip |
| color | color |
| display | display |
| float | **cssFloat** |
| font | font |
| font-family | fontFamily |
| font-size | fontSize |
| font-style | fontStyle |
| font-variant | fontVariant |
| font-weight | fontWeight |
| height | height |
| left | left |
| letter-spacing | letterSpacing |
| line-height | lineHeight |
| list-style | listStyle |
| list-style-image | listStyleImage |
| list-style-position | listStylePosition |
| list-style-type | listStyleType |
| margin | margin |
| margin-top / -right / -bottom / -left | marginTop / marginRight / marginBottom / marginLeft |
| overflow | overflow |
| padding | padding |
| padding-top / -right / -bottom / -left | paddingTop / paddingRight / paddingBottom / paddingLeft |
| position | position |
| text-align | **textAlign** (⚠️ el PDF escribe "text-aling / textAling") |
| text-decoration | textDecoration |
| text-indent | textIndent |
| text-transform | textTransform |
| top | top |
| vertical-align | verticalAlign |
| visibility | visibility |
| white-space | whiteSpace |
| width | width |
| word-spacing | wordSpacing |
| z-index | zIndex |

### 📘 Valores de las propiedades (repaso de CSS)

| Grupo | Propiedades y valores |
|---|---|
| **Fondo** | `background-color`: nombre de color, `#ffffff`, `rgb(0-255,0-255,0-255)`, `transparent` · `background-image`: `url(imagen.gif)`, `none` · `background-repeat`: `repeat`, `repeat-x`, `repeat-y`, `no-repeat` · `background-position`: `xpos ypos`, `x% y%`, `left/right/center top/bottom/center` · `background-attachment`: `scroll`, `fixed` · `background`: combinada (color image repeat attachment position) |
| **Tipos de letra** | `font-family`: serif, sans-serif, cursive, fantasy, monospace · `font-style`: italic, oblique, normal · `font-variant`: small-caps, normal · `font-weight`: normal, bold, bolder, lighter, 100–900 · `font-size`: xx-small … xx-large, smaller, larger, valor · `font`: agrupa (style weight size family) |
| **Texto** | `color` · `text-indent` (sangría) · `text-decoration`: underline, overline, line-through, none (blink ya no funciona) · `text-transform`: capitalize, uppercase, lowercase, none · `letter-spacing` · `word-spacing` · `white-space`: pre, nowrap, normal · `line-height` · `text-align`: left, right, center, justify · `vertical-align`: baseline, sub, super, top, middle, bottom (solo tablas o elementos inline) · `direction`: ltr, rtl · `width` · `height` |
| **display** | `inline` (en línea), `block` (en bloque), `none` (**oculta**, sin ocupar sitio) |
| **position** | `static`, `relative`, `absolute`, `fixed` |
| **visibility** | `hidden`, `visible` |
| **Caja** | Se usa con `div`, `span`, `p`, listas, tablas. Una caja tiene **contenido, padding (margen interior), borde y margin (margen exterior)** · `width`/`height`: auto, valor o porcentaje (no las aceptan las inline) · `border-color`: color, hexadecimal, rgb, transparent · `border-width`: thin, medium, thick, valor · `border-style`: solid, dashed, dotted, double, groove, ridge, inset, outset, hidden, none · `border`: width style color (en ese orden) · `margin` y `padding`: auto, longitud, porcentaje (top right bottom left) |

### `display` vs `visibility` (➕ comprobado)

| | Efecto |
|---|---|
| `style.display = "none"` | Oculta **y no ocupa sitio**: el elemento siguiente "sube" |
| `style.visibility = "hidden"` | Oculta pero **deja el hueco** |

**Ojo:** sin unidad el valor se ignora (`width = 100` ✘ / `width = "100px"` ✔); `style.font-size` no existe (es `fontSize`); `style` solo lee los estilos *inline* (los de una hoja CSS se leen con `getComputedStyle`).

📄 Ejemplo completo: `06_estilos_css_en_javascript.js`

---

## 8. Eventos HTML (formularios, página y ventana)

📘

| Evento | Manejador | Descripción | Elementos |
|---|---|---|---|
| `blur` | `onblur` | Un elemento **pierde el foco** | button, input, label, select, textarea, body |
| `change` | `onchange` | Un elemento que se ha **modificado pierde el foco** | input, select, textarea |
| `focus` | `onfocus` | Un elemento **obtiene el foco** | button, input, label, select, textarea, body |
| `load` | `onload` | La página (o imagen) **se ha cargado completamente** | body, img |
| `reset` | `onreset` | **Inicializar** el formulario (borrar sus datos) al pulsar un botón `reset` | form |
| `resize` | `onresize` | Se **modifica el tamaño** de la ventana | body |
| `select` | `onselect` | **Seleccionar un texto** | input, textarea |
| `submit` | `onsubmit` | **Enviar** el formulario | form |
| `unload` | `onunload` | Se **abandona la página** (p. ej. al cerrar el navegador) | body |

**Notas del profesor (📘):**

- **`onload`**: una de las formas más sencillas de asegurar que el código se ejecuta **después de que la página se cargue por completo**.
- **`onunload`**: no funcionaba en Opera ni en Chrome (sí en Firefox e IE). ⚠️ Texto antiguo: hoy se recomiendan `beforeunload` / `pagehide`.
- **`onreset`**: al igual que `onclick`, puede **devolver `false`**: entonces **no se inicializa** el formulario.
- **`onchange`**: se produce cuando el usuario cambia el valor de un `<input type="text">` / `<textarea>`, o selecciona una opción en un `<select>`. **Solo se produce si después del cambio el usuario pasa al siguiente campo** (el campo "ha perdido el foco").

**Ejemplos de uso (➕):**

```html
<form onsubmit="return validar()" onreset="return confirmarReset()">
  <input type="text" id="nombre" onfocus="enFoco(this)" onblur="sinFoco(this)" onchange="cambio(this)">
</form>
```
```js
function validar() {
  if (document.getElementById("nombre").value.length == 0) {
    alert("El nombre es obligatorio");
    return false;                         // false -> NO se envía
  }
  return true;                            // true -> se envía
}
function confirmarReset() { return window.confirm("¿Borrar todos los datos?"); }
window.onload = function () { /* aquí ya existe todo el HTML */ };
window.onresize = function () { console.log(window.innerWidth + " x " + window.innerHeight); };
```

⚠️ En `onsubmit="return validar()"` el **`return`** es imprescindible (igual que en `onclick`).

⚠️ El PDF solo cita el *Ejemplo 6.html* sin código: `07_eventos_html_formularios.js` es un ejemplo escrito por mí con los eventos de la tabla.

📄 Ejemplo completo: `07_eventos_html_formularios.js`

---

## 9. Eventos del teclado

📘 **Definidos para elementos de formulario y `<body>`:**

| Evento | Manejador | Descripción |
|---|---|---|
| `keydown` | `onkeydown` | **Pulsar** una tecla (sin soltar) |
| `keypress` | `onkeypress` | Pulsar una tecla de carácter alfanumérico. **En desuso**, preferible `onkeydown` |
| `keyup` | `onkeyup` | **Soltar** una tecla. Útil para **validar campos después de que el texto cambia** (formularios, búsquedas) |

**Propiedades de `event` en los eventos de teclado (📘):**

| Propiedad | Qué da |
|---|---|
| `keyCode` | Código numérico de la tecla pulsada (**13 para Intro**) |
| `key` | Valor de la tecla pulsada |

(➕ Valores: `a` → `key "a"`, `keyCode 65`; Intro → `"Enter"`, `13`; Retroceso → `"Backspace"`, `8`.)

### Ejemplo 7 del profesor: acción al salir de una caja

📘 *Para realizar una acción al salir de una caja (input text), ya sea porque han pulsado Intro o porque han salido con el tabulador (la caja pierde el foco):*

```html
<input type="text" onblur="realizarAccion()" onkeypress="if (event.keyCode==13) realizarAccion()">
```

**Qué hace:** `onblur` ejecuta la acción cuando la caja **pierde el foco**; `onkeypress` la ejecuta cuando se pulsa la tecla con código **13 (Intro)**.

**Versión recomendada (➕):**

```js
function teclaAbajo(evento) {
  if (evento.key === "Enter") {        // Intro
    realizarAccion();
  }
}
```
```html
<input type="text" onkeydown="teclaAbajo(event)">
```

**`keydown` vs `keyup` (➕):** en `keydown` el campo **aún no contiene** el carácter pulsado; en `keyup` **ya lo contiene** (por eso se usa `keyup` para contar caracteres o validar mientras se escribe: `campo.value.length`).

⚠️ El PDF solo cita el *Ejemplo 7.html* y escribe `realizarAcccion` (con tres "c") y comillas tipográficas en el fragmento: el nombre debe ser **idéntico** al de la función y las comillas, normales.

📄 Ejemplo completo: `08_eventos_teclado.js`

---

## 10. Información de los eventos de ratón: coordenadas

📘 Lo más relevante son las **coordenadas del puntero**. El **origen (0,0)** siempre está en la **esquina superior izquierda**. Hay tres tipos:

| Respecto a... | Propiedades del evento |
|---|---|
| La **ventana** del navegador | `clientX`, `clientY` |
| La **pantalla** del ordenador | `screenX`, `screenY` |
| La propia **página HTML** (cuenta el scroll) | `pageX`, `pageY` |

📘 `pageX/pageY` no estaban definidas en Internet Explorer: se calculaban sumando `clientX/clientY` + el desplazamiento de la página (`document.body.scrollLeft`, `document.body.scrollTop`).

**Ejemplo del profesor:**

```js
function coordenadas(evento) {
  if (isNaN(evento.pageX)) {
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
```
```html
<body onclick="coordenadas(event)"> ... (página con scroll) ... </body>
```

**Resultado** (clic a 100 px de la izquierda y 50 px de arriba de la ventana):

| Situación | Navegador | Página |
|---|---|---|
| Sin scroll | `[100,50]` | `[100,50]` |
| Página desplazada 300 px hacia abajo | `[100,50]` | **`[100,350]`** (pageY = clientY + scroll) |

(Pantalla depende de dónde esté la ventana en el monitor.)

⚠️ Hoy todos los navegadores tienen `pageX/pageY`, así que el `if` no hace falta; el scroll también se lee con `window.scrollX/scrollY`. En el PDF `coordenadaX/Y` no están declaradas (usa `let`).

📄 Ejemplo completo: `09_coordenadas_raton.js`

---

## 11. Tabla resumen de eventos

📘 Resumen de los eventos más importantes definidos por JavaScript:

| Evento | Descripción | Elementos |
|---|---|---|
| `onblur` | Deseleccionar el elemento | button, input, label, select, textarea, body |
| `onchange` | Deseleccionar un elemento que se ha modificado | input, select, textarea |
| `onclick` | Pinchar y soltar el ratón | Todos |
| `ondblclick` | Pinchar dos veces seguidas | Todos |
| `onfocus` | Seleccionar un elemento | button, input, label, select, textarea, body |
| `onkeydown` | Pulsar una tecla (sin soltar) | Elementos de formulario y body |
| `onkeypress` | Pulsar una tecla | Elementos de formulario y body |
| `onkeyup` | Soltar una tecla pulsada | Elementos de formulario y body |
| `onload` | La página se ha cargado completamente | body |
| `onmousedown` | Pulsar (sin soltar) un botón del ratón | Todos |
| `onmousemove` | Mover el ratón | Todos |
| `onmouseout` | El ratón "sale" del elemento | Todos |
| `onmouseover` | El ratón "entra" en el elemento | Todos |
| `onmouseup` | Soltar el botón pulsado | Todos |
| `onreset` | Inicializar el formulario | form |
| `onresize` | Se modifica el tamaño de la ventana | body |
| `onselect` | Seleccionar un texto | input, textarea |
| `onsubmit` | Enviar el formulario | form |
| `onunload` | Se abandona la página | body |

📘 **Los más utilizados en aplicaciones web tradicionales:** `onload` (esperar a que se cargue la página), `onclick`, `onmouseover`, `onmouseout` (controlar el ratón) y `onsubmit` (controlar el envío de formularios).

---

## 12. Diferencias entre elementos que se confunden

| Confusión | Diferencia |
|---|---|
| `click` vs `onclick` | `click` = nombre del **evento** (en `addEventListener`). `onclick` = **manejador** (atributo HTML o propiedad JS). |
| `onclick="f()"` vs `onclick="return f()"` | Sin `return`, el `false` de la función se pierde: el enlace/envío sigue adelante. |
| `.onclick = f` vs `addEventListener("click", f)` | Una **sustituye**; la otra **añade**. |
| `f` vs `f()` al asignar | `f`: se asigna la función. `f()`: se **ejecuta** ahora y se asigna su resultado. |
| `this` vs `event` | `this`: **el elemento** que provoca el evento. `event`: **el evento** (type, key, clientX...). |
| `mouseover/out` vs `mouseenter/leave` | `over/out` se activan también con los **hijos**; `enter/leave` solo con el elemento. |
| `mousedown` vs `click` | `mousedown`: al **pulsar**. `click`: al pulsar **y soltar**. |
| `click` vs `dblclick` | Un doble clic genera 2 `click` y 1 `dblclick`. |
| `focus` vs `blur` | `focus`: **obtiene** el foco. `blur`: lo **pierde**. |
| `change` vs `keyup` | `change`: al cambiar el valor **y perder el foco**. `keyup`: **cada vez** que se suelta una tecla. |
| `keydown` vs `keyup` | En `keydown` el valor aún no incluye la tecla; en `keyup` sí. |
| `keypress` vs `keydown` | `keypress` está en desuso; se prefiere `keydown`. |
| `key` vs `keyCode` | `key`: texto (`"Enter"`). `keyCode`: número (13). |
| `clientX` vs `pageX` vs `screenX` | Ventana / página completa (con scroll) / pantalla. |
| `display:none` vs `visibility:hidden` | `none` no deja hueco; `hidden` sí. |
| `style.fontSize` vs `font-size` | En JavaScript, camelCase y con unidades en texto: `"24px"`. |
| `submit` vs `click` en el botón | `onsubmit` se pone en el `<form>`; `onclick`, en el botón. |
| `preventDefault()` vs `return false` | `return false` solo en atributos/propiedades `onxxx`; `preventDefault()` en cualquier manejador. |

---

## 13. Errores habituales

(Ver ejemplos en `10_errores_habituales_eventos.js`.)

1. **Poner paréntesis al asignar la función:** `addEventListener("click", f())` o `boton.onclick = f()` → se ejecuta al momento, no al hacer clic.
2. **Escribir mal el manejador en JavaScript:** `boton.onClick = ...` no funciona (es `onclick`, en minúsculas). En HTML sí se tolera `onClick`.
3. **Usar `"onclick"` en `addEventListener`:** el evento va **sin `on`** (`"click"`).
4. **Creer que `.onclick =` acumula manejadores:** el último sustituye al anterior.
5. **Intentar quitar una función anónima con `removeEventListener`:** no funciona; usa una función con nombre.
6. **Olvidar `return` en `onclick="confirmar()"` / `onsubmit="validar()"`:** no se cancela la acción.
7. **Usar `return false` en `addEventListener`:** no cancela; usa `evento.preventDefault()`.
8. **Esperar que `onchange` salte mientras se escribe:** salta al perder el foco; usa `keyup`.
9. **Usar `mouseover/mouseout` y notar "parpadeos"** al pasar por los hijos: usa `mouseenter/mouseleave`.
10. **Ejecutar el script antes de que exista el HTML** (script en `<head>`): `getElementById` devuelve `null`. → `window.onload` o script al final del body.
11. **Función del manejador no accesible** (definida dentro de otra función): `ReferenceError`.
12. **Estilos:** `style.fontSize = 24` (sin unidad), `style.font-size` (guion), `textAling` (errata).
13. **Contar de más con el `body`:** el evento sube (propagación) y se ejecuta también el `onclick` del padre.
14. **Usar `keyCode`/`keypress`** (en desuso) en lugar de `key`/`keydown`.
15. **En una función flecha, `this` no es el elemento** (usa `function` o el parámetro `evento.target`).

---

## 14. Trucos y recomendaciones para el examen

- **Plantilla básica:** `<elemento onclick="funcion(this)">` + `function funcion(elemento) { ... }`.
- **Plantilla `addEventListener`:**

```js
document.getElementById("id").addEventListener("click", function (evento) {
  /* this = el elemento · evento.type = "click" */
});
```

- **Si piden "varios manejadores para el mismo evento"** → `addEventListener`.
- **Si piden "eliminar un manejador"** → `removeEventListener` con función **con nombre**.
- **Si piden "cancelar un enlace / un envío"** → `return false` (con `return` en el atributo) o `preventDefault()`; con `confirm` para preguntar.
- **Si piden "validar al enviar"** → `<form onsubmit="return validar()">` y `validar()` devuelve `true`/`false`.
- **Si piden "al pasar el ratón por encima / al salir"** → `onmouseover` / `onmouseout` (o `mouseenter/leave`).
- **Si piden "mientras se escribe"** → `onkeyup`; **"al pulsar Intro"** → `event.key === "Enter"` (o `keyCode == 13`).
- **Si piden "al cargar la página"** → `onload`.
- **Si piden "mostrar/ocultar"** → `style.display = "none"` / `"block"`.
- **Si piden "cambiar colores"** → `style.color`, `style.backgroundColor`, `style.borderColor`.
- **Si piden "posición del ratón"** → `evento.clientX/clientY` (ventana) o `pageX/pageY` (página).
- **Recuerda la regla de nombres:** `on` + evento (`onclick`), pero en `addEventListener` va **sin `on`**.
- Revisa antes de entregar: ¿paréntesis solo al *llamar*, no al *asignar*?, ¿`return` en atributos?, ¿`this` o `event` pasados correctamente?, ¿unidades en los estilos?

📄 Ejercicio completo resuelto (focus, blur, keyup, mouseover/out, dblclick, mousemove, submit): `11_ejercicio_tipo_examen.js`

---

## 15. Errores y erratas detectados en el material del profesor

| # | Dónde | Problema | Corrección |
|---|---|---|---|
| 1 | Tabla CSS→JS | `text-aling` / `textAling` | **`text-align` / `textAlign`**. |
| 2 | Valores CSS | `font-size: médium`, `vertical-align: supper` | **`medium`**, **`super`**. |
| 3 | Valores CSS | `text-decoration: blink` | Ya no funciona en navegadores actuales. |
| 4 | Ejemplo 7 | `realizarAcccion()` (3 "c") con comillas tipográficas `” ”` | `realizarAccion()` y comillas normales. |
| 5 | Ejemplo 5 y "Hemos visto…" | `getElementById (“id”)` con comillas tipográficas | Comillas normales `"id"`. |
| 6 | Ejemplos 3, 4, 6 y 7 | Solo aparece el nombre del archivo, sin código | Los ejemplos de este tema los reproducen o completan. |
| 7 | Introducción | "el manejador sería onClick" | En JavaScript es `onclick` (minúsculas). |
| 8 | Modelo básico | Se presenta como "el único modelo compatible con todos los navegadores" | Texto antiguo: hoy `addEventListener` funciona en todos. |
| 9 | Ejemplo 1 | `<body topmargin leftmargin>` y script entre `<!-- //-->` | Atributos y práctica obsoletos. |
| 10 | Ejemplo 1 | El `body` y la CAJA 2 llaman a `contarClicks()` | La CAJA 2 cuenta de 2 en 2 (propagación). |
| 11 | Eventos HTML | `onunload` "no funciona en Opera ni Chrome" | Información antigua; hoy `beforeunload`/`pagehide`. |
| 12 | Teclado | `keypress` y `keyCode` (el propio PDF avisa de su desuso) | Preferible `keydown` + `event.key`. |
| 13 | Coordenadas | "pageX no definidas en Internet Explorer" y `document.body.scrollLeft/Top` | Obsoleto: hoy `pageX/pageY` existen siempre. |
| 14 | Coordenadas | `coordenadaX`, `coordenadaY` sin declarar | Declarar con `let`. |
| 15 | Eventos del ratón | `onclick`: "pulsar sobre el botón izquierdo" / en la tabla final "pinchar y soltar" | Es pulsar **y soltar**. |
| 16 | Tabla final | `onmouseout`: "pasa por encima de otro elemento" | Simplificación; ver la tabla del apartado 4. |

---

## 16. Chuleta rápida

```js
// ASIGNAR MANEJADORES (3 formas)
<button onclick="funcion(this, event)">       // 1) atributo HTML (puede pasar this y event)
boton.onclick = funcion;                      // 2) propiedad (SIN paréntesis; sustituye al anterior)
boton.addEventListener("click", funcion);     // 3) addEventListener (evento SIN "on"; se acumulan)
boton.removeEventListener("click", funcion);  // quitar (misma función con nombre)

// DENTRO DEL MANEJADOR
this                      // el elemento que provocó el evento (en función normal)
event.type                // "click", "mouseover"...
event.key / event.keyCode // "Enter" / 13
event.clientX, event.clientY   // ratón respecto a la ventana
event.pageX,   event.pageY     // respecto a la página
event.screenX, event.screenY   // respecto a la pantalla
event.preventDefault();        // cancela la acción por defecto

// CANCELAR ENLACES / ENVÍOS
<a href="..." onclick="return false">
<a href="..." onclick="return window.confirm('Seguro??')">
<form onsubmit="return validar()">    // validar() devuelve true / false
<form onreset="return false">

// ESTILOS
e.style.color = "red";
e.style.backgroundColor = "#b0c4de";   // camelCase
e.style.fontSize = "24px";             // con unidades
e.style.cssFloat = "right";            // float
e.style.display = "none";              // oculta sin dejar hueco  ("block" para mostrar)
e.style.visibility = "hidden";         // oculta dejando hueco     ("visible")
e.innerHTML = "texto";   e.value = "x";
```

| Evento | Cuándo ocurre |
|---|---|
| `click` / `dblclick` | Clic / doble clic |
| `mousedown` / `mouseup` | Pulsar / soltar el botón |
| `mousemove` | Mover el ratón sobre el elemento |
| `mouseover` / `mouseout` | Entrar / salir (incluye hijos) |
| `mouseenter` / `mouseleave` | Entrar / salir del elemento (sin hijos) |
| `focus` / `blur` | Gana / pierde el foco |
| `change` | Valor modificado **y** pierde el foco (o elige opción en select) |
| `select` | Se selecciona texto |
| `keydown` / `keyup` | Pulsar / soltar tecla |
| `submit` / `reset` | Enviar / reiniciar formulario |
| `load` | Página (o imagen) cargada |
| `resize` | Cambia el tamaño de la ventana |
| `unload` | Se abandona la página |
