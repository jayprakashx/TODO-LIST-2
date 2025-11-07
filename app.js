
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');

let tasks = []; 

function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) {
      
        tasks = JSON.parse(data);
    }
   
    renderTasks();
}


function saveTasks() {
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function renderTasks() {
    
    todoList.innerHTML = ''; 

    tasks.forEach((task, index) => {
       
        const listItem = document.createElement('li');
        
       
        if (task.completed) {
            listItem.classList.add('completed');
        }

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        
        checkbox.addEventListener('change', () => toggleComplete(index));
        
       
        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;
        
       
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        
        listItem.appendChild(checkbox);
        listItem.appendChild(textSpan);
        listItem.appendChild(deleteBtn);
        
      
        todoList.appendChild(listItem);
    });
}

/**
 * Adds a new task to the array and updates storage/UI.
 * @param {string} text - The text of the new task.
 */
function addTask(text) {
    if (text.trim() === '') return;

    const newTask = {
        
        id: Date.now(), 
        text: text.trim(),
        completed: false
    };

    tasks.push(newTask);
    
   
    renderTasks();
    saveTasks();
    todoInput.value = ''; 
}

/**
 * Toggles the 'completed' status of a task and updates storage/UI.
 * @param {number} index - The array index of the task to toggle.
 */
function toggleComplete(index) {
    
    tasks[index].completed = !tasks[index].completed; 

    renderTasks();
    saveTasks();
}

/**
 * Deletes a task from the array and updates storage/UI.
 * @param {number} index - The array index of the task to delete.
 */
function deleteTask(index) {
 
    tasks.splice(index, 1); 

    renderTasks();
    saveTasks();
}

addTodoBtn.addEventListener('click', () => {
    addTask(todoInput.value);
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask(todoInput.value);
    }
});


document.addEventListener('DOMContentLoaded', loadTasks);
