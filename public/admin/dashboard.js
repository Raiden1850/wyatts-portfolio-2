
const projectsContainer = document.getElementById("admin-projects");
const messagesContainer = document.getElementById("admin-messages");

const projectStatus = document.getElementById("project-status");
const messageStatus = document.getElementById("message-status");

const projectDialog = document.getElementById("project-dialog");
const projectForm = document.getElementById("project-form");
const projectDialogTitle = document.getElementById("project-dialog-title");
const projectFormStatus = document.getElementById("project-form-status");

const addProjectButton = document.getElementById("add-project-button");
const cancelProjectButton = document.getElementById("cancel-project-button");
const logoutButton = document.getElementById("logout-button");
const refreshMessagesButton = document.getElementById("refresh-messages-button");

let editingProjectId = null;

// Safely create HTML elements using textContent
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Check admin authentication
async function checkAuthentication() {
    try {
        const response = await fetch("/api/auth/me");

        if (!response.ok) {
            window.location.href = "/admin/login.html";
            return false;
        }

        return true;
    } catch (error) {
        window.location.href = "/admin/login.html";
        return false;
    }
}

// Load all projects
async function loadProjects() {
    projectsContainer.replaceChildren(
        createElement("p", "", "Loading projects...")
    );

    try {
        const response = await fetch("/api/projects");
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load projects.");
        }

        projectsContainer.replaceChildren();

        if (result.data.length === 0) {
            projectsContainer.appendChild(
                createElement("p", "", "No projects have been added yet.")
            );
            return;
        }

        result.data.forEach(project => {
            const card = createElement("article", "admin-project-card");

            const title = createElement("h3", "", project.title);
            const description = createElement("p", "", project.description);

            const category = createElement(
                "p",
                "admin-project-meta",
                `Category: ${project.category}`
            );

            const technologies = createElement(
                "p",
                "",
                `Technologies: ${project.technologies.join(", ")}`
            );

            const actions = createElement("div", "admin-card-actions");

            const editButton = createElement("button", "edit-button", "Edit");
            editButton.type = "button";

            editButton.addEventListener("click", () => {
                openEditDialog(project);
            });

            const deleteButton = createElement(
                "button",
                "delete-button",
                "Delete"
            );

            deleteButton.type = "button";

            deleteButton.addEventListener("click", () => {
                deleteProject(project._id, project.title);
            });

            actions.append(editButton, deleteButton);
            card.append(title, description, category, technologies, actions);

            projectsContainer.appendChild(card);
        });

    } catch (error) {
        projectsContainer.replaceChildren(
            createElement("p", "", error.message)
        );
    }
}

// Open the dialog for a new project
function openAddDialog() {
    editingProjectId = null;

    projectForm.reset();

    projectDialogTitle.textContent = "Add Project";
    projectFormStatus.textContent = "";

    projectDialog.showModal();
}

// Open the dialog to edit an existing project
function openEditDialog(project) {
    editingProjectId = project._id;

    projectForm.elements["title"].value = project.title;
    projectForm.elements["description"].value = project.description;
    projectForm.elements["technologies"].value =
        project.technologies.join(", ");
    projectForm.elements["category"].value = project.category;

    projectDialogTitle.textContent = "Edit Project";
    projectFormStatus.textContent = "";

    projectDialog.showModal();
}

// Save a new or updated project
projectForm.addEventListener("submit", async event => {
    event.preventDefault();

    const projectData = {
        title: projectForm.elements["title"].value.trim(),
        description: projectForm.elements["description"].value.trim(),
        technologies: projectForm.elements["technologies"].value
            .split(",")
            .map(item => item.trim())
            .filter(Boolean),
        category: projectForm.elements["category"].value.trim()
    };

    if (projectData.technologies.length === 0) {
        projectFormStatus.textContent =
            "Enter at least one technology.";
        return;
    }

    const isEditing = Boolean(editingProjectId);

    const url = isEditing
        ? `/api/projects/${editingProjectId}`
        : "/api/projects";

    const method = isEditing ? "PUT" : "POST";

    projectFormStatus.textContent = "Saving project...";

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(projectData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save project.");
        }

        projectDialog.close();

        projectForm.reset();
        editingProjectId = null;

        projectStatus.textContent = result.message;

        await loadProjects();

    } catch (error) {
        projectFormStatus.textContent = error.message;
    }
});

// Delete a project
async function deleteProject(id, title) {
    const confirmed = window.confirm(
        `Are you sure you want to delete "${title}"?`
    );

    if (!confirmed) {
        return;
    }

    projectStatus.textContent = "Deleting project...";

    try {
        const response = await fetch(`/api/projects/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete project.");
        }

        projectStatus.textContent = result.message;

        await loadProjects();

    } catch (error) {
        projectStatus.textContent = error.message;
    }
}

// Load contact messages
async function loadMessages() {
    messagesContainer.replaceChildren(
        createElement("p", "", "Loading messages...")
    );

    try {
        const response = await fetch("/api/contact");
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load messages.");
        }

        messagesContainer.replaceChildren();

        if (result.data.length === 0) {
            messagesContainer.appendChild(
                createElement("p", "", "No contact messages yet.")
            );
            return;
        }

        result.data.forEach(message => {
            const card = createElement("article", "admin-message-card");

            const name = createElement("h3", "", message.name);

            const email = createElement("p", "", message.email);

            const content = createElement("p", "", message.message);

            const date = createElement(
                "p",
                "admin-message-date",
                `Received: ${new Date(message.createdAt).toLocaleString()}`
            );

            card.append(name, email, content, date);

            messagesContainer.appendChild(card);
        });

        messageStatus.textContent =
            `${result.count} message(s) received.`;

    } catch (error) {
        messagesContainer.replaceChildren(
            createElement("p", "", error.message)
        );
    }
}

// Logout
async function logout() {
    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Unable to log out.");
        }

        window.location.href = "/admin/login.html";

    } catch (error) {
        alert(error.message);
    }
}

// Button event listeners
addProjectButton.addEventListener("click", openAddDialog);

cancelProjectButton.addEventListener("click", () => {
    projectDialog.close();
});

logoutButton.addEventListener("click", logout);

refreshMessagesButton.addEventListener("click", loadMessages);

// Initialize dashboard
async function initializeDashboard() {
    const authenticated = await checkAuthentication();

    if (!authenticated) {
        return;
    }

    await Promise.all([
        loadProjects(),
        loadMessages()
    ]);
}

initializeDashboard();
