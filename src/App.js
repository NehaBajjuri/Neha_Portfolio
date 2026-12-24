import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// The PDF viewer is large, so it is only downloaded on the resume page.
const Resume = lazy(() => import("./components/Resume/ResumeNew"));

function App() {
  return (
    <Router>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <NavBar />
      <main id="main" tabIndex="-1">
        <Suspense fallback={<p className="container loading">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
