/*
Un parque de diversiones necesita programar el molinete de su nueva montaña rusa. Para que una persona pueda subir, debe cumplir con las siguientes reglas de seguridad:

Tener 12 años o más Y medir al menos 140 cm de altura.
O BIEN, estar acompañada por un adulto (sin importar su edad o altura).
*/

const edad = parseInt(prompt('Ingresa tu edad'))
const altura = parseFloat(prompt('Ingresa tu altura en cm'))
const acompaniadoAdulto = prompt('Ingresa si esta acompañado por un adulto. (si / no)').toLowerCase()

console.log('Hola Mundo'.toUpperCase())//cambio a mayusculas
console.log('Hola Mundo'.toLowerCase()) //cambio a minisculas
//si la edad es mayor o igual a 12 Y la altura es desde 140cm en adelante
// operadores logicos
// ! not
// AND (y) &&
// OR (o) ||
if((edad >= 12 && altura >= 140) || acompaniadoAdulto === 'si'){
    console.log('Puedes pasar ✅')
}else{
    console.log('No puedes pasar ❌')
}
