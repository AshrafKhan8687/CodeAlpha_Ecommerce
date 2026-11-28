const userName = localStorage.getItem("userName");
const token = localStorage.getItem("token");
const navLinks = document.querySelector(".nav-links");

if (navLinks) {
    if (token && userName) {
        const greeting = document.createElement("li");
        greeting.innerHTML = `<span>Hi, ${userName}</span>`;

        const myOrders = document.createElement("li");
        myOrders.innerHTML = `<a href="orders.html">My Orders</a>`;

        const logout = document.createElement("li");
        logout.innerHTML = `<a href="#" id="logout-link">Logout</a>`;

        navLinks.appendChild(greeting);
        navLinks.appendChild(myOrders);
        navLinks.appendChild(logout);

        document.getElementById("logout-link").addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.removeItem("token");
            localStorage.removeItem("userName");
            location.reload();
        });
    } else {
        const login = document.createElement("li");
        login.innerHTML = `<a href="auth.html">Login</a>`;
        navLinks.appendChild(login);
    }
}