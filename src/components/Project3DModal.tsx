import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, RotateCw, Eye, Sun, Box, Sparkles, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import { sound } from '../utils/sound';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface Project3DModalProps {
  project: Project | null;
  onClose: () => void;
}

export const Project3DModal: React.FC<Project3DModalProps> = ({ project, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [lightColor, setLightColor] = useState<string>('#00d4ff');
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.01);
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!project || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 350;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const point1 = new THREE.PointLight(new THREE.Color(lightColor), 3, 30);
    point1.position.set(4, 4, 4);
    scene.add(point1);

    const point2 = new THREE.PointLight(0xec4899, 2, 20);
    point2.position.set(-4, -4, 2);
    scene.add(point2);

    // Dynamic Geometry based on project
    let geo: THREE.BufferGeometry;
    const type = project.model3DType || 'cube';

    if (type === 'torus') {
      geo = new THREE.TorusKnotGeometry(1.4, 0.45, 120, 24);
    } else if (type === 'sphere') {
      geo = new THREE.IcosahedronGeometry(1.8, 4);
    } else if (type === 'pyramid') {
      geo = new THREE.ConeGeometry(1.6, 2.5, 4);
    } else if (type === 'cyberpunk-mesh') {
      geo = new THREE.DodecahedronGeometry(1.7, 1);
    } else {
      geo = new THREE.BoxGeometry(2, 2, 2, 8, 8, 8);
    }

    const mat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: wireframe,
      emissive: 0x051329,
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    meshRef.current = mesh;

    // Outer cyber ring
    const ringGeo = new THREE.TorusGeometry(2.5, 0.03, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.4 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    scene.add(ringMesh);

    // Mouse drag interaction
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const onDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevMouse = { x: clientX, y: clientY };
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !meshRef.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - prevMouse.x;
      const deltaY = clientY - prevMouse.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;
      ringMesh.rotation.y += deltaX * 0.005;

      prevMouse = { x: clientX, y: clientY };
    };

    const onUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (meshRef.current && !isDragging) {
        meshRef.current.rotation.y += rotationSpeed;
        meshRef.current.rotation.x += rotationSpeed * 0.5;
      }
      ringMesh.rotation.z += 0.005;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      canvas.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      canvas.removeEventListener('touchstart', onDown);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      cancelAnimationFrame(frameId);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [project, wireframe, lightColor, rotationSpeed]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-slate-900 to-[#0a0f1d] border border-cyan-500/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,212,255,0.25)] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
              <Box className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base sm:text-lg flex items-center gap-2">
                {project.title}
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                  3D View
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">Renderizador Three.js WebGL</p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Canvas Stage */}
        <div
          ref={containerRef}
          className="relative w-full h-72 sm:h-80 bg-radial from-cyan-950/30 via-slate-950 to-slate-950 flex items-center justify-center overflow-hidden"
        >
          <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Floating Controls Bar */}
          <div className="absolute top-3 right-3 flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 backdrop-blur-md">
            <button
              onClick={() => {
                sound.playClick();
                setWireframe(!wireframe);
              }}
              title="Wireframe"
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-colors ${
                wireframe ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-cyan-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Wire</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setRotationSpeed(rotationSpeed === 0 ? 0.015 : 0);
              }}
              title="Pausar / Rodar"
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-colors ${
                rotationSpeed > 0 ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-400'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${rotationSpeed > 0 ? 'animate-spin' : ''}`} />
              <span>Giro</span>
            </button>
          </div>

          <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
            <span className="text-[11px] font-mono text-cyan-300/80 bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Clique e arraste para rotacionar em 360°
            </span>
          </div>
        </div>

        {/* Project Details Footer */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-cyan-300 text-xs font-mono">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <a
              href={buildWhatsAppUrl(`Olá Silvério! Vi o projeto 3D "${project.title}" e gostaria de algo semelhante para a minha empresa.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:brightness-110 cursor-pointer"
            >
              <i className="fab fa-whatsapp" />
              <span>Solicitar Projeto Similar</span>
            </a>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5"
                >
                  <i className="fab fa-github" />
                  <span>Código</span>
                </a>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
