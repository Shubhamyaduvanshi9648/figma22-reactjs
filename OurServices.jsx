import "./OurServices.css";

const servicesData = [
  {
    title: "UI/UX Design",
    desc: "An ordinary solution can dominate the industry with significant design. We at Kushel Digi make sure to provide innovative and user-friendly designs. User Experience design is an integral part of any digital marketing strategy.",
    icon: "🎨",
  },
  {
    title: "E-Commerce Development",
    desc: "The growth of any business requires the use of E-commerce as a channel. Integrating E-commerce solutions helps build a strong relationship between clients and customers.",
    icon: "🛒",
  },
  {
    title: "Website & App Development",
    desc: "Our team strives to develop ideal websites according to your needs. A SEO-friendly and responsive website helps clients understand your services better.",
    icon: "💻",
  },
];

const OurServices = () => {
  return (
    <section className="our-services">
      <div className="heading">
        <h2>OUR SERVICES</h2>
        <p>We are expert in</p>
      </div>

      <div className="service-cards">
        {servicesData.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <button className="learn-btn">Learn More ↓</button>
          </div>
        ))}
      </div>

      <div className="cta">
        <button className="get-started">Get Started →</button>
      </div>
    </section>
  );
};

export default OurServices;