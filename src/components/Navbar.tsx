import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Moon, Sun, Lock, ShoppingBag, MessageSquare, Menu, X, Smartphone } from 'lucide-react';
import { sound } from '../utils/sound';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  onOpenAdmin: () => void;
  onOpenCV: () => void;
  onOpenChat: () => void;
  isAdmin: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  onOpenAdmin,
  onOpenCV,
  onOpenChat,
  isAdmin
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#home' },
    { label: 'Skills 3D', href: '#skills' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Loja & Serviços', href: '#store', badge: 'Novo' },
    { label: 'Contacto', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#070b14]/90 backdrop-blur-xl border-b border-cyan-500/15 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => sound.playClick()}
          className="flex items-center gap-3 group text-decoration-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(0,212,255,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f1d] rounded-[10px] flex items-center justify-center font-mono font-black text-cyan-400 text-lg tracking-wider">
              SO
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Silvério Oliveira
            </span>
            <span className="text-[11px] font-mono text-cyan-400/80 -mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              3D Full Stack • Maputo
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-full backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              onMouseEnter={() => sound.playHover()}
              className="relative px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors rounded-full hover:bg-slate-800/60 cursor-pointer flex items-center gap-1.5"
            >
              {link.label}
              {link.badge && (
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm">
                  {link.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Controls and Actions */}
        <div className="flex items-center gap-2">
          {/* Sound FX Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? 'Desativar Som da Interface' : 'Ativar Som da Interface'}
            className="w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 flex items-center justify-center transition-all cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
            className="w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Admin Lock Button */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenAdmin();
            }}
            title={isAdmin ? 'Painel de Administração (Ativo)' : 'Área Administrativa'}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
              isAdmin
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-slate-900/80 border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400'
            }`}
          >
            <Lock className="w-4 h-4" />
          </button>

          {/* Direct WhatsApp CTA Button */}
          <a
            href={buildWhatsAppUrl('Olá Silvério! Vi seu portfólio 3D e gostaria de solicitar um orçamento.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs hover:brightness-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all cursor-pointer"
          >
            <i className="fab fa-whatsapp text-sm" />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-4 pb-6 bg-[#0a0f1d]/95 border-b border-cyan-500/20 backdrop-blur-2xl mt-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-sm font-medium text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 flex items-center justify-between"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-500 text-white">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={buildWhatsAppUrl('Olá Silvério! Vim pelo menu móvel do seu portfólio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <i className="fab fa-whatsapp" />
                WhatsApp
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenChat();
                }}
                className="py-2.5 rounded-xl bg-cyan-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Abrir Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
