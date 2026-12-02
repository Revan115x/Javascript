# RA4 – Objetos en JavaScript

## Índice
1. Definición
2. Formas de crear objetos
3. `this` y métodos
4. Propiedades y `prototype`
5. Objetos anidados
6. Acceso a propiedades
7. Agregar, modificar y eliminar
8. Recorrer objetos
9. Errores habituales
10. Chuleta de examen

## 1. Definición
Un objeto es una colección de pares clave-valor. Las claves son los nombres de las propiedades y los valores son los datos asociados. También puede contener funciones, llamadas métodos.

```js
let coche = { marca: "Ferrari", modelo: "Scaglietti", anyo: 2020 };
```

## 2. Crear objetos

### `new Object()`
Crea un objeto vacío al que añadimos propiedades después.
```js
let coche = new Object();
coche.marca = "Ferrari";
coche.revisiones = 3;
coche.revisar = function () { this.revisiones++; };
coche.revisar();
console.log(coche.revisiones); // 4
```

### Objeto literal
Se escribe directamente entre llaves con pares `clave: valor`, separados por comas.
```js
let coche = {
    marca: "Ferrari",
    revisiones: 3,
    revisar: function () { this.revisiones++; }
};
coche.revisar();
console.log(coche.revisiones); // 4
```
Es práctico para crear un objeto concreto con sus datos.

### Función constructora
Es una plantilla para crear varios objetos con la misma estructura. Por convenio empieza por mayúscula. Se llama con `new`.
```js
function Coche(marca_in, modelo_in, anyo_in, revisiones_in) {
    this.marca = marca_in;
    this.modelo = modelo_in;
    this.anyo = anyo_in;
    this.revisiones = revisiones_in;
    this.revisar = function () { this.revisiones++; };
}
let coche1 = new Coche("Ferrari", "Scaglietti", 2020, 3);
let coche2 = new Coche("Kia", "Stonic", 2022, 1);
coche1.revisar();
console.log(coche1.revisiones); // 4
console.log(coche2.revisiones); // 1
```
Cada objeto creado con `new` es una instancia independiente.

## 3. `this` y métodos
Un método es una propiedad cuyo valor es una función. En una llamada como `objeto.metodo()`, `this` permite acceder al objeto que llama al método.
```js
let alumno = {
    nombre: "Ana",
    nota: 7,
    subirNota: function () { this.nota++; }
};
alumno.subirNota();
console.log(alumno.nota); // 8
```
Usa `this.propiedad` cuando el método necesita consultar o modificar una propiedad del propio objeto.

## 4. Propiedades y `prototype`

### Propiedad de una instancia
```js
let coche = { marca: "Ferrari" };
coche.puertas = 3; // solo se añade a este objeto
```

### Propiedad compartida mediante prototype
Las propiedades y métodos añadidos a `Constructor.prototype` pueden ser utilizados por las instancias creadas con ese constructor.
```js
function Coche(marca, anyo) {
    this.marca = marca;
    this.anyo = anyo;
}
Coche.prototype.color = "azul";
Coche.prototype.mostrarEdad = function () {
    console.log(2026 - this.anyo);
};
let c1 = new Coche("Ferrari", 2020);
let c2 = new Coche("Kia", 2022);
console.log(c1.color); // azul
console.log(c2.color); // azul
c1.mostrarEdad(); // 6
```
Diferencia: `c1.puertas = 3` afecta a una instancia; `Coche.prototype.color = "azul"` permite acceder a esa propiedad desde las instancias de Coche.

**Aclaración del PDF:** `Coche.prototype.color;` por sí solo no asigna valor. Para añadirla se usa, por ejemplo, `Coche.prototype.color = "azul";`.

## 5. Objetos anidados
Una propiedad puede contener otro objeto.
```js
function Concesionario(codigo, ciudad, responsable) {
    this.codigo = codigo;
    this.ciudad = ciudad;
    this.responsable = responsable;
}
function Coche(marca, concesionario) {
    this.marca = marca;
    this.concesionario = concesionario;
}
let atocha = new Concesionario("281", "Madrid", "Andrea Rojo");
let mi_coche = new Coche("Ferrari", atocha);
console.log(mi_coche.concesionario.responsable); // Andrea Rojo
```
Accedemos primero al coche, luego al concesionario y finalmente al responsable.

## 6. Acceder a propiedades

**Punto:** `coche.marca`

**Corchetes:** `coche["marca"]`

Los corchetes son útiles si el nombre de la propiedad está en una variable:
```js
let propiedad = "marca";
console.log(coche[propiedad]);
```
Ojo: `coche[propiedad]` usa el contenido de la variable. `coche.propiedad` busca literalmente una propiedad llamada `propiedad`.

## 7. Agregar, modificar y eliminar
```js
coche.color = "rojo";       // agregar
coche.marca = "Kia";        // modificar
delete coche.modelo;        // eliminar
```
El operador correcto es `delete`, en minúsculas.

## 8. Recorrer objetos

### `for...in`
Recorre las claves enumerables.
```js
for (let clave in coche) {
    console.log(clave, coche[clave]); // clave y valor
}
```

### `Object.keys(obj)`
Devuelve un array con las claves.
```js
let claves = Object.keys(coche);
for (let i = 0; i < claves.length; i++) console.log(claves[i]);
```

### `Object.values(obj)`
Devuelve un array con los valores.
```js
let valores = Object.values(coche);
for (let i = 0; i < valores.length; i++) console.log(valores[i]);
```

### `Object.entries(obj)`
Devuelve un array de parejas `[clave, valor]`.
```js
let parejas = Object.entries(coche);
for (let i = 0; i < parejas.length; i++) {
    console.log(parejas[i][0], parejas[i][1]);
}
```
`[0]` es la clave y `[1]` es el valor.

## 9. Errores habituales
- Olvidar `new`: `let c = new Coche(...)`.
- No usar `this` para guardar las propiedades del objeto en el constructor.
- Olvidar las comas entre propiedades del objeto literal.
- Usar `obj.propiedad` cuando el nombre está en una variable: usar `obj[variable]`.
- Acceder mal a un objeto interno: `coche.concesionario.responsable`.
- Escribir `Delete`: debe ser `delete`.
- `for...in` recorre claves; para obtener valores se usa `objeto[clave]`.

## 10. Chuleta rápida
```js
// Literal
let persona = { nombre: "Ana", edad: 20,
    saludar: function () { console.log("Hola " + this.nombre); }
};

// Acceder
persona.nombre;
persona["nombre"];

// Añadir / modificar / eliminar
persona.ciudad = "Madrid";
persona.edad = 21;
delete persona.ciudad;

// Constructor
function Alumno(nombre, nota) {
    this.nombre = nombre;
    this.nota = nota;
}
let a1 = new Alumno("Ana", 8);

// Prototype
Alumno.prototype.curso = "DAW";

// Anidado
persona.direccion = { ciudad: "Madrid" };
console.log(persona.direccion.ciudad);

// Recorrer
for (let clave in persona) console.log(clave, persona[clave]);
Object.keys(persona);
Object.values(persona);
Object.entries(persona);
```

## Contenido del profesor y aclaraciones
El PDF incluye definición, `new Object()`, objeto literal, constructores, `new`, `this`, métodos, `prototype`, propiedades añadidas a instancias, objetos anidados, notación de punto y corchetes, agregar/modificar/eliminar y los cuatro recorridos indicados. Las aclaraciones anteriores explican la asignación correcta a `prototype` y la diferencia entre acceso con punto y corchetes. No se adelantan clases ni herencia avanzada.
