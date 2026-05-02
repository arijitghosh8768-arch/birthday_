import React from 'react';
import { motion } from 'framer-motion';

interface ShayariTextProps {
  text: string;
}

export const ShayariText: React.FC<ShayariTextProps> = ({ text }) => {
  const lines = text.split('\n');

  return (
    <div className="flex flex-col items-center justify-center space-y-4 max-w-2xl px-6">
      {lines.map((line, lineIndex) => (
        <motion.p
          key={lineIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.5,
            delay: lineIndex * 2,
            ease: "easeOut"
          }}
          className="text-xl md:text-2xl lg:text-3xl font-light italic text-gray-300 leading-relaxed text-center font-serif"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {line.split('').map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.1,
                delay: (lineIndex * 2) + (charIndex * 0.05)
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>
      ))}
    </div>
  );
};
