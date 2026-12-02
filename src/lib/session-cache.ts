// Resilient Local Session Cache for KyuNext
// Menyimpan jawaban terakhir, posisi nomor soal, dan sisa timer secara otomatis
// di localStorage agar tidak hilang saat internet terputus, tab tertutup, atau reload.

const CACHE_PREFIX = 'kyunext_draft_v1_';

export interface PracticeDraft {
  currentIdx: number;
  selectedAnswers: Record<number, number>;
  mode: 'study' | 'exam';
  timerSeconds: number;
  selectedTopic: string;
  isSubmitted: boolean;
  savedAt: string;
}

export interface ToeflFullTestDraft {
  stage: 0 | 1 | 2 | 'done';
  currentIdx: number;
  answersBySection: [Record<number, number>, Record<number, number>, Record<number, number>];
  timerSeconds: number;
  structureQuestionIds: string[];
  savedAt: string;
}

export interface CpnsSkdDraft {
  activePackage: 'A' | 'B' | 'C';
  questionIds: number[];
  filterSubtest: 'TWK' | 'TIU' | 'TKP' | 'ALL';
  currentQuizIndex: number;
  userAnswers: Record<number, string>;
  isPracticeMode: boolean;
  timerSeconds: number;
  isTimeUp: boolean;
  savedAt: string;
}

export interface IeltsHubDraft {
  tfngAnswers: Record<string, 'TRUE' | 'FALSE' | 'NOT GIVEN'>;
  headingAnswers: Record<string, string>;
  listeningInputs: Record<string, string>;
  listeningChecked: boolean;
  savedAt: string;
}

export interface FiguralDraft {
  currentIdx: number;
  answers: Record<string, number>;
  savedAt: string;
}

export function saveDraft<T>(key: string, data: T): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function loadDraft<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function clearDraft(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${CACHE_PREFIX}${key}`);
  } catch {
    // ignore storage errors
  }
}

export function formatSavedTime(iso?: string | null): string {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}
