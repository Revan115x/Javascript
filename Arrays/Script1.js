const array = [1, 3, 2, 4, 5, 8, 7, 6, 9, 10];
function mostrar() {
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function añadirDelante() {
    let añadir = array.unshift(11);
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function añadirDetras() {
    let añadir = array.push(20);
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function Buscar() {
    let num = Number(prompt("DIME QUE NUMERO DESEAS BUSCAR"))
    posicion = array.indexOf(num)
    if (posicion >= 0) {
        td = document.getElementsByTagName("td")[posicion]
        td.style.backgroundColor = "#3eff09";
    } else {
        alert("No existe");
    }
}

function borrarPrimero() {
    let elimina = array.shift()
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function borrarUltimo() {
    let elimina = array.pop()
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function ordenarCreciente() {
    array.sort(function (a, b) {
        return a - b;
    })
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}

function ordenarDescreciente() {
    array.reverse(function (a, b) {
        return b - a;
    });
    codigo = "<table><tr>";
    for (i = 0; i < array.length; i++) {
        codigo += "<td>" + array[i] + "</td>";
    }
    codigo += "</tr></table>"
    document.getElementById("div1").innerHTML = codigo;
}