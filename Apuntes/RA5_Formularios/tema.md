# RA5 – Formularios (Eventos y Formularios I)

**Módulo:** Desarrollo Web en Entorno Cliente (DAW2)
**Fuente principal:** apuntes del profesor (PDF *RA5 Formularios*).

> **Leyenda**
> - 📘 **Del profesor**: contenido que aparece en el PDF.
> - ➕ **Ampliación**: lo he añadido yo para entender mejor o evitar errores. Es poco y sencillo.
> - ⚠️ **Aclaración/errata**: algo del PDF que está incompleto, confuso o mal escrito, explicado.
> - Los ejemplos están en los archivos `01_...js` a `10_...js` de esta carpeta (solo `.js`, como pediste).

---

## Índice

0. [Cómo probar los ejemplos](#0-cómo-probar-los-ejemplos)
1. [Utilización de formularios](#1-utilización-de-formularios)
2. [Repaso: formularios, controles y campos en HTML](#2-repaso-formularios-controles-y-campos-en-html) → `01_controles_y_acceso.js`
3. [Acceso desde JavaScript a controles y campos](#3-acceso-desde-javascript-a-controles-y-campos) → `01`
4. [Campos text](#4-campos-text) → `02_campos_text_suma.js`
5. [Campos type="number" y otros tipos](#5-campos-typenumber-y-otros-tipos) → `03_input_number_y_otros_tipos.js`
6. [Listas de valores (select)](#6-listas-de-valores-select) → `04_listas_select.js`
7. [Checkbox](#7-checkbox) → `05_checkbox.js`
8. [Botones de radio](#8-botones-de-radio) → `06_radio.js`
9. [querySelector y querySelectorAll](#9-queryselector-y-queryselectorall) → `07_querySelector.js`
10. [Para acabar: value, disabled, readOnly y validación](#10-para-acabar-value-disabled-readonly-y-validación) → `08_value_disabled_readonly_validacion.js`
11. [Diferencias entre elementos que se confunden](#11-diferencias-entre-elementos-que-se-confunden)
12. [Errores habituales](#12-errores-habituales) → `09_errores_habituales_formularios.js`
13. [Trucos y recomendaciones para el examen](#13-trucos-y-recomendaciones-para-el-examen) → `10_ejercicio_tipo_examen.js`
14. [Errores y erratas detectados en el material del profesor](#14-errores-y-erratas-detectados-en-el-material-del-profesor)
15. [Chuleta rápida](#15-chuleta-rápida)

---

## 0. Cómo probar los ejemplos

Como los ejemplos son solo `.js`, **cada archivo lleva en un comentario el HTML que necesita** (entre `===== HTML NECESARIO =====` y `===== FIN HTML =====`).

1. Crea un `index.html` con esta plantilla:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Prueba formularios</title>
</head>
<body>

  <!-- 1) Pega aquí el HTML que indica el comentario del ejemplo -->

  <!-- 2) El script, al FINAL del body -->
  <script src="02_campos_text_suma.js"></script>
</body>
</html>
```

2. Ábrelo en el navegador y pulsa los botones. Para los `console.log`, abre la consola (**F12 → Consola**).

> 📘 Los mensajes al usuario (validaciones) se muestran con `alert(...)`, como en el PDF. Los resultados para comprobar datos usan `console.log(...)`.

---

## 1. Utilización de formularios

📘 *Un formulario web sirve para **enviar, tratar y recuperar datos** que son intercambiados entre un **cliente** (navegador) y un **servidor web**.*

**Explicado desde cero:** el formulario es la forma en que el usuario "mete datos" en una página (nombre, edad, elecciones...). Esos datos pueden:
- **enviarse al servidor** (botón *submit*), o
- **tratarse en el propio navegador con JavaScript** (validar, calcular, mostrar resultados...). Esto último es lo que trabajamos en este tema.

---

## 2. Repaso: formularios, controles y campos en HTML

📘 Un formulario se define con etiquetas. Dentro van los **elementos** (también llamados **controles** o **campos**):

```html
<form>
  Elementos (controles, campos)
</form>
```

➕ Atributos importantes de `<form>`: `name` (para acceder desde JS), `action` (dirección a la que se envían los datos) y `method` (`get` o `post`, cómo se envían).

### Los controles (📘)

| Control | HTML | Para qué sirve |
|---|---|---|
| **Campo de texto** | `<input type="text" name="nombre" id="identificador" value="valor por defecto" size="tamaño campo" maxlength="tamaño máximo texto">` | Una línea de texto |
| **Contraseña** | `<input type="password" name="nombre" id="identificador" value="valor por defecto" size="..." maxlength="...">` | Texto que se muestra como puntos |
| **Texto largo** | `<textarea name="nombre" id="identificador" rows="filas" cols="columnas">Este texto va dentro....</textarea>` | Varias líneas de texto |
| **Campo oculto** | `<input type="hidden" name="nombre" value="valor">` | No lo ve el usuario; sirve para **enviar al servidor información oculta** |
| **Lista de opciones** | `<select name="nombre" id="identificador"><option value="valor 1" selected>Opción 1</option>...</select>` | Elegir una opción de una lista desplegable |
| **Botones de radio** | `<input type="radio" name="nombre" value="valor 1" checked>Opción 1` | **Solo se puede elegir un valor** |
| **Cajas de validación (checkbox)** | `<input type="checkbox" name="nombre1" id="identificador1" value="valor 1" checked>Valor seleccionable1` | **Se pueden elegir múltiples valores** |
| **Botón de envío** | `<input type="submit" value="Texto del botón">` | **Envía** los datos a la dirección del atributo `action` del `<form>` |
| **Botón de borrado** | `<input type="reset" value="Texto del botón">` | **Restaura** el formulario |
| **Botón normal** | `<input type="button" value="Texto escrito en el botón" onclick="código">` | Ejecuta el código del `onclick` |

**Atributos que aparecen en los controles:**

| Atributo | Significado |
|---|---|
| `name` | Nombre del campo (para acceder desde JS y para enviar al servidor) |
| `id` | Identificador **único** en la página (para `getElementById`) |
| `value` | Valor por defecto (en radio/checkbox/option: el valor que se envía) |
| `size` | Ancho del campo en caracteres |
| `maxlength` | Máximo de caracteres que se pueden escribir |
| `rows` / `cols` | Filas y columnas del `textarea` |
| `selected` | Opción de `<option>` seleccionada por defecto |
| `checked` | Radio o checkbox marcado por defecto |
| `readonly` | Campo de solo lectura |

⚠️ En el PDF, el checkbox de ejemplo aparece con **`cheked`** (mal escrito): el atributo correcto es **`checked`**.

➕ **Detalles útiles:**
- En un `<select>`, si ninguna opción tiene `selected`, queda seleccionada **la primera**.
- Si un `checkbox` no tiene `value`, su `value` es `"on"`.
- Los radio de un mismo grupo **deben llevar el mismo `name`**; si no, se pueden marcar varios.

📄 Ejemplo: `01_controles_y_acceso.js` (todos los controles leídos desde JavaScript).

---

## 3. Acceso desde JavaScript a controles y campos

📘 Hay **dos formas** de referirse a un elemento de un formulario:

```js
// 1) A través del NAME del campo
document.nombre_formulario.nombre_del_campo.propiedad

// 2) A través del ID del elemento
document.getElementById("identificador").propiedad
```

**Propiedades más usadas (📘):**

| Propiedad | Qué da |
|---|---|
| `value` | Valor almacenado en el campo (**siempre es texto**) |
| `value.length` | **Longitud** del valor del campo (nº de caracteres) |

```js
document.registro.nombre.value                    // por name (formulario "registro", campo "nombre")
document.getElementById("idnombre").value         // por id
document.registro.nombre.value.length             // 3   (si vale "Ana")
```

➕ **Cuándo usar cada forma:**
- Por **name**: hace falta que el formulario tenga `name` y el campo también. Si el nombre contiene guiones (`mi-form`) no se puede con puntos: `document.forms["mi-form"]`.
- Por **id**: funciona siempre que el elemento tenga `id`. Es lo más sencillo y la que más se usa.

➕ Otras propiedades que aparecerán en los apartados siguientes: `checked` (checkbox/radio), `selectedIndex` y `options` (select), `disabled` y `readOnly` (cualquier campo).

📄 Ejemplo: `01_controles_y_acceso.js`

---

## 4. Campos text

📘 Ejemplo: **formulario que recibe dos números y devuelve la suma**.

```html
<form name="form_suma">
  <b>Introduce dos números</b>
  <br>
  <p>Número 1 <input type="text" name="n1" id="id1" size="4">
     Número 2 <input type="text" name="n2" id="id2" size="4"></p>
  <p>Resultado <input type="text" name="res" id="idres" size="4" readonly="readonly"></p>
  <input type="button" value="SUMAR con name" onclick="calcular1()">
  <input type="button" value="SUMAR con id" onclick="calcular2()">
  <input type="button" value="SUMAR validando (con id)" onclick="calcular3()">
  <input type="reset" value="BORRAR">
</form>
```

### 4.1 SUMAR con name

```js
function calcular1() {
  let suma = Number(document.form_suma.n1.value) + Number(document.form_suma.n2.value);
  document.form_suma.res.value = suma;
}
```

### 4.2 SUMAR con id

```js
function calcular2() {
  let suma = Number(document.getElementById("id1").value)
           + Number(document.getElementById("id2").value);
  document.getElementById("idres").value = suma;
}
```

**¿Por qué `Number(...)`?** Porque `value` es **texto**. Sin convertir, `"3" + "4"` da `"34"` (se unen los textos), no `7`.

### 4.3 SUMAR validando primero

```js
function calcular3() {
  if (document.getElementById("id1").value.length == 0) {   // ¿han escrito algo?
    alert("campo vacio");
    document.getElementById("id1").focus();                 // pone el cursor en el campo
    return;                                                 // sale de la función
  }
  if (isNaN(document.getElementById("id1").value)) {        // ¿no es numérico?
    alert("campo no numérico");
    document.getElementById("id1").focus();
    return;
  }
  let campo = document.getElementById("id2");
  if (campo.value.length == 0) { alert("campo vacio"); campo.focus(); return; }
  if (isNaN(campo.value))      { alert("campo no numérico"); campo.focus(); return; }

  let suma = Number(document.getElementById("id1").value) + Number(campo.value);
  document.getElementById("idres").value = suma;
}
```

**Las tres herramientas de la validación (📘):**

| Herramienta | Para qué sirve |
|---|---|
| `value.length == 0` | Saber si **han tecleado algo** (si es 0, está vacío) |
| `focus()` | **Pone el foco** (el cursor) en el campo para que el usuario lo corrija |
| `isNaN(valor)` | Saber si lo tecleado **NO es numérico** (*Is Not a Number*): `true` si no es número |
| `return` | Detiene la función para que **no siga calculando** con datos erróneos |

**Orden de la validación:** 1.º vacío → 2.º numérico → 3.º calcular.

**Resultados:**

| n1 | n2 | Resultado |
|---|---|---|
| 3 | 4 | `7` |
| 2.5 | 1 | `3.5` (decimal con **punto**) |
| *(vacío)* | 4 | `calcular3`: alert "campo vacio" |
| abc | 4 | `calcular3`: alert "campo no numérico" |

⚠️ `isNaN("")` devuelve **`false`** (el texto vacío se convierte en 0), por eso **hay que comprobar antes `value.length == 0`**; si no, un campo vacío pasaría como un número. Por la misma razón `calcular1` con un campo vacío no avisa: `Number("")` vale `0`.

⚠️ En el PDF, `campo=document.getElementById("id2");` **no está declarada** (se crea una variable global sin querer): usa `let` o `const`.

📄 Ejemplo completo: `02_campos_text_suma.js`

---

## 5. Campos type="number" y otros tipos

📘 `type="number"` **no permite escribir texto** (solo cifras), así que es buena idea usarlo. **Pero:**

> 📘 *Aunque el campo sea `type="number"`, la propiedad `value` **devuelve una cadena de texto**, con lo que debemos hacer `Number(campo.value)`.*

```html
<p>Número 1 <input type="number" id="id1"></p>
<p>Número 2 <input type="number" id="id2"></p>
<p>Resultado <input type="number" id="idres" readonly="readonly"></p>
<input type="button" value="SUMAR validando " onclick="calcular()">
<input type="reset" value="BORRAR">
```

```js
function calcular() {
  const campo1 = document.getElementById("id1");
  const campo2 = document.getElementById("id2");

  if (campo1.value.length == 0) { alert("campo vacio"); campo1.focus(); return; }
  if (campo2.value.length == 0) { alert("campo vacio"); campo2.focus(); return; }

  alert("Suma sin hacer Number " + (campo1.value + campo2.value));   // 3 y 4 -> 34
  let suma = Number(campo1.value) + Number(campo2.value);           // 7
  alert("Hay que seguir haciendo Number ");
  document.getElementById("idres").value = suma;
}
```

➕ Con `type="number"` ya no hace falta `isNaN` (no se pueden escribir letras), pero **sí** sigue haciendo falta `value.length == 0` (un número no válido o vacío devuelve `""`).

### Otros tipos de `input` (📘)

| Tipo | Significado | ➕ `value` devuelve |
|---|---|---|
| `<input type="date">` | **Fecha** | `"2026-12-03"` (año-mes-día) |
| `<input type="time">` | **Hora** | `"18:30"` |
| `<input type="color">` | **Selector de color** | `"#ff0000"` |
| `<input type="range">` | **Barra deslizante** | `"50"` (texto: usa `Number()`) |
| `<input type="file">` | **Subir archivos** | los archivos están en `.files` (`.files.length`, `.files[0].name`) |

Todos se leen y modifican con `.value`, y **siempre devuelven texto**.

📄 Ejemplo completo: `03_input_number_y_otros_tipos.js`

---

## 6. Listas de valores (select)

📘 Ejemplo: el campo `iva` puede tomar los valores 4, 10 o 21 según la opción elegida.

```html
<select name="campoiva" id="iva" onchange="calcular()">
  <option value="4" selected>4%</option>
  <option value="10">10%</option>
  <option value="21">21%</option>
</select>
```

```js
function calcular() {
  let iva = Number(document.getElementById("iva").value);
  // o podemos utilizar el name:
  // let iva = Number(document.form_suma.campoiva.value);
}
```

`onchange="calcular()"` ejecuta la función **cada vez que el usuario cambia de opción**.

### Qué leer del select (📘 "En resumen")

Si `dato` es el elemento select (`const dato = document.getElementById("sel");`):

| Expresión | Qué da |
|---|---|
| `dato.value` | **Valor** (atributo `value`) de la opción seleccionada |
| `dato.options[dato.selectedIndex].text` | **Texto que ve el usuario** de la opción seleccionada |
| `dato.selectedIndex` | **Posición** de la opción seleccionada (empieza en 0) |

```js
const dato = document.getElementById("sel");
alert("Has elegido " + dato.options[dato.selectedIndex].text);
```

**Ejemplo con el select de IVA** (si está elegido 10%):

```
dato.value                                  → "10"
dato.selectedIndex                          → 1
dato.options[dato.selectedIndex].text       → "10%"
```

**Forma larga, sin variable (📘):**

```js
document.getElementById("iva").options[document.getElementById("iva").selectedIndex].text
```

➕ Más cosas: `dato.options.length` (nº de opciones), `dato.options[i].value` / `.text` (recorrer opciones), y se puede **cambiar** la selección: `dato.selectedIndex = 1;` o `dato.value = "21";`.

⚠️ El PDF solo enseña una parte del código del ejemplo "ej 04 02 con select" (el select y el inicio de `calcular`). En el archivo `04_listas_select.js` he completado el cálculo (importe + IVA) para que se pueda probar.

📄 Ejemplo completo: `04_listas_select.js`

---

## 7. Checkbox

📘 Para saber si un checkbox está **marcado**, se usa la propiedad **`checked`**, que vale `true` o `false`:

```js
document.nombre_formulario.nombre_del_check.checked
// o
document.getElementById("identificador").checked
```

### 7.1 Cada checkbox con su id

```html
JavaScript<input type="checkbox" id="leng1"> <br><br>
JSP<input type="checkbox" id="leng2"> <br><br>
PHP<input type="checkbox" id="leng3"> <br><br>
Java<input type="checkbox" id="leng4"> <br><br>
<input type="button" value="CONTABILIZAR" onclick="contar()">
```

```js
function contar() {
  let cuantos = 0;
  if (document.getElementById("leng1").checked) cuantos++;
  if (document.getElementById("leng2").checked) cuantos++;
  if (document.getElementById("leng3").checked) cuantos++;
  if (document.getElementById("leng4").checked) cuantos++;
  alert("Sabes " + cuantos + " lenguajes");
}
```

**Resultado:** marcando JavaScript y PHP → `Sabes 2 lenguajes`.

### 7.2 Varios checkbox con el mismo name

📘 Puede tener sentido que **varios checkbox tengan el mismo `name`** cuando todos "hacen lo mismo". Se usa **`getElementsByName`**, que devuelve una **lista de todos los elementos con el mismo name**, y se recorre con un `for` comprobando cada uno.

```html
Uno 100€<input type="checkbox" name="producto" value="100"> <br><br>
Dos 50€<input type="checkbox" name="producto" value="50"> <br><br>
Tres 40€<input type="checkbox" name="producto" value="40"> <br><br>
Cuatro 100€<input type="checkbox" name="producto" value="100"> <br><br>
<input type="button" value="CALCULAR PRECIO" id="bott" onclick="calcular()">
```

```js
function calcular() {
  let cuanto = 0;
  const productos = document.getElementsByName("producto");
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].checked)
      cuanto += Number(productos[i].value);    // value es texto -> Number
  }
  alert("Te va a costar " + cuanto + "€");
}
```

**Resultado:** marcando *Uno* (100) y *Tres* (40) → `Te va a costar 140€`. Sin marcar ninguno → `0€`.

➕ **Qué patrón usar:** pocos checkbox distintos con significados distintos → cada uno con su `id`. Muchos que se tratan igual → mismo `name` + bucle. `checked` también se puede **modificar** (`productos[i].checked = true;`).

📄 Ejemplo completo: `05_checkbox.js`

---

## 8. Botones de radio

📘 Con los radio queremos que se seleccione **uno y solo uno** del grupo. Para ello:

1. **Mismo `name`** para todos los botones del mismo grupo.
2. **`getElementsByName`** devuelve la lista de todos los radio del grupo.
3. Se **recorre** la lista preguntando si está seleccionado (`checked`) y, si lo está, se obtiene su `value`.

**Ejemplo del profesor:**

```html
<input type="radio" name="nivel" value="1"> Primaria
<input type="radio" name="nivel" value="2"> Secundaria
<input type="radio" name="nivel" value="3"> Ciclos Formativos
...
<input type="radio" name="sexo" value="1"> Hombre
<input type="radio" name="sexo" value="2"> Mujer
...
<input type="button" value="Mostrar Nivel" onclick="mostrarnivel()">
<input type="button" value="Inicializar" onclick="inicializar()">
<div id="div1"></div>
```

```js
function mostrarnivel() {
  var elementos = document.getElementsByName("nivel");   // lista con todos los radio "nivel"
  for (i = 0; i < elementos.length; i++)
    if (elementos[i].checked) {                          // checked == true: es el seleccionado
      document.getElementById("div1").innerHTML = "<br>Nivel <br>" + elementos[i].value;
      break;                                             // lo encontramos: salimos del bucle
    }
  if (i == elementos.length)                             // el bucle terminó sin break: ninguno marcado
    alert("No ha seleccionado nada");
}

function inicializar() {
  var elementos = document.getElementsByName("nivel");
  for (i = 0; i < elementos.length; i++)
    elementos[i].checked = false;                        // desmarca todos
  document.getElementById("div1").innerHTML = "";        // vacía el div
}
```

**Claves del ejemplo (📘):**

| Pieza | Para qué |
|---|---|
| `getElementsByName("nivel")` | Lista con **todos los radio** del grupo |
| `checked` a `true` | Indica **el seleccionado**; `value` da su valor |
| `if (i == elementos.length)` | **Saber que no se ha seleccionado ninguno** (el bucle llegó al final sin `break`) |
| `checked = false` | **Desmarcar** (inicializar) |

**Resultados:** con *Secundaria* marcada, el div muestra `Nivel` y `2` (el **value**, no el texto "Secundaria"); sin nada marcado → alert `No ha seleccionado nada`.

⚠️ En el PDF `i` no está declarada en el `for` (`for (i=0; ...)`): en el archivo uso `let i;` declarada **antes** del bucle (hace falta que exista fuera del `for` para usarla después en el `if`).

➕ **Alternativa corta** con `querySelector` (apartado 9): `document.querySelector('input[name="nivel"]:checked')` devuelve el radio marcado (o `null` si no hay ninguno).

📄 Ejemplo completo: `06_radio.js`

---

## 9. querySelector y querySelectorAll

📘 `querySelector` selecciona **un elemento del DOM usando un selector CSS** (sirve para leer y para modificar su contenido, atributos, estilo...).

```js
const elemento = document.querySelector(selector);
```

- `selector`: cualquier selector CSS válido (id, clase, etiqueta, combinaciones...).
- `elemento`: el objeto HTML que devuelve (**el primero** que coincida).

| Buscar por | Sintaxis |
|---|---|
| **id** | `document.querySelector('#id')` |
| **clase** | `document.querySelector('.clase')` |
| **etiqueta** | `document.querySelector('etiqueta')` |

**Solo devuelve el primero** que coincide. Para **todos** los que coincidan: **`querySelectorAll()`**, que devuelve una **lista de nodos**:

```js
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
```

### Resumen y equivalencias

| Con selector CSS | Equivalente de siempre |
|---|---|
| `querySelector('#nombre')` | `getElementById('nombre')` |
| `querySelectorAll('.campo')` | `getElementsByClassName('campo')` |
| `querySelectorAll('p')` | `getElementsByTagName('p')` |
| `querySelectorAll('[name="extra"]')` | `getElementsByName('extra')` |

➕ **Detalles:**
- Si no encuentra nada, `querySelector` devuelve **`null`**; `querySelectorAll` devuelve una **lista vacía** (`length` 0).
- Lo que devuelve `querySelectorAll` es una **NodeList**: se usa con `length` y `[i]`, y **admite `forEach`**.
- Selectores útiles en formularios: `'input[type="checkbox"]'`, `'input[name="nivel"]:checked'` (radio marcado), `'select#iva'`.
- Las comillas del selector son comillas normales: `'#id'`.

📄 Ejemplo completo: `07_querySelector.js`

---

## 10. Para acabar: value, disabled, readOnly y validación

📘 **1. Leer y modificar valores desde JavaScript**

```js
const nombre = document.getElementById("nombre");
nombre.value = "Ana";
console.log(nombre.value);
```

`value` es una propiedad que se puede **leer** y **modificar mediante una asignación**.

📘 **2. Además de `checked`: `disabled` y `readOnly`**

```js
document.getElementById("enviar").disabled = true;
document.getElementById("nombre").readOnly = true;
```

| Propiedad | Efecto | ¿Se envía al servidor? |
|---|---|---|
| `disabled = true` | El control **queda desactivado** (no se puede usar) | **No** |
| `readOnly = true` | Se ve y se lee, pero **no se puede editar** | **Sí** |

(Para volver a activarlos: `= false`.) ⚠️ En JavaScript es **`readOnly`** (con O mayúscula); en HTML se escribe `readonly`.

📘 **3. Validaciones desde HTML**

```html
<input type="number" id="edad" min="18" max="99" required>
```

- `required`: obligatorio. `min` / `max`: valores permitidos.
- ➕ Otros atributos del mismo estilo: `minlength`, `maxlength`, `pattern`; y tipos como `type="email"`.
- ➕ El navegador las aplica **al enviar el formulario** (botón `type="submit"`). Con un `type="button"` + `onclick` **no se aplican solas**.

> 📘 *JavaScript permite realizar **comprobaciones adicionales y personalizadas**. Y recordad que **la validación del navegador no sustituye la validación del servidor**.*

**Validación personalizada con JavaScript** (en el archivo):

```js
if (edad.value.length == 0 || isNaN(edad.value)) { alert("La edad debe ser un número"); edad.focus(); return; }
if (Number(edad.value) < 18 || Number(edad.value) > 99) { alert("La edad debe estar entre 18 y 99"); edad.focus(); return; }
```

➕ `edad.checkValidity()` devuelve `true`/`false` aplicando las reglas HTML (`required`, `min`, `max`) desde JavaScript.

**¿Por qué el servidor debe validar siempre?** Porque el usuario puede desactivar JavaScript o modificar la página y enviar datos incorrectos igualmente.

📄 Ejemplo completo: `08_value_disabled_readonly_validacion.js`

---

## 11. Diferencias entre elementos que se confunden

| Confusión | Diferencia |
|---|---|
| `name` vs `id` | `name`: nombre del campo para acceder con `document.form.campo` y para enviar al servidor; **puede repetirse** (radio, checkbox). `id`: **único** en la página; se usa con `getElementById`. |
| `value` vs `checked` | `value`: contenido/valor (texto). `checked`: `true`/`false` si está marcado (radio y checkbox). Un checkbox sin `value` tiene `value = "on"`, marcado o no. |
| `select.value` vs `options[selectedIndex].text` vs `selectedIndex` | `value`: valor de la opción. `...text`: lo que **lee el usuario**. `selectedIndex`: la **posición** (0, 1, 2...). |
| radio vs checkbox | Radio: **uno solo** del grupo (mismo `name`). Checkbox: **varios**. |
| `submit` vs `reset` vs `button` | `submit`: envía al `action`. `reset`: restaura valores iniciales. `button`: solo ejecuta su `onclick`. |
| `reset` vs vaciar campos | `reset` devuelve los campos a su **valor inicial** del HTML (no a vacío, si tenían `value`). |
| `disabled` vs `readOnly` vs `hidden` | `disabled`: inactivo y **no se envía**. `readOnly`: no editable pero **sí se envía**. `hidden`: **no se ve**, pero se envía. |
| `readonly` vs `readOnly` | `readonly` en HTML; `readOnly` en JavaScript. |
| `type="text"` vs `type="number"` | Con `number` no se pueden escribir letras, pero **`value` sigue siendo texto**. |
| `value.length == 0` vs `isNaN` | `length == 0`: ¿vacío? `isNaN`: ¿no es número? `isNaN("")` es `false`, por eso se comprueba antes el vacío. |
| `getElementById` vs `getElementsByName` | Uno devuelve **un** elemento; el otro, una **lista** (hay que usar `[i]` o un `for`). |
| `getElementsByName` vs `querySelectorAll` | Hacen lo mismo en este caso; `querySelectorAll` admite cualquier selector CSS y su lista admite `forEach`. |
| `querySelector` vs `querySelectorAll` | El primero devuelve **solo el primero** (o `null`); el segundo, **todos** (lista). |
| `hidden` vs `readOnly` | `hidden` no se ve; `readOnly` se ve pero no se edita. |

---

## 12. Errores habituales

(Ver ejemplos en `09_errores_habituales_formularios.js`.)

1. **No convertir con `Number()`:** `"3" + "4"` da `"34"`. (`value` siempre es texto, también en `type="number"`).
2. **Fiarse de `isNaN` con campo vacío:** `isNaN("")` es `false`. Comprueba `value.length == 0` antes.
3. **Decimales con coma:** `Number("3,5")` es `NaN`. En JavaScript el decimal es el **punto**.
4. **Usar `value` de un checkbox para saber si está marcado:** hay que usar **`checked`**.
5. **Confundir `value` del select con el texto visible.**
6. **Tratar la lista de `getElementsByName` como un elemento:** `radios.value` es `undefined`; hay que recorrer con `[i]`.
7. **Escribir `readonly` en minúsculas en JavaScript** (no hace nada): es `readOnly`.
8. **Usar `disabled` cuando el dato debe enviarse** (usa `readOnly`).
9. **Radio del mismo grupo con `name` distinto:** se podrán marcar varios.
10. **Olvidar el `return` después del alert de validación:** la función sigue calculando.
11. **Errores en el HTML:** `cheked` en vez de `checked`, comillas sin cerrar, `id` repetido.
12. **Usar `document.form.campo` en un campo que solo tiene `id`** (sin `name`): no funciona; usa `getElementById`.
13. **Un `id` que no existe** → `null` → `TypeError` al pedir `.value`.
14. **Variables sin declarar** (`campo = ...`, `for (i=0...)`): usa `let`/`const`.
15. **Esperar que `reset()`/BORRAR deje todo vacío** si los campos tenían `value` inicial.

---

## 13. Trucos y recomendaciones para el examen

- **Todo valor numérico leído de un formulario → `Number(campo.value)`.**
- **Orden de una validación:** vacío (`value.length == 0`) → numérico (`isNaN`) → rango → calcular. En cada fallo: `alert`, `focus()` y `return`.
- **Plantilla de validación:**

```js
const campo = document.getElementById("id1");
if (campo.value.length == 0) { alert("campo vacio"); campo.focus(); return; }
if (isNaN(campo.value))      { alert("campo no numérico"); campo.focus(); return; }
```

- **Select:** valor → `select.value`; texto → `select.options[select.selectedIndex].text`; posición → `select.selectedIndex`.
- **Radio:** `getElementsByName("grupo")` + `for` + `if (checked)` + `break`. Si `i == length` al acabar → no hay ninguno marcado.
- **Checkbox:** uno a uno con `id` → `if (...checked)`. Varios con el mismo `name` → `getElementsByName` + `for`.
- **Mostrar resultados:** en un campo (`.value = ...`, normalmente `readonly`), en un `<div>` (`.innerHTML = ...`) o con `alert`.
- **Botones:** `type="button"` + `onclick="funcion()"`; `type="reset"` para BORRAR.
- **Si el enunciado pide "desactivar" o "bloquear" un campo** → `disabled` / `readOnly = true`.
- **Si pide "que no se pueda escribir texto"** → `type="number"` (y sigue haciendo `Number()`).
- **Si pide un selector CSS o "el primero que..."** → `querySelector`.
- **Recuerda:** la validación del navegador (`required`, `min`, `max`) no sustituye a la del servidor.
- Antes de entregar revisa: ¿`Number()`?, ¿`id`/`name` escritos igual en HTML y JS?, ¿`[i]` con listas?, ¿`return` tras cada alert?, ¿`let`/`const`?

📄 Ejercicio completo resuelto (formulario de pedido con text, number, select, checkbox y radio): `10_ejercicio_tipo_examen.js`

---

## 14. Errores y erratas detectados en el material del profesor

| # | Dónde | Problema | Corrección |
|---|---|---|---|
| 1 | Cajas de validación | `cheked` | Es **`checked`**. |
| 2 | Campos text, `calcular3` | `campo=document.getElementById("id2");` sin declarar | `let campo = ...` / `const campo = ...`. |
| 3 | Botones de radio | `for (i=0; ...)` con `i` sin declarar | `let i;` antes del bucle (necesaria para el `if (i == elementos.length)` posterior). |
| 4 | Mezcla de `var`, `let` y `const` | Se usan indistintamente | Se prefiere `let`/`const`. |
| 5 | `querySelector` | Comillas tipográficas `‘#id’` | En código van comillas normales `'#id'`. |
| 6 | Listas de valores | El ejemplo usa `id="iva"` y luego `getElementById("sel")` | Son ejemplos distintos: el id debe coincidir con el del HTML. |
| 7 | Listas de valores | El ejemplo "ej 04 02" solo muestra el inicio de `calcular()` | Completado en `04_listas_select.js`. |
| 8 | Ejemplos | Los enlaces "Ver Ejemplo ej 04 01…" no incluyen el archivo | El código principal sí aparece en el PDF; los archivos de este tema lo reproducen. |
| 9 | Numeración | Salta de "ej 04 03" a "ej 04 05" | No existe "ej 04 04" en el PDF. |
| 10 | Acceso a campos | `document.nombre_formulario.nombre_del_campo` | Solo vale si el formulario y el campo tienen `name`. |
| 11 | Validación | `isNaN` "para ver si es numérico lo tecleado" | `isNaN("")` es `false`: por eso se comprueba antes la longitud. |
| 12 | `readonly` | En HTML `readonly="readonly"`; en JS `readOnly` | Distinto uso de mayúsculas según HTML o JavaScript. |
| 13 | `querySelectorAll` | "devuelve una lista de nodos" | Es una **NodeList** (admite `forEach`). |

---

## 15. Chuleta rápida

```js
// ACCEDER
document.form.campo.value                       // por name (form y campo con name)
document.getElementById("id").value             // por id  (lo más usado)
document.getElementById("id").value.length      // nº de caracteres
document.getElementsByName("grupo")             // LISTA (radio / checkbox con el mismo name)
document.querySelector('#id')                   // el primero que coincide (o null)
document.querySelectorAll('input[type="checkbox"]')   // TODOS (lista)

// LEER / MODIFICAR
campo.value = "Ana";                            // modificar
Number(campo.value)                             // value SIEMPRE es texto -> convertir

// VALIDAR
if (campo.value.length == 0) { alert("vacío"); campo.focus(); return; }
if (isNaN(campo.value))      { alert("no numérico"); campo.focus(); return; }

// SELECT
sel.value                                       // value de la opción elegida
sel.selectedIndex                               // posición (0, 1, 2...)
sel.options[sel.selectedIndex].text             // texto visible

// CHECKBOX / RADIO
check.checked                                   // true / false
const lista = document.getElementsByName("grupo");
for (let i = 0; i < lista.length; i++) {
  if (lista[i].checked) { /* lista[i].value */ break; }
}
document.querySelector('input[name="grupo"]:checked')   // radio marcado (o null)

// ESTADO
campo.disabled = true;                          // desactivado (no se envía)
campo.readOnly = true;                          // solo lectura (sí se envía)
campo.checked = false;                          // desmarcar
document.getElementById("div1").innerHTML = ""; // vaciar un div

// HTML
<input type="number" min="18" max="99" required>
```

| Control | Se lee con | Devuelve |
|---|---|---|
| text, password, textarea, hidden | `.value` | texto |
| number, date, time, color, range | `.value` | **texto** (usar `Number()` si hace falta) |
| select | `.value` / `.selectedIndex` / `.options[i].text` | texto / número / texto |
| checkbox | `.checked` | `true` / `false` |
| radio (grupo) | recorrer lista + `.checked`, luego `.value` | `true` / `false`; value del marcado |
| button / submit / reset | `onclick` / `action` / restaura | — |
