# RA6 — DOCUMENT OBJECT MODEL (DOM)

**Módulo:** Desarrollo Web en Entorno Cliente · DAW2  
**Fuente principal:** PDF del profesor «RA6 DOM», curso 2025-2026.

## Índice
1. Introducción al DOM
2. Árbol de nodos
3. Tipos de datos DOM
4. Objeto `Node`
5. Acceso a elementos
6. Gestión de atributos
7. Modificación del DOM
8. Chuleta de examen
9. Aclaraciones del material

## 1. Introducción al DOM

DOM (*Document Object Model*, Modelo de Objetos del Documento) es la representación que crea el navegador del documento HTML. JavaScript puede acceder a sus objetos para leer y cambiar el contenido, la estructura y el estilo de la página.

Ejemplo:

```html
<p id="mensaje">Hola</p>
```

```js
document.getElementById('mensaje').innerHTML = 'Bienvenido';
```

El texto visible cambia de «Hola» a «Bienvenido». `document` representa el documento HTML.

## 2. Árbol de nodos

El navegador transforma el HTML en un árbol jerárquico. Cada parte es un nodo.

HTML:

```html
<html>
    <head><title>Página sencilla</title></head>
    <body>
        <h3>Conociendo el DOM</h3>
        <p>Esta página es <b>muy sencilla</b></p>
    </body>
</html>
```

Árbol simplificado:

```text
Documento
└── html
    ├── head
    │   └── title
    │       └── Texto: Página sencilla
    └── body
        ├── h3
        │   └── Texto: Conociendo el DOM
        └── p
            ├── Texto: Esta página es
            └── b
                └── Texto: muy sencilla
```

- **Raíz:** nodo superior, representa el documento.
- **Padre:** nodo que contiene a otro.
- **Hijo:** nodo que depende directamente de otro.
- **Hermanos:** nodos con el mismo padre.
- **Hoja:** nodo sin hijos.

Una etiqueta y su texto son nodos distintos. Por ejemplo, `<title>Página</title>` genera un nodo Elemento (`title`) y un nodo Texto (`Página`). Si una etiqueta contiene otra, se crean nodos Elemento y Texto siguiendo la misma jerarquía.

**Ojo:** los espacios y saltos de línea del HTML también pueden generar nodos de texto. Por eso `firstChild` no siempre será la primera etiqueta que vemos.

## 3. Tipos de datos DOM

| Tipo | Significado |
|---|---|
| `Node` | Cualquier nodo del árbol. |
| `Element` | Nodo que representa una etiqueta HTML. |
| `Attribute` | Nodo/objeto que representa un atributo. |
| `NodeList` | Colección ordenada de nodos. |
| `HTMLCollection` | Colección ordenada de elementos HTML. |

Las colecciones se recorren por índice y tienen `length`:

```js
coleccion.length
coleccion[0]
coleccion[1]
```

No son arrays normales: no tienen todos los métodos de Array, como `push()` o `pop()`.

## 4. El objeto `Node`

Cuando obtenemos un nodo podemos consultar sus relaciones y modificar sus hijos.

### 4.1 Propiedades

| Propiedad | Devuelve | Uso |
|---|---|---|
| `childNodes` | `NodeList` | Todos los nodos hijo. |
| `firstChild` | `Node` | Primer nodo hijo. |
| `lastChild` | `Node` | Último nodo hijo. |
| `previousSibling` | `Node` o `null` | Hermano anterior. |
| `nextSibling` | `Node` o `null` | Hermano siguiente. |

Ejemplo:

```js
const caja = document.getElementById('caja');
console.log(caja.childNodes);
console.log(caja.firstChild);
console.log(caja.lastChild);
```

### 4.2 Métodos

| Método | Uso |
|---|---|
| `hasChildNodes()` | Devuelve `true` si tiene hijos. |
| `appendChild(nodo)` | Añade un nodo al final de los hijos. |
| `removeChild(nodo)` | Elimina un hijo y lo devuelve. |
| `replaceChild(nuevo, anterior)` | Sustituye un hijo por otro. |
| `insertBefore(nuevo, referencia)` | Inserta un nodo antes del nodo de referencia. |

```js
const caja = document.getElementById('caja');
if (caja.hasChildNodes()) {
    alert('La caja tiene nodos hijo');
}
```

## 5. Acceder y localizar elementos

El PDF presenta dos posibilidades: recorrer desde los nodos padre o acceder directamente. Para los ejercicios suele ser más cómodo el acceso directo. Hay que ejecutar el código cuando el árbol DOM ya esté creado; en estos ejemplos el `<script>` va al final del `body`.

### 5.1 Propiedades directas

```js
const cabecera = document.head;
const cuerpo = document.body;
```

`document.head` obtiene `<head>` y `document.body` obtiene `<body>`.

### 5.2 Colección `document.forms`

Contiene los formularios del documento.

```js
document.forms.length                 // Cantidad de formularios
document.forms[0]                     // Primer formulario
document.forms[0].name                // Nombre del formulario
document.forms[0].elements            // Campos del formulario
document.forms[0].elements.length     // Cantidad de campos
document.forms[0].elements[0].name    // Nombre del primer campo
document.forms[0].elements[0].value   // Valor del primer campo
```

Ejemplo:

```html
<form name="formulario">
    <input type="text" name="usuario" value="Ana">
</form>
```

```js
alert(document.forms[0].elements[0].value); // Ana
```

También se puede acceder por los nombres:

```js
document.forms['formulario']['usuario'].value
```

Para restablecer los campos a sus valores iniciales:

```js
document.forms['formulario'].reset();
```

### 5.3 Colección `document.images`

Contiene las imágenes:

```js
document.images.length
document.images[0]
document.images[0].src
```

### 5.4 Colección `document.links`

Contiene los enlaces:

```js
document.links.length
document.links[0]
document.links[0].href
```

El PDF también menciona `document.scripts`, `document.styleSheets` y `document.frames`.

### 5.5 Métodos de acceso directo

**`getElementById(id)`**: devuelve el elemento cuyo `id` coincide. El `id` debe ser único.

```js
const titulo = document.getElementById('titulo');
titulo.innerHTML = 'Nuevo título';
```

Se escribe el id sin `#`.

**`getElementsByName(nombre)`**: devuelve una colección de elementos que comparten `name`. Es útil para grupos de radio buttons.

```js
const radios = document.getElementsByName('color');
for (let i = 0; i < radios.length; i++) {
    console.log(radios[i].value);
}
```

**`getElementsByTagName(etiqueta)`**: devuelve los elementos de una etiqueta concreta.

```js
const parrafos = document.getElementsByTagName('p');
for (let i = 0; i < parrafos.length; i++) {
    console.log(parrafos[i].innerHTML);
}
```

Se puede buscar en todo el documento (`document`) o dentro de un elemento:

```js
const caja = document.getElementById('caja');
const parrafosCaja = caja.getElementsByTagName('p');
```

**`getElementsByClassName(clase)`**: devuelve los elementos que tienen una clase. Se escribe el nombre sin punto.

```js
const avisos = document.getElementsByClassName('aviso');
for (let i = 0; i < avisos.length; i++) {
    avisos[i].style.color = 'red';
}
```

Comparación:

| Método | Busca por | Resultado |
|---|---|---|
| `getElementById('x')` | id | Un elemento o `null`. |
| `getElementsByName('x')` | name | Colección. |
| `getElementsByTagName('p')` | Etiqueta | Colección. |
| `getElementsByClassName('x')` | class | Colección. |

Los métodos en plural se suelen recorrer con `for` y `.length`.

## 6. Gestionar atributos

Los atributos son valores de las etiquetas HTML, como `id`, `src`, `href`, `title` o `class`.

| Método | Función |
|---|---|
| `getAttribute(nombre)` | Lee el valor del atributo. |
| `setAttribute(nombre, valor)` | Crea o modifica el atributo. |
| `removeAttribute(nombre)` | Elimina el atributo. |
| `hasAttribute(nombre)` | Comprueba si existe; devuelve `true` o `false`. |

```js
const foto = document.getElementById('foto');

let ruta = foto.getAttribute('src');           // Leer
foto.setAttribute('alt', 'Paisaje');           // Crear/modificar
foto.removeAttribute('title');                 // Eliminar

if (foto.hasAttribute('alt')) {                // Comprobar
    alert('Tiene texto alternativo');
}
```

## 7. Modificar el DOM

El PDF explica dos técnicas.

### 7.1 Utilizar HTML: `innerHTML`

`innerHTML` permite leer o establecer el HTML que hay dentro de un elemento. El navegador interpreta la cadena y crea los nodos.

```html
<div id="resultado">Texto inicial</div>
```

```js
const resultado = document.getElementById('resultado');

resultado.innerHTML = '<p>Contenido nuevo</p>'; // Sustituye lo anterior
resultado.innerHTML += '<p>Otro párrafo</p>';   // Añade al contenido
let contenido = resultado.innerHTML;           // Leer
```

`=` reemplaza el contenido anterior; `+=` conserva lo anterior y añade.

### 7.2 Crear y manipular nodos

**`document.createElement(etiqueta)`** crea un nodo Elemento, pero no lo inserta todavía.

```js
const parrafo = document.createElement('p');
```

**`document.createTextNode(texto)`** crea un nodo Texto, pero tampoco lo inserta.

```js
const texto = document.createTextNode('Hola desde DOM');
```

**`appendChild(nodo)`** añade un nodo al final del elemento padre.

```js
parrafo.appendChild(texto);
document.getElementById('resultado').appendChild(parrafo);
```

**`insertBefore(nuevo, referencia)`** inserta el nodo nuevo antes del nodo de referencia. Los dos deben pertenecer al mismo padre.

```js
const lista = document.getElementById('lista');
const nuevo = document.createElement('li');
nuevo.appendChild(document.createTextNode('Primero'));
lista.insertBefore(nuevo, lista.firstElementChild);
```

**`removeChild(nodo)`** elimina un hijo y devuelve el nodo eliminado.

```js
const lista = document.getElementById('lista');
lista.removeChild(lista.firstElementChild);
```

**`replaceChild(nuevo, viejo)`** sustituye el nodo viejo por el nuevo.

```js
const lista = document.getElementById('lista');
const nuevo = document.createElement('li');
nuevo.appendChild(document.createTextNode('Sustituto'));
lista.replaceChild(nuevo, lista.firstElementChild);
```

### Ejemplo completo de creación

```js
const caja = document.getElementById('resultado');

const parrafo = document.createElement('p');          // Crear etiqueta
const texto = document.createTextNode('Hola DOM');    // Crear texto
parrafo.appendChild(texto);                           // Texto dentro del p
caja.appendChild(parrafo);                             // p dentro de la página
```

**Recuerda:** crear un nodo no significa que ya esté visible. Hay que insertarlo en el árbol DOM.

## 8. Chuleta de examen

| Necesito… | Sintaxis |
|---|---|
| Obtener head/body | `document.head` / `document.body` |
| Buscar por id | `document.getElementById('id')` |
| Buscar por name | `document.getElementsByName('nombre')` |
| Buscar por etiqueta | `document.getElementsByTagName('p')` |
| Buscar por clase | `document.getElementsByClassName('clase')` |
| Contar colección | `coleccion.length` |
| Leer atributo | `elemento.getAttribute('src')` |
| Cambiar atributo | `elemento.setAttribute('src','foto.jpg')` |
| Eliminar atributo | `elemento.removeAttribute('title')` |
| Comprobar atributo | `elemento.hasAttribute('alt')` |
| Leer/escribir HTML interior | `elemento.innerHTML` |
| Crear etiqueta | `document.createElement('p')` |
| Crear texto | `document.createTextNode('Hola')` |
| Añadir al final | `padre.appendChild(nodo)` |
| Insertar antes | `padre.insertBefore(nuevo, referencia)` |
| Eliminar hijo | `padre.removeChild(nodo)` |
| Sustituir hijo | `padre.replaceChild(nuevo, viejo)` |
| Consultar hijos | `nodo.childNodes` |
| Primer/último hijo | `nodo.firstChild` / `nodo.lastChild` |
| Hermano anterior/siguiente | `nodo.previousSibling` / `nodo.nextSibling` |
| Comprobar hijos | `nodo.hasChildNodes()` |

**Diferencias típicas de examen:**
- `getElementById()` devuelve un elemento; los métodos `getElements...()` devuelven colecciones.
- `innerHTML` interpreta una cadena HTML; `createElement()` y `createTextNode()` crean nodos.
- `appendChild()` añade al final; `insertBefore()` inserta antes de una referencia.
- `removeChild()` elimina; `replaceChild()` sustituye.

## 9. Aclaraciones del material del profesor

1. En la página 10, el PDF describe el resultado de `getElementsByTagName()` como `NodeList`. En los navegadores actuales, `getElementsByTagName()` y `getElementsByClassName()` devuelven `HTMLCollection` viva; `getElementsByName()` devuelve `NodeList`. Para los ejercicios, lo esencial es que se recorren por índice y tienen `length`.
2. `firstChild` puede ser un nodo de texto por los espacios y saltos de línea. No siempre devuelve una etiqueta.
3. En la página 7, la sintaxis aparece dañada por el formato. Escríbela así: `document.forms['nombreFormulario']['nombreCampo'].value`.
4. `insertBefore(nuevo, referencia)` recibe primero el nodo que se inserta y después el nodo delante del cual se coloca.
5. `createElement()` y `createTextNode()` crean nodos, pero no los muestran hasta insertarlos.
6. El PDF indica que se debe esperar a que el DOM esté construido. Los ejemplos colocan el `<script>` al final del `body`.

**Contenido del profesor:** introducción, árbol de nodos, tipos DOM, objeto Node, acceso directo y mediante colecciones, atributos, `innerHTML` y creación/manipulación de nodos. Las aclaraciones técnicas están identificadas como ampliación.
