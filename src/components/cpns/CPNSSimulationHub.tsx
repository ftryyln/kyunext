"use client";

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { CPNSQuestion, CPNSSubtest } from '@/types/cpns';
import { 
  buildCPNSQuestions, 
  officialPassingGrades, 
  formasiPassingGradeList, 
  tryoutPortals 
} from '@/data/cpns-simulation';
import { 
  RiFileList3Line, 
  RiDashboardLine, 
  RiBookOpenLine, 
  RiGlobalLine, 
  RiTimeLine, 
  RiCheckFill, 
  RiCloseFill, 
  RiSearchLine, 
  RiExternalLinkLine, 
  RiLightbulbFlashLine,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiSparklingFill,
  RiTrophyLine,
  RiAlertLine,
  RiShapesLine,
  RiShuffleLine
} from 'react-icons/ri';
import { playClickSound, playCorrectSound, playWrongSound } from '@/lib/sound';
import {
  CpnsSkdDraft,
  saveDraft,
  loadDraft,
  clearDraft,
  formatSavedTime
} from '@/lib/session-cache';

const StudyEncyclopediaHub = dynamic(
  () => import('@/components/materials/StudyEncyclopediaHub').then((m) => m.StudyEncyclopediaHub),
  { loading: () => <div className="card-pop p-6 bg-white text-xs font-black text-slate-700 animate-pulse">Memuat materi CPNS...</div> }
);
const FiguralSVGQuiz = dynamic(
  () => import('@/components/cpns/FiguralSVGQuiz').then((m) => m.FiguralSVGQuiz),
  { loading: () => <div className="card-pop p-6 bg-white text-xs font-black text-slate-700 animate-pulse">Memuat latihan Figural SVG...</div> }
);

const CPNS_DRAFT_KEY = 'cpns_skd_session';

type CPNSTab = 'quiz' | 'dashboard' | 'bank' | 'portal' | 'materi' | 'figural';
type CPNSPackage = 'A' | 'B' | 'C';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function CPNSSimulationHub() {
  const [activeTab, setActiveTab] = useState<CPNSTab>('quiz');
  const [activePackage, setActivePackage] = useState<CPNSPackage>('A');
  const [packageSeed, setPackageSeed] = useState(0);
  const [restoredQuestionIds, setRestoredQuestionIds] = useState<number[] | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  
  // Quiz State
  const baseQuestions = useMemo(() => buildCPNSQuestions(), []);
  const allQuestions = useMemo(() => {
    if (restoredQuestionIds && restoredQuestionIds.length > 0) {
      const map = new Map(baseQuestions.map((q) => [q.id, q]));
      const resolved = restoredQuestionIds.map((id) => map.get(id)).filter((q): q is CPNSQuestion => Boolean(q));
      if (resolved.length > 0) return resolved;
    }
    if (activePackage === 'A') return baseQuestions;
    const twk = shuffleArray(baseQuestions.filter((q) => q.subtest === 'TWK'));
    const tiu = shuffleArray(baseQuestions.filter((q) => q.subtest === 'TIU'));
    const tkp = shuffleArray(baseQuestions.filter((q) => q.subtest === 'TKP'));
    if (activePackage === 'C') {
      // Mini-Drill 30 Soal Cepat (10 TWK + 10 TIU + 10 TKP)
      return [...twk.slice(0, 10), ...tiu.slice(0, 10), ...tkp.slice(0, 10)];
    }
    // Paket B: 110 Soal Acak per subtes
    return [...twk, ...tiu, ...tkp];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseQuestions, activePackage, packageSeed, restoredQuestionIds]);
  const [filterSubtest, setFilterSubtest] = useState<CPNSSubtest | 'ALL'>('ALL');
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({}); // { questionId: optionLetter }
  const [manualShowExplanation, setManualShowExplanation] = useState<Record<number, boolean>>({});
  const [isPracticeMode, setIsPracticeMode] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(officialPassingGrades.timeMinutes * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);

  // Restore last CPNS SKD session from local cache (survives offline / reload)
  useEffect(() => {
    const saved = loadDraft<CpnsSkdDraft>(CPNS_DRAFT_KEY);
    if (saved) {
      if (saved.activePackage) setActivePackage(saved.activePackage);
      if (Array.isArray(saved.questionIds) && saved.questionIds.length > 0) {
        setRestoredQuestionIds(saved.questionIds);
      }
      if (saved.filterSubtest) setFilterSubtest(saved.filterSubtest);
      if (typeof saved.currentQuizIndex === 'number') setCurrentQuizIndex(saved.currentQuizIndex);
      if (saved.userAnswers) setUserAnswers(saved.userAnswers);
      if (typeof saved.isPracticeMode === 'boolean') setIsPracticeMode(saved.isPracticeMode);
      if (typeof saved.timerSeconds === 'number' && saved.timerSeconds > 0) setTimerSeconds(saved.timerSeconds);
      if (typeof saved.isTimeUp === 'boolean') setIsTimeUp(saved.isTimeUp);
      if (saved.savedAt) setLastSavedAt(saved.savedAt);
    }
    setHydrated(true);
  }, []);

  // Auto-save answers & position whenever user interacts
  useEffect(() => {
    if (!hydrated) return;
    if (Object.keys(userAnswers).length === 0 && currentQuizIndex === 0 && activePackage === 'A') return;
    const now = new Date().toISOString();
    saveDraft<CpnsSkdDraft>(CPNS_DRAFT_KEY, {
      activePackage,
      questionIds: allQuestions.map((q) => q.id),
      filterSubtest,
      currentQuizIndex,
      userAnswers,
      isPracticeMode,
      timerSeconds,
      isTimeUp,
      savedAt: now
    });
    setLastSavedAt(now);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userAnswers, currentQuizIndex, filterSubtest, isPracticeMode, activePackage, isTimeUp, hydrated]);

  // Periodically cache remaining exam timer every 10s
  useEffect(() => {
    if (!hydrated || isPracticeMode || !isTimerRunning || timerSeconds % 10 !== 0) return;
    saveDraft<CpnsSkdDraft>(CPNS_DRAFT_KEY, {
      activePackage,
      questionIds: allQuestions.map((q) => q.id),
      filterSubtest,
      currentQuizIndex,
      userAnswers,
      isPracticeMode,
      timerSeconds,
      isTimeUp,
      savedAt: new Date().toISOString()
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerSeconds]);

  // Bank Filter State
  const [bankSearch, setBankSearch] = useState('');
  const [bankSubtestFilter, setBankSubtestFilter] = useState<CPNSSubtest | 'ALL'>('ALL');

  // Filtered Quiz Questions
  const filteredQuizQuestions = useMemo(() => {
    if (filterSubtest === 'ALL') return allQuestions;
    return allQuestions.filter(q => q.subtest === filterSubtest);
  }, [allQuestions, filterSubtest]);

  const currentQuestion: CPNSQuestion | undefined = filteredQuizQuestions[currentQuizIndex];

  // Timer countdown
  useEffect(() => {
    if (isPracticeMode || !isTimerRunning || isTimeUp) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsTimeUp(true);
          setIsTimerRunning(false);
          setActiveTab('dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPracticeMode, isTimerRunning, isTimeUp]);

  // Scores Calculation
  const scores = useMemo(() => {
    let twk = 0;
    let tiu = 0;
    let tkp = 0;

    allQuestions.forEach(q => {
      const ans = userAnswers[q.id];
      if (!ans) return;

      if (q.subtest === 'TWK') {
        if (ans === q.key) twk += 5;
      } else if (q.subtest === 'TIU') {
        if (ans === q.key) tiu += 5;
      } else if (q.subtest === 'TKP') {
        if (q.scores && q.scores[ans]) {
          tkp += q.scores[ans];
        } else if (ans === q.key) {
          tkp += 5;
        }
      }
    });

    const total = twk + tiu + tkp;
    const twkPass = twk >= officialPassingGrades.twk;
    const tiuPass = tiu >= officialPassingGrades.tiu;
    const tkpPass = tkp >= officialPassingGrades.tkp;
    const isPassed = twkPass && tiuPass && tkpPass;

    return { twk, tiu, tkp, total, twkPass, tiuPass, tkpPass, isPassed };
  }, [allQuestions, userAnswers]);

  const handleTabChange = (tab: CPNSTab) => {
    playClickSound();
    setActiveTab(tab);
  };

  const handleSelectPackage = (pkg: CPNSPackage) => {
    playClickSound();
    clearDraft(CPNS_DRAFT_KEY);
    setRestoredQuestionIds(null);
    setLastSavedAt(null);
    setActivePackage(pkg);
    setPackageSeed((s) => s + 1);
    setFilterSubtest('ALL');
    setCurrentQuizIndex(0);
    setUserAnswers({});
    setManualShowExplanation({});
    setIsTimeUp(false);
    setIsTimerRunning(false);
    setTimerSeconds(pkg === 'C' ? 30 * 60 : officialPassingGrades.timeMinutes * 60);
  };

  const handleSubtestFilterChange = (sub: CPNSSubtest | 'ALL') => {
    playClickSound();
    setFilterSubtest(sub);
    setCurrentQuizIndex(0);
  };

  const handleSelectOption = (qId: number, letter: string) => {
    const isNew = userAnswers[qId] === undefined;
    const currentQ = allQuestions.find(q => q.id === qId);

    if (currentQ?.subtest === 'TKP') {
      const pts = currentQ.scores?.[letter] || 0;
      if (pts >= 4) {
        playCorrectSound();
      } else {
        playClickSound();
      }
    } else if (currentQ) {
      if (letter === currentQ.key) {
        playCorrectSound();
      } else {
        playWrongSound();
      }
    }

    setUserAnswers(prev => ({
      ...prev,
      [qId]: letter
    }));
  };

  const handleToggleMode = () => {
    playClickSound();
    const nextMode = !isPracticeMode;
    setIsPracticeMode(nextMode);
    if (!nextMode) {
      setIsTimerRunning(true);
    } else {
      setIsTimerRunning(false);
    }
  };

  const handleResetExam = () => {
    playClickSound();
    clearDraft(CPNS_DRAFT_KEY);
    setLastSavedAt(null);
    setUserAnswers({});
    setCurrentQuizIndex(0);
    setTimerSeconds(activePackage === 'C' ? 30 * 60 : officialPassingGrades.timeMinutes * 60);
    setIsTimeUp(false);
    if (!isPracticeMode) {
      setIsTimerRunning(true);
    }
  };

  const handlePrev = () => {
    if (currentQuizIndex > 0) {
      playClickSound();
      setCurrentQuizIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuizIndex < filteredQuizQuestions.length - 1) {
      playClickSound();
      setCurrentQuizIndex(prev => prev + 1);
    }
  };

  // Filtered Bank Questions
  const filteredBankQuestions = useMemo(() => {
    const q = bankSearch.toLowerCase().trim();
    return allQuestions.filter(item => {
      const matchSub = (bankSubtestFilter === 'ALL' || item.subtest === bankSubtestFilter);
      const matchText = !q || 
        item.question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q);
      return matchSub && matchText;
    });
  }, [allQuestions, bankSearch, bankSubtestFilter]);

  // Format Timer Display
  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(userAnswers).length;

  return (
    <section id="cpns-simulation" className="space-y-6">
      {/* Top Banner Header with Neo-Brutalist Pop Styling */}
      <div className="bg-slate-900 border-[3px] border-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-[6px_6px_0px_0px_#26324b] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 border-2 border-slate-900 rounded-full text-slate-950 text-xs font-black shadow-[2px_2px_0px_0px_#26324b]">
              <RiSparklingFill className="w-3.5 h-3.5 text-slate-950" />
              <span>CATATAN & LATIHAN SKD CPNS (110 SOAL)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
              Latihan Mandiri & Simulasi SKD CPNS
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              Paket latihan <strong>110 Soal 100% Unik</strong> (30 TWK • 35 TIU • 45 TKP) dengan auto-save offline, kunci pembahasan, timer 100 menit, dan kalkulasi passing grade.
              {lastSavedAt ? (
                <span className="ml-2 inline-block px-2 py-0.5 rounded-md bg-emerald-400/20 text-emerald-200 border border-emerald-400/40 text-[11px] font-bold">
                  ✓ Progres tersimpan ({formatSavedTime(lastSavedAt)})
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <div className="bg-slate-800/90 border-2 border-slate-700 px-4 py-2.5 rounded-2xl text-center shadow-[2px_2px_0px_0px_#26324b]">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Progres Pengerjaan</span>
              <span className="text-lg font-black text-yellow-300">{answeredCount} / 110 Soal</span>
            </div>
            <div className="bg-slate-800/90 border-2 border-slate-700 px-4 py-2.5 rounded-2xl text-center shadow-[2px_2px_0px_0px_#26324b]">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Poin Terkumpul</span>
              <span className="text-lg font-black text-emerald-400">{scores.total} / 550 Poin</span>
            </div>
          </div>
        </div>

        {/* 4 Neo-Brutalist Navigation Tabs */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => handleTabChange('quiz')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-yellow-400 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiFileList3Line className="w-4 h-4" />
            <span>1. Simulasi CAT & Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('dashboard')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-yellow-400 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiDashboardLine className="w-4 h-4" />
            <span>2. Ambang Batas & Analisis Hasil</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('bank')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'bank'
                ? 'bg-yellow-400 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiBookOpenLine className="w-4 h-4" />
            <span>3. Bank Pembahasan Lengkap</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('portal')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'portal'
                ? 'bg-yellow-400 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiGlobalLine className="w-4 h-4" />
            <span>4. Tautan Latihan Luar</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('materi')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'materi'
                ? 'bg-yellow-400 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiBookOpenLine className="w-4 h-4" />
            <span>5. Rangkuman Materi Wawasan</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('figural')}
            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 font-black text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'figural'
                ? 'bg-purple-300 text-slate-950 shadow-[3px_3px_0px_0px_#26324b] scale-105'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
            }`}
          >
            <RiShapesLine className="w-4 h-4" />
            <span>6. Figural TIU (10 SVG)</span>
          </button>
        </div>
      </div>

      {/* ================= SECTION 1: SIMULASI CAT & QUIZ ================= */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {/* Petunjuk Literatur & Rujukan Cepat */}
          <div className="bg-sky-50 border-2 border-slate-900 rounded-2xl p-4 shadow-[3px_3px_0px_0px_#26324b] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-yellow-400 border border-slate-900 rounded-xl text-slate-950 shrink-0 shadow-[1px_1px_0px_0px_#26324b]">
                <RiBookOpenLine className="w-5 h-5" />
              </span>
              <div className="text-xs font-bold text-slate-800 leading-snug">
                <span className="font-black text-slate-950">Navigasi Materi & Literatur:</span> Setiap nomor soal langsung mencantumkan <strong>Rujukan Resmi & Tautan Website</strong> di bawah opsi. Anda juga dapat membuka tab <strong className="text-indigo-900">3. Bank Pembahasan Lengkap</strong> (semua 110 soal) atau <strong className="text-indigo-900">5. Rangkuman Materi Wawasan</strong> (modul belajar & daftar pustaka).
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-900 text-xs font-black rounded-xl border border-slate-900 shadow-[1px_1px_0px_0px_#26324b] transition-all cursor-pointer"
              >
                Buka Bank Pembahasan
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('materi')}
                className="px-3 py-1.5 bg-yellow-300 hover:bg-yellow-400 text-slate-950 text-xs font-black rounded-xl border border-slate-900 shadow-[1px_1px_0px_0px_#26324b] transition-all cursor-pointer"
              >
                Buka Materi Lengkap
              </button>
            </div>
          </div>

          {/* Pilihan Paket Tryout (Paket A / B Acak / C Mini-Drill 30) */}
          <div className="bg-amber-50 border-2 border-slate-900 rounded-2xl p-4 shadow-[3px_3px_0px_0px_#26324b] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900">
              <RiShuffleLine className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Variasi Paket Tryout ({allQuestions.length} Soal Aktif):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'A' as const, label: 'Paket A: Standar (110 Soal)' },
                { id: 'B' as const, label: 'Paket B: Acak Baru (110 Soal)' },
                { id: 'C' as const, label: 'Paket C: Mini-Drill (30 Soal • 30 mnt)' }
              ].map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${
                    activePackage === pkg.id
                      ? 'bg-yellow-300 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pkg.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subtest Selector & Mode Control Bar */}
          <div className="bg-white border-[3px] border-slate-900 rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_0px_#26324b] flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <span className="text-xs font-black uppercase text-slate-700 mr-1">Filter Subtes:</span>
              <button
                type="button"
                onClick={() => handleSubtestFilterChange('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  filterSubtest === 'ALL'
                    ? 'bg-indigo-400 text-white shadow-[2px_2px_0px_0px_#26324b]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Semua (110)
              </button>
              <button
                type="button"
                onClick={() => handleSubtestFilterChange('TWK')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  filterSubtest === 'TWK'
                    ? 'bg-rose-400 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                TWK (30)
              </button>
              <button
                type="button"
                onClick={() => handleSubtestFilterChange('TIU')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  filterSubtest === 'TIU'
                    ? 'bg-sky-400 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                TIU (35)
              </button>
              <button
                type="button"
                onClick={() => handleSubtestFilterChange('TKP')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                  filterSubtest === 'TKP'
                    ? 'bg-amber-400 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                TKP (45)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              {/* Practice vs Exam Mode Switch */}
              <button
                type="button"
                onClick={handleToggleMode}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black border-2 border-slate-900 transition-all flex items-center gap-2 cursor-pointer ${
                  isPracticeMode
                    ? 'bg-emerald-300 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                    : 'bg-purple-300 text-slate-950 shadow-[2px_2px_0px_0px_#26324b]'
                }`}
              >
                <RiLightbulbFlashLine className="w-4 h-4" />
                <span>{isPracticeMode ? 'Mode Latihan (Bahas Langsung)' : 'Mode CAT Ujian (100 Menit)'}</span>
              </button>

              {!isPracticeMode && (
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b] ${
                  timerSeconds < 600 ? 'bg-rose-400 text-white animate-pulse' : 'bg-amber-300 text-slate-950'
                }`}>
                  <RiTimeLine className="w-4 h-4" />
                  <span>{formatTimer(timerSeconds)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Main Question + Navigator Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question Card (Left 3 Columns) */}
            <div className="lg:col-span-3 bg-white border-[3px] border-slate-900 rounded-3xl p-5 sm:p-7 shadow-[5px_5px_0px_0px_#26324b] flex flex-col justify-between min-h-[480px]">
              {currentQuestion ? (
                <div>
                  {/* Question Meta Header */}
                  <div className="flex flex-wrap justify-between items-center gap-2 pb-4 mb-5 border-b-2 border-slate-200">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 bg-yellow-300 text-slate-950 border-2 border-slate-900 rounded-xl text-xs font-black shadow-[1px_1px_0px_0px_#26324b]">
                        Soal #{currentQuestion.id}
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-xs font-black border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] ${
                        currentQuestion.subtest === 'TWK' ? 'bg-rose-200 text-rose-950' :
                        currentQuestion.subtest === 'TIU' ? 'bg-sky-200 text-sky-950' : 'bg-amber-200 text-amber-950'
                      }`}>
                        {currentQuestion.subtest} — {currentQuestion.topic}
                      </span>
                    </div>

                    <span className="text-xs font-black px-2.5 py-1 bg-slate-100 border border-slate-900 rounded-lg text-slate-700">
                      {currentQuestion.subtest === 'TKP' ? 'Skor Opsi: 1 s.d. 5' : 'Benar +5 | Salah 0'}
                    </span>
                  </div>

                  {/* Question Body Text */}
                  <div className="text-slate-900 font-bold leading-relaxed text-sm sm:text-base mb-6">
                    {currentQuestion.question}
                  </div>

                  {/* Options List */}
                  <div className="space-y-3 mb-6">
                    {currentQuestion.options.map((optStr) => {
                      const optLetter = optStr.trim().charAt(0);
                      const isSelected = userAnswers[currentQuestion.id] === optLetter;
                      const isKey = currentQuestion.key === optLetter;

                      let btnStyle = "border-2 border-slate-900 bg-white text-slate-800 hover:bg-slate-50 shadow-[2px_2px_0px_0px_#26324b]";
                      
                      if (isSelected) {
                        btnStyle = "border-2 border-slate-900 bg-yellow-300 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-yellow-400";
                      }

                      return (
                        <button
                          key={optLetter}
                          type="button"
                          onClick={() => handleSelectOption(currentQuestion.id, optLetter)}
                          className={`w-full text-left p-3.5 sm:p-4 rounded-2xl transition-all text-xs sm:text-sm flex items-start gap-3 cursor-pointer ${btnStyle}`}
                        >
                          <span className={`w-7 h-7 rounded-xl border-2 border-slate-900 flex items-center justify-center font-black text-xs shrink-0 shadow-[1px_1px_0px_0px_#26324b] ${
                            isSelected ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
                          }`}>
                            {optLetter}
                          </span>
                          <span className="flex-grow pt-0.5 font-medium leading-relaxed">
                            {optStr.substring(3)}
                          </span>

                          {/* TKP Points Badge in Study Mode */}
                          {isPracticeMode && isSelected && currentQuestion.subtest === 'TKP' && currentQuestion.scores && (
                            <span className={`ml-auto shrink-0 px-2.5 py-1 rounded-lg border border-slate-900 text-xs font-black shadow-[1px_1px_0px_0px_#26324b] ${
                              currentQuestion.scores[optLetter] === 5 
                                ? 'bg-emerald-400 text-slate-950' 
                                : 'bg-amber-200 text-slate-950'
                            }`}>
                              +{currentQuestion.scores[optLetter]} Poin
                            </span>
                          )}

                          {/* TWK/TIU Correct/Wrong Badge in Study Mode */}
                          {isPracticeMode && isSelected && currentQuestion.subtest !== 'TKP' && (
                            <span className={`ml-auto shrink-0 px-2 py-0.5 rounded-lg border border-slate-900 text-xs font-black shadow-[1px_1px_0px_0px_#26324b] ${
                              isKey ? 'bg-emerald-400 text-slate-950' : 'bg-rose-400 text-white'
                            }`}>
                              {isKey ? 'Tepat (+5)' : 'Salah (0)'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Always Visible Literature & Official Website Box */}
                  <div className="mt-5 p-4 bg-amber-50/90 border-2 border-slate-900 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-[3px_3px_0px_0px_#26324b]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <RiBookOpenLine className="w-4 h-4 text-indigo-700" />
                        <span>Rujukan & Literatur Resmi Soal #{currentQuestion.id}:</span>
                      </div>
                      <p className="text-xs font-bold text-slate-700">
                        {currentQuestion.referenceSource || (
                          currentQuestion.subtest === 'TWK'
                            ? 'UUD 1945, TAP MPR No. I/2003 & Modul Kebangsaan BPIP'
                            : currentQuestion.subtest === 'TIU'
                            ? 'Introduction to Logic (Irving M. Copi) & Standar Kisi-Kisi TIU BKN'
                            : 'UU No. 20/2023 (ASN) & KepmenPAN-RB No. 321/2024 (BerAKHLAK)'
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                      <a
                        href={currentQuestion.referenceUrl || (
                          currentQuestion.subtest === 'TWK'
                            ? 'https://bpip.go.id'
                            : currentQuestion.subtest === 'TIU'
                            ? 'https://bkn.go.id'
                            : 'https://jdih.menpan.go.id'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 rounded-xl border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b] transition-all cursor-pointer"
                      >
                        <span>Buka Website / Regulasi</span>
                        <RiExternalLinkLine className="w-3.5 h-3.5" />
                      </a>

                      {isPracticeMode && (
                        <button
                          type="button"
                          onClick={() => {
                            playClickSound();
                            setManualShowExplanation(prev => ({
                              ...prev,
                              [currentQuestion.id]: !prev[currentQuestion.id]
                            }));
                          }}
                          className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-900 rounded-xl border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b] transition-all cursor-pointer"
                        >
                          {(userAnswers[currentQuestion.id] || manualShowExplanation[currentQuestion.id])
                            ? 'Tutup Kunci Jawaban'
                            : 'Lihat Kunci & Pembahasan'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Immediate Explanation Accordion (Practice Mode or Manual Reveal) */}
                  {isPracticeMode && (userAnswers[currentQuestion.id] || manualShowExplanation[currentQuestion.id]) && (
                    <div className="mt-4 p-4 sm:p-5 bg-emerald-100/90 border-[3px] border-slate-900 rounded-2xl text-slate-900 text-xs sm:text-sm space-y-3 shadow-[3px_3px_0px_0px_#26324b]">
                      <div className="font-black flex items-center gap-2 text-emerald-950">
                        <RiLightbulbFlashLine className="w-5 h-5 text-emerald-700" />
                        <span>Kunci Jawaban &amp; Pembahasan:</span>
                        <span className="px-2.5 py-0.5 bg-emerald-300 border-2 border-slate-900 rounded-lg font-black text-slate-950">
                          {currentQuestion.key}
                        </span>
                      </div>
                      <p className="leading-relaxed font-medium text-slate-800">
                        {currentQuestion.explanation}
                      </p>

                      {/* Sumber Rujukan / Literatur Resmi */}
                      <div className="pt-2 border-t border-slate-900/20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-700">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-900 font-black text-[10px]">
                            Rujukan / Literatur
                          </span>
                          <span>
                            {currentQuestion.referenceSource || (
                              currentQuestion.subtest === 'TWK'
                                ? 'UUD 1945, TAP MPR No. I/2003 & Modul Kebangsaan BPIP'
                                : currentQuestion.subtest === 'TIU'
                                ? 'Introduction to Logic (Irving M. Copi) & Standar Kisi-Kisi TIU BKN'
                                : 'UU No. 20/2023 (ASN) & KepmenPAN-RB No. 321/2024 (BerAKHLAK)'
                            )}
                          </span>
                        </div>
                        <a
                          href={currentQuestion.referenceUrl || (
                            currentQuestion.subtest === 'TWK'
                              ? 'https://bpip.go.id'
                              : currentQuestion.subtest === 'TIU'
                              ? 'https://bkn.go.id'
                              : 'https://jdih.menpan.go.id'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-900 hover:underline font-black"
                        >
                          <span>Buka Website / Regulasi Resmi</span>
                          <RiExternalLinkLine className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 font-bold">
                  Pilih subtes atau mulai soal pertama.
                </div>
              )}

              {/* Question Navigation Controls */}
              <div className="pt-5 mt-6 border-t-2 border-slate-200 flex justify-between items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentQuizIndex === 0}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 border-2 border-slate-900 rounded-xl text-xs sm:text-sm font-black transition-all disabled:opacity-40 cursor-pointer shadow-[2px_2px_0px_0px_#26324b]"
                >
                  <RiArrowLeftLine className="inline w-4 h-4 mr-1" />
                  Sebelumnya
                </button>

                <span className="text-xs font-black text-slate-700">
                  Soal <strong>{currentQuizIndex + 1}</strong> dari <strong>{filteredQuizQuestions.length}</strong>
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentQuizIndex === filteredQuizQuestions.length - 1}
                  className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 border-2 border-slate-900 rounded-xl text-xs sm:text-sm font-black transition-all disabled:opacity-40 cursor-pointer shadow-[2px_2px_0px_0px_#26324b]"
                >
                  Berikutnya
                  <RiArrowRightLine className="inline w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* 110-Question Navigator Grid (Right 1 Column) */}
            <div className="bg-white border-[3px] border-slate-900 rounded-3xl p-5 shadow-[5px_5px_0px_0px_#26324b] space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center pb-2 border-b-2 border-slate-200 mb-3">
                  <h3 className="text-sm font-black text-slate-900">Navigasi Soal</h3>
                  <span className="text-[11px] font-bold text-slate-500">{filteredQuizQuestions.length} Soal</span>
                </div>

                {/* Grid Numbers */}
                <div className="grid grid-cols-5 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredQuizQuestions.map((q, idx) => {
                    const isCurrent = idx === currentQuizIndex;
                    const isAnswered = userAnswers[q.id] !== undefined;

                    let btnClass = "border border-slate-900 bg-slate-100 text-slate-700 hover:bg-slate-200";
                    if (isCurrent) {
                      btnClass = "border-2 border-slate-900 bg-yellow-400 text-slate-950 ring-2 ring-yellow-400 font-black shadow-[1px_1px_0px_0px_#26324b]";
                    } else if (isAnswered) {
                      btnClass = "border border-slate-900 bg-emerald-400 text-slate-950 font-bold";
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setCurrentQuizIndex(idx);
                        }}
                        className={`w-full aspect-square rounded-lg text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${btnClass}`}
                      >
                        {q.id}
                      </button>
                    );
                  })}
                </div>

                {/* Status Indicator Legend */}
                <div className="pt-3 mt-3 border-t-2 border-slate-100 space-y-1 text-[11px] font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-yellow-400 border border-slate-900"></span>
                    <span>Sedang Dibuka</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-emerald-400 border border-slate-900"></span>
                    <span>Sudah Dijawab ({answeredCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-400"></span>
                    <span>Belum Dijawab ({allQuestions.length - answeredCount})</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setActiveTab('dashboard');
                  }}
                  className="w-full py-2.5 bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] transition-all cursor-pointer"
                >
                  Selesaikan & Lihat Hasil
                </button>
                <button
                  type="button"
                  onClick={handleResetExam}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-900 transition-all cursor-pointer"
                >
                  Reset Jawaban
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SECTION 2: AMBANG BATAS & ANALISIS SKOR ================= */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Top Info Banner */}
          <div className="bg-indigo-900 text-white rounded-3xl p-6 sm:p-7 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] space-y-2">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-950 font-black text-xs rounded-full border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
              KEPUTUSAN MENPAN-RB NO. 321 TAHUN 2024
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Evaluasi Nilai Ambang Batas SKD (110 Soal CAT)
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed max-w-4xl">
              Peserta formasi umum wajib melampaui nilai ambang batas pada <strong>ketiga subtes secara bersamaan</strong>: TWK minimal 65 (dari maks 150), TIU minimal 80 (dari maks 175), dan TKP minimal 166 (dari maks 225). Nilai kumulatif maksimal adalah 550 poin.
            </p>
          </div>

          {/* 4 Score Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* TWK Card */}
            <div className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] ${
              scores.twkPass ? 'bg-emerald-50' : 'bg-white'
            }`}>
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">Skor TWK Anda</span>
              <div className="text-3xl font-black text-slate-900 mt-1">
                {scores.twk} <span className="text-xs font-bold text-slate-400">/ 150</span>
              </div>
              <div className={`mt-2 text-xs font-black flex items-center gap-1 ${
                scores.twkPass ? 'text-emerald-700' : 'text-rose-600'
              }`}>
                {scores.twkPass ? (
                  <>
                    <RiCheckFill className="w-4 h-4 text-emerald-600" />
                    Lulus Ambang Batas (≥65)
                  </>
                ) : (
                  <>
                    <RiAlertLine className="w-4 h-4 text-rose-500" />
                    Belum Lulus (Target: 65)
                  </>
                )}
              </div>
            </div>

            {/* TIU Card */}
            <div className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] ${
              scores.tiuPass ? 'bg-emerald-50' : 'bg-white'
            }`}>
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">Skor TIU Anda</span>
              <div className="text-3xl font-black text-slate-900 mt-1">
                {scores.tiu} <span className="text-xs font-bold text-slate-400">/ 175</span>
              </div>
              <div className={`mt-2 text-xs font-black flex items-center gap-1 ${
                scores.tiuPass ? 'text-emerald-700' : 'text-rose-600'
              }`}>
                {scores.tiuPass ? (
                  <>
                    <RiCheckFill className="w-4 h-4 text-emerald-600" />
                    Lulus Ambang Batas (≥80)
                  </>
                ) : (
                  <>
                    <RiAlertLine className="w-4 h-4 text-rose-500" />
                    Belum Lulus (Target: 80)
                  </>
                )}
              </div>
            </div>

            {/* TKP Card */}
            <div className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] ${
              scores.tkpPass ? 'bg-emerald-50' : 'bg-white'
            }`}>
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">Skor TKP Anda</span>
              <div className="text-3xl font-black text-slate-900 mt-1">
                {scores.tkp} <span className="text-xs font-bold text-slate-400">/ 225</span>
              </div>
              <div className={`mt-2 text-xs font-black flex items-center gap-1 ${
                scores.tkpPass ? 'text-emerald-700' : 'text-rose-600'
              }`}>
                {scores.tkpPass ? (
                  <>
                    <RiCheckFill className="w-4 h-4 text-emerald-600" />
                    Lulus Ambang Batas (≥166)
                  </>
                ) : (
                  <>
                    <RiAlertLine className="w-4 h-4 text-rose-500" />
                    Belum Lulus (Target: 166)
                  </>
                )}
              </div>
            </div>

            {/* Total Overall Status */}
            <div className={`p-5 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] ${
              scores.isPassed ? 'bg-emerald-300' : 'bg-yellow-200'
            }`}>
              <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">Status SKD 2026</span>
              <div className="text-xl sm:text-2xl font-black text-slate-950 mt-1">
                {scores.isPassed ? 'LULUS SKD 2026' : 'BELUM MEMENUHI'}
              </div>
              <div className="mt-2 text-xs font-black text-slate-900">
                Total Skor: {scores.total} / 550
              </div>
            </div>
          </div>

          {/* Visual Bar Comparison Chart & Official Reference Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pure Neo-Brutalist Visual Progress Comparison */}
            <div className="bg-white border-[3px] border-slate-900 rounded-3xl p-6 shadow-[5px_5px_0px_0px_#26324b] space-y-5">
              <div>
                <h4 className="text-base font-black text-slate-900">
                  Grafik Perolehan Skor vs Ambang Batas Resmi
                </h4>
                <p className="text-xs font-medium text-slate-600 mt-1">
                  Evaluasi aktual capaian poin Anda dibandingkan batas kelulusan nasional KepmenPANRB No. 321/2024.
                </p>
              </div>

              {/* TWK Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-black text-slate-900">
                  <span>TWK: {scores.twk} Poin (Target: 65)</span>
                  <span className={scores.twkPass ? 'text-emerald-700' : 'text-slate-600'}>
                    {Math.round((scores.twk / 150) * 100)}% dari Maks (150)
                  </span>
                </div>
                <div className="h-6 w-full bg-slate-100 border-2 border-slate-900 rounded-xl overflow-hidden relative shadow-[2px_2px_0px_0px_#26324b]">
                  {/* Passing Grade Target Line at 65/150 = 43.3% */}
                  <div 
                    style={{ left: '43.3%' }} 
                    className="absolute top-0 bottom-0 w-[2px] bg-slate-900 z-10 border-r border-dashed border-white"
                    title="Batas Minimal: 65 Poin"
                  />
                  <div
                    style={{ width: `${Math.min(100, (scores.twk / 150) * 100)}%` }}
                    className={`h-full transition-all duration-500 ${
                      scores.twkPass ? 'bg-rose-400' : 'bg-rose-300'
                    }`}
                  />
                </div>
              </div>

              {/* TIU Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-black text-slate-900">
                  <span>TIU: {scores.tiu} Poin (Target: 80)</span>
                  <span className={scores.tiuPass ? 'text-emerald-700' : 'text-slate-600'}>
                    {Math.round((scores.tiu / 175) * 100)}% dari Maks (175)
                  </span>
                </div>
                <div className="h-6 w-full bg-slate-100 border-2 border-slate-900 rounded-xl overflow-hidden relative shadow-[2px_2px_0px_0px_#26324b]">
                  {/* Passing Grade Target Line at 80/175 = 45.7% */}
                  <div 
                    style={{ left: '45.7%' }} 
                    className="absolute top-0 bottom-0 w-[2px] bg-slate-900 z-10 border-r border-dashed border-white"
                    title="Batas Minimal: 80 Poin"
                  />
                  <div
                    style={{ width: `${Math.min(100, (scores.tiu / 175) * 100)}%` }}
                    className={`h-full transition-all duration-500 ${
                      scores.tiuPass ? 'bg-sky-400' : 'bg-sky-300'
                    }`}
                  />
                </div>
              </div>

              {/* TKP Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-black text-slate-900">
                  <span>TKP: {scores.tkp} Poin (Target: 166)</span>
                  <span className={scores.tkpPass ? 'text-emerald-700' : 'text-slate-600'}>
                    {Math.round((scores.tkp / 225) * 100)}% dari Maks (225)
                  </span>
                </div>
                <div className="h-6 w-full bg-slate-100 border-2 border-slate-900 rounded-xl overflow-hidden relative shadow-[2px_2px_0px_0px_#26324b]">
                  {/* Passing Grade Target Line at 166/225 = 73.7% */}
                  <div 
                    style={{ left: '73.7%' }} 
                    className="absolute top-0 bottom-0 w-[2px] bg-slate-900 z-10 border-r border-dashed border-white"
                    title="Batas Minimal: 166 Poin"
                  />
                  <div
                    style={{ width: `${Math.min(100, (scores.tkp / 225) * 100)}%` }}
                    className={`h-full transition-all duration-500 ${
                      scores.tkpPass ? 'bg-amber-400' : 'bg-amber-300'
                    }`}
                  />
                </div>
              </div>

              <div className="p-3 bg-yellow-100 border border-slate-900 rounded-xl text-xs font-medium text-slate-800 leading-relaxed">
                <strong>Garis Tegak Vertikal</strong> menunjukkan batas nilai ambang batas minimal kelulusan. Bar berwarna harus melampaui garis tersebut pada ketiga subtes.
              </div>
            </div>

            {/* Official Passing Grade Table by Formasi */}
            <div className="bg-white border-[3px] border-slate-900 rounded-3xl p-6 shadow-[5px_5px_0px_0px_#26324b] space-y-4">
              <div>
                <h4 className="text-base font-black text-slate-900">
                  Tabel Ambang Batas Jalur Formasi CPNS 2026
                </h4>
                <p className="text-xs font-medium text-slate-600 mt-1">
                  Ketentuan resmi penetapan nilai ambang batas berdasarkan KepmenPANRB No. 321/2024.
                </p>
              </div>

              <div className="overflow-x-auto border-2 border-slate-900 rounded-2xl shadow-[2px_2px_0px_0px_#26324b]">
                <table className="w-full text-xs text-left text-slate-700">
                  <thead className="bg-slate-900 text-white font-black uppercase border-b-2 border-slate-900">
                    <tr>
                      <th className="p-3">Kategori Formasi</th>
                      <th className="p-3 text-center">TWK</th>
                      <th className="p-3 text-center">TIU</th>
                      <th className="p-3 text-center">TKP</th>
                      <th className="p-3 text-center">Kumulatif</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-bold bg-white">
                    {formasiPassingGradeList.map((row, idx) => (
                      <tr key={idx} className={idx === 0 ? 'bg-yellow-50' : ''}>
                        <td className="p-3 font-black text-slate-900">{row.category}</td>
                        <td className="p-3 text-center">{row.twk}</td>
                        <td className="p-3 text-center">{row.tiu}</td>
                        <td className="p-3 text-center">{row.tkp}</td>
                        <td className="p-3 text-center font-black text-indigo-700">{row.cumulative}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SECTION 3: BANK PEMBAHASAN LENGKAP ================= */}
      {activeTab === 'bank' && (
        <div className="space-y-6">
          {/* Search & Subtest Filter Bar */}
          <div className="bg-white border-[3px] border-slate-900 rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_0px_#26324b] flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:w-96">
              <input
                type="text"
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder="Cari materi, kata kunci, atau teks soal..."
                className="w-full pl-10 pr-4 py-2.5 border-2 border-slate-900 rounded-xl text-xs sm:text-sm font-bold placeholder:font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[2px_2px_0px_0px_#26324b]"
              />
              <RiSearchLine className="absolute left-3.5 top-3 w-4 h-4 text-slate-600" />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={bankSubtestFilter}
                onChange={(e) => setBankSubtestFilter(e.target.value as CPNSSubtest | 'ALL')}
                className="w-full sm:w-auto px-4 py-2.5 border-2 border-slate-900 rounded-xl text-xs sm:text-sm bg-white font-black text-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer focus:outline-none"
              >
                <option value="ALL">Semua Subtes (110 Soal)</option>
                <option value="TWK">TWK (30 Soal)</option>
                <option value="TIU">TIU (35 Soal)</option>
                <option value="TKP">TKP (45 Soal)</option>
              </select>
            </div>
          </div>

          {/* Bank Questions List */}
          <div className="space-y-4">
            {filteredBankQuestions.length === 0 ? (
              <div className="bg-white border-[3px] border-slate-900 rounded-2xl p-8 text-center text-slate-500 font-bold shadow-[4px_4px_0px_0px_#26324b]">
                Tidak ada soal yang sesuai dengan kata kunci pencarian Anda.
              </div>
            ) : (
              filteredBankQuestions.map((q) => (
                <div
                  key={q.id}
                  className="bg-white border-[3px] border-slate-900 rounded-2xl p-5 sm:p-6 shadow-[4px_4px_0px_0px_#26324b] space-y-3"
                >
                  <div className="flex flex-wrap justify-between items-center gap-2 border-b-2 border-slate-100 pb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 bg-yellow-300 text-slate-950 text-xs font-black rounded-lg border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                        Soal #{q.id}
                      </span>
                      <span className={`px-2.5 py-0.5 text-xs font-black rounded-lg border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] ${
                        q.subtest === 'TWK' ? 'bg-rose-200 text-rose-950' :
                        q.subtest === 'TIU' ? 'bg-sky-200 text-sky-950' : 'bg-amber-200 text-amber-950'
                      }`}>
                        {q.subtest} — {q.topic}
                      </span>
                    </div>

                    <span className="text-xs font-black text-slate-950 bg-emerald-300 px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                      Kunci: {q.key}
                    </span>
                  </div>

                  <p className="text-slate-900 text-xs sm:text-sm font-bold leading-relaxed">
                    {q.question}
                  </p>

                  <ul className="space-y-1.5 pl-1">
                    {q.options.map((opt) => (
                      <li key={opt} className="text-xs text-slate-700 font-medium">
                        {opt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 p-3.5 bg-slate-100 border-2 border-slate-900 rounded-xl text-xs text-slate-800 leading-relaxed shadow-[1px_1px_0px_0px_#26324b] space-y-2">
                    <div>
                      <strong className="text-slate-950 font-black flex items-center gap-1.5 mb-1">
                        <RiLightbulbFlashLine className="w-4 h-4 text-amber-700" />
                        <span>Pembahasan Lengkap:</span>
                      </strong>
                      <p className="font-medium text-slate-800">{q.explanation}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-900 font-black text-[10px]">
                          Sumber Rujukan
                        </span>
                        <span>
                          {q.referenceSource || (
                            q.subtest === 'TWK'
                              ? 'UUD 1945, TAP MPR No. I/2003 & Modul Kebangsaan BPIP'
                              : q.subtest === 'TIU'
                              ? 'Introduction to Logic (Irving M. Copi) & Standar Kisi-Kisi TIU BKN'
                              : 'UU No. 20/2023 (ASN) & KepmenPAN-RB No. 321/2024 (BerAKHLAK)'
                          )}
                        </span>
                      </div>
                      <a
                        href={q.referenceUrl || (
                          q.subtest === 'TWK'
                            ? 'https://bpip.go.id'
                            : q.subtest === 'TIU'
                            ? 'https://bkn.go.id'
                            : 'https://jdih.menpan.go.id'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-800 hover:underline font-black"
                      >
                        <span>Buka Website Resmi</span>
                        <RiExternalLinkLine className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ================= SECTION 4: TAUTAN LATIHAN LUAR ================= */}
      {activeTab === 'portal' && (
        <div className="space-y-6">
          <div className="bg-slate-900 text-white border-[3px] border-slate-900 rounded-3xl p-6 sm:p-7 shadow-[5px_5px_0px_0px_#26324b] space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Kumpulan Link Latihan Tambahan
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed max-w-3xl">
              Beberapa situs latihan luar yang biasa kita pakai buat latihan tambahan dengan teman-teman, terutama untuk soal figural (gambar matriks, serial) dan variasi soal lainnya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tryoutPortals.map((portal) => (
              <div
                key={portal.id}
                className="bg-white border-[3px] border-slate-900 rounded-3xl p-6 shadow-[5px_5px_0px_0px_#26324b] flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`px-2.5 py-0.5 text-xs font-black rounded-lg border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] ${portal.badgeColor}`}>
                      {portal.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{portal.subBadge}</span>
                  </div>
                  <h4 className="font-black text-slate-900 text-base">{portal.name}</h4>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    {portal.description}
                  </p>
                </div>

                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 rounded-xl border-2 border-slate-900 text-xs font-black shadow-[3px_3px_0px_0px_#26324b] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Buka Website</span>
                  <RiExternalLinkLine className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= SECTION 5: RANGKUMAN MATERI WAWASAN ================= */}
      {activeTab === 'materi' && (
        <div className="space-y-6">
          <StudyEncyclopediaHub scope="cpns" />
        </div>
      )}

      {/* ================= SECTION 6: LATIHAN FIGURAL TIU (SVG) ================= */}
      {activeTab === 'figural' && (
        <div className="space-y-6">
          <FiguralSVGQuiz />
        </div>
      )}
    </section>
  );
}
