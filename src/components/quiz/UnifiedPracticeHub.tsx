"use client";

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { QuizQuestion, QuizCategory } from '@/types/quiz';
import { foundationQuizQuestions } from '@/data/quizzes/foundation';
import { bumnQuizQuestions } from '@/data/quizzes/bumn';
import { bumnAkhlakQuestions, AKHLAK_PILLARS } from '@/data/quizzes/bumn-akhlak';
import { cpnsQuizQuestions } from '@/data/quizzes/cpns';
import { 
  toeflListeningQuestions, 
  toeflStructureQuestions, 
  toeflReadingQuestions 
} from '@/data/quizzes/toefl';
import { ieltsQuizQuestions } from '@/data/quizzes/ielts';
import { 
  RiBookmarkFill, 
  RiBookmarkLine, 
  RiTimeLine, 
  RiRestartLine, 
  RiArrowLeftLine,
  RiArrowRightLine,
  RiFileList3Line,
  RiLightbulbFlashLine,
  RiVolumeUpFill,
  RiStopCircleFill,
  RiLockLine,
  RiTrophyLine,
  RiArticleLine,
  RiExternalLinkLine,
  RiBarChart2Line,
  RiFlashlightLine,
  RiErrorWarningLine
} from 'react-icons/ri';
import { addXP, toggleBookmark, loadUserProgress } from '@/lib/storage';
import { playDialogueScript, stopDialogueAudio } from '@/lib/dialogue-tts';
import {
  PracticeDraft,
  ToeflFullTestDraft,
  saveDraft,
  loadDraft,
  clearDraft,
  formatSavedTime
} from '@/lib/session-cache';

const ToeflFullTestRunner = dynamic(
  () => import('@/components/quiz/ToeflFullTestRunner').then((m) => m.ToeflFullTestRunner),
  {
    loading: () => (
      <div className="card-pop p-8 bg-white text-center text-xs font-black text-slate-700 animate-pulse">
        Menyiapkan Simulasi TOEFL ITP 140 Soal...
      </div>
    )
  }
);
import {
  ExamAnalyticsStore,
  loadExamAnalytics,
  recordSingleAnswer,
  recordExamSubmission,
  estimateToeflSectionScore,
  calculateToeflComposite,
  getWeakestTopics,
  clearAnalyticsStore
} from '@/lib/exam-analytics';
import { playClickSound, playCorrectSound, playWrongSound } from '@/lib/sound';

interface CategoryTab {
  id: QuizCategory;
  name: string;
  badge: string;
  count: number;
  description: string;
  color: string;
}

const CATEGORY_TABS: CategoryTab[] = [
  {
    id: 'toefl_structure',
    name: 'TOEFL Structure',
    badge: 'BARU • 37 Topik',
    count: toeflStructureQuestions.length,
    description: '209 soal Structure & Written Expression lengkap 37 topik tata bahasa akademik + inversi.',
    color: 'bg-purple-300'
  },
  {
    id: 'foundation',
    name: '16 Tenses Dasar',
    badge: 'Fondasi Utama',
    count: foundationQuizQuestions.length,
    description: 'Latihan penguasaan 16 tenses, rumus verbal-nominal, dan sinyal waktu.',
    color: 'bg-yellow-300'
  },
  {
    id: 'toefl_listening',
    name: 'TOEFL Listening',
    badge: 'Audio TTS',
    count: toeflListeningQuestions.length,
    description: 'Short dialogues, conversations, dan academic talks dengan pemutar suara.',
    color: 'bg-sky-200'
  },
  {
    id: 'toefl_reading',
    name: 'TOEFL Reading',
    badge: 'Teks Bacaan',
    count: toeflReadingQuestions.length,
    description: 'Main idea, unstated detail (NOT/EXCEPT), inference, dan vocabulary in context.',
    color: 'bg-amber-200'
  },
  {
    id: 'cpns',
    name: 'Bahasa Inggris CPNS',
    badge: 'Kedinasan BKN',
    count: cpnsQuizQuestions.length,
    description: 'Bentuk pasif formal, conditionals, reported speech, dan kolokasi baku regulasi.',
    color: 'bg-emerald-300'
  },
  {
    id: 'bumn',
    name: 'Rekrutmen BUMN',
    badge: 'Inggris + AKHLAK',
    count: bumnQuizQuestions.length + bumnAkhlakQuestions.length,
    description: '50 soal Bahasa Inggris BUMN + 30 soal Core Values AKHLAK & Learning Agility.',
    color: 'bg-indigo-200'
  },
  {
    id: 'ielts',
    name: 'IELTS Academic',
    badge: 'Internasional',
    count: ieltsQuizQuestions.length,
    description: 'Struktur kalimat kompleks, nominalisation, dan kolokasi akademis.',
    color: 'bg-pink-300'
  }
];

const TOTAL_ENGLISH_QUESTIONS = CATEGORY_TABS.reduce((sum, tab) => sum + tab.count, 0);

const getDefaultTimerSeconds = (questionCount: number) =>
  Math.max(300, Math.round(questionCount * 37.5));

interface UnifiedPracticeHubProps {
  onOpenCPNSSimulation?: () => void;
  requestedCategory?: { category: QuizCategory; nonce: number } | null;
}

function buildToeflMiniTest40(): QuizQuestion[] {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const we = shuffle(toeflStructureQuestions.filter((q) => q.question.startsWith('Identify the error:')));
  const str = shuffle(toeflStructureQuestions.filter((q) => !q.question.startsWith('Identify the error:')));
  return [...str.slice(0, 15), ...we.slice(0, 25)];
}

export function UnifiedPracticeHub({
  onOpenCPNSSimulation,
  requestedCategory
}: UnifiedPracticeHubProps = {}) {
  const [activeCategory, setActiveCategory] = useState<QuizCategory>('toefl_structure');
  const [bumnSubMode, setBumnSubMode] = useState<'english' | 'akhlak'>('english');
  const [showAkhlakGuide, setShowAkhlakGuide] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [miniTestQuestions, setMiniTestQuestions] = useState<QuizQuestion[] | null>(null);
  const [retryWrongOnly, setRetryWrongOnly] = useState(false);
  const [showAnalyticsPanel, setShowAnalyticsPanel] = useState(false);
  const [analytics, setAnalytics] = useState<ExamAnalyticsStore>(() => loadExamAnalytics());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const [mode, setMode] = useState<'study' | 'exam'>('study');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(getDefaultTimerSeconds(toeflStructureQuestions.length));
  const [showNumberDrawer, setShowNumberDrawer] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<string | null>(null);
  const [audioRate, setAudioRate] = useState<0.85 | 1.0 | 1.15>(1.0);
  const [isFullToeflMode, setIsFullToeflMode] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [fullTestResumeStage, setFullTestResumeStage] = useState<number | null>(null);

  // Load questions by category
  const getQuestions = (cat: QuizCategory, subBumn: 'english' | 'akhlak' = bumnSubMode): QuizQuestion[] => {
    switch (cat) {
      case 'toefl_listening':
        return toeflListeningQuestions;
      case 'toefl_structure':
      case 'toefl':
        return toeflStructureQuestions;
      case 'toefl_reading':
        return toeflReadingQuestions;
      case 'bumn':
        return subBumn === 'akhlak' ? bumnAkhlakQuestions : bumnQuizQuestions;
      case 'cpns':
        return cpnsQuizQuestions;
      case 'ielts':
        return ieltsQuizQuestions;
      case 'foundation':
      default:
        return foundationQuizQuestions;
    }
  };

  const analyticsKey = activeCategory === 'bumn' ? `bumn_${bumnSubMode}` : activeCategory;
  const rawCategoryQuestions = getQuestions(activeCategory);
  const wrongIdsForActive = analytics.wrongByCategory[analyticsKey] || [];
  const wrongQuestionsForActive = rawCategoryQuestions.filter((item) => wrongIdsForActive.includes(item.id));

  // Build ordered unique topics for TOEFL Structure 37-topic filter
  const structureTopics = activeCategory === 'toefl_structure'
    ? Array.from(new Set(rawCategoryQuestions.map((item) => item.grammarFocus))).sort((a, b) => {
        const numA = parseInt(a, 10);
        const numB = parseInt(b, 10);
        if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numA - numB;
        if (!Number.isNaN(numA)) return -1;
        if (!Number.isNaN(numB)) return 1;
        return a.localeCompare(b);
      })
    : [];

  const currentQuestions =
    retryWrongOnly && wrongQuestionsForActive.length > 0
      ? wrongQuestionsForActive
      : activeCategory === 'toefl_structure' && miniTestQuestions
      ? miniTestQuestions
      : activeCategory === 'toefl_structure' && selectedTopic !== 'all'
      ? rawCategoryQuestions.filter((item) => item.grammarFocus === selectedTopic)
      : (activeCategory === 'toefl_listening' || activeCategory === 'toefl_reading') && selectedTopic !== 'all'
      ? rawCategoryQuestions.filter((item) => item.grammarFocus.startsWith(selectedTopic))
      : rawCategoryQuestions;

  const safeIdx = Math.min(currentIdx, Math.max(0, currentQuestions.length - 1));
  const q = currentQuestions[safeIdx] || currentQuestions[0];
  const isAnswered = selectedAnswers[safeIdx] !== undefined;
  const userAnswer = selectedAnswers[safeIdx];
  const isCorrect = userAnswer === q.answerIndex;

  // Auto-switch category when triggered from quick-jump link (preserving cached draft)
  useEffect(() => {
    if (!requestedCategory) return;
    setActiveCategory(requestedCategory.category);
    setMiniTestQuestions(null);
    setRetryWrongOnly(false);
    applyDraftForKey(requestedCategory.category, bumnSubMode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedCategory]);

  const applyDraftForKey = (cat: QuizCategory, subBumn: 'english' | 'akhlak') => {
    const key = cat === 'bumn' ? `bumn_${subBumn}` : cat;
    const saved = loadDraft<PracticeDraft>(`practice_${key}`);
    const defaultLen = getQuestions(cat, subBumn).length;
    if (saved) {
      setSelectedTopic(saved.selectedTopic || 'all');
      setCurrentIdx(saved.currentIdx || 0);
      setSelectedAnswers(saved.selectedAnswers || {});
      setMode(saved.mode || 'study');
      setIsSubmitted(Boolean(saved.isSubmitted));
      setTimerSeconds(saved.timerSeconds > 0 ? saved.timerSeconds : getDefaultTimerSeconds(defaultLen));
      setLastSavedAt(saved.savedAt || null);
    } else {
      setSelectedTopic('all');
      setCurrentIdx(0);
      setSelectedAnswers({});
      setIsSubmitted(false);
      setTimerSeconds(getDefaultTimerSeconds(defaultLen));
      setLastSavedAt(null);
    }
  };

  // Sync analytics & restore saved local draft on mount
  useEffect(() => {
    setAnalytics(loadExamAnalytics());
    applyDraftForKey('toefl_structure', 'english');
    const ft = loadDraft<ToeflFullTestDraft>('toefl_full_test');
    if (ft && ft.stage !== 'done') {
      setFullTestResumeStage(ft.stage);
    }
    setDraftHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save current category draft whenever answers/position/mode change
  useEffect(() => {
    if (!draftHydrated || miniTestQuestions || retryWrongOnly) return;
    if (Object.keys(selectedAnswers).length === 0 && currentIdx === 0 && selectedTopic === 'all' && !isSubmitted) {
      return;
    }
    const now = new Date().toISOString();
    saveDraft<PracticeDraft>(`practice_${analyticsKey}`, {
      currentIdx,
      selectedAnswers,
      mode,
      timerSeconds,
      selectedTopic,
      isSubmitted,
      savedAt: now
    });
    setLastSavedAt(now);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAnswers, currentIdx, mode, selectedTopic, isSubmitted, analyticsKey, draftHydrated, miniTestQuestions, retryWrongOnly]);

  // Periodically cache remaining timer every 10s in exam mode
  useEffect(() => {
    if (!draftHydrated || mode !== 'exam' || isSubmitted || miniTestQuestions || retryWrongOnly || timerSeconds % 10 !== 0) {
      return;
    }
    saveDraft<PracticeDraft>(`practice_${analyticsKey}`, {
      currentIdx,
      selectedAnswers,
      mode,
      timerSeconds,
      selectedTopic,
      isSubmitted,
      savedAt: new Date().toISOString()
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerSeconds]);

  // Reset audio & transcript when switching questions
  useEffect(() => {
    setShowTranscript(false);
    setIsPlayingAudio(false);
    setActiveSpeaker(null);
    stopDialogueAudio();
    return () => {
      stopDialogueAudio();
    };
  }, [currentIdx, activeCategory]);

  const handlePlayListeningAudio = () => {
    if (!q.audioScript) return;
    setIsPlayingAudio(true);
    playDialogueScript({
      script: q.audioScript,
      trailingQuestion: q.question,
      rate: audioRate,
      onTurnChange: (speaker) => setActiveSpeaker(speaker),
      onEnd: () => {
        setIsPlayingAudio(false);
        setActiveSpeaker(null);
      },
      onError: () => {
        setIsPlayingAudio(false);
        setActiveSpeaker(null);
      }
    });
  };

  const handleStopListeningAudio = () => {
    stopDialogueAudio();
    setIsPlayingAudio(false);
    setActiveSpeaker(null);
  };

  // Load bookmarks safely
  useEffect(() => {
    try {
      const progress = loadUserProgress();
      const map: Record<string, boolean> = {};
      if (Array.isArray(progress?.bookmarks)) {
        progress.bookmarks.forEach((bId) => {
          map[bId] = true;
        });
      }
      setBookmarked(map);
    } catch {
      // Ignore load error
    }
  }, []);

  // Timer countdown in exam mode
  useEffect(() => {
    if (mode !== 'exam' || isSubmitted) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [mode, isSubmitted]);

  const switchCategory = (cat: QuizCategory) => {
    playClickSound();
    setActiveCategory(cat);
    setMiniTestQuestions(null);
    setRetryWrongOnly(false);
    applyDraftForKey(cat, bumnSubMode);
  };

  const handleSwitchBumnSubMode = (sub: 'english' | 'akhlak') => {
    playClickSound();
    setBumnSubMode(sub);
    setRetryWrongOnly(false);
    applyDraftForKey('bumn', sub);
  };

  const handleStartToeflMiniTest = () => {
    playClickSound();
    const mini = buildToeflMiniTest40();
    setActiveCategory('toefl_structure');
    setSelectedTopic('all');
    setRetryWrongOnly(false);
    setMiniTestQuestions(mini);
    setMode('exam');
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimerSeconds(25 * 60); // 25 menit standar ETS TOEFL ITP Section 2
  };

  const handleExitSpecialMode = () => {
    playClickSound();
    setMiniTestQuestions(null);
    setRetryWrongOnly(false);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimerSeconds(getDefaultTimerSeconds(rawCategoryQuestions.length));
  };

  const handleStartRetryWrong = () => {
    if (wrongQuestionsForActive.length === 0) return;
    playClickSound();
    setMiniTestQuestions(null);
    setRetryWrongOnly(true);
    setMode('study');
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const handleSelectTopic = (topic: string) => {
    playClickSound();
    setSelectedTopic(topic);
    setMiniTestQuestions(null);
    setRetryWrongOnly(false);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    const nextList =
      topic === 'all'
        ? rawCategoryQuestions
        : activeCategory === 'toefl_structure'
        ? rawCategoryQuestions.filter((item) => item.grammarFocus === topic)
        : rawCategoryQuestions.filter((item) => item.grammarFocus.startsWith(topic));
    setTimerSeconds(getDefaultTimerSeconds(nextList.length));
  };

  const handleSelectOption = (optIdx: number) => {
    if (mode === 'study' && isAnswered) return;

    const correct = optIdx === q.answerIndex;
    if (correct) {
      playCorrectSound();
      if (mode === 'study') addXP(10);
    } else {
      playWrongSound();
    }

    if (mode === 'study') {
      const updated = recordSingleAnswer(analyticsKey, q.id, q.grammarFocus, correct);
      setAnalytics(updated);
    }

    setSelectedAnswers((prev) => ({
      ...prev,
      [safeIdx]: optIdx
    }));
  };

  const handleToggleBookmark = () => {
    playClickSound();
    const nextState = toggleBookmark(q.id);
    setBookmarked((prev) => ({
      ...prev,
      [q.id]: nextState
    }));
  };

  const handleNext = () => {
    playClickSound();
    if (currentIdx < currentQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    playClickSound();
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleReset = () => {
    playClickSound();
    if (!miniTestQuestions && !retryWrongOnly) {
      clearDraft(`practice_${analyticsKey}`);
      setLastSavedAt(null);
    }
    setSelectedAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
    setTimerSeconds(getDefaultTimerSeconds(currentQuestions.length));
  };

  const handleSubmitExam = () => {
    playClickSound();
    setIsSubmitted(true);
    let correctCount = 0;
    const results = currentQuestions.map((item, idx) => {
      const ok = selectedAnswers[idx] === item.answerIndex;
      if (ok) correctCount++;
      return { id: item.id, topic: item.grammarFocus, isCorrect: ok };
    });

    const activeTabMeta = CATEGORY_TABS.find((t) => t.id === activeCategory);
    const attemptLabel =
      miniTestQuestions
        ? 'TOEFL Structure Mini-Test (40 Soal)'
        : activeCategory === 'bumn'
        ? bumnSubMode === 'akhlak'
          ? 'BUMN AKHLAK & Agility'
          : 'Bahasa Inggris BUMN'
        : activeTabMeta?.name || activeCategory;

    const updated = recordExamSubmission({
      categoryKey: analyticsKey,
      label: attemptLabel,
      score: correctCount,
      total: currentQuestions.length,
      results
    });
    setAnalytics(updated);

    const percent = Math.round((correctCount / currentQuestions.length) * 100);
    if (percent >= 70 && typeof window !== 'undefined') {
      import('canvas-confetti').then((mod) => {
        const fn = mod.default || mod;
        fn({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }).catch(() => {});
    }
    addXP(correctCount * 15);
  };

  // Calculate score & TOEFL section estimate
  let score = 0;
  currentQuestions.forEach((item, idx) => {
    if (selectedAnswers[idx] === item.answerIndex) score++;
  });
  const answeredCount = Object.keys(selectedAnswers).length;
  const scorePercent = Math.round((score / currentQuestions.length) * 100);
  const currentToeflScaled =
    activeCategory === 'toefl_listening'
      ? estimateToeflSectionScore('listening', score, currentQuestions.length)
      : activeCategory === 'toefl_structure'
      ? estimateToeflSectionScore('structure', score, currentQuestions.length)
      : activeCategory === 'toefl_reading'
      ? estimateToeflSectionScore('reading', score, currentQuestions.length)
      : null;

  const toeflComposite = calculateToeflComposite(
    analytics.latestToeflSections.listening,
    analytics.latestToeflSections.structure,
    analytics.latestToeflSections.reading
  );
  const weakestTopics = getWeakestTopics(analytics, 3);

  if (isFullToeflMode) {
    return (
      <section id="latihan-soal" className="scroll-mt-24 space-y-6">
        <ToeflFullTestRunner
          onExit={() => {
            setIsFullToeflMode(false);
            const ft = loadDraft<ToeflFullTestDraft>('toefl_full_test');
            setFullTestResumeStage(ft && ft.stage !== 'done' ? ft.stage : null);
          }}
          onAnalyticsUpdated={(updated) => setAnalytics(updated)}
        />
      </section>
    );
  }

  return (
    <section id="latihan-soal" className="scroll-mt-24 space-y-6">
      
      {/* Sub-header ringkas + Tombol Full Test TOEFL + Radar Skor */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-slate-700 text-xs sm:text-sm font-bold">
            Pilih kategori ujian di bawah untuk mulai berlatih ({TOTAL_ENGLISH_QUESTIONS} soal lengkap dengan pembahasan dan tips cepat):
          </p>
          {lastSavedAt && !miniTestQuestions && !retryWrongOnly && (
            <p className="text-[11px] font-black text-emerald-700">
              ✓ Jawaban terakhir tersimpan otomatis di perangkat ({formatSavedTime(lastSavedAt)}) — aman walau internet terputus
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              stopDialogueAudio();
              setIsFullToeflMode(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-purple-300 hover:bg-purple-400 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-950 flex items-center gap-1.5 cursor-pointer transition"
          >
            <RiTrophyLine className="w-4 h-4" />
            <span>
              {fullTestResumeStage !== null
                ? `Lanjutkan Simulasi TOEFL (Section ${fullTestResumeStage + 1})`
                : 'Simulasi TOEFL Lengkap (140 Soal • 115 mnt)'}
            </span>
          </button>
          {wrongQuestionsForActive.length > 0 && !retryWrongOnly && (
            <button
              type="button"
              onClick={handleStartRetryWrong}
              className="px-3.5 py-1.5 rounded-xl bg-rose-200 hover:bg-rose-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-950 flex items-center gap-1.5 cursor-pointer transition"
            >
              <RiErrorWarningLine className="w-4 h-4" />
              <span>Ulangi {wrongQuestionsForActive.length} Soal Salah</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setShowAnalyticsPanel(!showAnalyticsPanel);
            }}
            className={`px-3.5 py-1.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black flex items-center gap-1.5 cursor-pointer transition ${
              showAnalyticsPanel ? 'bg-slate-900 text-white' : 'bg-amber-200 hover:bg-amber-300 text-slate-950'
            }`}
          >
            <RiBarChart2Line className="w-4 h-4" />
            <span>
              {toeflComposite
                ? `Skor TOEFL: ${toeflComposite.score} • Radar`
                : 'Riwayat Skor & Radar Kelemahan'}
            </span>
          </button>
        </div>
      </div>

      {/* Panel Collapsible: Estimasi Skor TOEFL (310-677), Radar Kelemahan & Riwayat */}
      {showAnalyticsPanel && (
        <div className="card-pop p-5 sm:p-6 bg-amber-50/90 space-y-4 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-black text-sm sm:text-base text-slate-900 font-display flex items-center gap-2">
              <RiBarChart2Line className="w-5 h-5 text-indigo-700" />
              <span>Estimasi Skor TOEFL ITP (310–677) &amp; Radar Kelemahan Topik</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setAnalytics(clearAnalyticsStore());
                setRetryWrongOnly(false);
              }}
              className="text-[11px] font-black text-rose-700 hover:underline cursor-pointer"
            >
              Reset Riwayat
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Kotak 1: Estimasi TOEFL ITP */}
            <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-200 border border-slate-900 inline-block">
                Estimasi Skor TOEFL ITP (Simulasi)
              </span>
              {toeflComposite ? (
                <>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-900 font-display">{toeflComposite.score}</span>
                    <span className="text-xs font-black text-indigo-700">{toeflComposite.cefr}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold text-slate-700">
                    <div className="p-1.5 rounded-lg bg-sky-50 border border-slate-200 text-center">
                      <span className="block text-[9px] text-slate-500">Listening</span>
                      <strong>{analytics.latestToeflSections.listening ?? '—'}</strong>
                    </div>
                    <div className="p-1.5 rounded-lg bg-purple-50 border border-slate-200 text-center">
                      <span className="block text-[9px] text-slate-500">Structure</span>
                      <strong>{analytics.latestToeflSections.structure ?? '—'}</strong>
                    </div>
                    <div className="p-1.5 rounded-lg bg-amber-50 border border-slate-200 text-center">
                      <span className="block text-[9px] text-slate-500">Reading</span>
                      <strong>{analytics.latestToeflSections.reading ?? '—'}</strong>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-xs font-medium text-slate-600">
                  Selesaikan Mode Ujian (atau Mini-Test 40 Soal) pada seksi TOEFL Listening, Structure, atau Reading untuk menghitung estimasi skor 310–677.
                </p>
              )}
            </div>

            {/* Kotak 2: Top 3 Topik Paling Sering Salah */}
            <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-200 border border-slate-900 inline-block">
                3 Topik Perlu Diulang
              </span>
              {weakestTopics.length > 0 ? (
                <div className="space-y-2">
                  {weakestTopics.map((wt) => (
                    <div key={wt.topic} className="space-y-0.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                        <span className="truncate pr-2">{wt.topic}</span>
                        <span className="text-rose-700 font-black shrink-0">
                          {wt.accuracyPercent}% ({wt.correct}/{wt.total})
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-400" style={{ width: `${wt.accuracyPercent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-medium text-slate-600">
                  Belum ada data kesalahan tercatat. Mulai menjawab soal agar radar kelemahan mendeteksi topik terlemah Anda secara otomatis.
                </p>
              )}
            </div>

            {/* Kotak 3: Riwayat Ujian Terbaru */}
            <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-200 border border-slate-900 inline-block">
                Riwayat Ujian Terakhir
              </span>
              {analytics.recentAttempts.length > 0 ? (
                <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                  {analytics.recentAttempts.slice(0, 4).map((att) => (
                    <div key={att.id} className="flex items-center justify-between text-[11px] font-bold text-slate-800 border-b border-slate-100 pb-1">
                      <span className="truncate pr-2">{att.label}</span>
                      <span className="shrink-0 font-black text-slate-950">
                        {att.score}/{att.total} ({att.percent}%)
                        {att.toeflScaledScore ? ` • ${att.toeflScaledScore}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-medium text-slate-600">
                  Belum ada riwayat Mode Ujian yang diselesaikan.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tabs Kategori Ujian (7 Kategori: 16 Tenses, TOEFL ITP Listening/Structure/Reading, CPNS, BUMN, IELTS) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
        {CATEGORY_TABS.map((tab) => {
          const isActive = tab.id === activeCategory;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchCategory(tab.id)}
              className={`p-4 rounded-2xl border-[3px] border-slate-900 text-left transition-all flex flex-col justify-between ${
                isActive
                  ? `${tab.color} shadow-[4px_4px_0px_0px_#26324b] translate-x-[1px] translate-y-[1px]`
                  : 'bg-white hover:bg-slate-50 shadow-[2px_2px_0px_0px_#26324b] hover:shadow-[4px_4px_0px_0px_#26324b]'
              }`}
            >
              <div>
                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-lg border border-slate-900 inline-block mb-2 shadow-[1px_1px_0px_0px_#26324b] ${
                  isActive ? 'bg-white text-slate-900' : `${tab.color} text-slate-900`
                }`}>
                  {tab.badge}
                </span>
                <h3 className="font-black text-sm text-slate-900 block font-display leading-tight">
                  {tab.name}
                </h3>
              </div>
              <span className="text-xs font-black text-slate-700 mt-3 block">
                {tab.count} Soal Latihan
              </span>
            </button>
          );
        })}
      </div>

      {/* Card Tempat Latihan Soal (Utama) */}
      <div className="card-pop p-5 sm:p-8 space-y-6 bg-white">
        
        {/* Banner Khusus CPNS: Tautan Langsung ke Simulasi Lengkap 110 Soal CAT */}
        {activeCategory === 'cpns' && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-emerald-300 text-slate-950 border border-slate-900 inline-block shadow-[1px_1px_0px_0px_#26324b]">
                Paket Lengkap SKD 2026
              </span>
              <h4 className="font-black text-sm sm:text-base text-slate-900">
                Tersedia Simulasi Lengkap 110 Soal SKD (30 TWK, 35 TIU, 45 TKP)
              </h4>
              <p className="text-xs text-slate-700 font-medium">
                Dilengkapi timer 100 menit, sistem bobot TKP 1–5, dan simulasi ambang batas acuan KepmenPANRB No. 321/2024.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                if (onOpenCPNSSimulation) {
                  onOpenCPNSSimulation();
                } else if (typeof window !== 'undefined') {
                  window.location.search = '?mode=cpns';
                }
              }}
              className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] shrink-0 cursor-pointer flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Buka Simulasi 110 Soal</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Sub-Switcher Khusus Rekrutmen BUMN: Bahasa Inggris (50) vs AKHLAK & Learning Agility (30) */}
        {activeCategory === 'bumn' && (
          <div className="p-4 rounded-2xl bg-indigo-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSwitchBumnSubMode('english')}
                  className={`px-3.5 py-2 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${
                    bumnSubMode === 'english'
                      ? 'bg-indigo-400 text-white shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  1. Bahasa Inggris BUMN (50 Soal)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchBumnSubMode('akhlak')}
                  className={`px-3.5 py-2 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${
                    bumnSubMode === 'akhlak'
                      ? 'bg-yellow-300 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  2. Core Values AKHLAK &amp; Agility (30 Soal)
                </button>
              </div>
              {bumnSubMode === 'akhlak' && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setShowAkhlakGuide(!showAkhlakGuide);
                  }}
                  className="text-xs font-black text-indigo-900 underline cursor-pointer shrink-0"
                >
                  {showAkhlakGuide ? 'Tutup Panduan 6 Nilai AKHLAK' : 'Lihat Ringkasan 6 Nilai AKHLAK'}
                </button>
              )}
            </div>

            {bumnSubMode === 'akhlak' && showAkhlakGuide && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 border-t border-indigo-200">
                {AKHLAK_PILLARS.map((p, idx) => (
                  <div key={idx} className={`p-3 rounded-xl border-2 border-slate-900 ${p.color} space-y-1`}>
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                        {p.letter}
                      </span>
                      <span className="font-black text-xs text-slate-950">{p.name}</span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-800 italic">{p.tagline}</p>
                    <ul className="text-[10px] font-semibold text-slate-800 list-disc pl-3.5 space-y-0.5">
                      {p.behaviors.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Tautan Pintas TKD Rekrutmen Bersama BUMN (Verbal, Deret Angka, Figural SVG) */}
            <div className="pt-2.5 border-t border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <p className="text-slate-700 font-bold">
                <span className="font-black text-indigo-900">Butuh latihan TKD BUMN?</span> Subtes Verbal, Deret Angka, Numerik &amp; Diagram Reasoning tersedia lengkap di Bank TIU (35 soal) + Figural SVG (10 soal).
              </p>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  if (onOpenCPNSSimulation) {
                    onOpenCPNSSimulation();
                  } else if (typeof window !== 'undefined') {
                    window.location.search = '?mode=cpns';
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-300 hover:bg-emerald-400 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] shrink-0 cursor-pointer flex items-center gap-1 transition"
              >
                <span>Buka Latihan TKD / TIU &amp; Figural</span>
                <RiArrowRightLine className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Banner Mode Khusus Aktif (Mini-Test 40 Soal / Ulangi Soal Salah) */}
        {(miniTestQuestions || retryWrongOnly) && (
          <div className="p-3.5 rounded-2xl bg-yellow-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex flex-wrap items-center justify-between gap-2 text-xs font-black text-slate-900">
            <span>
              {retryWrongOnly
                ? `🎯 Mode Ulangi Soal Salah (${currentQuestions.length} soal) — Jawab benar untuk menghapus dari daftar salah!`
                : '⚡ Mode Mini-Test Format TOEFL Aktif: 40 Soal Acak (15 Structure + 25 Written Expression) • Timer 25 Menit'}
            </span>
            <button
              type="button"
              onClick={handleExitSpecialMode}
              className="px-3 py-1 rounded-xl bg-white border-2 border-slate-900 hover:bg-slate-100 text-xs font-black cursor-pointer"
            >
              Kembali ke Bank Penuh
            </button>
          </div>
        )}

        {/* Filter Part A / B / C Khusus TOEFL Listening (50 Soal Unik) */}
        {activeCategory === 'toefl_listening' && !retryWrongOnly && (
          <div className="p-4 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-sky-300 text-slate-950 border border-slate-900 inline-block">
                Struktur TOEFL ITP Section 1 (50 Soal Unik)
              </span>
              <p className="text-xs text-slate-700 font-bold">
                Pilih seluruh 50 soal atau latih per bagian: Part A (30 Short Dialogues), Part B (8 Conversations), Part C (12 Talks).
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {[
                { id: 'all', label: 'Semua (50)' },
                { id: 'Part A', label: 'Part A: Dialog (30)' },
                { id: 'Part B', label: 'Part B: Percakapan (8)' },
                { id: 'Part C', label: 'Part C: Kuliah (12)' }
              ].map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => handleSelectTopic(part.id)}
                  className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${
                    selectedTopic === part.id
                      ? 'bg-slate-900 text-white shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white text-slate-800 hover:bg-sky-100'
                  }`}
                >
                  {part.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter Passage 1-5 Khusus TOEFL Reading (50 Soal Unik) */}
        {activeCategory === 'toefl_reading' && !retryWrongOnly && (
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-300 text-slate-950 border border-slate-900 inline-block">
                Struktur TOEFL ITP Section 3 (5 Teks × 10 Soal)
              </span>
              <p className="text-xs text-slate-700 font-bold">
                5 bacaan akademik penuh mencakup seluruh 8 tipe soal Reading TOEFL (Main Idea, Detail, NOT, Inference, Reference, Vocab, Tone).
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {[
                { id: 'all', label: 'Semua (50)' },
                { id: 'Passage 1', label: 'Teks 1: Botani' },
                { id: 'Passage 2', label: 'Teks 2: Maritim' },
                { id: 'Passage 3', label: 'Teks 3: Geotermal' },
                { id: 'Passage 4', label: 'Teks 4: Biologi Laut' },
                { id: 'Passage 5', label: 'Teks 5: Ekonomi' }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectTopic(p.id)}
                  className={`px-2.5 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${
                    selectedTopic === p.id
                      ? 'bg-slate-900 text-white shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white text-slate-800 hover:bg-amber-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter 37 Topik & Mini-Test 40 Soal Khusus TOEFL Structure */}
        {activeCategory === 'toefl_structure' && structureTopics.length > 0 && !retryWrongOnly && (
          <div className="p-4 rounded-2xl bg-purple-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-purple-300 text-slate-950 border border-slate-900 inline-block">
                Filter 37 Topik &amp; Simulasi 40 Soal
              </span>
              <p className="text-xs text-slate-700 font-bold">
                Latih seluruh {rawCategoryQuestions.length} soal, pilih topik tertentu, atau coba simulasi acak 40 soal (25 menit):
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter topik TOEFL Structure"
                value={selectedTopic}
                onChange={(e) => handleSelectTopic(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-900 cursor-pointer max-w-full sm:w-64"
              >
                <option value="all">
                  Semua Topik ({rawCategoryQuestions.length} Soal)
                </option>
                {structureTopics.map((topic) => {
                  const topicCount = rawCategoryQuestions.filter((item) => item.grammarFocus === topic).length;
                  return (
                    <option key={topic} value={topic}>
                      {topic} ({topicCount} soal)
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                onClick={handleStartToeflMiniTest}
                className="px-3.5 py-2 rounded-xl bg-yellow-300 hover:bg-yellow-400 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-950 flex items-center gap-1.5 cursor-pointer shrink-0 transition"
              >
                <RiFlashlightLine className="w-4 h-4" />
                <span>Mini-Test 40 Soal (25 mnt)</span>
              </button>
            </div>
          </div>
        )}

        {/* Top Control Bar: Pilihan Mode, Timer, & Menu Nomor */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-slate-200 text-xs">
          
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] gap-1">
            <button
              type="button"
              onClick={() => { playClickSound(); setMode('study'); setIsSubmitted(false); }}
              className={`px-3 py-1.5 rounded-xl transition font-black text-xs ${
                mode === 'study'
                  ? 'bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Mode Belajar (Langsung Bahas)
            </button>
            <button
              type="button"
              onClick={() => { playClickSound(); setMode('exam'); setIsSubmitted(false); }}
              className={`px-3 py-1.5 rounded-xl transition font-black text-xs ${
                mode === 'exam'
                  ? 'bg-pink-400 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Mode Ujian (Batas Waktu)
            </button>
          </div>

          {/* Timer & Tombol Daftar Nomor */}
          <div className="flex items-center gap-2">
            {mode === 'exam' && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-mono text-slate-900 font-black">
                <RiTimeLine className="w-4 h-4 text-slate-900" />
                <span>
                  {Math.floor(timerSeconds / 60)}:{String(timerSeconds % 60).padStart(2, '0')}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => { playClickSound(); setShowNumberDrawer(!showNumberDrawer); }}
              className="btn-pop flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-slate-900 font-black transition"
            >
              <RiFileList3Line className="w-4 h-4 text-indigo-600" />
              <span>Daftar Soal ({answeredCount}/{currentQuestions.length})</span>
            </button>
          </div>
        </div>

        {/* Popover / Panel Daftar Nomor Soal */}
        {showNumberDrawer && (
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
            <div className="flex items-center justify-between text-xs font-black text-slate-800">
              <span>PILIH NOMOR SOAL:</span>
              <button
                type="button"
                onClick={() => setShowNumberDrawer(false)}
                className="text-slate-700 hover:text-slate-950 text-xs font-black underline"
              >
                Tutup
              </button>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-48 overflow-y-auto pr-1">
              {currentQuestions.map((_, i) => {
                const answered = selectedAnswers[i] !== undefined;
                const isCurrent = i === currentIdx;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setCurrentIdx(i);
                      setShowNumberDrawer(false);
                    }}
                    className={`h-9 rounded-xl text-xs font-black transition border-2 border-slate-900 ${
                      isCurrent
                        ? 'bg-yellow-300 text-slate-900 shadow-[2px_2px_0px_0px_#26324b] scale-105'
                        : answered
                        ? 'bg-emerald-200 text-slate-900 shadow-[1px_1px_0px_0px_#26324b]'
                        : 'bg-white text-slate-700 hover:bg-slate-100 shadow-[1px_1px_0px_0px_#26324b]'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Pertanyaan Aktif */}
        <div className="space-y-5">
          
          {/* Header Soal: Nomor, Fokus Grammar, Tingkat Kesulitan, & Bookmark */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-slate-900 bg-yellow-300 px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                Soal {currentIdx + 1} / {currentQuestions.length}
              </span>
              <span className="text-xs font-black text-slate-900 bg-sky-200 px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                {q.grammarFocus}
              </span>
              {q.difficulty && (
                <span className="hidden sm:inline-block text-xs font-black text-slate-700 bg-slate-100 px-2.5 py-1 rounded-xl border-2 border-slate-300">
                  {q.difficulty}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggleBookmark}
              title={bookmarked[q.id] ? "Hapus dari penanda" : "Tandai soal ini"}
              className={`p-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] transition ${
                bookmarked[q.id]
                  ? 'bg-amber-300 text-slate-900'
                  : 'bg-white text-slate-500 hover:text-slate-900'
              }`}
            >
              {bookmarked[q.id] ? <RiBookmarkFill className="w-5 h-5 text-amber-700" /> : <RiBookmarkLine className="w-5 h-5" />}
            </button>
          </div>

          {/* Reading Passage Card (Khusus Soal Reading Comprehension) */}
          {q.passageBody && (
            <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/90 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-amber-300 text-slate-950 font-black text-xs border border-slate-900 shadow-[1px_1px_0px_0px_#26324b] flex items-center gap-1">
                  <RiArticleLine className="w-3.5 h-3.5" />
                  <span>Teks Bacaan (Reading Passage)</span>
                </span>
                {q.passageTitle && (
                  <h4 className="font-black text-xs sm:text-sm text-slate-900 truncate">
                    {q.passageTitle}
                  </h4>
                )}
              </div>
              <div className="text-xs sm:text-sm text-slate-800 leading-relaxed space-y-2.5 font-medium max-h-56 overflow-y-auto pr-2 border-t border-amber-200/80 pt-2.5">
                {q.passageBody.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          {/* Listening Audio Card (Khusus Soal Listening Comprehension — Multi-Voice TTS) */}
          {q.audioScript && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 text-white border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-sky-400 text-slate-950 font-black text-xs border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                    Audio Listening (Multi-Suara)
                  </span>
                  {activeSpeaker ? (
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-400 text-slate-950 font-black text-xs animate-pulse">
                      Berbicara: {activeSpeaker}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-300 font-bold hidden sm:inline">
                      Dengarkan percakapan tanpa label pembicara lalu pilih jawaban
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Pengatur Kecepatan 0.85x / 1.0x / 1.15x */}
                  <div className="flex items-center bg-slate-800 rounded-xl p-0.5 border border-slate-700 text-[11px] font-black">
                    {([0.85, 1.0, 1.15] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setAudioRate(r);
                        }}
                        className={`px-2 py-1 rounded-lg cursor-pointer transition ${
                          audioRate === r ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handlePlayListeningAudio}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <RiVolumeUpFill className="w-4 h-4 text-slate-950" />
                    <span>{isPlayingAudio ? 'Putar Ulang' : 'Putar Audio'}</span>
                  </button>

                  {isPlayingAudio && (
                    <button
                      type="button"
                      onClick={handleStopListeningAudio}
                      className="px-3 py-1.5 rounded-xl bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-xs border-2 border-slate-900 flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <RiStopCircleFill className="w-4 h-4" />
                      <span>Stop</span>
                    </button>
                  )}

                  {mode === 'exam' && !isSubmitted ? (
                    <span
                      title="Transkrip dikunci pada Mode Ujian sampai jawaban dikumpulkan"
                      className="px-3 py-1.5 rounded-xl bg-slate-800 text-amber-300 font-black text-xs border-2 border-slate-700 inline-flex items-center gap-1.5 select-none"
                    >
                      <RiLockLine className="w-3.5 h-3.5" />
                      <span>Transkrip Dikunci</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs border-2 border-slate-700 flex items-center gap-1.5 cursor-pointer transition-all"
                    >
                      <span>{showTranscript ? 'Sembunyikan Transkrip' : 'Tampilkan Transkrip'}</span>
                    </button>
                  )}
                </div>
              </div>

              {showTranscript && (mode === 'study' || isSubmitted) && (
                <div className="p-3.5 rounded-xl bg-slate-800 border-2 border-slate-700 font-mono text-xs sm:text-sm text-yellow-300 leading-relaxed">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Transkrip Percakapan:</span>
                  {q.audioScript}
                </div>
              )}
            </div>
          )}

          {/* Teks Soal */}
          <div className="p-5 sm:p-6 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]">
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed font-sans">
              {q.question}
            </p>
          </div>

          {/* Pilihan Jawaban A, B, C, D */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {q.options.map((option, optIdx) => {
              const optLabel = String.fromCharCode(65 + optIdx);
              const isSelected = userAnswer === optIdx;
              const isOptCorrect = optIdx === q.answerIndex;

              let btnStyle = 'bg-white text-slate-900 hover:bg-yellow-50 hover:translate-x-[1px] shadow-[3px_3px_0px_0px_#26324b]';

              if (mode === 'study') {
                if (isAnswered) {
                  if (isOptCorrect) {
                    btnStyle = 'bg-emerald-200 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-emerald-500';
                  } else if (isSelected && !isOptCorrect) {
                    btnStyle = 'bg-rose-200 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-rose-500';
                  } else {
                    btnStyle = 'bg-slate-50 text-slate-400 opacity-60 shadow-none border-slate-300';
                  }
                }
              } else {
                // Mode Exam
                if (isSubmitted) {
                  if (isOptCorrect) {
                    btnStyle = 'bg-emerald-200 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b]';
                  } else if (isSelected && !isOptCorrect) {
                    btnStyle = 'bg-rose-200 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b]';
                  } else {
                    btnStyle = 'bg-slate-50 text-slate-400 opacity-60 shadow-none border-slate-300';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-yellow-300 text-slate-900 font-black shadow-[3px_3px_0px_0px_#26324b]';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(optIdx)}
                  className={`p-4 rounded-2xl border-[3px] border-slate-900 text-left transition-all flex items-center gap-3.5 ${btnStyle}`}
                >
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-yellow-300 text-slate-900'
                  }`}>
                    {optLabel}
                  </span>
                  <span className="text-sm font-bold leading-snug flex-1">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Kotak Penjelasan & Trik Menjawab */}
          {((mode === 'study' && isAnswered) || (mode === 'exam' && isSubmitted)) && (
            <div className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3 ${
              isCorrect ? 'bg-emerald-100 text-slate-900' : 'bg-yellow-100 text-slate-900'
            }`}>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-black px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
                  isCorrect ? 'bg-emerald-300 text-slate-900' : 'bg-rose-300 text-slate-900'
                }`}>
                  {isCorrect ? 'Jawaban Benar!' : 'Perlu Diperbaiki'}
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Kunci: <strong>Pilihan {String.fromCharCode(65 + q.answerIndex)} ({q.options[q.answerIndex]})</strong>
                </span>
              </div>

              <div className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans space-y-2 font-medium">
                <p><strong>Pembahasan:</strong> {q.explanation}</p>
                {q.mnemonicTip && (
                  <p className="text-slate-900 flex items-start gap-1.5 pt-1 font-bold">
                    <RiLightbulbFlashLine className="w-5 h-5 shrink-0 mt-0.5 text-yellow-600" />
                    <span><strong>Tips Cepat:</strong> {q.mnemonicTip}</span>
                  </p>
                )}

                {/* Sumber Literatur & Rujukan Valid */}
                <div className="pt-2 border-t border-slate-900/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-900 font-black text-[10px]">
                      Sumber Literatur
                    </span>
                    <span>
                      {q.referenceSource || (
                        q.category.startsWith('toefl')
                          ? 'The Official Guide to the TOEFL Test (ETS) & Longman Preparation'
                          : q.category === 'ielts'
                          ? 'Cambridge IELTS Academic Practice Tests & British Council CEFR'
                          : q.category === 'bumn'
                          ? 'Standar Core Values BUMN (AKHLAK) & English Grammar in Use'
                          : 'Kaidah Standar Tata Bahasa Inggris (Betty Azar / Cambridge)'
                      )}
                    </span>
                  </div>
                  <a
                    href={q.referenceUrl || (q.category.startsWith('toefl') ? 'https://www.ets.org/toefl' : 'https://dictionary.cambridge.org/grammar/')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-800 hover:underline font-black"
                  >
                    <span>Rujukan Resmi</span>
                    <RiExternalLinkLine className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Navigasi Bawah: Sebelumnya, Selanjutnya, & Selesai Ujian */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-slate-200">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className={`btn-pop px-4 sm:px-5 py-2.5 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition flex items-center gap-2 ${
                currentIdx === 0
                  ? 'border-slate-300 text-slate-400 cursor-not-allowed bg-slate-100 shadow-none'
                  : 'bg-white hover:bg-slate-50 text-slate-900 shadow-[3px_3px_0px_0px_#26324b]'
              }`}
            >
              <RiArrowLeftLine className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {mode === 'exam' && !isSubmitted ? (
              <button
                type="button"
                onClick={handleSubmitExam}
                className="btn-pop px-5 sm:px-6 py-2.5 rounded-2xl bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-xs sm:text-sm font-black transition border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
              >
                Selesaikan Ujian ({answeredCount}/{currentQuestions.length})
              </button>
            ) : (
              <div className="text-xs font-black text-slate-700 bg-slate-100 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[1px_1px_0px_0px_#26324b]">
                {currentIdx + 1} / {currentQuestions.length}
              </div>
            )}

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIdx === currentQuestions.length - 1}
              className={`btn-pop px-4 sm:px-5 py-2.5 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition flex items-center gap-2 ${
                currentIdx === currentQuestions.length - 1
                  ? 'border-slate-300 text-slate-400 cursor-not-allowed bg-slate-100 shadow-none'
                  : 'bg-pink-400 hover:bg-pink-500 text-white shadow-[3px_3px_0px_0px_#26324b]'
              }`}
            >
              <span>Selanjutnya</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>

          {/* Rangkuman Nilai jika Mode Ujian telah selesai */}
          {mode === 'exam' && isSubmitted && (
            <div className="p-6 rounded-3xl bg-yellow-200 border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_#26324b] text-center space-y-3 mt-4">
              <h4 className="font-black text-lg text-slate-900 font-display">Hasil Latihan Ujian</h4>
              <div className="flex justify-center items-baseline gap-2">
                <span className="text-5xl font-black text-slate-900 font-display">{score}</span>
                <span className="text-sm text-slate-800 font-bold">/ {currentQuestions.length} Soal Benar ({scorePercent}%)</span>
              </div>
              {currentToeflScaled !== null && (
                <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-900">
                  <span>Estimasi Skor Skala Seksi Ini (Simulasi): <strong className="text-indigo-700 text-sm">{currentToeflScaled} / 68</strong></span>
                  {toeflComposite && (
                    <span className="px-2 py-0.5 rounded-lg bg-purple-200 border border-slate-900">
                      Komposit TOEFL ITP: {toeflComposite.score} ({toeflComposite.cefr})
                    </span>
                  )}
                </div>
              )}
              <p className="text-xs sm:text-sm text-slate-800 font-bold max-w-md mx-auto">
                {scorePercent >= 80 
                  ? 'Luar biasa! Pemahaman tata bahasa Anda sudah sangat matang untuk ujian ini.'
                  : scorePercent >= 60
                  ? 'Bagus! Pelajari kembali pembahasan soal-soal yang keliru untuk memperkuat ingatan Anda.'
                  : 'Jangan berkecil hati. Beralihlah ke Mode Belajar untuk memahami alasan setiap jawaban secara bertahap.'}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="btn-pop inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border-[3px] border-slate-900 text-slate-900 font-black text-xs shadow-[3px_3px_0px_0px_#26324b] transition"
              >
                <RiRestartLine className="w-4 h-4" />
                <span>Ulangi Ujian</span>
              </button>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
