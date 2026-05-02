import React from 'react';
import { motion } from 'framer-motion';
import { ShayariText } from '../ui/ShayariText';
import { TIMELINE_STAGES } from '@/types/timeline';

export const Future: React.FC = () => {
  const stage = TIMELINE_STAGES[3]; // The Eternal Path / Future
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="relative z-10 w-full max-w-4xl flex flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 5 }}
          className="text-[20rem] absolute pointer-events-none select-none blur-lg text-indigo-900"
        >
          {stage.icon}
        </motion.div>

        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-serif mb-12 tracking-wider text-white/90"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          {stage.title}
        </motion.h2>

        <ShayariText text={stage.shayari} />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 2, delay: 4 }}
          className="mt-12 text-gray-400 font-light tracking-[0.3em] uppercase text-sm"
        >
          {stage.description}
        </motion.p>
      </motion.div>
    </div>
  );
};
