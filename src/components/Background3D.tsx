import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Background3DProps {
  theme: 'dark' | 'light';
}

export const Background3D: React.FC<Background3DProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    const handleResize = () => {
      if (!canvas) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Particle System
    const particleCount = Math.min(window.innerWidth > 768 ? 1400 : 700, 2000);
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const primaryColor = theme === 'dark' ? new THREE.Color(0x00d4ff) : new THREE.Color(0x0284c7);
    const accentColor = theme === 'dark' ? new THREE.Color(0x8b5cf6) : new THREE.Color(0x6366f1);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 180;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 120;

      const mixed = primaryColor.clone().lerp(accentColor, Math.random());
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: theme === 'dark' ? 0.35 : 0.45,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.6 : 0.4,
      blending: theme === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlesMesh);

    // Floating Geometrical Wireframe Shapes
    const icosaGeometry = new THREE.IcosahedronGeometry(8, 1);
    const icosaMaterial = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x00d4ff : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.15 : 0.1,
    });
    const icosaMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
    icosaMesh.position.set(30, -10, -20);
    scene.add(icosaMesh);

    const torusGeometry = new THREE.TorusGeometry(6, 1.5, 8, 24);
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x8b5cf6 : 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.12 : 0.08,
    });
    const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    torusMesh.position.set(-35, 15, -30);
    scene.add(torusMesh);

    camera.position.z = 45;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;
    let clock = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      clock += 0.003;

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      particlesMesh.rotation.y = clock * 0.15 + currentMouseX * 0.3;
      particlesMesh.rotation.x = clock * 0.08 + currentMouseY * 0.2;

      icosaMesh.rotation.x = clock * 0.4;
      icosaMesh.rotation.y = clock * 0.6;
      icosaMesh.position.y = -10 + Math.sin(clock * 2) * 3;

      torusMesh.rotation.x = clock * 0.5;
      torusMesh.rotation.z = clock * 0.3;
      torusMesh.position.y = 15 + Math.cos(clock * 1.8) * 3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      particleGeometry.dispose();
      particleMaterial.dispose();
      icosaGeometry.dispose();
      icosaMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      id="canvas-bg-react"
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
      style={{ opacity: 0.85 }}
    />
  );
};
