/*
Condicional simple

if(condicion logica){
    todas las lineas de codigo que quiero hacer solo si se cumple la condicion
}

Condicional doble

if(condicion logica){
    todas las lineas de codigo que quiero hacer solo si se cumple la condicion
}else{
    todas las lineas de codigo que quiero hacer solo si NO se cumple la condicion    
}
*/

//Determinar si un número es par o impar: Crear un algoritmo que permita al usuario ingresar un número y determinar si es par o impar. Mostrar el resultado.

const numero = parseInt(prompt("Ingresa un número:"));
console.log(numero);
//parseInt('hola') = NaN
//parseInt('10') = 10
//isNaN(variable)
console.log(isNaN("hola")); // esto no es un número true
console.log(isNaN("10"));

// operadores logicos
// NOT !
// !true => false
// !false => true
//quiero preguntar si es un numero valido
if (!isNaN(numero)) {
  const resultado = numero % 2;
  if (resultado === 0) {
    console.log("El número ingresado es par");
  } else {
    console.log("El número ingresado es impar");
  }
} else {
  console.log("Debes ingresar un número valido");
}

// ejemplos de operadores relacionales
// console.log(10 == '10')
// console.log(10 === '10')
// console.log(10 === 10)
// console.log(10 != 10)
