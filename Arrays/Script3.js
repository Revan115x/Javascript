function mostrar() {
    let numSalas = prompt("¿Cuántas salas de cine quieres?");

    // array para las salas
    let salas = [];


    // recorremos las salas
    for (let i = 0; i < numSalas; i++) {
        let sala = [];

        // cada sala tendra un valor por dia
        for (let j = 0; j < 5; j++) {
            num = Math.floor(Math.random() * 100) + 1;
            
            // guardamos el valor generado
            sala.push(num);
        }

        // guardamos la sala en salas
        salas.push(sala);
    }

    let codigo = "<table>";
    let total = 0;

    for (let i = 0; i < salas.length; i++) {
        codigo += "<tr>";
        codigo += "<tr>";
        codigo += "<td></td>";
        codigo += "<td>Lunes</td>";
        codigo += "<td>Martes</td>";
        codigo += "<td>Miercoles</td>";
        codigo += "<td>Jueves</td>";
        codigo += "<td>Viernes</td>";
        codigo += "<td>Total</td>";
        codigo += "</tr>";

        codigo += "<tr>";
        codigo += "<td>Sala " + (i + 1) + "</td>";

        for (let j = 0; j < salas[i].length; j++) {
            codigo += "<td>";
            codigo += salas[i][j];
            total = salas[i][j] + total;
            codigo += "</td>";
        }
        codigo += "<td>"
        codigo += total
        codigo += "</td>"

        codigo += "</tr>";
        total = 0;
    }

    codigo += "</table>";

    document.getElementById("div1").innerHTML = codigo;
}
