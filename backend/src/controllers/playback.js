const db = require("../../dbSingleton.js");
const { v4: uuidv4 } = require("uuid");

// In a real app, you might use Redis here for faster token lookups/expiry
exports.getPlaybackToken = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { resourceType, resourceId } = req.body;

    if (!resourceId || !resourceType) {
      return res.status(400).json({ message: "Missing resource info" });
    }

    // Validate access (e.g. check subscription) - Skipping for now

    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 60 * 1000); // 1 minute expiry for the token exchange

    await db.query(
      "INSERT INTO PlaybackToken (token, userId, resourceType, resourceId, expiresAt) VALUES (?, ?, ?, ?, ?)",
      [token, userId, resourceType, resourceId, expiresAt]
    );

    res.json({ token, expiresAt });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
