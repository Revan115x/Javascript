// 05. AÑADIR Y ELIMINAR ELEMENTOS

// push(): añade al FINAL y devuelve la nueva longitud.
let frutas = ['pera', 'manzana'];
let longitud = frutas.push('uva', 'kiwi');
console.log(frutas);   // pera,manzana,uva,kiwi
console.log(longitud); // 4

// pop(): elimina el ÚLTIMO y devuelve el elemento eliminado.
let ultimo = frutas.pop();
console.log(ultimo); // kiwi
console.log(frutas); // pera,manzana,uva

// unshift(): añade al PRINCIPIO y devuelve la nueva longitud.
longitud = frutas.unshift('naranja', 'limón');
console.log(frutas);   // naranja,limón,pera,manzana,uva
console.log(longitud); // 5

// shift(): elimina el PRIMERO y devuelve el elemento eliminado.
let primero = frutas.shift();
console.log(primero); // naranja
console.log(frutas);  // limón,pera,manzana,uva
