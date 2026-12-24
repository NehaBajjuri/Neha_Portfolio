import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

const links = [
  { to: "/about", label: "Experience" },
  { to: "/project", label: "Projects" },
  { to: "/#skills", label: "Skills" },
  { to: "#contact", label: "Contact" },
  { to: "/resume", label: "Resume" },
];

function NavBar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__row">
        <Link to="/" className="wordmark">
          {profile.name}
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "site-nav is-open" : "site-nav"}>
          {links.map(({ to, label }) =>
            to.includes("#") ? (
              <Link key={to} to={to} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ) : (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            )
          )}
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
