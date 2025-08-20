let tasks = [];
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const allBtn = document.getElementById('all-btn');
const completedBtn = document.getElementById('completed-btn');
const pendingBtn = document.getElementById('pending-btn');

taskForm.addEventListener('submit', addTask);
allBtn.addEventListener('click', showAllTasks);
completedBtn.addEventListener('click', showCompletedTasks);
pendingBtn.addEventListener('click', showPendingTasks);

function addTask(e) {
    e.preventDefault();
    const taskTitle = document.getElementById('task-title').value.trim();
    const taskDescription = document.getElementById('task-description').value.trim();
    const taskDeadline = document.getElementById('task-deadline').value;

    if (taskTitle && taskDescription && taskDeadline) {
        const task = {
            title: taskTitle,
            description: taskDescription,
            deadline: taskDeadline,
            completed: false
        };
        tasks.push(task);
        displayTasks();
        taskForm.reset();
    } else {
        alert('Please fill in all fields');
    }
}

function displayTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskHTML = `
            <li class="task ${task.completed ? 'completed' : ''}">
                <span>${task.title}</span>
                <p>${task.description}</p>
                <p>Deadline: ${new Date(task.deadline).toLocaleString()}</p>
                <button onclick="completeTask(${index})">Complete</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </li>
        `;
        taskList.insertAdjacentHTML('beforeend', taskHTML);
    });
    allBtn.classList.add('active');
    completedBtn.classList.remove('active');
    pendingBtn.classList.remove('active');
}

function completeTask(index) {
    tasks[index].completed = true;
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

function showAllTasks() {
    displayTasks();
    allBtn.classList.add('active');
    completedBtn.classList.remove('active');
    pendingBtn.classList.remove('active');
}

function showCompletedTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        if (task.completed) {
            const taskHTML = `
                <li class="task completed">
                    <span>${task.title}</span>
                    <p>${task.description}</p>
                    <p>Deadline: ${new Date(task.deadline).toLocaleString()}</p>
                    <button onclick="deleteTask(${index})">Delete</button>
                </li>
            `;
            taskList.insertAdjacentHTML('beforeend', taskHTML);
        }
    });
    allBtn.classList.remove('active');
    completedBtn.classList.add('active');
    pendingBtn.classList.remove('active');
}

function showPendingTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        if (!task.completed) {
            const taskHTML = `
                <li class="task">
                    <span>${task.title}</span>
                    <p>${task.description}</p>
                    <p>Deadline: ${new Date(task.deadline).toLocaleString()}</p>
                    <button onclick="completeTask(${index})">Complete</button>
                    <button onclick="deleteTask(${index})">Delete</button>
                </li>
            `;
            taskList.insertAdjacentHTML('beforeend', taskHTML);
        }
    });
    allBtn.classList.remove('active');
    completedBtn.classList.remove('active');
    pendingBtn.classList.add('active');
}