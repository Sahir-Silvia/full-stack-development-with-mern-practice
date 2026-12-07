// To-Do List App — FSD404 Week 2 Mini Project (Lesson 48)
// Covers: DOM manipulation (Lessons 41-42), event handling,
// arrays & methods (Lesson 43), localStorage persistence (Lesson 47).

const STORAGE_KEY = 'fsd404-todos';

const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const remainingCount = document.getElementById('remainingCount');
const clearDoneBtn = document.getElementById('clearDoneBtn');
const filterButtons = document.querySelectorAll('.filter-btn');

// State: array of { id, text, done } objects.
let tasks = loadTasks();
let currentFilter = 'all';

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Render the list for the current filter (map/filter in action).
function render() {
  const visible = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.done;
    if (currentFilter === 'done') return task.done;
    return true;
  });

  taskList.innerHTML = '';
  visible.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'flex items-center gap-3 bg-white border rounded-lg px-4 py-2 shadow-sm';
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.className = 'w-4 h-4 accent-indigo-600';
    checkbox.setAttribute('aria-label', 'Mark task complete');

    const span = document.createElement('span');
    span.textContent = task.text;
    span.className = 'flex-1' + (task.done ? ' line-through text-slate-400' : '');

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'text-sm text-red-600 hover:underline';

    li.append(checkbox, span, deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  remainingCount.textContent = remaining;
}

// Add a task (form submit event, with input validation).
taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === '') return;
  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = '';
  saveTasks();
  render();
});

// Event delegation: one listener handles toggle + delete for all rows.
taskList.addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.type === 'checkbox') {
    const task = tasks.find((t) => t.id === id);
    if (task) task.done = event.target.checked;
  } else if (event.target.tagName === 'BUTTON') {
    tasks = tasks.filter((t) => t.id !== id);
  } else {
    return;
  }
  saveTasks();
  render();
});

// Filter buttons.
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.className = 'filter-btn px-3 py-1 rounded-full ' +
        (active ? 'bg-indigo-600 text-white' : 'bg-white border');
    });
    render();
  });
});

// Clear all completed tasks.
clearDoneBtn.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

render();
