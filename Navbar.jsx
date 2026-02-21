import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <img src="/logo.png" alt="Logo" />
        <span>Kushel Digi Solutions</span>
      </div>

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu */}
      <ul className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <li>About Us</li>
        <li>Services</li>
        <li>Our Portfolio</li>
        <li>Testimonials</li>
        <li>Contact Us</li>
        <li className="mobile-call">
          <a href="tel:9045301702">CALL NOW : 9045301702</a>
        </li>
      </ul>

      {/* Desktop Call Button */}
      <div className="navbar-cta">
        <a href="tel:9045301702" className="call-btn">
          CALL NOW : 9045301702
        </a>
      </div>
    </nav>
  );
};

export default Navbar;