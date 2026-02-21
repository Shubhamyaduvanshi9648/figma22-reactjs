import "./Services.css";

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-left">
        <h2>Hire Top Website <br /> Designers & Developers</h2>

        <p>
          If you’re looking to hire expert website designers and developers,
          you’ve come to the right place to construct a website that stands
          out in aesthetics and functionality. We have the ability to offer
          a wide range of services.
        </p>

        <p>
          As we have a comprehensive understanding of website development
          across sectors all over the world, we also build websites that
          provide customers with the best first impression on digital
          platforms.
        </p>

        <button className="btn primary">Quick Enquiry</button>
      </div>

      <div className="services-right">
        <div className="card">
          <h3>Clean Coding</h3>
          <p>
            Coding is kept clean and optimised as per industry standard.
          </p>
        </div>

        <div className="card">
          <h3>Great UI/UX</h3>
          <p>
            Our designs have great UI which results in great UX as well.
          </p>
        </div>

        <div className="card">
          <h3>Responsive Design</h3>
          <p>
            Our designs are device friendly across all platforms and screen sizes.
          </p>
        </div>

        <div className="card">
          <h3>SEO Friendly</h3>
          <p>
            Our websites are built with features to help your website ranking.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;