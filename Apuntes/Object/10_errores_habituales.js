// =====================================================
// 10 - ERRORES HABITUALES CON OBJETOS
// =====================================================
'use strict';   // modo estricto: hace que algunos errores "silenciosos" salten

function Coche(marca_in) {
  this.marca = marca_in;
}

// -----------------------------------------------------
// ERROR 1: olvidar "new" al crear un objeto con constructor
// -----------------------------------------------------
try {
  let malo = Coche('Seat');      // SIN new -> "this" no apunta a un objeto nuevo
} catch (e) {
  console.log('Error 1:', e.name);   // Error 1: TypeError
}
let bueno = new Coche('Seat');       // CON new
console.log(bueno.marca);            // Seat

// -----------------------------------------------------
// ERROR 2: propiedad en variable con notación de punto
// -----------------------------------------------------
let p = 'marca';
console.log(bueno.p);     // undefined  (busca la clave "p")
console.log(bueno[p]);    // Seat       (correcto)

// -----------------------------------------------------
// ERROR 3: olvidar los paréntesis al llamar a un método
// -----------------------------------------------------
let coche = { revisiones: 0, revisar: function () { this.revisiones++; } };
coche.revisar;            // NO hace nada (solo nombra la función)
console.log(coche.revisiones);  // 0
coche.revisar();          // ahora sí
console.log(coche.revisiones);  // 1

// -----------------------------------------------------
// ERROR 4: usar la variable en vez de "this" dentro del método
// -----------------------------------------------------
// Funciona mientras la variable se llame igual, pero NO sirve en un constructor
// (donde hay muchos objetos). Usa siempre this.

// -----------------------------------------------------
// ERROR 5: "perder" this al sacar el método del objeto
// -----------------------------------------------------
let suelta = coche.revisar;      // copiamos la función, ya sin el objeto
try {
  suelta();                      // this ya no es "coche"
} catch (e) {
  console.log('Error 5:', e.name);   // Error 5: TypeError
}

// -----------------------------------------------------
// ERROR 6: comparar objetos con == o ===
// -----------------------------------------------------
let x = { a: 1 };
let y = { a: 1 };
console.log(x === y);                          // false (son objetos distintos)
console.log(x.a === y.a);                      // true  (compara los valores)
console.log(JSON.stringify(x) === JSON.stringify(y)); // true (truco rápido)

// -----------------------------------------------------
// ERROR 7: creer que "copiar" un objeto lo duplica
// -----------------------------------------------------
let original = { nombre: 'Ana' };
let copia = original;            // NO es una copia: es la MISMA referencia
copia.nombre = 'Luis';
console.log(original.nombre);    // Luis  (¡cambió el original!)

let copia_real = { ...original };      // copia superficial (ampliación)
copia_real.nombre = 'Marta';
console.log(original.nombre);    // Luis  (ahora no cambia)

// -----------------------------------------------------
// ERROR 8: "Delete" con mayúscula, o punto y coma/igual dentro del literal
// -----------------------------------------------------
// Delete coche.revisiones;   // ¡ERROR! es delete (minúscula)
// let o = { a = 1 };         // ¡ERROR! dentro de {} se usa ":" no "="

// -----------------------------------------------------
// ERROR 9: usar una función flecha como método y esperar this
// -----------------------------------------------------
// (Ampliación mínima, por si la ves en ejemplos de Internet)
let con_flecha = {
  n: 5,
  mal: () => typeof this,       // en una flecha, "this" NO es el objeto
  bien: function () { return this.n; }
};
console.log(con_flecha.bien());  // 5
console.log(con_flecha.mal());   // object  (this es otra cosa; no vale para leer this.n)
