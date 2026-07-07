const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const { placeOrder } = require("../controllers/orderController");

// Place a new order
router.post("/place", placeOrder);

// Get all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

module.exports = router;