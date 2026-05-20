const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const remainingCount = document.getElementById('remainingCount');
const clearCompleted = document.getElementById('clearCompleted');

const STORAGE_KEY = 'minimal-todo-items';
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getRemainingCount() {
  return todos.filter((todo) => !todo.completed).length;
}

function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const listItem = document.createElement('li');
    listItem.className = `todo-item${todo.completed ? ' completed' : ''}`;

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const text = document.createElement('span');
    text.textContent = todo.text;

    label.appendChild(checkbox);
    label.appendChild(text);

    const removeButton = document.createElement('button');
    removeButton.textContent = '✕';
    removeButton.setAttribute('aria-label', `Remove ${todo.text}`);
    removeButton.addEventListener('click', () => deleteTodo(todo.id));

    listItem.appendChild(label);
    listItem.appendChild(removeButton);
    todoList.appendChild(listItem);
  });

  remainingCount.textContent = `${getRemainingCount()} remaining`;
}

function addTodo(text) {
  todos.push({
    id: Date.now().toString(),
    text,
    completed: false,
  });
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompletedTodos() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (!text) {
    return;
  }

  addTodo(text);
  todoInput.value = '';
  todoInput.focus();
});

clearCompleted.addEventListener('click', clearCompletedTodos);

renderTodos();
