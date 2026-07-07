const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
console.log("Auth Routes Loaded");

router.get("/test", (req, res) => {
    res.send("Auth Route Working");
});

module.exports = router;
router.post("/register", registerUser);
router.post("/login", loginUser);
