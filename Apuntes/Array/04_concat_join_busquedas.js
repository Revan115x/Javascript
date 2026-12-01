// 04. CONCAT, JOIN, INDEXOF Y LASTINDEXOF

const vocales = ['a', 'e', 'i', 'o', 'u'];
const letras = ['a', 'b', 'c'];

// concat(): une arrays y devuelve uno nuevo.
const todas = vocales.concat(letras);
console.log(todas);   // a,e,i,o,u,a,b,c
console.log(vocales); // a,e,i,o,u (no cambia)

// join(): convierte los elementos en una cadena con separador.
console.log(vocales.join(' * ')); // a * e * i * o * u
console.log(vocales.join('-'));   // a-e-i-o-u

// indexOf(): busca desde la izquierda. Si no existe, devuelve -1.
console.log(vocales.indexOf('o')); // 3
console.log(vocales.indexOf('x')); // -1

// Segundo parámetro: índice desde el que empezar a buscar.
console.log(vocales.indexOf('o', 4)); // -1

// lastIndexOf(): busca desde la derecha.
const repetidas = ['a', 'e', 'a', 'o', 'a'];
console.log(repetidas.lastIndexOf('a')); // 4
console.log(repetidas.lastIndexOf('e')); // 1
console.log(repetidas.lastIndexOf('x')); // -1
