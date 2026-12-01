
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const empty = document.getElementById("emptyMessage");
const count = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";

  const visible = tasks.filter(task =>
    filter === "all" ||
    (filter === "completed" && task.done) ||
    (filter === "pending" && !task.done)
  );

  visible.forEach(task => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    li.appendChild(span);

    const complete = document.createElement("button");
    complete.textContent = task.done ? "Undo" : "Done";
    complete.onclick = () => {
      task.done = !task.done;
      save();
      render();
    };

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.className = "edit";
    edit.onclick = () => {
      const updated = prompt("Edit task:", task.text);
      if (updated && updated.trim()) {
        task.text = updated.trim();
        save();
        render();
      }
    };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    };

    li.append(complete, edit, del);
    list.appendChild(li);
  });

  empty.style.display = visible.length ? "none" : "block";
  count.textContent = `${tasks.filter(t => !t.done).length} pending | ${tasks.filter(t => t.done).length} completed`;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!input.value.trim()) return;

  tasks.push({
    id: Date.now(),
    text: input.value.trim(),
    done: false
  });

  input.value = "";
  save();
  render();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.onclick = () => {
    filter = button.dataset.filter;
    render();
  };
});

render();
