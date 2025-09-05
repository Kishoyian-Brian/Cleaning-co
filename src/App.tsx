import React, { useState, useEffect } from 'react';
import Header from './componetes/Header';
import Hero from './componetes/Hero';
import Services from './componetes/Services';
import Reviews from './componetes/Reviews';
import About from './componetes/About';
import Booking from './componetes/Booking';
import Contact from './componetes/Contact';
import Footer from './componetes/Footer';

function App() {
  const [currentSection, setCurrentSection] = useState('hero');

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setCurrentSection('booking');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'reviews', 'about', 'booking', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(sectionId);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        currentSection={currentSection} 
        onSectionChange={setCurrentSection} 
      />
      <main>
        <Hero onBookingClick={scrollToBooking} />
        <Services />
        <Reviews />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer onSectionChange={setCurrentSection} />
    </div>
  );
}

export default App;