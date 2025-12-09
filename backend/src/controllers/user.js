const db = require("../../dbSingleton.js");
const bcrypt = require("bcryptjs");

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email } = req.body;

    await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [
      name,
      email,
      userId,
    ]);

    const users = await db.query("SELECT * FROM users WHERE id = ?", [userId]);
    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;

    const users = await db.query("SELECT * FROM users WHERE id = ?", [userId]);
    if (users.length === 0)
      return res.status(404).json({ message: "User not found" });
    const user = users[0];

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid current password" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);

    await db.query("UPDATE users SET passwordHash = ? WHERE id = ?", [
      passwordHash,
      userId,
    ]);

    res.json({ message: "Password updated" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getHistory = async (req, res) => {
  // Placeholder: Need a History model to implement real history
  res.json([]);
};

exports.getFavorites = async (req, res) => {
  // Placeholder: Need a Favorites model
  res.json([]);
};
