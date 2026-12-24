import React from "react";
import { profile } from "../data/profile";

function Footer() {
  const { email, links, name, location } = profile;
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <h2>Contact</h2>
        <p className="site-footer__lead">
          For backend, full-stack and trading technology work, reach me by email.
        </p>
        <a className="site-footer__email" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="site-footer__base">
          <ul className="link-row">
            <li><a href={links.github}>GitHub</a></li>
            <li><a href={links.linkedin}>LinkedIn</a></li>
            <li><a href={links.twitter}>Twitter</a></li>
            <li><a href={links.blog}>Blog</a></li>
          </ul>
          <p>
            © {new Date().getFullYear()} {name}, {location}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
