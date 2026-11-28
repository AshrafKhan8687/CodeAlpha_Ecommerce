const ordersContainer = document.getElementById("orders-container");
const savedToken = localStorage.getItem("token");

async function loadOrders() {
    if (!savedToken) {
        ordersContainer.innerHTML = `<p>Orders dekhne ke liye pehle <a href="auth.html">login</a> karein.</p>`;
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/orders/mine", {
            headers: { "Authorization": `Bearer ${savedToken}` }
        });
        const orders = await response.json();

        if (!response.ok) {
            ordersContainer.innerHTML = `<p>${orders.message}</p>`;
            return;
        }

        if (orders.length === 0) {
            ordersContainer.innerHTML = "<p>Abhi koi order nahi hai.</p>";
            return;
        }

        ordersContainer.innerHTML = orders.map(order => `
            <div class="order-card">
                <h3>Order: ${new Date(order.createdAt).toLocaleString()}</h3>
                <ul>
                    ${order.items.map(item => `
                        <li>${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}</li>
                    `).join("")}
                </ul>
                <p><strong>Total: Rs. ${order.total}</strong></p>
                <p>Status: ${order.status}</p>
            </div>
        `).join("");
    } catch (err) {
        ordersContainer.innerHTML = "<p>Server se connect nahi ho saka.</p>";
    }
}

loadOrders();