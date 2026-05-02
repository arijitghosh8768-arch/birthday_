'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicTextProps {
  text: string;
  delay?: number;
  className?: string;
  onComplete?: () => void;
}

export const CinematicText: React.FC<CinematicTextProps> = ({
  text,
  delay = 0,
  className = '',
  onComplete
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setIsTyping(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (isTyping && text) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
          setTimeout(() => onComplete?.(), 1500);
        }
      }, 50);

      return () => clearInterval(typingInterval);
    }
  }, [isTyping, text, onComplete]);

  const lines = displayText.split('\n');

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className={`cinematic-text-container ${className}`}
        >
          <div className="relative">
            {/* Decorative line */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            
            {/* Main text */}
            <div className="text-center space-y-3">
              {lines.map((line, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="cinematic-line"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Cursor */}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-6 bg-white/50 ml-1"
              />
            )}

            {/* Decorative line bottom */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
