let segunda = parseFloat(prompt("Quantas horas trabalhadas na segunda:"));
let terça = parseFloat(prompt("Quantas horas trabalhadas na terça:"));
let quarta = parseFloat(prompt("Quantas horas trabalhadas na quarta:"));
let quinta = parseFloat(prompt("Quantas horas trabalhadas na quinta:"));
let sexta = parseFloat(prompt("Quantas horas trabalhadas na sexta:"));
let total = segunda + terça + quarta + quinta + sexta;
let media = total / 5;

if (total >= 30) {
    console.log(`Total de horas na semana: ${total}\nMedia diaria: ${media}\nMeta batida`)
} else if (total > 25) {
    console.log(`Total de horas na semana: ${total}\nMedia diaria: ${media}\nQuase lá`)
} else {
    console.log(`Total de horas na semana: ${total}\nMedia diaria: ${media}\nAbaixo da meta`)
}
