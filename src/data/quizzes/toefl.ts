import { QuizQuestion } from '@/types/quiz';
import { toeflStructureQuestions } from './toefl-structure';
import { toeflListeningQuestions } from './toefl-listening';
import { toeflReadingQuestions } from './toefl-reading';

export const toeflQuizQuestions: QuizQuestion[] = toeflStructureQuestions;
export { toeflListeningQuestions, toeflStructureQuestions, toeflReadingQuestions };
