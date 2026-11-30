// 02. TIPOS DE DATOS Y RECORRIDO CON forEach()

// Un mismo array puede contener distintos tipos.
const datos = [5, 'patata', true];

for (let i = 0; i < datos.length; i++) {
    console.log(i + ' tipo ' + typeof datos[i]);
}
// Resultado:
// 0 tipo number
// 1 tipo string
// 2 tipo boolean

// forEach: ejecuta una función por cada elemento.
const vocales = ['a', 'e', 'i', 'o', 'u'];

// Podemos recibir valor, índice y array.
vocales.forEach(function(valor, indice, array) {
    console.log(indice + ' - ' + valor);
});
// Resultado:
// 0 - a
// 1 - e
// 2 - i
// 3 - o
// 4 - u

// Si solo necesitamos el valor, basta con un parámetro.
vocales.forEach(function(valor) {
    console.log(valor);
});

// Ejemplo parecido al del profesor: construir texto para innerHTML.
let texto = '';

function imprimir(valor) {
    texto += valor + '<br>';
}

vocales.forEach(imprimir);

// En una página HTML que tenga <div id="demo"></div>:
// document.getElementById('demo').innerHTML = texto;
