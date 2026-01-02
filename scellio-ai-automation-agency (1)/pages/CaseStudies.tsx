import React from 'react';

const CaseStudy = ({ company, category, title, metrics, before, after }: any) => (
  <div className="border-b border-white/5 py-24 last:border-0 group">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 block mb-4">{category}</span>
        <h3 className="text-3xl font-bold tracking-tight mb-8 group-hover:translate-x-2 transition-transform duration-500">{company}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-10">{title}</p>
        <div className="flex flex-wrap gap-8">
          {metrics.map((m: any, idx: number) => (
            <div key={idx}>
              <p className="text-2xl font-bold text-white">{m.value}</p>
              <p className="text-[10px] uppercase tracking-widest text-white/30">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8">
          <p className="text-[10px] uppercase tracking-widest font-bold text-white/20 mb-6 italic">Avant</p>
          <p className="text-sm text-white/60 leading-relaxed">{before}</p>
        </div>
        <div className="bg-white/5 p-8 border border-white/10">
          <p className="text-[10px] uppercase tracking-widest font-bold text-white/60 mb-6 italic">Après Scellio</p>
          <p className="text-sm text-white leading-relaxed">{after}</p>
        </div>
      </div>
    </div>
  </div>
);

const CaseStudies: React.FC = () => {
  const cases = [
    {
      company: "Fintech Horizon",
      category: "Automatisation Ops",
      title: "Optimisation de la facturation et du KYC pour une néo-banque.",
      metrics: [
        { label: "Heures sauvées / mois", value: "320h" },
        { label: "Réduction erreurs", value: "98%" }
      ],
      before: "L'équipe de conformité vérifiait manuellement chaque document d'identité, entraînant un délai d'attente de 48h pour les clients.",
      after: "Mise en place d'un workflow N8N avec OCR IA validant 90% des dossiers en moins de 30 secondes. Alerte humaine uniquement sur les cas complexes."
    },
    {
      company: "EcoRetail Europe",
      category: "Customer Experience",
      title: "Système de support client prédictif et automatisé.",
      metrics: [
        { label: "Temps de réponse", value: "-85%" },
        { label: "Satisfaction client", value: "+22%" }
      ],
      before: "Support submergé par des demandes répétitives (suivi de colis, retours). Temps de réponse moyen de 6h.",
      after: "Agent conversationnel IA branché sur le catalogue et le transporteur, résolvant 65% des tickets sans intervention humaine."
    },
    {
      company: "DataPulse Agency",
      category: "Content & SEO",
      title: "Génération de rapports d'analyse automatisés par IA.",
      metrics: [
        { label: "Coût de production", value: "-60%" },
        { label: "ROI Client", value: "+15%" }
      ],
      before: "Les analystes passaient 3 jours par mois à compiler manuellement les données Google Ads et GA4 dans des PDFs.",
      after: "Pipeline automatisé extrayant les KPIs et générant une synthèse narrative IA personnalisée envoyée automatiquement chaque lundi."
    }
  ];

  return (
    <div className="pb-32">
      <div className="container mx-auto px-6">
        <header className="mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 block mb-6">Résultats Concrets</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Études de <span className="serif-accent font-normal italic opacity-60">Cas</span></h1>
        </header>

        <div className="space-y-0">
          {cases.map((c, idx) => (
            <CaseStudy key={idx} {...c} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;