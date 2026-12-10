
const loginForm = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");

// Check whether an admin is already logged in
async function checkLogin() {
    try {
        const response = await fetch("/api/auth/me");

        if (response.ok) {
            window.location.href = "/admin/dashboard.html";
        }
    } catch (error) {
        console.error("Session check failed:", error);
    }
}

checkLogin();

// Handle login form submission
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = loginForm.elements["username"].value.trim();
    const password = loginForm.elements["password"].value;

    loginStatus.textContent = "Signing in...";

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Login failed.");
        }

        loginStatus.style.color = "#16803c";
        loginStatus.textContent = "Login successful! Redirecting...";

        window.location.href = "/admin/dashboard.html";

    } catch (error) {
        loginStatus.style.color = "#b42318";
        loginStatus.textContent = error.message;
    }
});
