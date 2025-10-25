// DOM Element References
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// --- Core Functions ---
/**
 * Loads tasks from Local Storage and renders them.
 */
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    taskList.innerHTML = ''; // Clear current list
    tasks.forEach(task => renderTask(task));
}
/**
 * Saves the current list of tasks to Local Storage.
 */
function saveTasks() {
    // Collect all task data from the DOM
    const tasks = Array.from(taskList.querySelectorAll('.task-item')).map(item => ({
        id: item.dataset.id,
        text: item.querySelector('.task-text').textContent,
        isDone: item.classList.contains('done')
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
/**
 * Renders a single task object as an <li> element.
 * @param {object} task - The task object {id, text, isDone}
 */
function renderTask(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.isDone ? 'done' : ''}`;
    li.dataset.id = task.id;

    // Task structure: Checkbox, Text, Actions (Edit/Delete)
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" ${task.isDone ? 'checked' : ''} class="task-checkbox">
            <span class="task-text">${task.text}</span>
        </div>
        <div class="task-actions">
            <button class="edit-btn" title="Edit Task"><i class="fas fa-edit"></i></button>
            <button class="delete-btn" title="Delete Task"><i class="fas fa-trash-alt"></i></button>
        </div>
    `;

    taskList.appendChild(li);
}
/**
 * Adds a new task to the list and saves it.
 */
function addTask() {
    const text = taskInput.value.trim();

    if (text === '') {
        alert('Task cannot be empty!');
        return;
    }

    const newTask = {
        id: Date.now().toString(), // Simple unique ID
        text: text,
        isDone: false
    };

    renderTask(newTask);
    saveTasks();
    taskInput.value = ''; // Clear input
}

/**
 * Handles all click events within the task list (Check, Edit, Delete).
 * @param {Event} e - The click event.
 */
function handleTaskActions(e) {
    const target = e.target.closest('button, input[type="checkbox"]');
    if (!target) return; // Not a target we care about

    const taskItem = target.closest('.task-item');
    if (!taskItem) return;

    if (target.classList.contains('task-checkbox')) {
        // --- Mark as Done functionality ---
        taskItem.classList.toggle('done');
        saveTasks();
    } else if (target.classList.contains('delete-btn') || target.closest('.delete-btn')) {
        // --- Delete functionality ---
        taskList.removeChild(taskItem);
        saveTasks();
    } else if (target.classList.contains('edit-btn') || target.closest('.edit-btn')) {
        // --- Edit functionality ---
        editTask(taskItem);
    }
}

/**
 * Allows the user to edit the text of a task.
 * @param {HTMLElement} taskItem - The <li> element of the task.
 */
function editTask(taskItem) {
    const taskTextSpan = taskItem.querySelector('.task-text');
    const oldText = taskTextSpan.textContent;

    // Prompt for new text
    const newText = prompt('Edit your task:', oldText);

    if (newText !== null) {
        const trimmedText = newText.trim();
        if (trimmedText === '') {
            alert('Task text cannot be empty after editing.');
            return;
        }
        taskTextSpan.textContent = trimmedText;
        saveTasks();
    }
}

// --- Event Listeners and Initialization ---
// 1. Load tasks on page load
loadTasks();
// 2. Add Task button click
addTaskBtn.addEventListener('click', addTask);
// 3. Add task on 'Enter' key press in the input field
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
// 4. Handle all task actions (checkbox, edit, delete)
taskList.addEventListener('click', handleTaskActions);
