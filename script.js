// Condicionais
// Sintaxe
// Condição simples
//se for verdadeira, execute o bloco
// se não, não faça nada
// if(condição/comparação){
//     execute esse bloco
// }
let idade = 15;
if(idade >= 18){
    console.log("Você pode entrar no evento")
}
// Condição composta 
let hora = "noite";
// Exemplo 1
if( hora == "dia"){
    console.log("Coloque o óculos de sol!")
} else {
    console.log("Está de noite!")
}
// Exemplo 2
let tempo = "chuva";
if ( tempo == "sol") {
    console.log("Não precisa levar guarda chuva!")
} else {
    console.log("LEVE GUARDA CHUVA!")
}
// Exemplo 3
let karynne = "dinheiro";
if( karynne == "dinheiro"){
    console.log("Pagar pizza portuguesa com adicional de calabresa para Fernanda e Coca Cola!")
} else {
    console.log("Pagar BigMac")
}
// Exemplo 4
let senhaWisllen = 1234;
if( senhaWisllen == 1234 ){
    console.log("Bem-vindo ao Instagram!")
} else {
    console.log("Senha incorreta!")
}

//operadores de comparação: Servem para comparar valores dentro de uma condição

let temperatura = 22;
   // se temperatura for maior que 35: Está muito quente
if( temperatura > 35){
    console.log("Está muito quente!!")
// se temperatura for maior que 20: O clima está agradável
} else if( temperatura > 20) { 
    console.log("O clima está agradável!")
    // se temperatura for menor que 15: Está frio 
} else if (temperatura < 15) {
    console.log("Está frio!")
} else {
    console.log("Nenhuma das opções anteriores")
}
// Operadores de comparação: Servem para comparar valores dentro de uma condição
// = recebe (Usamos para atribuir valores)
// == igual ( exemplo:  2 == "2") Verdadeiro
// === estritamente igual. Precisa que o valor e tipo sejam iguais ( exemplo:  2 === "2") Falsa
// < menor que ( exemplo: 9 < 10) Verdadeiro
// > maior que (ex: 10 > 5 ) Verdadeiro
// <= menor ou igual ( ex: 10 <= 10) Verdadeiro
// >= maior ou igual (ex: 11 >= 10) Verdadeiro
// Operadores lógicos
// && "E" ( As duas condições precisam ser verdadeiras)
// || "OU" ( Basta uma ser verdadeira)
let entregaDesafio = false;
let participaAulas = false;
if( entregaDesafio == true || participaAulas == true ) {
    console.log("Enviar certificado por e-mail")
} else {
    console.log("Reprovado")
}


