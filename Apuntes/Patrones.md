# CHULETA REGEXP – JAVASCRIPT (DAW)

## 1. DATOS PERSONALES

DNI español (8 números + letra):
`/^\d{8}[A-Za-z]$/`

DNI con letras permitidas:
`/^\d{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/i`

NIE español (X, Y o Z + 7 números + letra):
`/^[XYZ]\d{7}[A-Za-z]$/i`

DNI o NIE:
`/^(?:\d{8}[A-Za-z]|[XYZ]\d{7}[A-Za-z])$/i`

Nombre y apellidos (con acentos):
`/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/`

Nombre de usuario (4-15 caracteres):
`/^[a-zA-Z0-9]{4,15}$/`

## 2. TELÉFONOS Y CONTACTO

Móvil español (empieza por 6 o 7):
`/^[67]\d{8}$/`

Teléfono fijo (empieza por 8 o 9):
`/^[89]\d{8}$/`

Teléfono español (fijo o móvil):
`/^[6789]\d{8}$/`

Teléfono con prefijo +34 opcional:
`/^(\+34)?[6789]\d{8}$/`

Código postal español:
`/^\d{5}$/`

Código postal con provincia válida:
`/^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/`

## 3. CORREO Y PÁGINAS WEB

Correo electrónico:
`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`

Correo Gmail:
`/^[a-zA-Z0-9._%+-]+@gmail\.com$/`

Página HTTP o HTTPS:
`/^https?:\/\/.+\..+$/`

Dominio web:
`/^[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/`

## 4. NÚMEROS Y CANTIDADES

Número entero positivo:
`/^\d+$/`

Número entero positivo o negativo:
`/^-?\d+$/`

Número decimal con punto:
`/^\d+\.\d+$/`

Número entero o decimal:
`/^\d+(\.\d+)?$/`

Precio con coma o punto y hasta dos decimales:
`/^\d+([,.]\d{1,2})?$/`

Porcentaje de 0 a 100:
`/^(100|[1-9]?\d)$/`

Números de 1 a 3 cifras:
`/^\d{1,3}$/`

Solo números:
`/^[0-9]+$/`

## 5. FECHAS Y HORAS

Fecha DD/MM/AAAA:
`/^\d{2}\/\d{2}\/\d{4}$/`

Fecha DD-MM-AAAA:
`/^\d{2}-\d{2}-\d{4}$/`

Año de cuatro cifras:
`/^\d{4}$/`

Hora HH:MM:
`/^([01]\d|2[0-3]):[0-5]\d$/`

Hora HH:MM:SS:
`/^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/`

IMPORTANTE: estos patrones comprueban el formato, no que la fecha exista realmente.

## 6. MATRÍCULAS E IDENTIFICADORES

Matrícula española actual:
`/^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/`

Número de expediente EXP-1234:
`/^EXP-\d{4}$/`

Código de producto PROD-123:
`/^PROD-\d{3}$/`

Código alfanumérico:
`/^[A-Za-z0-9]+$/`

Solo letras mayúsculas:
`/^[A-Z]+$/`

Solo letras minúsculas:
`/^[a-z]+$/`

## 7. CONTRASEÑAS Y SEGURIDAD

Mínimo 8 caracteres:
`/^.{8,}$/`

Al menos una mayúscula:
`/^(?=.*[A-Z]).+$/`

Al menos una minúscula:
`/^(?=.*[a-z]).+$/`

Al menos un número:
`/^(?=.*\d).+$/`

Al menos un carácter especial:
`/^(?=.*[!@#$%^&*]).+$/`

Contraseña completa (mayúscula, minúscula, número, especial y mínimo 8):
`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/`

## 8. OTROS PATRONES COTIDIANOS

Solo espacios:
`/^\s+$/`

Sin espacios:
`/^\S+$/`

Empieza por una letra:
`/^[A-Za-z].*$/`

Termina en número:
`/.*\d$/`

Contiene al menos un número:
`/\d/`

Contiene al menos una letra:
`/[A-Za-z]/`

Contiene una vocal:
`/[aeiouáéíóú]/i`

Letras y espacios:
`/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/`

Eliminar espacios al principio y al final (no es RegExp):
`.trim()`

## 9. CÓMO UTILIZAR REGEXP EN JAVASCRIPT

Ejemplo para validar un teléfono:

```javascript
let patron = /^[67]\d{8}$/;

let telefono = document.getElementById("telefono").value;

if (patron.test(telefono)) {
    alert("Teléfono correcto");
} else {
    alert("Teléfono incorrecto");
}
```

La función `.test()` devuelve true si el valor cumple el patrón y false si no lo cumple.

## 10. SIGNIFICADO DE LOS SÍMBOLOS REGEXP

^ = Inicio del texto.
$ = Final del texto.
\d = Un número del 0 al 9.
\D = Cualquier carácter que no sea un número.
\w = Letra, número o guion bajo.
\W = Lo contrario de \w.
\s = Espacio en blanco.
\S = Cualquier carácter que no sea espacio.
. = Cualquier carácter excepto salto de línea.
+ = Una o más veces.
* = Cero o más veces.
? = Cero o una vez.
{3} = Exactamente 3 veces.
{2,5} = Entre 2 y 5 veces.
[ABC] = A, B o C.
[A-Z] = Letras mayúsculas.
[a-z] = Letras minúsculas.
[0-9] = Números.
[^ABC] = Cualquier carácter excepto A, B o C.
() = Agrupar elementos.
| = Una opción u otra.
\. = Punto literal.
\/ = Barra / literal.

## 11. MODIFICADORES

i = No distingue mayúsculas y minúsculas.
g = Busca todas las coincidencias.
m = Permite que ^ y $ actúen por líneas.

Ejemplo:
`/^[a-z]+$/i`

Acepta HOLA, hola y Hola.

## 12. TRUCOS PARA EL EXAMEN

Exactamente 9 números:
`/^\d{9}$/`

Empieza por 6:
`/^6/`

Termina en una letra:
`/[A-Za-z]$/`

Permitir varias opciones:
`/^(6|7)$/`

Permitir un carácter opcional:
`/\d?/`

Entre 4 y 10 caracteres:
`/^.{4,10}$/`

Letras y números:
`/^[A-Za-z0-9]+$/`

Comprobar el patrón:
`patron.test(valor)`

Eliminar espacios exteriores:
`valor.trim()`

RECOMENDACIÓN: memorizar especialmente DNI/NIE, teléfono, correo, código postal, contraseñas, números y fechas. Son los patrones más reutilizables en formularios de HTML y JavaScript.

NOTA: las expresiones regulares de DNI, NIE, correo y fechas realizan validaciones de formato, no todas las comprobaciones oficiales o matemáticas de validez.