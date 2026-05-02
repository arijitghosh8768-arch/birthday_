import { create } from 'zustand';
import { UserData } from '@/types/user';

interface UserStore {
  user: UserData | null;
  currentStage: string;
  isAnimating: boolean;
  setUser: (user: UserData) => void;
  setCurrentStage: (stage: string) => void;
  setIsAnimating: (isAnimating: boolean) => void;
  calculateAge: (dob: Date) => number;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  currentStage: 'landing',
  isAnimating: false,
  
  setUser: (user) => set({ user }),
  setCurrentStage: (stage) => set({ currentStage: stage }),
  setIsAnimating: (isAnimating) => set({ isAnimating }),
  
  calculateAge: (dob: Date) => {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  },
}));
