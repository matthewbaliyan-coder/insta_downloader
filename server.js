/**
 * server.js
 * Instagram Post Downloader Backend (Starter)
 *
 * - Node.js + Express
 * - Frontend API handler
 * - Instagram logic will be added later
 */

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// ==============================
// Middlewares
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// Health Check Route
// ==============================
app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Instagram Downloader API running"
  });
});

// ==============================
// Download API (MAIN)
// ==============================
app.get("/api/download", async (req, res) => {
  const instaUrl = req.query.url;

  // Validation
  if (!instaUrl) {
    return res.status(400).json({
      error: "Instagram URL is required"
    });
  }

  const instaRegex = /^https?:\/\/(www\.)?instagram\.com\/.+/i;
  if (!instaRegex.test(instaUrl)) {
    return res.status(400).json({
      error: "Invalid Instagram post URL"
    });
  }

  try {
    /*
      IMPORTANT:
      No Instagram scraping here.

      Later options:
      - External API
      - Paid service
      - Microservice
    */

    // ==========================
    // TEMP MOCK RESPONSE
    // ==========================
    const mockResponse = {
      type: "image", // "image" or "video"
      preview: "https://via.placeholder.com/500",
      download: "https://via.placeholder.com/500"
    };

    return res.status(200).json(mockResponse);
  } catch (err) {
    console.error("Download error:", err);
    return res.status(500).json({
      error: "Failed to fetch Instagram media"
    });
  }
});

// ==============================
// 404 Handler
// ==============================
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
