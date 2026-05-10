import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-elements">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="hexagon-grid"></div>
      </div>
      
      <div className="hero-content">
        <h2 className="hero-subtitle">WHERE INNOVATION BECOMES REALITY</h2>
        <h1 className="hero-title">CODE THE FUTURE</h1>
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=1000" 
            alt="Futuristic Hero" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
