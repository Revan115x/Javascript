// =====================================================
// 07 - ACCEDER A LAS PROPIEDADES: PUNTO Y CORCHETES
// =====================================================

let mi_coche = {
  marca: 'Ferrari',
  modelo: 'Scaglietti',
  anyo: 2020,
  'numero de serie': 'AB-123'     // clave con espacio: va entre comillas
};

// --- Notación de punto (la más cómoda) ---
console.log(mi_coche.marca);        // Ferrari

// --- Notación de corchetes (clave entre comillas) ---
console.log(mi_coche['marca']);     // Ferrari

// --- Cuándo es OBLIGATORIO usar corchetes ---

// 1) Cuando el nombre de la propiedad está guardado en una VARIABLE
let propiedad = 'modelo';
console.log(mi_coche[propiedad]);   // Scaglietti
console.log(mi_coche.propiedad);    // undefined  <- ERROR TÍPICO: busca una clave llamada "propiedad"

// 2) Cuando la clave tiene espacios o guiones
console.log(mi_coche['numero de serie']);   // AB-123
// console.log(mi_coche.numero de serie);   // ¡ERROR de sintaxis!

// 3) Cuando el nombre se calcula o viene de un bucle
let nombres = ['marca', 'modelo', 'anyo'];
for (let i = 0; i < nombres.length; i++) {
  console.log(nombres[i] + ': ' + mi_coche[nombres[i]]);
}
// marca: Ferrari
// modelo: Scaglietti
// anyo: 2020

// --- Propiedad que NO existe ---
console.log(mi_coche.color);        // undefined (no da error, devuelve undefined)

// --- Comprobar si una propiedad existe ---
console.log('marca' in mi_coche);   // true
console.log('color' in mi_coche);   // false
