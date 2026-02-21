import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "How much does a website consultant cost?",
    answer:
      "Website consultant cost depends on experience and project scope. It can range from $50 to $200 per hour."
  },
  {
    question: "How much does a small website cost?",
    answer:
      "A small website usually costs between $500 to $3000 depending on features and design."
  },
  {
    question: "How long does a website take to build?",
    answer:
      "A basic website can take 1–3 weeks, while complex projects may take longer."
  },
  {
    question: "Is maintaining the website costly?",
    answer:
      "Maintenance costs are usually low and depend on updates, hosting, and security."
  },
  {
    question: "How much does a basic 5 page website cost?",
    answer:
      "A basic 5-page website may cost around $800 to $2500."
  },
  {
    question: "How much should I pay for website design?",
    answer:
      "You should expect to pay according to complexity, usually between $500 to $5000."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">
        Frequently Asked <span>Question</span>
      </h2>
      <p className="faq-subtitle">
        Here are some common queries and questions that brands ask
      </p>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <h4>{item.question}</h4>
              <span className={activeIndex === index ? "rotate" : ""}>+</span>
            </div>

            {activeIndex === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>

      <button className="faq-btn">Ask us a question →</button>
    </section>
  );
}