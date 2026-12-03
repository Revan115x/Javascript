// =====================================================
// 01 - REPASO DE CONTROLES DE FORMULARIO Y ACCESO DESDE JAVASCRIPT
// =====================================================
// CÓMO PROBARLO: crea un index.html, pega dentro del <body> el HTML de abajo y
// añade al final del <body>:  <script src="01_controles_y_acceso.js"></script>
// Abre la consola (F12) para ver los console.log.
//
/* ===== HTML NECESARIO =====
<form name="registro">
  Nombre: <input type="text" name="nombre" id="idnombre" value="Ana" size="20" maxlength="30"><br><br>
  Contraseña: <input type="password" name="clave" id="idclave" value="1234"><br><br>
  Comentarios: <textarea name="coment" id="idcoment" rows="3" cols="30">Texto por defecto</textarea><br><br>
  <input type="hidden" name="oculto" id="idoculto" value="usuario-77">
  País:
  <select name="pais" id="idpais">
    <option value="es" selected>España</option>
    <option value="fr">Francia</option>
    <option value="pt">Portugal</option>
  </select><br><br>
  Sexo:
  <input type="radio" name="sexo" value="h" checked>Hombre
  <input type="radio" name="sexo" value="m">Mujer<br><br>
  <input type="checkbox" name="acepto" id="idacepto" value="si" checked>Acepto
  <input type="checkbox" name="news" id="idnews">Newsletter<br><br>
  <input type="submit" value="ENVIAR">
  <input type="reset" value="BORRAR">
  <input type="button" value="MODIFICAR" onclick="modificar()">
</form>
===== FIN HTML ===== */

function mostrar() {
  // ---------- Forma 1: a través del NAME ----------
  // document.nombre_formulario.nombre_del_campo.propiedad
  console.log(document.registro.nombre.value);          // Ana
  console.log(document.registro.clave.value);           // 1234
  console.log(document.registro.coment.value);          // Texto por defecto
  console.log(document.registro.oculto.value);          // usuario-77   (el campo oculto también se lee)
  console.log(document.registro.pais.value);            // es          (value de la opción seleccionada)

  // ---------- Forma 2: a través del ID ----------
  // document.getElementById("identificador").propiedad
  console.log(document.getElementById('idnombre').value);   // Ana

  // ---------- value.length: longitud del texto ----------
  console.log(document.registro.nombre.value.length);       // 3
  console.log(document.getElementById('idcoment').value.length);   // 17

  // ---------- checked: checkbox y radio (true / false) ----------
  console.log(document.getElementById('idacepto').checked); // true
  console.log(document.getElementById('idnews').checked);   // false

  // ---------- Los radios comparten name: hay que recorrerlos (ver 06_radio.js) ----------
  console.log(document.getElementsByName('sexo').length);   // 2
  // ➕ Atajo: el grupo de radios devuelve directamente el value del seleccionado
  console.log(document.registro.sexo.value);                // h

  // ---------- Ojo: un checkbox SIN atributo value devuelve "on" en .value ----------
  console.log(document.getElementById('idnews').value);     // on
  console.log(document.getElementById('idacepto').value);   // si
}

// value es una propiedad que se puede LEER y MODIFICAR con una asignación
function modificar() {
  document.registro.nombre.value = 'Luis';
  document.getElementById('idcoment').value = 'Otro texto';
  document.registro.pais.value = 'fr';                      // selecciona la opción con value "fr"
  document.getElementById('idnews').checked = true;         // marca el checkbox
  console.log(document.registro.nombre.value);              // Luis
  console.log(document.registro.pais.value);                // fr
}

window.onload = mostrar;
