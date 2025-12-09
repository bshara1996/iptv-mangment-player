const express = require("express");
const adminController = require("../controllers/admin.js");
const { authenticate, authorize } = require("../middleware/auth.js");

const router = express.Router();

router.use(authenticate);
router.use(authorize("admin"));

// Users
router.get("/users", adminController.getUsers);
router.post("/users", adminController.createUser);
router.put("/users/:id", adminController.updateUser);
router.delete("/users/:id", adminController.deleteUser);

// Channels
router.post("/channels", adminController.createChannel);
router.put("/channels/:id", adminController.updateChannel);
router.delete("/channels/:id", adminController.deleteChannel);

// VOD
router.post("/vod", adminController.createVod);
router.put("/vod/:id", adminController.updateVod);
router.delete("/vod/:id", adminController.deleteVod);

// EPG
router.post("/epg/upload", adminController.uploadEpg);

module.exports = router;
