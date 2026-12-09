let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// 1. filter: quedarse con los alumnos aprobados.
// 2. map: obtener solamente sus nombres.
// 3. sort: ordenarlos alfabéticamente.
let resultado = alumnos
    .filter(function(alumno) {
        return alumno.nota >= 5;
    })
    .map(function(alumno) {
        return alumno.nombre;
    })
    .sort();

console.log(resultado);
// ["Ana", "Carlos", "Marta", "Pedro"]
