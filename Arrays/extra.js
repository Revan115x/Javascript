

let alumnos = [
    { nombre: "Ana", nota: 8.5, edad: 20 },
    { nombre: "Luis", nota: 4.5, edad: 22 },
    { nombre: "Marta", nota: 9, edad: 19 },
    { nombre: "Carlos", nota: 6, edad: 21 },
    { nombre: "Sonia", nota: 3.5, edad: 23 },
    { nombre: "Pedro", nota: 7, edad: 20 }
];

function f1() {

    let codigo = "";

    alumnos.forEach(function (alumno) {
        codigo += alumno.nombre + '<br>';
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f2() {

    let codigo = "";

    alumnos.forEach(function (alumno) {
        codigo += alumno.nombre + " : " + alumno.nota + '<br>';
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f3() {
    let codigo = "";

    alumnos.forEach(function (alumno, indice) {
        codigo += indice + ": " + alumno.nombre + "<br>";
    });

    document.getElementById("resultado").innerHTML = codigo;

}

function f4() {
    let codigo = "";

    let nombres = alumnos.map(function (alumno) {
        return alumno.nombre;
    });

    document.getElementById("resultado").innerHTML = nombres;
}

function f5() {
    let codigo = "";

    alumnos.map(function (alumno) {
        codigo += alumno.nombre + " : " + (alumno.nota + 1) + "<br>";
    });

    document.getElementById("resultado").innerHTML = codigo;
}

function f6() {
    let codigo = "";

    let resultado = alumnos.map(function (alumno) {

        if (alumno.nota >= 5) {
            return {
                nombre: alumno.nombre,
                resultado: "Aprobado"
            };
        } else {
            return {
                nombre: alumno.nombre,
                resultado: "Suspenso"
            };
        }

    });

    resultado.map(function (alumno) {
        codigo += alumno.nombre + " : " + alumno.resultado + "<br>";
    });

    document.getElementById("resultado").innerHTML = codigo;
}

function f7() {
    let codigo = "";

    let resultado = alumnos.map(function (alumno) {

        if (alumno.nota >= 5)
            codigo += alumno.nombre + " : " + alumno.nota + "<br>";
    });

    document.getElementById("resultado").innerHTML = codigo;
}


function f8() {
    let codigo = "";

    let resultado = alumnos.map(function (alumno) {

        if (alumno.nota >= 6 || alumno.nota <= 9) {
            codigo += alumno.nombre + " : " + alumno.nota + "<br>";
        }
    });

    document.getElementById("resultado").innerHTML = codigo;
}
function f9() {

}
function f10() {
    let codigo = "";

    let suspenso = alumnos.find(function (alumno) {
        return alumno.nota < 5;
    });
    
    document.getElementById("resultado").innerHTML = suspenso.nombre;
}
function f11() {

}
function f12() {

}
function f13() {

}