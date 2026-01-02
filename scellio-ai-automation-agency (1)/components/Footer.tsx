import React from 'react';

const Footer: React.FC = () => {
  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="py-20 border-t border-white/5 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-baseline leading-none cursor-pointer mb-6" onClick={(e) => handleScroll(e, '#accueil')}>
              <span 
                className="text-3xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Scell
              </span>
              <span 
                className="text-4xl text-white"
                style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}
              >
                io
              </span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed text-base font-light">
              Solutions d'automatisation pilotées par l'IA qui optimisent les processus, 
              réduisent le travail manuel et aident les entreprises à se développer efficacement.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white mb-6 font-bold italic">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-[0.2em]">Services</a></li>
              <li><a href="#process" onClick={(e) => handleScroll(e, '#process')} className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-[0.2em]">Process</a></li>
              <li><a href="#temoignages" onClick={(e) => handleScroll(e, '#temoignages')} className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-[0.2em]">Témoignages</a></li>
              <li><a href="#a-propos" onClick={(e) => handleScroll(e, '#a-propos')} className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-[0.2em]">Agence</a></li>
              <li><a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-[0.2em]">Audit Gratuit</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-white mb-6 font-bold italic">Contact</h4>
            <p className="text-base text-white/40 mb-2 font-light">scellio.contact@gmail.com</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <p className="text-xs text-white/20 uppercase tracking-[0.2em] mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Scellio Automation. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-xs text-white/20 hover:text-white uppercase tracking-[0.2em] transition-colors">LinkedIn</a>
            <a href="#" className="text-xs text-white/20 hover:text-white uppercase tracking-[0.2em] transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;