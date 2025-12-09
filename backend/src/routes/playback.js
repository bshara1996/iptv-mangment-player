const express = require("express");
const playbackController = require("../controllers/playback.js");
const { authenticate } = require("../middleware/auth.js");

const router = express.Router();

router.use(authenticate);

router.post("/token", playbackController.getPlaybackToken);

module.exports = router;
