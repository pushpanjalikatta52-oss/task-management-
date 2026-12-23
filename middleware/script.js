
const API_URL = "https://YOUR-BACKEND-NAME.onrender.com/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskId = document.getElementById("taskId");
const title = document.getElementById("title");
const description = document.getElementById("description");
const status = document.getElementById("status");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const tasksContainer = document.getElementById("tasks");
const message = document.getElementById("message");
const search = document.getElementById("search");

let allTasks = [];

function showMessage(text) {
    message.textContent = text;
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const data = await response.json();

        allTasks = Array.isArray(data)
            ? data
            : data.tasks || data.data || [];

        displayTasks(allTasks);
    } catch (error) {
        tasksContainer.innerHTML =
            "<p>Unable to load tasks. Check your backend URL and connection.</p>";

        showMessage(error.message);
    }
}

function displayTasks(tasks) {
    if (!tasks.length) {
        tasksContainer.innerHTML = "<p>No tasks available.</p>";
        return;
    }

    tasksContainer.innerHTML = tasks.map(task => `
        <div class="task-card">
            <h3>${escapeHTML(task.title)}</h3>

            <p>
                <strong>Description:</strong>
                ${escapeHTML(task.description || "No description")}
            </p>

            <p>
                <strong>Status:</strong>
                ${escapeHTML(task.status || "Pending")}
            </p>

            <p>
                <strong>Priority:</strong>
                ${escapeHTML(task.priority || "Medium")}
            </p>

            <p>
                <strong>Due Date:</strong>
                ${task.dueDate
                    ? escapeHTML(String(task.dueDate).split("T")[0])
                    : "Not specified"}
            </p>

            <div class="task-actions">
                <button class="edit-btn"
                    onclick="editTask('${escapeHTML(task._id)}')">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask('${escapeHTML(task._id)}')">
                    Delete
                </button>
            </div>
        </div>
    `).join("");
}

taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskData = {
        title: title.value.trim(),
        description: description.value.trim(),
        status: status.value,
        priority: priority.value,
        dueDate: dueDate.value || null
    };

    try {
        const id = taskId.value;

        const response = await fetch(
            id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL,
            {
                method: id ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(taskData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save task");
        }

        showMessage(id ? "Task updated successfully!" : "Task added successfully!");

        resetForm();
        await loadTasks();
    } catch (error) {
        showMessage(error.message);
    }
});

function editTask(id) {
    const task = allTasks.find(item => item._id === id);

    if (!task) {
        showMessage("Task not found.");
        return;
    }

    taskId.value = task._id;
    title.value = task.title || "";
    description.value = task.description || "";
    status.value = task.status || "Pending";
    priority.value = task.priority || "Medium";
    dueDate.value = task.dueDate
        ? String(task.dueDate).split("T")[0]
        : "";

    document.getElementById("formTitle").textContent = "Edit Task";
    document.getElementById("submitBtn").textContent = "Update Task";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            { method: "DELETE" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete task");
        }

        showMessage("Task deleted successfully!");
        await loadTasks();
    } catch (error) {
        showMessage(error.message);
    }
}

function resetForm() {
    taskForm.reset();
    taskId.value = "";

    document.getElementById("formTitle").textContent = "Add New Task";
    document.getElementById("submitBtn").textContent = "Add Task";
    document.getElementById("cancelBtn").hidden = true;
}

document.getElementById("cancelBtn").addEventListener("click", resetForm);

search.addEventListener("input", function() {
    const searchText = search.value.toLowerCase();

    const filteredTasks = allTasks.filter(task =>
        (task.title || "").toLowerCase().includes(searchText)
    );

    displayTasks(filteredTasks);
});

loadTasks();
