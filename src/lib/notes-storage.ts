export interface UserNote {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'grammar' | 'vocab' | 'toefl' | 'cpns';
  color: 'yellow' | 'pink' | 'sky' | 'emerald' | 'purple';
  createdAt: string;
  updatedAt: string;
  isPinned?: boolean;
}

const STORAGE_KEY = 'kyunext_user_notes_v1';

export const NOTE_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'grammar', label: 'Tata Bahasa' },
  { id: 'vocab', label: 'Kosakata' },
  { id: 'toefl', label: 'TOEFL / Ujian' },
  { id: 'cpns', label: 'SKD CPNS' },
  { id: 'general', label: 'Umum' },
] as const;

export const NOTE_COLORS = [
  { id: 'yellow', bg: 'bg-yellow-200', border: 'border-slate-900', label: 'Kuning' },
  { id: 'sky', bg: 'bg-sky-200', border: 'border-slate-900', label: 'Biru' },
  { id: 'pink', bg: 'bg-pink-200', border: 'border-slate-900', label: 'Pink' },
  { id: 'emerald', bg: 'bg-emerald-200', border: 'border-slate-900', label: 'Hijau' },
  { id: 'purple', bg: 'bg-purple-200', border: 'border-slate-900', label: 'Ungu' },
] as const;

const INITIAL_DEFAULT_NOTES: UserNote[] = [
  {
    id: 'note-welcome-1',
    title: 'Catatan Belajar Pribadiku',
    content: 'Selamat datang di lembar catatan belajarmu! Tulis rumus yang sering lupa, hafalan irregular verbs, tips soal CPNS, atau catatan materi di sini.\n\nCatatan ini otomatis disimpan di browser (localStorage) dan akan tetap ada selama kamu tidak menghapus cache/cookies browser.',
    category: 'grammar',
    color: 'yellow',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: true
  },
  {
    id: 'note-sample-2',
    title: 'Jebakan Soal CPNS & TOEFL',
    content: '1. Intransitive verbs (happen, occur, arrive, exist) TIDAK BISA dipasifkan!\n2. Despite / In spite of + Noun Phrase (bukan kalimat lengkap S+V).\n3. Ambang batas SKD CPNS 2026: TWK >= 65, TIU >= 80, TKP >= 166.',
    category: 'toefl',
    color: 'sky',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: false
  }
];

export function loadUserNotes(): UserNote[] {
  if (typeof window === 'undefined') {
    return INITIAL_DEFAULT_NOTES;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First time initialization
      saveUserNotes(INITIAL_DEFAULT_NOTES);
      return INITIAL_DEFAULT_NOTES;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_DEFAULT_NOTES;
    }

    return parsed;
  } catch (err) {
    console.error('Gagal membaca catatan dari localStorage', err);
    return INITIAL_DEFAULT_NOTES;
  }
}

export function saveUserNotes(notes: UserNote[]): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error('Gagal menyimpan catatan ke localStorage', err);
  }
}

export function createNewNote(partial?: Partial<UserNote>): UserNote {
  const newNote: UserNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: partial?.title || 'Catatan Baru',
    content: partial?.content || '',
    category: partial?.category || 'general',
    color: partial?.color || 'yellow',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPinned: partial?.isPinned || false
  };

  const existing = loadUserNotes();
  const updated = [newNote, ...existing];
  saveUserNotes(updated);
  return newNote;
}

export function updateUserNote(id: string, updates: Partial<UserNote>): UserNote[] {
  const existing = loadUserNotes();
  const updated = existing.map(note => {
    if (note.id === id) {
      return {
        ...note,
        ...updates,
        updatedAt: new Date().toISOString()
      };
    }
    return note;
  });
  saveUserNotes(updated);
  return updated;
}

export function deleteUserNote(id: string): UserNote[] {
  const existing = loadUserNotes();
  const updated = existing.filter(note => note.id !== id);
  saveUserNotes(updated);
  return updated;
}

export function togglePinNote(id: string): UserNote[] {
  const existing = loadUserNotes();
  const updated = existing.map(note => {
    if (note.id === id) {
      return {
        ...note,
        isPinned: !note.isPinned,
        updatedAt: new Date().toISOString()
      };
    }
    return note;
  });
  saveUserNotes(updated);
  return updated;
}
