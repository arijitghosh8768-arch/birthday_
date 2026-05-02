export interface Shayari {
  id: string;
  text: string;
  author?: string;
  mood: 'nostalgic' | 'reflective' | 'hopeful' | 'celebratory';
  delay?: number;
}

export const SHAYARI_COLLECTION: Record<string, Shayari> = {
  tunnel: {
    id: 'tunnel',
    text: 'Waqt ke is safar mein,\nhum khud se hi milte rahe...\nhar saal ek naya chehra,\npar andar wahi silsila rahe...',
    mood: 'reflective',
    delay: 1000
  },
  childhood: {
    id: 'childhood',
    text: 'Bachpan ka wo halka sa bojh,\nzimmedariyon se be-khabar tha…\naaj muskuraate hain yaad karke,\ntab jeena kitna asaan tha…',
    mood: 'nostalgic',
    delay: 1500
  },
  teenage: {
    id: 'teenage',
    text: 'Khwabon ki duniya thi,\nhar subah nayi thi…\njaane kyun wo din,\nitne khaas they…',
    mood: 'nostalgic',
    delay: 1200
  },
  present: {
    id: 'present',
    text: 'Ab har khushi ka hisaab rakhte hain,\ngham bhi chupana seekh liya…\nzindagi ne sikha diya dheere dheere,\nkhud ko samajhna bhi zaroori hai…',
    mood: 'reflective',
    delay: 1300
  },
  future: {
    id: 'future',
    text: 'Kal ka pata nahi, par sapne zinda hain,\nraaste mushkil hain, par hausle buland hain…\ngir kar uthna hi zindagi ka dastoor hai,\nhum abhi tak us safar mein khade hain…',
    mood: 'hopeful',
    delay: 1400
  },
  ending: {
    id: 'ending',
    text: 'Ek aur saal beet gaya…\npar kahani abhi baaki hai.\nHappy Birthday, traveller.',
    mood: 'celebratory',
    delay: 2000
  }
};
