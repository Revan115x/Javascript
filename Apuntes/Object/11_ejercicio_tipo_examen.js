// =====================================================
// 11 - EJERCICIO TIPO EXAMEN (resuelto paso a paso)
// =====================================================
// ENUNCIADO:
//  1) Crea un constructor Alumno(nombre, edad, notas) con un método media()
//     que devuelva la nota media (notas es un array de números).
//  2) Crea 3 alumnos y guárdalos en un array.
//  3) Añade con prototype un método estaAprobado() (media >= 5).
//  4) Recorre el array y muestra "nombre: media (Aprobado/Suspenso)".
//  5) Añade a un alumno la propiedad "curso" y elimina la propiedad "edad" de otro.
//  6) Recorre un alumno con for...in mostrando todas sus propiedades de datos.

// ---------- 1) Constructor ----------
function Alumno(nombre_in, edad_in, notas_in) {
  this.nombre = nombre_in;
  this.edad = edad_in;
  this.notas = notas_in;

  this.media = function () {
    let suma = 0;
    for (let i = 0; i < this.notas.length; i++) {
      suma += this.notas[i];
    }
    return suma / this.notas.length;
  };
}

// ---------- 2) Crear alumnos y guardarlos en un array ----------
const alumnos = [
  new Alumno('Ana', 19, [7, 8, 9]),
  new Alumno('Luis', 20, [4, 3, 6]),
  new Alumno('Marta', 18, [5, 5, 5])
];

// ---------- 3) Método con prototype ----------
Alumno.prototype.estaAprobado = function () {
  return this.media() >= 5;
};

// ---------- 4) Recorrer el array de objetos ----------
for (let i = 0; i < alumnos.length; i++) {
  const al = alumnos[i];
  const estado = al.estaAprobado() ? 'Aprobado' : 'Suspenso';
  console.log(al.nombre + ': ' + al.media() + ' (' + estado + ')');
}
// Ana: 8 (Aprobado)
// Luis: 4.333333333333333 (Suspenso)
// Marta: 5 (Aprobado)

// Con toFixed(2) para redondear a 2 decimales (devuelve texto)
console.log(alumnos[1].media().toFixed(2));   // 4.33

// ---------- 5) Añadir y eliminar propiedades ----------
alumnos[0].curso = 'DAW2';
delete alumnos[1].edad;
console.log(alumnos[0].curso);    // DAW2
console.log(alumnos[1].edad);     // undefined

// ---------- 6) Recorrer un objeto con for...in ----------
// (filtramos las funciones para mostrar solo los datos)
for (const key in alumnos[2]) {
  if (typeof alumnos[2][key] !== 'function') {
    console.log(key + ': ' + alumnos[2][key]);
  }
}
// nombre: Marta
// edad: 18
// notas: 5,5,5

// ---------- Extra típico: buscar y contar ----------
let aprobados = 0;
for (const al of alumnos) {
  if (al.estaAprobado()) aprobados++;
}
console.log('Aprobados: ' + aprobados);   // Aprobados: 2

// Alumno con mejor media
let mejor = alumnos[0];
for (const al of alumnos) {
  if (al.media() > mejor.media()) mejor = al;
}
console.log('Mejor: ' + mejor.nombre);    // Mejor: Ana
