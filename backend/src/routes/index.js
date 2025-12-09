const express = require("express");
const authRoutes = require("./auth.js");
const channelRoutes = require("./channel.js");
const playbackRoutes = require("./playback.js");
const userRoutes = require("./user.js");
const vodRoutes = require("./vod.js");
const adminRoutes = require("./admin.js");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/channels", channelRoutes);
router.use("/playback", playbackRoutes);
router.use("/me", userRoutes);
router.use("/vod", vodRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
