import { QuizCategory } from './quiz';

export type ExamCategoryGroup = 'career' | 'academic' | 'grammar_core';

export interface ExamTrack {
  id: QuizCategory | string;
  name: string;
  code: string;
  targetExam: string; // e.g. "Rekrutmen Bersama BUMN", "CPNS SKD/SKB", "TOEFL ITP", "IELTS Academic"
  group: ExamCategoryGroup;
  languageId: string;
  totalQuests: number;
  status: 'active' | 'coming_soon';
  tierBadge: string; // e.g. "[TIER-S RAID]", "[IMPERIAL TRIAL]", "[STATE SELECTION]"
  accentColor: {
    bg: string;
    border: string;
    text: string;
    hoverBg: string;
  };
  description: string;
  keySkills: string[];
}
