const input = document.getElementById("inputTarefa");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {

    const tarefa = input.value.trim();

    
    if (tarefa === "") { // o === vai verificar se o campo é vazio ou algum espaço em branco

        mensagem.textContent = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold"; // a mensagem de erro vai ficar vermelho por causa do text-danger 

        return;
    }

    const novoItem = document.createElement("li");
    const btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.className = "btn btn-danger";

    btnRemover.addEventListener("click", function () {
        lista.removeChild(novoItem);
        mensagem.textContent = "Tarefa removida!";
    });

    novoItem.className = "list-group-item d-flex justify-content-between align-items-center";

    novoItem.appendChild(btnRemover);
    lista.appendChild(novoItem);

    input.value = "";

    mensagem.textContent = "Tarefa adicionada com sucesso!";
    mensagem.className = "text-success fw-bold";// a mensagem de sucesso vai ficar verde por causa do text-success
});