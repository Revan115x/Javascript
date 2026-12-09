let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

// Buscar un alumno por su nombre.
let encontrado = alumnos.find(function(alumno) {
    return alumno.nombre === "Carlos";
});
console.log(encontrado);

// Buscar el primer alumno suspenso.
let suspenso = alumnos.find(function(alumno) {
    return alumno.nota < 5;
});
console.log(suspenso);

// find devuelve undefined si no encuentra coincidencias.
let noExiste = alumnos.find(function(alumno) {
    return alumno.nombre === "Juan";
});

if (noExiste !== undefined) {
    console.log("Alumno encontrado");
} else {
    console.log("El alumno no existe");
}
