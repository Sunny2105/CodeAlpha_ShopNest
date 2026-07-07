const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addProduct,
    getProducts,
    getProductById,
    addBulkProducts
} = require("../controllers/productController");



// ================= PRODUCTS =================


// Get all products
router.get("/", getProducts);


// Get single product details
router.get("/:id", getProductById);



// Add bulk products
router.post("/bulk", addBulkProducts);



// Add product (admin/protected)
router.post("/", authMiddleware, addProduct);



module.exports = router;