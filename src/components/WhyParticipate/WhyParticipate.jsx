import React from 'react';
import './WhyParticipate.css';
import astronautImage from '../../assets/astronaut.png';

const WhyParticipate = () => {
  return (
    <section className="why-participate">
      <h2 className="section-title why-title">WHY PARTICIPATE?</h2>
      
      <div className="why-content-wrapper">
        <div className="perk-column left">
          <div className="perk-row">
            <div className="perk-card right-align">
              <h3 className="perk-title">Mentorship from Experts</h3>
              <p className="perk-desc">Gain invaluable insights and guidance<br/>from experienced technologists and<br/>domain experts.</p>
            </div>
            <div className="perk-small-box"></div>
          </div>
          
          <div className="perk-row">
            <div className="perk-card right-align">
              <h3 className="perk-title">Networking</h3>
              <p className="perk-desc">Connect with peers, professionals, and<br/>innovation leaders from across the nation.</p>
            </div>
            <div className="perk-small-box"></div>
          </div>
        </div>

        <div className="astronaut-container">
          <div className="rings-wrapper">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
            <div className="ring ring-4"></div>
            <div className="ring ring-5"></div>
          </div>
          <img src={astronautImage} alt="Astronaut floating" className="astronaut-image" />
        </div>

        <div className="perk-column right">
          <div className="perk-row">
            <div className="perk-small-box"></div>
            <div className="perk-card left-align">
              <h3 className="perk-title">Internship Opportunities</h3>
              <p className="perk-desc">Stand a chance to secure<br/>internships at top institutions and<br/>innovation labs.</p>
            </div>
          </div>
          
          <div className="perk-row">
            <div className="perk-small-box"></div>
            <div className="perk-card left-align">
              <h3 className="perk-title">Real-World Impact</h3>
              <p className="perk-desc">Contribute to meaningful challenges<br/>that aim to improve lives and systems<br/>at scale.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyParticipate;
