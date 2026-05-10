import React from 'react';
import './Eligibility.css';

const Eligibility = () => {
  return (
    <section id="eligibility" className="eligibility-section">
      <div className="section-header">
        <span className="small-label">ABOUT HACKATHON</span>
        <h2 className="section-title">WHO CAN PARTICIPATE?</h2>
      </div>

      <div className="eligibility-cards">
        <div className="el-card">
          <div className="el-icon">📚</div>
          <h3 className="el-title">Undergraduate Students</h3>
          <p className="el-desc">Students currently pursuing their Bachelor's degree across any discipline.</p>
        </div>

        <div className="el-card">
          <div className="el-icon">🎓</div>
          <h3 className="el-title">Graduate/Postgraduate Students</h3>
          <p className="el-desc">Masters and postgraduate students looking to solve complex industry problems.</p>
        </div>

        <div className="el-card">
          <div className="el-icon">🔬</div>
          <h3 className="el-title">PhD Students/Researchers</h3>
          <p className="el-desc">Research scholars with deep domain expertise and innovative methodologies.</p>
        </div>
      </div>

      <p className="eligibility-note">
        Note: Working Professionals are not eligible to participate in the hackathon.
      </p>
    </section>
  );
};

export default Eligibility;
