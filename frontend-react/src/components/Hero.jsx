import React from 'react';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h2 className="hero-title">Welcome to KaTEK</h2>
        <p className="hero-subtitle">Transforming Industries with Cutting-Edge IoT Solutions</p>
        <p className="hero-description">
          We deliver innovative smart technology and IoT solutions that empower businesses 
          to achieve their digital transformation goals.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => {
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
          }}>
            Explore Services
          </button>
          <button className="btn btn-secondary" onClick={() => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}>
            Get Started
          </button>
        </div>
      </div>
      <div className="hero-overlay"></div>
    </section>
  );
}

export default Hero;
