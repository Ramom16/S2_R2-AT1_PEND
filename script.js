const input = document.getElementById("inputTarefa");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {
  const tarefa = input.value.trim();

  if (tarefa === "") {
    mensagem.textContent = "Tarefa vazia!";
    mensagem.className = "text-danger fw-bold"; // o texto irá fica vermlho por causa do text-danger
    return;
  }

  const novoItem = document.createElement("li");
  novoItem.className =
    "list-group-item d-flex justify-content-between align-items-center";

  const containerTexto = document.createElement("div");
  containerTexto.className = "d-flex align-items-center gap-2";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input me-2";

  const texto = document.createElement("span");
  texto.textContent = tarefa;

  const btnRemover = document.createElement("button");
  btnRemover.innerText = "Remover";
  btnRemover.className = "btn btn-danger btn-sm"; // o botão irá vermelho por causa do btn-danger

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      texto.style.textDecoration = "line-through";
      texto.style.color = "gray";
    } else {
      texto.style.textDecoration = "non";
      texto.style.color = "black";
    }
  });

  btnRemover.addEventListener("click", function () {
    lista.removeChild(novoItem);
    mensagem.textContent = "Tarefa removida!";
  });

  containerTexto.appendChild(checkbox);
  containerTexto.appendChild(texto);

  novoItem.appendChild(containerTexto);
  novoItem.appendChild(btnRemover);

  lista.appendChild(novoItem);

  input.value = "";

  mensagem.textContent = "Tarefa adicionada com sucesso!";
  mensagem.className = "text-success fw-bold";// a mensagem irá ficar verde por causa do text-success
});

// Ref para essa atividade https://horadecodar.com.br/como-pegar-valor-de-checkbox-com-javascript/
// https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements/input/checkbox