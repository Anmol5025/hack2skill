import React, { useState, useEffect } from 'react';
import './About.css';

const About = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 16, hours: 12, minutes: 42, seconds: 31 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h2 className="section-title">WHAT IS THE HACKATHON?</h2>
        <p className="about-description">
          The Lorem Ipsum Innovation Hackathon is a flagship event crafted to uncover pioneering ideas in science, technology, and system design. As technological advancements accelerate globally, this initiative aims to bridge academic knowledge with practical implementation. Participants will work on challenge statements designed by leading R&D units, applying theoretical concepts to real-world problems.
        </p>

        <div className="countdown-container">
          <span className="countdown-label">Submission Closing In:</span>
          <div className="countdown-timer">
            {`${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`}
          </div>
        </div>

        <button className="register-btn">
          <span className="bracket tl"></span>
          <span className="bracket tr"></span>
          <span className="bracket bl"></span>
          <span className="bracket br"></span>
          REGISTER NOW
        </button>
      </div>
    </section>
  );
};

export default About;
