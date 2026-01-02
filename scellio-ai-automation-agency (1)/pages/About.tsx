import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pb-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <header className="mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 block mb-6">Notre Vision</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              L'agence d'automatisation pour <br />
              les entreprises <span className="serif-accent font-normal italic opacity-60">ambitieuses</span>.
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
            <div>
              <p className="text-xl text-white/80 leading-relaxed font-light mb-8">
                Scellio est née d'un constat simple : la plupart des entreprises sont freinées par des processus manuels obsolètes alors que la technologie permet une scalabilité infinie.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                Nous ne sommes pas juste des techniciens. Nous sommes des partenaires stratégiques qui utilisent l'Intelligence Artificielle et les workflows N8N pour transformer vos goulots d'étranglement en leviers de croissance.
              </p>
            </div>
            <div className="space-y-12">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white mb-4">Focus ROI</h4>
                <p className="text-sm text-white/40 leading-relaxed">Chaque seconde économisée doit se traduire en rentabilité. Nous mesurons l'impact financier de chaque ligne d'automatisation.</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white mb-4">Excellence Technique</h4>
                <p className="text-sm text-white/40 leading-relaxed">Nous maîtrisons les stacks les plus avancées : LLMs, N8N, Python, API REST et intégrations Enterprise.</p>
              </div>
            </div>
          </div>

          <div className="glass p-12 flex flex-col md:flex-row items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight mb-8 md:mb-0">Prêt à automatiser votre succès ?</h2>
            <a href="#/contact" className="group px-10 py-5 bg-white text-black font-bold uppercase text-xs tracking-widest flex items-center">
              Démarrer le projet <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;