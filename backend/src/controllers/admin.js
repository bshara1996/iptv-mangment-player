const db = require("../../dbSingleton.js");
const bcrypt = require("bcryptjs");

// Users
exports.getUsers = async (req, res) => {
  try {
    const users = await db.query("SELECT * FROM users");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const result = await db.query(
      "INSERT INTO users (email, passwordHash, name, role) VALUES (?, ?, ?, ?)",
      [email, passwordHash, name, role]
    );
    const newUser = { id: result.insertId, email, passwordHash, name, role };

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name, role } = req.body;

    await db.query(
      "UPDATE users SET email = ?, name = ?, role = ? WHERE id = ?",
      [email, name, role, id]
    );

    // Fetch updated user to return
    const users = await db.query("SELECT * FROM users WHERE id = ?", [id]);
    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

// Channels
exports.createChannel = async (req, res) => {
  try {
    const { name, logoUrl, category, sourceUrl, enabled } = req.body;
    const result = await db.query(
      "INSERT INTO channels (name, logoUrl, category, sourceUrl, enabled) VALUES (?, ?, ?, ?, ?)",
      [name, logoUrl, category, sourceUrl, enabled || 1]
    );

    const channel = {
      id: result.insertId,
      name,
      logoUrl,
      category,
      sourceUrl,
      enabled,
    };
    res.status(201).json(channel);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.updateChannel = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, logoUrl, category, sourceUrl, enabled } = req.body;

    await db.query(
      "UPDATE channels SET name = ?, logoUrl = ?, category = ?, sourceUrl = ?, enabled = ? WHERE id = ?",
      [name, logoUrl, category, sourceUrl, enabled, id]
    );

    const channels = await db.query("SELECT * FROM channels WHERE id = ?", [
      id,
    ]);
    res.json(channels[0]);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.deleteChannel = async (req, res) => {
  try {
    await db.query("DELETE FROM channels WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

// VOD
exports.createVod = async (req, res) => {
  try {
    const { title, description, category, posterUrl, videoUrl, releaseDate } =
      req.body;
    const result = await db.query(
      "INSERT INTO vodItems (title, description, category, posterUrl, videoUrl, releaseDate) VALUES (?, ?, ?, ?, ?, ?)",
      [title, description, category, posterUrl, videoUrl, releaseDate]
    );

    const vod = {
      id: result.insertId,
      title,
      description,
      category,
      posterUrl,
      videoUrl,
      releaseDate,
    };
    res.status(201).json(vod);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.updateVod = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, posterUrl, videoUrl, releaseDate } =
      req.body;

    await db.query(
      "UPDATE vodItems SET title = ?, description = ?, category = ?, posterUrl = ?, videoUrl = ?, releaseDate = ? WHERE id = ?",
      [title, description, category, posterUrl, videoUrl, releaseDate, id]
    );

    const vods = await db.query("SELECT * FROM vodItems WHERE id = ?", [id]);
    res.json(vods[0]);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

exports.deleteVod = async (req, res) => {
  try {
    await db.query("DELETE FROM vodItems WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

// EPG (Placeholder)
exports.uploadEpg = async (req, res) => {
  res.json({ message: "EPG Upload not implemented yet" });
};
