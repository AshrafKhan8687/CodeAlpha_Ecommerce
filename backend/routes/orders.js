const express = require("express");
const Order = require("../models/orders");
const Product = require("../models/Products");
const auth = require("../middleware/auth");

const router = express.Router();

// Place an order (login zaroori hai)
router.post("/", auth, async (req, res) => {
    try {
        const { items } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "Cart khali hai" });
        }

        let total = 0;
        const orderItems = [];

        for (const item of items) {
            // Price hamesha database se lete hain, frontend se nahi
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(400).json({ message: "Ek product nahi mila" });
            }

            const quantity = Math.max(1, Number(item.quantity) || 1);
            total += product.price * quantity;

            orderItems.push({
                productId: product._id.toString(),
                name: product.name,
                price: product.price,
                quantity
            });
        }

        const order = await Order.create({
            user: req.userId,
            items: orderItems,
            total
        });

        res.status(201).json({ message: "Order place ho gaya", order });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Logged in user ke apne orders
router.get("/mine", auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;