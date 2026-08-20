export const WHATSAPP_NUMBERS = {
  PRIMARY: '258845377138', // 845 377 138 (Vodacom M-Pesa)
  SECONDARY: '258825377138', // 825 377 138 (Tmcel / Contact)
};

export type WhatsAppTarget = 'primary' | 'secondary';

export function getWhatsAppNumber(target: WhatsAppTarget = 'primary'): string {
  return target === 'secondary' ? WHATSAPP_NUMBERS.SECONDARY : WHATSAPP_NUMBERS.PRIMARY;
}

/**
 * Builds a direct WhatsApp click-to-chat URL with pre-filled message
 */
export function buildWhatsAppUrl(
  message: string,
  target: WhatsAppTarget = 'primary'
): string {
  const number = getWhatsAppNumber(target);
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedText}`;
}

/**
 * Pre-fills an inquiry message for a specific service or digital product
 */
export function createServiceWhatsAppMessage(serviceTitle: string, priceMZN?: number, clientName?: string): string {
  let text = `👋 Olá Silvério!\n\n`;
  if (clientName) {
    text += `Meu nome é *${clientName}*.\n`;
  }
  text += `Estou interessado no serviço:\n🎯 *${serviceTitle}*`;
  if (priceMZN) {
    text += `\n💰 Valor de referência: *${priceMZN.toLocaleString('pt-MZ')} MZN*`;
  }
  text += `\n\nPodemos conversar sobre os detalhes do projeto e prazo de entrega?`;
  return text;
}

/**
 * Pre-fills a contact form WhatsApp message
 */
export function createContactFormWhatsAppMessage(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): string {
  return `👋 *Nova Mensagem via Portfólio 3D*\n\n` +
    `👤 *Nome:* ${data.name}\n` +
    `📧 *Email:* ${data.email}\n` +
    (data.phone ? `📱 *Telefone:* ${data.phone}\n` : '') +
    `📌 *Assunto:* ${data.subject}\n\n` +
    `💬 *Mensagem:*\n${data.message}\n\n` +
    `Enviado a partir de: silverio-portfolio-3d.app`;
}

/**
 * Pre-fills a live chat conversation WhatsApp message
 */
export function createLiveChatWhatsAppMessage(clientName: string, recentMessages: string[]): string {
  return `👋 *Conversa iniciada no Chat do Portfólio*\n\n` +
    `👤 *Cliente:* ${clientName || 'Visitante'}\n\n` +
    `💬 *Histórico da conversa:*\n${recentMessages.join('\n')}\n\n` +
    `Gostaria de continuar o atendimento aqui no WhatsApp.`;
}
