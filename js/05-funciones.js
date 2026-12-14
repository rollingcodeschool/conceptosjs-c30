// Funcion tradicional sin parametros

function saludar(){
    // todas las lineas de codigo que quiero que haga la funcion
    const saludo = 'Hola mundo 🌎'
    console.log(saludo)
    console.log(prueba)
}

// funciones con parametros
function saludarPersona(nombrePersona, edad = 21){
    console.log(`Bienvenido, ${nombrePersona} de ${edad} años.`)
}

//funciones que retornan un valor
// function sumar(num1,num2){
//     const resultado = num1 + num2
//     return resultado
// }

// arrow functions o funciones en forma de flecha
const sumar = (num1,num2) => num1 + num2

const prueba = 'prueba de ambito'
// invocar o llamar a una funcion
saludar() 

const nombre = prompt('Ingresar un nombre')
const edad = prompt('Ingresar la edad')

saludarPersona(nombre, edad)
saludarPersona('Lucas',21)
saludarPersona('Francisco')

const numero1 = Number(prompt('Ingresa un número'))
const numero2 = Number(prompt('Ingresa un segundo número'))

// const respuesta = sumar(numero1, numero2)

// console.log(`El resultado de la suma de ${numero1} + ${numero2} es: ${respuesta}`)
console.log(`El resultado de la suma de ${numero1} + ${numero2} es: ${sumar(numero1, numero2)}`)