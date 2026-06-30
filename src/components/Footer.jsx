import { PROFILE } from '../data/profile.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">{PROFILE.initial}</span>
            <div>
              <div className="footer-name">{PROFILE.name}</div>
              <div className="footer-tag">Frontend Developer & System Engineer</div>
            </div>
          </div>
          <div className="footer-meta">
            © {new Date().getFullYear()} — Crafted with React, Framer Motion & ☕
          </div>
        </div>
      </div>
    </footer>
  );
}
