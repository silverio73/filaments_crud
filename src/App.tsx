import React, { useState, useEffect } from 'react';
import { Project, ServiceItem, ProfileConfig, ClientMessage } from './types';
import { storage } from './utils/storage';
import { sound } from './utils/sound';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesStoreSection } from './components/ServicesStoreSection';
import { ContactSection } from './components/ContactSection';
import { LiveChatWidget } from './components/LiveChatWidget';
import { AdminModal } from './components/AdminModal';
import { CVModal } from './components/CVModal';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { Footer } from './components/Footer';

export default function App() {
  // Global App States
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [profile, setProfile] = useState<ProfileConfig>(storage.getProfile());
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Modals & UI States
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isCVModalOpen, setIsCVModalOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [pendingServiceForChat, setPendingServiceForChat] = useState<ServiceItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize on mount
  useEffect(() => {
    const savedTheme = storage.getTheme();
    setTheme(savedTheme);
    document.documentElement.className = savedTheme;

    const savedSound = storage.getSoundEnabled();
    setSoundEnabled(savedSound);
    sound.enabled = savedSound;

    setProjects(storage.getProjects());
    setServices(storage.getServices());
    setProfile(storage.getProfile());
    setIsAdminLoggedIn(storage.isAdminLoggedIn());
  }, []);

  const toggleTheme = () => {
    sound.playClick();
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    storage.setTheme(next);
    document.documentElement.className = next;
    showToast(next === 'dark' ? '🌙 Modo Cyber Dark ativado' : '✨ Modo Claro ativado');
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    storage.setSoundEnabled(next);
    if (next) sound.playClick();
    showToast(next ? '🔊 Efeitos sonoros ativados' : '🔇 Efeitos sonoros desativados');
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSelectServiceForChat = (service: ServiceItem) => {
    setPendingServiceForChat(service);
    setIsChatOpen(true);
  };

  const handleMessageSentSuccess = (msg: ClientMessage) => {
    showToast('✅ Mensagem registrada com sucesso!');
  };

  return (
    <div className={`min-h-screen relative font-['Outfit',sans-serif] ${theme === 'dark' ? 'bg-[#070b14] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* 3D WebGL Particle Background */}
      <Background3D theme={theme} />

      {/* Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onOpenCV={() => setIsCVModalOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        isAdmin={isAdminLoggedIn}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection
          profile={profile}
          onOpenCV={() => setIsCVModalOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
        />

        <SkillsSection />

        <ProjectsSection projects={projects} />

        <ServicesStoreSection
          services={services}
          onSelectServiceForChat={handleSelectServiceForChat}
        />

        <ContactSection
          profile={profile}
          onMessageSentSuccess={handleMessageSentSuccess}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Floating Live Client Chat Widget */}
      <LiveChatWidget
        profile={profile}
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
        pendingServiceInterest={pendingServiceForChat}
      />

      {/* Protected Admin Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        projects={projects}
        setProjects={setProjects}
        services={services}
        setServices={setServices}
        profile={profile}
        setProfile={setProfile}
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />

      {/* Curriculum Vitae Modal */}
      <CVModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        profile={profile}
      />

      {/* PWA Mobile/Desktop Install Banner */}
      <PWAInstallBanner />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900/95 border border-cyan-400/50 text-cyan-300 text-xs sm:text-sm font-semibold shadow-[0_0_30px_rgba(0,212,255,0.3)] backdrop-blur-xl animate-in fade-in slide-in-from-top-3 duration-200">
          {toastMessage}
        </div>
      )}

    </div>
  );
}
