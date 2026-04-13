//pegar resferencias para cada elemento
//a ser manipulado

// pegar referências para cada elemento
let botao = document.getElementById("botao-add-tarefa");
let input = document.getElementById("input-tarefa");
let lista = document.getElementById("lista");

// adicionar evento ao botão
botao.addEventListener("click", function () {

    // pegar texto do input
    let texto = input.value;

    if (texto === "") return;

    // criar li
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.textContent = texto;

    // criar botão
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    // evento do botão (remover li)
    btnRemover.addEventListener("click", function () {
        li.remove(); // utilizar o .remove()
    });

    // adicionar botão dentro da li
    li.appendChild(btnRemover);

    // adicionar li dentro da ul
    lista.appendChild(li);

    // limpar input
    input.value = "";
});
