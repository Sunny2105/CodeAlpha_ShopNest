const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
    user: {
        type: String,
        required: true
    },

    products: [
        {
            name: String,
            price: Number,
            image: String
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    }

},
{
    timestamps: true
}
);

module.exports = mongoose.model("Order", orderSchema);