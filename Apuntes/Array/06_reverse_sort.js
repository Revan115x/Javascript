// 06. INVERTIR Y ORDENAR ARRAYS

// reverse(): invierte el orden y modifica el array original.
const vocales = ['a', 'e', 'i', 'o', 'u'];
vocales.reverse();
console.log(vocales); // u,o,i,e,a

// sort(): orden alfanumérico por defecto.
const letras = ['e', 'a', 'u', 'b', 'i'];
letras.sort();
console.log(letras); // a,b,e,i,u

// IMPORTANTE: sort() sin función no ordena números numéricamente.
const numerosTexto = [1, 22, 100, 300, 45, 33];
numerosTexto.sort();
console.log(numerosTexto); // 1,100,22,300,33,45

// Orden numérico ascendente: a - b.
const ascendente = [1, 22, 100, 300, 45, 33];
ascendente.sort(function(a, b) {
    return a - b;
});
console.log(ascendente); // 1,22,33,45,100,300

// Orden numérico descendente: b - a.
const descendente = [1, 22, 100, 300, 45, 33];
descendente.sort(function(a, b) {
    return b - a;
});
console.log(descendente); // 300,100,45,33,22,1
