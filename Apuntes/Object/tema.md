# RA4 – Estructuras definidas por el usuario: OBJETOS en JavaScript

**Módulo:** Desarrollo Web en Entorno Cliente (DAW2) · **Curso 2025-2026**
**Fuente principal:** apuntes del profesor (PDF *RA4 Objetos definidos por el usuario*).

> **Leyenda**
> - 📘 **Del profesor**: contenido que aparece en el PDF.
> - ➕ **Ampliación**: lo he añadido yo para entender mejor o para evitar errores. Es poco y sencillo.
> - ⚠️ **Aclaración/errata**: algo del PDF que está incompleto o mal escrito, explicado.
> - Los ejemplos ejecutables están en los archivos `01_...js` a `11_...js` de esta misma carpeta. Se ejecutan con `node nombre.js` o pegando el código en la consola del navegador.

---

## Índice

1. [¿Qué es un objeto?](#1-qué-es-un-objeto)
2. [Formas de crear objetos (resumen)](#2-formas-de-crear-objetos-resumen)
3. [Forma 1: `new Object()`](#3-forma-1-new-object) → `01_creacion_new_object.js`
4. [Forma 2: literal de objeto `{ }`](#4-forma-2-literal-de-objeto-) → `02_objeto_literal.js`
5. [Forma 3: función constructora + `new`](#5-forma-3-función-constructora--new) → `03_funcion_constructora.js`
6. [La propiedad `prototype`](#6-la-propiedad-prototype) → `04_prototype.js`
7. [Objetos dentro de objetos](#7-objetos-dentro-de-objetos) → `05_objetos_anidados.js`
8. [Métodos: funciones externas asignadas con `this`](#8-métodos-de-un-objeto) → `06_metodos_funcion_externa.js`
9. [Acceder a las propiedades](#9-acceder-a-las-propiedades-de-un-objeto) → `07_acceso_propiedades.js`
10. [Agregar, modificar y eliminar propiedades](#10-agregar-modificar-y-eliminar-propiedades) → `08_agregar_modificar_eliminar.js`
11. [Recorrer un objeto](#11-recorrer-un-objeto) → `09_recorrer_objetos.js`
12. [La palabra clave `this`](#12-la-palabra-clave-this)
13. [Diferencias entre elementos que se confunden](#13-diferencias-entre-elementos-que-se-confunden)
14. [Errores habituales](#14-errores-habituales) → `10_errores_habituales.js`
15. [Trucos y recomendaciones para el examen](#15-trucos-y-recomendaciones-para-el-examen) → `11_ejercicio_tipo_examen.js`
16. [Errores y erratas detectados en el material del profesor](#16-errores-y-erratas-detectados-en-el-material-del-profesor)
17. [Chuleta rápida](#17-chuleta-rápida)

---

## 1. ¿Qué es un objeto?

📘 **Definición del profesor:** *un objeto es una colección de pares clave → valor que representan propiedades de una variable.*

**Explicado desde cero:** una variable normal guarda **un solo dato** (`let edad = 20;`). Pero un coche, una persona o un alumno tienen **muchos datos a la vez** (marca, modelo, año...). Un objeto sirve para **agrupar todos esos datos bajo una misma variable**.

Cada dato tiene dos partes:

| Parte | Qué es | Ejemplo |
|---|---|---|
| **Clave** (nombre de la propiedad) | El "nombre" del dato | `marca` |
| **Valor** | El dato que se guarda | `'Ferrari'` |

Un objeto puede contener:

- **Propiedades**: datos (texto, números, arrays, incluso otros objetos...).
- **Métodos**: funciones que el objeto sabe hacer (por ejemplo `revisar()`).

📘 *"Los métodos en JavaScript son propiedades a los que se asigna una función."* Es decir, un método es simplemente una propiedad cuyo valor es una función.

**¿Para qué sirve?** Para representar cosas del mundo real (un coche, un usuario, un producto) o agrupar datos relacionados en una sola variable en lugar de tener 10 variables sueltas.

**Documentación recomendada por el profesor:**
- https://www.w3schools.com/js/js_objects.asp
- https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Object

---

## 2. Formas de crear objetos (resumen)

📘 El profesor explica **tres formas**:

| # | Forma | Cuándo usarla | Ejemplo corto |
|---|---|---|---|
| 1 | Instancia de `Object()` | Poco usada; es la más "larga" | `let c = new Object(); c.marca = 'Seat';` |
| 2 | **Literal de objeto** `{ }` | Cuando necesitas **un único objeto** | `let c = { marca: 'Seat' };` |
| 3 | **Función constructora** + `new` | Cuando necesitas **muchos objetos del mismo tipo** | `let c = new Coche('Seat');` |

**Regla sencilla para decidir:**
- ¿Un solo objeto? → **literal `{ }`** (la más corta y clara).
- ¿Varios objetos con la misma estructura? → **constructor**.
- `new Object()` → aparece en los apuntes y puede caer en examen, pero en la práctica se prefiere `{ }`.

---

## 3. Forma 1: `new Object()`

📘 Se crea un objeto vacío y se le van añadiendo propiedades y métodos con el operador punto.

**Sintaxis:**

```js
let nombre_objeto = new Object();
nombre_objeto.propiedad = valor;
nombre_objeto.metodo = function () { /* instrucciones */ };
```

**Ejemplo del profesor:**

```js
let mi_coche = new Object();
mi_coche.marca = 'Ferrari';
mi_coche.modelo = 'Scaglietti';
mi_coche.anyo = 2020;
mi_coche.revisiones = 3;
mi_coche.revisar = function () { mi_coche.revisiones++; };

mi_coche.revisar();   // ahora revisiones será 4
```

**Resultado:** `mi_coche.revisiones` pasa de `3` a `4`.

➕ **Aclaración:** el profesor escribe `mi_coche.revisiones++` dentro del método. Funciona, pero es mejor usar `this.revisiones++` (ver [apartado 12](#12-la-palabra-clave-this)), porque `this` siempre se refiere al objeto que llama al método, sin depender del nombre de la variable.

➕ `new Object()` y `{}` hacen exactamente lo mismo: crean un objeto vacío.

📄 Ejemplo completo: `01_creacion_new_object.js`

---

## 4. Forma 2: literal de objeto `{ }`

📘 Se escribe el objeto directamente entre **llaves**, con pares `clave: valor` separados por **comas**.

**Sintaxis:**

```js
let nombre_objeto = {
  propiedad1: valor1,
  propiedad2: valor2,
  metodo: function () { /* instrucciones con this */ }
};
```

**Ejemplo del profesor:**

```js
let mi_coche = {
  marca: 'Ferrari',
  modelo: 'Scaglietti',
  anyo: 2020,
  revisiones: 3,
  revisar: function () { this.revisiones++; }
};
```

**Reglas de sintaxis (para no fallar en el examen):**

- Entre clave y valor va **dos puntos `:`** (no `=`).
- Entre propiedades va **coma `,`** (no `;`).
- Después de la última propiedad **no hace falta** coma (aunque se admite).
- La llave de cierre `}` va seguida de `;` (cierra la instrucción `let ... = ...;`).
- Si la clave tiene espacios o guiones, va entre comillas: `'numero de serie': 'AB-123'`.

**Ejemplo de uso:**

```js
mi_coche.revisar();
console.log(mi_coche.revisiones);   // 4
```

➕ Forma abreviada de escribir un método dentro de un literal (equivale a la anterior): `revisar() { this.revisiones++; }`. Si tu profesor no la usa, usa la de `function`.

📄 Ejemplo completo: `02_objeto_literal.js`

---

## 5. Forma 3: función constructora + `new`

📘 Cuando necesitamos crear **muchos objetos con la misma estructura**, definimos una **función constructora**, que funciona como un "molde".

**Reglas (📘 del profesor):**

1. Es una función normal que **recibe como argumentos** los valores que queremos dar a las propiedades.
2. Por **convenio**, su nombre **empieza por mayúscula** (`Coche`, `Alumno`...).
3. Dentro se usa **`this`** para referirse al objeto que se está creando.
4. Se crean objetos con la palabra clave **`new`**.

**Sintaxis general:**

```js
function Mi_objeto(valor_1, valor_2, valor_x) {
  this.propiedad_1 = valor_1;
  this.propiedad_2 = valor_2;
  this.propiedad_x = valor_x;
}
```

**Ejemplo del profesor:**

```js
function Coche(marca_in, modelo_in, anyo_in, revisiones_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.revisiones = revisiones_in;
  this.revisar = function () { this.revisiones++; };
}
```

📘 Los parámetros se llaman `marca_in`, `modelo_in`... (la terminación `_in` indica "valor de entrada") para distinguirlos de las propiedades `this.marca`, `this.modelo`. Es una costumbre del profesor; mantenla en el examen.

**Crear instancias (objetos) con `new`:**

```js
var mi_coche = new Coche();   // sin valores: las propiedades valen undefined

var mi_coche = new Coche('Ferrari', 'Scaglietti', '2020', 3);   // con valores
mi_coche.revisar();
alert(mi_coche.marca + ' ' + mi_coche.modelo + ' ' + mi_coche.anyo + ' ' + mi_coche.revisiones);
// Ferrari Scaglietti 2020 4
```

**Cómo funciona `new` (explicación sencilla):** al escribir `new Coche(...)`, JavaScript (1) crea un objeto vacío, (2) ejecuta la función `Coche` haciendo que `this` sea ese objeto nuevo, y (3) te devuelve el objeto ya relleno.

⚠️ **Aclaraciones sobre el ejemplo del PDF:**

- El año se pasa como texto (`'2020'`). Funciona (JavaScript lo convierte al restar), pero es mejor **pasar números sin comillas** (`2020`).
- `alert(...)` y `document.write(...)` solo existen en el navegador. En los archivos `.js` de estos apuntes uso `console.log(...)`, que funciona igual de bien para ver resultados.
- Al mezclarse `var` y `let` en el PDF: `let` es lo recomendado hoy día; `var` funciona igual en estos ejemplos.

📄 Ejemplo completo: `03_funcion_constructora.js`

---

## 6. La propiedad `prototype`

📘 Una vez declarado el constructor, se pueden **añadirle nuevas propiedades o métodos** con `prototype`. Todos los objetos creados con ese constructor **las heredan inmediatamente**, **incluso los que ya existían** antes de añadirlas.

**Idea sencilla:** `Coche.prototype` es una "caja compartida". Todo lo que metas ahí lo pueden usar todos los coches.

**Sintaxis:**

```js
NombreConstructor.prototype.propiedad = valor;
NombreConstructor.prototype.metodo = function () { /* ... */ };
```

**Ejemplo del profesor:**

```js
Coche.prototype.color;            // (ver aclaración abajo)
mi_coche.color = 'azul';
Coche.prototype.edad = function () { alert(2020 - this.anyo); };
mi_coche.edad();
```

⚠️ **Aclaración importante:** la línea `Coche.prototype.color;` **por sí sola no crea nada**: solo "lee" la propiedad y devuelve `undefined`. Para crear la propiedad en el prototype hay que **asignarle un valor**:

```js
Coche.prototype.color = 'blanco';   // valor por defecto para todos los coches
```

**Qué pasa con cada línea (ejemplo del archivo):**

```js
mi_coche.color = 'azul';             // solo mi_coche tiene color propio
Coche.prototype.color = 'blanco';    // por defecto, el resto hereda 'blanco'
console.log(otro.color);             // blanco  (heredado)
console.log(mi_coche.color);         // azul    (el propio tiene prioridad)
```

**Añadir propiedades a un solo objeto (📘 del profesor):** aunque no estén en el constructor ni en el prototype, se pueden añadir a una instancia concreta:

```js
mi_coche.puertas = 5;   // solo mi_coche tendrá "puertas"
```

**¿Método dentro del constructor o en el prototype?**

| | Dentro del constructor (`this.revisar = function...`) | En el prototype (`Coche.prototype.edad = function...`) |
|---|---|---|
| Copias de la función | Una **por cada objeto** | **Una sola**, compartida |
| ¿Lo heredan objetos ya creados? | No (hay que ponerlo antes de crearlos) | **Sí**, inmediatamente |
| Uso en clase | Lo que usa el profesor normalmente | Para ampliar un constructor ya declarado |

📄 Ejemplo completo: `04_prototype.js`

---

## 7. Objetos dentro de objetos

📘 Una propiedad de un objeto puede ser **otro objeto**.

**Ejemplo del profesor:**

```js
function Concesionario(cod_oficina_in, ciudad_in, responsable_in) {
  this.cod_oficina = cod_oficina_in;
  this.ciudad = ciudad_in;
  this.responsable = responsable_in;
}

function Coche(marca_in, modelo_in, anyo_in, revisiones_in, concesionario_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.revisiones = revisiones_in;
  this.revisar = function () { this.revisiones++; };
  this.concesionario = concesionario_in;      // <- un objeto
}

let atocha = new Concesionario('281', 'Madrid', 'Andrea Rojo');
let mi_coche = new Coche('Ferrari', 'Scaglietti', '2010', 3, atocha);
alert(mi_coche.concesionario.responsable);   // Andrea Rojo
```

**Pasos:** (1) crear primero el objeto "pequeño" (`atocha`); (2) pasarlo como argumento al crear el coche; (3) acceder encadenando puntos: `objeto.objetoInterno.propiedad`.

➕ **Detalle importante:** el objeto interno **no se copia**, se comparte. Si cambias `atocha.responsable`, `mi_coche.concesionario.responsable` también cambia (es el mismo objeto).

📄 Ejemplo completo: `05_objetos_anidados.js`

---

## 8. Métodos de un objeto

📘 Un **método** es una función que pertenece a un objeto y accede a sus propiedades mediante **`this`**.

Hay varias formas de dar métodos a un objeto (todas aparecen en el PDF):

| Forma | Dónde se ve en el PDF |
|---|---|
| Asignar una función anónima | `mi_coche.revisar = function () {...}` |
| Función anónima dentro de un literal | `revisar: function () {...}` |
| Función anónima dentro del constructor | `this.revisar = function () {...}` |
| **Función definida fuera y asignada con `this`** | `this.imprimirDatos = imprimirDatos;` |
| Con `prototype` | `Coche.prototype.edad = function () {...}` |

**La forma de "función externa" (📘 del profesor):**

1. Se define primero una función que usa `this`.
2. En el constructor, en la zona de propiedades, se **añade el nombre de la función** con `this.`

```js
function imprimirDatos() {
  document.write('<br>Marca: ' + this.marca);
  document.write('<br>Modelo: ' + this.modelo);
  document.write('<br>Año: ' + this.anyo);
}

function Coche(marca_in, modelo_in, anyo_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.imprimirDatos = imprimirDatos;    // SIN paréntesis
}

var c = new Coche('Ferrari', 'Scaglietti', '2010');
c.imprimirDatos();
```

**Resultado (en el navegador, con `document.write`):** se escriben tres líneas: `Marca: Ferrari`, `Modelo: Scaglietti`, `Año: 2010`. (En el archivo `.js` uso `console.log`.)

> **Truco clave:** `this.imprimirDatos = imprimirDatos;` va **sin paréntesis**. Con paréntesis (`imprimirDatos()`) se **ejecutaría** la función en ese momento en lugar de asignarla.

> **Llamar a un método sí lleva paréntesis:** `c.imprimirDatos();`

**Ventaja:** la misma función se puede reutilizar en constructores distintos.

📄 Ejemplo completo: `06_metodos_funcion_externa.js`

---

## 9. Acceder a las propiedades de un objeto

📘 Hay dos sintaxis:

| Notación | Sintaxis | Ejemplo |
|---|---|---|
| **Punto** | `objeto.propiedad` | `mi_coche.marca` |
| **Corchetes** | `objeto['propiedad']` | `mi_coche['marca']` |

📘 *Los objetos son "como arrays" en los que los elementos se identifican por un **nombre** en lugar de un **índice**.* La notación de corchetes es muy apropiada cuando **el nombre de la propiedad está en una variable**.

**Cuándo usar cada una:**

- **Punto**: lo normal, cuando sabes el nombre de la propiedad al escribir el código. Es más corta y legible.
- **Corchetes** (obligatorios) cuando:
  1. El nombre está **en una variable**: `let p = 'modelo'; mi_coche[p]`.
  2. La clave tiene **espacios o guiones**: `mi_coche['numero de serie']`.
  3. El nombre se **calcula** o viene de un bucle.

```js
let propiedad = 'modelo';
mi_coche[propiedad];    // 'Scaglietti'  ✔
mi_coche.propiedad;     // undefined     ✘ busca una clave llamada "propiedad"
```

**Propiedad que no existe:** devuelve `undefined` (no da error).
➕ Para comprobar si existe: `'marca' in mi_coche` → `true` / `false`.

📄 Ejemplo completo: `07_acceso_propiedades.js`

---

## 10. Agregar, modificar y eliminar propiedades

| Acción | Sintaxis | Ejemplo |
|---|---|---|
| **Agregar** | `objeto.propiedad = valor;` | `mi_coche.puertas = 5;` |
| **Modificar** | `objeto.propiedad = nuevoValor;` | `mi_coche.marca = "Kia Stonic";` |
| **Eliminar** | `delete objeto.propiedad;` | `delete mi_coche.marca;` |

📘 *Agregar o modificar* se hace con **la misma sintaxis**: si la propiedad no existe se crea; si ya existe se cambia su valor.

⚠️ **Errata del PDF:** el PDF escribe `Delete mi_coche.marca;` con **D mayúscula**. En JavaScript es **`delete` en minúscula** (con mayúscula da error).

**Resultado de eliminar:** después de `delete mi_coche.marca`, `mi_coche.marca` vale `undefined`.

➕ **Diferencia:** poner `o.a = undefined` **no** elimina la propiedad (la clave sigue existiendo con valor `undefined`); `delete o.a` sí la elimina.

📄 Ejemplo completo: `08_agregar_modificar_eliminar.js`

---

## 11. Recorrer un objeto

📘 Cuatro formas. Todas se aplican sobre un objeto como:

```js
const mi_coche = { marca: 'Ferrari', modelo: 'Scaglietti', anyo: 2020, revisiones: 3 };
```

### 11.1 `for...in`

Recorre las **claves enumerables**. `key` toma el nombre de cada propiedad; el valor se obtiene con corchetes.

```js
for (const key in mi_coche) {
  console.log(key, mi_coche[key]);
}
// marca Ferrari
// modelo Scaglietti
// anyo 2020
// revisiones 3
```

> ⚠️ Dentro del bucle hay que escribir `mi_coche[key]` (corchetes), **no** `mi_coche.key`.

### 11.2 `Object.keys(obj)`

Devuelve un **array con las claves**.

```js
Object.keys(mi_coche);   // [ 'marca', 'modelo', 'anyo', 'revisiones' ]
```

### 11.3 `Object.values(obj)`

Devuelve un **array con los valores**.

```js
Object.values(mi_coche); // [ 'Ferrari', 'Scaglietti', 2020, 3 ]
```

### 11.4 `Object.entries(obj)`

Devuelve un **array de pares `[clave, valor]`**.

```js
Object.entries(mi_coche);
// [ [ 'marca', 'Ferrari' ], [ 'modelo', 'Scaglietti' ], [ 'anyo', 2020 ], [ 'revisiones', 3 ] ]
```

### Comparativa

| Método | Devuelve | Ejemplo de resultado |
|---|---|---|
| `for...in` | (es un bucle, no devuelve nada) | recorre `marca`, `modelo`... |
| `Object.keys(obj)` | Array de **claves** | `['marca','modelo',...]` |
| `Object.values(obj)` | Array de **valores** | `['Ferrari','Scaglietti',...]` |
| `Object.entries(obj)` | Array de **pares** `[clave, valor]` | `[['marca','Ferrari'],...]` |

**¿Cuál elegir?**
- Quiero **mostrar clave y valor** → `for...in` (el más sencillo).
- Solo necesito los **valores** (sumar, mostrar) → `Object.values`.
- Quiero **contar propiedades** → `Object.keys(obj).length`.
- Necesito **ambos** en un array → `Object.entries`.

➕ **Diferencia importante:** `for...in` recorre también las propiedades **heredadas del prototype** (por ejemplo `edad` si la añadiste con `Coche.prototype`), mientras que `Object.keys/values/entries` solo devuelven las **propias** del objeto. Si usas `for...in` y solo quieres las propias: `if (obj.hasOwnProperty(key)) {...}`.

📄 Ejemplo completo: `09_recorrer_objetos.js`

---

## 12. La palabra clave `this`

Dentro de un método o constructor, **`this` significa "este objeto"**: el objeto sobre el que se está trabajando.

```js
let mi_coche = {
  revisiones: 3,
  revisar: function () { this.revisiones++; }   // this = mi_coche
};
mi_coche.revisar();    // aquí this es mi_coche porque se llamó con "mi_coche."
```

- En un **literal**: `this` es el propio objeto literal.
- En un **constructor**: `this` es el objeto nuevo que se está creando con `new`.
- En un **método**: `this` es el objeto que está delante del punto en la llamada (`c.imprimirDatos()` → `this` es `c`).

**Regla práctica:** `this` depende de **cómo se llama** a la función, no de dónde está escrita. Si sacas el método del objeto (`let f = c.imprimirDatos; f();`) pierdes `this`.

---

## 13. Diferencias entre elementos que se confunden

| Confusión | Diferencia |
|---|---|
| `new Object()` vs `{}` | Hacen lo mismo. `{}` es más corto. |
| Literal vs constructor | Literal = **un** objeto. Constructor = **molde** para muchos. |
| `mi_coche.marca` vs `mi_coche['marca']` | Igual resultado. Corchetes cuando la clave está en una variable o tiene espacios. |
| `mi_coche.p` vs `mi_coche[p]` | `.p` busca una clave llamada "p". `[p]` usa el **contenido** de la variable `p`. |
| Método en constructor vs en `prototype` | Constructor: una copia por objeto. Prototype: una compartida y heredada también por los ya creados. |
| `this.metodo = funcion;` vs `this.metodo = funcion();` | Sin paréntesis **asigna** la función; con paréntesis la **ejecuta** y guarda el resultado. |
| `obj.metodo` vs `obj.metodo()` | Sin paréntesis es la función en sí; con paréntesis se **ejecuta**. |
| `for...in` vs `Object.keys` | `for...in` incluye lo heredado del prototype; `keys` solo lo propio. |
| `delete obj.a` vs `obj.a = undefined` | `delete` elimina la clave; asignar `undefined` la deja con ese valor. |
| `var` vs `let` vs `const` | `let` y `const` son lo moderno. Con `const` no puedes reasignar la variable, pero **sí cambiar las propiedades** del objeto. |

---

## 14. Errores habituales

(Ver ejemplos en `10_errores_habituales.js`.)

1. **Olvidar `new`** al usar un constructor: `Coche('Seat')` en vez de `new Coche('Seat')`. El objeto no se crea correctamente (puede dar error o crear propiedades en sitios inesperados).
2. **Usar punto con una variable:** `obj.p` en vez de `obj[p]`.
3. **Olvidar los paréntesis al llamar a un método:** `obj.revisar;` no hace nada.
4. **Poner paréntesis al asignar un método externo:** `this.imprimirDatos = imprimirDatos();`.
5. **Usar `=` y `;` dentro de un literal:** debe ser `clave: valor,`.
6. **`Delete` con mayúscula** (es `delete`).
7. **Olvidar `this.`** dentro del constructor (`marca = marca_in;` no guarda la propiedad en el objeto).
8. **Escribir `this.marca` sin que `this` sea el objeto** (método sacado del objeto).
9. **Comparar objetos con `==`/`===`:** dos objetos distintos con los mismos datos **no son iguales**. Se comparan sus propiedades.
10. **Creer que `let b = a;` copia un objeto:** solo copia la **referencia**; los dos nombres apuntan al **mismo** objeto.
11. **`Coche.prototype.color;` sin asignar nada** (no crea la propiedad).
12. **Mayúsculas y minúsculas:** `Marca` ≠ `marca`. JavaScript distingue.
13. **En `for...in`, escribir `obj.key` en vez de `obj[key]`.**
14. **Pasar el año como texto** y luego operar: puede dar resultados raros al **sumar** (`'2020' + 1` → `'20201'`; restar sí convierte).

---

## 15. Trucos y recomendaciones para el examen

- **Plantilla del constructor** (memorízala):

```js
function Nombre(a_in, b_in) {
  this.a = a_in;
  this.b = b_in;
  this.metodo = function () { /* usar this.a, this.b */ };
}
let obj = new Nombre(valor1, valor2);
```

- **Plantilla de literal:** `let obj = { a: 1, b: 'x', metodo: function () { ... } };`
- **Mostrar resultados:** en el examen usa lo que haya enseñado el profesor (`alert`, `document.write` o `console.log`).
- **Contar propiedades:** `Object.keys(obj).length`.
- **Sumar valores de un objeto:** `for (const v of Object.values(obj)) suma += v;`
- **Array de objetos:** muy típico. Se recorre con un `for` normal y se accede con `array[i].propiedad`.
- **Antes de acceder a una propiedad interna** (`a.b.c`), asegúrate de que `a.b` existe, o dará error.
- **Si te piden "añadir un método a todos los objetos ya creados"** → piensa en **`prototype`**.
- **Si te piden "añadir una propiedad solo a un objeto"** → asignación directa: `obj.nueva = valor;`
- **Si te piden "recorrer todas las propiedades"** → `for...in` es lo más sencillo.
- **Si dudas entre punto y corchetes**, usa punto; si la clave está en una variable, corchetes.
- Revisa siempre: `this.` en el constructor, `new` al crear, paréntesis al llamar métodos.

📄 Ejercicio completo resuelto: `11_ejercicio_tipo_examen.js`

---

## 16. Errores y erratas detectados en el material del profesor

| # | Dónde | Problema | Corrección |
|---|---|---|---|
| 1 | Eliminar propiedades | `Delete mi_coche.marca;` | Es **`delete`** en minúscula. |
| 2 | `prototype` | `Coche.prototype.color;` no crea nada | Hay que asignar: `Coche.prototype.color = 'blanco';`. |
| 3 | Constructor | `new Coche('Ferrari','Scaglietti','2020',3)` pasa el año como texto | Mejor número: `2020`. |
| 4 | Ejemplos | Se usan `alert` y `document.write` | Solo valen en navegador. En los `.js` usé `console.log`. |
| 5 | Ejemplo `new Object()` | El método usa `mi_coche.revisiones++` | Funciona, pero es preferible `this.revisiones++`. |
| 6 | Ejemplo de `edad` | `alert(2020 - this.anyo)` | Funciona; en los `.js` el método **devuelve** el valor con `return`, que es más útil. |
| 7 | Mezcla de `var` y `let` | Se usan indistintamente | Se prefiere `let`/`const`. |
| 8 | `new Coche()` sin argumentos | No se aclara qué ocurre | Las propiedades valen `undefined`. |

---

## 17. Chuleta rápida

```js
// CREAR
let o1 = new Object();  o1.a = 1;                // forma 1
let o2 = { a: 1, b: 'x', m: function () { return this.a; } };   // forma 2 (literal)
function Molde(a_in, b_in) { this.a = a_in; this.b = b_in; }    // forma 3 (constructor)
let o3 = new Molde(1, 'x');

// PROTOTYPE (afecta a TODOS los objetos del constructor, también a los ya creados)
Molde.prototype.saludar = function () { return 'Hola ' + this.b; };

// ACCEDER
o2.a            // punto
o2['a']         // corchetes
let k = 'a';  o2[k]     // clave en variable

// AGREGAR / MODIFICAR / ELIMINAR
o2.c = 5;       // agregar
o2.a = 10;      // modificar
delete o2.c;    // eliminar (minúscula)

// COMPROBAR
'a' in o2       // true/false
o2.hasOwnProperty('a')   // propia (no heredada)

// RECORRER
for (const key in o2) { console.log(key, o2[key]); }
Object.keys(o2)      // ['a','b','m']       -> claves
Object.values(o2)    // [10,'x',function]   -> valores
Object.entries(o2)   // [['a',10],...]      -> pares
Object.keys(o2).length   // nº de propiedades
```

| Quiero... | Uso... |
|---|---|
| Un solo objeto | `{ }` |
| Muchos objetos iguales | constructor + `new` |
| Añadir método a todos | `Constructor.prototype.m = function(){}` |
| Clave en variable | `obj[variable]` |
| Borrar propiedad | `delete obj.prop` |
| Recorrer claves y valores | `for...in` |
| Solo claves / valores / pares | `Object.keys / values / entries` |
| Número de propiedades | `Object.keys(obj).length` |
| Objeto dentro de otro | `obj.interno.prop` |
