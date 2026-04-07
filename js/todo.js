const form = document.getElementById('addForm');
const input = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const footer = document.getElementById('footer');
const taskCount = document.getElementById('taskCount');
const clearCompleted = document.getElementById('clearCompleted');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function save() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item' + (task.done ? ' completed' : '');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.done;
        checkbox.addEventListener('change', () => toggle(index));

        const label = document.createElement('span');
        label.className = 'task-label';
        label.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '×';
        deleteBtn.setAttribute('aria-label', 'Delete task');
        deleteBtn.addEventListener('click', () => remove(index));

        li.append(checkbox, label, deleteBtn);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(t => !t.done).length;
    taskCount.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} left`;
    footer.hidden = tasks.length === 0;
}

function add(text) {
    tasks.push({ text, done: false });
    save();
    render();
}

function toggle(index) {
    tasks[index].done = !tasks[index].done;
    save();
    render();
}

function remove(index) {
    tasks.splice(index, 1);
    save();
    render();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
        add(text);
        input.value = '';
    }
});

clearCompleted.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.done);
    save();
    render();
});

render();
