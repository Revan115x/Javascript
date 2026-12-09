let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// some: ¿hay al menos un alumno suspenso?
let haySuspensos = alumnos.some(function(alumno) {
    return alumno.nota < 5;
});
console.log(haySuspensos); // true

// some: ¿hay alguien con más de 22 años?
let hayMayores = alumnos.some(function(alumno) {
    return alumno.edad > 22;
});
console.log(hayMayores); // true

// every: ¿han aprobado todos?
let todosAprobados = alumnos.every(function(alumno) {
    return alumno.nota >= 5;
});
console.log(todosAprobados); // false

// every: ¿todos tienen al menos 18 años?
let todosMayores = alumnos.every(function(alumno) {
    return alumno.edad >= 18;
});
console.log(todosMayores); // true
