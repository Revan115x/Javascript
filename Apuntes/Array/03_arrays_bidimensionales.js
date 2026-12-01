// 03. ARRAYS MULTIDIMENSIONALES / BIDIMENSIONALES

// Una tabla puede ser un array que contiene otros arrays.
const tabla = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Acceder a una posición: primero fila y después columna.
console.log(tabla[0][0]); // 1
console.log(tabla[1][2]); // 6
console.log(tabla[2][1]); // 8

// Recorrer todas las filas y columnas.
for (let i = 0; i < tabla.length; i++) {
    for (let j = 0; j < tabla[i].length; j++) {
        console.log('Fila ' + i + ', columna ' + j + ': ' + tabla[i][j]);
    }
}

// Crear una tabla vacía de 3 filas y 5 columnas.
const fil = 3;
const col = 5;
const tablaNumeros = new Array(fil);

for (let i = 0; i < fil; i++) {
    tablaNumeros[i] = new Array(col);
}

// Cargar números del 1 al 15.
let n = 1;
for (let i = 0; i < fil; i++) {
    for (let j = 0; j < col; j++) {
        tablaNumeros[i][j] = n;
        n++;
    }
}

// Mostrar el contenido en consola.
for (let i = 0; i < fil; i++) {
    console.log(tablaNumeros[i].join(' | '));
}
// Resultado:
// 1 | 2 | 3 | 4 | 5
// 6 | 7 | 8 | 9 | 10
// 11 | 12 | 13 | 14 | 15
