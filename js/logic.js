const tasksContainer = document.querySelector(".tasks");
let taskName = document.getElementById("task-name");
let dateTask = document.getElementById("date-task");
let addButton = document.getElementById("add-btn");

let toDoList = [];
function saveTask() {
    let task = {
        name: document.getElementById("task-name").value,
        date: document.getElementById("date-task").value
    }
    toDoList.push(task);
    cleanFields();
    showTasks();
}

function cleanFields() {
    taskName.value = "";
    dateTask.value = "";
    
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