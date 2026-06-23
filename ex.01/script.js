let num = parseInt(prompt("Digite o número da sua placa:"));
let dia = parseInt(prompt("Digite o dia da semana:"));

if ((num === 1 || num === 2) && dia < 2) {
    console.log("Não pode circular");
} else if ((num === 3 || num === 4) && dia < 3) {
    console.log("Não pode circular");
} else if ((num === 5 || num === 6) && dia < 4) {
    console.log("Não pode circular");
} else if ((num === 7 || num === 8) && dia < 5) {
    console.log("Não pode circular");
} else if ((num === 9 || num === 0) && dia < 6) {
    console.log("Não pode circular");
} else {
    console.log("Pode circular");
}