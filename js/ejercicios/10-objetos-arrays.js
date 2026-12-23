// id, titulo, autor

const libros = []

do{
    const id = prompt('Ingresa el codigo del libro')
    const titulo = prompt('Ingresa el titulo del libro')
    const autor = prompt('Ingresa el autor del libro')

    //crear el objeto
    const libro={
        id: id,
        titulo,
        autor
    }

    libros.push(libro)
    console.log(libros)

}while(confirm('¿Queres cargar otro libro?'))

