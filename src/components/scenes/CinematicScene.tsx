'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CinematicText } from '@/components/ui/CinematicText';
import { SHAYARI_COLLECTION } from '@/types/shayari';

interface CinematicSceneProps {
  sceneId: string;
  backgroundImage?: string;
  className?: string;
  onNext?: () => void;
}

export const CinematicScene: React.FC<CinematicSceneProps> = ({
  sceneId,
  backgroundImage,
  className = '',
  onNext
}) => {
  const [showText, setShowText] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const shayari = SHAYARI_COLLECTION[sceneId];

  const handleTextComplete = () => {
    setTimeout(() => {
      setShowText(false);
      setTimeout(() => {
        onNext?.();
      }, 500);
    }, 2000);
  };

  if (!shayari) return null;

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen w-full overflow-hidden ${className}`}
    >
      {/* Background with parallex effect */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0"
      >
        {backgroundImage ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-950 to-black" />
        )}
        
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6"
      >
        {showText && (
          <CinematicText
            text={shayari.text}
            delay={shayari.delay || 500}
            onComplete={handleTextComplete}
            className="max-w-3xl mx-auto"
          />
        )}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-wider uppercase">Scroll</span>
        <div className="w-5 h-10 border border-white/20 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-white/40 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </div>
  );
};
