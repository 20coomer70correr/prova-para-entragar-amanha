
let botao = document.getElementById("botao-add-tarefa");
let input = document.getElementById("input-tarefa");
let lista = document.getElementById("lista");


botao.addEventListener("click", function () {


    let texto = input.value;

    if (texto === "") return;

   
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.textContent = texto;

   
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    
    btnRemover.addEventListener("click", function () {
        li.remove(); 
    });

    
    li.appendChild(btnRemover);

   
    lista.appendChild(li);

   
    input.value = "";
});
