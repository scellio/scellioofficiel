import React from 'react';
// Added ArrowRight to the imports from lucide-react
import { Quote, ArrowRight } from 'lucide-react';

const Testimonial = ({ quote, author, role, company }: any) => (
  <div className="glass p-12 md:p-16 relative border-l-2 border-white/10 group hover:border-white transition-all duration-700">
    <Quote className="absolute top-12 right-12 text-white/[0.03] group-hover:text-white/[0.06] transition-colors" size={120} />
    <div className="relative z-10">
      <p className="text-xl md:text-2xl font-light italic leading-relaxed text-white/90 mb-12 serif-accent">
        "{quote}"
      </p>
      <div className="flex items-center space-x-6">
        <div className="w-10 h-[1px] bg-white/20"></div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-1">{author}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{role} <span className="mx-2 text-white/20">/</span> <span className="text-white/60">{company}</span></p>
        </div>
      </div>
    </div>
  </div>
);

const Reviews: React.FC = () => {
  const reviews = [
    {
      quote: "L'expertise technique de Scellio nous a permis d'économiser des centaines d'heures par mois. Leur approche de l'automatisation est chirurgicale et incroyablement efficace.",
      author: "Marc-Antoine Lefebvre",
      role: "CTO",
      company: "NextGen Logistics"
    },
    {
      quote: "Rares sont les agences qui comprennent aussi bien les enjeux business derrière la technique. Scellio ne se contente pas de coder des automates, ils optimisent notre rentabilité de manière mesurable.",
      author: "Sophie Dumont",
      role: "Operations Manager",
      company: "LuxMedia Group"
    },
    {
      quote: "Une révolution pour notre équipe marketing. Le système de prospection IA conçu par Scellio a doublé notre taux d'engagement en seulement deux mois de mise en service.",
      author: "Jean-Baptiste Roux",
      role: "Head of Growth",
      company: "Solaris IA"
    },
    {
      quote: "Fiabilité exemplaire. Les systèmes mis en place tournent 24/7 sans aucun accroc. Scellio est devenu notre partenaire stratégique pour toute notre infrastructure d'automatisation.",
      author: "Elena Vasquez",
      role: "Founder",
      company: "Atelier Numérique"
    }
  ];

  return (
    <div className="pb-32">
      <div className="container mx-auto px-6">
        <header className="mb-32 text-center max-w-4xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40 block mb-8">Confiance & Excellence</span>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-10 uppercase">Paroles de <span className="serif-accent font-normal italic opacity-60 normal-case">partenaires</span></h1>
          <p className="text-lg text-white/40 font-light leading-relaxed">
            Nous accompagnons des entreprises visionnaires dans leur transformation technologique.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
          {reviews.map((r, idx) => (
            <Testimonial key={idx} {...r} />
          ))}
        </div>

        <section className="mt-40 text-center">
          <a href="#/contact" className="text-2xl md:text-4xl font-bold tracking-tight hover:text-white/60 transition-colors uppercase border-b border-white/20 pb-2">
            Commençons votre projet <ArrowRight className="inline-block ml-4" size={32} />
          </a>
        </section>
      </div>
    </div>
  );
};

export default Reviews;