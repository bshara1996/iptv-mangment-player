const express = require("express");
const vodController = require("../controllers/vod.js");

const router = express.Router();

router.get("/", vodController.getVods);
router.get("/:id", vodController.getVod);

module.exports = router;
