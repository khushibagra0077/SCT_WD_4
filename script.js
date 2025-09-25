const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const clearBtn = document.getElementById('clear-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Render tasks
function renderTasks(filter = 'all') {
  taskList.innerHTML = '';

  tasks
    .filter(task => filter === 'all' || (filter === 'active' && !task.completed) || (filter === 'completed' && task.completed))
    .forEach((task, index) => {
      const li = document.createElement('li');
      li.className = 'task' + (task.completed ? ' completed' : '');

      // Task text
      const span = document.createElement('span');
      span.textContent = task.text;
      span.addEventListener('click', () => toggleComplete(index));
      li.appendChild(span);

      // Delete button
      const delBtn = document.createElement('button');
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => deleteTask(index));
      li.appendChild(delBtn);

      taskList.appendChild(li);
    });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add task
addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks(currentFilter);
});

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks(currentFilter);
}

// Toggle completed
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks(currentFilter);
}

// Clear completed
clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  renderTasks(currentFilter);
});

// Filters
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks(currentFilter);
  });
});

// Initial render
renderTasks();