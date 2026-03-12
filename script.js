const input = document.getElementById("inputNome");
const botao = document.getElementById("btnAdicionar");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    const nome = input.value;

    mensagem.textContent = "Olá, " + nome + "! Seja bem-vindo ao cadastro.";

});