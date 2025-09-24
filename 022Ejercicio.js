/* si la direccion es menor a cero es el sur, si es mayor a cero es el norte */
let direcciones = [1, -3, 5, -1, 0, 7, -8]; // Lista de direcciones


for (let i = 0; i < direcciones.length; i++) {
  let direccion = direcciones[i];

  if (direccion < 0) {
    console.log("Dirección #" + (i + 1) + " → " + direccion + " → Sur");
  } else if (direccion > 0) {
    console.log("Dirección #" + (i + 1) + " → " + direccion + " → Norte");
  } else {
    console.log("Dirección #" + (i + 1) + " → " + direccion + " → Punto de origen");
  }
}
