import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      {/* Left Form */}
      <div className="contact-form">
        <h2>Contact Us</h2>
        <p>Please Complete The Below Form. We Will Get In Touch With You</p>

        <form>
          <div className="row">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email Address" />
          </div>

          <div className="row">
            <input type="text" placeholder="Business Name" />
            <input type="text" placeholder="Phone Number" />
          </div>

          <input type="text" placeholder="Location" />
          <textarea placeholder="Message"></textarea>

          <div className="captcha">
            <input type="checkbox" /> <span>I'm not a robot</span>
          </div>

          <button type="submit">Submit →</button>
        </form>
      </div>

      {/* Right Address */}
      <div className="contact-info">
        <h3>Address</h3>

        <div className="info-item">
          <span>📍</span>
          <p>G-9, First Floor, Sector 63, Noida</p>
        </div>

        <div className="info-item">
          <span>✉️</span>
          <p>info@kushdigitech.com</p>
        </div>

        <div className="info-item">
          <span>📞</span>
          <p>+91 9045301702</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;