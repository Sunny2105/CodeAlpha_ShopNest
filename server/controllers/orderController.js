const Order = require("../models/Order");

const placeOrder = async (req, res) => {
    try {
        const { user, products, totalAmount } = req.body;

        const order = await Order.create({
            user,
            products,
            totalAmount
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = { placeOrder };