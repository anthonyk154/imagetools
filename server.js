const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

// AUDIO: MP3 → WAV
app.post("/mp3-to-wav", upload.single("file"), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `converted/${Date.now()}.wav`;

  exec(`ffmpeg -i ${inputPath} ${outputPath}`, () => {
    res.download(outputPath, () => {
      fs.unlinkSync(inputPath);
    });
  });
});

// AUDIO: WAV → MP3
app.post("/wav-to-mp3", upload.single("file"), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `converted/${Date.now()}.mp3`;

  exec(`ffmpeg -i ${inputPath} ${outputPath}`, () => {
    res.download(outputPath, () => {
      fs.unlinkSync(inputPath);
    });
  });
});

// VIDEO: MP4 → MP3
app.post("/mp4-to-mp3", upload.single("file"), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `converted/${Date.now()}.mp3`;

  exec(`ffmpeg -i ${inputPath} -vn -acodec libmp3lame ${outputPath}`, () => {
    res.download(outputPath, () => {
      fs.unlinkSync(inputPath);
    });
  });
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
