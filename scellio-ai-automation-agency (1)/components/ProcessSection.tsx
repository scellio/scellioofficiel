
import React from 'react';

// Using React.FC to properly handle standard component props like 'key'
const ProcessStep: React.FC<{ number: string, title: string, description: string }> = ({ number, title, description }) => (
  <div className="flex-1 border-l border-white/10 p-8 first:border-l-0 hover:bg-white/[0.02] transition-colors group">
    <div className="mb-12">
      <span className="text-xs font-bold tracking-[0.4em] text-white/30 group-hover:text-white/60 transition-colors uppercase">
        {number}
      </span>
    </div>
    <h3 className="text-xl font-bold tracking-tight mb-6 text-white uppercase group-hover:translate-x-1 transition-transform">
      {title}
    </h3>
    <p className="text-base text-white/40 leading-relaxed font-light">
      {description}
    </p>
    <div className="mt-12 h-[1px] w-0 bg-white/20 group-hover:w-full transition-all duration-700"></div>
  </div>
);

const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "STEP 01",
      title: "Analyse & Stratégie",
      description: "Nous réalisons un audit profond de vos processus actuels pour identifier les leviers d'automatisation à plus fort impact business."
    },
    {
      number: "STEP 02",
      title: "Architecture IA",
      description: "Nos experts conçoivent des workflows sur mesure connectant vos services via les protocoles de communication les plus performants."
    },
    {
      number: "STEP 03",
      title: "Intégration & Sécurité",
      description: "Déploiement rigoureux des solutions dans votre environnement actuel avec une phase intensive de tests de fiabilité."
    },
    {
      number: "STEP 04",
      title: "Gouvernance & Optimisation",
      description: "Suivi continu des performances et ajustements proactifs pour garantir une efficacité maximale et pérenne."
    }
  ];

  return (
    <section className="py-32 border-y border-white/5 bg-black">
      <div className="container mx-auto px-6">
        <header className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 uppercase">
            Des solutions d’automatisation IA <br />
            <span className="serif-accent font-normal italic opacity-60 normal-case">sur mesure pour chaque organisation</span>
          </h2>
        </header>
        
        <div className="flex flex-col md:flex-row border border-white/10 rounded-sm overflow-hidden bg-white/[0.01]">
          {steps.map((step, idx) => (
            <ProcessStep key={idx} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
