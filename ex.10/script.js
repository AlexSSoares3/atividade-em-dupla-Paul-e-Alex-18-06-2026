let valor_luz = parseFloat(prompt("Digite aqui o valor da conta de luz"));
let num_moradores = parseInt(prompt("Digite aqui o número de moradores"));
let ar_condicionado = prompt("Algum morador usou o ar-condicionado o mês todo? (sim/nao)");

let sim = (valor_luz * 0.40);

if (ar_condicionado == "sim") {
    console.log(`A pessoa que utilizou o ar-condicionado irá pagar: ${sim}R$`);
} else {
    console.log(`O valor para cada morador será de: ${valor_luz / num_moradores}R$ cada`);
}