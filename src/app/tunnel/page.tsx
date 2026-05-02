'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import { CinematicText } from '@/components/ui/CinematicText';
import { SHAYARI_COLLECTION } from '@/types/shayari';

export default function TunnelPage() {
  const router = useRouter();
  const mountRef = useRef<HTMLDivElement>(null);
  const [showText, setShowText] = useState(true);

  useEffect(() => {
    if (!mountRef.current) return;

    // Cinematic 3D tunnel setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.03);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ alpha: false, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Create atmospheric tunnel
    const particles: THREE.Points[] = [];
    const colors = [0x4a4a4a, 0x2a2a2a, 0x6a6a6a];

    for (let i = 0; i < 3; i++) {
      const geometry = new THREE.BufferGeometry();
      const count = 2000;
      const positions = new Float32Array(count * 3);
      
      for (let j = 0; j < count; j++) {
        const radius = 2 + i * 0.5;
        const angle = (j / count) * Math.PI * 2;
        positions[j * 3] = Math.cos(angle) * radius;
        positions[j * 3 + 1] = Math.sin(angle) * radius;
        positions[j * 3 + 2] = -j * 0.02;
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ color: colors[i % colors.length], size: 0.05 });
      const particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);
      particles.push(particleSystem);
    }

    // Add central light
    const ambientLight = new THREE.AmbientLight(0x111111);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    let time = 0;
    let animationFrame: number;

    const animate = () => {
      time += 0.01;
      
      particles.forEach((particle, index) => {
        particle.rotation.z += 0.005;
        particle.rotation.x = Math.sin(time) * 0.1;
        particle.position.z = (time * 2) % 5;
      });
      
      camera.position.x = Math.sin(time) * 0.1;
      camera.position.y = Math.cos(time * 0.7) * 0.1;
      camera.lookAt(0, 0, 0);
      
      pointLight.intensity = 0.5 + Math.sin(time * 2) * 0.2;
      
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const handleTextComplete = () => {
    setTimeout(() => {
      router.push('/timeline');
    }, 1000);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <div ref={mountRef} className="absolute inset-0" />
      
      {showText && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/70">
          <div className="max-w-2xl mx-auto px-6">
            <CinematicText
              text={SHAYARI_COLLECTION.tunnel.text}
              delay={500}
              onComplete={handleTextComplete}
            />
          </div>
        </div>
      )}
    </div>
  );
}
