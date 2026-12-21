const mostrarPeliculas = (titulo) => {
  textoHTML += `<h2 class="my-4">${titulo} - ${peliculas.length}</h2>`;

  //generamos una lista y mostramos todo el array
  textoHTML += `<ul class="list-group">`;
  for (let i = 0; i < peliculas.length; i++) {
    textoHTML += `<li class="list-group-item">${peliculas[i]}</li>`;
  }
  textoHTML += `</ul>`;
};

const mostrarPeliFiltrada = () => {
  let texto =''
  texto += "<h2 class='mt-2'>Pelis filtradas 🔎</h2>";
  texto += pelisFiltradas.map((peli) => `<p>Peli: ${peli}</p>`).join('');
  //quitar las comas (,)
  textoHTML += texto
};

//tipo de dato object, tiene propiedades y metodos.

//declarar un array vacio
const colores = [];

//array con datos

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

const pantalla = document.getElementById("pantalla");
let textoHTML = "";
textoHTML = "<h1>Array de peliculas</h1>";
// textoHTML += peliculas //❌ esta forma no es la usual para mostrar el array en pantalla
mostrarPeliculas("Peliculas iniciales");
//agregar elementos al array

peliculas.unshift("Avengers: Doomsday");
mostrarPeliculas("agregar un elemento al inicio del array");

peliculas.push("Minions & Monsters");
mostrarPeliculas("agregar un elemento al final del array");

peliculas.splice(4, 0, "Michael");
mostrarPeliculas("agregar un elemento en medio del array");

peliculas.shift();
mostrarPeliculas("Eliminamos un elemento del principio del array");
peliculas.pop();
mostrarPeliculas("Eliminamos un elemento del final del array");

peliculas.splice(4, 1);
// peliculas.splice(4,3) // desde la posicion 4 borra 3 elementos
// peliculas.splice(6) //borra todos los elementos desde la posicion 6
mostrarPeliculas("Eliminamos un elemento del medio del array");

peliculas[5] = "Dune: Part Three";
mostrarPeliculas("Modificamos el quinto elemento del array");

peliculas.splice(9, 1); //borro el elemnto 2026
console.log(peliculas);
const peliBuscada = prompt("Ingresa la peli que queres ver").toLowerCase();

// // buscar en el array una peli
//  const peliEncontrada = peliculas.find((peli)=> peli.toLowerCase() === peliBuscada)
const peliEncontrada = peliculas.find((peli) =>
  peli.toLowerCase().includes(peliBuscada),
);

console.log("Spider-Man: Brand New Day".toLowerCase().includes("spider-man"));

console.log(peliEncontrada);
if (peliEncontrada) {
  alert("La peli esta lista para ver, " + peliEncontrada);
} else {
  alert("No tenemos esa peli");
}

const pelisBuscar = prompt("Ingresa la peli que estas buscando").toLowerCase();

const pelisFiltradas = peliculas.filter((peli) =>
  peli.toLowerCase().includes(pelisBuscar),
);

if (pelisFiltradas.length > 0) {
  console.log(pelisFiltradas);
  mostrarPeliFiltrada()
} else {
  alert("❌ No encontramos esa pelicula");
}

//mostrar en el documento HTML la lista
pantalla.innerHTML = textoHTML;
