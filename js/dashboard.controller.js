import { ProjectService } from "../services/project.service.js";
import { TaskService } from "../services/task.service.js";
import { EmptyStateUI } from "../ui/empty-state.ui.js";
import { formatDate } from "../helpers/date.helper.js";

// RENDER STATISTICS
function renderStatistics(projects, tasks) {
    const totalProjects = projects.length;
    const totalTasks = tasks.length;

    const inProgressTasks = tasks.filter(
        task => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
        task => task.status === "done"
    ).length;

    document.getElementById("totalProjects").textContent =
        totalProjects;

    document.getElementById("totalTasks").textContent =
        totalTasks;

    document.getElementById("inProgressTasks").textContent =
        inProgressTasks;

    document.getElementById("completedTasks").textContent =
        completedTasks;
}

// RENDER PROJECT OVERVIEW
function renderProjectOverview(projects, tasks) {
    const container = document.getElementById("projectOverviewList");

    container.replaceChildren();

    // EMPTY STATE
    if (projects.length === 0) {
        container.appendChild(
            EmptyStateUI.render({
                icon: "bi-folder2-open",
                title: "No projects yet",
                description: "Create projects to track their progress."
            })
        );

        return;
    }

    // RENDER PROJECT ITEMS
    projects.forEach(project => {
        const projectTasks = tasks.filter(
            task => task.projectId === project.id
        );

        const totalTasks = projectTasks.length;

        const completedTasks = projectTasks.filter(
            task => task.status === "done"
        ).length;

        const progress = totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0;

        const element = document.createElement("div");

        element.className = "project-overview-item";

        element.innerHTML = `
            <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="project-name fw-semibold"></span>

                <span class="text-body-secondary small">
                    ${progress}%
                </span>
            </div>

            <div class="progress mb-2"
                role="progressbar"
                aria-label="Project progress"
                aria-valuenow="${progress}"
                aria-valuemin="0"
                aria-valuemax="100">

                <div class="progress-bar"
                    style="width: ${progress}%">
                </div>

            </div>

            <small class="text-body-secondary">
                ${completedTasks} / ${totalTasks} tasks completed
            </small>
        `;

        element.querySelector(".project-name").textContent =
            project.name;

        container.appendChild(element);
    });
}

// --- RENDER RECENT TASKS ---

function renderRecentTasks(tasks, projects) {
    const container = document.getElementById("recentTasksList");

    const statuses = {
        "todo": { label: "To Do", color: "secondary" },
        "in-progress": { label: "In Progress", color: "primary" },
        "done": { label: "Done", color: "success" }
    };

    const recentTasks = [...tasks]
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 5);

    container.replaceChildren();

    // --- EMPTY STATE ---

    if (recentTasks.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.appendChild(
            EmptyStateUI.render({
                icon: "bi-list-task",
                title: "No tasks yet",
                description: "Your recent tasks will appear here."
            })
        );

        row.appendChild(cell);
        container.appendChild(row);

        return;
    }

    // RENDER RECENT TASK ROWS
    recentTasks.forEach(task => {
        const project = projects.find(
            item => item.id === task.projectId
        );

        const status = statuses[task.status] ?? statuses.todo;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="recent-task-title fw-semibold"></td>

            <td class="recent-task-project"></td>

            <td>
                <span class="badge text-bg-${status.color}">
                    ${status.label}
                </span>
            </td>

            <td class="recent-task-date text-nowrap"></td>
        `;

        row.querySelector(".recent-task-title").textContent =
            task.title;

        row.querySelector(".recent-task-project").textContent =
            project?.name || "Unknown Project";

        row.querySelector(".recent-task-date").textContent =
            task.dueDate != null ? formatDate(task.dueDate) : "—";

        container.appendChild(row);
    });
}

// RENDER DASHBOARD
function renderDashboard() {
    const projects = ProjectService.getAll();
    const tasks = TaskService.getAll();

    renderStatistics(projects, tasks);
    renderProjectOverview(projects, tasks);
    renderRecentTasks(tasks, projects);
}

// INITIALIZE DASHBOARD PAGE
export function initDashboard() {
    renderDashboard();
}