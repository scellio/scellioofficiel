
import React from 'react';
import { Zap, Mail, LayoutGrid, FileText, Settings, ArrowRight } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, benefits }: any) => (
  <div className="glass p-8 md:p-12 group hover:border-white/20 transition-all duration-500">
    <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-sm mb-10 group-hover:bg-white group-hover:text-black transition-all duration-500 transform group-hover:-translate-y-1">
      <Icon size={28} strokeWidth={1.2} />
    </div>
    <h3 className="text-xl md:text-2xl font-bold mb-6 tracking-tight uppercase">{title}</h3>
    <p className="text-white/50 text-base leading-relaxed mb-10 font-light">{description}</p>
    <div className="space-y-4">
      {benefits.map((benefit: string, idx: number) => (
        <div key={idx} className="flex items-center text-[11px] uppercase tracking-[0.25em] font-bold text-white/30">
          <div className="w-1.5 h-[1px] bg-white/40 mr-4"></div>
          {benefit}
        </div>
      ))}
    </div>
  </div>
);

const ServicesSection: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: Zap,
      title: "Workflow d'Automatisation IA",
      description: "Conception de workflows sophistiqués synchronisant vos flux de données métier avec une précision totale pour une fluidité opérationnelle absolue.",
      benefits: ["Intégration d'écosystèmes", "Zéro latence opérationnelle", "Logique métier avancée"]
    },
    {
      icon: Mail,
      title: "Communication & CRM IA",
      description: "Optimisation de la relation client par des systèmes automatisés ultra-personnalisés qui boostent l'engagement et simplifient la gestion commerciale.",
      benefits: ["Conversion augmentée", "Engagement proactif", "Données enrichies"]
    },
    {
      icon: LayoutGrid,
      title: "Optimisation des Processus",
      description: "Transformation des tâches administratives répétitives en systèmes autonomes fiables, du support client à la gestion des opérations internes.",
      benefits: ["Efficacité décuplée", "Scalabilité immédiate", "Pilotage data-driven"]
    },
    {
      icon: FileText,
      title: "Opérations IA & Contenu",
      description: "Automatisation de la production documentaire et de l'analyse de données complexes pour accélérer la prise de décision stratégique.",
      benefits: ["Qualité industrielle", "Productivité x10", "Analyse en temps réel"]
    },
    {
      icon: Settings,
      title: "Solutions IA sur Mesure",
      description: "Architectures d'intelligence artificielle exclusives conçues pour résoudre les défis spécifiques les plus complexes de votre organisation.",
      benefits: ["Infrastructure premium", "Gouvernance sécurisée", "ROI stratégique"]
    }
  ];

  return (
    <div className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <header className="mb-20 md:mb-24 max-w-4xl">
          <span className="text-xs uppercase tracking-[0.5em] font-bold text-white/40 block mb-8">Expertise & Solutions</span>
          <h2 className="text-4xl md:text-8xl font-bold tracking-tight mb-8">Nos Services <span className="serif-accent font-normal italic opacity-60">IA</span></h2>
          <p className="text-xl md:text-2xl text-white/40 font-light leading-relaxed">
            Nous transformons la complexité technologique en simplicité opérationnelle pour propulser votre croissance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, idx) => (
            <ServiceCard key={idx} {...s} />
          ))}
          <div className="p-8 md:p-12 border border-dashed border-white/10 flex flex-col justify-center items-center text-center group">
            <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Projet Spécifique ?</h3>
            <p className="text-white/40 text-base mb-10 font-light">Discutons de vos besoins particuliers lors d'un audit stratégique approfondi.</p>
            <a 
              href="#contact" 
              onClick={scrollToContact}
              className="text-xs uppercase tracking-[0.3em] font-bold flex items-center hover:text-white transition-colors group-hover:translate-x-1 transition-transform"
            >
              Nous contacter via le formulaire <ArrowRight size={14} className="ml-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
