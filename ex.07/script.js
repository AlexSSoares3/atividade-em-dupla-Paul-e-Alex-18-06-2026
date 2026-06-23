let ingressos = parseInt(prompt("Quantos ingressos são:"));
let meia = parseInt(prompt("Quantos são de meia entrada:"));
let valorTotal = (ingressos * 30) + (meia * 15);

if (valorTotal > 100) {
    valorTotal = valorTotal - (valorTotal * 5 / 100);
    console.log(`Valor total a pagar é: ${valorTotal}`)
} else {
    console.log(`Valor total a pagar é: ${valorTotal}`)
}