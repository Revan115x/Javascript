// =====================================================
// 04 - prototype: AÑADIR PROPIEDADES/MÉTODOS AL CONSTRUCTOR
// =====================================================
// Coche.prototype es un objeto "compartido": todo lo que pongas ahí
// lo heredan TODOS los objetos creados con new Coche(...),
// incluso los que se crearon ANTES de añadirlo.

function Coche(marca_in, modelo_in, anyo_in, revisiones_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.revisiones = revisiones_in;
  this.revisar = function () { this.revisiones++; };
}

const mi_coche = new Coche('Ferrari', 'Scaglietti', 2020, 3);
const otro = new Coche('Seat', 'Leon', 2018, 1);

// -----------------------------------------------------
// ERRATA/ACLARACIÓN del PDF:
// La línea   Coche.prototype.color;   por sí sola NO crea nada
// (solo "lee" la propiedad). Para crearla hay que ASIGNAR un valor.
// -----------------------------------------------------
Coche.prototype.color;                 // no hace nada útil
console.log(mi_coche.color);           // undefined

// --- Propiedad solo de UN objeto (como hace el PDF con mi_coche.color) ---
mi_coche.color = 'azul';
console.log(mi_coche.color);           // azul
console.log(otro.color);               // undefined (otro no la tiene)

// --- Propiedad por defecto para TODOS (con prototype) ---
Coche.prototype.color = 'blanco';
console.log(otro.color);               // blanco  (hereda el valor del prototype)
console.log(mi_coche.color);           // azul    (su propio valor tiene prioridad)

// --- Método añadido con prototype (el PDF usa alert, aquí devolvemos el valor) ---
Coche.prototype.edad = function () {
  return 2020 - this.anyo;
};
console.log(mi_coche.edad());          // 0
console.log(otro.edad());              // 2

// -----------------------------------------------------
// ¿Propiedad PROPIA o HEREDADA? (ampliación sencilla)
// -----------------------------------------------------
console.log(otro.hasOwnProperty('marca'));  // true  (propia)
console.log(otro.hasOwnProperty('edad'));   // false (viene del prototype)

// -----------------------------------------------------
// DIFERENCIA IMPORTANTE: método dentro del constructor vs prototype
// -----------------------------------------------------
// Dentro del constructor: cada objeto tiene SU PROPIA copia de la función.
// En prototype: todos comparten UNA sola función (ahorra memoria).
console.log(mi_coche.revisar === otro.revisar);  // false (copias distintas)
console.log(mi_coche.edad === otro.edad);        // true  (misma función compartida)
