import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
  {
    question: "Who can participate in the Hackathon?",
    answer: "The hackathon is open to all Undergraduate, Graduate, Postgraduate, and PhD students currently enrolled in a recognized institution."
  },
  {
    question: "Is there any registration fee?",
    answer: "No, the Lorem Ipsum Innovation Hackathon is completely free to participate."
  },
  {
    question: "What is the allowed team size?",
    answer: "You can form teams of 2 to 4 members. Cross-college teams are also allowed."
  },
  {
    question: "What is the format of the Hackathon?",
    answer: "The initial phases (idea submission and mentorship) will be conducted entirely online. The grand finale will be an offline, 36-hour coding sprint."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faqs" className="faq-section">
      <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
      <p className="faq-subtext">Find answers to commonly asked questions...</p>
      
      <div className="faq-container">
        {faqData.map((item, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleAccordion(index)}
          >
            <div className="faq-question">
              <h3>{item.question}</h3>
              <span className="faq-icon">{activeIndex === index ? '-' : '+'}</span>
            </div>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
