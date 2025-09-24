//Factura //

console.log("*******Factura de compra********");
console.log("--------------------------------");

let nombre = "Juan Perez";
let direccion = "Calle Falsa 123";
let telefono = "555-1234";
let producto = "Televisor";


let precio = 500;
let cantidad = 2;
let total = precio * cantidad;


console.log("Nombre: " + nombre);
console.log("Direccion: " + direccion);
console.log("Telefono: " + telefono);
console.log("--------------------------------");

console.log(cantidad, producto, "$",total );

console.log(typeof nombre);
console.log(typeof precio);
console.log(typeof total);