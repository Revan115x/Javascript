// =====================================================
// 02 - CREAR UN OBJETO CON UN LITERAL { ... }
// =====================================================
// Es la forma MÁS SIMPLE y la que más se usa cuando
// solo necesitas UN objeto concreto.
// Sintaxis:  clave: valor,  separadas por comas.

let mi_coche = {
  marca: 'Ferrari',
  modelo: 'Scaglietti',
  anyo: 2020,
  revisiones: 3,
  revisar: function () { this.revisiones++; }   // método
};                                               // <- punto y coma al final

console.log(mi_coche.marca + ' ' + mi_coche.modelo);  // Ferrari Scaglietti

mi_coche.revisar();
console.log(mi_coche.revisiones);                      // 4

// -----------------------------------------------------
// ERROR TÍPICO: en un literal se usa ":" y "," (no "=" ni ";")
// -----------------------------------------------------
// let mal = { marca = 'Seat'; modelo = 'Leon' };   // ¡ERROR de sintaxis!
let bien = { marca: 'Seat', modelo: 'Leon' };       // correcto
console.log(bien);                                  // { marca: 'Seat', modelo: 'Leon' }

// -----------------------------------------------------
// AMPLIACIÓN (no está en el PDF, es solo otra forma de escribir lo mismo)
// Forma abreviada de método dentro de un literal:
// -----------------------------------------------------
let otro_coche = {
  marca: 'Kia',
  revisiones: 0,
  revisar() { this.revisiones++; }    // equivale a revisar: function(){...}
};
otro_coche.revisar();
console.log(otro_coche.revisiones);   // 1

// -----------------------------------------------------
// Objeto vacío al que luego añadimos cosas
// -----------------------------------------------------
let vacio = {};
vacio.nombre = 'Ana';
console.log(vacio);                   // { nombre: 'Ana' }
