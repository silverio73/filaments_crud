import { Project, ServiceItem, ClientMessage, ChatMessage, ProfileConfig, MediaItem } from '../types';
import { INITIAL_PROJECTS, INITIAL_SERVICES, INITIAL_PROFILE, INITIAL_MEDIA } from '../data/initialData';

const KEYS = {
  PROJECTS: 'so_portfolio_projects_v2',
  SERVICES: 'so_portfolio_services_v2',
  MESSAGES: 'so_portfolio_messages_v2',
  CHAT: 'so_portfolio_chat_v2',
  PROFILE: 'so_portfolio_profile_v2',
  MEDIA: 'so_portfolio_media_v2',
  ADMIN_AUTH: 'so_portfolio_admin_auth_v2',
  THEME: 'so_portfolio_theme_v2',
  SOUND: 'so_portfolio_sound_v2',
};

export const storage = {
  // --- Profile ---
  getProfile(): ProfileConfig {
    try {
      const data = localStorage.getItem(KEYS.PROFILE);
      return data ? JSON.parse(data) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  },
  saveProfile(profile: ProfileConfig) {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },

  // --- Projects ---
  getProjects(): Project[] {
    try {
      const data = localStorage.getItem(KEYS.PROJECTS);
      return data ? JSON.parse(data) : INITIAL_PROJECTS;
    } catch {
      return INITIAL_PROJECTS;
    }
  },
  saveProjects(projects: Project[]) {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  },
  addProject(project: Omit<Project, 'id'>): Project {
    const projects = this.getProjects();
    const newProject: Project = {
      ...project,
      id: `proj-${Date.now()}`
    };
    projects.unshift(newProject);
    this.saveProjects(projects);
    return newProject;
  },
  updateProject(id: string, updated: Partial<Project>) {
    const projects = this.getProjects().map(p => p.id === id ? { ...p, ...updated } : p);
    this.saveProjects(projects);
  },
  deleteProject(id: string) {
    const projects = this.getProjects().filter(p => p.id !== id);
    this.saveProjects(projects);
  },

  // --- Services / Store ---
  getServices(): ServiceItem[] {
    try {
      const data = localStorage.getItem(KEYS.SERVICES);
      return data ? JSON.parse(data) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  },
  saveServices(services: ServiceItem[]) {
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(services));
  },
  addService(service: Omit<ServiceItem, 'id'>): ServiceItem {
    const services = this.getServices();
    const newService: ServiceItem = {
      ...service,
      id: `serv-${Date.now()}`
    };
    services.unshift(newService);
    this.saveServices(services);
    return newService;
  },
  updateService(id: string, updated: Partial<ServiceItem>) {
    const services = this.getServices().map(s => s.id === id ? { ...s, ...updated } : s);
    this.saveServices(services);
  },
  deleteService(id: string) {
    const services = this.getServices().filter(s => s.id !== id);
    this.saveServices(services);
  },

  // --- Client Messages (Inbox) ---
  getMessages(): ClientMessage[] {
    try {
      const data = localStorage.getItem(KEYS.MESSAGES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  saveMessages(messages: ClientMessage[]) {
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
  },
  addMessage(msg: Omit<ClientMessage, 'id' | 'timestamp' | 'read'>): ClientMessage {
    const messages = this.getMessages();
    const newMessage: ClientMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    messages.unshift(newMessage);
    this.saveMessages(messages);
    return newMessage;
  },
  markMessageRead(id: string) {
    const messages = this.getMessages().map(m => m.id === id ? { ...m, read: true } : m);
    this.saveMessages(messages);
  },
  deleteMessage(id: string) {
    const messages = this.getMessages().filter(m => m.id !== id);
    this.saveMessages(messages);
  },

  // --- Chat Messages ---
  getChatMessages(): ChatMessage[] {
    try {
      const data = localStorage.getItem(KEYS.CHAT);
      if (data) return JSON.parse(data);
    } catch {
      // ignore
    }
    return [
      {
        id: 'chat-welcome-1',
        sender: 'silverio',
        text: 'Olá! Sou o Silvério Oliveira 👋. Como posso ajudar no seu projeto hoje? Fique à vontade para mandar uma mensagem ou pedir um orçamento!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  },
  saveChatMessages(messages: ChatMessage[]) {
    localStorage.setItem(KEYS.CHAT, JSON.stringify(messages));
  },
  addChatMessage(msg: Omit<ChatMessage, 'id'>): ChatMessage {
    const messages = this.getChatMessages();
    const newMsg: ChatMessage = {
      ...msg,
      id: `chat-${Date.now()}`
    };
    messages.push(newMsg);
    this.saveChatMessages(messages);
    return newMsg;
  },
  clearChat() {
    localStorage.removeItem(KEYS.CHAT);
  },

  // --- Media Gallery ---
  getMedia(): MediaItem[] {
    try {
      const data = localStorage.getItem(KEYS.MEDIA);
      return data ? JSON.parse(data) : INITIAL_MEDIA;
    } catch {
      return INITIAL_MEDIA;
    }
  },
  saveMedia(media: MediaItem[]) {
    localStorage.setItem(KEYS.MEDIA, JSON.stringify(media));
  },
  addMedia(item: Omit<MediaItem, 'id' | 'uploadedAt'>): MediaItem {
    const media = this.getMedia();
    const newItem: MediaItem = {
      ...item,
      id: `media-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    media.unshift(newItem);
    this.saveMedia(media);
    return newItem;
  },
  deleteMedia(id: string) {
    const media = this.getMedia().filter(m => m.id !== id);
    this.saveMedia(media);
  },

  // --- Admin Auth ---
  // User requested credentials: login: Oliveira / senha: *** (7720)
  verifyAdmin(username: string, pass: string): boolean {
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = pass.trim();
    return (cleanUser === 'oliveira' || cleanUser === 'silverio') && cleanPass === '7720';
  },
  isAdminLoggedIn(): boolean {
    return sessionStorage.getItem(KEYS.ADMIN_AUTH) === 'true';
  },
  setAdminLoggedIn(status: boolean) {
    if (status) {
      sessionStorage.setItem(KEYS.ADMIN_AUTH, 'true');
    } else {
      sessionStorage.removeItem(KEYS.ADMIN_AUTH);
    }
  },

  // --- Preferences ---
  getTheme(): 'dark' | 'light' {
    return (localStorage.getItem(KEYS.THEME) as 'dark' | 'light') || 'dark';
  },
  setTheme(theme: 'dark' | 'light') {
    localStorage.setItem(KEYS.THEME, theme);
  },
  getSoundEnabled(): boolean {
    const v = localStorage.getItem(KEYS.SOUND);
    return v !== 'false';
  },
  setSoundEnabled(enabled: boolean) {
    localStorage.setItem(KEYS.SOUND, enabled ? 'true' : 'false');
  }
};
