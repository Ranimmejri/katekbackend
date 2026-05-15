import React, { useState, useEffect } from 'react';
import '../styles/App.css';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import Projects from './Projects';
import Team from './Team';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';

function App() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
