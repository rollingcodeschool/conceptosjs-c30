const tabla = `<h1 class="text-center">Tablas</h1>
<table class="table table-striped">
        <tbody>
          <tr>
            <td>1</td>
            <td>2</td>
            <td>3</td>
          </tr>
          <tr>
            <td>1</td>
            <td>2</td>
            <td>3</td>
          </tr>
          <tr>
            <td>1</td>
            <td>2</td>
            <td>3</td>
          </tr>
        </tbody>
      </table>`

const pantalla = document.getElementById('pantalla')
console.log(pantalla)

pantalla.innerHTML = tabla
