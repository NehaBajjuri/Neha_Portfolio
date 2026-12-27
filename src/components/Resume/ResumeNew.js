import React, { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import pdf from "../../Assets/Neha_Bajjuri.pdf";

// Copied into public/ by scripts/copy-pdf-worker.js, so nothing loads from a third-party CDN.
pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

const MAX_WIDTH = 860;

function ResumeNew() {
  const frame = useRef(null);
  const [width, setWidth] = useState(0);

  // Fit the page to the space available, at any screen size.
  useEffect(() => {
    const measure = () => frame.current && setWidth(Math.min(frame.current.clientWidth, MAX_WIDTH));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div className="container resume">
      <div className="page-head">
        <h1>Resume</h1>
        <div className="actions">
          <a className="button button--primary" href={pdf} target="_blank" rel="noopener noreferrer">
            Open PDF
          </a>
          <a className="button" href={pdf} download="Neha_Bajjuri_Resume.pdf">
            Download PDF
          </a>
        </div>
        <p className="resume__hint">The preview is small on a phone. Open the PDF to zoom in.</p>
      </div>
      <div className="resume__frame" ref={frame}>
        {width > 0 && (
          <Document
            file={pdf}
            loading={<p className="resume__note">Loading resume…</p>}
            error={<p className="resume__note">The preview didn’t load. Use Open PDF above.</p>}
          >
            <Page pageNumber={1} width={width} renderTextLayer={false} />
          </Document>
        )}
      </div>
    </div>
  );
}

export default ResumeNew;
