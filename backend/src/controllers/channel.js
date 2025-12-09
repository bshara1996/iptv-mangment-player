const db = require("../../dbSingleton.js");

exports.getChannels = async (req, res) => {
  try {
    const channels = await db.query(
      "SELECT * FROM channels WHERE enabled = 1 ORDER BY name ASC"
    );
    res.json(channels);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getChannel = async (req, res) => {
  try {
    const { id } = req.params;
    const channels = await db.query("SELECT * FROM channels WHERE id = ?", [
      id,
    ]);

    if (channels.length === 0)
      return res.status(404).json({ message: "Channel not found" });
    res.json(channels[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
