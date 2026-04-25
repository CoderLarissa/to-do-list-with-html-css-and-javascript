const tasksContainer = document.querySelector(".tasks");
let taskName = document.getElementById("task-name").value;
let dateTask = document.getElementById("date-task").value;
let addButton = document.getElementById("add-btn");

let toDoList = [];
function saveTask() {
    taskName = document.getElementById("task-name").value;
    dateTask = document.getElementById("date-task").value;
    let task = {
        name: taskName,
        date: dateTask
    }
    toDoList.push(task);
    showTasks();
}

addButton.addEventListener("click", saveTask);
let html = "<ul>";
function showTasks() {
    html = "";
    for (let i = 0; i < toDoList.length; i++) {
    html += `<li>
                <p>${toDoList[i].name}</p>
                <p>${toDoList[i].date}</p>
                <button onclick="deleteTask(${i})">Delete</button>
            </li>`;
    }

    html += `</ul>`;
    tasksContainer.innerHTML = html;
}


function deleteTask(indexTask) {
    toDoList.splice(indexTask, 1);
    showTasks();

}