// Ejercicio: Calculadora de Descuentos en Tienda

// Una tienda online necesita automatizar el cálculo final de sus ventas:
// Crea una función llamada aplicarDescuento que reciba dos parámetros: el precioOriginal y el porcentajeDescuento.
// - La función debe calcular el precio final aplicando la rebaja y retornar ese nuevo valor.
// - Fuera de la función, simula dos compras distintas, guarda el resultado retornado en variables y muestra un mensaje en pantalla indicando cuánto debe abonar el cliente en cada caso

const aplicarDescuento = (precioOriginal, porcentajeDescuento) => {
  const descuento = (precioOriginal * porcentajeDescuento) / 100;
  return precioOriginal - descuento;
};

// function aplicarDescuento (precioOriginal, porcentajeDescuento){
//     const descuento = (precioOriginal * porcentajeDescuento)/100
//     return precioOriginal - descuento
// }

const precio = parseFloat(prompt("Ingresa el precio total"));
const descuento = parseInt(prompt("Ingresa el % de descuento"));

console.log(
  `El primer cliente compro $${precio}, se le aplico un descuento de ${descuento}%, el monto final a pagar es $${aplicarDescuento(precio, descuento)}`,
);

const compra2 = 15000;
const descuento2 = 15;

console.log(
  `El primer cliente compro $${compra2}, se le aplico un descuento de ${descuento2}%, el monto final a pagar es $${aplicarDescuento(compra2, descuento2)}`,
);
