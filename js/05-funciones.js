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


const prueba = 'prueba de ambito'
// invocar o llamar a una funcion
saludar() 

const nombre = prompt('Ingresar un nombre')
const edad = prompt('Ingresar la edad')

saludarPersona(nombre, edad)
saludarPersona('Lucas',21)
saludarPersona('Francisco')


