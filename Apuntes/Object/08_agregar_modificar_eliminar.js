// =====================================================
// 08 - AGREGAR, MODIFICAR Y ELIMINAR PROPIEDADES
// =====================================================

let mi_coche = {
  marca: 'Ferrari',
  modelo: 'Scaglietti'
};

// --- AGREGAR: asignar a una propiedad que no existe ---
mi_coche.puertas = 5;
mi_coche['color'] = 'rojo';       // también con corchetes
console.log(mi_coche);
// { marca: 'Ferrari', modelo: 'Scaglietti', puertas: 5, color: 'rojo' }

// --- MODIFICAR: asignar a una propiedad que ya existe ---
// (la misma sintaxis sirve para agregar y para modificar)
mi_coche.marca = 'Kia Stonic';
console.log(mi_coche.marca);      // Kia Stonic

// Modificar usando el valor anterior
mi_coche.puertas = mi_coche.puertas - 1;
console.log(mi_coche.puertas);    // 4

// --- ELIMINAR: operador delete ---
// ERRATA del PDF: se escribe "delete" en MINÚSCULAS ("Delete" da error).
delete mi_coche.color;
console.log(mi_coche.color);      // undefined
console.log(mi_coche);
// { marca: 'Kia Stonic', modelo: 'Scaglietti', puertas: 4 }

// delete devuelve true si pudo borrar
console.log(delete mi_coche.puertas);   // true

// --- Comprobar antes de borrar o usar ---
if ('modelo' in mi_coche) {
  console.log('El coche tiene modelo: ' + mi_coche.modelo);   // El coche tiene modelo: Scaglietti
}

// -----------------------------------------------------
// DIFERENCIA: poner undefined NO es lo mismo que delete
// -----------------------------------------------------
let o = { a: 1, b: 2 };
o.a = undefined;       // la clave sigue existiendo, con valor undefined
delete o.b;            // la clave desaparece
console.log('a' in o); // true
console.log('b' in o); // false
