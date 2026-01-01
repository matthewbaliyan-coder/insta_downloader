/**
 * server.js
 * Instagram Post Downloader Backend (Frontend + API)
 *
 * - Node.js + Express
 * - Serves index.html on root (/)
 * - API endpoint at /api/download
 */

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ==============================
// Middlewares
// ==============================
app.use(cors());
app.use(express.json());

// Serve static files (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname)));

// ==============================
// Root Route → Frontend UI
// ==============================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ==============================
// Download API (MAIN)
// ==============================
app.get("/api/download", async (req, res) => {
  const instaUrl = req.query.url;

  // Validation
  if (!instaUrl) {
    return res.status(400).json({ error: "Instagram URL is required" });
  }

  const instaRegex = /^https?:\/\/(www\.)?instagram\.com\/.+/i;
  if (!instaRegex.test(instaUrl)) {
    return res.status(400).json({ error: "Invalid Instagram post URL" });
  }

  try {
    // TEMP MOCK RESPONSE (replace later with real API/scraper)
    const mockResponse = {
      type: "image", // "image" or "video"
      preview: "https://via.placeholder.com/500",
      download: "https://via.placeholder.com/500"
    };

    return res.status(200).json(mockResponse);
  } catch (err) {
    console.error("Download error:", err);
    return res.status(500).json({ error: "Failed to fetch Instagram media" });
  }
});

// ==============================
// 404 Handler
// ==============================
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
