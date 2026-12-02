// =====================================================
// 01 - CREAR UN OBJETO CON new Object()
// =====================================================
// Es la primera forma que explica el profesor:
// se crea un objeto vacío y luego se le van añadiendo
// propiedades y métodos uno a uno.

let mi_coche = new Object();       // objeto vacío

// --- Propiedades (datos) ---
mi_coche.marca = 'Ferrari';
mi_coche.modelo = 'Scaglietti';
mi_coche.anyo = 2020;
mi_coche.revisiones = 3;

// --- Método (una propiedad cuyo valor es una función) ---
// Recomendado: usar "this" para referirse al propio objeto.
// (El PDF usa mi_coche.revisiones++, que también funciona,
//  pero "this" es más correcto porque no depende del nombre de la variable.)
mi_coche.revisar = function () {
  this.revisiones++;
};

console.log(mi_coche.marca);       // Ferrari
console.log(mi_coche.revisiones);  // 3

mi_coche.revisar();                // llamamos al método
console.log(mi_coche.revisiones);  // 4  (ahora revisiones es 4)

// Se puede ver el objeto completo con console.log
console.log(mi_coche);
// { marca: 'Ferrari', modelo: 'Scaglietti', anyo: 2020, revisiones: 4, revisar: [Function (anonymous)] }
// (según el programa, la consola puede mostrarlo en varias líneas; el contenido es el mismo)

// -----------------------------------------------------
// OJO: new Object() y {} son equivalentes.
// -----------------------------------------------------
let a = new Object();
let b = {};
console.log(typeof a, typeof b);   // object object
