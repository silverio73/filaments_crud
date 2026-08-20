import React, { useState } from 'react';
import { Sparkles, Eye, Box, Github, ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { sound } from '../utils/sound';
import { Project3DModal } from './Project3DModal';

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selected3DProject, setSelected3DProject] = useState<Project | null>(null);

  const categories = [
    'all',
    '3D & WebGL',
    'Full Stack',
    'Mobile & PWA',
    'Cloud & DevOps',
    'AI & WebXR',
  ];

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              PORTFÓLIO & ENGENHARIA 3D
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Projetos <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">3D & Aplicações em Destaque</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Explore trabalhos recentes, sistemas em produção, arquiteturas cloud e experimentos gráficos 3D.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center flex-wrap gap-1.5 bg-slate-900/80 border border-slate-800 p-1.5 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick();
                  setActiveCategory(cat);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'Todos' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-950/90 border border-slate-800 hover:border-cyan-500/50 overflow-hidden backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] group flex flex-col justify-between"
            >
              <div>
                {/* Project Image & Interactive Overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono bg-slate-950/80 border border-cyan-500/30 text-cyan-300 backdrop-blur-md">
                    {project.category}
                  </span>

                  {/* Interactive 3D Inspection Button */}
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSelected3DProject(project);
                    }}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-cyan-500/90 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-md hover:scale-105 transition-all cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Ver 3D</span>
                  </button>
                </div>

                {/* Project Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    {project.completionDate && (
                      <span className="text-[11px] font-mono text-slate-400">
                        {project.completionDate}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/80 text-[11px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="px-6 py-4 border-t border-slate-800/80 bg-slate-950/50 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelected3DProject(project);
                  }}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Explorar Modelo</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="Repositório GitHub"
                    >
                      <i className="fab fa-github" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors"
                      title="Demo Online"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3D Project Modal Viewer */}
        <Project3DModal
          project={selected3DProject}
          onClose={() => setSelected3DProject(null)}
        />

      </div>
    </section>
  );
};
