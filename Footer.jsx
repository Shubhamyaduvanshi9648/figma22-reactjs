import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left */}
        <div className="footer-left">
          <h3>Kushel Digi Solutions</h3>
          <p>© 2023 Kusheldigi. All Rights Reserved.</p>

          <ul className="footer-links">
            <li>About Us</li>
            <li>Insights</li>
            <li>Blog</li>
            <li>Privacy Policy</li>
            <li>Sitemap</li>
          </ul>
        </div>

        {/* Middle */}
        <div className="footer-middle">
          <h4>Follow us on</h4>
          <div className="social-icons">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🔗</span>
            <span>📌</span>
            <span>🐦</span>
            <span>▶️</span>
          </div>
        </div>

        {/* Right */}
        <div className="footer-right">
          <div className="footer-item">
            <span>📍</span>
            <p>G-9, First Floor, Sector 63, Noida</p>
          </div>

          <div className="footer-item">
            <span>✉️</span>
            <p>shubham@kusheldigi.com</p>
          </div>

          <div className="footer-item">
            <span>📞</span>
            <p>9045301702</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;