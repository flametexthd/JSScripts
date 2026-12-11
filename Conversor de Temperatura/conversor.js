const prompt = require("prompt-sync")();

console.log("Conversor de Temperatura");

let opcao = (prompt("Escolha uma opção: C, F ou K - ").toUpperCase());
let temperatura = Number(prompt("Digite uma temperatura: "));
let opcao2 = (prompt("Escolha uma opção para converter: C, F ou K - ").toUpperCase());

if (opcao === "C" && opcao2 === "F") {
    console.log((temperatura * 9 / 5) + 32);
} else if (opcao === "C" && opcao2 === "K") {
    console.log(temperatura + 273.15);
}

if (opcao === "F" && opcao2 === "C") {
    console.log((temperatura - 32) * 5 / 9);
} else if (opcao === "F" && opcao2 === "K") {
    console.log((temperatura - 32) * 5 / 9 + 273.15);
}

if (opcao === "K" && opcao2 === "C") {
    console.log(temperatura -273.15);
} else if (opcao === "K" && opcao2 === "F") {
    console.log((temperatura - 273.15) * 9 / 5 + 32);
}

if (
    (opcao !== "C" && opcao !== "F" && opcao !== "K") ||
    (opcao2 !== "C" && opcao2 !== "F" && opcao2 !== "K")
) {
    console.log("Conversão inválida!");
} else if (opcao === opcao2) {
    console.log(temperatura);
}