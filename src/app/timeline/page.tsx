'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { ColorfulCinematicScene } from '@/components/scenes/ColorfulCinematicScene';
import { useUserStore } from '@/store/useUserStore';

const scenes = [
  {
    id: 'childhood',
    title: 'Childhood Dreams',
    shayari: 'Bachpan ka wo halka sa bojh,\nzimmedariyon se be-khabar tha…\naaj muskuraate hain yaad karke,\ntab jeena kitna asaan tha…',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    icon: '🪁',
  },
  {
    id: 'teenage',
    title: 'Teenage Years',
    shayari: 'Khwabon ki duniya thi,\nhar subah nayi thi…\njaane kyun wo din,\nitne khaas they…',
    gradient: 'from-green-500 via-teal-500 to-blue-500',
    icon: '🎸',
  },
  {
    id: 'present',
    title: 'Present Day',
    shayari: 'Ab har khushi ka hisaab rakhte hain,\ngham bhi chupana seekh liya…\nzindagi ne sikha diya dheere dheere,\nkhud ko samajhna bhi zaroori hai…',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
    icon: '🌙',
  },
  {
    id: 'future',
    title: 'The Future Awaits',
    shayari: 'Kal ka pata nahi, par sapne zinda hain,\nraaste mushkil hain, par hausle buland hain…\ngir kar uthna hi zindagi ka dastoor hai,\nhum abhi tak us safar mein khade hain…',
    gradient: 'from-cyan-500 via-blue-500 to-violet-500',
    icon: '🌠',
  },
];

export default function TimelinePage() {
  const router = useRouter();
  const [currentScene, setCurrentScene] = useState(0);
  const { user } = useUserStore();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1);
    } else {
      router.push('/ending');
    }
  };

  const currentSceneData = scenes[currentScene];

  return (
    <div className="relative min-h-screen">
      <AnimatePresence mode="wait">
        <ColorfulCinematicScene
          key={currentScene}
          sceneId={currentSceneData.id}
          title={currentSceneData.title}
          shayari={currentSceneData.shayari}
          gradient={currentSceneData.gradient}
          icon={currentSceneData.icon}
          onNext={nextScene}
        />
      </AnimatePresence>

      {/* Progress indicator */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {scenes.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === currentScene
                ? 'w-8 bg-white'
                : 'w-4 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
