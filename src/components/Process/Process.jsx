import React from 'react';
import './Process.css';

const Process = () => {
  return (
    <section id="how-to" className="process-section">
      <h2 className="section-title">HOW TO PARTICIPATE?</h2>
      
      <div className="process-flow">
        <div className="process-step">
          <div className="step-circle">01</div>
          <h3 className="step-title">Register for Hackathon</h3>
          <p className="step-desc">Sign up to join the event.</p>
        </div>
        
        <div className="process-connector"></div>

        <div className="process-step">
          <div className="step-circle">02</div>
          <h3 className="step-title">Form your Teams</h3>
          <p className="step-desc">Collaborate and build your squad.</p>
        </div>
        
        <div className="process-connector"></div>

        <div className="process-step">
          <div className="step-circle">03</div>
          <h3 className="step-title">Choose a Challenge</h3>
          <p className="step-desc">Pick a problem statement to solve.</p>
        </div>
        
        <div className="process-connector"></div>

        <div className="process-step">
          <div className="step-circle">04</div>
          <h3 className="step-title">Innovate and Develop</h3>
          <p className="step-desc">Work with mentors to build your solution.</p>
        </div>
      </div>
    </section>
  );
};

export default Process;
