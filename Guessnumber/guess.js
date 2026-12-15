const prompt = require("prompt-sync")();
const secreto = Math.floor(Math.random() * 100) + 1;

console.log("=== ADIVINHAÇÃO! ===");
let tentativas = 0;

while (true) {
    let palpite = Number(prompt("Digite o seu palpite: "));

    if (Number.isInteger(palpite) && palpite >= 1 && palpite <= 100) {
        tentativas++;
    if (palpite === secreto) {
        console.log("Parabéns! Você acertou em " + tentativas + " tentativas!");
        break;
    } else if (palpite > secreto) {
        console.log("O número secreto é menor!");
    } else if (palpite < secreto) {
     console.log("O número secreto é maior!");
    }
} else {
    console.log("Apenas números inteiros de 1 a 100 :p");
}
}