const input = document.getElementById("inputItem");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

botao.addEventListener("click", function () {
  const valor = input.value;

  if (valor === "") { // O === vai verificar se o campo é igual "" que igual a vazio
    alert("Digite um item!");
    return;
  }

  const novoItem = document.createElement("li");

  novoItem.classList.add("list-group-item");

  novoItem.textContent = valor;

  lista.appendChild(novoItem); // O appendChild vai adicionar um novo item na lista

  input.value = "";
});
