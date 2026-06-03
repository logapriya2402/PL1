function addTask() {

    let input = document.getElementById("taskinput");
    let task = input.value.trim();

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${task}</span>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
    `;
    li.querySelector(".edit").addEventListener("click", function () {
    let taskText = li.querySelector(".task-text");
    input.value = taskText.textContent;
    li.remove();
});
    li.querySelector(".delete").addEventListener("click", function () {
        li.remove();
    });

    document.getElementById("taskList").appendChild(li);

    alert("Todo List Added Successfully..!!");
    input.value = "";
}