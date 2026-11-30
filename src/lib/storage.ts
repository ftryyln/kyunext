export interface UserProgress {
  xp: number;
  completedQuestions: Record<string, boolean>; // questionId -> isCorrect
  bookmarks: string[]; // questionIds
  streakDays: number;
  lastActiveDate: string;
}

const STORAGE_KEY = 'mastery_hub_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  completedQuestions: {},
  bookmarks: [],
  streakDays: 1,
  lastActiveDate: '2026-01-01'
};

export function loadUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_PROGRESS };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PROGRESS };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_PROGRESS };
    }

    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedQuestions: (parsed.completedQuestions && typeof parsed.completedQuestions === 'object') ? parsed.completedQuestions : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 1,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '2026-01-01'
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress to localStorage', err);
  }
}

export function addXP(amount: number): number {
  try {
    const current = loadUserProgress();
    current.xp = (current.xp || 0) + amount;
    saveUserProgress(current);
    return current.xp;
  } catch {
    return 0;
  }
}

export function toggleBookmark(questionId: string): boolean {
  try {
    const current = loadUserProgress();
    if (!Array.isArray(current.bookmarks)) {
      current.bookmarks = [];
    }
    const index = current.bookmarks.indexOf(questionId);
    let isBookmarked = false;
    if (index >= 0) {
      current.bookmarks.splice(index, 1);
      isBookmarked = false;
    } else {
      current.bookmarks.push(questionId);
      isBookmarked = true;
    }
    saveUserProgress(current);
    return isBookmarked;
  } catch {
    return false;
  }
}
