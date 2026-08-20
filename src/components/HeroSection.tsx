import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, Download, ShoppingBag, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProfileConfig } from '../types';
import { sound } from '../utils/sound';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroSectionProps {
  profile: ProfileConfig;
  onOpenCV: () => void;
  onOpenChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile, onOpenCV, onOpenChat }) => {
  const [typingIndex, setTypingIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // 3D Card Tilt state
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardTransform, setCardTransform] = useState<string>('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  // Typing effect
  useEffect(() => {
    const currentString = profile.typingTexts[typingIndex] || profile.typingTexts[0];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentString.length) {
        setCharIndex(prev => prev + 1);
      } else if (!isDeleting && charIndex === currentString.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex(prev => prev - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTypingIndex((prev) => (prev + 1) % profile.typingTexts.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, typingIndex, profile.typingTexts]);

  // Card Mouse Move Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    setCardTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setCardTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const currentDisplayTyping = (profile.typingTexts[typingIndex] || '').substring(0, charIndex);

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio, Titles & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 backdrop-blur-md text-cyan-300 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold">{profile.title}</span>
              <span className="text-slate-500">|</span>
              <span className="flex items-center gap-1 text-slate-300">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {profile.location}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              Criando <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,212,255,0.4)]">
                experiências 3D
              </span>
              <br />
              & sistemas extraordinários
            </h1>

            {/* Dynamic Typing Console */}
            <div className="w-full bg-slate-950/70 border border-cyan-500/20 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-cyan-300 flex items-center shadow-inner">
              <span className="text-slate-500 mr-2">$</span>
              <span className="text-slate-300">{currentDisplayTyping}</span>
              <span className="w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />
            </div>

            {/* Bio Paragraph */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              {profile.bio}
            </p>

            {/* Live Counter Stats Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-lg py-2">
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 text-center backdrop-blur-md hover:border-cyan-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-400">
                  {profile.yearsExp}+
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5">
                  Anos de Exp.
                </div>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 text-center backdrop-blur-md hover:border-cyan-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-black font-mono text-purple-400">
                  {profile.projectsCount}+
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5">
                  Projetos 3D
                </div>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 text-center backdrop-blur-md hover:border-cyan-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
                  {profile.clientsCount}+
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5">
                  Clientes Felizes
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full">
              <a
                href={buildWhatsAppUrl('Olá Silvério! Quero conversar sobre o desenvolvimento de um projeto para mim.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-500 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(0,212,255,0.4)] hover:shadow-[0_0_35px_rgba(0,212,255,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <i className="fab fa-whatsapp text-lg" />
                <span>Vamos Conversar</span>
              </a>

              <a
                href="#store"
                onClick={() => sound.playClick()}
                className="px-5 py-3 rounded-xl bg-slate-900/80 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-semibold text-sm hover:bg-cyan-950/40 transition-all flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-cyan-400" />
                <span>Loja de Serviços</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenCV();
                }}
                className="px-5 py-3 rounded-xl bg-slate-900/60 border border-slate-700 hover:border-slate-500 text-slate-300 font-medium text-sm hover:text-white transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Ver CV</span>
              </button>
            </div>

            {/* Direct Mozambique WhatsApp quick badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
              <span className="font-mono text-slate-500">WhatsApp Direto:</span>
              <a
                href={buildWhatsAppUrl('Olá Silvério!', 'primary')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/30 border border-emerald-600/30 text-emerald-300 hover:border-emerald-400 transition-colors"
              >
                <i className="fab fa-whatsapp text-emerald-400" />
                <span>{profile.phone1}</span>
              </a>
              <a
                href={buildWhatsAppUrl('Olá Silvério!', 'secondary')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-700 text-slate-300 hover:border-cyan-400 transition-colors"
              >
                <i className="fab fa-whatsapp text-cyan-400" />
                <span>{profile.phone2}</span>
              </a>
            </div>

          </div>

          {/* Right Column: 3D Holographic Card & WebGL Canvas */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Interactive 3D WebGL Canvas */}
            <Hero3DCanvas />

            {/* 3D Tilt Profile Card with Floating Tech Icons */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ transform: cardTransform, transition: 'transform 0.15s ease-out' }}
              className="relative rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#0c1322]/90 to-slate-950/90 border border-cyan-500/30 p-5 shadow-2xl backdrop-blur-xl group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-cyan-400/80 shadow-[0_0_20px_rgba(0,212,255,0.4)]">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] text-white">
                    ✓
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {profile.name}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                      Disponível
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                    {profile.roleSubtitle}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-cyan-400 font-mono">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Projetos Customizados
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Orbiting Tech Badges */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800/80 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1 text-cyan-400">
                  <i className="fab fa-react" /> React 19
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <i className="fab fa-node-js" /> Node.js
                </span>
                <span className="flex items-center gap-1 text-purple-400">
                  <i className="fas fa-cube" /> Three.js
                </span>
                <span className="flex items-center gap-1 text-amber-400">
                  <i className="fab fa-aws" /> Cloud
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
