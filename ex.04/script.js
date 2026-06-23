let valor_corrida = parseFloat(prompt("Digite aqui o valor da corrida"));
let num_pessoas = parseInt(prompt("Digite aqui o número de pessoas"));
let multiplicador = parseFloat(prompt("Digite aqui a tarifa dinâmica da corrida"));

let resultado = (valor_corrida * multiplicador) / num_pessoas;

if (multiplicador > 1) {
    console.log("A tarifa está alta");
}else{
    console.log("A tarifa está baixa");
}