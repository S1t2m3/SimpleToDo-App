const form=document.querySelector("form"); 
const allTask=document.querySelector(".allTask");
const input=document.getElementById("task");
//to save the task in localStorage
function saveTasks() {
    const tasks=[];
    document.querySelectorAll(".task-text").forEach((task) => {
        tasks.push({
            text:task.textContent,
            completed:task.classList.contains("completed")
        });
    });
    //
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//to create a task
function createTask(text, completed = false) {
    const parent=document.createElement("div");
    parent.className="parent";

    const task=document.createElement("p");
    task.className="task-text";
    task.textContent=text;

    const deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    deleteButton.className="btn";

    const doneButton=document.createElement("button");
    doneButton.textContent="Done";
    doneButton.className="btn";

    const btnContainer=document.createElement("div");
    btnContainer.append(deleteButton,doneButton);
    //handles already done task after fetching 
    if (completed) {
        task.classList.add("completed");
        doneButton.disabled = true;
    }
    //appends all these tak and buttons in a single parent 
    parent.append(task,btnContainer);
    //appends each task in parent div
    allTask.append(parent);

    //Listens Event at delete Button
    deleteButton.addEventListener("click", () => {
        parent.remove();
        saveTasks();
    });
    //Listens Event at done Button
    doneButton.addEventListener("click", () => {
        task.classList.add("completed");
        doneButton.disabled = true;
        saveTasks();
    });
}

//Listens event at form element 
form.addEventListener("submit", (e) => {
    e.preventDefault();
    //removes extra whitespaces from the text
    const text=input.value.trim();
    //if text is empty then just return
    if (!text) return;
    //otherwise call the createTask along with text
    createTask(text);
    //saves task 
    saveTasks();
    form.reset(); //resets form after submitting
});

// Loading the saved task after reloading 
function loadTasks() {
    const storedTasks=JSON.parse(localStorage.getItem("tasks")) || [];
//looping over each object of array stored in localStorage
    storedTasks.forEach((item) => {
        //again call createTask to show in the UI
        createTask(item.text, item.completed);
    });
}

loadTasks();   // IMPORTANT

