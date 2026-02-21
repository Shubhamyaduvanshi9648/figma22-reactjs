import "./Platforms.css";

const platforms = [
  { name: "React", icon: "⚛️" },
  { name: "Firebase", icon: "🔥" },
  { name: "Angular", icon: "🅰️" },
  { name: "WordPress", icon: "🌀" },
  { name: "PHP", icon: "🐘" },
  { name: "Laravel", icon: "🟥" },
];

const Platforms = () => {
  return (
    <section className="platforms">
      <div className="platform-left">
        <h2>OUR WORKING PROCESS</h2>
        <p>Designing & Get</p>
      </div>

      <div className="platform-center">
        <h2>WE USE THIS PLATFORM</h2>

        <div className="platform-icons">
          {platforms.map((item, index) => (
            <div className="platform-card" key={index}>
              <div className="icon">{item.icon}</div>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="platform-right">
        <button className="get-started">Get Started →</button>
      </div>
    </section>
  );
};

export default Platforms;