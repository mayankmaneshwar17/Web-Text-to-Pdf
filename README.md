# Web Text to PDF Chrome Extension

A Chrome Extension that converts **selected text or full webpage text into a PDF** using a **Node.js + Express backend**.

---

##  Features

- Convert selected text to PDF
- Convert full webpage text to PDF
- Right-click context menu integration
- PDF download directly in browser
- Store generated PDFs on server
- View all generated PDFs in browser

---

##  Tech Stack

- Chrome Extension (Manifest V3)
- Node.js
- Express.js
- PDFKit
- EJS
- CORS

---

##  Project Structure

web-text-to-pdf/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── pdfs/
│   └── views/
│       └── allpdfs.ejs
│
├── chrome-extension/
│   ├── manifest.json
│   ├── background.js
│   └── popup.html
│
├── .gitignore
└── README.md



---

##  Setup Instructions

### 1 Clone Repository
```bash
git clone https://github.com/your-username/web-text-to-pdf.git
cd web-text-to-pdf

### 2️ Backend Setup
cd backend
npm install
node server.js

Server will start at:
http://localhost:5000


## 3️ Load Chrome Extension

Open Chrome

Go to chrome://extensions

Enable Developer Mode

Click Load Unpacked

Select chrome-extension folder


## How to Use

Open any webpage

Select text OR right click anywhere

Click Convert Text to PDF

PDF will download automatically

Visit http://localhost:5000 to view saved PDFs



##  Screenshots
###  Right Click Menu
\Web Text to Pdf\screenshots\Screenshot 2025-12-23 195606.png.

###  PDF Downloaded
\Web Text to Pdf\screenshots\Screenshot 2025-12-23 195537.png.