import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="container mx-auto text-center z-10">
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold tracking-tighter mb-8 leading-[1.05] md:leading-[1.1]">
          Optimisez <span className="serif-accent font-normal opacity-80">votre croissance</span> <br className="hidden sm:block" />
          avec l'IA.
        </h1>
        
        <p className="text-base md:text-2xl text-white/40 md:text-white/50 max-w-3xl mx-auto mb-14 leading-relaxed font-light px-4">
          Des solutions d'automatisation pilotées par l'IA qui optimisent vos processus, 
          réduisent le travail manuel et permettent à votre entreprise de se développer efficacement 
          grâce aux dernières innovations en intelligence artificielle générative.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a 
            href="#contact"
            onClick={scrollToContact}
            className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold uppercase text-[10px] md:text-xs tracking-widest hover:bg-white/90 transition-all transform hover:-translate-y-1 text-center"
          >
            Audit gratuit
          </a>
          <a 
            href="#contact"
            onClick={scrollToContact}
            className="w-full sm:w-auto px-10 py-5 border border-white/10 hover:border-white/30 transition-all uppercase text-[10px] md:text-xs tracking-widest group flex items-center justify-center text-center"
          >
            Nous contacter <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20 hidden md:block">
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default HeroSection;