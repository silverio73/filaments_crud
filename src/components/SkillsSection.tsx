import React, { useState } from 'react';
import { Layers, Server, Database, Cloud, Smartphone, Sparkles, Cpu, Check, Shield } from 'lucide-react';
import { sound } from '../utils/sound';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todas as Skills', icon: Cpu },
    { id: 'frontend', label: 'Front-end 3D', icon: Layers },
    { id: 'backend', label: 'Back-end & APIs', icon: Server },
    { id: 'database', label: 'Bancos de Dados', icon: Database },
    { id: 'cloud', label: 'Cloud & DevOps', icon: Cloud },
    { id: 'mobile', label: 'PWA & Mobile', icon: Smartphone },
  ];

  const skillCards = [
    {
      category: 'frontend',
      title: 'Front-end 3D & WebGL',
      icon: 'fas fa-cube',
      iconColor: 'from-cyan-500 to-blue-600',
      description: 'Interfaces interativas com renderização 3D em tempo real e animações fluídas 60FPS.',
      tags: [
        { name: 'Three.js', level: '95%' },
        { name: 'WebGL & GLSL', level: '90%' },
        { name: 'React / Next.js', level: '96%' },
        { name: 'TypeScript', level: '92%' },
        { name: 'Tailwind CSS', level: '98%' },
        { name: 'WebXR (VR/AR)', level: '85%' },
      ],
      badge: 'Core Specialist'
    },
    {
      category: 'backend',
      title: 'Back-end & Arquitetura',
      icon: 'fas fa-server',
      iconColor: 'from-emerald-500 to-teal-600',
      description: 'APIs RESTful e GraphQL de alta performance, microserviços escaláveis e segurança.',
      tags: [
        { name: 'Node.js & Express', level: '94%' },
        { name: 'Python & FastAPI', level: '88%' },
        { name: 'WebSockets (Real-time)', level: '90%' },
        { name: 'NestJS', level: '82%' },
        { name: 'Autenticação JWT/OAuth', level: '95%' },
        { name: 'Go (Golang)', level: '78%' },
      ],
      badge: 'Scalable APIs'
    },
    {
      category: 'database',
      title: 'Bancos de Dados & Storage',
      icon: 'fas fa-database',
      iconColor: 'from-purple-500 to-indigo-600',
      description: 'Modelagem de dados relacional e não-relacional com indexação otimizada.',
      tags: [
        { name: 'PostgreSQL', level: '92%' },
        { name: 'MongoDB', level: '90%' },
        { name: 'Redis Cache', level: '86%' },
        { name: 'Firebase Firestore', level: '94%' },
        { name: 'Prisma / Drizzle ORM', level: '88%' },
      ],
      badge: 'High Availability'
    },
    {
      category: 'cloud',
      title: 'Cloud & Infraestrutura 3D',
      icon: 'fas fa-cloud',
      iconColor: 'from-amber-500 to-orange-600',
      description: 'Deploy automatizado em nuvem, contêineres Docker e orquestração Kubernetes.',
      tags: [
        { name: 'Docker & Compose', level: '90%' },
        { name: 'Kubernetes (K8s)', level: '82%' },
        { name: 'AWS (S3, EKS, RDS)', level: '86%' },
        { name: 'CI/CD GitHub Actions', level: '92%' },
        { name: 'Nginx & SSL Hardening', level: '90%' },
      ],
      badge: 'Cloud Ready'
    },
    {
      category: 'mobile',
      title: 'Progressive Web Apps (PWA)',
      icon: 'fas fa-mobile-alt',
      iconColor: 'from-pink-500 to-rose-600',
      description: 'Aplicações web instaláveis no celular com suporte offline nativo e sincronização.',
      tags: [
        { name: 'PWA Service Workers', level: '95%' },
        { name: 'IndexedDB Offline Cache', level: '92%' },
        { name: 'Push Notifications', level: '88%' },
        { name: 'Mobile UX & Gestos', level: '94%' },
        { name: 'React Native / Expo', level: '80%' },
      ],
      badge: 'Offline-First'
    },
    {
      category: 'backend',
      title: 'Integrações Locais & Pagamentos',
      icon: 'fas fa-shield-alt',
      iconColor: 'from-teal-500 to-cyan-600',
      description: 'Integrações com gateways de pagamento de Moçambique e canais diretos.',
      tags: [
        { name: 'M-Pesa API Integration', level: '95%' },
        { name: 'WhatsApp Business Bot', level: '98%' },
        { name: 'E-Mola & Cartão', level: '85%' },
        { name: 'Stripe & PayPal', level: '90%' },
      ],
      badge: 'Mozambique & Global'
    },
  ];

  const filteredCards = activeCategory === 'all'
    ? skillCards
    : skillCards.filter(card => card.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            3D TECH STACK & COMPETÊNCIAS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Minhas <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Habilidades 3D & Engenharia</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Stack tecnológica sólida voltada para performance gráfica, estabilidade em nuvem e usabilidade impecável.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sound.playClick();
                  setActiveCategory(cat.id);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(0,212,255,0.4)] scale-105'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((card, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 hover:border-cyan-500/40 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] group flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon and Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.iconColor} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                    <i className={card.icon} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  {card.description}
                </p>
              </div>

              {/* Skill Tags with Percentage bars */}
              <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
                {card.tags.map((tag, tIdx) => (
                  <div key={tIdx} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-300">{tag.name}</span>
                      <span className="text-cyan-400 font-bold">{tag.level}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-1000"
                        style={{ width: tag.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
