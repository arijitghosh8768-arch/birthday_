import { useEffect, useRef, useState } from 'react';
import { useUserStore } from '@/store/useUserStore';

export const useAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const animationRef = useRef<number>();
  const { setIsAnimating } = useUserStore();

  useEffect(() => {
    setIsVisible(true);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const startAnimation = (duration: number) => {
    setIsAnimating(true);
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const newProgress = Math.min(elapsed / duration, 1);
      setProgress(newProgress);
      
      if (newProgress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  return { isVisible, progress, startAnimation };
};
