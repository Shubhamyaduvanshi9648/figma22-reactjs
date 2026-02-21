import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      {/* LEFT CONTENT */}
      <div className="hero-left">
        <img
          src="https://dummyimage.com/140x40/1e90ff/fff&text=KDS"
          alt="logo"
          className="logo"
        />

        <h1>
          Revolutionising your business <br />
          <span>through Technology.</span>
        </h1>

        <p>
          We are a leading company, which has been offering technology
          solutions across the globe for almost 5 years.
        </p>

        <div className="hero-buttons">
          <button className="btn primary">Quick Enquiry</button>
          <button className="btn secondary">📞 9045301702</button>
        </div>

        <ul className="services">
          <li>UI/UX Design</li>
          <li>Website & App Development</li>
          <li>E-Commerce Development</li>
        </ul>
      </div>

      {/* RIGHT FORM */}
      <div className="hero-right">
        <h2>Hire A Top Global Talent To Grow Your Business!</h2>
        <p className="quote">Get Free Quote</p>

        <form className="form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Phone Number" />
          <select>
            <option>Services</option>
            <option>Web Development</option>
            <option>UI/UX Design</option>
          </select>
          <select>
            <option>Select Budget</option>
            <option>₹10k - ₹50k</option>
            <option>₹50k+</option>
          </select>
          <input type="text" placeholder="Best Start Date" />

          <button type="submit" className="btn submit">
            Send a Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Hero;