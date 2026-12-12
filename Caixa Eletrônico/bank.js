const prompt = require("prompt-sync")();
const texto = "=== UNDERGROUND BANK ===\n1 - Consultar\n2 - Depositar\n3 - Sacar\n4 - Sair";
let saldo = 1000;
while (true) {
    console.log(texto);
    let opcao = Number(prompt("Escolha uma opção: "));
    if (opcao === 1) {
    console.log("R$", saldo);
} else if (opcao === 2) {
    const deposito = Number(prompt("Diga o quanto deseja depositar: ")); 
    if (deposito > 0 && Number.isFinite(deposito)) {
        saldo += deposito;
    console.log("R$", saldo);
    } else {
        console.log("Valor inválido!")
    }
} else if (opcao === 3) {
    const saque = Number(prompt("Diga o quanto deseja sacar: "));
    if (saque > 0 && Number.isFinite(saque) && saque <= saldo) {
        saldo -= saque;
        console.log("R$", saldo);
    } else {
        console.log("Valor inválido!")
    }
} else if (opcao === 4) {
    console.log("Obrigado pela preferência!");
    break;
} else {
    console.log("Opção inválida!");
}
}