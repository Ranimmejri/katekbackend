import React, { useState } from 'react';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>KaTEK</h1>
          <p className="tagline">Innovating Tomorrow's Technology Today</p>
        </div>
        
        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><a onClick={() => scrollToSection('hero')} href="#hero">Home</a></li>
            <li><a onClick={() => scrollToSection('services')} href="#services">Services</a></li>
            <li><a onClick={() => scrollToSection('projects')} href="#projects">Portfolio</a></li>
            <li><a onClick={() => scrollToSection('team')} href="#team">Team</a></li>
            <li><a onClick={() => scrollToSection('testimonials')} href="#testimonials">Testimonials</a></li>
            <li><a onClick={() => scrollToSection('contact')} href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
