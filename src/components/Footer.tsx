import React from 'react';
import { Heart, MapPin, Lock, ArrowUp } from 'lucide-react';
import { ProfileConfig } from '../types';
import { sound } from '../utils/sound';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  profile: ProfileConfig;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenAdmin }) => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-900">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px]">
                <div className="w-full h-full bg-[#0a0f1d] rounded-[10px] flex items-center justify-center font-mono font-black text-cyan-400 text-lg">
                  SO
                </div>
              </div>
              <span className="font-extrabold text-lg text-white">
                Silvério Oliveira
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              Engenharia de software avançada, experiências 3D interativas em WebGL e desenvolvimento de aplicações web e móveis completas para Moçambique e o mundo.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>Maputo, Moçambique 🇲🇿</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-300">Navegação Rápida</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><a href="#home" className="hover:text-cyan-400 transition-colors">Início</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Habilidades 3D</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Projetos & Portfólio</a></li>
              <li><a href="#store" className="hover:text-cyan-400 transition-colors">Loja de Serviços</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          {/* Col 3: WhatsApp Channels & Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase font-bold text-slate-300">WhatsApp Direto</h4>
            <div className="space-y-2 text-xs font-mono">
              <a
                href={buildWhatsAppUrl('Olá Silvério!', 'primary')}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-emerald-400 hover:underline"
              >
                +258 84 537 7138 (Vodacom)
              </a>
              <a
                href={buildWhatsAppUrl('Olá Silvério!', 'secondary')}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-cyan-400 hover:underline"
              >
                +258 82 537 7138 (Tmcel)
              </a>
              <div className="text-slate-400 text-[11px] pt-1">
                {profile.email}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>Acesso do Administrador</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Silvério Oliveira. Feito com</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>em 3D e PWA em Maputo, Moçambique.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
