const express = require("express");
const channelController = require("../controllers/channel.js");

const router = express.Router();

router.get("/", channelController.getChannels);
router.get("/:id", channelController.getChannel);

module.exports = router;
