"use client";

import React, { useState } from 'react';
import { 
  RiCompass3Fill, 
  RiInformationLine, 
  RiLightbulbFlashLine, 
  RiTimeLine,
  RiCursorLine,
  RiSparklingFill
} from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { playClickSound } from '@/lib/sound';

type ComparisonType = 'past-vs-perf' | 'past-vs-pastperf' | 'future-vs-pastfuture';
type TimelinePoint = 'past' | 'perfect' | 'future';
type PastPerfPoint = 'had' | 'v2' | 'now';

export function TimelineComparison() {
  const [activeTab, setActiveTab] = useState<ComparisonType>('past-vs-perf');
  const [selectedPoint, setSelectedPoint] = useState<TimelinePoint>('perfect');
  const [selectedPastPerfPoint, setSelectedPastPerfPoint] = useState<PastPerfPoint>('had');

  const handleTabChange = (tab: ComparisonType) => {
    playClickSound();
    setActiveTab(tab);
  };

  const handleSelectPoint = (point: TimelinePoint) => {
    playClickSound();
    setSelectedPoint(point);
  };

  const handleSelectPastPerfPoint = (point: PastPerfPoint) => {
    playClickSound();
    setSelectedPastPerfPoint(point);
  };

  return (
    <section id="timeline-comparison" className="scroll-mt-24 space-y-6">
      {/* Header Modul */}
      <div className="space-y-1">
        <div className="inline-block bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Bagian 2: Garis Waktu Interaktif
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Pembeda Tenses yang Sering Tertukar
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm font-bold mt-1">
          Klik pin atau era pada garis waktu interaktif di bawah untuk melihat simulasi visual perbedaan tenses secara langsung.
        </p>
      </div>

      <div className="card-pop p-6 sm:p-8 space-y-6">
        {/* Nav Tabs */}
        <div className="flex flex-wrap gap-2.5 pb-2">
          <button
            type="button"
            onClick={() => handleTabChange('past-vs-perf')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'past-vs-perf'
                ? 'bg-yellow-400 text-slate-900 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] font-black'
                : 'bg-white text-slate-700 border-[3px] border-slate-300 hover:border-slate-900 shadow-[2px_2px_0px_0px_#cbd5e1] hover:shadow-[3px_3px_0px_0px_#26324b] font-bold'
            }`}
          >
            <RiTimeLine className="w-4 h-4" />
            <span>Present Perfect vs Simple Past</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('past-vs-pastperf')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'past-vs-pastperf'
                ? 'bg-yellow-400 text-slate-900 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] font-black'
                : 'bg-white text-slate-700 border-[3px] border-slate-300 hover:border-slate-900 shadow-[2px_2px_0px_0px_#cbd5e1] hover:shadow-[3px_3px_0px_0px_#26324b] font-bold'
            }`}
          >
            <RiCompass3Fill className="w-4 h-4" />
            <span>Past Perfect vs Simple Past</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('future-vs-pastfuture')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'future-vs-pastfuture'
                ? 'bg-yellow-400 text-slate-900 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] font-black'
                : 'bg-white text-slate-700 border-[3px] border-slate-300 hover:border-slate-900 shadow-[2px_2px_0px_0px_#cbd5e1] hover:shadow-[3px_3px_0px_0px_#26324b] font-bold'
            }`}
          >
            <RiLightbulbFlashLine className="w-4 h-4" />
            <span>Will vs Be Going To vs Would</span>
          </button>
        </div>

        {/* Tab 1: Past vs Present Perfect (INTERAKTIF) */}
        {activeTab === 'past-vs-perf' && (
          <div className="space-y-6">
            {/* Visual Timeline Bar Interaktif */}
            <div className="bg-sky-50/70 p-6 sm:p-8 rounded-3xl border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] space-y-6">
              
              {/* Petunjuk & Status */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-900 bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  <RiCursorLine className="w-4 h-4 text-amber-500 animate-bounce" />
                  <span>Klik Pin P, Pin PP, atau Tombol Era untuk Melihat Simulasinya!</span>
                </span>
                
                {/* Status Aktif Indicator */}
                <div className="text-xs font-bold text-slate-700 bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  Mode Aktif: <strong className="text-slate-950 font-black underline">
                    {selectedPoint === 'past' && 'Simple Past (P)'}
                    {selectedPoint === 'perfect' && 'Present Perfect (PP) & Masa Sekarang'}
                    {selectedPoint === 'future' && 'Simple Future (F)'}
                  </strong>
                </div>
              </div>

              {/* Graphical Timeline Track with Symmetrical, High-Contrast Pins (Integrated Era & Tense Badges) */}
              <div className="relative py-16 sm:py-20 select-none">
                {/* Track Line */}
                <div 
                  className="h-6 bg-white border-[3px] border-slate-900 rounded-full w-full relative overflow-hidden shadow-[3px_3px_0px_0px_#26324b] cursor-pointer"
                  onClick={() => handleSelectPoint(selectedPoint === 'past' ? 'perfect' : selectedPoint === 'perfect' ? 'future' : 'past')}
                  title="Klik trek garis waktu untuk beralih simulasi tenses"
                >
                  {/* Jembatan Present Perfect (20% s/d 50%): HANYA menyala saat Present Perfect aktif */}
                  {selectedPoint === 'perfect' && (
                    <div 
                      style={{ left: '20%', width: '30%' }}
                      className="absolute top-0 bottom-0 bg-yellow-300 transition-all duration-300 border-r-[3px] border-dashed border-slate-900 animate-pulse" 
                    />
                  )}

                  {/* Jembatan Simple Future (50% s/d 85%): HANYA menyala saat Future aktif */}
                  {selectedPoint === 'future' && (
                    <div 
                      style={{ left: '50%', width: '35%' }}
                      className="absolute top-0 bottom-0 bg-sky-200 transition-all duration-300 border-r-[3px] border-dashed border-slate-900 animate-pulse" 
                    />
                  )}
                </div>

                {/* Node 1: Simple Past (P) at 20% */}
                <div 
                  style={{ left: '20%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPoint('past')}
                    aria-label="Pilih Titik Simple Past"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPoint === 'past'
                        ? 'bg-rose-500 text-white scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-rose-300 z-20'
                        : 'bg-rose-400 text-white hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>P</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'past'
                          ? 'bg-rose-300 text-slate-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-rose-400'
                          : 'bg-rose-100 hover:bg-rose-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Masa Lampau (Past)</span>
                      <span className="sm:hidden">Lampau</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'past'
                          ? 'bg-rose-500 text-white scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-rose-50 text-rose-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Simple Past (V2)</span>
                      <span className="sm:hidden">Simple Past</span>
                    </span>
                  </button>
                </div>

                {/* Node 2: Present Perfect (PP) at 50% */}
                <div 
                  style={{ left: '50%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPoint('perfect')}
                    aria-label="Pilih Titik Present Perfect"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPoint === 'perfect'
                        ? 'bg-yellow-400 text-slate-950 scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-yellow-300 z-20'
                        : 'bg-yellow-300 text-slate-950 hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>PP</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'perfect'
                          ? 'bg-amber-300 text-slate-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-yellow-400'
                          : 'bg-yellow-100 hover:bg-yellow-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Sekarang (Present / Now)</span>
                      <span className="sm:hidden">Sekarang</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'perfect'
                          ? 'bg-yellow-400 text-slate-950 scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-yellow-50 text-amber-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Present Perfect (have + V3)</span>
                      <span className="sm:hidden">Pres. Perfect</span>
                    </span>
                  </button>
                </div>

                {/* Node 3: Simple Future (F) at 85% */}
                <div 
                  style={{ left: '85%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPoint('future')}
                    aria-label="Pilih Titik Simple Future"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPoint === 'future'
                        ? 'bg-sky-500 text-white scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-sky-300 z-20'
                        : 'bg-sky-400 text-white hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>F</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'future'
                          ? 'bg-sky-300 text-slate-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-sky-400'
                          : 'bg-sky-100 hover:bg-sky-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Masa Depan (Future)</span>
                      <span className="sm:hidden">Masa Depan</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPoint === 'future'
                          ? 'bg-sky-500 text-white scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-sky-50 text-sky-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Simple Future (will + V1)</span>
                      <span className="sm:hidden">Simple Future</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Dynamic Live Simulation Card based on user click */}
              <div className="bg-white border-[3px] border-slate-900 p-4 sm:p-5 rounded-2xl shadow-[4px_4px_0px_0px_#26324b] space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span 
                      style={{
                        backgroundColor: 
                          selectedPoint === 'past' ? '#f43f5e' : 
                          selectedPoint === 'perfect' ? '#facc15' : '#38bdf8'
                      }}
                      className="min-w-8 h-8 px-2 rounded-xl border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] flex items-center justify-center text-[11px] font-black text-slate-950 shrink-0"
                    >
                      {selectedPoint === 'past' && 'P'}
                      {selectedPoint === 'perfect' && 'PP'}
                      {selectedPoint === 'future' && 'FUT'}
                    </span>
                    <h4 className="font-black text-sm sm:text-base text-slate-900">
                      {selectedPoint === 'past' && 'Simulasi: Simple Past (Titik Terputus di Masa Lampau)'}
                      {selectedPoint === 'perfect' && 'Simulasi: Present Perfect (Jembatan dari Lampau ke Titik Sekarang)'}
                      {selectedPoint === 'future' && 'Simulasi: Simple Future (Rencana Masa Depan)'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-black bg-slate-100 border border-slate-900 px-2.5 py-1 rounded-lg text-slate-800">
                    {selectedPoint === 'past' && 'Hubungan ke masa kini = 0%'}
                    {selectedPoint === 'perfect' && 'Dampak ke masa kini = 100%'}
                    {selectedPoint === 'future' && 'Rencana & Keputusan Masa Depan'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {selectedPoint === 'past' && (
                    <>
                      Peristiwa terjadi di waktu lampau yang spesifik (misal: <em>yesterday, last year</em>). Urusan peristiwa itu sudah <strong>selesai total</strong> dan tidak ada kaitannya lagi dengan kondisi Anda saat ini.
                    </>
                  )}
                  {selectedPoint === 'perfect' && (
                    <>
                      Peristiwa dimulai di masa lalu, namun <strong>efek, bukti, atau hasilnya masih ada dan penting sampai detik ini (Sekarang)</strong>. Waktu lampaunya sengaja tidak disebutkan secara spesifik karena fokus utamanya adalah hasil sekarang.
                    </>
                  )}
                  {selectedPoint === 'future' && (
                    <>
                      Masa depan belum terjadi. Untuk peristiwa yang akan datang, bahasa Inggris menggunakan pola <strong>Simple Future (Will / Be Going To)</strong>, bukan Simple Past ataupun Present Perfect.
                    </>
                  )}
                </p>

                {/* Contoh Kalimat Interaktif Berdasarkan Pilihan */}
                <div className="bg-slate-50 border-2 border-slate-900 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Contoh Kalimat Riil:
                    </span>
                    <p className="font-mono font-black text-slate-900 text-sm">
                      {selectedPoint === 'past' && (
                        <span>&ldquo;I <strong className="text-rose-600 underline">lost</strong> my wallet yesterday.&rdquo;</span>
                      )}
                      {selectedPoint === 'perfect' && (
                        <span>&ldquo;I <strong className="text-amber-700 underline">have lost</strong> my wallet.&rdquo;</span>
                      )}
                      {selectedPoint === 'future' && (
                        <span>&ldquo;I <strong className="text-sky-600 underline">will buy</strong> a new wallet tomorrow.&rdquo;</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-600 italic">
                      {selectedPoint === 'past' && 'Makna: Hilangnya kemarin (waktu lampau tuntas). Sekarang mungkin sudah beli dompet baru.'}
                      {selectedPoint === 'perfect' && 'Makna: Hilang entah kapan, tapi saat ini saya TIDAK PUNYA DOMPET (uang lenyap, panik sekarang!).'}
                      {selectedPoint === 'future' && 'Makna: Keputusan spontan untuk membeli dompet baru esok hari.'}
                    </p>
                  </div>

                  <AudioSpeakerButton 
                    text={
                      selectedPoint === 'past' 
                        ? 'I lost my wallet yesterday.' 
                        : selectedPoint === 'perfect' 
                        ? 'I have lost my wallet.' 
                        : 'I will buy a new wallet tomorrow.'
                    } 
                    size="sm" 
                  />
                </div>
              </div>

              {/* Description Cards (Clickable to switch point) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {/* Simple Past Box */}
                <div 
                  onClick={() => handleSelectPoint('past')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPoint === 'past'
                      ? 'bg-rose-50 border-rose-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-rose-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-rose-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#f43f5e' }}
                    className="w-9 h-9 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-xs font-black text-white shrink-0 mt-0.5"
                  >
                    P
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-rose-700">Simple Past (V2)</span>
                      {selectedPoint === 'past' && (
                        <span className="text-[10px] font-black bg-rose-200 text-rose-900 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Titik Lampau Terputus</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Selesai di masa lalu (yesterday). Hubungan dengan masa sekarang tuntas total.
                    </p>
                  </div>
                </div>

                {/* Present Perfect Box */}
                <div 
                  onClick={() => handleSelectPoint('perfect')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPoint === 'perfect'
                      ? 'bg-yellow-50 border-amber-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-yellow-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-yellow-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#facc15' }}
                    className="w-9 h-9 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-xs font-black text-slate-950 shrink-0 mt-0.5"
                  >
                    PP
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-amber-800">Present Perfect (have + V3)</span>
                      {selectedPoint === 'perfect' && (
                        <span className="text-[10px] font-black bg-yellow-200 text-amber-950 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Jembatan Lampau ke Sekarang</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Mulai di masa lalu, tapi dampak atau hasilnya masih relevan hingga detik ini.
                    </p>
                  </div>
                </div>

                {/* Simple Future Box */}
                <div 
                  onClick={() => handleSelectPoint('future')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPoint === 'future'
                      ? 'bg-sky-50 border-sky-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-sky-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-sky-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#0284c7' }}
                    className="w-9 h-9 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-xs font-black text-white shrink-0 mt-0.5"
                  >
                    F
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-sky-800">Simple Future (will + V1)</span>
                      {selectedPoint === 'future' && (
                        <span className="text-[10px] font-black bg-sky-200 text-sky-950 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Titik Waktu yang Akan Datang</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Peristiwa belum terjadi (tomorrow, next week). Digunakan untuk rencana & prediksi.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Side-by-side Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Present Perfect Card */}
              <div className="p-6 rounded-2xl border-[3px] border-slate-900 bg-sky-100/60 shadow-[4px_4px_0px_0px_#26324b] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-slate-900 text-base sm:text-lg">
                      Present Perfect (have/has + V3)
                    </h3>
                    <p className="text-xs text-sky-800 font-bold">Fokus: Dampak / Hasil Terasa Sekarang</p>
                  </div>
                  <span className="text-xs bg-sky-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-black px-2.5 py-1 rounded-xl">
                    Masih Relevan
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  Peristiwa sudah selesai, tetapi penutur <strong>tidak peduli kapan jam atau tanggal pastinya</strong>. Fokus utama adalah bukti atau hasilnya masih ada sampai detik ini.
                </p>

                <div className="bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-black text-slate-900">
                      &ldquo;I <strong className="text-amber-600 underline">have lost</strong> my key.&rdquo;
                    </span>
                    <AudioSpeakerButton text="I have lost my key." size="sm" />
                  </div>
                  <p className="text-xs text-slate-600 font-semibold italic">
                    Artinya: Kuncinya hilang dan sampai detik ini masih belum ditemukan.
                  </p>
                </div>

                <div className="text-xs font-bold text-sky-950 bg-sky-200/60 p-2.5 rounded-xl border border-sky-400">
                  <strong>Sinyal Waktu:</strong> already, just, yet, ever, never, since, for, so far.
                </div>
              </div>

              {/* Simple Past Card */}
              <div className="p-6 rounded-2xl border-[3px] border-slate-900 bg-amber-100/60 shadow-[4px_4px_0px_0px_#26324b] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-slate-900 text-base sm:text-lg">
                      Simple Past (V2)
                    </h3>
                    <p className="text-xs text-amber-800 font-bold">Fokus: Waktu Spesifik di Masa Lampau</p>
                  </div>
                  <span className="text-xs bg-amber-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-black px-2.5 py-1 rounded-xl">
                    Selesai & Terputus
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  Aksi sudah tuntas di masa lalu dan penutur menyebutkan secara spesifik <strong>kapan</strong> peristiwa terjadi. Hubungannya dengan masa kini sudah tuntas.
                </p>

                <div className="bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-black text-slate-900">
                      &ldquo;I <strong className="text-rose-600 underline">lost</strong> my key yesterday.&rdquo;
                    </span>
                    <AudioSpeakerButton text="I lost my key yesterday." size="sm" />
                  </div>
                  <p className="text-xs text-slate-600 font-semibold italic">
                    Artinya: Hilangnya kemarin, urusan waktu lampau sudah definitif.
                  </p>
                </div>

                <div className="text-xs font-bold text-amber-950 bg-amber-200/60 p-2.5 rounded-xl border border-amber-400">
                  <strong>Sinyal Waktu Spesifik:</strong> yesterday, last night, two days ago, in 2021.
                </div>
              </div>
            </div>

            {/* Aturan Emas */}
            <div className="p-5 rounded-2xl bg-yellow-200 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] text-slate-900 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center shrink-0">
                  <RiLightbulbFlashLine className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-xs sm:text-sm font-bold">
                  <strong className="text-slate-950">Aturan Penting:</strong> Jika terdapat penanda waktu lampau yang jelas seperti <em>&ldquo;yesterday / last week / two days ago&rdquo;</em>, <strong className="underline text-rose-700">DILARANG</strong> memakai have/has! Wajib gunakan V2.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Past Perfect vs Simple Past (REFACTOR LENGKAP & KONSISTEN DENGAN TAB 1) */}
        {activeTab === 'past-vs-pastperf' && (
          <div className="space-y-6">
            <div className="bg-purple-50/70 p-6 sm:p-8 rounded-3xl border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] space-y-6">
              
              {/* Petunjuk & Status (Sama Persis dengan Tab 1) */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-900 bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  <RiCursorLine className="w-4 h-4 text-purple-600 animate-bounce" />
                  <span>Klik Pin 1st, Pin 2nd, atau Tombol Urutan untuk Melihat Simulasinya!</span>
                </span>
                
                {/* Status Aktif Indicator */}
                <div className="text-xs font-bold text-slate-700 bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  Mode Aktif: <strong className="text-slate-950 font-black underline">
                    {selectedPastPerfPoint === 'had' && 'Aksi 1: Past Perfect (had + V3)'}
                    {selectedPastPerfPoint === 'v2' && 'Aksi 2: Simple Past (V2)'}
                    {selectedPastPerfPoint === 'now' && 'Titik Sekarang (Now)'}
                  </strong>
                </div>
              </div>

              {/* Graphical Timeline Track for Past Perfect (Integrated Era & Tense Badges) */}
              <div className="relative py-16 sm:py-20 select-none">
                {/* Track Line */}
                <div 
                  className="h-6 bg-white border-[3px] border-slate-900 rounded-full w-full relative overflow-hidden shadow-[3px_3px_0px_0px_#26324b] cursor-pointer"
                  onClick={() => handleSelectPastPerfPoint(selectedPastPerfPoint === 'had' ? 'v2' : selectedPastPerfPoint === 'v2' ? 'now' : 'had')}
                  title="Klik trek garis waktu untuk beralih simulasi urutan"
                >
                  {/* Jembatan Aksi 1 (18% s/d 50%): Hanya menyala saat simulasi Aksi 1 */}
                  {selectedPastPerfPoint === 'had' && (
                    <div 
                      style={{ left: '18%', width: '32%' }}
                      className="absolute top-0 bottom-0 bg-purple-300 transition-all duration-300 border-r-[3px] border-dashed border-slate-900 animate-pulse" 
                    />
                  )}

                  {/* Jembatan Aksi 2 (50% s/d 85%): Hanya menyala saat simulasi Aksi 2 */}
                  {selectedPastPerfPoint === 'v2' && (
                    <div 
                      style={{ left: '50%', width: '35%' }}
                      className="absolute top-0 bottom-0 bg-indigo-200 transition-all duration-300 border-r-[3px] border-dashed border-slate-900 animate-pulse" 
                    />
                  )}
                </div>

                {/* Node 1: Had + V3 (Past of Past) at 18% */}
                <div 
                  style={{ left: '18%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPastPerfPoint('had')}
                    aria-label="Pilih Aksi 1 Past Perfect"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPastPerfPoint === 'had'
                        ? 'bg-purple-600 text-white scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-purple-300 z-20'
                        : 'bg-purple-400 text-white hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>1st</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'had'
                          ? 'bg-purple-300 text-purple-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-purple-400'
                          : 'bg-purple-100 hover:bg-purple-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">1. Masa Sangat Lampau (had + V3)</span>
                      <span className="sm:hidden">1. Sangat Lampau</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'had'
                          ? 'bg-purple-600 text-white scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-purple-50 text-purple-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Past Perfect (had + V3)</span>
                      <span className="sm:hidden">Past Perfect</span>
                    </span>
                  </button>
                </div>

                {/* Node 2: Simple Past V2 (Past) at 50% */}
                <div 
                  style={{ left: '50%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPastPerfPoint('v2')}
                    aria-label="Pilih Aksi 2 Simple Past"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPastPerfPoint === 'v2'
                        ? 'bg-indigo-600 text-white scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-indigo-300 z-20'
                        : 'bg-indigo-400 text-white hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>2nd</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'v2'
                          ? 'bg-indigo-300 text-indigo-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-indigo-400'
                          : 'bg-indigo-100 hover:bg-indigo-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">2. Masa Lampau Biasa (V2)</span>
                      <span className="sm:hidden">2. Lampau Biasa</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'v2'
                          ? 'bg-indigo-600 text-white scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-indigo-50 text-indigo-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Simple Past (V2)</span>
                      <span className="sm:hidden">Simple Past</span>
                    </span>
                  </button>
                </div>

                {/* Node 3: Now at 85% */}
                <div 
                  style={{ left: '85%' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center z-10"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPastPerfPoint('now')}
                    aria-label="Pilih Titik Sekarang"
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[3px] border-slate-900 flex items-center justify-center text-xs font-black transition-all cursor-pointer ${
                      selectedPastPerfPoint === 'now'
                        ? 'bg-amber-400 text-slate-950 scale-110 shadow-[4px_4px_0px_0px_#26324b] ring-4 ring-yellow-300 z-20'
                        : 'bg-yellow-300 text-slate-950 hover:scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <span>NOW</span>

                    {/* Top Era Badge */}
                    <span
                      className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-[11px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'now'
                          ? 'bg-amber-300 text-slate-950 scale-105 shadow-[3px_3px_0px_0px_#26324b] ring-2 ring-yellow-400'
                          : 'bg-yellow-100 hover:bg-yellow-200 text-slate-800 shadow-[2px_2px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">3. Sekarang (Present / Now)</span>
                      <span className="sm:hidden">3. Sekarang</span>
                    </span>

                    {/* Bottom Tense Badge */}
                    <span
                      className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-1 rounded-lg border-2 border-slate-900 text-[10px] sm:text-xs font-black whitespace-nowrap block transition-all ${
                        selectedPastPerfPoint === 'now'
                          ? 'bg-yellow-400 text-slate-950 scale-105 shadow-[2px_2px_0px_0px_#26324b]'
                          : 'bg-white hover:bg-yellow-50 text-slate-950 shadow-[1px_1px_0px_0px_#26324b]'
                      }`}
                    >
                      <span className="hidden sm:inline">Sekarang (Now)</span>
                      <span className="sm:hidden">Sekarang</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Dynamic Live Simulation Card for Past Perfect */}
              <div className="bg-white border-[3px] border-slate-900 p-4 sm:p-5 rounded-2xl shadow-[4px_4px_0px_0px_#26324b] space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span 
                      style={{
                        backgroundColor: 
                          selectedPastPerfPoint === 'had' ? '#9333ea' : 
                          selectedPastPerfPoint === 'v2' ? '#4f46e5' : '#f59e0b'
                      }}
                      className="min-w-8 h-8 px-2 rounded-xl border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] flex items-center justify-center text-[11px] font-black text-white shrink-0"
                    >
                      {selectedPastPerfPoint === 'had' && '1st'}
                      {selectedPastPerfPoint === 'v2' && '2nd'}
                      {selectedPastPerfPoint === 'now' && 'NOW'}
                    </span>
                    <h4 className="font-black text-sm sm:text-base text-slate-900">
                      {selectedPastPerfPoint === 'had' && 'Simulasi: Aksi 1 — Past Perfect (Selesai Paling Duluan)'}
                      {selectedPastPerfPoint === 'v2' && 'Simulasi: Aksi 2 — Simple Past (Terjadi Menyusul di Masa Lampau)'}
                      {selectedPastPerfPoint === 'now' && 'Simulasi: Titik Sekarang (Waktu Kita Menceritakan)'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-black bg-purple-100 border border-slate-900 px-2.5 py-1 rounded-lg text-purple-950">
                    {selectedPastPerfPoint === 'had' && 'Urutan: Terjadi ke-1'}
                    {selectedPastPerfPoint === 'v2' && 'Urutan: Terjadi ke-2'}
                    {selectedPastPerfPoint === 'now' && 'Titik Cerita Masa Kini'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {selectedPastPerfPoint === 'had' && (
                    <>
                      Ketika ada dua peristiwa di masa lalu, aksi yang <strong>terjadi paling pertama / selesai duluan</strong> WAJIB memakai rumus <strong>had + V3 (Past Perfect)</strong>. Pada contoh di bawah, kereta sudah berangkat tuntas duluan sebelum ada yang datang.
                    </>
                  )}
                  {selectedPastPerfPoint === 'v2' && (
                    <>
                      Aksi yang <strong>terjadi belakangan / menyusul</strong> setelah aksi pertama memakai rumus <strong>V2 (Simple Past)</strong>. Karena kereta sudah jalan di Aksi 1, maka saat kami tiba di Aksi 2, kami sudah ketinggalan kereta.
                    </>
                  )}
                  {selectedPastPerfPoint === 'now' && (
                    <>
                      Kedua aksi (kereta berangkat dan kami tiba) posisinya sama-sama berada di sebelah kiri titik Sekarang. Artinya, seluruh urutan cerita sudah tuntas di masa lampau sebelum detik ini.
                    </>
                  )}
                </p>

                {/* Contoh Kalimat Interaktif Urutan Waktu */}
                <div className="bg-purple-50 border-2 border-slate-900 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Analisis Kalimat Ujian:
                    </span>
                    <p className="font-mono font-black text-slate-900 text-sm">
                      &ldquo;The train <strong className="text-purple-700 underline">had already left</strong> when we <strong className="text-indigo-700 underline">arrived</strong>.&rdquo;
                    </p>
                    <p className="text-xs text-slate-600 italic">
                      {selectedPastPerfPoint === 'had' && 'Fokus Aksi 1: [had already left] = Kereta sudah berangkat duluan (ketinggalan!).'}
                      {selectedPastPerfPoint === 'v2' && 'Fokus Aksi 2: [when we arrived] = Kami baru tiba belakangan di peron stasiun.'}
                      {selectedPastPerfPoint === 'now' && 'Hubungan: Kedua aksi merupakan masa lalu bertingkat (Past of the Past).'}
                    </p>
                  </div>

                  <AudioSpeakerButton text="The train had already left when we arrived." size="sm" />
                </div>
              </div>

              {/* 3 Description Cards Grid (Sama Persis dengan Tab 1!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {/* Card 1: Past Perfect */}
                <div 
                  onClick={() => handleSelectPastPerfPoint('had')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPastPerfPoint === 'had'
                      ? 'bg-purple-50 border-purple-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-purple-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-purple-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#9333ea' }}
                    className="w-9 h-9 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-xs font-black text-white shrink-0 mt-0.5"
                  >
                    1st
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-purple-800">Past Perfect (had + V3)</span>
                      {selectedPastPerfPoint === 'had' && (
                        <span className="text-[10px] font-black bg-purple-200 text-purple-950 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Selesai Paling Awal</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Peristiwa paling lampau (*Past of Past*) yang selesai sebelum peristiwa kedua terjadi.
                    </p>
                  </div>
                </div>

                {/* Card 2: Simple Past */}
                <div 
                  onClick={() => handleSelectPastPerfPoint('v2')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPastPerfPoint === 'v2'
                      ? 'bg-indigo-50 border-indigo-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-indigo-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-indigo-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#4f46e5' }}
                    className="w-9 h-9 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-xs font-black text-white shrink-0 mt-0.5"
                  >
                    2nd
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-indigo-800">Simple Past (V2)</span>
                      {selectedPastPerfPoint === 'v2' && (
                        <span className="text-[10px] font-black bg-indigo-200 text-indigo-950 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Terjadi Menyusul</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Peristiwa kedua di masa lampau yang terjadi setelah aksi pertama sudah tuntas.
                    </p>
                  </div>
                </div>

                {/* Card 3: Sekarang (Now) */}
                <div 
                  onClick={() => handleSelectPastPerfPoint('now')}
                  className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-start gap-3 ${
                    selectedPastPerfPoint === 'now'
                      ? 'bg-amber-50 border-amber-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-yellow-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-yellow-50/50'
                  }`}
                >
                  <div 
                    style={{ backgroundColor: '#f59e0b' }}
                    className="min-w-9 h-9 px-1.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-[11px] font-black text-slate-950 shrink-0 mt-0.5"
                  >
                    NOW
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="block text-sm font-black text-amber-800">Sekarang (Now)</span>
                      {selectedPastPerfPoint === 'now' && (
                        <span className="text-[10px] font-black bg-yellow-200 text-amber-950 px-2 py-0.5 rounded-md border border-slate-900">
                          Aktif
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-900 block">Posisi: Titik Waktu Cerita</span>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Waktu saat penutur berbicara. Kedua peristiwa lampau tersebut sudah selesai sebelumnya.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2 Skenario Perbandingan (Clickable & Reactive) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Skenario A: Bersamaan */}
                <div 
                  onClick={() => handleSelectPastPerfPoint('v2')}
                  className={`p-5 rounded-2xl border-[3px] transition-all cursor-pointer space-y-2.5 ${
                    selectedPastPerfPoint === 'v2'
                      ? 'bg-indigo-50 border-indigo-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-indigo-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-700 uppercase bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-lg inline-block">
                      Skenario A: Terjadi Bersamaan (V2 + V2)
                    </span>
                    {selectedPastPerfPoint === 'v2' && (
                      <span className="text-[10px] font-black bg-indigo-200 text-indigo-950 px-2 py-0.5 rounded-md border border-slate-900">
                        Aktif
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-slate-900 font-mono">
                      &ldquo;The train <span className="underline text-indigo-600">left</span> when we <span className="underline text-indigo-600">arrived</span>.&rdquo;
                    </p>
                    <AudioSpeakerButton text="The train left when we arrived." size="sm" />
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Kedua kata kerja berbentuk <strong>V2</strong>. Artinya: Tepat saat kami sampai di peron, kereta langsung berangkat bersamaan (kami sempat naik).
                  </p>
                </div>

                {/* Skenario B: Kereta Berangkat Duluan */}
                <div 
                  onClick={() => handleSelectPastPerfPoint('had')}
                  className={`p-5 rounded-2xl border-[3px] transition-all cursor-pointer space-y-2.5 ${
                    selectedPastPerfPoint === 'had'
                      ? 'bg-purple-50 border-purple-600 shadow-[4px_4px_0px_0px_#26324b] ring-2 ring-purple-400'
                      : 'bg-white border-slate-900 shadow-[3px_3px_0px_0px_#26324b] hover:bg-purple-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-purple-900 uppercase bg-purple-200 border border-purple-400 px-2.5 py-0.5 rounded-lg inline-block">
                      Skenario B: Kereta Berangkat Lebih Dulu (had V3 + V2)
                    </span>
                    {selectedPastPerfPoint === 'had' && (
                      <span className="text-[10px] font-black bg-purple-300 text-purple-950 px-2 py-0.5 rounded-md border border-slate-900">
                        Aktif
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-purple-950 font-mono">
                      &ldquo;The train <span className="underline text-purple-700 font-black">had already left</span> when we arrived.&rdquo;
                    </p>
                    <AudioSpeakerButton text="The train had already left when we arrived." size="sm" />
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Memakai <strong>had + V3</strong> pada kereta. Artinya: Kereta sudah jalan duluan sebelum kami tiba (kami ketinggalan kereta).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Will vs Be Going To vs Would */}
        {activeTab === 'future-vs-pastfuture' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm">
            <div className="p-6 rounded-2xl bg-amber-100/60 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <span className="font-black text-slate-900 block text-base bg-amber-300 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b] inline-block">
                Will + V1 (Spontan)
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                Keputusan yang dibuat secara mendadak atau spontan saat berbicara tanpa rencana sebelumnya.
              </p>
              <div className="p-3.5 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-mono font-bold text-slate-900 flex items-center justify-between">
                <span>&ldquo;The phone is ringing. I will pick it up.&rdquo;</span>
                <AudioSpeakerButton text="The phone is ringing. I will pick it up." size="sm" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-sky-100/60 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <span className="font-black text-slate-900 block text-base bg-sky-300 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b] inline-block">
                Be Going To (Rencana)
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                Rencana atau niat yang sudah dipersiapkan sebelumnya, atau ada bukti visual nyata di depan mata.
              </p>
              <div className="p-3.5 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-mono font-bold text-slate-900 flex items-center justify-between">
                <span>&ldquo;Look at those dark clouds! It is going to rain.&rdquo;</span>
                <AudioSpeakerButton text="Look at those dark clouds! It is going to rain." size="sm" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-100/60 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3">
              <span className="font-black text-slate-900 block text-base bg-emerald-300 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b] inline-block">
                Would + V1 (Past Future)
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                Menyatakan janji atau rencana di masa lalu yang belum tentu terlaksana.
              </p>
              <div className="p-3.5 rounded-xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-mono font-bold text-slate-900 flex items-center justify-between">
                <span>&ldquo;He promised he would come yesterday.&rdquo;</span>
                <AudioSpeakerButton text="He promised he would come yesterday." size="sm" />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}