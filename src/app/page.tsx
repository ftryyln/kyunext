"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LandingPerkenalan } from '@/components/home/LandingPerkenalan';
import { TenseMatrixBuilder } from '@/components/tenses/TenseMatrixBuilder';
import { TimelineComparison } from '@/components/tenses/TimelineComparison';
import { MasterTenseTable } from '@/components/tenses/MasterTenseTable';
import { VerbalVsNominalHub } from '@/components/rules/VerbalVsNominalHub';
import { AdvancedGrammarHub } from '@/components/grammar/AdvancedGrammarHub';
import { MnemonicCards } from '@/components/rules/MnemonicCards';
import { QuickFlashcards } from '@/components/flashcards/QuickFlashcards';
import { UnifiedPracticeHub } from '@/components/quiz/UnifiedPracticeHub';
import { CPNSSimulationHub } from '@/components/cpns/CPNSSimulationHub';
import { UpcomingLanguageView } from '@/components/language/UpcomingLanguageView';
import { UserNotesModal } from '@/components/notes/UserNotesModal';
import { FloatingNotesButton } from '@/components/notes/FloatingNotesButton';
import { UserNotesSection } from '@/components/notes/UserNotesSection';
import { ExternalResourcesHub } from '@/components/resources/ExternalResourcesHub';
import { StudyEncyclopediaHub } from '@/components/materials/StudyEncyclopediaHub';
import { languageTracks } from '@/data/languages';

import { 
  RiArrowRightLine,
  RiArrowLeftLine,
  RiFileList3Line,
  RiBookOpenLine,
  RiGridLine,
  RiGlobalLine,
  RiSparklingFill,
  RiCheckDoubleFill,
  RiCompass3Fill,
  RiLightbulbFlashLine
} from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

export default function HomePage() {
  const [viewMode, setViewMode] = useState<'landing' | 'learn' | 'cpns'>('landing');
  const [currentLanguageId, setCurrentLanguageId] = useState('en');
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'learning' | 'exams'>('all');
  const [notesModalOpen, setNotesModalOpen] = useState(false);

  // Handle URL history state & deep link navigation
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const mode = params.get('mode');
      const lang = params.get('lang');
      if (mode === 'cpns') {
        setViewMode('cpns');
      } else if (mode === 'learn') {
        setViewMode('learn');
        if (lang && languageTracks.some(t => t.id === lang)) {
          setCurrentLanguageId(lang);
        }
      }

      const handlePopState = () => {
        const p = new URLSearchParams(window.location.search);
        const m = p.get('mode');
        if (m === 'cpns') {
          setViewMode('cpns');
        } else if (m === 'learn') {
          setViewMode('learn');
          const l = p.get('lang');
          if (l) setCurrentLanguageId(l);
        } else {
          setViewMode('landing');
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => window.removeEventListener('popstate', handlePopState);
    }
  }, []);

  const handleEnterLearn = (languageId: string = 'en') => {
    playClickSound();
    setCurrentLanguageId(languageId);
    setViewMode('learn');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `?mode=learn&lang=${languageId}`);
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

  const scrollTo = (id: string, tab?: 'all' | 'learning' | 'exams') => {
    playClickSound();

    if (currentLanguageId !== 'en') {
      setCurrentLanguageId('en');
    }

    if (tab) {
      setActiveCategoryTab(tab);
    } else {
      if (id === 'latihan-soal' && activeCategoryTab === 'learning') {
        setActiveCategoryTab('all');
      } else if (id !== 'latihan-soal' && activeCategoryTab === 'exams') {
        setActiveCategoryTab('all');
      }
    }

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const selectedTrack = languageTracks.find(t => t.id === currentLanguageId) || languageTracks[0];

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
          setCurrentLanguageId(id);
          if (viewMode === 'landing') {
            handleEnterLearn(id);
          }
        }}
        activeCategoryTab={activeCategoryTab}
        onSelectCategoryTab={setActiveCategoryTab}
      />

      {/* Main Container */}
      <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-12 sm:space-y-16 flex-1">
        
        {/* ============================================================== */}
        {/* TAMPILAN 1: HALAMAN DEPAN PERKENALAN (LANDING VIEW)             */}
        {/* ============================================================== */}
        {viewMode === 'landing' ? (
          <LandingPerkenalan 
            onSelectLanguageAndEnter={handleEnterLearn} 
            onEnterCPNS={handleEnterCPNS}
          />
        ) : viewMode === 'cpns' ? (
          /* ============================================================ */
          /* TAMPILAN 3: PORTAL KHUSUS SKD CPNS 2026 (TERPISAH DARI INGGRIS) */
          /* ============================================================ */
          <div className="space-y-8 animate-fadeIn">
            <CPNSSimulationHub />
          </div>
        ) : (
          /* ============================================================ */
          /* TAMPILAN 2: RUANG PEMBELAJARAN & LATIHAN (LEARNING VIEW)     */
          /* ============================================================ */
          <div className="space-y-10 sm:space-y-14">
            
            {/* Header Ruang Belajar & Pengantar Bahasa Terpilih */}
            <section className="card-pop p-6 sm:p-8 space-y-6 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black px-3 py-1 rounded-xl bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                    Bahasa: {selectedTrack.name}
                  </span>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 border border-slate-300 px-2.5 py-1 rounded-xl">
                    Kode: {selectedTrack.code}
                  </span>
                </div>
              </div>

              {/* Judul & Pengantar Ruang Belajar */}
              <div>
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
                  Ruang Belajar {selectedTrack.name} ({selectedTrack.nativeName})
                </h1>
                <p className="text-slate-700 text-sm sm:text-base font-bold mt-2 max-w-3xl leading-relaxed">
                  {currentLanguageId === 'en' ? (
                    <>
                      Selamat datang di ruang pembelajaran Bahasa Inggris! Materi di bawah telah dikelompokkan ke dalam <strong>2 Pilar Utama</strong>: Konsep Tata Bahasa (16 Tenses, Matriks 4x4, Aturan ANA, Flashcards) dan Latihan Ujian Resmi (Bank 500+ Soal BUMN, CPNS, TOEFL ITP 37 Topik, &amp; IELTS).
                    </>
                  ) : (
                    selectedTrack.description
                  )}
                </p>
              </div>

              {/* Bar Filter Kategori Khusus Bahasa Inggris */}
              {currentLanguageId === 'en' && (
                <div className="pt-2 border-t-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800">
                    Kategori Tampilan:
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => { playClickSound(); setActiveCategoryTab('all'); }}
                      className={`px-4 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] ${
                        activeCategoryTab === 'all'
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <RiGridLine className="w-4 h-4" />
                      <span>Semua Modul</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { playClickSound(); setActiveCategoryTab('learning'); }}
                      className={`px-4 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] ${
                        activeCategoryTab === 'learning'
                          ? 'bg-yellow-300 text-slate-900'
                          : 'bg-white text-slate-900 hover:bg-yellow-100'
                      }`}
                    >
                      <RiBookOpenLine className="w-4 h-4" />
                      <span>1. Pembelajaran Bahasa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { playClickSound(); setActiveCategoryTab('exams'); }}
                      className={`px-4 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] ${
                        activeCategoryTab === 'exams'
                          ? 'bg-pink-400 text-slate-900'
                          : 'bg-white text-slate-900 hover:bg-pink-100'
                      }`}
                    >
                      <RiFileList3Line className="w-4 h-4" />
                      <span>2. Latihan Soal Inggris (500+)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tombol Pintas Lompat ke Modul (Quick Anchor Links) */}
              {currentLanguageId === 'en' && (
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-black">
                  <span className="text-slate-500 font-bold mr-1">Lompat Cepat:</span>
                  <button
                    type="button"
                    onClick={() => scrollTo('matrix-builder', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-amber-100 border border-slate-900 hover:bg-amber-200 text-slate-900"
                  >
                    Rumus 4x4
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('timeline-comparison', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-sky-100 border border-slate-900 hover:bg-sky-200 text-slate-900"
                  >
                    Garis Waktu
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('master-table', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-emerald-100 border border-slate-900 hover:bg-emerald-200 text-slate-900"
                  >
                    Tabel 16 Tenses
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('rules-mnemonics', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-purple-100 border border-slate-900 hover:bg-purple-200 text-slate-900"
                  >
                    Verbal vs Nominal
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('advanced-grammar', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-sky-200 border border-slate-900 hover:bg-sky-300 text-slate-900 font-black shadow-[1px_1px_0px_0px_#26324b]"
                  >
                    Tata Bahasa Lanjutan
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('flashcards-section', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-pink-100 border border-slate-900 hover:bg-pink-200 text-slate-900"
                  >
                    Flashcards
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('user-notes-section', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-yellow-200 border border-slate-900 hover:bg-yellow-300 text-slate-900 font-black shadow-[1px_1px_0px_0px_#26324b]"
                  >
                    Catatan Belajar
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('study-encyclopedia', 'learning')}
                    className="px-2.5 py-1 rounded-xl bg-amber-200 border border-slate-900 hover:bg-amber-300 text-slate-900 font-black shadow-[1px_1px_0px_0px_#26324b]"
                  >
                    Buku Materi Wawasan
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('latihan-soal', 'exams')}
                    className="px-2.5 py-1 rounded-xl bg-yellow-300 border border-slate-900 hover:bg-yellow-400 text-slate-900 font-black shadow-[1px_1px_0px_0px_#26324b]"
                  >
                    Bank 500+ Soal
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('external-resources', 'all')}
                    className="px-2.5 py-1 rounded-xl bg-sky-200 border border-slate-900 hover:bg-sky-300 text-slate-900 font-black shadow-[1px_1px_0px_0px_#26324b]"
                  >
                    Web Belajar Gratis
                  </button>
                </div>
              )}
            </section>

            {/* KONTEN BERDASARKAN BAHASA TERPILIH */}
            {currentLanguageId !== 'en' ? (
              /* Tampilan Khusus Bahasa Ekspansi (Jepang / Korea / Jerman) */
              <UpcomingLanguageView 
                track={selectedTrack} 
                onBackToEnglish={() => handleEnterLearn('en')} 
              />
            ) : (
              /* Tampilan Bahasa Inggris (Aktif) */
              <div className="space-y-12 sm:space-y-16">
                
                {/* -------------------------------------------------------- */}
                {/* PILAR 1: PEMBELAJARAN BAHASA (MATERI & TATA BAHASA)      */}
                {/* -------------------------------------------------------- */}
                {(activeCategoryTab === 'all' || activeCategoryTab === 'learning') && (
                  <section className="space-y-8">
                    
                    {/* Header Kategori 1 Pop Sticker */}
                    <div className="card-pop p-6 sm:p-8 bg-yellow-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                            Pilar 1
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                            Pembelajaran Bahasa Inggris: Konsep & Tata Bahasa
                          </h2>
                        </div>
                        <p className="text-sm font-bold text-slate-700 leading-relaxed max-w-3xl">
                          Pelajari logika 16 tenses melalui matriks 4 waktu × 4 sifat peristiwa, komparasi garis waktu, aturan verbal vs nominal, serta ringkasan mudah diingat untuk seluruh 37 topik tata bahasa (S-V-O-C, Agreement, 3 Jenis Klausa, Pasif, Kondisional &amp; Inversi, Subjunctive/Wish, Perbandingan, Gerund, Countable, Other/Either, hingga Make vs Do).
                        </p>
                      </div>

                      {activeCategoryTab === 'learning' && (
                        <button
                          type="button"
                          onClick={() => scrollTo('latihan-soal', 'exams')}
                          className="btn-pop px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-black transition shrink-0 flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
                        >
                          <span>Buka Latihan Soal Ujian</span>
                          <RiArrowRightLine className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Modul 1: Perakit Rumus 4x4 */}
                    <TenseMatrixBuilder />

                    {/* Modul 2: Garis Waktu & Pembeda Tenses */}
                    <TimelineComparison />

                    {/* Modul 3: Tabel Lengkap 16 Tenses */}
                    <MasterTenseTable />

                    {/* Modul 4: Kalimat Verbal vs Nominal */}
                    <VerbalVsNominalHub />

                    {/* Modul 5: Konsep Tata Bahasa Lanjutan (Di Luar 16 Tenses: Pasif, Kondisional, Modal, Gerund, Konektor, Reported Speech) */}
                    <AdvancedGrammarHub />

                    {/* Modul 6: 6 Tips Cepat Menghafal Rumus */}
                    <MnemonicCards />

                    {/* Modul 7: Kartu Pengingat (Flashcards) */}
                    <QuickFlashcards />

                    {/* Modul 8: Catatan Belajar Pribadi (Local Storage) */}
                    <UserNotesSection onOpenFullModal={() => setNotesModalOpen(true)} />

                    {/* Modul 9: Ensiklopedia Materi & Wawasan (TWK, TIU, TKP, TOEFL Reading & AWL) */}
                    <StudyEncyclopediaHub />
                  </section>
                )}

                {/* -------------------------------------------------------- */}
                {/* PILAR 2: LATIHAN UJIAN RESMI (SIMULASI & BANK SOAL)      */}
                {/* -------------------------------------------------------- */}
                {(activeCategoryTab === 'all' || activeCategoryTab === 'exams') && (
                  <section className="space-y-8">
                    
                    {/* Header Kategori 2 Pop Sticker */}
                    <div className="card-pop p-6 sm:p-8 bg-pink-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                            Bagian 2
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                            Latihan Ujian Mandiri: 500+ Soal Latihan &amp; TOEFL ITP
                          </h2>
                        </div>
                        <p className="text-sm font-bold text-slate-700 leading-relaxed max-w-3xl">
                          Uji pemahaman bareng teman-teman dengan bank soal TOEFL ITP (Listening Audio TTS, Structure, Reading Passage), Bahasa Inggris CPNS, Rekrutmen BUMN, IELTS Academic, dan Fondasi 16 Tenses lengkap dengan kunci pembahasan.
                        </p>
                      </div>

                      {activeCategoryTab === 'exams' && (
                        <button
                          type="button"
                          onClick={() => scrollTo('matrix-builder', 'learning')}
                          className="btn-pop px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-black transition shrink-0 flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
                        >
                          <span>Buka Catatan 16 Tenses</span>
                          <RiArrowRightLine className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Modul 7: Bank Soal & Simulasi Ujian Terpadu Bahasa Inggris (330+ Soal) */}
                    <UnifiedPracticeHub onOpenCPNSSimulation={handleEnterCPNS} />

                    {/* Banner Tautan ke Portal Mandiri SKD CPNS 2026 (Terpisah dari Bahasa Inggris) */}
                    <div className="card-pop p-6 sm:p-7 bg-emerald-100 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] flex flex-col md:flex-row items-center justify-between gap-5">
                      <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-md bg-emerald-300 text-slate-950 border border-slate-900 text-[10px] font-black uppercase shadow-[1px_1px_0px_0px_#26324b]">
                          <RiSparklingFill className="w-3.5 h-3.5 text-emerald-800" />
                          <span>Simulasi Terpisah</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900">
                          Mencari Paket Lengkap 110 Soal SKD CPNS 2026 (TWK, TIU, TKP)?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 font-bold leading-relaxed">
                          Ujian SKD Nasional (KepmenPANRB No. 674/2026) dipisahkan secara mandiri lengkap dengan timer 100 menit, pembobotan TKP 1–5, dan analisis pemenuhan ambang batas kelulusan.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleEnterCPNS}
                        className="btn-pop px-6 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 border-[3px] border-slate-900 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] shrink-0"
                      >
                        <span>Buka Portal Mandiri SKD CPNS</span>
                        <RiArrowRightLine className="w-4 h-4" />
                      </button>
                    </div>
                  </section>
                )}

                {/* Modul Referensi Belajar Eksternal & Simulasi Gratis */}
                <ExternalResourcesHub />

              </div>
            )}

          </div>
        )}

      </main>

      {/* Global Clean Pop Footer */}
      <Footer />

      {/* Floating Notes Trigger Button */}
      <FloatingNotesButton onOpenNotes={() => setNotesModalOpen(true)} />

      {/* User Notes Modal (Saved in localStorage) */}
      <UserNotesModal 
        isOpen={notesModalOpen} 
        onClose={() => setNotesModalOpen(false)} 
      />
    </div>
  );
}
