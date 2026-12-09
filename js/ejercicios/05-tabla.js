// 10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

const filas = parseInt(prompt('Ingresa una cantidad de filas'))
const columnas = parseInt(prompt('Ingresa una cantidad de columnas'))
let celdas = filas * columnas

for(let indiceFilas = 1; indiceFilas <= filas; indiceFilas++){
    let textoFilas = ''
    for(let indiceColumnas = 1; indiceColumnas <= columnas; indiceColumnas++){
        textoFilas += celdas + '\t'  
        celdas--
    }
    console.log(`${textoFilas}`)
}

