// 07. SLICE Y SPLICE: NO CONFUNDIRLOS

// slice(inicio, fin): copia una parte; fin NO está incluido.
// No modifica el array original.
const letras = ['a', 'b', 'c', 'd', 'e', 'f'];
const parte = letras.slice(2, 5);
console.log(parte);  // c,d,e
console.log(letras); // a,b,c,d,e,f

// Si omitimos fin, copia hasta el final.
console.log(letras.slice(3)); // d,e,f

// splice(inicio, cantidadEliminar, elementos...)
// SÍ modifica el array original.

// Eliminar 2 elementos desde el índice 1.
const vocales1 = ['a', 'e', 'i', 'o', 'u'];
const eliminadas = vocales1.splice(1, 2);
console.log(eliminadas); // e,i
console.log(vocales1);   // a,o,u

// Insertar: cantidad a eliminar = 0.
const vocales2 = ['a', 'e', 'o', 'u'];
vocales2.splice(2, 0, 'i');
console.log(vocales2); // a,e,i,o,u

// Sustituir: elimina 2 desde índice 3 e inserta x e y.
const vocales3 = ['a', 'e', 'i', 'o', 'u'];
const sustituidas = vocales3.splice(3, 2, 'x', 'y');
console.log(sustituidas); // o,u
console.log(vocales3);    // a,e,i,x,y
