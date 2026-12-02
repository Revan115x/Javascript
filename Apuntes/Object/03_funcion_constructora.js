// =====================================================
// 03 - FUNCIÓN CONSTRUCTORA + new
// =====================================================
// Se usa cuando quieres crear VARIOS objetos del mismo tipo
// (muchos coches, muchos alumnos...).
// Reglas:
//  1) El nombre empieza por MAYÚSCULA (convenio).
//  2) Dentro se usa "this" para asignar las propiedades.
//  3) Se crean objetos con la palabra clave "new".

function Coche(marca_in, modelo_in, anyo_in, revisiones_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.revisiones = revisiones_in;
  this.revisar = function () { this.revisiones++; };
}

// --- Crear una instancia SIN valores ---
// Las propiedades existen pero valen undefined.
const vacio = new Coche();
console.log(vacio.marca);      // undefined

// --- Crear una instancia CON valores ---
// Nota: en el PDF el año se pasa como texto ('2020'). Es mejor pasarlo
// como número (2020) para poder hacer cálculos sin sorpresas.
const mi_coche = new Coche('Ferrari', 'Scaglietti', 2020, 3);
mi_coche.revisar();
console.log(mi_coche.marca + ' ' + mi_coche.modelo + ' ' + mi_coche.anyo + ' ' + mi_coche.revisiones);
// Ferrari Scaglietti 2020 4

// (En el navegador el profesor lo muestra con alert(...). Aquí usamos console.log.)

// --- Cada objeto es INDEPENDIENTE ---
const otro = new Coche('Seat', 'Leon', 2018, 1);
otro.revisar();
otro.revisar();
console.log(otro.revisiones);       // 3
console.log(mi_coche.revisiones);   // 4  (no se ha tocado)

// --- Comprobar de qué tipo es ---
console.log(mi_coche instanceof Coche);  // true
console.log(typeof mi_coche);            // object

// --- Otra forma de construir el texto: plantillas con comillas invertidas ---
console.log(`${mi_coche.marca} ${mi_coche.modelo} (${mi_coche.anyo})`);
// Ferrari Scaglietti (2020)
