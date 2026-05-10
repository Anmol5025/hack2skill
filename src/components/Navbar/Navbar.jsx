import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="nav-logo">
          <span className="logo-text">H2S</span>
        </div>
        
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#how-to">How to participate?</a></li>
          <li><a href="#challenges">Challenges</a></li>
          <li><a href="#schedules">Schedules</a></li>
          <li><a href="#rewards">Rewards</a></li>
          <li><a href="#faqs">FAQs</a></li>
        </ul>
        
        <div className="nav-action">
          <button className="sign-in-btn">Sign In</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
