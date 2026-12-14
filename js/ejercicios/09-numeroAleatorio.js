const generarAleatorio = (min, max) => {
  min = Math.ceil(min); //rendondear para arriba
  max = Math.floor(max); //rendondear para abajo

  console.log(`Minimo: ${min}`);
  console.log(`Maximo: ${max}`);

  return Math.floor(Math.random() * (max - min + 1)) + min;
};

console.log(`Numero aleatorio: ${generarAleatorio(1, 100)}`);
