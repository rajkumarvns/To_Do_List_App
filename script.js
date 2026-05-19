function createTaskElement(taskText) {
  const LI = document.createElement("li");
  LI.classList.add("my-3");

  const DIV = document.createElement("div");
  DIV.classList.add("d-flex", "align-items-center");

  const SPAN1 = document.createElement("span");
  SPAN1.innerText = taskText;
  // Delete button
  const BUTTON = document.createElement("button");
  BUTTON.className =
    "btn btn-danger ms-4 d-flex gap-3 align-items-center justify-content-center";
  BUTTON.onclick = () => {
    LI.remove();
    removeTaskFromLocalStorage(taskText);
  };
  BUTTON.innerHTML = `<i class="bi bi-trash"></i><span>Delete</span>`;

  DIV.append(SPAN1, BUTTON);
  LI.appendChild(DIV);

  document.getElementById("taskDiv").classList.remove("d-none");
  document.getElementById("taskList").appendChild(LI);
}

function addNewTask() {
  const taskToAdd = document.getElementById("newTask").value.trim();
  if (!taskToAdd) return;

  createTaskElement(taskToAdd);
  saveToLocalStorage(taskToAdd);
  document.getElementById("newTask").value = "";
}

function saveToLocalStorage(taskToAdd) {
  const TaskArray = JSON.parse(localStorage.getItem("toDoTask")) || [];
  TaskArray.push(taskToAdd);
  localStorage.setItem("toDoTask", JSON.stringify(TaskArray));
}

function getTaskFromLocalStorage() {
  const TaskArray = JSON.parse(localStorage.getItem("toDoTask")) || [];
  TaskArray.forEach(createTaskElement);
}

function removeTaskFromLocalStorage(taskItem) {
  const TaskArray = JSON.parse(localStorage.getItem("toDoTask")) || [];
  const newTaskArray = TaskArray.filter((item) => item !== taskItem);
  localStorage.setItem("toDoTask", JSON.stringify(newTaskArray));
}

getTaskFromLocalStorage();
