import "./WorkingProcess.css";

const steps = [
  {
    step: "Step 01",
    title: "We Get Your Requirements",
    icon: "📄",
    color: "dark",
  },
  {
    step: "Step 02",
    title: "Market Research & Feasibility Analysis",
    icon: "📊",
    color: "orange",
  },
  {
    step: "Step 03",
    title: "Designing & Get Conformation",
    icon: "🎨",
    color: "orange",
  },
  {
    step: "Step 04",
    title: "Coding & Development",
    icon: "💻",
    color: "teal",
  },
  {
    step: "Step 05",
    title: "Testing & Maintenance",
    icon: "🧪",
    color: "blue",
  },
];

const WorkingProcess = () => {
  return (
    <section className="working-process">
      <h2>OUR WORKING PROCESS</h2>

      <div className="steps">
        {steps.map((item, index) => (
          <div className={`step-card ${item.color}`} key={index}>
            <div className="circle">
              <span className="icon">{item.icon}</span>
            </div>
            <span className="step">{item.step}</span>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <div className="process-actions">
        <button className="btn secondary">Quick Enquiry</button>
        <button className="btn primary">📞 9045301702</button>
      </div>
    </section>
  );
};

export default WorkingProcess;