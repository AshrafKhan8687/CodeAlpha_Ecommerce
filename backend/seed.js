require("dotenv").config();
require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const Product = require("./models/Products");

const products = [
    { name: "Wireless Headphones", price: 2500, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { name: "Smart Watch", price: 4500, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
    { name: "Running Shoes", price: 3500, category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { name: "Backpack", price: 2000, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
    { name: "Men's T-Shirt", price: 1500, category: "Fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
    { name: "Sunglasses", price: 1200, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400" },
    { name: "Camera", price: 15000, category: "Electronics", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400" },
    { name: "Casual Shoes", price: 4000, category: "Shoes", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" }
];

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log("8 products saved to database!");
        process.exit();
    })
    .catch(err => {
        console.log("Error:", err.message);
        process.exit(1);
    });