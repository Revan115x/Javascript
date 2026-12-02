// =====================================================
// 06 - MÉTODOS: FUNCIÓN DEFINIDA FUERA Y ASIGNADA CON this
// =====================================================
// Otra forma de dar métodos a un objeto (la que muestra el profesor):
// 1) Se escribe una función normal que usa "this".
// 2) En el constructor se asigna:  this.nombreMetodo = nombreFuncion;
//    ¡SIN paréntesis! (si pones paréntesis, la ejecutas en vez de asignarla)

function imprimirDatos() {
  // El PDF usa document.write (solo funciona en el navegador).
  // Aquí usamos console.log, que funciona en Node y en la consola del navegador.
  console.log('Marca: ' + this.marca);
  console.log('Modelo: ' + this.modelo);
  console.log('Año: ' + this.anyo);
}

function Coche(marca_in, modelo_in, anyo_in) {
  this.marca = marca_in;
  this.modelo = modelo_in;
  this.anyo = anyo_in;
  this.imprimirDatos = imprimirDatos;   // SIN paréntesis
}

var c = new Coche('Ferrari', 'Scaglietti', 2010);
c.imprimirDatos();
// Marca: Ferrari
// Modelo: Scaglietti
// Año: 2010

// -----------------------------------------------------
// Ventaja: la misma función la pueden usar objetos distintos
// -----------------------------------------------------
var c2 = new Coche('Seat', 'Ibiza', 2015);
c2.imprimirDatos();
// Marca: Seat
// Modelo: Ibiza
// Año: 2015

// -----------------------------------------------------
// Método con parámetros y que DEVUELVE un valor
// -----------------------------------------------------
function Rectangulo(ancho_in, alto_in) {
  this.ancho = ancho_in;
  this.alto = alto_in;
  this.area = function () { return this.ancho * this.alto; };
  this.escalar = function (factor) {    // método con parámetro
    this.ancho *= factor;
    this.alto *= factor;
  };
}
let r = new Rectangulo(3, 4);
console.log(r.area());     // 12
r.escalar(2);
console.log(r.area());     // 48   (6 x 8)

// ERROR TÍPICO: olvidar los paréntesis al LLAMAR un método
console.log(typeof r.area);    // function  (esto es la función, no su resultado)
console.log(typeof r.area());  // number    (esto SÍ es el resultado)
