/* nota */


let notas = [55, 72, 90, 45, 60]; // Lista de notas

for (let i = 0; i < notas.length; i++) {
  let nota = notas[i];

  if (nota >= 60) {
    console.log("Nota:", nota, "→ Aprobado");
  } else {
    console.log("Nota:", nota, "→ Reprobado");
  }
}
