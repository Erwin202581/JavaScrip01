/* con for */

let numeros = [10, -5, 0, 8, -12, 15];

for (let i = 0; i < numeros.length; i++) {
  let numero = numeros[i];
  let signo = (numero > 0) ? "Positivo" : (numero < 0) ? "Negativo" : "Cero";
  
  console.log("Número:", numero, "→", signo);
}
