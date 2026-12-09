let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// Seleccionar alumnos aprobados.
let aprobados = alumnos.filter(function(alumno) {
    return alumno.nota >= 5;
});
console.log(aprobados);

// Seleccionar alumnos mayores de 20 años.
let mayores = alumnos.filter(function(alumno) {
    return alumno.edad > 20;
});
console.log(mayores);

// Seleccionar notas entre 6 y 9, ambos incluidos.
let seleccion = alumnos.filter(function(alumno) {
    return alumno.nota >= 6 && alumno.nota <= 9;
});
console.log(seleccion);
