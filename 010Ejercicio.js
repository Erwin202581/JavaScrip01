/* Niños que tienes mas de 120 cm de estatura pueden subir a la atracción.*/


let estaturas = [110, 125, 140, 95, 130]; // Lista de estaturas de los niños

for (let i = 0; i < estaturas.length; i++) {
  let estatura = estaturas[i];

  if (estatura >= 120) {
    console.log("Niño #" + (i + 1) + " → " + estatura + " cm  Puede subir a la atracción");
  } else {
    console.log("Niño #" + (i + 1) + " → " + estatura + " cm  No puede subir a la atracción");
  }
}
