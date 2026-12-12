const prompt = require("prompt-sync")();

console.log("Descubra sua média escolar!");

let nota1 = Number(prompt("Primeira nota: "));
let nota2 = Number(prompt("Segunda nota: "));
let nota3 = Number(prompt("Terceira nota: "));
let nota4 = Number(prompt("Quarta nota: "));

const media = (nota1 + nota2 + nota3 + nota4) / 4;

if (media >= 7) {
    console.log(media);
    console.log("Aprovado!");
} else {
    console.log(media);
    console.log("Recuperação Final!");
}