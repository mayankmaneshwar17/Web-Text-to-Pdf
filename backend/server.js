const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ---------- PDF GENERATE API ---------- */
app.post("/api/generate-pdf", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).send("No text provided");
  }

  const fileName = crypto.randomUUID() + ".pdf";
  const filePath = path.join(__dirname, "pdfs", fileName);

  const doc = new PDFDocument();
  const writeStream = fs.createWriteStream(filePath);

  doc.pipe(writeStream);
  doc.fontSize(12).text(text);
  doc.end();

  writeStream.on("finish", () => {
    res.download(filePath);
  });
});

/* ---------- VIEW ALL PDFS ---------- */
app.get("/", (req, res) => {
  fs.readdir(path.join(__dirname, "pdfs"), (err, files) => {
    if (err) return res.status(500).send("Error reading pdfs");
    res.render("allpdfs", { files });
  });
});

/* ---------- OPEN SINGLE PDF ---------- */
app.get("/pdfs/:file", (req, res) => {
  const filePath = path.join(__dirname, "pdfs", req.params.file);
  res.sendFile(filePath);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
