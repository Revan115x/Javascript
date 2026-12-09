let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// Sumar todas las notas. El acumulador empieza en 0.
let suma = alumnos.reduce(function(acumulador, alumno) {
    return acumulador + alumno.nota;
}, 0);
console.log(suma); // 38.5

// Calcular la media.
let media = alumnos.reduce(function(acumulador, alumno) {
    return acumulador + alumno.nota;
}, 0) / alumnos.length;
console.log(media);

// Contar los alumnos aprobados.
let cantidadAprobados = alumnos.reduce(function(acumulador, alumno) {
    if (alumno.nota >= 5) {
        return acumulador + 1;
    } else {
        return acumulador;
    }
}, 0);
console.log(cantidadAprobados); // 4
