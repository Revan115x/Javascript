# 07 ARRAYS — JavaScript (DAW2)

**Asignatura:** Desarrollo Web en Entorno Cliente  
**Fuente principal:** apuntes del profesor «07 ARRAYS», curso 2024-2025.

## Índice
1. Qué es un array
2. Declarar y crear arrays
3. Acceder y modificar elementos
4. `length` (longitud)
5. Arrays con distintos tipos de datos
6. Arrays multidimensionales
7. Recorrer arrays: `for` y `forEach()`
8. Métodos de Array
   - `concat()`, `join()`
   - `indexOf()`, `lastIndexOf()`
   - `shift()`, `pop()`, `unshift()`, `push()`
   - `reverse()`, `sort()`
   - `slice()`, `splice()`
9. Arrays bidimensionales y tablas HTML
10. Chuleta rápida
11. Observaciones sobre el material
12. EXTRA: métodos para arrays de objetos (`forEach`, `map`, `filter`, `find`, `reduce`, `some`, `every` y `sort`)

---

## 1. Qué es un array

Un **array** es una lista que permite guardar varios datos dentro de una misma variable. Se accede a cada elemento mediante un **índice**.

- El primer elemento está en el índice `0`.
- El segundo elemento está en el índice `1`.
- El tercero está en el índice `2`.
- El último índice válido es `length - 1`.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];
```

| Índice | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Valor | 'a' | 'e' | 'i' | 'o' | 'u' |

**¿Para qué sirve?** Para guardar y recorrer una colección de valores relacionados, por ejemplo nombres, notas, precios o productos.

## 2. Declarar y crear arrays

### 2.1. Notación literal (la más sencilla y utilizada)

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];
const otros = [];
const numeros = [10, 29, 12, 80];
```

Los corchetes `[]` crean el array. Dentro se escriben los elementos separados por comas.

### 2.2. Constructor `Array`

```js
const numeros = new Array(10, 20, 35);
const otrosNumeros = new Array();
```

También crea arrays, pero en estos apuntes se prioriza la notación literal por ser más sencilla.

**Cuidado:** `new Array(3)` crea un array con longitud 3 y huecos sin valores asignados. En cambio, `new Array(3, 5)` crea un array con dos elementos: `3` y `5`.

### 2.3. ¿Por qué se utiliza `const`?

El profesor recomienda `const` cuando no queremos reasignar la variable a otro array. Aunque la variable sea `const`, sí podemos cambiar los elementos del array.

```js
const vocales = ['a', 'e', 'i'];
vocales[0] = 'o';       // Permitido
// vocales = ['u'];     // No permitido: reasignación
```

Usa `let` si necesitas reasignar la variable a otro array más adelante.

## 3. Acceder y modificar elementos

Se utiliza el nombre del array seguido del índice entre corchetes.

```js
const frutas = ['pera', 'manzana', 'plátano'];

document.write(frutas[0]); // pera
document.write(frutas[2]); // plátano

frutas[1] = 'naranja';     // Sustituye manzana
document.write(frutas[1]); // naranja
```

Si se consulta una posición que no contiene un elemento, el resultado es `undefined`.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];
document.write(vocales[5]); // undefined
```

### Crear un array vacío y rellenarlo después

```js
let letras = [];
letras[2] = 'c';
letras[4] = 'e';
```

Al mostrar las posiciones intermedias, aparecerá `undefined` porque no se les ha asignado un valor.

## 4. Longitud: `length`

`length` indica la longitud del array. Se consulta así:

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];
alert(vocales.length); // 5
```

No confundas longitud con el último índice:
- Longitud: `5`.
- Índices existentes: `0`, `1`, `2`, `3`, `4`.
- Último índice: `length - 1`, es decir, `4`.

### 4.1. Recorrer usando `length`

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

for (let i = 0; i < vocales.length; i++) {
    document.write(vocales[i] + '<br>');
}
```

Resultado:
```text
a
e
i
o
u
```

Es preferible usar `i < vocales.length` para no intentar leer una posición posterior al último elemento.

### 4.2. La longitud puede aumentar

Si asignamos un valor a una posición que está más allá del final, el array amplía su longitud.

```js
let letras = [];
letras[2] = 'a';
letras[4] = 'b';

document.write(letras.length); // 5
```

Las posiciones 0, 1 y 3 no tienen valor asignado.

### 4.3. Reducir la longitud

Si asignamos un número menor a `length`, se eliminan los elementos que quedan fuera de esa longitud.

```js
let letras = ['a', 'b', 'c', 'd', 'e'];
letras.length = 3;

document.write(letras); // a,b,c
document.write(letras.length); // 3
```

**Importante:** aumentar `length` crea posiciones sin valor asignado; reducirla elimina los elementos que quedan fuera.

## 5. Arrays con distintos tipos de datos

En un mismo array se pueden mezclar números, cadenas y booleanos.

```js
const datos = [5, 'patata', true];

for (let i = 0; i < datos.length; i++) {
    document.write(typeof datos[i] + '<br>');
}
```

Resultado:
```text
number
string
boolean
```

`typeof` permite consultar el tipo de dato de un elemento.

## 6. Arrays multidimensionales

Un array multidimensional es un array que contiene otros arrays como elementos.

```js
const tabla = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

Para acceder a un elemento se utilizan dos índices:
- `tabla[0]`: primera fila completa.
- `tabla[0][1]`: elemento de la primera fila y segunda columna; vale `2`.
- `tabla[2][2]`: tercera fila y tercera columna; vale `9`.

### Recorrer con dos bucles `for`

```js
for (let i = 0; i < tabla.length; i++) {
    for (let j = 0; j < tabla[i].length; j++) {
        document.write(tabla[i][j] + ' ');
    }
    document.write('<br>');
}
```

Resultado:
```text
1 2 3
4 5 6
7 8 9
```

El primer bucle recorre las filas. El segundo recorre las columnas de cada fila.

## 7. Recorrer arrays

### 7.1. Con `for`

Es el recorrido que permite controlar el índice y resulta útil cuando necesitamos conocer la posición.

```js
const nombres = ['Ana', 'Luis', 'Eva'];

for (let i = 0; i < nombres.length; i++) {
    document.write(i + ': ' + nombres[i] + '<br>');
}
```

Resultado:
```text
0: Ana
1: Luis
2: Eva
```

### 7.2. Con `forEach()`

`forEach()` ejecuta una función una vez por cada elemento del array.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

vocales.forEach(function(valor, indice, array) {
    document.write(indice + ' - ' + valor + '<br>');
});
```

Parámetros de la función:
- `valor`: elemento que se está recorriendo.
- `indice`: posición del elemento.
- `array`: array completo que se está recorriendo.

Se pueden utilizar solo los parámetros que necesitemos. Por ejemplo:

```js
vocales.forEach(function(valor) {
    document.write(valor + '<br>');
});
```

También se puede llamar a una función definida aparte, como en el ejemplo del profesor:

```js
let texto = '';

function imprimir(valor, indice, array) {
    texto += valor + '<br>';
}

vocales.forEach(imprimir);
document.getElementById('demo').innerHTML = texto;
```

## 8. Métodos más importantes de Array

Partimos de estos arrays en los ejemplos:

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];
const letras = ['a', 'b', 'c'];
```

### 8.1. `concat(array)`

Une los elementos de dos arrays y devuelve un **nuevo array**. No modifica los arrays originales.

```js
const todas = vocales.concat(letras);
alert(todas); // a,e,i,o,u,a,b,c
```

### 8.2. `join(separador)`

Devuelve una cadena de texto con los elementos separados por el separador indicado.

```js
alert(vocales.join(' * ')); // a * e * i * o * u
alert(vocales.join('-'));   // a-e-i-o-u
```

Sin separador, `join()` utiliza una coma.

**Relación con `split()`:** `join()` une elementos de un array en una cadena; `split()` es un método de String que divide una cadena y devuelve un array.

### 8.3. `indexOf(elemento, inicio)`

Busca un elemento desde la izquierda y devuelve su índice. Si no lo encuentra, devuelve `-1`.

```js
const letras = ['a', 'e', 'i', 'o', 'u'];

alert(letras.indexOf('o'));    // 3
alert(letras.indexOf('x'));    // -1
alert(letras.indexOf('o', 4)); // -1: empieza a buscar desde el índice 4
```

El segundo parámetro es opcional. Si se omite, empieza en el índice `0`.

### 8.4. `lastIndexOf(elemento, inicio)`

Busca desde la derecha y devuelve el índice de la última aparición encontrada. Si no existe, devuelve `-1`.

```js
const letras = ['a', 'e', 'a', 'o', 'a'];

alert(letras.lastIndexOf('a')); // 4
alert(letras.lastIndexOf('e')); // 1
alert(letras.lastIndexOf('x')); // -1
```

### 8.5. `shift()`

Elimina el primer elemento y lo devuelve. Modifica el array original.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

let eliminado = vocales.shift();

alert(eliminado); // a
alert(vocales);   // e,i,o,u
alert(vocales.length); // 4
```

### 8.6. `pop()`

Elimina el último elemento y lo devuelve. Modifica el array original.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

let eliminado = vocales.pop();

alert(eliminado); // u
alert(vocales);   // a,e,i,o
```

### 8.7. `unshift(elemento, ...)`

Añade uno o varios elementos al principio. Devuelve la nueva longitud.

```js
const vocales = ['i', 'o', 'u'];

let longitud = vocales.unshift('a', 'e');

alert(longitud); // 5
alert(vocales);  // a,e,i,o,u
```

### 8.8. `push(elemento, ...)`

Añade uno o varios elementos al final. Devuelve la nueva longitud.

```js
const vocales = ['a', 'e', 'i'];

let longitud = vocales.push('o', 'u');

alert(longitud); // 5
alert(vocales);  // a,e,i,o,u
```

### 8.9. `reverse()`

Invierte el orden de los elementos y modifica el array original.

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

vocales.reverse();

alert(vocales); // u,o,i,e,a
```

### 8.10. `sort()`

Ordena los elementos y modifica el array original. Sin función de comparación, ordena como texto (orden alfanumérico).

```js
const letras = ['e', 'a', 'u', 'b', 'i'];
letras.sort();

alert(letras); // a,b,e,i,u
```

**Ordenar números:** el orden predeterminado puede dar resultados inesperados porque compara como texto.

```js
const numeros = [1, 22, 100, 300, 45, 33];

numeros.sort();
alert(numeros); // 1,100,22,300,33,45
```

Para ordenar numéricamente se pasa una función de comparación:

```js
const numeros = [1, 22, 100, 300, 45, 33];

// Ascendente: de menor a mayor
numeros.sort(function(a, b) {
    return a - b;
});
alert(numeros); // 1,22,33,45,100,300
```

```js
const numeros = [1, 22, 100, 300, 45, 33];

// Descendente: de mayor a menor
numeros.sort(function(a, b) {
    return b - a;
});
alert(numeros); // 300,100,45,33,22,1
```

### 8.11. `slice(inicio, fin)`

Devuelve un nuevo array con una parte del original:
- `inicio` está incluido.
- `fin` está excluido.
- Si no se indica `fin`, copia hasta el final.

No modifica el array original.

```js
const letras = ['a', 'b', 'c', 'd', 'e', 'f'];

const parte = letras.slice(2, 5);

alert(parte);  // c,d,e
alert(letras); // a,b,c,d,e,f
```

### 8.12. `splice(inicio, eliminar, elemento1, ...)`

Permite eliminar elementos, insertar elementos o sustituir unos por otros. **Modifica el array original.**

Parámetros:
- `inicio`: posición desde la que se empieza.
- `eliminar`: cantidad de elementos que se eliminan.
- `elemento1, ...`: valores que se insertan en esa posición.

**Eliminar elementos:**

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

const borrados = vocales.splice(1, 2);

alert(borrados); // e,i
alert(vocales);  // a,o,u
```

**Insertar sin eliminar:** se indica `0` como cantidad a eliminar.

```js
const vocales = ['a', 'e', 'o', 'u'];

vocales.splice(2, 0, 'i');

alert(vocales); // a,e,i,o,u
```

**Sustituir elementos:**

```js
const vocales = ['a', 'e', 'i', 'o', 'u'];

const borrados = vocales.splice(3, 2, 'x', 'y');

alert(borrados); // o,u
alert(vocales);  // a,e,i,x,y
```

Si se utiliza para insertar, el array de elementos eliminados estará vacío.

## 9. Arrays bidimensionales y tablas HTML

En el material del profesor se propone seguir tres pasos:

1. Definir la tabla.
2. Cargar los datos.
3. Construir el código HTML para mostrar los datos.

### Ejemplo: tabla de 3 filas y 5 columnas

**Paso 1. Definir la tabla**

```js
const fil = 3;
const col = 5;
const tabla = new Array(fil);

for (let i = 0; i < fil; i++) {
    tabla[i] = new Array(col);
}
```

Se crea primero el array de filas y después un array para las columnas de cada fila.

**Paso 2. Cargar los números del 1 al 15**

```js
let n = 1;

for (let i = 0; i < fil; i++) {
    for (let j = 0; j < col; j++) {
        tabla[i][j] = n;
        n++;
    }
}
```

La tabla queda así:

```text
1   2   3   4   5
6   7   8   9   10
11  12  13  14  15
```

**Paso 3. Construir la tabla HTML y mostrarla en un `div`**

```js
let codigo = '<table border="1">';

for (let i = 0; i < fil; i++) {
    codigo += '<tr>';

    for (let j = 0; j < col; j++) {
        codigo += '<td>' + tabla[i][j] + '</td>';
    }

    codigo += '</tr>';
}

codigo += '</table>';

document.getElementById('div1').innerHTML = codigo;
```

En el HTML debe existir un elemento con `id="div1"`:

```html
<div id="div1"></div>
```

El resultado será una tabla HTML de tres filas y cinco columnas con los números del 1 al 15.

## 10. Chuleta rápida

| Necesito… | Utilizo… |
|---|---|
| Crear un array | `const datos = [];` |
| Consultar un elemento | `datos[0]` |
| Cambiar un elemento | `datos[0] = 'nuevo';` |
| Saber cuántos elementos hay | `datos.length` |
| Recorrer con índice | `for (let i = 0; i < datos.length; i++)` |
| Recorrer con función | `datos.forEach(function(valor) {})` |
| Unir arrays | `array1.concat(array2)` |
| Convertir a texto con separador | `datos.join('-')` |
| Buscar desde la izquierda | `datos.indexOf('x')` |
| Buscar desde la derecha | `datos.lastIndexOf('x')` |
| Eliminar el primero | `datos.shift()` |
| Eliminar el último | `datos.pop()` |
| Añadir al principio | `datos.unshift('x')` |
| Añadir al final | `datos.push('x')` |
| Invertir | `datos.reverse()` |
| Ordenar | `datos.sort()` |
| Copiar una parte | `datos.slice(1, 3)` |
| Insertar/eliminar/sustituir | `datos.splice(1, 2, 'x')` |
| Acceder a una tabla | `tabla[fila][columna]` |

### Métodos que modifican el array original

- `shift()`, `pop()`, `unshift()`, `push()`
- `reverse()`, `sort()`, `splice()`

### Métodos que devuelven un resultado sin modificar el array original

- `concat()`, `slice()`, `join()`, `indexOf()`, `lastIndexOf()`

**Recuerda:** `join()` devuelve una cadena, los métodos de búsqueda devuelven un índice (o `-1`) y `push()` / `unshift()` devuelven la nueva longitud.

## 11. Observaciones sobre el material
12. EXTRA: métodos para arrays de objetos (`forEach`, `map`, `filter`, `find`, `reduce`, `some`, `every` y `sort`) del profesor

Estas observaciones aclaran erratas o detalles de escritura del PDF sin cambiar su contenido:

1. En la página 4, el segundo bucle del ejemplo de matriz debe escribirse como `for (let j = 0; j < 3; j++)`; la forma `for let (...)` que aparece en el texto extraído es una errata.
2. En la página 7, el contador `n` se incrementa, por lo que debe declararse con `let`, no con `const`. En el ejemplo de estos apuntes se usa `let n = 1`.
3. En los ejemplos de `splice()`, el método devuelve los elementos eliminados. Cuando solo insertamos (`eliminar = 0`), no se elimina ningún elemento.
4. En la página 2 se describe `length` como capacidad. Para el uso práctico de los ejemplos, interprétalo como la longitud actual del array, que cambia al asignar posiciones o modificar `length`.

**Contenido del profesor:** declaración, acceso, longitud, tipos mezclados, arrays multidimensionales, `forEach`, métodos de Array y construcción de tablas HTML.  
**Ampliación:** las comparaciones de qué métodos modifican el array y cuáles devuelven un resultado se añaden como resumen práctico para estudiar.


---

# EXTRA. Métodos avanzados para trabajar con arrays de objetos

> **Fuente:** material del profesor «RA4 Estructuras definidas por el usuario: Más métodos para ARRAYS de Objetos», curso 2026-2027.
>
> Estos métodos se pueden resolver con un bucle `for`, pero se utilizan mucho para recorrer, transformar, filtrar, buscar y calcular resultados a partir de arrays.

## EXTRA.1. Datos que utilizaremos

En los ejemplos trabajaremos con un array de objetos que representa los alumnos de una clase:

```js
let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];
```

Cada posición del array contiene un objeto. Para acceder a sus propiedades usamos, por ejemplo, `alumnos[0].nombre`.

## EXTRA.2. Función callback

Los métodos que estudiaremos reciben una función como argumento. Esa función se ejecuta para cada elemento que el método recorre. Se llama **callback**.

Sintaxis habitual:

```js
array.metodo(function(elemento, indice, arrayCompleto) {
    // Instrucciones
});
```

Parámetros:
- `elemento`: elemento actual que estamos recorriendo.
- `indice`: posición del elemento dentro del array.
- `arrayCompleto`: el array completo que estamos recorriendo.

No es obligatorio utilizar los tres parámetros. Normalmente basta con el primero.

También se puede escribir con una función flecha:

```js
array.metodo((elemento) => {
    // Instrucciones
});
```

En estos apuntes se mantiene principalmente `function`, para seguir el estilo de los ejemplos del profesor.

## EXTRA.3. `forEach()`: recorrer todos los elementos

Ejecuta una función una vez por cada elemento. Es parecido a un `for` cuando queremos realizar una operación con todos los elementos.

```js
alumnos.forEach(function(alumno) {
    console.log(alumno.nombre);
});
```

Resultado:

```text
Ana
Luis
Marta
Carlos
Sonia
Pedro
```

También podemos mostrar nombre y nota:

```js
alumnos.forEach(function(alumno) {
    console.log(alumno.nombre + " - " + alumno.nota);
});
```

Para conocer la posición, utilizamos el segundo parámetro:

```js
alumnos.forEach(function(alumno, indice) {
    console.log(indice + ": " + alumno.nombre);
});
```

**Importante:**
- `forEach()` no crea un nuevo array.
- Su valor de retorno es `undefined`.
- No podemos detener el recorrido con `break` o `continue`.
- Si queremos crear un array nuevo, normalmente utilizaremos `map()` o `filter()`.

## EXTRA.4. `map()`: transformar elementos

Crea un **nuevo array** aplicando una transformación a cada elemento. El nuevo array tiene el mismo número de elementos que el original.

Sintaxis:

```js
let nuevoArray = array.map(function(elemento) {
    return nuevoValor;
});
```

La función debe utilizar `return` para indicar qué valor se guardará.

**Ejemplo 1. Obtener solamente los nombres:**

```js
let nombres = alumnos.map(function(alumno) {
    return alumno.nombre;
});

console.log(nombres);
```

Resultado:

```text
["Ana", "Luis", "Marta", "Carlos", "Sonia", "Pedro"]
```

**Ejemplo 2. Obtener las notas incrementadas en un punto:**

```js
let nuevasNotas = alumnos.map(function(alumno) {
    return alumno.nota + 1;
});

console.log(nuevasNotas);
```

Resultado:

```text
[9.5, 5.5, 10, 7, 4.5, 8]
```

**Ejemplo 3. Crear un array de objetos más sencillos:**

```js
let resultado = alumnos.map(function(alumno) {
    return {
        nombre: alumno.nombre,
        aprobado: alumno.nota >= 5
    };
});

console.log(resultado);
```

Resultado: se obtiene un nuevo array con el nombre y un booleano `aprobado` para cada alumno.

**Importante:**
- `map()` devuelve un nuevo array.
- El array nuevo tiene la misma cantidad de elementos.
- Debemos utilizar `return`.
- Si la función callback no modifica los objetos originales, el array original permanece igual.

## EXTRA.5. `filter()`: filtrar elementos

Devuelve un nuevo array con los elementos que cumplen una condición.

La función callback debe devolver `true` o `false`:
- `true`: el elemento se incluye.
- `false`: el elemento se descarta.

Sintaxis:

```js
let nuevoArray = array.filter(function(elemento) {
    return condicion;
});
```

**Ejemplo 1. Obtener los alumnos aprobados:**

```js
let aprobados = alumnos.filter(function(alumno) {
    return alumno.nota >= 5;
});

console.log(aprobados);
```

Resultado: Ana, Marta, Carlos y Pedro.

**Ejemplo 2. Obtener alumnos mayores de 20 años:**

```js
let mayores = alumnos.filter(function(alumno) {
    return alumno.edad > 20;
});
```

Resultado: Luis, Carlos y Sonia.

**Ejemplo 3. Notas entre 6 y 9, ambos incluidos:**

```js
let seleccion = alumnos.filter(function(alumno) {
    return alumno.nota >= 6 && alumno.nota <= 9;
});
```

**Importante:**
- `filter()` devuelve un nuevo array.
- Puede contener todos, algunos o ninguno de los elementos.
- No modifica el array original.
- Si contiene objetos, son referencias a los mismos objetos originales; no son copias independientes.

## EXTRA.6. `find()`: buscar el primer elemento

Busca el **primer elemento** que cumple una condición y lo devuelve directamente.

A diferencia de `filter()`:
- `find()` devuelve un elemento.
- `filter()` devuelve un array con todas las coincidencias.

Si no encuentra nada, `find()` devuelve `undefined`.

Sintaxis:

```js
let resultado = array.find(function(elemento) {
    return condicion;
});
```

**Ejemplo 1. Buscar a Carlos:**

```js
let alumno = alumnos.find(function(alumno) {
    return alumno.nombre === "Carlos";
});

console.log(alumno);
```

Resultado:

```text
{ nombre: "Carlos", nota: 6, edad: 21 }
```

**Ejemplo 2. Buscar el primer alumno suspenso:**

```js
let suspenso = alumnos.find(function(alumno) {
    return alumno.nota < 5;
});

console.log(suspenso);
```

El primer suspenso encontrado es Luis.

**Ejemplo 3. Comprobar si existe Juan:**

```js
let alumno = alumnos.find(function(alumno) {
    return alumno.nombre === "Juan";
});

if (alumno !== undefined) {
    console.log("Alumno encontrado");
} else {
    console.log("El alumno no existe");
}
```

**Importante:** si queremos todas las coincidencias utilizamos `filter()`, no `find()`.

## EXTRA.7. `reduce()`: obtener un único resultado

Recorre un array y va acumulando valores para obtener **un único resultado**. Puede servir para sumar, calcular medias, multiplicar o contar elementos.

Sintaxis:

```js
let resultado = array.reduce(function(acumulador, elemento) {
    return nuevoAcumulador;
}, valorInicial);
```

Parámetros principales:
- `acumulador`: guarda el resultado que vamos obteniendo.
- `elemento`: elemento actual del array.
- `valorInicial`: valor desde el que comienza el acumulador.

**Ejemplo 1. Sumar todas las notas:**

```js
let suma = alumnos.reduce(function(acumulador, alumno) {
    return acumulador + alumno.nota;
}, 0);

console.log(suma); // 38.5
```

El acumulador empieza en `0`. En cada vuelta se le suma la nota del alumno.

**Ejemplo 2. Calcular la media:**

```js
let media = alumnos.reduce(function(acumulador, alumno) {
    return acumulador + alumno.nota;
}, 0) / alumnos.length;

console.log(media); // 6.416666...
```

**Ejemplo 3. Contar alumnos aprobados:**

```js
let aprobados = alumnos.reduce(function(acumulador, alumno) {
    if (alumno.nota >= 5) {
        return acumulador + 1;
    } else {
        return acumulador;
    }
}, 0);

console.log(aprobados); // 4
```

**Importante:**
- `reduce()` devuelve un único resultado, no necesariamente un número.
- El acumulador conserva el resultado de las vueltas anteriores.
- El valor inicial es importante: para sumar suele ser `0`; para multiplicar suele ser `1`.

## EXTRA.8. `some()`: comprobar si algún elemento cumple

Comprueba si **al menos un elemento** cumple una condición. Devuelve `true` o `false`.

Sintaxis:

```js
let resultado = array.some(function(elemento) {
    return condicion;
});
```

**Ejemplo 1. Comprobar si hay algún suspenso:**

```js
let haySuspensos = alumnos.some(function(alumno) {
    return alumno.nota < 5;
});

console.log(haySuspensos); // true
```

**Ejemplo 2. Comprobar si alguien tiene más de 22 años:**

```js
let hayMayores = alumnos.some(function(alumno) {
    return alumno.edad > 22;
});

console.log(hayMayores); // true
```

**Importante:**
- Devuelve `true` si encuentra al menos una coincidencia.
- Devuelve `false` si ningún elemento cumple.
- Deja de recorrer cuando encuentra la primera coincidencia.

## EXTRA.9. `every()`: comprobar si todos cumplen

Comprueba si **todos los elementos** cumplen una condición. Devuelve `true` o `false`.

Sintaxis:

```js
let resultado = array.every(function(elemento) {
    return condicion;
});
```

**Ejemplo 1. Comprobar si todos han aprobado:**

```js
let todosAprobados = alumnos.every(function(alumno) {
    return alumno.nota >= 5;
});

console.log(todosAprobados); // false
```

**Ejemplo 2. Comprobar si todos tienen al menos 18 años:**

```js
let todosMayores = alumnos.every(function(alumno) {
    return alumno.edad >= 18;
});

console.log(todosMayores); // true
```

**Importante:**
- Devuelve `true` si todos cumplen la condición.
- Devuelve `false` si al menos uno no la cumple.
- Deja de recorrer cuando encuentra el primer elemento que no cumple.

## EXTRA.10. `sort()` con números y objetos

Ya aparece `sort()` en el tema principal. El material nuevo profundiza en cómo ordenar números y arrays de objetos.

Por defecto, `sort()` compara como texto. Para ordenar números correctamente, usamos una función de comparación.

```js
let notas = [8.5, 4.5, 9, 6, 3.5, 7];

// Menor a mayor
notas.sort(function(a, b) {
    return a - b;
});

console.log(notas); // [3.5, 4.5, 6, 7, 8.5, 9]
```

Para ordenar de mayor a menor:

```js
notas.sort(function(a, b) {
    return b - a;
});
```

La función de comparación funciona así:
- Si devuelve un valor negativo, `a` se coloca antes que `b`.
- Si devuelve un valor positivo, `b` se coloca antes que `a`.
- Si devuelve `0`, se mantiene el orden relativo entre ambos.

**Ordenar alumnos por nota de mayor a menor:**

```js
alumnos.sort(function(a, b) {
    return b.nota - a.nota;
});
```

**Ordenar alumnos alfabéticamente por nombre:**

```js
alumnos.sort(function(a, b) {
    return a.nombre.localeCompare(b.nombre);
});
```

`sort()` modifica el array original. Si queremos conservarlo, hacemos una copia antes:

```js
let ordenados = [...alumnos];

ordenados.sort(function(a, b) {
    return b.nota - a.nota;
});
```

## EXTRA.11. Combinar métodos

Podemos encadenar métodos para realizar varias operaciones consecutivas.

Ejemplo: obtener los nombres de los alumnos aprobados y ordenarlos alfabéticamente.

```js
let resultado = alumnos
    .filter(function(alumno) {
        return alumno.nota >= 5;
    })
    .map(function(alumno) {
        return alumno.nombre;
    })
    .sort();

console.log(resultado);
```

Resultado:

```text
["Ana", "Carlos", "Marta", "Pedro"]
```

¿Qué ocurre?
1. `filter()` selecciona los alumnos aprobados.
2. `map()` obtiene solamente sus nombres.
3. `sort()` ordena esos nombres alfabéticamente.

## EXTRA.12. Tabla resumen de los métodos nuevos

| Método | ¿Para qué sirve? | ¿Qué devuelve? | ¿Modifica el array original? |
|---|---|---|---|
| `forEach()` | Recorrer todos los elementos | `undefined` | No, salvo que modifiquemos elementos |
| `map()` | Transformar elementos | Nuevo array | No, salvo que modifiquemos elementos |
| `filter()` | Seleccionar elementos | Nuevo array | No |
| `find()` | Buscar el primer elemento | Elemento o `undefined` | No |
| `reduce()` | Acumular valores | Un resultado | No, si no modificamos el acumulador |
| `some()` | Comprobar si alguno cumple | Boolean (`true`/`false`) | No |
| `every()` | Comprobar si todos cumplen | Boolean (`true`/`false`) | No |
| `sort()` | Ordenar elementos | El mismo array | Sí |

## EXTRA.13. Cómo elegir el método en un ejercicio

| Si el enunciado pide… | Método |
|---|---|
| Mostrar o realizar algo con cada elemento | `forEach()` |
| Crear otro array cambiando los valores | `map()` |
| Obtener los elementos que cumplen una condición | `filter()` |
| Encontrar el primer elemento que cumple | `find()` |
| Calcular una suma, media o contador | `reduce()` |
| Saber si existe al menos uno que cumple | `some()` |
| Saber si todos cumplen | `every()` |
| Ordenar números u objetos | `sort()` |

**Diferencias que suelen confundirse:**
- `forEach()` recorre, pero no crea un array nuevo.
- `map()` transforma todos los elementos y crea otro array.
- `filter()` selecciona algunos elementos y crea otro array.
- `find()` devuelve solamente la primera coincidencia.
- `some()` pregunta si alguno cumple.
- `every()` pregunta si todos cumplen.
- `reduce()` acumula para producir un único resultado.
