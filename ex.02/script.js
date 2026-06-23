let alcool = parseFloat(prompt("Digite o valor do álcool"));
let gasolina = parseFloat(prompt("Digite o valor da gasolina"));

let resultado =  alcool /gasolina;

if ( resultado < 0.7){
    console.log("O alcool compensa mais.");
} else {
   console.log("A gasolina compensa mais.");
}

console.log (alcool);
console.log (gasolina);
console.log (resultado);
