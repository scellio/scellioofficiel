import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div className="container mx-auto text-center z-10">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Optimisez <span className="serif-accent font-normal opacity-80">votre croissance</span> <br />
            avec l'IA.
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Des solutions d'automatisation pilotées par l'IA qui optimisent vos processus, 
            réduisent le travail manuel et permettent à votre entreprise de se développer efficacement 
            grâce à <span className="text-white font-medium italic">N8N</span> et aux dernières technologies génératives.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-white/90 transition-all transform hover:-translate-y-1"
            >
              Audit gratuit
            </Link>
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-10 py-5 border border-white/10 hover:border-white/30 transition-all uppercase text-xs tracking-widest group flex items-center justify-center"
            >
              Nous contacter <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
          <ChevronDown size={24} />
        </div>
      </section>

      {/* Quick Service Teaser */}
      <section className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">01 / Efficacité</span>
              <h3 className="text-2xl font-bold tracking-tight">Réduction des tâches manuelles</h3>
              <p className="text-white/40 text-sm leading-relaxed">Libérez vos équipes des processus répétitifs pour qu'elles se concentrent sur ce qui crée réellement de la valeur.</p>
            </div>
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">02 / Évolutivité</span>
              <h3 className="text-2xl font-bold tracking-tight">Scalabilité illimitée</h3>
              <p className="text-white/40 text-sm leading-relaxed">Nos workflows automatisés grandissent avec vous, traitant des volumes croissants sans augmenter vos coûts fixes.</p>
            </div>
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">03 / Précision</span>
              <h3 className="text-2xl font-bold tracking-tight">Précision chirurgicale</h3>
              <p className="text-white/40 text-sm leading-relaxed">Éliminez l'erreur humaine grâce à des intégrations fiables et des agents IA supervisés 24h/24.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;