// Copies the PDF worker that matches the installed pdfjs-dist into public/.
const fs = require("fs");
const path = require("path");

fs.copyFileSync(
  require.resolve("pdfjs-dist/build/pdf.worker.min.js"),
  path.join(__dirname, "..", "public", "pdf.worker.min.js")
);
