# Devnizer

A Developer Task Manager designed to help developers organize projects, manage tasks, track progress, and improve productivity through a clean and responsive interface.

## Project Information

| Property | Value |
| --- | --- |
| Application Name | Devnizer |
| Application ID | devnizer |
| Version | 1.0.0 |
| Application Type | Single Page Application (SPA) |
| Data Storage | localStorage |
| Hosting | GitHub Pages |
| Status | Completed & Deployed |

## Live Demo

[Launch Devnizer](https://shukri-alzoubi.github.io/devnizer/)

## Features

### Dashboard

- Project and task statistics.
- In-progress and completed task counts.
- Project progress overview.
- Recent tasks.
- Dynamic data visualization.

### Projects Management

- Create, view, edit, and delete projects.
- Search projects by name and description.
- Filter projects by status.
- Track project completion progress.
- Prevent deletion of projects with associated tasks.

### Tasks Management

- Create, view, edit, and delete tasks.
- Associate tasks with projects.
- Assign task priorities and statuses.
- Set optional due dates.
- Search and filter tasks.
- Switch between List and Kanban views.

### Kanban Board

- To Do, In Progress, and Done columns.
- Task status management.
- Dynamic column counts.
- Synchronization with List View.
- Search and filtering support.

### General Features

- Responsive application layout.
- Hash-based SPA navigation.
- Dashboard default route.
- Custom 404 page.
- Reusable UI components.
- Form validation.
- Confirmation dialogs.
- Toast notifications.
- Loading and empty states.
- Persistent local data storage.

## Screenshots

### Dashboard

![Dashboard](./assets/screenshots/dashboard.png)

### Projects

![Projects](./assets/screenshots/projects.png)

### Tasks — List View

![Tasks List](./assets/screenshots/tasks-list.png)

### Tasks — Kanban View

![Kanban Board](./assets/screenshots/tasks-kanban.png)

### Project Modal

![Project Modal](./assets/screenshots/project-modal.png)

### Task Modal

![Task Modal](./assets/screenshots/task-modal.png)

### 404 Page

![404 Page](./assets/screenshots/404.png)

### Mobile Layout

<img src="./assets/screenshots/mobile.png" alt="Mobile Layout" width="320">

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Custom styling and responsive layouts |
| JavaScript ES6+ | Application logic |
| JavaScript ES Modules | Modular architecture |
| Bootstrap 5 | UI framework |
| Bootstrap Icons | Application icons |
| localStorage | Persistent client-side storage |
| Git | Version control |
| GitHub | Repository management |
| GitHub Pages | Static application hosting |

## Application Architecture

Devnizer follows a modular architecture that separates application logic, data management, navigation, and user interface components.

| Layer | Responsibility |
| --- | --- |
| Configuration | Application settings and route definitions |
| Pages | Static HTML page templates |
| Controllers | Application logic and event handling |
| Components | Reusable interface elements |
| Models | Project and task data structures |
| Services | Data management and storage operations |
| Helpers | Shared utility functions |
| UI | Shared user interface utilities |
| Modals | Forms and confirmation dialogs |
| Styles | Application styling and responsive design |

## Project Structure

```text
devnizer/
├── assets/
│   └── screenshots/
├── components/
├── css/
├── docs/
├── helpers/
├── js/
├── modals/
├── models/
├── pages/
├── services/
├── ui/
├── index.html
└── README.md
```

## Application Routes

| Route | Page |
| --- | --- |
| #dashboard | Dashboard |
| #projects | Projects |
| #tasks | Tasks |
| #404 | Page Not Found |

An empty route redirects to the Dashboard. Unregistered routes display the custom 404 page.

## Getting Started

### Prerequisites

- Modern web browser.
- Git.
- Local development server.

### Installation

Clone the repository:

```bash
git clone https://github.com/shukri-alzoubi/devnizer.git
```

Navigate to the project directory:

```bash
cd devnizer
```

### Running the Application

Using Visual Studio Code:

1. Open the project directory.
2. Install the Live Server extension if needed.
3. Open index.html using Live Server.
4. Launch the application in your browser.

No package installation or build process is required.

An internet connection is required to load Bootstrap and Bootstrap Icons from their CDN sources.

## Data Storage

Devnizer uses the browser's localStorage API to persist application data.

| Storage Key | Description |
| --- | --- |
| devnizer_projects | Stored project records |
| devnizer_tasks | Stored task records |

Application data remains available after refreshing or reopening the application in the same browser and origin.

Data is stored locally and is not synchronized between browsers or devices. Clearing browser site data removes stored projects and tasks.

## Development Workflow

The application was developed using a structured, phase-based development workflow.

Each development phase was implemented in a dedicated Git branch before being merged into the main branch.

Development phases include:

1. Documentation and Planning
2. Application Shell
3. Navigation
4. Storage and Data Models
5. Shared Modals and UI
6. Dashboard UI
7. Projects UI
8. Tasks UI
9. Projects Logic
10. Tasks Logic
11. Kanban Logic
12. Dashboard Logic
13. Testing
14. Deployment

## Testing

Devnizer underwent manual functional testing covering:

- Application shell and navigation.
- Projects and tasks management.
- Dashboard statistics.
- Kanban board synchronization.
- Data integrity and persistence.
- Responsive design.
- Accessibility.
- Validation and error handling.
- Shared UI components.

No issues were reported during the final manual testing phase.

For additional information, see the [Testing Report](./docs/testing.docs.md).

## Deployment

Devnizer is deployed as a static web application using GitHub Pages.

- Hosting: GitHub Pages
- Source Branch: main
- Source Directory: / (root)
- Version: 1.0.0

[Live Application](https://shukri-alzoubi.github.io/devnizer/)

No backend server, external database, package installation,
or build process is required.

## Project Documentation

- [Project Requirements](./docs/requirements.docs.md)
- [Testing Report](./docs/testing.docs.md)

## Author

**Shukri Alzoubi — ShukriCode**

GitHub: [shukri-alzoubi](https://github.com/shukri-alzoubi)

---

Devnizer — Organize projects. Manage tasks. Track progress.
