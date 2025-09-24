/* con for */

let numeros = [3, 8, 15, 22, 7, 10]; // Lista de números

for (let i = 0; i < numeros.length; i++) {
  let numero = numeros[i];
  let resultado = (numero % 2 === 0) ? "Es par" : "Es impar";
  
  console.log("Número:", numero, "→", resultado);
}
