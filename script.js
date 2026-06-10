let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    let title = document.getElementById("title").value;
    let subject = document.getElementById("subject").value;
    let dueDate = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;

    if(title === "" || subject === "" || dueDate === ""){
        alert("Please fill all fields");
        return;
    }

    tasks.push({
        title,
        subject,
        dueDate,
        priority,
        completed:false
    });

    saveTasks();
    renderTasks();

    document.getElementById("title").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";
}

function renderTasks(){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let filter =
    document.getElementById("filter").value;

    let filteredTasks = tasks
    .map((task,index)=>({task,index}))
    .filter(({task})=>{

        let matchesSearch =
        task.title.toLowerCase().includes(search) ||
        task.subject.toLowerCase().includes(search);

        let matchesFilter =
        filter === "all" ||
        (filter === "pending" && !task.completed) ||
        (filter === "completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(({task,index})=>{

        let priorityClass = "";

        if(task.priority==="High")
            priorityClass="priority-high";
        else if(task.priority==="Medium")
            priorityClass="priority-medium";
        else
            priorityClass="priority-low";

        taskList.innerHTML += `
        <div class="task ${task.completed ? "completed" : ""}">
            <h3>${task.title}</h3>
            <p><strong>Subject:</strong> ${task.subject}</p>
            <p><strong>Due:</strong> ${task.dueDate}</p>

            <p class="${priorityClass}">
                ${task.priority} Priority
            </p>

            <div class="buttons">

                <button class="complete-btn"
                onclick="toggleTask(${index})">

                ${task.completed ? "Undo" : "Complete"}

                </button>

                <button class="delete-btn"
                onclick="deleteTask(${index})">

                Delete

                </button>

            </div>
        </div>
        `;
    });

    updateStats();
}

function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

function updateStats(){

    document.getElementById("totalTasks")
    .textContent = tasks.length;

    document.getElementById("completedTasks")
    .textContent =
    tasks.filter(task=>task.completed).length;

    document.getElementById("pendingTasks")
    .textContent =
    tasks.filter(task=>!task.completed).length;
}


// Tracker Page Only

if(document.getElementById("search")){

    document.getElementById("search")
    .addEventListener("keyup", renderTasks);

}

if(document.getElementById("filter")){

    document.getElementById("filter")
    .addEventListener("change", renderTasks);

}

if(document.getElementById("taskList")){

    renderTasks();

}

// Contact Page Only

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",
    function(e){

        e.preventDefault();

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

    });

}