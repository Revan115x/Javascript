# RA6 – Document Object Model (DOM)

**Módulo:** Desarrollo Web en Entorno Cliente (DAW2) · **Curso 2025-2026**
**Fuente principal:** apuntes del profesor (PDF *RA6 DOM*).

> **Leyenda**
> - 📘 **Del profesor**: contenido que aparece en el PDF.
> - ➕ **Ampliación**: lo he añadido yo para entender mejor o evitar errores. Es poco y sencillo.
> - ⚠️ **Aclaración/errata**: algo del PDF que está incompleto, confuso o mal escrito, explicado.
> - Los ejemplos están en los archivos `01_...js` a `13_...js` de esta carpeta (solo `.js`, como pediste).

---

## Índice

0. [Cómo probar los ejemplos](#0-cómo-probar-los-ejemplos)
1. [Introducción al DOM](#1-introducción-al-dom)
2. [Árbol de nodos](#2-árbol-de-nodos) → `02_document_head_body.js`
3. [Tipos de datos específicos del DOM](#3-tipos-de-datos-específicos-del-dom)
4. [El objeto Node](#4-el-objeto-node) → `01_recorrer_dom_node.js`
5. [Acceder y localizar elementos](#5-acceder-y-localizar-elementos-concretos-dentro-del-documento)
   - 5.0 [Cuándo se puede acceder](#50-cuándo-se-puede-acceder-al-dom)
   - 5.1 [Propiedad directa: `head` y `body`](#51-a-través-de-una-propiedad-directa) → `02`
   - 5.2 [Colecciones: `forms`, `images`, `links`...](#52-a-través-de-una-colección-htmlcollection) → `03`, `04`
   - 5.3 [Acceso directo con métodos `getElement...`](#53-acceso-directo-mediante-los-métodos) → `05`, `06`
   - 5.3.5 [Gestionar atributos](#535-gestionar-los-atributos-de-un-elemento) → `07`
6. [Modificar el DOM](#6-modificar-el-dom)
   - 6.1 [Con código HTML: `innerHTML`](#61-utilizar-código-html) → `08`
   - 6.2 [Con objetos de tipo elemento](#62-utilizar-objetos-de-tipo-elemento) → `09`, `10`, `11`
7. [Diferencias entre elementos que se confunden](#7-diferencias-entre-elementos-que-se-confunden)
8. [Errores habituales](#8-errores-habituales) → `12`
9. [Trucos y recomendaciones para el examen](#9-trucos-y-recomendaciones-para-el-examen) → `13`
10. [Errores y erratas detectados en el material del profesor](#10-errores-y-erratas-detectados-en-el-material-del-profesor)
11. [Chuleta rápida](#11-chuleta-rápida)

---

## 0. Cómo probar los ejemplos

Los ejemplos de DOM necesitan una página HTML, pero como los ejemplos son solo `.js`, **cada archivo lleva en un comentario el HTML que necesita** (entre `===== HTML NECESARIO =====` y `===== FIN HTML =====`).

Para probar uno:

1. Crea un `index.html` con esta plantilla:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Prueba DOM</title>
</head>
<body>

  <!-- 1) Pega aquí el HTML que indica el comentario del ejemplo -->

  <!-- 2) El script, al FINAL del body -->
  <script src="01_recorrer_dom_node.js"></script>
</body>
</html>
```

2. Abre `index.html` en el navegador y la consola (**F12 → Consola**) para ver los `console.log`.

> 📘 En el PDF los resultados se muestran con `alert(...)`. En los ejemplos uso `console.log(...)`, que es equivalente para comprobar valores. Si tu profesor pide `alert`, cambia `console.log` por `alert`.

---

## 1. Introducción al DOM

📘 **Definiciones del profesor:**

- El objeto **`document`** es el objeto de más alto nivel del DOM.
- El **DOM (Document Object Model, Modelo de Objetos del Documento)** es un **estándar de W3C** que define cómo acceder a documentos **HTML y XML**, describiendo su contenido como un **conjunto de objetos** sobre los que JavaScript puede actuar.
- Es una **API** que permite a los programas y scripts **acceder y actualizar dinámicamente el contenido, estructura y estilo** de un documento: **obtener, modificar, añadir o eliminar elementos HTML**.
- Se diseñó originalmente para XML, pero hoy está disponible en la mayoría de lenguajes (Java, PHP, JavaScript); solo cambia la forma de implementarlo.

**Explicado desde cero:** una página web es un archivo de texto HTML. Cuando el navegador lo carga, lo convierte en una **estructura de objetos en memoria** (el DOM). JavaScript no cambia el archivo HTML: **cambia esa estructura en memoria**, y el navegador actualiza lo que ves en pantalla.

**¿Para qué sirve?** Para que una página sea **dinámica**: mostrar mensajes, añadir/quitar elementos, cambiar textos, estilos o imágenes, leer lo que el usuario escribe en un formulario...

---

## 2. Árbol de nodos

📘 El navegador transforma **automáticamente** la página en una **estructura de árbol** donde **cada elemento del documento es un nodo**. Los nodos están conectados y representan el contenido y sus relaciones. A la unión de todos los nodos se le llama **árbol de nodos**.

**Ejemplo del profesor:**

```html
<html>
<head>
  <title>Página sencilla</title>
</head>
<body>
  <h3>Conociendo el DOM </h3>
  <p>Esta página es <b>muy sencilla</b></p>
</body>
</html>
```

Árbol de nodos resultante:

```
Documento
└── Elemento <html>
    ├── Elemento <head>
    │   └── Elemento <title>
    │       └── Texto "Página sencilla"
    └── Elemento <body>
        ├── Elemento <h3>
        │   └── Texto "Conociendo el DOM"
        └── Elemento <p>
            ├── Texto "Esta página es "
            └── Elemento <b>
                └── Texto "muy sencilla"
```

### Reglas de transformación (📘)

- La **raíz** del árbol siempre es la misma: un nodo especial llamado **"Documento"**.
- Cada **etiqueta HTML** se transforma en un nodo de tipo **"Elemento"**.
- Una etiqueta que **contiene texto** genera **dos nodos**: el nodo Elemento y, como **hijo** suyo, un nodo **Texto** con el contenido.
- Si una etiqueta está **dentro de otra**, su nodo es **hijo** del nodo de la etiqueta padre.

⚠️ **Aclaración:** el PDF dice que *"del nodo raíz solamente pueden derivar HEAD y BODY"*. En realidad el nodo `Documento` tiene como hijo a `<html>`, y **`<html>` es el que tiene como hijos a `<head>` y `<body>`**. El dibujo del profesor junta `Documento` y `<html>` en una sola caja para simplificar.

### Reglas obligatorias del árbol (📘)

| Término | Significado |
|---|---|
| **Raíz** | El nodo superior (`document`). |
| **Padre** | Todos los nodos, excepto la raíz, tienen **un** padre. |
| **Hijos** | Un nodo puede tener **cualquier número** de hijos. |
| **Hoja** | Nodo **sin hijos**. |
| **Hermanos** | Nodos que **comparten el mismo padre**. |

En el ejemplo: `<head>` y `<body>` son **hermanos**; `<h3>` y `<p>` son hermanos; el texto `"muy sencilla"` es una **hoja**; el padre de `<b>` es `<p>`.

### ➕ Tipos de nodo y valores de `nodeType`

Todos los nodos tienen `nodeType` (número), `nodeName` (nombre) y, los de texto, `nodeValue` (contenido). Los valores que conviene recordar:

| Tipo de nodo | `nodeType` | `nodeName` | Ejemplo |
|---|---|---|---|
| Elemento | **1** | nombre de la etiqueta en MAYÚSCULAS | `BODY`, `P` |
| Atributo | 2 | nombre del atributo | `class` |
| Texto | **3** | `#text` | `"Esta página es "` |
| Comentario | 8 | `#comment` | `<!-- ... -->` |
| Documento | **9** | `#document` | `document` |

📘 Ejemplo del profesor: `document.body.nodeType` → `1` y `document.body.nodeName` → `"BODY"`.

### ➕ ¡Los espacios y saltos de línea también son nodos de texto!

Si el HTML está **formateado** (con saltos de línea y sangría), entre las etiquetas hay **nodos de texto con espacios en blanco**. Por ejemplo:

```html
<ul id="lista">
  <li>Uno</li>
  <li>Dos</li>
</ul>
```

`lista.childNodes.length` es **5** (texto, li, texto, li, texto), **no 2**. Y `lista.firstChild` es un **nodo de texto**, no un `<li>`. Esto es fuente de muchos errores. (En el ejemplo del profesor el HTML está escrito **sin espacios entre etiquetas**, por eso allí `firstChild` sí es un `<p>`.)

📄 Ejemplos: `02_document_head_body.js` (nodeType, nodeName y dibujo del árbol), `01_recorrer_dom_node.js` (nodos de texto).

---

## 3. Tipos de datos específicos del DOM

📘 Trabajar con el DOM es trabajar con **objetos que tienen propiedades y métodos**. Los valores que devuelven pueden ser tipos normales de JavaScript (String, Number...) u **objetos propios del DOM**:

| Tipo | Qué es (📘 del profesor) |
|---|---|
| **Node** | Referencia a un nodo, **sea cual sea su tipo**. |
| **Element** | Referencia a un nodo de **tipo elemento**. |
| **Attribute** | Referencia a un nodo de **tipo atributo**. |
| **NodeList** | **Colección ordenada** de nodos. Se accede como un array (`[índice]`), pero **no admite ciertos métodos de los arrays**. |
| **HTMLCollection** | Como una NodeList, pero de **nodos de tipo elemento**; se accede por **índice** o por el **name o id** con corchetes. |

**Relación entre ellos:** `Node` es lo más general (cualquier nodo). Un `Element` es un `Node` que además es una etiqueta HTML. Una colección (`NodeList` / `HTMLCollection`) es una "lista" de nodos.

### ➕ Cómo se comportan las colecciones (importante)

| | `NodeList` | `HTMLCollection` |
|---|---|---|
| Contiene | Nodos de cualquier tipo | Solo elementos |
| `length` y `[i]` | ✔ | ✔ |
| `forEach` | ✔ (en navegadores actuales) | ✘ |
| `map`, `filter`, `push`... | ✘ | ✘ |
| Se actualiza sola ("viva") | Sí (`childNodes`, `getElementsByName`) | Sí |

Para usar métodos de array, se convierte con `Array.from(coleccion)`.

**Qué devuelve cada cosa:**

| Expresión | Devuelve |
|---|---|
| `document.getElementById(...)` | **Un** elemento (o `null`) |
| `document.getElementsByTagName(...)` | `HTMLCollection` |
| `document.getElementsByClassName(...)` | `HTMLCollection` |
| `document.getElementsByName(...)` | `NodeList` |
| `document.forms`, `images`, `links`... | `HTMLCollection` |
| `nodo.childNodes` | `NodeList` |

⚠️ El PDF dice en un punto que `getElementsByTagName` devuelve un *nodeList* y en otro que devuelve un *array*; pero en su propio Ejemplo 01 el resultado es `[object HTMLCollection]`. Lo correcto es **HTMLCollection** (parecida a un array, pero no es un array).

---

## 4. El objeto Node

📘 Una vez creado el árbol, se pueden usar las **propiedades y métodos de `Node`** para obtener información o manipular el contenido.

| Propiedad / Método | Devuelve | Descripción |
|---|---|---|
| `childNodes` | NodeList | Lista de **todos los nodos hijo** del nodo actual |
| `firstChild` | Node | Primer nodo de `childNodes` |
| `lastChild` | Node | Último nodo de `childNodes` |
| `previousSibling` | Node | Hermano **anterior**, o `null` si es el primero |
| `nextSibling` | Node | Hermano **siguiente**, o `null` si es el último |
| `hasChildNodes()` | Boolean | `true` si tiene uno o más hijos |
| `appendChild(nodo)` | Node | Añade un nodo **al final** de `childNodes` |
| `removeChild(nodo)` | Node | **Elimina** un nodo de `childNodes` |
| `replaceChild(nuevoNodo, anteriorNodo)` | Node | **Reemplaza** `anteriorNodo` por `nuevoNodo` |
| `insertBefore(nuevoNodo, anteriorNodo)` | Node | Inserta `nuevoNodo` **antes** de `anteriorNodo` |

➕ Propiedad muy usada en el ejemplo del profesor aunque no está en la tabla: **`parentNode`** → el nodo **padre**.

**Qué devuelve cada método (➕ precisión):** `appendChild` y `insertBefore` devuelven el nodo insertado; `removeChild` devuelve el nodo eliminado; `replaceChild` devuelve el nodo **reemplazado** (el viejo).

### Ejemplo 01 del profesor

HTML:

```html
<div id="id0">DOM: Entrando a sus nodos</div>
<div id="id1"><p> Primero </p><p id="p2"> Segundo </p><p> Tercero </p></div>
```

JavaScript (resumen):

```js
const nodoDiv = document.getElementById("id1");
console.log(nodoDiv.hasChildNodes());         // true
const hijos = nodoDiv.childNodes;
console.log(hijos.length);                    // 3
console.log(nodoDiv.firstChild.innerHTML);    // " Primero "
console.log(nodoDiv.lastChild.innerHTML);     // " Tercero "
const p = document.getElementById("p2");
console.log(p.previousSibling.innerHTML);     // " Primero "   (hermano anterior)
console.log(p.nextSibling.innerHTML);         // " Tercero "   (hermano siguiente)
console.log(p.parentNode.id);                 // "id1"         (padre)
```

**Esquema para recordar:**

```
            parentNode
                ↑
 previousSibling ← [nodo] → nextSibling
                ↓
   firstChild ... lastChild   (todos dentro de childNodes)
```

⚠️ En el ejemplo, `nodoDiv.firstChild.innerHTML` funciona porque el HTML **no tiene espacios entre etiquetas**. Con HTML formateado, `firstChild` sería un nodo de texto y `innerHTML` daría `undefined` (ver apartado 2).

📄 Ejemplo completo: `01_recorrer_dom_node.js`

---

## 5. Acceder y localizar elementos concretos dentro del documento

📘 Con el árbol construido, se puede acceder a cualquier nodo (= "un trozo" de la página) para: **acceder al valor de un elemento, establecerlo, mover un elemento, crear y añadir nuevos elementos**, etc.

DOM ofrece **dos modos** de acceder a un nodo:

1. **A través de sus nodos padre**: empezar en la raíz y bajar por los hijos (`childNodes`, `firstChild`...) hasta llegar al nodo. Es lo que vimos en el apartado 4.
2. **Acceso directo**: ir directamente al nodo (`getElementById`...). 📘 **Es mucho más rápido y cómodo.**

### 5.0 Cuándo se puede acceder al DOM

📘 *El acceso a los nodos, su modificación y su eliminación solo es posible cuando el árbol DOM ha sido construido completamente, es decir, **después de que la página HTML se cargue por completo**.*

**Cómo garantizarlo:**

| Opción | Cómo |
|---|---|
| Evento `onload` en el `body` (📘 la que usa el profesor) | `<body onload="comprobar()">` |
| Equivalente desde JavaScript (➕) | `window.onload = comprobar;` |
| Poner el `<script>` **al final del `<body>`** (➕) | `<script src="..."></script>` justo antes de `</body>` |

Si el script se ejecuta antes de que exista el HTML, `getElementById` devuelve `null`.

### 📘 Cuatro formas de acceder a un elemento

1. Propiedad directa (`document.head`, `document.body`).
2. Colección (`document.forms`, `document.images`, `document.links`...).
3. Métodos `getElement...` (acceso directo).
4. Recorriendo el árbol desde otro nodo (apartado 4).

---

### 5.1 A través de una propiedad directa

📘 Algunos elementos **únicos** (solo puede haber uno dentro de `<html>`) como **`head`** y **`body`** se acceden con las propiedades del mismo nombre del objeto `document`.

```js
const nodobody = document.body;
const nodohead = document.head;
console.log("body : tipo " + nodobody.nodeType + " nombre " + nodobody.nodeName);
// body : tipo 1 nombre BODY
console.log("head : tipo " + nodohead.nodeType + " nombre " + nodohead.nodeName);
// head : tipo 1 nombre HEAD
```

➕ También: `document.documentElement` (la etiqueta `<html>`) y `document.title` (el título de la página).

📄 Ejemplo completo: `02_document_head_body.js`

---

### 5.2 A través de una colección (HTMLCollection)

📘 Para elementos que **no tienen por qué ser únicos**, `document` ofrece propiedades que devuelven una **colección ordenada**: **`forms`, `links`, `images`, `scripts`, `styleSheets`** y `frames` (para iframes).

#### `document.forms` – formularios

| Expresión | Qué da |
|---|---|
| `document.forms` | Colección con **todos los formularios** |
| `document.forms.length` | **Cuántos** hay |
| `document.forms[i].name` | **Nombre** del formulario `i` |
| `document.forms[i].elements` | HTMLCollection con sus **elementos** (inputs, botones...) |
| `document.forms[i].elements.length` | Cuántos elementos tiene |
| `document.forms[i].elements[j].name` | Nombre del elemento `j` |
| `document.forms[i].elements[j].value` | **Valor** del elemento `j` |
| `document.forms["nombre_form"]["nombre_elemento"].value` | Acceso **por nombres** (con corchetes) |
| `document.forms[i].reset()` | **Reinicia** el formulario |

**Ejemplo del profesor:**

```html
<form name="form1">
  <input type="text" name="campo1" value="20">
  <input type="text" name="campo2" value="40">
  <input type="text" name="campo3" value="50">
</form>
<form name="form2">
  <input type="button" value="limpiar" onclick="limpiar()">
</form>
<form name="form3"></form>
```

```js
for (let i = 0; i < document.forms.length; i++) {
  console.log(document.forms[i].name + ' ' + document.forms[i].elements);
  for (let j = 0; j < document.forms[i].elements.length; j++) {
    console.log(document.forms[i].name + ' ' + document.forms[i].elements[j].value);
  }
}
console.log(document.forms["form1"]["campo2"].value);   // 40

function limpiar() { document.forms[0].reset(); }
```

**Resultado:** muestra `form1 20`, `form1 40`, `form1 50`, `form2 limpiar` (el botón también es un elemento) y `40`.

⚠️ **Aclaraciones:**
- `reset()` **no deja los campos vacíos**: los devuelve a su **valor inicial** (el atributo `value` del HTML). En el ejemplo, volverían a 20, 40 y 50.
- El PDF escribe `document.forms[].reset()` como plantilla: hay que poner el **índice** (`forms[0]`) o el **nombre** (`forms["form1"]`).
- Las comillas del PDF (`“ ”`) son tipográficas; en código se usan comillas normales `" "` o `' '`.
- El `for (i=0; ...)` del PDF no declara `i`: usa `let i`.

📄 Ejemplo completo: `03_document_forms.js`

#### `document.images` – imágenes

```js
document.images.length        // cuántas imágenes hay
document.images[i].src        // ruta del archivo de la imagen i
```

➕ `src` devuelve la **ruta completa** (`http://.../imagen1.png`). Para la ruta tal como está escrita en el HTML: `getAttribute('src')`.

#### `document.links` – enlaces

```js
document.links.length         // cuántos enlaces hay
document.links[i]             // el enlace i  (document.links[i].href -> su dirección)
```

➕ Solo cuenta los `<a>` que tienen atributo `href`.

📄 Ejemplo completo: `04_document_images_links.js`

---

### 5.3 Acceso directo mediante los métodos

| Método | Qué devuelve |
|---|---|
| `getElementById(id)` | El elemento cuyo **id** es ese |
| `getElementsByName(name)` | Los elementos con ese valor del atributo **name** |
| `getElementsByTagName(etiqueta)` | Los elementos de ese **tipo de etiqueta** |
| `getElementsByClassName(clase)` | Los elementos con esa **clase** |

#### 5.3.1 `getElementById()`

📘 Es **la función más utilizada** en aplicaciones web dinámicas, la **preferida** para acceder a un nodo y leer o modificar sus propiedades. Devuelve **el elemento** cuyo `id` coincide. Como el `id` debe ser **único** en la página, devuelve **un único nodo**.

```js
const saludo = document.getElementById('saludo');   // SIN "#"
saludo.innerHTML = 'Hola mundo';
```

Si no existe ningún elemento con ese id, devuelve **`null`**.

#### 5.3.2 `getElementsByName()`

📘 Busca los elementos cuyo atributo **`name`** coincide. Normalmente `name` es único, pero **podría no serlo**, así que 📘 *hay que tratar los elementos devueltos como los componentes de un array*: **siempre con índice** (`[0]`). En los **radio button**, el `name` es **común a todos los del mismo grupo**.

```js
const nombres = document.getElementsByName('nombre');
console.log(nombres[0].value);          // hay que poner [0]

const colores = document.getElementsByName('color');   // radio buttons
for (let i = 0; i < colores.length; i++) {
  if (colores[i].checked) {              // checked -> true si está marcado
    console.log(colores[i].value);
  }
}
```

📄 Ejemplo completo: `05_getElementById_getElementsByName.js`

#### 5.3.3 `getElementsByTagName()`

📘 `getElementsByTagName(nombreEtiqueta)` obtiene **todos los elementos de ese tipo**. Lo que va **antes del punto** (por ejemplo `document`) es **el nodo desde el que se busca**: se puede buscar en toda la página (`document`) o **solo dentro de un elemento**.

```js
const parrafos = document.getElementsByTagName('p');         // todos los <p> de la página
console.log(parrafos.length);
console.log(parrafos[0].innerHTML);

const caja = document.getElementById('caja');
console.log(caja.getElementsByTagName('p').length);          // solo los <p> DENTRO de caja
```

⚠️ El PDF dice que devuelve *"un array"*: en realidad devuelve una **HTMLCollection** (se usa con `[i]` y `length`, pero no tiene `map`, `forEach`...).

#### 5.3.4 `getElementsByClassName()`

📘 Igual que el anterior pero **por el valor del atributo `class`**.

```js
const destacados = document.getElementsByClassName('destacado');
for (let i = 0; i < destacados.length; i++) {
  destacados[i].style.color = 'red';     // ➕ style: cambiar el estilo
}
```

📄 Ejemplo completo (5.3.3 y 5.3.4): `06_getElementsByTagName_ClassName.js`

#### 5.3.5 Gestionar los atributos de un elemento

📘 Cuatro métodos:

| Método | Qué hace | Devuelve |
|---|---|---|
| `getAttribute(nombre)` | **Lee** el valor del atributo | El valor (o `null` si no existe) |
| `setAttribute(nombre, valor)` | **Crea o modifica** el atributo | nada |
| `removeAttribute(nombre)` | **Elimina** el atributo | nada |
| `hasAttribute(nombre)` | Averigua si **existe** el atributo | `true` / `false` |

**Ejemplo 07 del profesor (resumen):**

```html
<style> .claseParrafo { color: red; } </style>
<p id='parrafo'>El estilo de este párrafo está controlado por los botones</p>
<button type='button' onclick='crearClase();'>Crear clase</button>
<button type='button' onclick='leerClase();'>Leer clase</button>
<button type='button' onclick='borrarClase();'>Borrar clase</button>
```

```js
function crearClase() {
  document.getElementById('parrafo').setAttribute('class', 'claseParrafo');
}
function borrarClase() {
  document.getElementById('parrafo').removeAttribute('class');
}
function leerClase() {
  if (document.getElementById('parrafo').hasAttribute('class')) {
    console.log(document.getElementById('parrafo').getAttribute('class'));
  } else {
    console.log('No tiene clase');
  }
}
```

**Resultado:** al pulsar *Leer clase* sin clase → `No tiene clase`; tras *Crear clase* el párrafo se pone **rojo** y *Leer clase* muestra `claseParrafo`; tras *Borrar clase* vuelve al color normal.

💡 `setAttribute` se usa igual para cualquier atributo: `img.setAttribute('src', 'otra.png')`, `enlace.setAttribute('href', '...')`...

📄 Ejemplo completo: `07_gestionar_atributos.js`

---

## 6. Modificar el DOM

📘 Hay **dos técnicas**; ambas producen los mismos resultados, pero según el contexto una es más cómoda:

| Técnica | Idea | Se usa para |
|---|---|---|
| **6.1 Código HTML** | Cadenas de texto con HTML (`innerHTML`) | Cambios rápidos y sencillos |
| **6.2 Objetos de tipo elemento** | Crear/insertar/eliminar **nodos** con métodos | Control preciso del árbol |

### 6.1 Utilizar código HTML

📘 *La manera más utilizada es la propiedad **`innerHTML`** de un elemento.* El navegador **interpreta** ese texto, lo **traduce a nodos DOM** y actualiza la página.

```js
const caja = document.getElementById('caja');
console.log(caja.innerHTML);                 // LEER el contenido
caja.innerHTML = 'Nuevo <b>texto</b>';       // SUSTITUIR (las etiquetas se interpretan)
caja.innerHTML += ' y más';                  // AÑADIR al final
caja.innerHTML = '';                         // VACIAR
```

Ejemplo típico: construir una lista:

```js
for (let i = 0; i < frutas.length; i++) {
  lista.innerHTML += '<li>' + frutas[i] + '</li>';
}
```

**➕ `innerHTML` vs `textContent`:** `innerHTML` interpreta etiquetas; `textContent` las muestra como texto literal (`<b>` se vería escrito). Si el texto lo ha escrito el usuario, es más seguro `textContent`.

📄 Ejemplo completo: `08_modificar_con_innerHTML.js`

### 6.2 Utilizar objetos de tipo elemento

📘 Se basa en **objetos de tipo nodo**, en la **creación y eliminación de nodos**. Los dos primeros métodos son de `document`; el resto, de cualquier elemento.

| Método | Qué hace |
|---|---|
| `document.createElement(etiqueta)` | **Crea** un nodo elemento de esa etiqueta. **No** lo inserta en el DOM: no se verá hasta que lo coloquemos |
| `document.createTextNode(texto)` | **Crea** un nodo de texto. Tampoco se ve hasta insertarlo |
| `padre.appendChild(nodo)` | Inserta el nodo como **último hijo** de `padre` |
| `padre.insertBefore(nodo1, nodo2)` | Inserta `nodo1` **justo antes** de `nodo2`, dentro de `padre` |
| `padre.removeChild(nodo)` | **Elimina** el nodo y **lo devuelve** (se puede guardar en una variable para recuperarlo después) |
| `padre.replaceChild(nuevo, viejo)` | **Sustituye** `viejo` por `nuevo` dentro de `padre` |

⚠️ **Aclaración sobre `insertBefore`:** el PDF dice *"inserta el nodo1 como hermano inmediatamente mayor de nodo2"*. Significa que `nodo1` queda **justo delante (a la izquierda) de `nodo2`**: `nodo1` pasa a ser su `previousSibling`.

#### Receta para crear algo nuevo (¡memorízala!)

```
1) CREAR     →  const nuevo = document.createElement('p');
2) RELLENAR  →  nuevo.innerHTML = 'Texto';         // o createTextNode + appendChild
3) UBICAR    →  padre.appendChild(nuevo);           // o insertBefore / replaceChild
```

Si falta el paso 3, **el elemento no aparece**.

#### Receta para eliminar

```js
const pborrar = document.getElementsByTagName('p')[0];
const padre = pborrar.parentNode;       // 1) buscar el padre
padre.removeChild(pborrar);             // 2) el padre elimina a su hijo
```

(Se elimina **desde el padre**: un nodo no se borra a sí mismo con `removeChild`.)

### Ejemplo 08 del profesor (crear y eliminar nodos)

```html
<input type="button" value="Añadir nodo al final del primer div" onclick="añadir()">
<input type="button" value="Elimina nodo (siempre el primer parrafo)" onclick="eliminar()">
<input type="button" value="Cambiar nodo (cambia el primer párrafo)" onclick="cambiar()">
<input type="button" value="Poner nodo entre 1º y 2º" onclick="intercalar()">
<div id="principal">
  <p>Primer párrafo</p> <p>Segundo párrafo</p> <p>Tercer párrafo</p>
</div>
<div id="otro">
  <p>Primer párrafo de otro</p> <p>Segundo párrafo de otro </p> <p>Tercer párrafo de otro</p>
</div>
```

```js
var n = 1;
function añadir() {                       // AÑADIR al final
  var nuevo = document.createElement('p');
  nuevo.innerHTML = 'Este párrafo no existía en el HTML original ' + n;
  var padre = document.getElementById("principal");
  padre.appendChild(nuevo);
  n++;
}
function eliminar() {                     // ELIMINAR (siempre el primer <p> del documento)
  var pborrar = document.getElementsByTagName('p')[0];
  var padre = pborrar.parentNode;
  padre.removeChild(pborrar);
}
function cambiar() {                      // REEMPLAZAR el primer <p>
  var pReemplazo = document.getElementsByTagName('p')[0];
  var pCreo = document.createElement('p');
  pCreo.innerHTML = 'Este párrafo sustituye al anterior';
  var padre = pReemplazo.parentNode;
  padre.replaceChild(pCreo, pReemplazo);
}
function intercalar() {                   // INTERCALAR delante del segundo <p>
  var pSeQuedaDetras = document.getElementsByTagName('p')[1];
  var pCreo = document.createElement('p');
  pCreo.innerHTML = 'Este se intercala';
  var padre = pSeQuedaDetras.parentNode;
  padre.insertBefore(pCreo, pSeQuedaDetras);
}
```

**Resultado** (pulsando los botones en orden; estado del div `principal`):

| Acción | Contenido de `#principal` |
|---|---|
| inicio | Primer \| Segundo \| Tercer párrafo |
| `añadir()` | Primer \| Segundo \| Tercer \| *Este párrafo no existía en el HTML original 1* |
| `eliminar()` | Segundo \| Tercer \| *Este párrafo no existía…1* |
| `cambiar()` | *Este párrafo sustituye al anterior* \| Tercer \| *…1* |
| `intercalar()` | *Sustituye al anterior* \| ***Este se intercala*** \| Tercer \| *…1* |

⚠️ Ojo: `eliminar()`, `cambiar()` e `intercalar()` trabajan sobre **todos los `<p>` de la página** (`getElementsByTagName('p')[0]` o `[1]`), no solo los de `#principal`. Cuando el primer `<p>` de `principal` desaparece, el siguiente "primero" puede ser de `#otro`. Si no queda ningún `<p>`, `[0]` es `undefined` y da error.
⚠️ En el PDF, `padre` no está declarada en `añadir/eliminar/...` (se vuelve variable global sin querer). Declárala con `var`/`let`/`const`.

📄 Ejemplos completos: `09_crear_eliminar_nodos.js` (Ejemplo 08), `10_createTextNode_y_removeChild.js` (Ejemplo 09), `11_lista_ordenada.js` (Ejemplo 10).

> ➕ **Nota sobre los ejemplos 09 y 10 del PDF:** el PDF solo menciona sus nombres ("Ejemplo 09 crear y eliminar nodos.html" y "Ejemplo 10 Lista ordenada.html") sin incluir su código. Los archivos `10_...js` y `11_...js` son versiones **escritas por mí** con solo los métodos que explica el profesor. Si tu profesor los resolvió de otra forma en clase, el contenido de esos ejemplos puede diferir.

---

## 7. Diferencias entre elementos que se confunden

| Confusión | Diferencia |
|---|---|
| `getElementById` vs `getElementsByName/TagName/ClassName` | `getElementById` (**sin** "s") devuelve **un** elemento o `null`. Los `getElements...` (**con** "s") devuelven una **colección**: hay que usar `[i]`. |
| `getElementsByName` vs `getElementsByTagName` | El primero busca por el atributo `name` (`<input name="x">`); el segundo, por el **nombre de la etiqueta** (`p`, `div`...). |
| `getElementsByClassName('x')` | Sin punto: `'x'`, no `'.x'`. |
| `getElementById('x')` | Sin almohadilla: `'x'`, no `'#x'`. |
| `NodeList` vs `HTMLCollection` | NodeList: nodos de cualquier tipo (`childNodes`, `getElementsByName`). HTMLCollection: solo elementos (`getElementsByTagName`, `forms`...). |
| `childNodes` vs `getElementsByTagName(...)` | `childNodes` incluye nodos de **texto** (espacios); `getElementsByTagName` solo **elementos**. |
| `firstChild` vs primer elemento | `firstChild` puede ser un nodo de texto. ➕ `firstElementChild` es el primer **elemento**. |
| `innerHTML` vs `textContent` | `innerHTML` interpreta HTML; `textContent` lo trata como texto. |
| `createElement` vs `appendChild` | `createElement` **crea** el nodo (no se ve). `appendChild` lo **coloca** en la página. |
| `appendChild` vs `insertBefore` | `appendChild`: siempre **al final**. `insertBefore`: **antes** de un nodo concreto. |
| `replaceChild(nuevo, viejo)` vs `insertBefore(nuevo, referencia)` | En las dos, el **nuevo va primero**. |
| `removeChild` vs `replaceChild` | Eliminar solo quita; reemplazar quita y coloca otro en su sitio. |
| `getAttribute` vs `hasAttribute` | `getAttribute` devuelve el **valor** (o `null`); `hasAttribute` devuelve **true/false**. |
| `setAttribute` vs `removeAttribute` | `setAttribute` **crea o modifica**; `removeAttribute` **elimina**. |
| `nodeType` vs `nodeName` | `nodeType` es un **número** (1 elemento, 3 texto, 9 documento); `nodeName` es un **texto** (`BODY`, `#text`). |
| `forms[0].reset()` vs vaciar los campos | `reset()` restaura el **valor inicial**, no pone los campos vacíos. |
| `var` vs `let` vs `const` | Se prefiere `let`/`const`. (El profesor usa `var` y `const` indistintamente.) |

---

## 8. Errores habituales

(Ver ejemplos en `12_errores_habituales_dom.js`.)

1. **Ejecutar el script antes de que cargue la página:** `getElementById` devuelve `null`. → Usa `window.onload` / `onload` en el `body` / `<script>` al final.
2. **Usar `null`:** `document.getElementById('noExiste').innerHTML` → `TypeError`. → Comprueba que el id existe y está bien escrito.
3. **Poner `#` en `getElementById('#uno')`** → devuelve `null`.
4. **Escribir mal el método** (`getElementByID`, `getElementbyId`, `getelementById`): JavaScript distingue mayúsculas y minúsculas.
5. **Tratar una colección como un solo elemento:** `document.getElementsByTagName('p').innerHTML` → `undefined`. Falta el `[i]`.
6. **Creer que `firstChild` es siempre un elemento:** con HTML formateado es un nodo de texto.
7. **Crear un elemento y olvidar insertarlo** (`createElement` sin `appendChild`/`insertBefore`/`replaceChild`).
8. **`removeChild` desde un padre equivocado** → `NotFoundError`. Usa `nodo.parentNode.removeChild(nodo)`.
9. **Confundir el orden de los parámetros:** `replaceChild(nuevo, viejo)` e `insertBefore(nuevo, referencia)`.
10. **Borrar recorriendo una colección "viva" hacia delante:** no se borran todos (al borrar, la colección se acorta). → Borra siempre el `[0]` mientras `length > 0`.
11. **Olvidar el índice o nombre en `document.forms[].reset()`.**
12. **`for (i = 0; ...)` sin `let`** → variable global sin querer.
13. **Esperar que `reset()` vacíe los campos** (los deja con su valor inicial).
14. **Usar `innerHTML +=` con texto del usuario** (riesgo de seguridad) → mejor `textContent`.
15. **`appendChild` de un nodo que ya está en la página** → no lo copia, **lo mueve**.

---

## 9. Trucos y recomendaciones para el examen

- **Para casi todo, empieza con `getElementById`**: es el método preferido y el más sencillo.
- **Siempre `[0]`** si usas `getElementsByName`, `getElementsByTagName` o `getElementsByClassName` y quieres un solo elemento.
- **Plantilla para crear un elemento:** `createElement` → rellenar (`innerHTML` o `createTextNode`+`appendChild`) → ubicar (`appendChild` / `insertBefore`).
- **Plantilla para eliminar:** `elemento.parentNode.removeChild(elemento)`.
- **Recorrer los hijos de un elemento:** `for (let i = 0; i < nodo.childNodes.length; i++)`. Si solo quieres elementos, usa `nodo.getElementsByTagName('etiqueta')`.
- **Leer un formulario:** `document.forms["nombreForm"]["nombreCampo"].value` o `document.getElementById('id').value`.
- **Radio buttons:** `getElementsByName('grupo')` + bucle comprobando `.checked`.
- **Contar elementos:** `coleccion.length`.
- **Cambiar clase/estilo:** `setAttribute('class','nombre')`; para quitarla `removeAttribute('class')`.
- **Antes de borrar o reemplazar, comprueba que existe** (`length > 0` o `!== null`).
- **Si hay botones con `onclick`**, la función debe estar definida a nivel global (fuera de otras funciones).
- **Pregunta tipo "dibuja el árbol de nodos":** cada etiqueta = nodo Elemento; el texto de dentro = nodo Texto hijo; recuerda la raíz `Documento`.
- **Pregunta tipo "diferencias NodeList/HTMLCollection":** usa la tabla del apartado 3.
- Revisa siempre: ¿id escrito exactamente igual?, ¿`[i]` si es colección?, ¿he insertado el nodo?, ¿mayúsculas/minúsculas?

📄 Ejercicio completo resuelto: `13_ejercicio_tipo_examen.js`

---

## 10. Errores y erratas detectados en el material del profesor

| # | Dónde | Problema | Corrección |
|---|---|---|---|
| 1 | Apartado 2 | "Del nodo raíz solamente pueden derivar HEAD y BODY" | El nodo `Documento` tiene un hijo, `<html>`; este tiene `<head>` y `<body>`. |
| 2 | Tabla de Node | "Bolean" | **Boolean**. |
| 3 | Tabla de Node, `insertBefore` | "anteriorNododentro" | Falta un espacio: "anteriorNodo dentro". |
| 4 | 5.3 | `getElementsByTagName` devuelve "un nodeList en lugar de una HTMLCollection" | Devuelve una **HTMLCollection** (lo confirma el propio Ejemplo 01). |
| 5 | 5.3.3 | "El valor que devuelve la función es un array" | Es una HTMLCollection, **no** un array real. |
| 6 | 5.3.4 | "obtine" | obtiene. |
| 7 | 5.2 | `document.forms[].reset()` | Falta el índice/nombre: `document.forms[0].reset()`. |
| 8 | 5.2 | `reset()` "inicializa los campos" | Restaura los **valores iniciales** del HTML; no los vacía. |
| 9 | 5.2 | Comillas `“ ”` en la sintaxis con corchetes | En código van comillas normales `" "`. |
| 10 | Ejemplo 03 | `for (i=0; ...)` / `for (j=0; ...)` sin `let` | Declarar `let i`, `let j`. |
| 11 | Ejemplo 08 | La variable `padre` no está declarada | Declararla (`const padre = ...`). |
| 12 | Ejemplo 08 | `eliminar/cambiar/intercalar` actúan sobre todos los `<p>` del documento | Es así por el diseño del ejemplo; da error si no quedan `<p>`. |
| 13 | Ejemplos 09 y 10 | Solo aparece el nombre del archivo, sin código | Escritas por mí en `10_...js` y `11_...js`. |
| 14 | `insertBefore` | "hermano inmediatamente mayor de nodo2" | Quiere decir: **justo antes** de `nodo2`. |
| 15 | Ejemplo 01 | `firstChild.innerHTML` supone que no hay espacios entre etiquetas | Con HTML formateado `firstChild` es un nodo de texto (`innerHTML` → `undefined`). |
| 16 | Ejemplos | Usan `alert` | Aquí `console.log` (equivalente para comprobar). |

---

## 11. Chuleta rápida

```js
// ESPERAR A QUE CARGUE EL DOM
window.onload = function () { /* aquí ya existe todo el HTML */ };

// ACCEDER
document.body                          // <body>
document.head                          // <head>
document.forms[0]                      // 1.er formulario     (colección)
document.forms["f1"]["campo"].value    // valor de un campo por nombres
document.images[0].src                 // ruta de la 1.ª imagen
document.links.length                  // nº de enlaces
document.getElementById('id')          // UN elemento (o null)
document.getElementsByName('n')[0]     // colección por name  (NodeList)
document.getElementsByTagName('p')[0]  // colección por etiqueta (HTMLCollection)
document.getElementsByClassName('c')[0]// colección por clase    (HTMLCollection)

// RECORRER EL ÁRBOL (desde un nodo)
nodo.parentNode        nodo.childNodes       nodo.hasChildNodes()
nodo.firstChild        nodo.lastChild
nodo.previousSibling   nodo.nextSibling
nodo.nodeType (1 elem · 3 texto · 9 doc)     nodo.nodeName      nodo.nodeValue

// ATRIBUTOS
el.getAttribute('a')   el.setAttribute('a','v')   el.removeAttribute('a')   el.hasAttribute('a')

// MODIFICAR CON HTML
el.innerHTML                 // leer
el.innerHTML = '<b>x</b>';   // sustituir
el.innerHTML += '<i>y</i>';  // añadir al final

// MODIFICAR CON NODOS
const n = document.createElement('p');        // 1) crear (no se ve)
const t = document.createTextNode('texto');   //    nodo de texto
n.appendChild(t);                             // 2) rellenar
padre.appendChild(n);                         // 3) ubicar al final
padre.insertBefore(n, referencia);            //    ...o justo antes de "referencia"
padre.replaceChild(n, viejo);                 //    ...o en lugar de "viejo"
padre.removeChild(hijo);                      // eliminar (devuelve el nodo eliminado)
hijo.parentNode.removeChild(hijo);            // eliminar sin saber el padre
```

| Quiero... | Uso... |
|---|---|
| Un elemento concreto | `getElementById('id')` |
| Todos los `<p>` / `<div>`... | `getElementsByTagName('p')` |
| Todos los de una clase | `getElementsByClassName('clase')` |
| Radio buttons / campos por nombre | `getElementsByName('nombre')` |
| Un campo de un formulario | `document.forms["f"]["campo"].value` |
| Cambiar texto/HTML de un elemento | `elemento.innerHTML = '...'` |
| Crear un elemento nuevo | `createElement` + `appendChild` |
| Poner un elemento al principio / en medio | `insertBefore(nuevo, referencia)` |
| Sustituir un elemento | `replaceChild(nuevo, viejo)` |
| Eliminar un elemento | `padre.removeChild(hijo)` |
| Poner / quitar una clase | `setAttribute('class','x')` / `removeAttribute('class')` |
| Saber si tiene un atributo | `hasAttribute('x')` |
| Saber cuántos hijos tiene | `nodo.childNodes.length` (incluye textos) |
