import { Project, ServiceItem, ProfileConfig, MediaItem } from '../types';

export const INITIAL_PROFILE: ProfileConfig = {
  name: 'Silvério Oliveira',
  title: 'Engenheiro de Software & Especialista 3D Web',
  roleSubtitle: 'Full Stack Developer • Three.js & WebGL • Cloud Architect • PWA Creator',
  bio: 'Engenheiro de Software baseado em Maputo, Moçambique. Especializado no desenvolvimento de experiências 3D de alta performance, aplicações web modernas escaláveis, PWAs ultra-rápidas e arquiteturas cloud seguras.',
  yearsExp: 5,
  projectsCount: 50,
  clientsCount: 30,
  phone1: '+258 84 537 7138',
  phone2: '+258 82 537 7138',
  email: 'stoliveira73@outlook.com',
  location: 'Maputo, Moçambique',
  github: 'https://github.com/stoliveira73',
  linkedin: 'https://linkedin.com/in/stoliveira73',
  whatsapp: 'https://wa.me/258845377138',
  instagram: 'https://instagram.com/stoliveira73',
  avatarUrl: 'https://images.unsplash.com/photo-1534972195531-a756b1126f24?w=600&auto=format&fit=crop&q=80',
  cvUrl: '/S.Oliveira.pdf',
  typingTexts: [
    '💻 Engenheiro de Software Full Stack',
    '🚀 Especialista em Three.js, WebGL & 3D Web',
    '☁️ Cloud Solutions & Arquitetura Segura',
    '📱 Criador de Progressive Web Apps (PWA)',
    '🇲🇿 Desenvolvendo de Maputo para o Mundo'
  ]
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'CyberVerse 3D Engine',
    category: '3D & WebGL',
    description: 'Visualizador de modelos 3D interativo com renderização WebGL em tempo real, sombras dinâmicas, controle de iluminação HDR e suporte a arquivos GLTF/GLB.',
    tech: ['Three.js', 'React', 'WebGL', 'TypeScript', 'TailwindCSS', 'Vite'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    model3DType: 'cube',
    demoUrl: 'https://github.com/stoliveira73',
    githubUrl: 'https://github.com/stoliveira73/3d-engine-visualizer',
    featured: true,
    completionDate: '2025',
    highlights: ['Renderização 60FPS', 'Shader Shading Customizado', 'Controles Orbitais 3D']
  },
  {
    id: 'proj-2',
    title: 'Immersive VR Experience WebXR',
    category: 'AI & WebXR',
    description: 'Ambiente virtual imersivo com navegação em realidade virtual diretamente no navegador, sem necessidade de apps externos usando padrão WebXR.',
    tech: ['WebXR', 'A-Frame', 'Three.js', 'WebAudio API', 'GLSL'],
    imageUrl: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&auto=format&fit=crop&q=80',
    model3DType: 'torus',
    demoUrl: 'https://github.com/stoliveira73',
    githubUrl: 'https://github.com/stoliveira73/webxr-spatial-portal',
    featured: true,
    completionDate: '2025',
    highlights: ['Suporte a Óculos VR e Mobile', 'Áudio Espacial 3D']
  },
  {
    id: 'proj-3',
    title: 'FinTech 3D Analytics Dashboard',
    category: 'Full Stack',
    description: 'Plataforma corporativa de análise financeira em tempo real com visualização volumétrica 3D de fluxo de caixa, transações e métricas P&L.',
    tech: ['Node.js', 'Express', 'React', 'D3.js', 'Three.js', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    model3DType: 'sphere',
    demoUrl: 'https://github.com/stoliveira73',
    githubUrl: 'https://github.com/stoliveira73/fintech-3d-analytics',
    featured: true,
    completionDate: '2024',
    highlights: ['Atualização via WebSockets', 'Gráficos 3D Interativos', 'Exportação PDF/Excel']
  },
  {
    id: 'proj-4',
    title: 'Moçambique E-Commerce PWA',
    category: 'Mobile & PWA',
    description: 'Aplicação PWA completa com catálogo offline, checkout rápido integrado a pagamentos locais (M-Pesa e Cartão de Crédito) e notificações push.',
    tech: ['React', 'TypeScript', 'PWA Service Workers', 'IndexedDB', 'TailwindCSS'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?w=800&auto=format&fit=crop&q=80',
    model3DType: 'pyramid',
    demoUrl: 'https://github.com/stoliveira73',
    githubUrl: 'https://github.com/stoliveira73/moz-ecommerce-pwa',
    featured: false,
    completionDate: '2024',
    highlights: ['100% Offline-First', 'Integração M-Pesa', 'Instalável no Smartphone']
  },
  {
    id: 'proj-5',
    title: 'Cloud Infrastructure Mesh DevOps',
    category: 'Cloud & DevOps',
    description: 'Orquestração de microsserviços em clusters Kubernetes na AWS com pipelines CI/CD automatizadas no GitHub Actions e monitoramento Prometheus.',
    tech: ['Docker', 'Kubernetes', 'AWS (EKS, S3, RDS)', 'Terraform', 'GitHub Actions'],
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    model3DType: 'cyberpunk-mesh',
    demoUrl: 'https://github.com/stoliveira73',
    githubUrl: 'https://github.com/stoliveira73/cloud-mesh-devops',
    featured: false,
    completionDate: '2024',
    highlights: ['Automação Zero-Downtime', 'Infraestrutura como Código', 'Alta Segurança']
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'serv-1',
    title: 'Websites & Experiências 3D Interativas',
    category: 'Desenvolvimento 3D',
    description: 'Desenvolvimento de sites ultra-modernos e páginas de alta conversão com animações 3D WebGL, Three.js, shaders personalizados e design futurista.',
    priceMZN: 25000,
    priceUSD: 390,
    deliveryDays: '7 - 14 dias',
    features: [
      'Modelos e Animações 3D Three.js / WebGL',
      'Design Responsivo para Celular e Desktop',
      'Otimização de Performance 60FPS',
      'Integração com WhatsApp e Formulários',
      'Domínio & Hospedagem configurados'
    ],
    badge: 'Mais Popular',
    icon: 'cube',
    popular: true,
    available: true
  },
  {
    id: 'serv-2',
    title: 'Sistemas Web Full Stack & Plataformas',
    category: 'Sistemas Full Stack',
    description: 'Aplicações web completas, portais corporativos, painéis de administração, banco de dados seguro, autenticação e integrações de API.',
    priceMZN: 45000,
    priceUSD: 700,
    deliveryDays: '15 - 30 dias',
    features: [
      'Frontend em React/TypeScript & Backend Node.js/Python',
      'Painel Administrativo Completo com Controle de Acesso',
      'Banco de Dados PostgreSQL / MongoDB',
      'Integração de Pagamentos Locais (M-Pesa, E-Mola, Cartão)',
      'Suporte e Treinamento'
    ],
    badge: 'Empresarial',
    icon: 'server',
    popular: false,
    available: true
  },
  {
    id: 'serv-3',
    title: 'Progressive Web Apps (PWA) & Mobile',
    category: 'Mobile & PWA',
    description: 'Aplicativos modernos instaláveis em smartphones Android e iOS diretamente pelo navegador, com funcionamento offline e notificações.',
    priceMZN: 32000,
    priceUSD: 500,
    deliveryDays: '10 - 20 dias',
    features: [
      'Instalável em Android, iOS e Computador',
      'Funcionamento Offline Completo',
      'Sem taxas da Google Play ou App Store',
      'Notificações Push e Sincronização em Segundo Plano',
      'Velocidade Ultra Rápida'
    ],
    badge: 'Alta Demanda',
    icon: 'mobile',
    popular: true,
    available: true
  },
  {
    id: 'serv-4',
    title: 'Arquitetura Cloud & Otimização DevOps',
    category: 'Cloud & Arquitetura',
    description: 'Configuração de servidores, Docker, Kubernetes, pipelines de CI/CD, migração para AWS/Azure e segurança de infraestrutura.',
    priceMZN: 28000,
    priceUSD: 440,
    deliveryDays: '5 - 10 dias',
    features: [
      'Dockerização & Orquestração Kubernetes',
      'Setup em Nuvem AWS / Google Cloud / Azure',
      'Pipelines CI/CD Automatizadas',
      'Monitoramento, Logs e Backups Automáticos',
      'Hardening de Segurança e Certificados SSL'
    ],
    badge: 'Pro',
    icon: 'cloud',
    popular: false,
    available: true
  },
  {
    id: 'serv-5',
    title: 'Consultoria Técnica & Auditoria de Código',
    category: 'Consultoria & UI/UX',
    description: 'Diagnóstico profundo de sistemas existentes, melhorias de velocidade de carregamento, auditoria de segurança e mentoria técnica.',
    priceMZN: 15000,
    priceUSD: 235,
    deliveryDays: '3 - 7 dias',
    features: [
      'Relatório detalhado de vulnerabilidades e gargalos',
      'Plano de refatoração para escalabilidade',
      'Sessões de alinhamento técnico via Google Meet',
      'Auditoria de SEO e Core Web Vitals'
    ],
    badge: 'Rápido',
    icon: 'shield-check',
    popular: false,
    available: true
  },
  {
    id: 'serv-6',
    title: 'Template 3D Portfolio & Dashboard Pro',
    category: 'Templates & Scripts',
    description: 'Código fonte pronto para uso de portfólio 3D, painel administrativo e sistema de chat configurado para publicação imediata.',
    priceMZN: 8500,
    priceUSD: 135,
    deliveryDays: 'Entrega Imediata',
    features: [
      'Código Fonte Completo (React + TypeScript + Vite)',
      'Painel de Controle Admin Integrado',
      'Integração Instantânea com WhatsApp',
      'Documentação Passo a Passo para Deploy'
    ],
    badge: 'Produto Digital',
    icon: 'code',
    popular: false,
    available: true
  }
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'media-1',
    title: 'Foto de Perfil Silvério Oliveira',
    url: 'https://images.unsplash.com/photo-1534972195531-a756b1126f24?w=600&auto=format&fit=crop&q=80',
    category: 'profile',
    uploadedAt: '2025-01-10'
  },
  {
    id: 'media-2',
    title: 'Render 3D CyberVerse Preview',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    category: 'projects',
    uploadedAt: '2025-01-15'
  },
  {
    id: 'media-3',
    title: 'WebXR Spatial Experience',
    url: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&auto=format&fit=crop&q=80',
    category: 'projects',
    uploadedAt: '2025-02-01'
  }
];
