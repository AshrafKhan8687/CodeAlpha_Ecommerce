# ShopEase: CodeAlpha Task 1 - E-commerce Store

A simple full stack e-commerce web application where users can browse products, filter by category, manage a shopping cart, view product details, register and login, and place orders.

Built as **Task 1** of the CodeAlpha Full Stack Development Internship.

---

## Features

- Product listing loaded from MongoDB
- Category filter (Electronics, Fashion, Shoes, Accessories)
- Shopping cart with quantity controls and total price
- Product details page
- User registration and login with JWT and bcrypt
- Place orders (saved in the database)
- My Orders page for logged-in users

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JSON Web Tokens (JWT), bcryptjs

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AshrafKhan8687/CodeAlpha_Ecommerce.git
cd CodeAlpha_Ecommerce
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file in the root folder

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
```

> `.env` contains secrets and must never be uploaded to GitHub.

### 4. Start the server

```bash
npm start
```

### 5. Open the frontend

Open `frontend/index.html` with VS Code **Live Server**.

---

## Author

**Ashraf Khan**
CodeAlpha Full Stack Development Intern
GitHub: [@AshrafKhan8687](https://github.com/AshrafKhan8687)