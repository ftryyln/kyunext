"use client";

import React, { useState, useEffect } from 'react';
import { QuizQuestion, QuizCategory } from '@/types/quiz';
import { foundationQuizQuestions } from '@/data/quizzes/foundation';
import { bumnQuizQuestions } from '@/data/quizzes/bumn';
import { cpnsQuizQuestions } from '@/data/quizzes/cpns';
import { 
  toeflQuizQuestions, 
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
  RiCheckFill, 
  RiCloseFill,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiFileList3Line,
  RiLightbulbFlashLine,
  RiSparklingFill,
  RiVolumeUpFill,
  RiArticleLine,
  RiExternalLinkLine
} from 'react-icons/ri';
import { addXP, toggleBookmark, loadUserProgress } from '@/lib/storage';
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
    badge: 'Tes Karir',
    count: bumnQuizQuestions.length,
    description: 'Pola soal Error Recognition, Business Grammar, dan kosakata profesional.',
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

export function UnifiedPracticeHub({
  onOpenCPNSSimulation,
  requestedCategory
}: UnifiedPracticeHubProps = {}) {
  const [activeCategory, setActiveCategory] = useState<QuizCategory>('toefl_structure');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const [mode, setMode] = useState<'study' | 'exam'>('study');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(getDefaultTimerSeconds(toeflStructureQuestions.length));
  const [showNumberDrawer, setShowNumberDrawer] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Load questions by category
  const getQuestions = (cat: QuizCategory): QuizQuestion[] => {
    switch (cat) {
      case 'toefl_listening':
        return toeflListeningQuestions;
      case 'toefl_structure':
      case 'toefl':
        return toeflStructureQuestions;
      case 'toefl_reading':
        return toeflReadingQuestions;
      case 'bumn':
        return bumnQuizQuestions;
      case 'cpns':
        return cpnsQuizQuestions;
      case 'ielts':
        return ieltsQuizQuestions;
      case 'foundation':
      default:
        return foundationQuizQuestions;
    }
  };

  const rawCategoryQuestions = getQuestions(activeCategory);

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
    activeCategory === 'toefl_structure' && selectedTopic !== 'all'
      ? rawCategoryQuestions.filter((item) => item.grammarFocus === selectedTopic)
      : rawCategoryQuestions;

  const q = currentQuestions[currentIdx] || currentQuestions[0];
  const isAnswered = selectedAnswers[currentIdx] !== undefined;
  const userAnswer = selectedAnswers[currentIdx];
  const isCorrect = userAnswer === q.answerIndex;

  // Auto-switch category when triggered from quick-jump link
  useEffect(() => {
    if (!requestedCategory) return;
    setActiveCategory(requestedCategory.category);
    setSelectedTopic('all');
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimerSeconds(getDefaultTimerSeconds(getQuestions(requestedCategory.category).length));
  }, [requestedCategory]);

  // Reset audio & transcript when switching questions
  useEffect(() => {
    setShowTranscript(false);
    setIsPlayingAudio(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [currentIdx, activeCategory]);

  const handlePlayListeningAudio = () => {
    if (typeof window === 'undefined') return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = q.audioScript ? `${q.audioScript}. ${q.question}` : q.question;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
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
    setSelectedTopic('all');
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimerSeconds(getDefaultTimerSeconds(getQuestions(cat).length));
  };

  const handleSelectTopic = (topic: string) => {
    playClickSound();
    setSelectedTopic(topic);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    const nextList =
      topic === 'all'
        ? rawCategoryQuestions
        : rawCategoryQuestions.filter((item) => item.grammarFocus === topic);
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

    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIdx]: optIdx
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
    setSelectedAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
    setTimerSeconds(getDefaultTimerSeconds(currentQuestions.length));
  };

  const handleSubmitExam = () => {
    playClickSound();
    setIsSubmitted(true);
    let correctCount = 0;
    currentQuestions.forEach((item, idx) => {
      if (selectedAnswers[idx] === item.answerIndex) correctCount++;
    });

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

  // Calculate score
  let score = 0;
  currentQuestions.forEach((item, idx) => {
    if (selectedAnswers[idx] === item.answerIndex) score++;
  });
  const answeredCount = Object.keys(selectedAnswers).length;
  const scorePercent = Math.round((score / currentQuestions.length) * 100);

  return (
    <section id="latihan-soal" className="scroll-mt-24 space-y-6">
      
      {/* Sub-header ringkas (header Pilar 2 utama sudah tampil di atas) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-slate-700 text-xs sm:text-sm font-bold">
          Pilih kategori ujian di bawah untuk mulai berlatih ({TOTAL_ENGLISH_QUESTIONS} soal lengkap dengan pembahasan dan tips cepat):
        </p>
      </div>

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
                Dilengkapi timer 100 menit, sistem bobot TKP 1–5, dan analisis otomatis ambang batas KepmenPANRB No. 674/2026.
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

        {/* Filter 37 Topik Khusus TOEFL Structure & Written Expression */}
        {activeCategory === 'toefl_structure' && structureTopics.length > 0 && (
          <div className="p-4 rounded-2xl bg-purple-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-purple-300 text-slate-950 border border-slate-900 inline-block">
                Filter 37 Topik Structure &amp; Written Expression
              </span>
              <p className="text-xs text-slate-700 font-bold">
                Latih seluruh {rawCategoryQuestions.length} soal sekaligus atau pilih topik tata bahasa tertentu:
              </p>
            </div>
            <select
              aria-label="Filter topik TOEFL Structure"
              value={selectedTopic}
              onChange={(e) => handleSelectTopic(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-900 cursor-pointer max-w-full sm:w-72"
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

          {/* Listening Audio Card (Khusus Soal Listening Comprehension) */}
          {q.audioScript && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 text-white border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-sky-400 text-slate-950 font-black text-xs border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                    Audio Listening (TOEFL ITP)
                  </span>
                  <span className="text-xs text-slate-300 font-bold hidden sm:inline">
                    Dengarkan audio percakapan lalu pilih jawaban yang tepat
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlayListeningAudio}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <RiVolumeUpFill className="w-4 h-4 text-slate-950" />
                    <span>{isPlayingAudio ? 'Sedang Memutar Suara...' : 'Putar Audio'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs border-2 border-slate-700 flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <span>{showTranscript ? 'Sembunyikan Transkrip' : 'Tampilkan Transkrip'}</span>
                  </button>
                </div>
              </div>

              {showTranscript && (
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
