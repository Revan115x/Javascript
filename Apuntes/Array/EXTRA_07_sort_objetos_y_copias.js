let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// Ordenar alumnos por nota de mayor a menor.
// sort modifica el array original.
alumnos.sort(function(a, b) {
    return b.nota - a.nota;
});
console.log(alumnos);

// Ordenar alfabéticamente por nombre.
alumnos.sort(function(a, b) {
    return a.nombre.localeCompare(b.nombre);
});
console.log(alumnos);

// Para conservar el orden original, primero hacemos una copia.
let ordenadosPorNota = [...alumnos];
ordenadosPorNota.sort(function(a, b) {
    return b.nota - a.nota;
});
console.log(ordenadosPorNota);
