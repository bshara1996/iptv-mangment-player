const express = require("express");
const userController = require("../controllers/user.js");
const { authenticate } = require("../middleware/auth.js");

const router = express.Router();

router.use(authenticate);

router.put("/", userController.updateProfile);
router.put("/password", userController.updatePassword);
router.get("/history", userController.getHistory);
router.get("/favorites", userController.getFavorites);

module.exports = router;
