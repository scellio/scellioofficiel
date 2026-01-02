import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '#services' },
    { name: 'Process', path: '#process' },
    { name: 'Témoignages', path: '#temoignages' },
    { name: 'À propos', path: '#a-propos' },
    { name: 'Contact', path: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    setIsOpen(false);
    if (path.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 glass mx-4 mt-4 rounded-2xl' : 'py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#accueil" onClick={(e) => handleLinkClick(e, '#accueil')} className="flex items-center group">
          <div className="flex items-baseline leading-none select-none">
            <span 
              className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] font-bold tracking-tight text-white"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Scell
            </span>
            <span 
              className="text-[36px] sm:text-[44px] md:text-[52px] lg:text-[60px] text-white"
              style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}
            >
              io
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 lg:space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => handleLinkClick(e, link.path)}
              className="text-xs uppercase tracking-[0.25em] font-bold text-white/40 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-4'}`}>
        <button className="absolute top-8 right-8 text-white" onClick={() => setIsOpen(false)}>
          <X size={32} />
        </button>
        {navLinks.map((link) => (
          <a
            key={link.path}
            href={link.path}
            onClick={(e) => handleLinkClick(e, link.path)}
            className="text-2xl uppercase tracking-[0.3em] font-light text-white/60 hover:text-white transition-all"
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#contact" 
          onClick={(e) => handleLinkClick(e, '#contact')}
          className="mt-8 px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-widest"
        >
          Audit gratuit
        </a>
      </div>
    </nav>
  );
};

export default Navbar;