const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Footer year
document.getElementById("current-year").textContent =
    new Date().getFullYear();

// Load projects from MongoDB through the Express API
async function loadProjects() {
    const projectsContainer = document.getElementById("projects-container");

    try {
        const response = await fetch("/api/projects");

        if (!response.ok) {
            throw new Error("Failed to load projects.");
        }

        const result = await response.json();

        projectsContainer.replaceChildren();

        result.data.forEach(project => {
            const article = document.createElement("article");
            article.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const category = document.createElement("p");
            category.className = "project-category";
            category.textContent = project.category;

            const technologies = document.createElement("p");
            technologies.className = "project-technologies";
            technologies.textContent = project.technologies.join(" • ");

            article.append(title, description, category, technologies);
            projectsContainer.appendChild(article);
        });

    } catch (error) {
        console.error("Project loading error:", error);

        projectsContainer.textContent =
            "Projects could not be loaded. Please try again later.";
    }
}

loadProjects();
// Contact form submission
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = {
        name: contactForm.elements["name"].value.trim(),
        email: contactForm.elements["email"].value.trim(),
        message: contactForm.elements["message"].value.trim()
    };

    contactStatus.textContent = "Sending message...";

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Message submission failed.");
        }

        contactStatus.textContent = result.message;
        contactForm.reset();

    } catch (error) {
        contactStatus.textContent = error.message;
    }
});