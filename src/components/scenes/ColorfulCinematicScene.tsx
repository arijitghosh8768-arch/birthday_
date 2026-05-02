'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CinematicText } from '@/components/ui/CinematicText';

interface ColorfulCinematicSceneProps {
  sceneId: string;
  title: string;
  shayari: string;
  gradient: string;
  icon: string;
  onNext?: () => void;
}

export const ColorfulCinematicScene: React.FC<ColorfulCinematicSceneProps> = ({
  sceneId,
  title,
  shayari,
  gradient,
  icon,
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

  const handleTextComplete = () => {
    setTimeout(() => {
      setShowText(false);
      setTimeout(() => {
        onNext?.();
      }, 500);
    }, 2000);
  };

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen w-full overflow-hidden`}
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-90`} />
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 bg-pattern-white opacity-20" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6"
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-7xl md:text-8xl mb-8"
        >
          {icon}
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-white mb-8 text-center"
        >
          {title}
        </motion.h2>

        {/* Shayari */}
        {showText && (
          <CinematicText
            text={shayari}
            delay={500}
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
        <span className="text-white/40 text-xs tracking-wider uppercase">Scroll to continue</span>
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
