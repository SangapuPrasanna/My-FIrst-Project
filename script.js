const taskForm = document.querySelector("#task-form");
const searchInput = document.querySelector("#search");
const columns = [...document.querySelectorAll(".column")];

function formatDueDate(value) {
  if (!value) return "No due date";
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function updateColumnCount(column) {
  const count = column.querySelectorAll(".task").length;
  const countLabel = column.querySelector(".count");
  if (countLabel) countLabel.textContent = count;
}

function updateSummary() {
  const allTasks = document.querySelectorAll(".task").length;
  const inProgress = document.querySelectorAll(".column")[1]?.querySelectorAll(".task").length ?? 0;
  const completed = document.querySelectorAll(".column")[2]?.querySelectorAll(".task").length ?? 0;
  const statValues = document.querySelectorAll(".stat strong");

  if (statValues[0]) statValues[0].textContent = allTasks;
  if (statValues[1]) statValues[1].textContent = inProgress;
  if (statValues[2]) statValues[2].textContent = completed;
}

taskForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskForm.elements.title.value.trim();
  const description = taskForm.elements.description.value.trim();
  const priority = taskForm.elements.priority.value;
  const status = taskForm.elements.status.value;
  const dueDate = taskForm.elements.due.value;

  if (!title || !dueDate) return;

  const targetColumn = status === "progress"
    ? document.querySelectorAll(".column")[1]
    : status === "done"
      ? document.querySelectorAll(".column")[2]
      : document.querySelectorAll(".column")[0];

  const task = document.createElement("article");
  task.className = "task";

  const priorityLabel = document.createElement("span");
  priorityLabel.className = `priority ${priority.toLowerCase()}`;
  priorityLabel.textContent = priority;

  const heading = document.createElement("h4");
  heading.textContent = title;

  const copy = document.createElement("p");
  copy.textContent = description || "No description provided.";

  const footer = document.createElement("footer");
  footer.textContent = `${status === "done" ? "✓" : "◷"} ${formatDueDate(dueDate)}`;

  task.append(priorityLabel, heading, copy, footer);
  targetColumn.append(task);

  updateColumnCount(targetColumn);
  updateSummary();
  taskForm.reset();
  window.location.hash = "dashboard";
});

searchInput?.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  columns.forEach((column) => {
    column.querySelectorAll(".task").forEach((task) => {
      task.hidden = !task.textContent.toLowerCase().includes(query);
    });
  });
});