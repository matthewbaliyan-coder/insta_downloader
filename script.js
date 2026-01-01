/* ===============================
   Instagram Post Downloader
   script.js (Frontend Only)
   =============================== */

/*
  IMPORTANT:
  - Handles only UI & frontend logic
  - Backend API will be added later
  - No Instagram scraping here
*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("downloadForm");
  const urlInput = document.getElementById("instaUrl");
  const resultSection = document.getElementById("result");
  const previewBox = resultSection?.querySelector(".preview");
  const downloadBtn = resultSection?.querySelector(".download-btn");

  /* ---------- Safety Check ---------- */
  if (!form || !urlInput || !resultSection || !previewBox || !downloadBtn) {
    console.error("One or more required HTML elements are missing.");
    return;
  }

  /* ---------- Initial State ---------- */
  resultSection.classList.add("hidden");

  /* ---------- Form Submit ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const instaUrl = urlInput.value.trim();

    /* ---------- Validation ---------- */
    if (!instaUrl) {
      alert("Please paste an Instagram post URL.");
      return;
    }

    const instaRegex = /^https?:\/\/(www\.)?instagram\.com\/.+/i;
    if (!instaRegex.test(instaUrl)) {
      alert("Please enter a valid Instagram post URL.");
      return;
    }

    /* ---------- Loading UI ---------- */
    resultSection.classList.remove("hidden");
    previewBox.innerHTML = "<p>Fetching media...</p>";
    downloadBtn.style.display = "none";

    try {
      /* ---------- MOCK DATA (UI TESTING ONLY) ---------- */
      const data = {
        type: "image", // "image" or "video"
        preview: "https://via.placeholder.com/500",
        download: "https://via.placeholder.com/500"
      };

      /* ---------- Clear Preview ---------- */
      previewBox.innerHTML = "";

      /* ---------- Render Media ---------- */
      if (data.type === "video") {
        const video = document.createElement("video");
        video.src = data.preview;
        video.controls = true;
        video.playsInline = true;
        previewBox.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = data.preview;
        img.alt = "Instagram preview";
        previewBox.appendChild(img);
      }

      /* ---------- Download Button ---------- */
      downloadBtn.href = data.download;
      downloadBtn.setAttribute("download", "");
      downloadBtn.style.display = "inline-block";
    } catch (err) {
      console.error("Download error:", err);
      previewBox.innerHTML =
        "<p>Something went wrong. Please try again later.</p>";
      downloadBtn.style.display = "none";
    }
  });
});
