/*
switch(opcion){
    case 'Lunes':
        todas las lineas de codigo que quiero hacer si el caso es lunes
        break;
    case 'Martes':
        todas las lineas de codigo que quiero hacer si el caso es Martes
        break;
    case 'N':
        todas las lineas de codigo que quiero hacer si el caso es N
        break;
    default:
        todas las lineas de codigo que quiero ejecutar si no se cumplieron ninguna de los case anteriores
}
*/

// Cree un programa al estilo de un cajero automatico con las siguientes opciones:
// 1- consultar el saldo
// 2- ingresar dinero
// 3- extraer dinero

const opcion = prompt('Ingresa una opción: 1- consultar el saldo; 2- ingresar dinero; 3- extraer dinero')

let saldo = 10000

switch(opcion){
    case 'saldo':
    case '1':
        alert('Tu saldo actual es $'+saldo)
        break;
    case '2':
       const deposito =  parseFloat(prompt('Ingresa el monto a depositar'))
//actualizar el saldo
        saldo= saldo + deposito // saldo += deposito
        alert(`Ingresaste $${deposito}. Tu saldo actual es $${saldo}`)
        break;
    case '3':
        const montoExtraer = parseFloat(prompt('Ingresa el monto a extraer'))
        if(montoExtraer <= saldo){
            saldo =  saldo - montoExtraer // saldo -= montoExtraer
            alert(`Extracción de $${montoExtraer}. Tu saldo actual es $${saldo}`)
        }else{
            alert('❌ Fondos insuficientes')
        }
        break;
    default:
         alert('❌ Ingresaste una opción erronea')
}



