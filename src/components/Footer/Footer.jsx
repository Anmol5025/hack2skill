import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-brand">
          <div className="footer-logo">H2S</div>
          <p className="footer-tagline">Empowering innovators through technology and collaboration.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="Instagram">📸</a>
          </div>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#challenges">Challenges</a></li>
              <li><a href="#schedules">Schedules</a></li>
              <li><a href="#rewards">Rewards</a></li>
            </ul>
          </div>

          <div className="link-group">
            <h3>Support</h3>
            <ul>
              <li><a href="#faqs">Help Center</a></li>
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Lorem Ipsum Hackathon. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
