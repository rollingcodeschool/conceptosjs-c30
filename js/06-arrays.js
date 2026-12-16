//tipo de dato object, tiene propiedades y metodos.

//declarar un array vacio
const colores = [];

//array con datos
// "Avengers: Doomsday",  "Minions & Monsters",  "Michael",   "Dune: Part Three",
const peliculas = [
  "Spider-Man: Brand New Day",
  "The Odyssey",
  "Toy Story 5",
  100,
  "The Super Mario Galaxy Movie",
  true,
  "The Devil Wears Prada 2",
  "Project Hail Mary",
  "Pegasus 3",
  2026,
  "The Hunger Games: Sunrise on the Reaping",
  "The Hunger Games: Catching Fire",
  "The Hunger Games: The Ballad of Songbirds & Snakes",
  "Avengers: Infinity War",
  "Avengers: Endgame",
  "Star Wars: The Mandalorian and Grogu",
  "Star Wars: Episode IV - A New Hope",
  "Star Wars: Episode V - The Empire Strikes Back",
  "Star Wars: Episode III - Revenge of the Sith",
];

console.log(typeof colores);
console.log(typeof peliculas);
console.log(typeof "hola mundo");

console.log(colores);
console.log(peliculas);
console.log(peliculas.length);

const pantalla = document.getElementById('pantalla')
let textoHTML =''
textoHTML = '<h1>Array de peliculas</h1>'
// textoHTML += peliculas //❌ esta forma no es la usual para mostrar el array en pantalla

//generamos una lista y mostramos todo el array
textoHTML+= `<ul class="list-group">`
 for(let i=0; i< peliculas.length; i++){
     textoHTML+= `<li class="list-group-item">${ peliculas[i] }</li>`
 }
textoHTML+= `</ul>`



//mostrar en el documento HTML la lista
pantalla.innerHTML = textoHTML