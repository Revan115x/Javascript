// =====================================================
// 09 - RECORRER UN OBJETO
// =====================================================
// Las 4 formas que explica el profesor:
//   1) for...in            -> recorre las CLAVES
//   2) Object.keys(obj)    -> array con las claves
//   3) Object.values(obj)  -> array con los valores
//   4) Object.entries(obj) -> array de pares [clave, valor]

const mi_coche = {
  marca: 'Ferrari',
  modelo: 'Scaglietti',
  anyo: 2020,
  revisiones: 3
};

// ---------- 1) for...in ----------
// "key" va tomando cada nombre de propiedad. Se accede al valor con corchetes.
for (const key in mi_coche) {
  console.log(key, mi_coche[key]);
}
// marca Ferrari
// modelo Scaglietti
// anyo 2020
// revisiones 3

// ---------- 2) Object.keys ----------
const claves = Object.keys(mi_coche);
console.log(claves);         // [ 'marca', 'modelo', 'anyo', 'revisiones' ]
console.log(claves.length);  // 4   (truco: así se cuenta cuántas propiedades tiene)

// ---------- 3) Object.values ----------
const valores = Object.values(mi_coche);
console.log(valores);        // [ 'Ferrari', 'Scaglietti', 2020, 3 ]

// ---------- 4) Object.entries ----------
const pares = Object.entries(mi_coche);
console.log(pares[0]);       // [ 'marca', 'Ferrari' ]
console.log(pares[2]);       // [ 'anyo', 2020 ]

// Recorrer los pares con un for normal
for (let i = 0; i < pares.length; i++) {
  console.log(pares[i][0] + ' -> ' + pares[i][1]);
}
// marca -> Ferrari
// modelo -> Scaglietti
// anyo -> 2020
// revisiones -> 3

// -----------------------------------------------------
// Como keys/values/entries devuelven ARRAYS, se pueden usar
// los métodos de array (forEach, etc.)
// -----------------------------------------------------
Object.keys(mi_coche).forEach(function (k) {
  console.log('Clave: ' + k);
});
// Clave: marca
// Clave: modelo
// Clave: anyo
// Clave: revisiones

// Recorrer con for...of sobre keys (alternativa a for...in)
for (const k of Object.keys(mi_coche)) {
  console.log(k + '=' + mi_coche[k]);
}
// marca=Ferrari
// modelo=Scaglietti
// anyo=2020
// revisiones=3

// AMPLIACIÓN (opcional): desestructuración en entries, muy usada
for (const [clave, valor] of Object.entries(mi_coche)) {
  console.log(clave + ': ' + valor);
}
// marca: Ferrari
// modelo: Scaglietti
// anyo: 2020
// revisiones: 3

// -----------------------------------------------------
// Ejemplo práctico: sumar los valores numéricos de un objeto
// -----------------------------------------------------
const notas = { mates: 7, lengua: 5, ingles: 9 };
let suma = 0;
for (const nota of Object.values(notas)) {
  suma += nota;
}
console.log(suma);                                   // 21
console.log(suma / Object.keys(notas).length);       // 7  (media)

// -----------------------------------------------------
// DIFERENCIA IMPORTANTE: for...in también recorre lo HEREDADO del prototype
// -----------------------------------------------------
function Coche(marca_in) { this.marca = marca_in; }
Coche.prototype.edad = function () { return 1; };
const c = new Coche('Seat');

for (const key in c) { console.log('for...in ->', key); }
// for...in -> marca
// for...in -> edad      <- ¡aparece la heredada!
console.log(Object.keys(c));   // [ 'marca' ]   <- solo las propias

// Si quieres usar for...in y quedarte solo con las propias:
for (const key in c) {
  if (c.hasOwnProperty(key)) {
    console.log('propia ->', key);   // propia -> marca
  }
}
