import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface TunnelSceneProps {
  onComplete?: () => void;
}

export const TunnelScene: React.FC<TunnelSceneProps> = ({ onComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const tunnelRef = useRef<THREE.Mesh[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;

    // Setup scene
    sceneRef.current = new THREE.Scene();
    sceneRef.current.background = new THREE.Color(0x000000);
    sceneRef.current.fog = new THREE.FogExp2(0x000000, 0.05);

    // Setup camera
    cameraRef.current = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    cameraRef.current.position.z = 5;

    // Setup renderer
    rendererRef.current = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    rendererRef.current.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(rendererRef.current.domElement);

    // Create cinematic tunnel rings
    const colors = [0x1e1b4b, 0x312e81, 0x4338ca, 0x3730a3, 0x1e1b4b]; // Deep blues/purples
    
    for (let i = 0; i < 60; i++) {
      const geometry = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
      const material = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.3,
      });
      
      const ring = new THREE.Mesh(geometry, material);
      ring.position.z = -i * 0.8;
      sceneRef.current.add(ring);
      tunnelRef.current.push(ring);
    }

    // Minimal lights
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    sceneRef.current.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x4f46e5, 2, 20);
    pointLight.position.set(0, 0, 2);
    sceneRef.current.add(pointLight);

    // Subtle stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 100;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 100 - 50;
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.02, transparent: true, opacity: 0.5 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    sceneRef.current.add(stars);

    // Animation
    let startTime = performance.now();
    
    const animate = () => {
      const currentTime = performance.now();
      const elapsed = (currentTime - startTime) / 1000;
      
      timeRef.current += 0.015;
      
      tunnelRef.current.forEach((ring, index) => {
        ring.position.z += 0.08;
        ring.rotation.z += 0.005;
        
        if (ring.position.z > 5) {
          ring.position.z = -40;
        }
      });
      
      stars.rotation.y += 0.0005;
      
      if (cameraRef.current) {
        cameraRef.current.position.x = Math.sin(timeRef.current * 0.5) * 0.05;
        cameraRef.current.position.y = Math.cos(timeRef.current * 0.5) * 0.05;
      }
      
      rendererRef.current?.render(sceneRef.current!, cameraRef.current!);
      
      if (elapsed < 6) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      if (cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = window.innerWidth / window.innerHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && mountRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, [onComplete]);

  return <div ref={mountRef} className="fixed inset-0 bg-black" />;
};
