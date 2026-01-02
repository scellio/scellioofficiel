import React, { useState } from 'react';
import { Mail, Clock, MapPin, ArrowRight } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message envoyé avec succès ! Un expert Scellio reviendra vers vous sous 24h.");
    setFormData({ firstName: '', lastName: '', company: '', email: '', message: '' });
  };

  return (
    <div className="py-24 md:py-40 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-start">
          <div>
            <header className="mb-16 md:mb-20">
              <span className="text-xs uppercase tracking-[0.5em] font-bold text-white/40 block mb-8">Nous contacter</span>
              <h2 className="text-4xl md:text-8xl font-bold tracking-tight mb-10 uppercase leading-[1.1]">Parlons <span className="serif-accent font-normal italic opacity-60 normal-case">futur</span>.</h2>
              <p className="text-xl md:text-2xl text-white/40 font-light leading-relaxed max-w-md">
                Prêt à libérer le plein potentiel de votre entreprise ? Discutons de vos besoins lors d'un audit stratégique gratuit.
              </p>
            </header>

            <div className="space-y-12">
              <div className="group">
                <p className="text-xs uppercase tracking-[0.3em] font-bold text-white/20 mb-4 italic">Direct</p>
                <div className="flex items-center space-x-6">
                  <div className="w-10 h-[1px] bg-white/10 group-hover:w-16 group-hover:bg-white transition-all duration-500"></div>
                  <a href="mailto:scellio.contact@gmail.com" className="text-xl md:text-2xl font-medium tracking-tight hover:text-white/70 transition-colors cursor-pointer">scellio.contact@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-20 relative border-white/10">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 blur-3xl rounded-full"></div>
            <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <div className="space-y-2 group">
                  <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-white/30 group-focus-within:text-white transition-colors">Prénom</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Jean"
                    className="w-full bg-transparent border-b border-white/10 py-6 focus:border-white focus:outline-none transition-all text-white placeholder:text-white/5 font-light"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-white/30 group-focus-within:text-white transition-colors">Nom</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Dupont"
                    className="w-full bg-transparent border-b border-white/10 py-6 focus:border-white focus:outline-none transition-all text-white placeholder:text-white/5 font-light"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-white/30 group-focus-within:text-white transition-colors">Entreprise</label>
                <input 
                  type="text" 
                  placeholder="Entreprise Inc."
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:border-white focus:outline-none transition-all text-white placeholder:text-white/5 font-light"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-white/30 group-focus-within:text-white transition-colors">Email Professionnel</label>
                <input 
                  type="email" 
                  required
                  placeholder="contact@votre-entreprise.com"
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:border-white focus:outline-none transition-all text-white placeholder:text-white/5 font-light"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-white/30 group-focus-within:text-white transition-colors">Votre Projet</label>
                <textarea 
                  rows={4}
                  placeholder="Décrivez brièvement vos besoins..."
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:border-white focus:outline-none transition-all text-white placeholder:text-white/5 resize-none font-light"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full group py-8 bg-white text-black font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-white/90 transition-all flex items-center justify-center"
              >
                Demander mon audit gratuit <ArrowRight size={14} className="ml-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;