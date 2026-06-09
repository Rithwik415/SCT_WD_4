const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const filterButtons =
document.querySelectorAll(".filter-btn");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingTasks =
document.getElementById("pendingTasks");

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

let currentFilter = "all";

renderTasks();


addTaskBtn.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if(title === ""){
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        date: taskDate.value,
        time: taskTime.value,
        completed:false
    };

    tasks.push(task);
    showToast("Task Added Successfully");

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    renderTasks();

});


function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    const searchText =
    searchInput.value.toLowerCase();

    filteredTasks =
    filteredTasks.filter(task =>
        task.title
        .toLowerCase()
        .includes(searchText)
    );

    if(currentFilter === "completed"){

        filteredTasks =
        filteredTasks.filter(
            task => task.completed
        );

    }

    if(currentFilter === "pending"){

        filteredTasks =
        filteredTasks.filter(
            task => !task.completed
        );

    }
    if(filteredTasks.length===0){

    taskList.innerHTML=`
    <div class="empty">
        📋 No Tasks Yet
    </div>
    `;

    updateStats();
    updateProgress();

    return;
}

    filteredTasks.forEach(task => {

        const div =
        document.createElement("div");

        div.classList.add("task-item");

        if(task.completed){
            div.classList.add("completed");
        }

        div.innerHTML = `

            <div class="task-info">

                <h3>${task.title}</h3>

                <p>
                    📅 ${task.date || "No Date"}
                    &nbsp;&nbsp;
                    🕒 ${task.time || "No Time"}
                </p>

            </div>

            <div class="task-actions">

                <button
                class="complete-btn"
                onclick="toggleTask(${task.id})">
                ${
                    task.completed
                    ? "Undo"
                    : "Complete"
                }
                </button>

                <button
                class="edit-btn"
                onclick="editTask(${task.id})">
                Edit
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
                </button>

            </div>

        `;
        const today =
        new Date()
        .toISOString()
        .split("T")[0];

        if(task.date === today){

        div.style.border =
        "2px solid #f59e0b";

      }

        taskList.appendChild(div);

    });

    updateStats();
    updateProgress();

}


function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){

            task.completed =
            !task.completed;

        }

        return task;

    });

    saveTasks();
    renderTasks();

}


function deleteTask(id){

    tasks =
    tasks.filter(
        task => task.id !== id
    );

    saveTasks();
    renderTasks();

}


function editTask(id){

    const task =
    tasks.find(
        task => task.id === id
    );

    const newTitle =
    prompt(
        "Edit Task",
        task.title
    );

    if(newTitle === null){
        return;
    }

    task.title =
    newTitle.trim();

    saveTasks();
    renderTasks();

}


searchInput.addEventListener(
    "input",
    renderTasks
);


filterButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            filterButtons.forEach(
                b => b.classList.remove("active")
            );

            btn.classList.add("active");

            currentFilter =
            btn.dataset.filter;

            renderTasks();

        }
    );

});
function updateProgress(){

    const completed =
    tasks.filter(
    t=>t.completed
    ).length;

    const percent =
    tasks.length === 0
    ? 0
    : (completed/tasks.length)*100;

    document
    .getElementById("progressBar")
    .style.width =
    percent + "%";
}

function updateStats(){

    totalTasks.textContent =
    tasks.length;

    completedTasks.textContent =
    tasks.filter(
        task => task.completed
    ).length;

    pendingTasks.textContent =
    tasks.filter(
        task => !task.completed
    ).length;

}
function updateClock(){

    const now = new Date();

    document.getElementById("clock")
    .innerText =
    now.toLocaleTimeString();

}

setInterval(updateClock,1000);
updateClock();
function showToast(msg){

    const toast =
    document.getElementById("toast");

    toast.innerText = msg;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);
}