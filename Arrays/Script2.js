function cargar() {

    /* GUARDO LOS DATOS DE LOS SELECT */
    let filas = parseInt(document.getElementById("id1").value);
    let columnas = parseInt(document.getElementById("id2").value);

    /* DATOS DE LOS RADIOS (DEVUELVE UN ARRAY)*/
    let eleccion = document.getElementsByName("eleccion");

    /* RECORRO EL ARRAY PARA SABER QUE RADIO SELECCIONADO */
    for (let i = 0; i < eleccion.length; i++) {
        /* EL QUE ESTE SELECCIONADO GUARDO SU VALOR QUE TIENE SU VALUE EN TIPO */
        if (eleccion[i].checked) {
            tipo = parseInt(eleccion[i].value);
            break;
        }
    }

    let ArrayFilas = [];
    let num = 0;

    /* RECORREMOS LA CANTIDAD DE FILAS */
    for (let i = 0; i < filas; i++) {

        let ArrayColumnas = [];

        /* RECORREMOS LAS COLUMNAS */
        for (let j = 0; j < columnas; j++) {

            /* SEGUN SU TIPO HACE UNA DISTINTA OPERACION */
            if (tipo == 1) {
                num = num + 1;
            } else if (tipo == 2) {
                num = num + 2
            } else if (tipo == 3) {
                num = num + 3
            }

            /* GUARDAMOS EL VALOR EN EL ARRAY DE COLUMNAS */
            ArrayColumnas.push(num);
        }

        /* Y GUARDAMOS EL ARRAY DENTRO DE EL ARRAY PRINCIPAL */
        ArrayFilas.push(ArrayColumnas);
    }

    /* MOSTRAMOS LA TABLA CON LOS DATOS */

    let codigo = "<table>";

    codigo += "<tr>";

    /* AHORA MUESTRO LOS DATOS QUE TENGO EN EL ARRAY EN LA TABKA */

    for (let i = 0; i < ArrayFilas.length; i++) {

        for (let j = 0; j < ArrayFilas[i].length; j++) {
            codigo += "<td>";
            codigo += ArrayFilas[i][j];
            codigo += "</td>";
        }

        codigo += "</tr>";
    }

    codigo += "</table>";

    document.getElementById("div1").innerHTML = codigo;

}