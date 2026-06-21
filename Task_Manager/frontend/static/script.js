const API = "/tasks";   

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const themeToggle = document.getElementById("themeToggle");
const filters = document.querySelectorAll(".filter");

let currentFilter = "all";

// Enable Add button
taskInput.addEventListener("input", () => {
  addBtn.disabled = taskInput.value.trim() === "";
});

// Dark/Light mode
themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️ Light"
    : "🌙 Dark";
};

function loadTasks() {
  fetch(API)
    .then(res => res.json())
    .then(tasks => {
      taskList.innerHTML = "";

      const remaining = tasks.filter(t => !t.completed).length;
      const completed = tasks.filter(t => t.completed).length;

      if (currentFilter === "completed") {
        counter.textContent = `${completed} tasks completed`;
      } else {
        counter.textContent = `${remaining} tasks remaining`;
      }

      const filtered = tasks.filter(t => {
        if (currentFilter === "active") return !t.completed;
        if (currentFilter === "completed") return t.completed;
        return true;
      });

      if (filtered.length === 0) {
        taskList.innerHTML = `<li>No tasks</li>`;
        return;
      }

      filtered.forEach(task => renderTask(task));
    });
}

function renderTask(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.onclick = () => updateTask(task.id, !task.completed, task.text);

  const span = document.createElement("span");
  span.textContent = task.text;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn-edit";
  editBtn.onclick = () => enableEdit(li, task);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn-delete";
  deleteBtn.onclick = () =>
    fetch(`${API}/${task.id}`, { method: "DELETE" }).then(loadTasks);

  li.append(checkbox, span, editBtn, deleteBtn);
  taskList.appendChild(li);
}

function enableEdit(li, task) {
  li.innerHTML = "";

  const editInput = document.createElement("input");
  editInput.value = task.text;

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.className = "btn-edit";

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.className = "btn-delete";

  saveBtn.onclick = () => {
    const newText = editInput.value.trim();
    if (!newText) return;
    updateTask(task.id, task.completed, newText);
  };

  cancelBtn.onclick = () => loadTasks();

  li.append(editInput, saveBtn, cancelBtn);
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, completed: false })
  }).then(() => {
    taskInput.value = "";
    addBtn.disabled = true;
    loadTasks();
  });
}

function updateTask(id, completed, text) {
  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, completed })
  }).then(loadTasks);
}

// Filters
filters.forEach(btn => {
  btn.onclick = () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    loadTasks();
  };
});

loadTasks();