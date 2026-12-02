import { QuizCategory } from '@/types/quiz';

export interface TopicAccuracy {
  topic: string;
  correct: number;
  total: number;
  accuracyPercent: number;
}

export interface ExamAttemptRecord {
  id: string;
  category: string;
  label: string;
  score: number;
  total: number;
  percent: number;
  toeflScaledScore?: number;
  timestamp: string;
}

export interface ExamAnalyticsStore {
  wrongByCategory: Record<string, string[]>;
  topicStats: Record<string, { correct: number; total: number }>;
  latestToeflSections: {
    listening?: number; // 31 - 68
    structure?: number; // 31 - 68
    reading?: number;   // 31 - 67
  };
  recentAttempts: ExamAttemptRecord[];
}

const ANALYTICS_KEY = 'kyunext_exam_analytics_v1';

const DEFAULT_STORE: ExamAnalyticsStore = {
  wrongByCategory: {},
  topicStats: {},
  latestToeflSections: {},
  recentAttempts: []
};

// Tabel konversi estimasi skala ETS TOEFL ITP Level 1
// Listening (0..50 -> 31..68), Structure (0..40 -> 31..68), Reading (0..50 -> 31..67)
const LISTENING_SCALE: [number, number][] = [
  [0, 31], [5, 32], [10, 35], [15, 39], [20, 43], [25, 47],
  [30, 50], [35, 54], [40, 58], [44, 61], [47, 65], [50, 68]
];

const STRUCTURE_SCALE: [number, number][] = [
  [0, 31], [4, 33], [8, 36], [12, 40], [16, 44], [20, 47],
  [24, 51], [28, 55], [32, 58], [35, 61], [38, 65], [40, 68]
];

const READING_SCALE: [number, number][] = [
  [0, 31], [5, 32], [10, 35], [15, 39], [20, 43], [25, 47],
  [30, 50], [35, 54], [40, 57], [44, 61], [47, 64], [50, 67]
];

function interpolateScale(raw: number, table: [number, number][]): number {
  if (raw <= table[0][0]) return table[0][1];
  const last = table[table.length - 1];
  if (raw >= last[0]) return last[1];
  for (let i = 0; i < table.length - 1; i++) {
    const [x0, y0] = table[i];
    const [x1, y1] = table[i + 1];
    if (raw >= x0 && raw <= x1) {
      const ratio = (raw - x0) / (x1 - x0);
      return Math.round(y0 + ratio * (y1 - y0));
    }
  }
  return 31;
}

export function estimateToeflSectionScore(
  section: 'listening' | 'structure' | 'reading',
  correct: number,
  total: number
): number {
  if (total <= 0) return 31;
  const maxRaw = section === 'structure' ? 40 : 50;
  const normalizedRaw = (correct / total) * maxRaw;
  if (section === 'listening') return interpolateScale(normalizedRaw, LISTENING_SCALE);
  if (section === 'structure') return interpolateScale(normalizedRaw, STRUCTURE_SCALE);
  return interpolateScale(normalizedRaw, READING_SCALE);
}

export function calculateToeflComposite(
  listening?: number,
  structure?: number,
  reading?: number
): { score: number; cefr: string; complete: boolean } | null {
  const vals = [listening, structure, reading].filter((v): v is number => typeof v === 'number');
  if (vals.length === 0) return null;

  const avgSection = vals.reduce((a, b) => a + b, 0) / vals.length;
  const l = listening ?? avgSection;
  const s = structure ?? avgSection;
  const r = reading ?? avgSection;
  const composite = Math.min(677, Math.max(310, Math.round(((l + s + r) * 10) / 3)));

  let cefr = 'A2 (Dasar)';
  if (composite >= 627) cefr = 'C1 (Mahir)';
  else if (composite >= 543) cefr = 'B2 (Menengah Atas)';
  else if (composite >= 460) cefr = 'B1 (Menengah)';

  return {
    score: composite,
    cefr,
    complete: vals.length === 3
  };
}

export function loadExamAnalytics(): ExamAnalyticsStore {
  if (typeof window === 'undefined') return { ...DEFAULT_STORE };
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return { ...DEFAULT_STORE };
    const parsed = JSON.parse(raw);
    return {
      wrongByCategory: parsed?.wrongByCategory && typeof parsed.wrongByCategory === 'object' ? parsed.wrongByCategory : {},
      topicStats: parsed?.topicStats && typeof parsed.topicStats === 'object' ? parsed.topicStats : {},
      latestToeflSections: parsed?.latestToeflSections && typeof parsed.latestToeflSections === 'object' ? parsed.latestToeflSections : {},
      recentAttempts: Array.isArray(parsed?.recentAttempts) ? parsed.recentAttempts : []
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

function saveExamAnalytics(store: ExamAnalyticsStore): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function recordSingleAnswer(
  categoryKey: string,
  questionId: string,
  topic: string,
  isCorrect: boolean
): ExamAnalyticsStore {
  const store = loadExamAnalytics();
  const wrongList = new Set(store.wrongByCategory[categoryKey] || []);
  if (isCorrect) {
    wrongList.delete(questionId);
  } else {
    wrongList.add(questionId);
  }
  store.wrongByCategory[categoryKey] = Array.from(wrongList);

  const prevTopic = store.topicStats[topic] || { correct: 0, total: 0 };
  store.topicStats[topic] = {
    correct: prevTopic.correct + (isCorrect ? 1 : 0),
    total: prevTopic.total + 1
  };

  saveExamAnalytics(store);
  return store;
}

export function recordExamSubmission(params: {
  categoryKey: string;
  label: string;
  score: number;
  total: number;
  results: { id: string; topic: string; isCorrect: boolean }[];
}): ExamAnalyticsStore {
  const store = loadExamAnalytics();
  const wrongSet = new Set(store.wrongByCategory[params.categoryKey] || []);

  params.results.forEach((r) => {
    if (r.isCorrect) wrongSet.delete(r.id);
    else wrongSet.add(r.id);

    const prev = store.topicStats[r.topic] || { correct: 0, total: 0 };
    store.topicStats[r.topic] = {
      correct: prev.correct + (r.isCorrect ? 1 : 0),
      total: prev.total + 1
    };
  });
  store.wrongByCategory[params.categoryKey] = Array.from(wrongSet);

  let toeflScaledScore: number | undefined;
  if (params.categoryKey === 'toefl_listening') {
    toeflScaledScore = estimateToeflSectionScore('listening', params.score, params.total);
    store.latestToeflSections.listening = toeflScaledScore;
  } else if (params.categoryKey === 'toefl_structure') {
    toeflScaledScore = estimateToeflSectionScore('structure', params.score, params.total);
    store.latestToeflSections.structure = toeflScaledScore;
  } else if (params.categoryKey === 'toefl_reading') {
    toeflScaledScore = estimateToeflSectionScore('reading', params.score, params.total);
    store.latestToeflSections.reading = toeflScaledScore;
  }

  const attempt: ExamAttemptRecord = {
    id: `att-${Date.now()}`,
    category: params.categoryKey,
    label: params.label,
    score: params.score,
    total: params.total,
    percent: params.total > 0 ? Math.round((params.score / params.total) * 100) : 0,
    toeflScaledScore,
    timestamp: new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  };

  store.recentAttempts = [attempt, ...store.recentAttempts].slice(0, 15);
  saveExamAnalytics(store);
  return store;
}

export function getWeakestTopics(store: ExamAnalyticsStore, limit = 3): TopicAccuracy[] {
  return Object.entries(store.topicStats)
    .filter(([, stat]) => stat.total >= 1 && stat.correct < stat.total)
    .map(([topic, stat]) => ({
      topic,
      correct: stat.correct,
      total: stat.total,
      accuracyPercent: Math.round((stat.correct / stat.total) * 100)
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent || b.total - a.total)
    .slice(0, limit);
}

export function clearAnalyticsStore(): ExamAnalyticsStore {
  const empty: ExamAnalyticsStore = {
    wrongByCategory: {},
    topicStats: {},
    latestToeflSections: {},
    recentAttempts: []
  };
  saveExamAnalytics(empty);
  return empty;
}

export function getCategoryAnalyticsKey(category: QuizCategory, subMode?: string): string {
  return subMode ? `${category}_${subMode}` : category;
}
