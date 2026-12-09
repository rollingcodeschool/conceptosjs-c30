
const pantalla = document.getElementById('pantalla')
const filas = parseInt(prompt('Ingresa una cantidad de filas'))
const columnas = parseInt(prompt('Ingresa una cantidad de columnas'))
let celdas = filas * columnas

let tabla = `<h1 class="text-center">Tablas</h1>
<table class="table table-striped">
        <tbody>`
        
for(let indiceFilas = 1; indiceFilas <= filas; indiceFilas++){
    tabla += '<tr>'
    for(let indiceColumnas = 1; indiceColumnas <= columnas; indiceColumnas++){
        tabla += `<td>${celdas}</td>`
        celdas--
    }
    tabla += '</tr>'
}

tabla += `</tbody>
      </table>`

console.log(tabla)
pantalla.innerHTML = tabla
