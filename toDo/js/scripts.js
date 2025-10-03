// SELEÇÃO DE ELEMENTOS
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#task-list ul");
const editForm = document.querySelector("#edit-form");
const editInput = document.querySelector("#edit-input");
const cancelEditBtn = document.querySelector("#cancel-edit");
const searchInput = document.querySelector("#search-input");
const filterSelect = document.querySelector("#filter-select");

let oldInputValue;

// FUNÇÕES

/**
Salva todas as tarefas atuais do DOM no localStorage.
 */
const saveTodosToLocalStorage = () => {
    const allTasks = document.querySelectorAll("#task-list li");
    const todosArray = [];

    allTasks.forEach((task) => {
        const taskText = task.querySelector("span").innerText;
        const isDone = task.classList.contains("done");
        todosArray.push({ text: taskText, done: isDone });
    });

    localStorage.setItem("todos", JSON.stringify(todosArray));
};

/**
Carrega as tarefas do localStorage e as exibe na página.
 */
const loadTodosFromLocalStorage = () => {
    const todosJSON = localStorage.getItem("todos");

    if (todosJSON) {
        const todosArray = JSON.parse(todosJSON);
        todosArray.forEach((task) => {
            createTask(task.text, task.done);
        });
    }
};

/**
 Cria os elementos HTML para uma nova tarefa e a adiciona na lista.
 */
const createTask = (text, isDone = false) => {
    const taskItem = document.createElement("li");
    if (isDone) {
        taskItem.classList.add("done");
    }

    const taskText = document.createElement("span");
    taskText.innerText = text;
    taskItem.appendChild(taskText);

    const finishBtn = document.createElement("button");
    finishBtn.classList.add("finish-task");
    finishBtn.innerHTML = '<i class="fas fa-check"></i>';
    taskItem.appendChild(finishBtn);

    const editBtn = document.createElement("button");
    editBtn.classList.add("edit-task");
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    taskItem.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-task");
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
    taskItem.appendChild(deleteBtn);

    todoList.appendChild(taskItem);
};

const toggleForms = () => {
    editForm.style.display = editForm.style.display === "none" || editForm.style.display === "" ? "flex" : "none";
    todoForm.style.display = todoForm.style.display === "none" ? "flex" : "none";
    document.querySelector("#tasks").style.display = document.querySelector("#tasks").style.display === "none" ? "block" : "none";
    document.querySelector("#toolbar").style.display = document.querySelector("#toolbar").style.display === "none" ? "flex" : "none";
};

const updateTask = (newText) => {
    const allTasks = document.querySelectorAll("#task-list li");

    allTasks.forEach((task) => {
        const taskTextElement = task.querySelector("span");
        if (taskTextElement.innerText === oldInputValue) {
            taskTextElement.innerText = newText;
            saveTodosToLocalStorage();
        }
    });
};

const searchTasks = (searchTerm) => {
    const allTasks = document.querySelectorAll("#task-list li");
    const normalizedSearch = searchTerm.toLowerCase();

    allTasks.forEach((task) => {
        const taskText = task.querySelector("span").innerText.toLowerCase();
        task.style.display = taskText.includes(normalizedSearch) ? "flex" : "none";
    });
};

const filterTasks = (filterValue) => {
    const allTasks = document.querySelectorAll("#task-list li");

    allTasks.forEach((task) => {
        let show = true;
        const isCompleted = task.classList.contains("done");
        if (filterValue === "completed" && !isCompleted) show = false;
        if (filterValue === "uncompleted" && isCompleted) show = false;
        task.style.display = show ? "flex" : "none";
    });
};

// EVENTOS

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputValue = todoInput.value;

    if (inputValue) {
        createTask(inputValue);
        saveTodosToLocalStorage();
        todoInput.value = "";
        todoInput.focus();
    }
});

document.addEventListener("click", (e) => {
    const targetEl = e.target;
    const parentEl = targetEl.closest("li");

    if (!parentEl) return;

    if (targetEl.classList.contains("finish-task") || targetEl.closest(".finish-task")) {
        parentEl.classList.toggle("done");
        saveTodosToLocalStorage();
    }

    if (targetEl.classList.contains("delete-task") || targetEl.closest(".delete-task")) {
        parentEl.remove();
        saveTodosToLocalStorage();
    }

    if (targetEl.classList.contains("edit-task") || targetEl.closest(".edit-task")) {
        toggleForms();
        const taskText = parentEl.querySelector("span").innerText;
        editInput.value = taskText;
        oldInputValue = taskText;
    }
});

cancelEditBtn.addEventListener("click", (e) => {
    e.preventDefault();
    toggleForms();
});

editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newText = editInput.value;

    if (newText) {
        updateTask(newText);
    }
    toggleForms();
});

searchInput.addEventListener("keyup", (e) => {
    searchTasks(e.target.value);
});

filterSelect.addEventListener("change", (e) => {
    filterTasks(e.target.value);
});

// INICIALIZAÇÃO
// Remove o item de exemplo inicial do HTML
const sampleTask = document.querySelector("#task-list ul li");
if (sampleTask && sampleTask.querySelector("span").innerText === "Task 1") {
    sampleTask.remove();
}

// Carrega as tarefas salvas ao iniciar a página
loadTodosFromLocalStorage();