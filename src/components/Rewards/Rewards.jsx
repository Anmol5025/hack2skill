import React from 'react';
import './Rewards.css';

const Rewards = () => {
  return (
    <section id="rewards" className="rewards-section">
      <h2 className="section-title">REWARDS AND BENEFITS</h2>
      
      <div className="rewards-container">
        <div className="reward-card highlight">
          <div className="reward-icon">🏆</div>
          <h3 className="reward-title">Cash Prizes & Grants</h3>
          <p className="reward-desc">Top 3 teams stand a chance to win a prize pool of up to $10,000 to seed their ideas.</p>
        </div>

        <div className="reward-card">
          <div className="reward-icon">🤝</div>
          <h3 className="reward-title">Professional Mentorship</h3>
          <p className="reward-desc">Gain 1-on-1 mentorship sessions with industry leaders and technical experts for 3 months.</p>
        </div>

        <div className="reward-card">
          <div className="reward-icon">💼</div>
          <h3 className="reward-title">Internship Opportunities</h3>
          <p className="reward-desc">Top performers will be fast-tracked for internship and collaboration opportunities at partner labs.</p>
        </div>

        <div className="reward-card">
          <div className="reward-icon">☁️</div>
          <h3 className="reward-title">Cloud Credits & APIs</h3>
          <p className="reward-desc">Access thousands of dollars in free tier usage for premium AI and Cloud APIs.</p>
        </div>
      </div>
    </section>
  );
};

export default Rewards;
