let idade = parseInt(prompt("Qual sua idade:"));

if (idade < 18) {
    alert("Não entra");
} else if (idade <= 19) {
    alert("Pode entrar, valor do ingresso (R$ 40)");
} else {
    alert("Pode entrar.\nvalor do ingresso com desconto de estudante (R$ 25).")
}