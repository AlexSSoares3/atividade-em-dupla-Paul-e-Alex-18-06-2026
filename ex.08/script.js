let conducoes = parseInt(prompt("Digite aqui o número de conduções"));
let tarifa = parseFloat(prompt("Digite aqui o valor cheio da tarifa"));

let resultado = tarifa + (conducoes - 1) * (tarifa / 2);

if (conducoes > 1) {
    alert(`Valor total igua a: ${resultado}`);
}else{
    alert(`valor igual a: ${tarifa}`);
}