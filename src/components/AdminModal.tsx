import React, { useState, useEffect } from 'react';
import {
  X, Lock, KeyRound, LayoutDashboard, FolderKanban, ShoppingBag, Inbox,
  Image as ImageIcon, UserCog, Plus, Trash2, Edit3, Check, Save, ExternalLink,
  Phone, Eye, ArrowUpRight, LogOut, CheckCircle2
} from 'lucide-react';
import { Project, ServiceItem, ClientMessage, MediaItem, ProfileConfig } from '../types';
import { sound } from '../utils/sound';
import { storage } from '../utils/storage';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  services: ServiceItem[];
  setServices: React.Dispatch<React.SetStateAction<ServiceItem[]>>;
  profile: ProfileConfig;
  setProfile: React.Dispatch<React.SetStateAction<ProfileConfig>>;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (status: boolean) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  projects,
  setProjects,
  services,
  setServices,
  profile,
  setProfile,
  isAdminLoggedIn,
  setIsAdminLoggedIn
}) => {
  // Login Form State
  const [usernameInput, setUsernameInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Admin Workspace Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'services' | 'inbox' | 'media' | 'profile'>('overview');

  // Messages State
  const [messages, setMessages] = useState<ClientMessage[]>([]);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);

  // Project Form
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isAddingProject, setIsAddingProject] = useState<boolean>(false);

  // Service Form
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [isAddingService, setIsAddingService] = useState<boolean>(false);

  // Media Form
  const [newMediaTitle, setNewMediaTitle] = useState<string>('');
  const [newMediaUrl, setNewMediaUrl] = useState<string>('');
  const [newMediaCategory, setNewMediaCategory] = useState<'projects' | 'profile' | 'certificates' | 'banners'>('projects');

  // Profile Form
  const [profileForm, setProfileForm] = useState<ProfileConfig>(profile);

  useEffect(() => {
    if (isOpen && isAdminLoggedIn) {
      setMessages(storage.getMessages());
      setMediaList(storage.getMedia());
      setProfileForm(storage.getProfile());
    }
  }, [isOpen, isAdminLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick();

    if (storage.verifyAdmin(usernameInput, passwordInput)) {
      storage.setAdminLoggedIn(true);
      setIsAdminLoggedIn(true);
      setAuthError(null);
      sound.playSuccess();
      setUsernameInput('');
      setPasswordInput('');
    } else {
      setAuthError('Credenciais incorretas. Verifique o usuário e a senha.');
    }
  };

  const handleLogout = () => {
    sound.playClick();
    storage.setAdminLoggedIn(false);
    setIsAdminLoggedIn(false);
    onClose();
  };

  // Project Handlers
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject?.description) return;

    sound.playSuccess();
    if (editingProject.id) {
      // Edit
      storage.updateProject(editingProject.id, editingProject);
      setProjects(storage.getProjects());
    } else {
      // Add
      const created = storage.addProject({
        title: editingProject.title || 'Novo Projeto',
        category: (editingProject.category as any) || '3D & WebGL',
        description: editingProject.description || '',
        tech: editingProject.tech && editingProject.tech.length > 0 ? editingProject.tech : ['Three.js', 'React', 'TypeScript'],
        imageUrl: editingProject.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
        model3DType: editingProject.model3DType || 'cube',
        demoUrl: editingProject.demoUrl || '',
        githubUrl: editingProject.githubUrl || '',
        featured: editingProject.featured || false,
        completionDate: editingProject.completionDate || '2026',
      });
      setProjects(storage.getProjects());
    }
    setEditingProject(null);
    setIsAddingProject(false);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
      sound.playClick();
      storage.deleteProject(id);
      setProjects(storage.getProjects());
    }
  };

  // Service Handlers
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title || !editingService?.priceMZN) return;

    sound.playSuccess();
    if (editingService.id) {
      storage.updateService(editingService.id, editingService);
      setServices(storage.getServices());
    } else {
      storage.addService({
        title: editingService.title || 'Novo Serviço',
        category: (editingService.category as any) || 'Desenvolvimento 3D',
        description: editingService.description || '',
        priceMZN: Number(editingService.priceMZN) || 20000,
        priceUSD: Number(editingService.priceUSD) || 300,
        deliveryDays: editingService.deliveryDays || '7 - 14 dias',
        features: editingService.features && editingService.features.length > 0 ? editingService.features : ['Entrega de código', 'Suporte'],
        badge: editingService.badge || '',
        icon: editingService.icon || 'cube',
        popular: editingService.popular || false,
        available: true,
      });
      setServices(storage.getServices());
    }
    setEditingService(null);
    setIsAddingService(false);
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Deseja excluir este item da loja de serviços?')) {
      sound.playClick();
      storage.deleteService(id);
      setServices(storage.getServices());
    }
  };

  // Inbox Handlers
  const handleMarkAsRead = (id: string) => {
    sound.playClick();
    storage.markMessageRead(id);
    setMessages(storage.getMessages());
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm('Excluir esta mensagem do registro?')) {
      sound.playClick();
      storage.deleteMessage(id);
      setMessages(storage.getMessages());
    }
  };

  // Media Handlers
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrl.trim() || !newMediaTitle.trim()) return;

    sound.playSuccess();
    storage.addMedia({
      title: newMediaTitle,
      url: newMediaUrl,
      category: newMediaCategory
    });
    setMediaList(storage.getMedia());
    setNewMediaTitle('');
    setNewMediaUrl('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        setNewMediaUrl(base64);
        if (!newMediaTitle) {
          setNewMediaTitle(file.name.replace(/\.[^/.]+$/, ''));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteMedia = (id: string) => {
    if (confirm('Excluir esta imagem da galeria?')) {
      sound.playClick();
      storage.deleteMedia(id);
      setMediaList(storage.getMedia());
    }
  };

  // Profile Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    storage.saveProfile(profileForm);
    setProfile(profileForm);
    alert('Configurações de perfil e WhatsApp salvas com sucesso!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#090e1a] border border-cyan-500/40 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-900/90 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Painel Administrativo
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                  Silvério Oliveira
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">Gestão de Projetos, Serviços, Mídia e Chats com Clientes</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-600/40 text-rose-300 hover:bg-rose-900/80 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAdminLoggedIn ? (
          /* Login Screen */
          <div className="flex-1 flex items-center justify-center p-6 bg-radial from-cyan-950/20 via-slate-950 to-slate-950">
            <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mx-auto flex items-center justify-center text-2xl shadow-lg">
                  <KeyRound className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">Autenticação do Administrador</h4>
                <p className="text-xs text-slate-400">
                  Acesso restrito para gerenciar projetos, catálogo de serviços e mensagens de clientes.
                </p>
              </div>

              {authError && (
                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-medium text-center">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Usuário</label>
                  <input
                    type="text"
                    required
                    placeholder="Nome de usuário"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Senha de Acesso</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Entrar no Painel
                </button>
              </form>

            </div>
          </div>
        ) : (
          /* Logged In Dashboard & Management Tabs */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-60 bg-slate-950/90 border-r border-slate-800/80 p-3 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible shrink-0">
              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('overview');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Visão Geral</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('projects');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <FolderKanban className="w-4 h-4" />
                <span>Projetos ({projects.length})</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('services');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'services'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Loja & Serviços ({services.length})</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('inbox');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'inbox'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Inbox className="w-4 h-4" />
                <span>Caixa de Entrada ({messages.length})</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('media');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'media'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Galeria de Mídia</span>
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTab('profile');
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <UserCog className="w-4 h-4" />
                <span>Configurar Perfil & WA</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 p-6 overflow-y-auto bg-slate-950/60">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                      <div className="text-xs font-mono text-slate-400">Total de Projetos 3D</div>
                      <div className="text-3xl font-black font-mono text-cyan-400 mt-2">{projects.length}</div>
                      <div className="text-[11px] text-slate-400 mt-1">Disponíveis no portfólio</div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                      <div className="text-xs font-mono text-slate-400">Serviços na Loja</div>
                      <div className="text-3xl font-black font-mono text-emerald-400 mt-2">{services.length}</div>
                      <div className="text-[11px] text-slate-400 mt-1">Pacotes ativos com WhatsApp</div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                      <div className="text-xs font-mono text-slate-400">Mensagens Recebidas</div>
                      <div className="text-3xl font-black font-mono text-purple-400 mt-2">{messages.length}</div>
                      <div className="text-[11px] text-slate-400 mt-1">Contatos de clientes</div>
                    </div>
                  </div>

                  {/* Quick WhatsApp Configuration Summary */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 space-y-3">
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <i className="fab fa-whatsapp text-emerald-400" />
                      Canais de Atendimento Vinculados
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      As mensagens enviadas pelos clientes pelo formulário, bot de chat e loja são redirecionadas diretamente aos números de WhatsApp configurados:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 flex items-center justify-between">
                        <span>Vodacom / M-Pesa:</span>
                        <span className="font-bold">{profile.phone1}</span>
                      </div>
                      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 flex items-center justify-between">
                        <span>Tmcel / Contato:</span>
                        <span className="font-bold">{profile.phone2}</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent messages preview */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">Últimas Mensagens de Clientes</h4>
                      <button
                        onClick={() => setActiveTab('inbox')}
                        className="text-xs text-cyan-400 hover:underline"
                      >
                        Ver todas
                      </button>
                    </div>

                    {messages.length === 0 ? (
                      <div className="p-8 text-center bg-slate-900/40 rounded-2xl border border-slate-800 text-xs text-slate-400 font-mono">
                        Nenhuma mensagem recebida ainda.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {messages.slice(0, 3).map((m) => (
                          <div key={m.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                            <div>
                              <div className="text-xs font-bold text-white">{m.name} ({m.email})</div>
                              <div className="text-xs text-slate-400 line-clamp-1">{m.message}</div>
                            </div>
                            <a
                              href={buildWhatsAppUrl(`Olá ${m.name}! Recebi sua mensagem: "${m.message}"`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
                            >
                              <i className="fab fa-whatsapp" />
                              WhatsApp
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PROJECTS MANAGEMENT */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-white">Gerenciador de Projetos 3D</h4>
                      <p className="text-xs text-slate-400">Adicione novos projetos ou edite os existentes no portfólio.</p>
                    </div>
                    {!isAddingProject && !editingProject && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setEditingProject({
                            title: '',
                            category: '3D & WebGL',
                            description: '',
                            tech: ['Three.js', 'React', 'TypeScript'],
                            imageUrl: '',
                            model3DType: 'cube',
                            demoUrl: '',
                            githubUrl: '',
                            featured: true
                          });
                          setIsAddingProject(true);
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Novo Projeto</span>
                      </button>
                    )}
                  </div>

                  {/* Add / Edit Project Form */}
                  {(isAddingProject || editingProject) && (
                    <form onSubmit={handleSaveProject} className="p-6 rounded-2xl bg-slate-900 border border-cyan-500/30 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <h5 className="font-bold text-sm text-white">
                          {editingProject?.id ? 'Editar Projeto' : 'Adicionar Novo Projeto 3D'}
                        </h5>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(null);
                            setIsAddingProject(false);
                          }}
                          className="text-xs text-slate-400 hover:text-white"
                        >
                          Cancelar
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Título do Projeto *</label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Metaverse 3D Engine"
                            value={editingProject?.title || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Categoria</label>
                          <select
                            value={editingProject?.category || '3D & WebGL'}
                            onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
                          >
                            <option value="3D & WebGL">3D & WebGL</option>
                            <option value="Full Stack">Full Stack</option>
                            <option value="Mobile & PWA">Mobile & PWA</option>
                            <option value="Cloud & DevOps">Cloud & DevOps</option>
                            <option value="AI & WebXR">AI & WebXR</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Descrição do Projeto *</label>
                        <textarea
                          required
                          rows={3}
                          placeholder="Detalhes técnicos, desafios e funcionalidades..."
                          value={editingProject?.description || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1 sm:col-span-2">
                          <label className="text-xs font-mono text-slate-300">URL da Imagem de Capa</label>
                          <input
                            type="text"
                            placeholder="https://..."
                            value={editingProject?.imageUrl || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Modelo 3D (WebGL)</label>
                          <select
                            value={editingProject?.model3DType || 'cube'}
                            onChange={(e) => setEditingProject({ ...editingProject, model3DType: e.target.value as any })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                          >
                            <option value="cube">Cubo Holográfico</option>
                            <option value="torus">Torus Knot 3D</option>
                            <option value="sphere">Esfera Geodésica</option>
                            <option value="pyramid">Pirâmide Neon</option>
                            <option value="cyberpunk-mesh">Malha Cyberpunk</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Link de Demonstração / Produção</label>
                          <input
                            type="text"
                            placeholder="https://..."
                            value={editingProject?.demoUrl || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, demoUrl: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Repositório GitHub</label>
                          <input
                            type="text"
                            placeholder="https://github.com/..."
                            value={editingProject?.githubUrl || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Tecnologias (separadas por vírgula)</label>
                        <input
                          type="text"
                          placeholder="Three.js, React, WebGL, TypeScript"
                          value={editingProject?.tech ? editingProject.tech.join(', ') : ''}
                          onChange={(e) => {
                            const tags = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                            setEditingProject({ ...editingProject, tech: tags });
                          }}
                          className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(null);
                            setIsAddingProject(false);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Save className="w-4 h-4" />
                          <span>Salvar Projeto</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Projects List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <div key={proj.id} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img src={proj.imageUrl} alt={proj.title} className="w-14 h-14 rounded-xl object-cover border border-slate-800 shrink-0" />
                            <div>
                              <h5 className="font-bold text-sm text-white">{proj.title}</h5>
                              <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
                                {proj.category}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 line-clamp-2">{proj.description}</p>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                          <span className="text-[11px] font-mono text-slate-400">3D: {proj.model3DType || 'cube'}</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                sound.playClick();
                                setEditingProject(proj);
                                setIsAddingProject(false);
                              }}
                              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Editar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 3: SERVICES STORE MANAGEMENT */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-white">Gerenciador da Loja de Serviços</h4>
                      <p className="text-xs text-slate-400">Adicione ou modifique serviços, preços em MZN/USD e prazos de entrega.</p>
                    </div>
                    {!isAddingService && !editingService && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setEditingService({
                            title: '',
                            category: 'Desenvolvimento 3D',
                            description: '',
                            priceMZN: 25000,
                            priceUSD: 390,
                            deliveryDays: '7 - 14 dias',
                            features: ['Animações 3D WebGL', 'Responsivo', 'Integração WhatsApp'],
                            badge: 'Novo',
                            available: true
                          });
                          setIsAddingService(true);
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Novo Serviço</span>
                      </button>
                    )}
                  </div>

                  {/* Add / Edit Service Form */}
                  {(isAddingService || editingService) && (
                    <form onSubmit={handleSaveService} className="p-6 rounded-2xl bg-slate-900 border border-emerald-500/30 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <h5 className="font-bold text-sm text-white">
                          {editingService?.id ? 'Editar Serviço / Pacote' : 'Novo Serviço na Loja'}
                        </h5>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingService(null);
                            setIsAddingService(false);
                          }}
                          className="text-xs text-slate-400 hover:text-white"
                        >
                          Cancelar
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Nome do Serviço *</label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Website 3D Imersivo"
                            value={editingService?.title || ''}
                            onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Categoria</label>
                          <select
                            value={editingService?.category || 'Desenvolvimento 3D'}
                            onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                          >
                            <option value="Desenvolvimento 3D">Desenvolvimento 3D</option>
                            <option value="Sistemas Full Stack">Sistemas Full Stack</option>
                            <option value="Mobile & PWA">Mobile & PWA</option>
                            <option value="Cloud & Arquitetura">Cloud & Arquitetura</option>
                            <option value="Consultoria & UI/UX">Consultoria & UI/UX</option>
                            <option value="Templates & Scripts">Templates & Scripts</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Preço em Meticais (MZN) *</label>
                          <input
                            type="number"
                            required
                            placeholder="25000"
                            value={editingService?.priceMZN || ''}
                            onChange={(e) => setEditingService({ ...editingService, priceMZN: Number(e.target.value) })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 font-mono"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Preço em USD ($)</label>
                          <input
                            type="number"
                            placeholder="390"
                            value={editingService?.priceUSD || ''}
                            onChange={(e) => setEditingService({ ...editingService, priceUSD: Number(e.target.value) })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 font-mono"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-300">Prazo Estimado</label>
                          <input
                            type="text"
                            placeholder="7 - 14 dias"
                            value={editingService?.deliveryDays || ''}
                            onChange={(e) => setEditingService({ ...editingService, deliveryDays: e.target.value })}
                            className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Descrição do Serviço</label>
                        <textarea
                          rows={2}
                          placeholder="Detalhes do que será entregue..."
                          value={editingService?.description || ''}
                          onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                          className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Recursos Incluídos (1 por linha)</label>
                        <textarea
                          rows={3}
                          placeholder="Modelo 3D Three.js&#10;Design Responsivo&#10;Integração WhatsApp"
                          value={editingService?.features ? editingService.features.join('\n') : ''}
                          onChange={(e) => {
                            const lines = e.target.value.split('\n').filter(Boolean);
                            setEditingService({ ...editingService, features: lines });
                          }}
                          className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 resize-none"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingService(null);
                            setIsAddingService(false);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Save className="w-4 h-4" />
                          <span>Salvar Serviço</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Services List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.map((srv) => (
                      <div key={srv.id} className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center justify-between">
                            <h5 className="font-bold text-sm sm:text-base text-white">{srv.title}</h5>
                            <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/20">
                              {srv.deliveryDays}
                            </span>
                          </div>
                          <div className="text-xl font-black font-mono text-emerald-400 mt-2">
                            {srv.priceMZN.toLocaleString('pt-MZ')} MZN
                            <span className="text-xs font-normal text-slate-400 ml-2">(${srv.priceUSD})</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-2">{srv.description}</p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                          <span className="text-[11px] font-mono text-cyan-400">{srv.category}</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                sound.playClick();
                                setEditingService(srv);
                                setIsAddingService(false);
                              }}
                              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Editar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteService(srv.id)}
                              className="p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 4: INBOX & CLIENT CHATS */}
              {activeTab === 'inbox' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-white">Caixa de Entrada & Mensagens</h4>
                      <p className="text-xs text-slate-400">Contatos recebidos via formulário, pedidos da loja e chat ao vivo.</p>
                    </div>
                  </div>

                  {messages.length === 0 ? (
                    <div className="p-12 text-center bg-slate-900/40 rounded-3xl border border-slate-800 text-xs text-slate-400 font-mono">
                      Nenhuma mensagem no histórico no momento.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-5 rounded-2xl border transition-all ${
                            msg.read
                              ? 'bg-slate-900/60 border-slate-800/80'
                              : 'bg-slate-900 border-cyan-500/40 shadow-[0_0_15px_rgba(0,212,255,0.08)]'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-white">{msg.name}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                                {msg.source}
                              </span>
                              {!msg.read && (
                                <span className="text-[9px] font-bold font-mono px-1.5 py-0.2 rounded bg-cyan-500 text-slate-950">
                                  NOVA
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-mono text-slate-400">
                              {new Date(msg.timestamp).toLocaleString('pt-MZ')}
                            </span>
                          </div>

                          <div className="text-xs text-slate-400 mb-2 font-mono flex flex-wrap gap-3">
                            <span>📧 {msg.email}</span>
                            {msg.phone && <span>📱 {msg.phone}</span>}
                            <span>📌 {msg.subject}</span>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-200 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800/80 mb-4 whitespace-pre-wrap">
                            {msg.message}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                            <div className="flex items-center gap-2">
                              {!msg.read && (
                                <button
                                  type="button"
                                  onClick={() => handleMarkAsRead(msg.id)}
                                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs flex items-center gap-1 cursor-pointer"
                                >
                                  <Check className="w-3 h-3" />
                                  <span>Marcar como lida</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Excluir</span>
                              </button>
                            </div>

                            <a
                              href={buildWhatsAppUrl(
                                `Olá ${msg.name}! Vi sua mensagem sobre "${msg.subject}":\n"${msg.message}"\nComo posso te ajudar hoje?`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                            >
                              <i className="fab fa-whatsapp" />
                              <span>Responder no WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: MEDIA GALLERY */}
              {activeTab === 'media' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-white">Galeria de Mídia & Imagens</h4>
                    <p className="text-xs text-slate-400">Faça upload de fotos para usar nos projetos, perfil ou banners.</p>
                  </div>

                  {/* Add Media Form */}
                  <form onSubmit={handleAddMedia} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                    <h5 className="font-bold text-xs font-mono uppercase text-cyan-400">Adicionar Nova Imagem</h5>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Título da Imagem</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Screenshot 3D Engine"
                          value={newMediaTitle}
                          onChange={(e) => setNewMediaTitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-mono text-slate-300">Upload de Arquivo Local</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="w-full text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-500 file:text-slate-950 hover:file:bg-cyan-400 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Ou Insira a URL Direta da Imagem</label>
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/..."
                        value={newMediaUrl}
                        onChange={(e) => setNewMediaUrl(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!newMediaUrl.trim()}
                      className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Salvar na Galeria</span>
                    </button>
                  </form>

                  {/* Media Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {mediaList.map((m) => (
                      <div key={m.id} className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden group">
                        <img src={m.url} alt={m.title} className="w-full h-32 object-cover" />
                        <div className="p-3">
                          <div className="text-xs font-bold text-white truncate">{m.title}</div>
                          <div className="flex items-center justify-between mt-2">
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(m.url);
                                alert('URL copiada para a área de transferência!');
                              }}
                              className="text-[10px] text-cyan-400 hover:underline"
                            >
                              Copiar Link
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMedia(m.id)}
                              className="text-[10px] text-rose-400 hover:underline"
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 6: PROFILE & WHATSAPP CONFIG */}
              {activeTab === 'profile' && (
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-white">Configurações do Perfil & Contatos</h4>
                    <p className="text-xs text-slate-400">Edite as informações exibidas no portfólio, números de WhatsApp e biografia.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Nome Completo</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Título Profissional</label>
                      <input
                        type="text"
                        value={profileForm.title}
                        onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">WhatsApp Principal (Vodacom / M-Pesa)</label>
                      <input
                        type="text"
                        value={profileForm.phone1}
                        onChange={(e) => setProfileForm({ ...profileForm, phone1: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">WhatsApp Secundário (Tmcel)</label>
                      <input
                        type="text"
                        value={profileForm.phone2}
                        onChange={(e) => setProfileForm({ ...profileForm, phone2: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Email de Contato</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Localização</label>
                      <input
                        type="text"
                        value={profileForm.location}
                        onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300">Biografia / Apresentação</label>
                    <textarea
                      rows={3}
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Anos de Exp.</label>
                      <input
                        type="number"
                        value={profileForm.yearsExp}
                        onChange={(e) => setProfileForm({ ...profileForm, yearsExp: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Projetos</label>
                      <input
                        type="number"
                        value={profileForm.projectsCount}
                        onChange={(e) => setProfileForm({ ...profileForm, projectsCount: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-300">Clientes</label>
                      <input
                        type="number"
                        value={profileForm.clientsCount}
                        onChange={(e) => setProfileForm({ ...profileForm, clientsCount: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg hover:brightness-110 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Salvar Alterações do Perfil</span>
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
