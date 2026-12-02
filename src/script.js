const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");

const listElement = document.getElementById("task-container");

const taskList = [];

let inputText = "";

taskInput.addEventListener("input", (e) => {
    inputText = e.target.value;
});

addTaskBtn.addEventListener("click", () => {
    if (!inputText.trim()) return;
    taskInput.value = "";
    const newTask = { taskName: inputText, isComplete: false };
    taskList.push(newTask);

    const p = document.createElement("p");
    const button = document.createElement("button");

    p.textContent = newTask.taskName;
    button.textContent = "Done";
    button.classList.add(`task-complete-btn`);

    inputText = "";

    button.addEventListener("click", () => {
        const currentIndex = taskList.indexOf(newTask);
        if (currentIndex > -1) {
            taskList.splice(currentIndex, 1);
        }

        p.remove();
        button.remove();

        console.log(taskList);
    });

    listElement.appendChild(p);
    listElement.appendChild(button);
});
