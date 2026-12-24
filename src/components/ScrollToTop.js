import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles = {
  "/": "Neha Bajjuri | Backend and financial systems engineer",
  "/about": "Experience | Neha Bajjuri",
  "/project": "Projects | Neha Bajjuri",
  "/resume": "Resume | Neha Bajjuri",
};

// On navigation: update the page title, then go to the linked section or the top.
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] || titles["/"];
  }, [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;
