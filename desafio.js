console.log("=============Atividade 4=============");

//disponivel
let livroDisponivel = true;
let usuarioTemMulta = false;
let idadeCliente = 20;
let categoriaLivro = "Adulto";

//categoria
let idadePermitida = (categoriaLivro === "Adulto") ? idadeCliente >= 18 : true;

//aprovação
if (livroDisponivel && !usuarioTemMulta && idadePermitida) {
    console.log("Empréstimo Aprovado");
} else {
    console.log("Empréstimo Negado");
}

console.log("=============Atividade 5=============");

//Declaração e Tipagem 
console.log("Exercicio 1")
const nomeEscola = "SENAI";
let quantidadeAlunos = 29;

console.log(nomeEscola);
console.log(quantidadeAlunos);

console.log("==================");
console.log("Exercicio 2");

//Operadores Aritméticos
const precoOriginal = 200;
const porcentagemDesconto = 10;

let valorFinal = precoOriginal - (precoOriginal * porcentagemDesconto / 100);
console.log("Valor final:", valorFinal);

console.log("==================");
console.log("Exercicio 3");

//Identidade Estrita
console.log(5 == "5");  
// true == compara os valores 

console.log(5 === "5"); 
// false  === compara os valores e tipos de dados 

console.log("==================");
console.log("Exercicio 4");

//Lógica de Sistema
let idadeUsuario = 22;
let temMulta = false;
let permissao = idadeUsuario > 18 && !temMulta;

console.log(permissao);

console.log("==================");
console.log("Exercicio 5");

//Operador Ternário
let temperatura = 28;
let statusAr = (temperatura >= 25) 
    ? "Ligar Ar-condicionado" 
    : "Manter Desligado";

console.log(statusAr);