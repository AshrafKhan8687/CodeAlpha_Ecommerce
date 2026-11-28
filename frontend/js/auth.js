const API_URL = "http://localhost:5000/api/auth";
const messageBox = document.getElementById("auth-message");

function showMessage(text, isError) {
    messageBox.innerText = text;
    messageBox.style.color = isError ? "red" : "green";
}

// Register
document.getElementById("register-form").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("reg-name").value,
        email: document.getElementById("reg-email").value,
        password: document.getElementById("reg-password").value
    };

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage("Registration ho gaya! Ab login karein.", false);
            this.reset();
        } else {
            showMessage(result.message, true);
        }
    } catch (err) {
        showMessage("Server se connect nahi ho saka. Backend chal raha hai?", true);
    }
});

// Login
document.getElementById("login-form").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        email: document.getElementById("login-email").value,
        password: document.getElementById("login-password").value
    };

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            // Token browser mein save hota hai, taake baad mein user ko pehchana ja sake
            localStorage.setItem("token", result.token);
            localStorage.setItem("userName", result.user.name);
            showMessage(`Welcome, ${result.user.name}! Login ho gaya.`, false);
            this.reset();
        } else {
            showMessage(result.message, true);
        }
    } catch (err) {
        showMessage("Server se connect nahi ho saka. Backend chal raha hai?", true);
    }
});