import React from 'react';
import { X, Download, FileText, Briefcase, GraduationCap, Code2, Award, Printer } from 'lucide-react';
import { ProfileConfig } from '../types';
import { sound } from '../utils/sound';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileConfig;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose, profile }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0c1220] border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Curriculum Vitae</h3>
              <p className="text-xs text-slate-400 font-mono">{profile.name} • Maputo, Moçambique</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>
            <a
              href="/S.Oliveira.pdf"
              download="CV_Silverio_Oliveira.pdf"
              onClick={() => sound.playSuccess()}
              className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CV Content Document */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-200">
          
          {/* Header Info */}
          <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-white">{profile.name}</h1>
              <p className="text-cyan-400 font-mono text-sm font-semibold">{profile.title}</p>
              <p className="text-slate-400 text-xs mt-1">
                {profile.location} • {profile.phone1} • {profile.email}
              </p>
            </div>
            <div className="text-right text-xs font-mono text-slate-400">
              <div>GitHub: github.com/stoliveira73</div>
              <div>LinkedIn: linkedin.com/in/stoliveira73</div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase font-bold text-cyan-400 flex items-center gap-2">
              <Award className="w-4 h-4" /> Perfil Profissional
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {profile.bio} Experiência consolidada em desenvolvimento de software full stack, criação de gráficos 3D interativos utilizando WebGL e Three.js, computação em nuvem, bancos de dados escaláveis e Progressive Web Apps (PWA).
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase font-bold text-cyan-400 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Experiência Profissional
            </h2>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white">Lead 3D Software Engineer & Full Stack Architect</h3>
                    <p className="text-xs text-cyan-400 font-mono">Freelance & Consultoria Tecnológica • Maputo</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2021 - Presente</span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Desenvolvimento de sistemas corporativos, visualizadores 3D WebGL para empresas de comércio e engenharia, portais de alta conversão e PWAs integrados a meios de pagamento locais (M-Pesa).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white">Full Stack Developer</h3>
                    <p className="text-xs text-cyan-400 font-mono">Soluções Cloud & Web • Moçambique</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2019 - 2021</span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Implementação de APIs REST em Node.js, automação de contêineres Docker, modelagem em PostgreSQL e interfaces responsivas com React.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase font-bold text-cyan-400 flex items-center gap-2">
              <Code2 className="w-4 h-4" /> Competências Técnicas
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">Three.js / WebGL</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">React 19 / Vite</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">TypeScript / Node.js</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">Docker & Kubernetes</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">PostgreSQL / MongoDB</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">PWA & WebXR</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">AWS / Cloud DevOps</div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">API M-Pesa / E-Mola</div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase font-bold text-cyan-400 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Educação & Certificações
            </h2>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <h3 className="text-sm font-bold text-white">Licenciatura em Engenharia Informática / Software</h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Universidade Eduardo Mondlane / ISCTEM • Maputo, Moçambique</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
