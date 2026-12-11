const prompt = require("prompt-sync")();
let numero1 = Number(prompt("Digite o primeiro número:"));
let numero2= Number(prompt("Digite o segundo número:"));
let operacao = prompt("Escolha: +, -, * ou /");

if (operacao === "+") {
    console.log(numero1 + numero2);
} else if (operacao === "-") {
    console.log(numero1 - numero2);
} else if (operacao === "*") {
    console.log(numero1 * numero2);
} else if (operacao === "/") {
    if (numero2 === 0) {
        console.log("∞");
    } else {
        console.log(numero1 / numero2);
    }
} else {
    console.log("Operação inválida!");
}
