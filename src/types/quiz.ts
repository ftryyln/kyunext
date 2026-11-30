export type QuizCategory = 
  | 'foundation' 
  | 'toefl_listening' 
  | 'toefl_structure' 
  | 'toefl_reading' 
  | 'cpns' 
  | 'bumn' 
  | 'ielts' 
  | 'toefl'; // Fallback alias

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  number: number;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  grammarFocus: string; // e.g. "Inversion", "Subject-Verb Agreement", "Past Perfect vs Simple Past"
  difficulty?: 'Mudah' | 'Sedang' | 'Tinggi';
  mnemonicTip?: string; // Trik kilat menjawab soal ini
  audioScript?: string; // Transkrip suara untuk soal Listening TOEFL
  passageTitle?: string; // Judul teks bacaan untuk soal Reading TOEFL
  passageBody?: string; // Isi teks bacaan untuk soal Reading TOEFL
  referenceSource?: string; // Buku / Literatur rujukan soal
  referenceUrl?: string; // Tautan web rujukan
}

export interface QuizState {
  currentIndex: number;
  selectedAnswers: Record<number, number>; // index question -> selected option index
  bookmarkedIndices: number[];
  isSubmitted: boolean;
  score: number;
  mode: 'study' | 'exam'; // study: instant explanation, exam: full test with timer
  timeRemainingSeconds?: number;
}
