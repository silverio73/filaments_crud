import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Check, Clock, MessageSquare, ArrowRight, ShieldCheck, Zap, HelpCircle } from 'lucide-react';
import { ServiceItem } from '../types';
import { sound } from '../utils/sound';
import { buildWhatsAppUrl, createServiceWhatsAppMessage } from '../utils/whatsapp';

interface ServicesStoreSectionProps {
  services: ServiceItem[];
  onSelectServiceForChat: (service: ServiceItem) => void;
}

export const ServicesStoreSection: React.FC<ServicesStoreSectionProps> = ({
  services,
  onSelectServiceForChat
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'MZN' | 'USD'>('MZN');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    'all',
    'Desenvolvimento 3D',
    'Sistemas Full Stack',
    'Mobile & PWA',
    'Cloud & Arquitetura',
    'Consultoria & UI/UX',
    'Templates & Scripts'
  ];

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="store" className="py-20 bg-slate-950/60 relative border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <ShoppingBag className="w-3.5 h-3.5" />
              LOJA DIGITAL & SERVIÇOS PROFISSIONAIS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Soluções Sob Medida <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                para Empresas e Projetos
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Contrate pacotes de engenharia de software 3D, sistemas web, aplicativos móveis PWA e consultoria com entrega garantida e suporte direto.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-2 self-start md:self-auto bg-slate-900 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => {
                sound.playClick();
                setSelectedCurrency('MZN');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedCurrency === 'MZN'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🇲🇿 MZN (Meticais)
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setSelectedCurrency('USD');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedCurrency === 'USD'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              💵 USD ($)
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setActiveCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800/80 hover:text-slate-200'
              }`}
            >
              {cat === 'all' ? 'Todos os Serviços' : cat}
            </button>
          ))}
        </div>

        {/* Services & Store Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const displayPrice = selectedCurrency === 'MZN'
              ? `${service.priceMZN.toLocaleString('pt-MZ')} MZN`
              : `$${service.priceUSD.toLocaleString('en-US')}`;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 border backdrop-blur-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] group ${
                  service.popular
                    ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.12)]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Popular / Feature Badge */}
                {service.badge && (
                  <div className="absolute -top-3 right-6">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md">
                      {service.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Category & Delivery Timeline */}
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                    <span className="text-cyan-400">{service.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {service.deliveryDays}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Price Tag */}
                  <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 mb-6">
                    <div className="text-[11px] font-mono text-slate-400">A partir de:</div>
                    <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
                      {displayPrice}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Garantia de Qualidade & Suporte Contínuo
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-8">
                    <div className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider">
                      O que está incluído:
                    </div>
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions & WhatsApp Checkout Direct */}
                <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
                  <a
                    href={buildWhatsAppUrl(
                      createServiceWhatsAppMessage(service.title, service.priceMZN),
                      'primary'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playSuccess()}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <i className="fab fa-whatsapp text-lg" />
                    <span>Pedir via WhatsApp (+258 84 537 7138)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onSelectServiceForChat(service);
                    }}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Tirar Dúvidas no Chat</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Project Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-cyan-950/60 via-slate-900 to-purple-950/60 border border-cyan-500/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Precisa de um projeto sob medida ou funcionalidade específica?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Desenvolvo sistemas personalizados para atender exatamente a necessidade da sua empresa em Moçambique e no exterior.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Olá Silvério! Preciso de um projeto personalizado sob medida.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm flex items-center gap-2 shrink-0 shadow-lg cursor-pointer"
          >
            <i className="fab fa-whatsapp text-lg" />
            <span>Solicitar Orçamento Personalizado</span>
          </a>
        </div>

      </div>
    </section>
  );
};
