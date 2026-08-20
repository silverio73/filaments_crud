import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles, CheckCircle2, Shield } from 'lucide-react';
import { ProfileConfig, ClientMessage } from '../types';
import { sound } from '../utils/sound';
import { storage } from '../utils/storage';
import { buildWhatsAppUrl, createContactFormWhatsAppMessage } from '../utils/whatsapp';

interface ContactSectionProps {
  profile: ProfileConfig;
  onMessageSentSuccess: (msg: ClientMessage) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile, onMessageSentSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredWhatsApp: 'primary' as 'primary' | 'secondary'
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent, sendToWhatsApp: boolean = false) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    sound.playClick();
    setIsSubmitting(true);

    const saved = storage.addMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || 'Contato via Portfólio',
      message: formData.message,
      preferredWhatsApp: formData.preferredWhatsApp === 'primary' ? profile.phone1 : profile.phone2,
      source: 'contact-form'
    });

    onMessageSentSuccess(saved);

    if (sendToWhatsApp) {
      const waText = createContactFormWhatsAppMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject || 'Contato Profissional',
        message: formData.message
      });
      const url = buildWhatsAppUrl(waText, formData.preferredWhatsApp);
      window.open(url, '_blank');
    }

    setTimeout(() => {
      sound.playSuccess();
      setIsSubmitting(false);
      setStatusMessage('Sua mensagem foi registrada com sucesso! Entrarei em contato em breve.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preferredWhatsApp: 'primary'
      });
      setTimeout(() => setStatusMessage(null), 6000);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            VAMOS CONVERSAR
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Inicie seu <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">Projeto Hoje</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Envie sua mensagem diretamente para meu WhatsApp ou registre um chamado pelo formulário com resposta rápida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & WhatsApp numbers */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Card 1 */}
            <a
              href={buildWhatsAppUrl('Olá Silvério! Entro em contacto via WhatsApp principal (+258 84 537 7138)', 'primary')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="block p-5 rounded-2xl bg-gradient-to-r from-slate-900/90 to-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 shadow-lg group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 text-xl group-hover:scale-110 transition-transform">
                  <i className="fab fa-whatsapp" />
                </div>
                <div className="flex-1">
                  <div className="text-[11px] font-mono text-emerald-400 uppercase font-semibold">
                    WhatsApp Principal (Vodacom / M-Pesa)
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono">
                    {profile.phone1}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online • Resposta Imediata
                  </div>
                </div>
              </div>
            </a>

            {/* WhatsApp Card 2 */}
            <a
              href={buildWhatsAppUrl('Olá Silvério! Entro em contacto via WhatsApp alternativo (+258 82 537 7138)', 'secondary')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="block p-5 rounded-2xl bg-gradient-to-r from-slate-900/90 to-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1 shadow-lg group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 text-xl group-hover:scale-110 transition-transform">
                  <i className="fab fa-whatsapp" />
                </div>
                <div className="flex-1">
                  <div className="text-[11px] font-mono text-cyan-400 uppercase font-semibold">
                    WhatsApp / Telefone Alternativo (Tmcel)
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono">
                    {profile.phone2}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Maputo, Moçambique
                  </div>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${profile.email}`}
              onClick={() => sound.playClick()}
              className="block p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                    Email Direto
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white font-mono break-all">
                    {profile.email}
                  </div>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
                <MapPin className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <div className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  Localização Geográfica
                </div>
                <div className="text-sm sm:text-base font-bold text-white">
                  Maputo, Moçambique 🇲🇿
                </div>
                <div className="text-xs text-slate-400">
                  Atendimento para Moçambique e Internacional
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-2">
              <div className="text-xs font-mono text-slate-400 mb-3">Redes Profissionais:</div>
              <div className="flex items-center gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-github text-lg" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-500/40 flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-linkedin-in text-lg" />
                </a>
                <a
                  href={`https://wa.me/258845377138`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-whatsapp text-lg" />
                </a>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-pink-400 hover:border-pink-500/40 flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-instagram text-lg" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form with Direct WhatsApp Dispatcher */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white">Formulário de Contato & Proposta</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Preencha os dados e escolha como deseja encaminhar.</p>
                </div>
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Send className="w-5 h-5" />
                </div>
              </div>

              {statusMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm flex items-center gap-3 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Seu Nome *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: João Tembe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Seu Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="seuemail@empresa.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Telefone / WhatsApp (Opcional)</label>
                    <input
                      type="text"
                      placeholder="+258 84 ... / +258 82 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Canal de WhatsApp de Destino</label>
                    <select
                      value={formData.preferredWhatsApp}
                      onChange={(e) => setFormData({ ...formData, preferredWhatsApp: e.target.value as 'primary' | 'secondary' })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors cursor-pointer"
                    >
                      <option value="primary">Principal: +258 84 537 7138</option>
                      <option value="secondary">Secundário: +258 82 537 7138</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Assunto do Projeto</label>
                  <input
                    type="text"
                    placeholder="Ex: Desenvolvimento de Website 3D para minha empresa"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Mensagem detalhada *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Descreva seu projeto, necessidades, prazo ideal ou quaisquer dúvidas..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                {/* Dual Action Buttons */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={(e) => handleSubmit(e, true)}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <i className="fab fa-whatsapp text-lg" />
                    <span>Enviar direto ao WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/40 text-slate-100 font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-cyan-400" />
                    <span>Registrar no Sistema</span>
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
