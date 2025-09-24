/* si la direccion es menor a cero es el sur, si es mayor a cero es el norte */

let direccion = 1;
let ubicacion = (direccion < 0) ? "Sur" : "Norte";
console.log(ubicacion);