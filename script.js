function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Supprimer";
    removeButton.onclick = function () {
        li.remove();
    };

    li.appendChild(removeButton);
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
