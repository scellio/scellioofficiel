
import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen selection:bg-white/10">
      <ParticleBackground />
      <Navbar />
      <main className="flex-grow">
        <section id="accueil">
          <HeroSection />
        </section>
        <section id="services">
          <ServicesSection />
        </section>
        <section id="process">
          <ProcessSection />
        </section>
        <section id="temoignages">
          <ReviewsSection />
        </section>
        <section id="a-propos">
          <AboutSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
