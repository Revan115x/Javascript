// 01. CREAR ARRAYS, ACCEDER A ELEMENTOS Y UTILIZAR LENGTH

// Forma literal: la más sencilla y utilizada.
const vocales = ['a', 'e', 'i', 'o', 'u'];
const numeros = [10, 20, 35];
const vacio = [];

// Acceder a elementos: recuerda que el primer índice es 0.
console.log(vocales[0]); // a
console.log(vocales[3]); // o

// Modificar un elemento.
vocales[0] = 'A';
console.log(vocales); // A,e,i,o,u

// Consultar la longitud.
console.log(vocales.length); // 5

// Recorrer sin salirnos de los índices.
for (let i = 0; i < vocales.length; i++) {
    console.log(i + ': ' + vocales[i]);
}
// Resultado:
// 0: A
// 1: e
// 2: i
// 3: o
// 4: u

// Array vacío que se rellena en posiciones concretas.
let letras = [];
letras[2] = 'c';
letras[4] = 'e';

console.log(letras.length); // 5
console.log(letras[0]);     // undefined
console.log(letras[2]);     // c

// Constructor Array, como aparece en los apuntes.
const otrosNumeros = new Array(10, 20, 35);
const tresHuecos = new Array(3);
console.log(otrosNumeros); // [10, 20, 35]
console.log(tresHuecos.length); // 3

// Reducir length elimina los elementos que quedan fuera.
let nombres = ['Ana', 'Luis', 'Eva', 'Pablo'];
nombres.length = 2;
console.log(nombres); // ['Ana', 'Luis']
