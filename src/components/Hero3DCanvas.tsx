import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RefreshCw, Eye, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

export const Hero3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [meshMode, setMeshMode] = useState<'cube' | 'torus' | 'octa' | 'knot'>('octa');
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const currentMeshRef = useRef<THREE.Mesh | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00d4ff, 3, 20);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xec4899, 2.5, 20);
    pointLight2.position.set(-5, -5, 3);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x8b5cf6, 2, 20);
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // Mesh builder helper
    const createActiveMesh = (type: string, wire: boolean) => {
      if (currentMeshRef.current) {
        scene.remove(currentMeshRef.current);
        currentMeshRef.current.geometry.dispose();
      }

      let geo: THREE.BufferGeometry;
      switch (type) {
        case 'cube':
          geo = new THREE.BoxGeometry(2.4, 2.4, 2.4, 4, 4, 4);
          break;
        case 'torus':
          geo = new THREE.TorusGeometry(1.6, 0.6, 24, 48);
          break;
        case 'knot':
          geo = new THREE.TorusKnotGeometry(1.3, 0.45, 96, 20);
          break;
        case 'octa':
        default:
          geo = new THREE.OctahedronGeometry(2.1, 2);
          break;
      }

      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x00d4ff,
        emissive: 0x0a192f,
        roughness: 0.15,
        metalness: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        wireframe: wire,
        transparent: true,
        opacity: wire ? 0.85 : 0.95,
      });

      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      currentMeshRef.current = mesh;
    };

    createActiveMesh(meshMode, isWireframe);

    // Inner orbital rings
    const ringGeo = new THREE.RingGeometry(2.8, 2.85, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo, ringMat);
    const ringMesh2 = new THREE.Mesh(ringGeo, ringMat.clone());
    ringMesh2.rotation.x = Math.PI / 3;
    scene.add(ringMesh1);
    scene.add(ringMesh2);

    // Interaction controls
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    let rotSpeedX = 0.006;
    let rotSpeedY = 0.009;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !currentMeshRef.current) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;

      currentMeshRef.current.rotation.y += deltaX * 0.01;
      currentMeshRef.current.rotation.x += deltaY * 0.01;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Touch controls for mobile PWA
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || !currentMeshRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMousePos.x;
      const deltaY = e.touches[0].clientY - prevMousePos.y;

      currentMeshRef.current.rotation.y += deltaX * 0.015;
      currentMeshRef.current.rotation.x += deltaY * 0.015;

      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0) {
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      }
    });
    resizeObserver.observe(container);

    let animationFrame: number;
    let clock = 0;

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      clock += 0.015;

      if (currentMeshRef.current && !isDragging) {
        currentMeshRef.current.rotation.y += rotSpeedY;
        currentMeshRef.current.rotation.x += rotSpeedX;
        currentMeshRef.current.position.y = Math.sin(clock) * 0.15;
      }

      ringMesh1.rotation.z += 0.008;
      ringMesh2.rotation.y += 0.012;
      ringMesh2.rotation.z += 0.005;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(animationFrame);
      renderer.dispose();
    };
  }, [meshMode, isWireframe]);

  const cycleMesh = () => {
    sound.playClick();
    const modes: Array<'cube' | 'torus' | 'octa' | 'knot'> = ['octa', 'knot', 'torus', 'cube'];
    const next = modes[(modes.indexOf(meshMode) + 1) % modes.length];
    setMeshMode(next);
  };

  const toggleWireframe = () => {
    sound.playClick();
    setIsWireframe((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-72 sm:h-80 md:h-96 rounded-2xl bg-gradient-to-b from-cyan-950/20 via-slate-900/40 to-slate-950/60 border border-cyan-500/20 backdrop-blur-md overflow-hidden flex flex-col items-center justify-center group shadow-[0_0_40px_rgba(0,212,255,0.08)]"
    >
      {/* 3D Hologram Badge */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>THREE.JS WEBGL 3D CORE</span>
      </div>

      {/* Interactive Controls Overlay */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={cycleMesh}
          title="Trocar Objeto 3D"
          className="p-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all text-xs flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline capitalize">{meshMode}</span>
        </button>
        <button
          type="button"
          onClick={toggleWireframe}
          title="Alternar Wireframe"
          className={`p-1.5 rounded-lg border transition-all text-xs flex items-center gap-1 cursor-pointer ${
            isWireframe
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-cyan-400'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Wire</span>
        </button>
      </div>

      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Interactive Instruction Footnote */}
      <div className="absolute bottom-2.5 inset-x-0 flex justify-center pointer-events-none">
        <span className="px-3 py-0.5 rounded-full bg-slate-900/70 text-[11px] font-mono text-cyan-300/80 border border-cyan-500/20 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
          Arraste para girar em 3D • Interativo
        </span>
      </div>
    </div>
  );
};
