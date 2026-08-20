import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Check, Paperclip, Phone, Minimize2, ExternalLink, HelpCircle, ArrowUpRight } from 'lucide-react';
import { ChatMessage, ProfileConfig, ServiceItem } from '../types';
import { sound } from '../utils/sound';
import { storage } from '../utils/storage';
import { buildWhatsAppUrl, createLiveChatWhatsAppMessage } from '../utils/whatsapp';

interface LiveChatWidgetProps {
  profile: ProfileConfig;
  isOpen: boolean;
  onToggle: () => void;
  pendingServiceInterest?: ServiceItem | null;
}

export const LiveChatWidget: React.FC<LiveChatWidgetProps> = ({
  profile,
  isOpen,
  onToggle,
  pendingServiceInterest
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loaded = storage.getChatMessages();
    setMessages(loaded);
  }, []);

  // If a service was selected from the store
  useEffect(() => {
    if (pendingServiceInterest && isOpen) {
      const existing = messages.some(m => m.serviceMeta?.serviceId === pendingServiceInterest.id);
      if (!existing) {
        const userMsg = storage.addChatMessage({
          sender: 'user',
          text: `Olá! Tenho interesse no serviço: "${pendingServiceInterest.title}" (${pendingServiceInterest.priceMZN.toLocaleString('pt-MZ')} MZN). Como funciona o prazo e desenvolvimento?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          serviceMeta: {
            serviceId: pendingServiceInterest.id,
            serviceTitle: pendingServiceInterest.title,
            priceMZN: pendingServiceInterest.priceMZN
          }
        });
        setMessages(prev => [...prev, userMsg]);
        sound.playMessageSent();

        // Bot response
        setIsTyping(true);
        setTimeout(() => {
          const botReply = storage.addChatMessage({
            sender: 'silverio',
            text: `Excelente escolha! O serviço "${pendingServiceInterest.title}" tem prazo estimado de ${pendingServiceInterest.deliveryDays}. Podemos fechar os requisitos via WhatsApp ou por aqui mesmo! Deseja que eu elabore uma proposta personalizada?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          });
          setMessages(prev => [...prev, botReply]);
          setIsTyping(false);
          sound.playSuccess();
        }, 1200);
      }
    }
  }, [pendingServiceInterest, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [isOpen, messages]);

  const handleSendMessage = (textToSend?: string) => {
    const content = (textToSend || inputVal).trim();
    if (!content) return;

    sound.playMessageSent();
    const userMsg = storage.addChatMessage({
      sender: 'user',
      text: content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');

    // Also register message in Admin inbox
    storage.addMessage({
      name: 'Cliente via Chat Online',
      email: 'chat-online@portfolio.app',
      phone: profile.phone1,
      subject: 'Conversa no Chat ao Vivo',
      message: content,
      preferredWhatsApp: profile.phone1,
      source: 'live-chat'
    });

    // Auto smart response simulation
    setIsTyping(true);
    setTimeout(() => {
      let replyText = 'Obrigado pela mensagem! Estou à disposição. Se preferir uma resposta instantânea agora mesmo, clique no botão "Continuar no WhatsApp" acima!';
      const lower = content.toLowerCase();

      if (lower.includes('preço') || lower.includes('valor') || lower.includes('orçamento') || lower.includes('quanto')) {
        replyText = 'Nossos serviços 3D começam a partir de 25.000 MZN e sistemas completos a partir de 45.000 MZN. Qual é o escopo do seu projeto?';
      } else if (lower.includes('mpesa') || lower.includes('m-pesa') || lower.includes('pagamento')) {
        replyText = 'Aceitamos pagamentos via M-Pesa (+258 84 537 7138), transferência bancária (Millennium BIM / BCI) e cartões de crédito internacionais!';
      } else if (lower.includes('onde') || lower.includes('local') || lower.includes('maputo')) {
        replyText = 'Estou baseado em Maputo, Moçambique 🇲🇿, e realizo reuniões presenciais em Maputo ou remotas via Google Meet / Zoom para qualquer parte do mundo.';
      } else if (lower.includes('prazo') || lower.includes('tempo')) {
        replyText = 'Geralmente entregamos sites 3D em 7 a 14 dias úteis, e sistemas empresariais em 15 a 30 dias.';
      }

      const botReply = storage.addChatMessage({
        sender: 'silverio',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });

      setMessages(prev => [...prev, botReply]);
      setIsTyping(false);
      sound.playSuccess();
    }, 1200);
  };

  const forwardToWhatsApp = (target: 'primary' | 'secondary' = 'primary') => {
    sound.playClick();
    const chatHistorySummary = messages
      .slice(-6)
      .map(m => `${m.sender === 'user' ? '👤 Cliente' : '💻 Silvério'}: ${m.text}`);

    const waText = createLiveChatWhatsAppMessage('Visitante do Portfólio', chatHistorySummary);
    const url = buildWhatsAppUrl(waText, target);
    window.open(url, '_blank');
  };

  const quickPrompts = [
    '💬 Quero solicitar um orçamento',
    '💳 Como funciona o pagamento via M-Pesa?',
    '🚀 Quanto tempo demora um site 3D?',
    '📱 Vamos continuar a conversa no WhatsApp'
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onToggle();
          }}
          className="fixed bottom-6 right-6 z-40 p-3 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-500 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:shadow-[0_0_40px_rgba(0,212,255,0.7)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-950">
              <img src={profile.avatarUrl} alt="Silvério" className="w-full h-full object-cover" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-950 animate-pulse" />
          </div>
          <span className="hidden sm:inline font-extrabold tracking-tight">Falar com Silvério</span>
          <MessageSquare className="w-4 h-4 text-slate-950" />
          {unreadCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
              {unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Floating Live Chat Box */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[560px] max-h-[85vh] bg-[#090e1a] border border-cyan-500/40 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-slate-900 via-[#0c1424] to-cyan-950/80 px-4 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-cyan-400 shadow-md">
                  <img src={profile.avatarUrl} alt="Silvério" className="w-full h-full object-cover" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  Silvério Oliveira
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                    Online
                  </span>
                </h4>
                <p className="text-[11px] text-slate-400 font-mono">
                  Engenheiro de Software 3D • Maputo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => forwardToWhatsApp('primary')}
                title="Abrir no WhatsApp"
                className="w-8 h-8 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <i className="fab fa-whatsapp text-sm" />
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onToggle();
                }}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* WhatsApp Direct Forward Banner */}
          <div className="bg-emerald-950/40 border-b border-emerald-500/20 px-3 py-1.5 flex items-center justify-between text-[11px]">
            <span className="text-emerald-300 flex items-center gap-1 font-mono">
              <i className="fab fa-whatsapp text-emerald-400" />
              WhatsApp Direto: {profile.phone1}
            </span>
            <button
              onClick={() => forwardToWhatsApp('primary')}
              className="text-emerald-400 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              Transferir <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-radial from-cyan-950/10 via-[#070b14] to-[#070b14]">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-md ${
                      isUser
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono px-3 py-2 bg-slate-900/60 rounded-xl w-fit border border-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 text-[11px] text-slate-400">Silvério está digitando...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-[11px] text-slate-300 hover:text-cyan-300 whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="Escreva sua mensagem aqui..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={() => handleSendMessage()}
              disabled={!inputVal.trim()}
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 flex items-center justify-center hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};
