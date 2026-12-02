"use client";

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LandingPerkenalan } from '@/components/home/LandingPerkenalan';
import { FloatingNotesButton } from '@/components/notes/FloatingNotesButton';
import { languageTracks } from '@/data/languages';
import { QuizCategory } from '@/types/quiz';

const ModuleLoadingCard = () => (
  <div className="card-pop p-8 bg-white text-center space-y-2 animate-pulse">
    <div className="w-10 h-10 rounded-xl bg-yellow-300 border-2 border-slate-900 mx-auto" />
    <p className="text-xs font-black text-slate-700">Memuat modul belajar...</p>
  </div>
);

const TenseMatrixBuilder = dynamic(
  () => import('@/components/tenses/TenseMatrixBuilder').then((m) => m.TenseMatrixBuilder),
  { loading: () => <ModuleLoadingCard /> }
);
const TimelineComparison = dynamic(
  () => import('@/components/tenses/TimelineComparison').then((m) => m.TimelineComparison),
  { loading: () => <ModuleLoadingCard /> }
);
const MasterTenseTable = dynamic(
  () => import('@/components/tenses/MasterTenseTable').then((m) => m.MasterTenseTable),
  { loading: () => <ModuleLoadingCard /> }
);
const VerbalVsNominalHub = dynamic(
  () => import('@/components/rules/VerbalVsNominalHub').then((m) => m.VerbalVsNominalHub),
  { loading: () => <ModuleLoadingCard /> }
);
const AdvancedGrammarHub = dynamic(
  () => import('@/components/grammar/AdvancedGrammarHub').then((m) => m.AdvancedGrammarHub),
  { loading: () => <ModuleLoadingCard /> }
);
const MnemonicCards = dynamic(
  () => import('@/components/rules/MnemonicCards').then((m) => m.MnemonicCards),
  { loading: () => <ModuleLoadingCard /> }
);
const QuickFlashcards = dynamic(
  () => import('@/components/flashcards/QuickFlashcards').then((m) => m.QuickFlashcards),
  { loading: () => <ModuleLoadingCard /> }
);
const UnifiedPracticeHub = dynamic(
  () => import('@/components/quiz/UnifiedPracticeHub').then((m) => m.UnifiedPracticeHub),
  { loading: () => <ModuleLoadingCard /> }
);
const CPNSSimulationHub = dynamic(
  () => import('@/components/cpns/CPNSSimulationHub').then((m) => m.CPNSSimulationHub),
  { loading: () => <ModuleLoadingCard /> }
);
const UpcomingLanguageView = dynamic(
  () => import('@/components/language/UpcomingLanguageView').then((m) => m.UpcomingLanguageView),
  { loading: () => <ModuleLoadingCard /> }
);
const UserNotesModal = dynamic(
  () => import('@/components/notes/UserNotesModal').then((m) => m.UserNotesModal)
);
const ExternalResourcesHub = dynamic(
  () => import('@/components/resources/ExternalResourcesHub').then((m) => m.ExternalResourcesHub),
  { loading: () => <ModuleLoadingCard /> }
);
const StudyEncyclopediaHub = dynamic(
  () => import('@/components/materials/StudyEncyclopediaHub').then((m) => m.StudyEncyclopediaHub),
  { loading: () => <ModuleLoadingCard /> }
);
const IELTSMasteryHub = dynamic(
  () => import('@/components/ielts/IELTSMasteryHub').then((m) => m.IELTSMasteryHub),
  { loading: () => <ModuleLoadingCard /> }
);

import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiFileList3Line,
  RiBookOpenLine,
  RiTimeLine,
  RiLayoutGridLine,
  RiSparklingFill,
  RiArticleLine
} from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

type LearningChapter = 'tenses' | 'grammar' | 'memory' | 'reading';
type LearningLessonId =
  | 'tenses-matrix'
  | 'tenses-timeline'
  | 'tenses-table'
  | 'grammar-verbal'
  | 'grammar-37'
  | 'memory-mnemonics'
  | 'memory-flashcards'
  | 'reading-awl'
  | 'reading-ielts'
  | 'reading-resources';

interface LearningLesson {
  id: LearningLessonId;
  chapter: LearningChapter;
  stepCode: string;
  label: string;
}

const LEARNING_CHAPTERS: {
  id: LearningChapter;
  badge: string;
  title: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'tenses', badge: 'Bab 1', title: '16 Tenses & Waktu', color: 'bg-yellow-300', icon: RiTimeLine },
  { id: 'grammar', badge: 'Bab 2', title: '37 Topik Grammar', color: 'bg-sky-200', icon: RiLayoutGridLine },
  { id: 'memory', badge: 'Bab 3', title: 'Hafalan Cepat', color: 'bg-pink-200', icon: RiSparklingFill },
  { id: 'reading', badge: 'Bab 4', title: 'Reading, IELTS & Web', color: 'bg-amber-200', icon: RiArticleLine }
];

const LEARNING_LESSONS: LearningLesson[] = [
  { id: 'tenses-matrix', chapter: 'tenses', stepCode: '1.1', label: 'Perakit Rumus 4×4' },
  { id: 'tenses-timeline', chapter: 'tenses', stepCode: '1.2', label: 'Garis Waktu Pembeda' },
  { id: 'tenses-table', chapter: 'tenses', stepCode: '1.3', label: 'Tabel Lengkap 16 Tenses' },
  { id: 'grammar-verbal', chapter: 'grammar', stepCode: '2.1', label: 'Verbal vs. Nominal (ANA)' },
  { id: 'grammar-37', chapter: 'grammar', stepCode: '2.2', label: '10 Panduan 37 Topik Grammar' },
  { id: 'memory-mnemonics', chapter: 'memory', stepCode: '3.1', label: '6 Jembatan Keledai' },
  { id: 'memory-flashcards', chapter: 'memory', stepCode: '3.2', label: 'Kartu Flashcards' },
  { id: 'reading-awl', chapter: 'reading', stepCode: '4.1', label: 'Strategi Reading & 50 AWL' },
  { id: 'reading-ielts', chapter: 'reading', stepCode: '4.2', label: 'IELTS Writing, T/F/NG & Speaking' },
  { id: 'reading-resources', chapter: 'reading', stepCode: '4.3', label: 'Referensi Web Inggris Gratis' }
];

export default function HomePage() {
  const [viewMode, setViewMode] = useState<'landing' | 'learn' | 'cpns'>('landing');
  const [currentLanguageId, setCurrentLanguageId] = useState('en');
  const [activeCategoryTab, setActiveCategoryTab] = useState<'learning' | 'exams'>('learning');
  const [activeLessonId, setActiveLessonId] = useState<LearningLessonId>('tenses-matrix');
  const [requestedQuizCategory, setRequestedQuizCategory] = useState<{ category: QuizCategory; nonce: number } | null>(null);
  const [notesModalOpen, setNotesModalOpen] = useState(false);

  // Sync URL query params (?mode=learn&lang=en&tab=learning|exams or ?mode=cpns)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyUrlState = () => {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get('mode');
      const lang = params.get('lang');
      const tab = params.get('tab');

      if (mode === 'cpns') {
        setViewMode('cpns');
      } else if (mode === 'learn') {
        setViewMode('learn');
        if (lang && languageTracks.some((t) => t.id === lang)) {
          setCurrentLanguageId(lang);
        } else {
          setCurrentLanguageId('en');
        }
        setActiveCategoryTab(tab === 'exams' ? 'exams' : 'learning');
      } else {
        setViewMode('landing');
      }
    };

    applyUrlState();
    window.addEventListener('popstate', applyUrlState);
    return () => window.removeEventListener('popstate', applyUrlState);
  }, []);

  const handleEnterLearn = (languageId: string = 'en', tab: 'learning' | 'exams' = 'learning') => {
    playClickSound();
    setCurrentLanguageId(languageId);
    setActiveCategoryTab(tab);
    setViewMode('learn');
    if (typeof window !== 'undefined') {
      const url = languageId === 'en' ? `?mode=learn&lang=en&tab=${tab}` : `?mode=learn&lang=${languageId}`;
      window.history.pushState(null, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSwitchLearnTab = (tab: 'learning' | 'exams', quizCat?: QuizCategory) => {
    playClickSound();
    setCurrentLanguageId('en');
    setActiveCategoryTab(tab);
    setViewMode('learn');
    if (quizCat) {
      setRequestedQuizCategory({ category: quizCat, nonce: Date.now() });
    }
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `?mode=learn&lang=en&tab=${tab}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnterCPNS = () => {
    playClickSound();
    setViewMode('cpns');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '?mode=cpns');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateHome = () => {
    playClickSound();
    setViewMode('landing');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (chapter: LearningChapter) => {
    playClickSound();
    const firstLesson = LEARNING_LESSONS.find((l) => l.chapter === chapter);
    if (firstLesson) setActiveLessonId(firstLesson.id);
  };

  const handleSelectLesson = (lessonId: LearningLessonId, scrollTop = false) => {
    playClickSound();
    setActiveLessonId(lessonId);
    if (scrollTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectedTrack = languageTracks.find((t) => t.id === currentLanguageId) || languageTracks[0];

  const activeLessonIndex = LEARNING_LESSONS.findIndex((l) => l.id === activeLessonId);
  const activeLesson = LEARNING_LESSONS[activeLessonIndex] || LEARNING_LESSONS[0];
  const chapterLessons = LEARNING_LESSONS.filter((l) => l.chapter === activeLesson.chapter);
  const prevLesson = activeLessonIndex > 0 ? LEARNING_LESSONS[activeLessonIndex - 1] : null;
  const nextLesson = activeLessonIndex < LEARNING_LESSONS.length - 1 ? LEARNING_LESSONS[activeLessonIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans leading-relaxed flex flex-col selection:bg-pink-400 selection:text-slate-900">
      {/* Global Clean Pop Header */}
      <Header
        currentView={viewMode}
        onNavigateHome={handleNavigateHome}
        onEnterLearn={handleEnterLearn}
        onEnterCPNS={handleEnterCPNS}
        currentLanguageId={currentLanguageId}
        onSelectLanguage={(id) => {
          handleEnterLearn(id, activeCategoryTab);
        }}
        activeCategoryTab={activeCategoryTab}
        onSelectCategoryTab={(tab) => handleSwitchLearnTab(tab)}
      />

      {/* Main Container */}
      <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8 flex-1">
        {/* ============================================================== */}
        {/* HALAMAN 1: BERANDA (RINGKAS & 3 LANGKAH JELAS)                 */}
        {/* ============================================================== */}
        {viewMode === 'landing' ? (
          <LandingPerkenalan
            onSelectLanguageAndEnter={(langId, tab = 'learning') => handleEnterLearn(langId, tab)}
            onEnterCPNS={handleEnterCPNS}
          />
        ) : viewMode === 'cpns' ? (
          /* ============================================================ */
          /* HALAMAN 2: PORTAL KHUSUS SKD CPNS 2026                       */
          /* ============================================================ */
          <div className="space-y-8 animate-fadeIn">
            <CPNSSimulationHub />
          </div>
        ) : currentLanguageId !== 'en' ? (
          /* ============================================================ */
          /* HALAMAN BAHASA EKSPANSI (JEPANG / KOREA / JERMAN)            */
          /* ============================================================ */
          <UpcomingLanguageView
            track={selectedTrack}
            onBackToEnglish={() => handleEnterLearn('en', 'learning')}
          />
        ) : activeCategoryTab === 'learning' ? (
          /* ============================================================ */
          /* HALAMAN 3: MATERI BAHASA INGGRIS (1 MODUL PER LAYAR, RUNTUT) */
          /* ============================================================ */
          <div className="space-y-6 animate-fadeIn">
            {/* Stepper Navigasi Bab & Sub-Materi */}
            <section className="card-pop p-5 sm:p-6 bg-white space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black px-3 py-0.5 rounded-xl bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                      Materi Bahasa Inggris
                    </span>
                    <span className="text-xs font-black text-slate-700 bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-xl">
                      Langkah {activeLessonIndex + 1} dari {LEARNING_LESSONS.length}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                    {activeLesson.stepCode} — {activeLesson.label}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => handleSwitchLearnTab('exams', 'toefl_structure')}
                  className="btn-pop px-4 py-2.5 rounded-xl bg-pink-400 hover:bg-pink-500 text-white text-xs font-black transition shrink-0 flex items-center justify-center gap-1.5 cursor-pointer border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]"
                >
                  <RiFileList3Line className="w-4 h-4" />
                  <span>Pindah ke Bank Soal (539)</span>
                </button>
              </div>

              {/* Bar Progres Alur Materi */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full border-2 border-slate-900 overflow-hidden">
                <div
                  className="h-full bg-yellow-400 transition-all duration-300"
                  style={{ width: `${Math.round(((activeLessonIndex + 1) / LEARNING_LESSONS.length) * 100)}%` }}
                />
              </div>

              {/* Baris 1: Pilih Bab (1 -> 2 -> 3 -> 4) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {LEARNING_CHAPTERS.map((ch) => {
                  const isActive = activeLesson.chapter === ch.id;
                  const Icon = ch.icon;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSelectChapter(ch.id)}
                      className={`px-3.5 py-2.5 rounded-xl border-2 border-slate-900 text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        isActive
                          ? `${ch.color} shadow-[3px_3px_0px_0px_#26324b] font-black`
                          : 'bg-slate-50 hover:bg-white text-slate-700 font-bold shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-slate-900 shrink-0" />
                      <div className="min-w-0">
                        <span className="text-[10px] font-black uppercase text-slate-700 block leading-none">
                          {ch.badge}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-slate-900 truncate block">
                          {ch.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Baris 2: Sub-Materi dalam Bab Aktif (Hanya 1 modul tampil di bawah) */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t-2 border-slate-100">
                <span className="text-[11px] font-black uppercase text-slate-500 mr-1">
                  Sub-Materi:
                </span>
                {chapterLessons.map((lesson) => {
                  const isCurrent = lesson.id === activeLesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id)}
                      className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black transition cursor-pointer ${
                        isCurrent
                          ? 'bg-slate-900 text-white shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {lesson.stepCode} {lesson.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Konten Fokus: Hanya 1 Modul Aktif per Layar */}
            <div className="animate-fadeIn">
              {activeLesson.id === 'tenses-matrix' && <TenseMatrixBuilder />}
              {activeLesson.id === 'tenses-timeline' && <TimelineComparison />}
              {activeLesson.id === 'tenses-table' && <MasterTenseTable />}
              {activeLesson.id === 'grammar-verbal' && <VerbalVsNominalHub />}
              {activeLesson.id === 'grammar-37' && <AdvancedGrammarHub />}
              {activeLesson.id === 'memory-mnemonics' && <MnemonicCards />}
              {activeLesson.id === 'memory-flashcards' && <QuickFlashcards />}
              {activeLesson.id === 'reading-awl' && <StudyEncyclopediaHub scope="english" />}
              {activeLesson.id === 'reading-ielts' && <IELTSMasteryHub />}
              {activeLesson.id === 'reading-resources' && <ExternalResourcesHub scope="english" />}
            </div>

            {/* Navigasi Urutan Bawah: Sebelumnya <-> Berikutnya / Mulai Soal */}
            <div className="card-pop p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-3">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(prevLesson.id, true)}
                  className="btn-pop px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-xs sm:text-sm font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer flex items-center gap-1.5"
                >
                  <RiArrowLeftLine className="w-4 h-4" />
                  <span>{prevLesson.stepCode} {prevLesson.label}</span>
                </button>
              ) : (
                <span className="text-xs font-bold text-slate-500">
                  Awal materi Bahasa Inggris (Langkah 1/{LEARNING_LESSONS.length})
                </span>
              )}

              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(nextLesson.id, true)}
                  className="btn-pop px-5 py-2.5 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-slate-900 text-xs sm:text-sm font-black border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] cursor-pointer flex items-center gap-1.5"
                >
                  <span>Lanjut: {nextLesson.stepCode} {nextLesson.label}</span>
                  <RiArrowRightLine className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSwitchLearnTab('exams', 'toefl_structure')}
                  className="btn-pop px-5 py-2.5 rounded-xl bg-pink-400 hover:bg-pink-500 text-white text-xs sm:text-sm font-black border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] cursor-pointer flex items-center gap-1.5"
                >
                  <RiFileList3Line className="w-4 h-4" />
                  <span>Selesai Materi! Mulai Bank Soal (539)</span>
                  <RiArrowRightLine className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* ============================================================ */
          /* HALAMAN 4: KHUSUS BANK SOAL & SIMULASI INGGRIS (509 SOAL)    */
          /* ============================================================ */
          <div className="space-y-6 animate-fadeIn">
            <section className="card-pop p-5 sm:p-6 bg-pink-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider px-3 py-0.5 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                    Halaman Latihan Soal
                  </span>
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-lg bg-purple-300 text-slate-950 border border-slate-900">
                    TOEFL Structure: 209 Soal (37 Topik)
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Bank 539 Soal Bahasa Inggris, TOEFL ITP &amp; BUMN AKHLAK
                </h1>
              </div>

              <button
                type="button"
                onClick={() => handleSwitchLearnTab('learning')}
                className="btn-pop px-4 py-2.5 rounded-xl bg-white hover:bg-yellow-100 text-slate-900 text-xs font-black transition shrink-0 flex items-center justify-center gap-1.5 cursor-pointer border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]"
              >
                <RiBookOpenLine className="w-4 h-4" />
                <span>Kembali ke Halaman Materi</span>
              </button>
            </section>

            <UnifiedPracticeHub
              onOpenCPNSSimulation={handleEnterCPNS}
              requestedCategory={requestedQuizCategory}
            />
          </div>
        )}
      </main>

      {/* Global Clean Pop Footer */}
      <Footer />

      {/* Floating Notes Trigger Button (Tersedia di Semua Halaman) */}
      <FloatingNotesButton onOpenNotes={() => setNotesModalOpen(true)} />

      {/* User Notes Modal (Saved in localStorage) */}
      <UserNotesModal
        isOpen={notesModalOpen}
        onClose={() => setNotesModalOpen(false)}
      />
    </div>
  );
}
