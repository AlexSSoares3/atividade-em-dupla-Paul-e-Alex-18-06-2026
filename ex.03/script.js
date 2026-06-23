let nota1 = parseFloat(prompt("Digite sua primeira nota:"));
let nota2 = parseFloat(prompt("Digite sua segunda nota:"));
let nota3 = parseFloat(prompt("Digite sua terceira nota:"));
let media = (nota1 + nota2 + nota3) / 3

if (media >= 7) {
    console.log(`A media do aluno é: ${media}\nAluno Aprovado.`)
} else if (media >= 5 && media < 7) {
    console.log(`A media do aluno é: ${media}\nAluno em Recuperação.`)
} else {
    console.log(`A media do aluno é: ${media}\nAluno Reprovado.`)
}