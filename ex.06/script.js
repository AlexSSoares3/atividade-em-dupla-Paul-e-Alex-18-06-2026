let valor_total = parseFloat(prompt("Digite aqui o valor total da conta"));
let num_pessoas = parseInt(prompt("Digite aqui a quantidade de pessoas"));
let garcom = prompt("Digite aqui se irão pagar os 10% do garçom? (sim ou não)");

let taxa = (valor_total * 0.10)


if (garcom == "sim") {
    console.log(`Valor por pessoa: ${(valor_total + taxa) / num_pessoas}`);
}else{
    console.log (`Valor total : ${valor_total /num_pessoas}`);
}


