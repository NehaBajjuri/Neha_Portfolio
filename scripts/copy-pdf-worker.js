// Copies the PDF worker that matches the installed pdfjs-dist into public/.
const fs = require("fs");
const path = require("path");

fs.copyFileSync(
  require.resolve("pdfjs-dist/build/pdf.worker.min.mjs"),
  path.join(__dirname, "..", "public", "pdf.worker.min.mjs")
);
