const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const routes = require("./src/routes/index.js");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api", routes);

// Basic route to test things are working
app.get("/", (req, res) => {
  res.send("IPTV API is running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
