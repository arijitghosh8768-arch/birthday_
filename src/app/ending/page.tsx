'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useUserStore } from '@/store/useUserStore';

export default function EndingPage() {
  const router = useRouter();
  const { user } = useUserStore();
  const [showFireworks, setShowFireworks] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
    
    const timer = setTimeout(() => {
      setShowFireworks(false);
    }, 4000);
    
    return () => clearTimeout(timer);
  }, [user, router]);

  const handleRestart = () => {
    router.push('/');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-yellow-700 animate-gradient" />
      
      {/* Confetti particles */}
      {showFireworks && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: '50%',
                y: '50%',
                scale: 0,
              }}
              animate={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                scale: Math.random() * 2,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 2,
                delay: Math.random(),
                ease: "easeOut",
              }}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
              }}
            />
          ))}
        </div>
      )}
      
      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 text-center max-w-2xl mx-auto p-8"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="text-8xl mb-8"
        >
          🎂✨🎁
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
          Happy Birthday!
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-6 font-light">
          Dear {user?.name || 'Friend'},
        </p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-4 mb-8"
        >
          <p className="text-lg text-white/80 leading-relaxed">
            Ek aur saal beet gaya…<br />
            par kahani abhi baaki hai.
          </p>
          <p className="text-base text-white/60 leading-relaxed">
            May your journey ahead be filled with endless joy,<br />
            beautiful memories, and unforgettable adventures.
          </p>
        </motion.div>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Button onClick={handleRestart} variant="primary" size="lg">
            Begin New Journey 🌟
          </Button>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-white/40 text-sm"
        >
          <p>✨ This time capsule will always remember your special day ✨</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
