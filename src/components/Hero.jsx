import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-container">
      <div className="hero-glow-bg"></div>
      
      <div className="hero-content">
        <div className="hero-text-side">
          <p className="overline">New Arrival 2026</p>
          <h1 className="brand-title">Future of<br/>Fashion.</h1>
          <p className="brand-subtitle">Jamzy Cloth Ventures brings you hyper-realistic, premium apparel designed for the modern aesthetic. Explore the intersection of technology and bold streetwear.</p>
          <button className="cta-button">Shop Collection</button>
        </div>
        
        <div className="hero-image-side preserve-3d">
          <img src="/images/premium_hoodie.png" alt="Premium Hoodie" className="hero-floating-img" />
          <div className="hero-img-glow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
