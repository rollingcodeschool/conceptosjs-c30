//11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *

const numero1 = parseInt(prompt('Ingresa la primer edad'))
const numero2 = parseInt(prompt('Ingresa la segunda edad'))
const numero3 = parseInt(prompt('Ingresa la tercer edad'))

console.log(Math.max(numero1, numero2, numero3))

const pantalla = document.getElementById('pantalla')

pantalla.innerHTML = `<p>El numero mayor es ${Math.max(numero1, numero2, numero3)} </p>`