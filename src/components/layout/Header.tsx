"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  RiVolumeUpFill, 
  RiVolumeMuteFill, 
  RiMenu4Line, 
  RiCloseLine, 
  RiGlobalLine,
  RiBookOpenLine,
  RiFileList3Line,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiSparklingFill,
  RiHome5Line
} from 'react-icons/ri';
import { isSoundEnabled, setSoundEnabled, playClickSound } from '@/lib/sound';
import { LanguageRealmModal } from '@/components/language/LanguageRealmModal';
import { languageTracks } from '@/data/languages';

interface HeaderProps {
  currentView?: 'landing' | 'learn' | 'cpns';
  onNavigateHome?: () => void;
  onEnterLearn?: (langId?: string, tab?: 'learning' | 'exams') => void;
  onEnterCPNS?: () => void;
  currentLanguageId?: string;
  onSelectLanguage?: (id: string) => void;
  activeCategoryTab?: 'learning' | 'exams';
  onSelectCategoryTab?: (tab: 'learning' | 'exams') => void;
}

export function Header({
  currentView = 'landing',
  onNavigateHome,
  onEnterLearn,
  onEnterCPNS,
  currentLanguageId: propLanguageId = 'en',
  onSelectLanguage: propOnSelectLanguage,
  activeCategoryTab = 'learning',
  onSelectCategoryTab
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const currentLanguageId = propLanguageId;

  const setLanguage = (id: string) => {
    if (propOnSelectLanguage) propOnSelectLanguage(id);
    if (currentView === 'landing' && onEnterLearn) {
      onEnterLearn(id);
    }
  };

  useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClickSound();
  };

  const handleLearnNav = (tab: 'learning' | 'exams') => {
    playClickSound();
    setMobileMenuOpen(false);

    if (currentView !== 'learn' && onEnterLearn) {
      onEnterLearn('en', tab);
      return;
    }

    if (currentLanguageId !== 'en' && propOnSelectLanguage) {
      propOnSelectLanguage('en');
    }

    if (onSelectCategoryTab) {
      onSelectCategoryTab(tab);
    }
  };

  const handleLogoClick = () => {
    playClickSound();
    if (onNavigateHome) {
      onNavigateHome();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTrack = languageTracks.find(t => t.id === currentLanguageId) || languageTracks[0];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-4 border-slate-900 h-20 transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-full">
        <div className="flex items-center justify-between h-full">
          
          {/* Logo & Brand Title (Klik untuk kembali ke Beranda) */}
          <div 
            onClick={handleLogoClick}
            title="Kembali ke Beranda"
            className="flex items-center gap-3.5 cursor-pointer group select-none shrink-0"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-400 border-[3.5px] border-slate-900 p-1.5 sm:p-2 rounded-2xl shadow-[4px_4px_0px_0px_#26324b] group-hover:shadow-[2px_2px_0px_0px_#26324b] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:bg-yellow-300 transition-all flex items-center justify-center shrink-0">
              <Image 
                src="/kyunext-logo.svg" 
                alt="KyuNext Logo" 
                width={42} 
                height={42} 
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain" 
                priority 
              />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-black text-3xl sm:text-4xl tracking-tight text-slate-900 group-hover:text-amber-500 transition-colors font-display">
                  KyuNext
                </span>
                {currentView === 'learn' && (
                  <span className="hidden sm:inline-flex text-[11px] font-black px-2.5 py-0.5 rounded-xl bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                    {activeTrack.name}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2.5">
            {currentView === 'landing' ? (
              // Navigation for Landing View (3 Halaman Utama Terpisah)
              <>
                <button 
                  type="button"
                  onClick={() => handleLearnNav('learning')}
                  className="btn-pop px-4 py-2 rounded-2xl bg-yellow-300 hover:bg-yellow-400 border-[3px] border-slate-900 text-slate-900 text-xs sm:text-sm font-black flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiBookOpenLine className="w-4 h-4 text-slate-900" />
                  <span>Materi Inggris</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleLearnNav('exams')}
                  className="btn-pop px-4 py-2 rounded-2xl bg-pink-400 hover:bg-pink-500 border-[3px] border-slate-900 text-white text-xs sm:text-sm font-black flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiFileList3Line className="w-4 h-4" />
                  <span>Bank Soal (539)</span>
                </button>

                <button 
                  type="button"
                  onClick={() => onEnterCPNS && onEnterCPNS()}
                  className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 bg-emerald-300 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black transition-all cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiSparklingFill className="w-4 h-4 inline mr-1" />
                  <span>SKD CPNS (110)</span>
                </button>
              </>
            ) : currentView === 'cpns' ? (
              // Navigation for CPNS Simulation Portal
              <>
                <button 
                  type="button"
                  onClick={() => handleLearnNav('learning')}
                  className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 bg-white hover:bg-yellow-100 text-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiBookOpenLine className="w-4 h-4 text-slate-900" />
                  <span>Materi Inggris</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleLearnNav('exams')}
                  className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 bg-white hover:bg-pink-100 text-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiFileList3Line className="w-4 h-4 text-slate-900" />
                  <span>Bank Soal (539)</span>
                </button>

                <div className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 bg-emerald-300 text-slate-950 text-xs sm:text-sm font-black shadow-[3px_3px_0px_0px_#26324b] flex items-center gap-1.5">
                  <RiSparklingFill className="w-4 h-4 text-slate-950" />
                  <span>SKD CPNS (110)</span>
                </div>
              </>
            ) : (
              // Navigation for Learn View (Materi Terpisah vs Bank Soal Terpisah)
              <>
                <button 
                  type="button"
                  onClick={() => handleLearnNav('learning')}
                  className={`px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] ${
                    activeCategoryTab === 'learning'
                      ? 'bg-yellow-300 text-slate-900'
                      : 'bg-white text-slate-800 hover:bg-yellow-100'
                  }`}
                >
                  <RiBookOpenLine className="w-4 h-4 text-slate-900" />
                  <span>Materi Inggris</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleLearnNav('exams')}
                  className={`px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] ${
                    activeCategoryTab === 'exams'
                      ? 'bg-pink-400 text-white'
                      : 'bg-white text-slate-800 hover:bg-pink-100'
                  }`}
                >
                  <RiFileList3Line className="w-4 h-4" />
                  <span>Bank Soal (539)</span>
                </button>

                <button 
                  type="button"
                  onClick={() => onEnterCPNS && onEnterCPNS()}
                  className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b] bg-white hover:bg-emerald-100 text-slate-900"
                >
                  <RiSparklingFill className="w-4 h-4 text-emerald-700" />
                  <span>SKD CPNS (110)</span>
                </button>

                {/* Language Modal Trigger */}
                <button
                  type="button"
                  onClick={() => { playClickSound(); setLanguageModalOpen(true); }}
                  className="px-3.5 py-2 rounded-2xl border-[3px] border-slate-900 bg-sky-200 hover:bg-sky-300 text-slate-900 text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
                >
                  <RiGlobalLine className="w-4 h-4 text-slate-900" />
                  <span>{activeTrack.code}</span>
                </button>
              </>
            )}

            {/* Audio Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={soundOn ? "Efek Suara: Aktif" : "Efek Suara: Senyap"}
              className={`p-2 rounded-xl border-2 border-slate-900 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#26324b] ${
                soundOn 
                  ? 'bg-emerald-300 text-slate-900 hover:bg-emerald-400' 
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {soundOn ? <RiVolumeUpFill className="w-4 h-4" /> : <RiVolumeMuteFill className="w-4 h-4" />}
            </button>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            {/* Audio Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={soundOn ? "Efek Suara: Aktif" : "Efek Suara: Senyap"}
              className={`p-1.5 rounded-xl border-2 border-slate-900 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#26324b] ${
                soundOn 
                  ? 'bg-emerald-300 text-slate-900' 
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {soundOn ? <RiVolumeUpFill className="w-4 h-4" /> : <RiVolumeMuteFill className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => { playClickSound(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="p-2 rounded-xl border-2 border-slate-900 bg-white text-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer"
              aria-label="Buka Menu Navigasi"
            >
              {mobileMenuOpen ? <RiCloseLine className="w-5 h-5" /> : <RiMenu4Line className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b-4 border-slate-900 px-4 py-5 space-y-3 shadow-[0px_8px_0px_0px_#26324b]">
          <div className="grid grid-cols-1 gap-2.5">
            <button 
              type="button"
              onClick={() => handleLearnNav('learning')}
              className={`p-3.5 rounded-2xl border-2 border-slate-900 text-slate-900 font-black text-left flex items-center gap-2 shadow-[2px_2px_0px_0px_#26324b] ${
                currentView === 'learn' && activeCategoryTab === 'learning' ? 'bg-yellow-300' : 'bg-white'
              }`}
            >
              <RiBookOpenLine className="w-4 h-4" />
              <span>Materi Bahasa Inggris (4 Bab)</span>
            </button>

            <button 
              type="button"
              onClick={() => handleLearnNav('exams')}
              className={`p-3.5 rounded-2xl border-2 border-slate-900 font-black text-left flex items-center gap-2 shadow-[2px_2px_0px_0px_#26324b] ${
                currentView === 'learn' && activeCategoryTab === 'exams' ? 'bg-pink-400 text-white' : 'bg-white text-slate-900'
              }`}
            >
              <RiFileList3Line className="w-4 h-4" />
              <span>Bank Soal Inggris (539 Soal)</span>
            </button>

            <button 
              type="button"
              onClick={() => { setMobileMenuOpen(false); onEnterCPNS && onEnterCPNS(); }}
              className={`p-3.5 rounded-2xl border-2 border-slate-900 text-slate-900 font-black text-left flex items-center gap-2 shadow-[2px_2px_0px_0px_#26324b] ${
                currentView === 'cpns' ? 'bg-emerald-300' : 'bg-white'
              }`}
            >
              <RiSparklingFill className="w-4 h-4" />
              <span>Portal SKD CPNS 2026 (110 Soal)</span>
            </button>
          </div>

          <div className="pt-2 border-t-2 border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={() => { playClickSound(); setLanguageModalOpen(true); setMobileMenuOpen(false); }}
              className="text-xs font-black text-slate-900 bg-sky-200 border-2 border-slate-900 px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#26324b]"
            >
              Pilih Bahasa ({activeTrack.name})
            </button>
          </div>
        </div>
      )}

      {/* Language Realm Expansion Modal */}
      <LanguageRealmModal 
        isOpen={languageModalOpen}
        onClose={() => setLanguageModalOpen(false)}
        currentLanguageId={currentLanguageId}
        onSelectLanguage={setLanguage}
      />
    </header>
  );
}
