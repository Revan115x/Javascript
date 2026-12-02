// =====================================================
// 05 - UN OBJETO COMO PROPIEDAD DE OTRO OBJETO
// =====================================================

function Concesionario(cod_oficina_in, ciudad_in, responsable_in) {
  this.cod_oficina = cod_oficina_in;
  this.ciudad = ciudad_in;
  this.responsable = responsable_in;
}

function Coche(marca_in, modelo_in, anyo_in, revisiones_in, concesionario_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.revisiones = revisiones_in;
  this.revisar = function () { this.revisiones++; };
  this.concesionario = concesionario_in;      // <- aquí va OTRO objeto
}

// Primero creamos el objeto "pequeño"...
let atocha = new Concesionario('281', 'Madrid', 'Andrea Rojo');
// ...y luego lo pasamos como argumento al coche.
let mi_coche = new Coche('Ferrari', 'Scaglietti', 2010, 3, atocha);

// Se accede encadenando puntos: objeto.objetoInterno.propiedad
console.log(mi_coche.concesionario.responsable);        // Andrea Rojo
console.log(mi_coche.concesionario.ciudad);             // Madrid
console.log(mi_coche['concesionario']['cod_oficina']);  // 281  (con corchetes)

// -----------------------------------------------------
// Ojo: el objeto interno se COMPARTE (es la misma referencia)
// -----------------------------------------------------
atocha.responsable = 'Luis Pérez';
console.log(mi_coche.concesionario.responsable);        // Luis Pérez

// -----------------------------------------------------
// Lo mismo con un literal de objeto
// -----------------------------------------------------
let persona = {
  nombre: 'Ana',
  direccion: {                 // objeto dentro de un objeto
    calle: 'Gran Vía',
    ciudad: 'Madrid'
  }
};
console.log(persona.direccion.calle);   // Gran Vía
persona.direccion.ciudad = 'Getafe';
console.log(persona.direccion.ciudad);  // Getafe
