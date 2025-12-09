const express = require("express");
const authController = require("../controllers/auth.js");
const { authenticate } = require("../middleware/auth.js"); // Assuming middleware is converted

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);

// Logout
router.post("/logout", (req, res) => {
  res.json({ message: "Logged out" });
});

router.get("/me", authenticate, (req, res) => {
  res.json(req.user);
});

module.exports = router;
