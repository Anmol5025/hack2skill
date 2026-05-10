import React from 'react';
import './Challenges.css';

const challengesList = [
  { id: '01', title: 'AI-driven traffic control solutions', desc: 'Optimize urban mobility using real-time AI analytics.' },
  { id: '02', title: 'Blockchain for supply chain', desc: 'Create transparent and tamper-proof tracking systems.' },
  { id: '03', title: 'NLP-based tool for legal contract scanning', desc: 'Automate contract analysis and risk detection.' },
  { id: '04', title: 'Predictive healthcare models', desc: 'Anticipate disease outbreaks using machine learning.' },
  { id: '05', title: 'Smart agriculture IoT', desc: 'Develop sensors for optimized crop yields and water saving.' },
  { id: '06', title: 'AR/VR prototypes for campus exploration', desc: 'Build immersive digital twins of university campuses.' },
  { id: '07', title: 'Renewable energy grid optimization', desc: 'Balance load distribution for solar and wind networks.' },
  { id: '08', title: 'Cybersecurity threat hunting', desc: 'Design automated systems to detect zero-day vulnerabilities.' },
  { id: '09', title: 'Computer vision for multi-language sign translation', desc: 'Real-time augmented reality translation for travelers.' },
  { id: '10', title: 'EdTech personalized learning paths', desc: 'Adaptive AI tutors that adjust to student learning speeds.' },
  { id: '11', title: 'FinTech micro-lending platforms', desc: 'Decentralized solutions for unbanked populations.' },
  { id: '12', title: 'Space debris tracking', desc: 'Algorithmic models to predict orbital collisions.' }
];

const Challenges = () => {
  return (
    <section id="challenges" className="challenges-section">
      <h2 className="section-title">CHALLENGES</h2>
      
      <div className="challenges-grid">
        {challengesList.map(challenge => (
          <div key={challenge.id} className="challenge-card">
            <div className="challenge-number">{challenge.id}</div>
            <h3 className="challenge-title">{challenge.title}</h3>
            <p className="challenge-desc">{challenge.desc}</p>
            <div className="challenge-glow"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Challenges;
