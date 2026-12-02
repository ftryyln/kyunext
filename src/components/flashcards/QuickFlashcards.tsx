"use client";

import React, { useState } from 'react';
import { flashcardsData } from '@/data/flashcards';
import { RiArrowLeftLine, RiArrowRightLine, RiRestartLine, RiBook3Fill, RiSparklingFill } from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { playClickSound, playCraftSound } from '@/lib/sound';

export function QuickFlashcards() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterCategory, setFilterCategory] = useState<'all' | 'irregular-verb' | 'time-signal' | 'formula-quick'>('all');

  const filteredCards = flashcardsData.filter(
    (c) => filterCategory === 'all' || c.category === filterCategory
  );

  const card = filteredCards[currentIdx % filteredCards.length] || flashcardsData[0];

  const handleNext = () => {
    playClickSound();
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    playClickSound();
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleFlip = () => {
    playCraftSound();
    setIsFlipped(!isFlipped);
  };

  return (
    <section id="flashcards-section" className="scroll-mt-24 space-y-6">
      {/* Header Modul */}
      <div className="space-y-1">
        <div className="inline-block bg-pink-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Kartu Pengingat Interaktif
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Kartu Latihan Memori (Flashcards)
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm font-bold mt-1">
          Latih ingatan bentuk kata kerja tidak beraturan (V1-V2-V3) dan penanda waktu. Klik kartu untuk membalik dan melihat artinya.
        </p>
      </div>

      <div className="card-pop p-6 sm:p-8 space-y-6 max-w-3xl mx-auto">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 text-xs font-black">
          <button
            type="button"
            onClick={() => { playClickSound(); setFilterCategory('all'); setCurrentIdx(0); setIsFlipped(false); }}
            className={`px-3.5 py-2 rounded-xl transition ${
              filterCategory === 'all'
                ? 'bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-900'
            }`}
          >
            Semua ({flashcardsData.length})
          </button>
          <button
            type="button"
            onClick={() => { playClickSound(); setFilterCategory('irregular-verb'); setCurrentIdx(0); setIsFlipped(false); }}
            className={`px-3.5 py-2 rounded-xl transition ${
              filterCategory === 'irregular-verb'
                ? 'bg-pink-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-900'
            }`}
          >
            Irregular Verbs
          </button>
          <button
            type="button"
            onClick={() => { playClickSound(); setFilterCategory('time-signal'); setCurrentIdx(0); setIsFlipped(false); }}
            className={`px-3.5 py-2 rounded-xl transition ${
              filterCategory === 'time-signal'
                ? 'bg-sky-200 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-900'
            }`}
          >
            Time Signals
          </button>
          <button
            type="button"
            onClick={() => { playClickSound(); setFilterCategory('formula-quick'); setCurrentIdx(0); setIsFlipped(false); }}
            className={`px-3.5 py-2 rounded-xl transition ${
              filterCategory === 'formula-quick'
                ? 'bg-emerald-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-slate-900'
            }`}
          >
            Rumus Inti
          </button>
        </div>

        {/* 3D Flip Card Container */}
        <div
          onClick={handleFlip}
          className="cursor-pointer min-h-[240px] sm:min-h-[270px] relative w-full group select-none"
        >
          <div
            className={`w-full h-full min-h-[240px] sm:min-h-[270px] rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center text-center transition-all duration-300 border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_#26324b] ${
              isFlipped
                ? 'bg-yellow-100 text-slate-900'
                : 'bg-sky-100 text-slate-900'
            }`}
          >
            {/* Top Indicator */}
            <div className="w-full flex items-center justify-between text-xs font-black">
              <span className={`px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
                isFlipped 
                  ? 'bg-amber-300 text-slate-900' 
                  : 'bg-yellow-300 text-slate-900'
              }`}>
                {card.tag.toUpperCase()}
              </span>
              <span className="text-xs text-slate-700 font-bold bg-white/80 border border-slate-900 px-2.5 py-1 rounded-xl shadow-[1px_1px_0px_0px_#26324b]">
                KARTU {currentIdx + 1} / {filteredCards.length}
              </span>
            </div>

            {/* Middle Content */}
            <div className="my-auto space-y-2 py-4">
              {!isFlipped ? (
                <>
                  <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
                    {card.front}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 font-bold">
                    {card.frontSub}
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                    {card.back}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-semibold max-w-md mx-auto">
                    {card.backSub}
                  </p>
                </>
              )}
            </div>

            {/* Bottom Flip Prompt */}
            <div className="flex items-center gap-2 text-xs font-black text-slate-700 group-hover:text-slate-900 transition">
              <RiRestartLine className="w-4 h-4" />
              <span>{isFlipped ? 'Klik kartu untuk membalik kembali' : 'Klik kartu untuk melihat jawaban'}</span>
              <AudioSpeakerButton text={isFlipped ? card.back : card.front} size="sm" className="ml-1" />
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handlePrev}
            className="btn-pop px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-xs sm:text-sm flex items-center gap-2 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
          >
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-xs font-black text-slate-600">
            {currentIdx + 1} dari {filteredCards.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            className="btn-pop px-4 py-2.5 rounded-2xl bg-pink-400 hover:bg-pink-500 text-white font-black text-xs sm:text-sm flex items-center gap-2 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
          >
            <span>Berikutnya</span>
            <RiArrowRightLine className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
