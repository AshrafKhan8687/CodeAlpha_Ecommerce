console.log("ShopEase JavaScript Loaded!");

// Products will be loaded from the backend (MongoDB)
let products = [];

// Shopping Cart Array
let cart = [];

// Product Container (HTML element)
const productContainer = document.getElementById("product-container");

// Load Products from Backend API
async function loadProducts() {
    try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();

        // MongoDB uses _id, so we convert it to id for easy use
        products = data.map(p => ({
            id: p._id,
            name: p.name,
            price: p.price,
            category: p.category,
            image: p.image
        }));

        displayProducts(products);
    } catch (err) {
        console.log("Products load nahi hue:", err.message);
        productContainer.innerHTML = "<p>Products load nahi ho sake. Server chal raha hai ya nahi, check karein.</p>";
    }
}

// Display Products
function displayProducts(productList) {
    productContainer.innerHTML = "";

    productList.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Rs. ${product.price}</p>
                <button onclick="addToCart('${product.id}')">
                    Add to Cart
                </button>
                <button class="details-btn" onclick="showProductDetails('${product.id}')">
                    View Details
                </button>
            </div>
        `;
    });
}

// Category Filter
function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            product => product.category === category
        );
        displayProducts(filtered);
    }
}

// Add Product to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingProduct = cart.find(p => p.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(product => {
        total += product.price * product.quantity;
        count += product.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${product.name}</h3>
                <p>Rs. ${product.price}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity('${product.id}', -1)">-</button>
                    <span>${product.quantity}</span>
                    <button onclick="changeQuantity('${product.id}', 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart('${product.id}')">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.innerText = count;
    totalPrice.innerText = total;
}

// Change Quantity
function changeQuantity(productId, change) {
    const product = cart.find(p => p.id === productId);
    if (!product) return;

    product.quantity += change;

    if (product.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    updateCart();
}

// Remove Product
function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    updateCart();
}

// Show Product Details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const detailsSection = document.getElementById("product-details");

    detailsSection.innerHTML = `
        <div class="details-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="details-info">
                <h2>${product.name}</h2>
                <p><strong>Category:</strong> ${product.category}</p>
                <p><strong>Price:</strong> Rs. ${product.price}</p>
                <button onclick="addToCart('${product.id}')">Add to Cart</button>
                <button onclick="closeProductDetails()">Back to Products</button>
            </div>
        </div>
    `;

    detailsSection.style.display = "block";
    detailsSection.scrollIntoView({ behavior: "smooth" });
}

// Hide Product Details
function closeProductDetails() {
    document.getElementById("product-details").style.display = "none";
}

// Place Order (Checkout)
async function placeOrder() {
    if (cart.length === 0) {
        alert("Cart khali hai!");
        return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
        alert("Order ke liye pehle login karein");
        window.location.href = "auth.html";
        return;
    }

    // Backend ko sirf product ID aur quantity bhejte hain
    const items = cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
    }));

    try {
        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ items })
        });

        const result = await response.json();

        if (response.ok) {
            alert(`Order place ho gaya! Total: Rs. ${result.order.total}`);
            cart = [];
            updateCart();
        } else {
            alert(result.message);
        }
    } catch (err) {
        alert("Server se connect nahi ho saka");
    }
}

document.getElementById("checkout-btn").addEventListener("click", placeOrder);

// Start: load products from database
loadProducts();