/* con if */

let numeros = [10, -5, 0, 8, -12, 15];

for (let i = 0; i < numeros.length; i++) {
  let numero = numeros[i];
  let signo;

  if (numero > 0) {
    signo = "Positivo";
  } else if (numero < 0) {
    signo = "Negativo";
  } else {
    signo = "Cero";
  }

  console.log("Número:", numero, "→", signo);
}
