let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// Obtener un array nuevo con los nombres.
let nombres = alumnos.map(function(alumno) {
    return alumno.nombre;
});
console.log(nombres);

// Obtener las notas incrementadas en un punto.
let nuevasNotas = alumnos.map(function(alumno) {
    return alumno.nota + 1;
});
console.log(nuevasNotas);

// Crear objetos nuevos con solamente nombre y aprobado.
let resumen = alumnos.map(function(alumno) {
    return {
        nombre: alumno.nombre,
        aprobado: alumno.nota >= 5
    };
});
console.log(resumen);
