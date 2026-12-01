// 09. EJERCICIOS DE PRÁCTICA
// Intenta resolverlos primero sin mirar las soluciones.

// EJERCICIO 1
// Crea un array con 5 nombres y muestra cada nombre usando un for.

// EJERCICIO 2
// Crea un array de números. Muestra su longitud y el último elemento.
// Pista: el último índice es length - 1.

// EJERCICIO 3
// Añade un elemento al final y otro al principio.
// Comprueba la nueva longitud.

// EJERCICIO 4
// Busca un nombre con indexOf() y muestra un mensaje si devuelve -1.

// EJERCICIO 5
// Ordena estos números de menor a mayor:
// [34, 5, 100, 12, 2]

// EJERCICIO 6
// De un array de nombres, crea otro array con algunos elementos usando slice().

// EJERCICIO 7
// Elimina el segundo y tercer elemento con splice().
// Muestra tanto los elementos eliminados como el array resultante.

// EJERCICIO 8
// Crea una matriz de 2 filas y 3 columnas.
// Rellénala con números y recórrela con dos bucles for.

// ------------------------------------------------------------
// SOLUCIONES DE REFERENCIA (consulta después de intentarlo)
// ------------------------------------------------------------

// Solución 1
const nombres = ['Ana', 'Luis', 'Eva', 'Pablo', 'Marta'];
for (let i = 0; i < nombres.length; i++) {
    console.log(nombres[i]);
}

// Solución 2
const numeros = [10, 20, 30, 40];
console.log(numeros.length); // 4
console.log(numeros[numeros.length - 1]); // 40

// Solución 3
numeros.push(50);
numeros.unshift(0);
console.log(numeros); // 0,10,20,30,40,50

// Solución 4
const posicion = nombres.indexOf('Eva');
if (posicion == -1) {
    console.log('No existe');
} else {
    console.log('Está en el índice ' + posicion);
}

// Solución 5
const ordenar = [34, 5, 100, 12, 2];
ordenar.sort(function(a, b) {
    return a - b;
});
console.log(ordenar); // 2,5,12,34,100

// Solución 6
const copiaParcial = nombres.slice(1, 4);
console.log(copiaParcial); // Luis,Eva,Pablo

// Solución 7
const colores = ['rojo', 'verde', 'azul', 'amarillo'];
const quitados = colores.splice(1, 2);
console.log(quitados); // verde,azul
console.log(colores);  // rojo,amarillo

// Solución 8
const matriz = [
    [1, 2, 3],
    [4, 5, 6]
];

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        console.log(matriz[i][j]);
    }
}
