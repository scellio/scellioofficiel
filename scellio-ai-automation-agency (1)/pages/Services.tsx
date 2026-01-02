import React from 'react';
import { Zap, Mail, LayoutGrid, FileText, Settings, ArrowRight } from 'lucide-react';
import ProcessSection from '../components/ProcessSection';

const ServiceCard = ({ icon: Icon, title, description, benefits }: any) => (
  <div className="glass p-12 group hover:border-white/20 transition-all duration-500">
    <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-sm mb-10 group-hover:bg-white group-hover:text-black transition-all duration-500 transform group-hover:-translate-y-1">
      <Icon size={28} strokeWidth={1.2} />
    </div>
    <h3 className="text-2xl font-bold mb-6 tracking-tight uppercase">{title}</h3>
    <p className="text-white/50 text-sm leading-relaxed mb-10 font-light">{description}</p>
    <div className="space-y-4">
      {benefits.map((benefit: string, idx: number) => (
        <div key={idx} className="flex items-center text-[9px] uppercase tracking-[0.25em] font-bold text-white/30">
          <div className="w-1.5 h-[1px] bg-white/40 mr-4"></div>
          {benefit}
        </div>
      ))}
    </div>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: Zap,
      title: "Workflow IA (N8N)",
      description: "Conception et déploiement de workflows complexes automatisant vos échanges de données entre vos outils SaaS préférés avec une précision chirurgicale.",
      benefits: ["Intégration multi-outils", "Zéro latence", "Custom logic"]
    },
    {
      icon: Mail,
      title: "Automatisation CRM & Email",
      description: "Gestion intelligente des leads, prospection automatisée ultra-personnalisée et synchronisation en temps réel de votre pipeline commercial.",
      benefits: ["Conversion +30%", "Time-to-lead réduit", "Data cleaning"]
    },
    {
      icon: LayoutGrid,
      title: "Automatisation des Processus",
      description: "Optimisation de l'onboarding client, de la facturation et des processus internes via des agents autonomes et des workflows structurés.",
      benefits: ["-70% d'administratif", "Scalabilité", "Reporting auto"]
    },
    {
      icon: FileText,
      title: "Contenu & Opérations IA",
      description: "Génération de rapports, création de contenu marketing et traitement intelligent de documents via des modèles LLM de pointe.",
      benefits: ["Qualité constante", "Vitesse x10", "Multilingue"]
    },
    {
      icon: Settings,
      title: "Solutions IA sur mesure",
      description: "Développement de solutions d'automatisation uniques répondant aux défis technologiques et métiers spécifiques de votre infrastructure.",
      benefits: ["Architecture privée", "Support 24/7", "ROI garanti"]
    }
  ];

  return (
    <div className="pb-0">
      <div className="container mx-auto px-6 pt-12 pb-24">
        <header className="mb-24 max-w-4xl">
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40 block mb-8">Expertise & Solutions</span>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">Nos Services <span className="serif-accent font-normal italic opacity-60">IA</span></h1>
          <p className="text-xl text-white/40 font-light leading-relaxed">
            Nous transformons la complexité technologique en simplicité opérationnelle pour propulser votre croissance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <ServiceCard key={idx} {...s} />
          ))}
          <div className="p-12 border border-dashed border-white/10 flex flex-col justify-center items-center text-center group">
            <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Projet Spécifique ?</h3>
            <p className="text-white/40 text-sm mb-10 font-light">Discutons de vos besoins particuliers lors d'un audit technique approfondi.</p>
            <a href="#contact" className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center hover:text-white transition-colors group-hover:translate-x-1 transition-transform">
              Nous contacter via le formulaire <ArrowRight size={14} className="ml-3" />
            </a>
          </div>
        </div>
      </div>

      <ProcessSection />

      <section className="py-32 bg-black flex flex-col items-center">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-12">Prêt à transformer vos opérations ?</h2>
          <a href="#contact" className="inline-block px-12 py-6 bg-white text-black font-bold uppercase text-xs tracking-[0.3em] hover:bg-white/90 transition-all transform hover:-translate-y-1">
            Démarrer l'audit gratuit
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;