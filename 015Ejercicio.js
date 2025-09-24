

let temperatura = 32;

let estado = (temperatura < 15) 
  ? "Frío" 
  : (temperatura <= 25) 
    ? "Templado" 
    : "Calor";

console.log("Temperatura:", temperatura, "→", estado);
