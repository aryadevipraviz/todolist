const addBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask(){

let taskText = taskInput.value.trim();

if(taskText === ""){
alert("Please enter a task");
return;
}

let li = document.createElement("li");
li.className = "list-group-item";

let span = document.createElement("span");
span.innerText = taskText;

span.addEventListener("click", function(){
span.classList.toggle("completed");
});

let btnDiv = document.createElement("div");
btnDiv.className = "task-buttons";

let editBtn = document.createElement("button");
editBtn.className = "btn btn-warning btn-sm";
editBtn.innerHTML = '<i class="fa fa-edit"></i>';

editBtn.addEventListener("click", function(){

let newTask = prompt("Edit task", span.innerText);

if(newTask !== null && newTask.trim() !== ""){
span.innerText = newTask;
}

});

let deleteBtn = document.createElement("button");
deleteBtn.className = "btn btn-danger btn-sm";
deleteBtn.innerHTML = '<i class="fa fa-trash"></i>';

deleteBtn.addEventListener("click", function(){
li.remove();
});

btnDiv.appendChild(editBtn);
btnDiv.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(btnDiv);

taskList.appendChild(li);

taskInput.value="";

}