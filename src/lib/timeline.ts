import { TimelineStage, TIMELINE_STAGES } from '@/types/timeline';

export function getStageForAge(age: number): TimelineStage {
  let currentStage = TIMELINE_STAGES[0];
  
  for (const stage of TIMELINE_STAGES) {
    if (age >= stage.age) {
      currentStage = stage;
    } else {
      break;
    }
  }
  
  return currentStage;
}

export function calculateBirthdayYear(dob: Date, age: number): number {
  return dob.getFullYear() + age;
}

export function getYearsBetween(startYear: number, endYear: number): number[] {
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push(year);
  }
  return years;
}
