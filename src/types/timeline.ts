export { type TimelineStage } from './user';
import { TimelineStage } from './user';

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'birth',
    title: 'The Origin',
    age: 0,
    description: 'The moment a soul entered this journey.',
    shayari: 'Waqt ke is safar mein, hum khud se hi milte rahe...\nhar saal ek naya chehra, par andar wahi silsila rahe...',
    icon: '✨',
    color: '#8B5CF6'
  },
  {
    id: 'childhood',
    title: 'Nostalgic Echoes',
    age: 5,
    description: 'When the world was boundless and every shadow was a mystery.',
    shayari: 'Bachpan ka wo halka sa bojh, zimmedariyon se be-khabar tha...\naaj muskuraate hain yaad karke, tab jeena kitna asaan tha...',
    icon: '🎈',
    color: '#3B82F6'
  },
  {
    id: 'youth',
    title: 'Defining Reality',
    age: 18,
    description: 'Learning the silent language of growth and the weight of dreams.',
    shayari: 'Ab har khushi ka hisaab rakhte hain, aur gham bhi chupana seekh liya...\nzindagi ne sikha diya dheere dheere, khud ko samajhna bhi zaroori hai...',
    icon: '🌑',
    color: '#6366F1'
  },
  {
    id: 'future',
    title: 'The Eternal Path',
    age: 25,
    description: 'Chasing the light that lies beyond the horizon.',
    shayari: 'Kal ka pata nahi, par sapne abhi zinda hain,\nraaste mushkil hain, par hausle bhi zinda hain...',
    icon: '🌌',
    color: '#A78BFA'
  }
];
