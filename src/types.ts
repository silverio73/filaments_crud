export type ProjectCategory = '3D & WebGL' | 'Full Stack' | 'Mobile & PWA' | 'Cloud & DevOps' | 'AI & WebXR';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  imageUrl: string;
  model3DType?: 'cube' | 'torus' | 'sphere' | 'pyramid' | 'cyberpunk-mesh';
  demoUrl: string;
  githubUrl: string;
  featured?: boolean;
  completionDate?: string;
  highlights?: string[];
}

export type ServiceCategory = 'Desenvolvimento 3D' | 'Sistemas Full Stack' | 'Mobile & PWA' | 'Cloud & Arquitetura' | 'Consultoria & UI/UX' | 'Templates & Scripts';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  priceMZN: number; // Mozambican Meticais
  priceUSD: number;
  deliveryDays: string;
  features: string[];
  badge?: string;
  icon: string;
  popular?: boolean;
  available: boolean;
}

export interface ClientMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredWhatsApp: string;
  timestamp: string;
  read: boolean;
  source: 'contact-form' | 'live-chat' | 'store-order';
  serviceInterest?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'system' | 'silverio';
  text: string;
  timestamp: string;
  serviceMeta?: {
    serviceId?: string;
    serviceTitle?: string;
    priceMZN?: number;
  };
}

export interface ProfileConfig {
  name: string;
  title: string;
  roleSubtitle: string;
  bio: string;
  yearsExp: number;
  projectsCount: number;
  clientsCount: number;
  phone1: string; // 845 377 138 (+258845377138)
  phone2: string; // 825 377 138 (+258825377138)
  email: string; // stoliveira73@outlook.com
  location: string; // Maputo, Moçambique
  github: string;
  linkedin: string;
  whatsapp: string;
  instagram: string;
  avatarUrl: string;
  cvUrl: string;
  typingTexts: string[];
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  category: 'projects' | 'profile' | 'certificates' | 'banners';
  uploadedAt: string;
}
