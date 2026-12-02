const frase = prompt("Escribí una frase de hasta 4 caracteres:");

// console.log(frase.length); //cantidad de caracteres de la frase
// //hola
// console.log(frase.substring(0, 3)); //corta una cadena de caracteres desde la posicion A hasta la B sin considerarla.
// console.log(frase.charAt(0)); //devuelve el caracterer agregado en los parentesis

if (frase === null || frase.trim() === "") {
  console.log("Tenés que escribir una frase.");
} else {
  // Se recorre la frase letra por letra con length y charAt

  if (
    frase.charAt(0) === "a" || 
    frase.charAt(0) === "e" ||
    frase.charAt(0) === "i" ||
    frase.charAt(0) === "o" ||
    frase.charAt(0) === "u" ||
    frase.charAt(0) === "á" ||
    frase.charAt(0) === "é" ||
    frase.charAt(0) === "í" ||
    frase.charAt(0) === "ó" ||
    frase.charAt(0) === "ú"
  ) {
    console.log(frase.charAt(0));
  }

  if (
    frase.charAt(1) === "a" || 
    frase.charAt(1) === "e" ||
    frase.charAt(1) === "i" ||
    frase.charAt(1) === "o" ||
    frase.charAt(1) === "u" ||
    frase.charAt(1) === "á" ||
    frase.charAt(1) === "é" ||
    frase.charAt(1) === "í" ||
    frase.charAt(1) === "ó" ||
    frase.charAt(1) === "ú"
  ) {
    console.log(frase.charAt(1));
  }
  if (
    frase.charAt(2) === "a" || 
    frase.charAt(2) === "e" ||
    frase.charAt(2) === "i" ||
    frase.charAt(2) === "o" ||
    frase.charAt(2) === "u" ||
    frase.charAt(2) === "á" ||
    frase.charAt(2) === "é" ||
    frase.charAt(2) === "í" ||
    frase.charAt(2) === "ó" ||
    frase.charAt(2) === "ú"
  ) {
    console.log(frase.charAt(2));
  }
  if (
    frase.charAt(3) === "a" || 
    frase.charAt(3) === "e" ||
    frase.charAt(3) === "i" ||
    frase.charAt(3) === "o" ||
    frase.charAt(3) === "u" ||
    frase.charAt(3) === "á" ||
    frase.charAt(3) === "é" ||
    frase.charAt(3) === "í" ||
    frase.charAt(3) === "ó" ||
    frase.charAt(3) === "ú"
  ) {
    console.log(frase.charAt(3));
  }
}
