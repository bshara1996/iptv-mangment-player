const db = require("../../dbSingleton.js");

exports.getVods = async (req, res) => {
  try {
    const vods = await db.query("SELECT * FROM vodItems");
    console.log("Fetched all VODs, count:", vods.length);
    res.json(vods);
  } catch (error) {
    console.error("Error in getVods:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getVod = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching VOD with ID:", id);
    const vods = await db.query("SELECT * FROM vodItems WHERE id = ?", [id]);
    console.log("VOD query result:", JSON.stringify(vods, null, 2));
    console.log("VOD count:", vods.length);

    if (vods.length === 0) {
      console.log("❌ No VOD found with ID:", id);
      return res.status(404).json({ message: "VOD not found" });
    }

    console.log("✅ Returning VOD:", JSON.stringify(vods[0], null, 2));
    res.json(vods[0]);
  } catch (error) {
    console.error("❌ Error in getVod:", error);
    res.status(500).json({ message: "Server error" });
  }
};
