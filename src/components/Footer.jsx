import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Jamzy Cloth Ventures</h2>
          <p>The intersection of technology and fashion.</p>
        </div>
        <div className="footer-links">
          <a href="#">Shop</a>
          <a href="#">Collections</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Jamzy Cloth Ventures. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
