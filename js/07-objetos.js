//notacion literal

//objeto sin datos
const cancion = {}

//objeto con datos
const codigo = 123

const pelicula ={
    //propiedades=> clave: valor
    nombre: 'Avengers: Doomsday',
    //codigo,
    codigo: codigo,
    fecha: '17 de diciembre de 2026',
    estado: true,
    anioEstreno: 2026,
    actores: ['Rober Downey Jr.', 'Chris Evans', 'Patrick Stewart'],
    duracion: '2h 45m',
    //metodos
    reproducir: function(){
        // objeto.propiedad
        console.log(this)
        console.log(`Estamos viendo la peli ▶️ ${this.nombre}`)
    },
    detener: ()=>{
    //    console.log(this)
       console.log(`La peli se detuvo ⏹️`)
    },
    mostrar: function(){
        let texto = '<h2>Pelicula 📽️</h2>'
        for(let clave in this){
           // console.log(this[clave], typeof(this[clave]))
            if( typeof(this[clave]) !== 'function'){
                texto += `<p>${clave}: ${this[clave]} </p>`
            }
        }
        return texto
    }
}

const pantalla = document.getElementById('pantalla')
let textoHTML = ''
//mostrar por pantalla el objeto
console.log(pelicula)
textoHTML += '<h1>Practica de objetos</h1>'
//acceder a las propiedades de un objeto
textoHTML += `<p>Pelicula: ${pelicula}</p>`
textoHTML += `<p>Pelicula: ${pelicula.nombre}</p>`
textoHTML += `<p>Año: ${pelicula.anioEstreno}</p>`
textoHTML += `<p>Duración: ${ pelicula['duracion'] }</p>`
textoHTML += `<p>Duración: ${ pelicula['duración'] }</p>`
textoHTML += `<p>Duración: ${ pelicula.id }</p>`
textoHTML += `<p>Año de publicación: ${ pelicula.anioPublicacion }</p>`
console.log(pelicula.nombre)
console.log(pelicula.anioEstreno)

//agregar propiedades a un objeto
pelicula.anioPublicacion = 2027
textoHTML += `<p>Año de publicación: ${ pelicula.anioPublicacion }</p>`

//modificar la propiedad de un objeto
pelicula.anioPublicacion = 2028
textoHTML += `<p>Año de publicación: ${ pelicula.anioPublicacion }</p>`
// pantalla.innerHTML = pelicula //no podemos mostrar el objeto asi

//borrar una propieda de un objeto
delete pelicula.anioPublicacion
textoHTML += `<p>Año de publicación: ${ pelicula.anioPublicacion }</p>`

//como se usan lo métodos
pelicula.reproducir()

pelicula.detener()

textoHTML +=  pelicula.mostrar()

pantalla.innerHTML = textoHTML

console.log(this)