const prompt = require("prompt-sync")();

console.log("Gerador de Senha!");

let comprimento = Number(prompt("Escolha o comprimento da sua senha: "));

const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
let senha = "";

for (let i = 0; i < comprimento; i++) {
   let indice = Math.floor(Math.random() * caracteres.length);
senha += caracteres[indice];
}

console.log(senha);