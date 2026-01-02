
import React from 'react';

// Using React.FC to properly handle standard component props like 'key'
const OutcomeCard: React.FC<{ title: string, impact: string, description: string }> = ({ title, impact, description }) => (
  <div className="p-8 md:p-12 glass group hover:bg-white/[0.05] transition-all duration-500 border-white/5">
    <div className="text-xs uppercase tracking-[0.4em] font-bold text-white/30 mb-8 italic">{title}</div>
    <div className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight group-hover:text-white transition-colors">
      {impact}
    </div>
    <p className="text-base md:text-lg text-white/40 leading-relaxed font-light">
      {description}
    </p>
  </div>
);

const ResultsSection: React.FC = () => {
  const outcomes = [
    {
      title: "Scalabilité Opérationnelle",
      impact: "Croissance sans recrutement.",
      description: "Absorption automatique des volumes d'activité croissants. Nos clients doublent leur capacité de traitement sans augmenter leur masse salariale."
    },
    {
      title: "Fiabilité & Conformité",
      impact: "Zéro friction sur vos flux critiques.",
      description: "Sécurisation totale des processus de facturation et de KYC. Nous éliminons l'erreur humaine là où elle coûte le plus cher à votre entreprise."
    },
    {
      title: "Vitesse de Marché",
      impact: "Réactivité instantanée, 24h/24.",
      description: "Du premier contact prospect à l'analyse prédictive des données, l'IA traite l'information en temps réel pour un avantage concurrentiel immédiat."
    }
  ];

  return (
    <section className="py-24 md:py-40 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <header className="mb-20 md:mb-32 max-w-4xl">
          <span className="text-xs uppercase tracking-[0.5em] font-bold text-white/40 block mb-8">Performance Stratégique</span>
          <h2 className="text-4xl md:text-8xl font-bold tracking-tight mb-8 uppercase leading-[1.1]">
            L'Impact <span className="serif-accent font-normal italic opacity-60 normal-case">mesurable</span>.
          </h2>
          <p className="text-xl md:text-3xl text-white/40 font-light leading-relaxed max-w-2xl">
            L'automatisation n'est plus une option technique, c'est l'infrastructure qui soutient votre ambition de croissance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-px md:bg-white/5 border-y md:border-x border-white/5">
          {outcomes.map((outcome, idx) => (
            <OutcomeCard key={idx} {...outcome} />
          ))}
        </div>
        
        <div className="mt-20 flex flex-col md:flex-row items-center justify-between py-12 border-b border-white/5">
          <p className="text-white/30 text-sm uppercase tracking-widest font-bold mb-8 md:mb-0">
            Expertise : N8N • LLMs • Intégrations API • Agents Autonomes
          </p>
          <a href="#contact" className="text-white hover:text-white/60 transition-colors text-sm uppercase tracking-[0.3em] font-bold flex items-center border-b border-white/20 pb-2">
            Voir nos études de cas
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
