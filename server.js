require("dotenv").config(); // Load environment variables from .env file
const express = require("express");
const connectDB = require("./config/db");

// Import all routes
const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const studentRoutes = require("./routes/studentRoutes");
const attendantRoutes = require("./routes/attendantRoutes");

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.json()); // Allows us to read JSON from request bodies

// ─── Connect to Database ─────────────────────────────────────────────────────
connectDB();

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);
app.use("/students", studentRoutes);
app.use("/attendants", attendantRoutes);

// ─── Root route (just a health check) ────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "📚 School Library Management API is running!" });
});

// ─── 404 Handler (catch unknown routes) ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
