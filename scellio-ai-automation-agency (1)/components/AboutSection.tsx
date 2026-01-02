import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const AboutSection: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <header className="mb-20 md:mb-24">
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-white/40 block mb-6">Notre Vision</span>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight leading-tight uppercase">
              L'agence d'automatisation <br />
              <span className="serif-accent font-normal italic opacity-60 normal-case">pour entreprises ambitieuses.</span>
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-32">
            <div>
              <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light mb-8">
                Scellio est née d'un constat simple : la technologie permet aujourd'hui une scalabilité infinie pour les entreprises qui font le choix de l'innovation.
              </p>
              <p className="text-lg text-white/50 leading-relaxed font-light mb-8">
                Bien plus qu'un allié technique, Scellio est le partenaire stratégique qui catalyse votre excellence opérationnelle en un levier de performance durable grâce à l’automatisation intelligente.
              </p>
            </div>
            <div className="space-y-12">
              <div>
                <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white mb-4">Focus ROI</h4>
                <p className="text-base text-white/40 leading-relaxed font-light">Chaque optimisation doit se traduire en rentabilité. Nous mesurons l'impact financier de chaque solution déployée.</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white mb-4">Excellence Stratégique</h4>
                <p className="text-base text-white/40 leading-relaxed font-light">Nous maîtrisons les architectures d'intelligence artificielle les plus complexes : LLMs, agents autonomes et systèmes intégrés.</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 flex flex-col md:flex-row items-center justify-between border-white/10">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-8 md:mb-0 uppercase">Prêt à automatiser votre succès ?</h3>
            <a 
              href="#contact" 
              onClick={scrollToContact}
              className="w-full md:w-auto text-center group px-10 py-5 bg-white text-black font-bold uppercase text-xs tracking-widest flex items-center justify-center"
            >
              Démarrer le projet <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;