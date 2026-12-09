let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// forEach ejecuta esta función una vez por cada alumno.
alumnos.forEach(function(alumno) {
    console.log(alumno.nombre);
});

// El segundo parámetro es el índice.
alumnos.forEach(function(alumno, indice) {
    console.log(indice + ": " + alumno.nombre + " - " + alumno.nota);
});

// También podemos utilizar el tercer parámetro: el array completo.
alumnos.forEach(function(alumno, indice, arrayCompleto) {
    console.log("Posición " + indice + " de " + arrayCompleto.length);
});

// forEach no devuelve un nuevo array. Su resultado es undefined.
let resultado = alumnos.forEach(function(alumno) {
    console.log(alumno.nombre);
});
console.log(resultado); // undefined
