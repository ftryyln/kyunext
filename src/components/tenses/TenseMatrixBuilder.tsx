"use client";

import React, { useState } from 'react';
import { TimeType, EventType, TenseItem } from '@/types/tense';
import { tensesData } from '@/data/tenses';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { RiArrowRightLine, RiShieldCheckFill, RiBookOpenLine } from 'react-icons/ri';
import { playClickSound, playCraftSound } from '@/lib/sound';

export function TenseMatrixBuilder() {
  const [selectedTime, setSelectedTime] = useState<TimeType>('Present');
  const [selectedEvent, setSelectedEvent] = useState<EventType>('Simple');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const activeTense: TenseItem = tensesData.find(
    t => t.time === selectedTime && t.event === selectedEvent
  ) || tensesData[0];

  const handleSelectTime = (time: TimeType) => {
    playClickSound();
    setSelectedTime(time);
    triggerCraft();
  };

  const handleSelectEvent = (evt: EventType) => {
    playClickSound();
    setSelectedEvent(evt);
    triggerCraft();
  };

  const triggerCraft = () => {
    setIsSynthesizing(true);
    playCraftSound();
    setTimeout(() => {
      setIsSynthesizing(false);
    }, 200);
  };

  const timeOptions: { label: TimeType; sub: string; tag: string }[] = [
    { label: 'Present', sub: 'V1 / am, is, are', tag: 'Waktu Sekarang' },
    { label: 'Past', sub: 'V2 / was, were', tag: 'Waktu Lampau' },
    { label: 'Future', sub: 'will + V1', tag: 'Akan Datang' },
    { label: 'Past Future', sub: 'would + V1', tag: 'Rencana Lampau' }
  ];

  const eventOptions: { label: EventType; sub: string; tag: string }[] = [
    { label: 'Simple', sub: 'Umum / Rutinitas', tag: 'Biasa' },
    { label: 'Continuous', sub: 'be + V-ing', tag: 'Sedang Berjalan' },
    { label: 'Perfect', sub: 'have/has/had + V3', tag: 'Sudah Selesai' },
    { label: 'Perfect Continuous', sub: 'have been + V-ing', tag: 'Masih Berlanjut' }
  ];

  return (
    <section id="matrix-builder" className="scroll-mt-28 space-y-6">
      {/* Header Modul */}
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-2xl bg-yellow-400 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex items-center justify-center font-black text-slate-900 text-lg">
          1
        </span>
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Perakit Rumus 16 Tenses (Matriks 4×4)
          </h2>
          <p className="text-slate-600 text-sm font-bold">
            Pilih 1 Waktu dan 1 Sifat Peristiwa untuk melihat bagaimana rumus kalimat tersusun secara otomatis.
          </p>
        </div>
      </div>

      <div className="card-pop p-6 sm:p-8 space-y-6 bg-white">
        {/* Pilihan Waktu dan Sifat Peristiwa */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Langkah 1: Waktu */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 rounded-xl bg-yellow-300 border-2 border-slate-900 text-slate-900 text-xs inline-flex items-center justify-center font-black shadow-[1px_1px_0px_0px_#26324b]">
                  A
                </span>
                Langkah 1: Pilih Waktu
              </label>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-yellow-200 border-2 border-slate-900 text-slate-900">
                {selectedTime}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {timeOptions.map((item) => {
                const isSelected = selectedTime === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectTime(item.label)}
                    className={`p-3.5 rounded-2xl border-[3px] border-slate-900 text-left transition-all duration-150 flex flex-col justify-between h-22 relative cursor-pointer ${
                      isSelected
                        ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#26324b] -translate-y-1'
                        : 'bg-white hover:bg-yellow-50 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-black text-slate-900">{item.label}</span>
                      <span className="text-[10px] font-bold text-slate-600">{item.tag}</span>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-lg font-mono font-bold bg-white text-slate-900 border border-slate-900 w-max shadow-[1px_1px_0px_0px_#26324b]">
                      {item.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Langkah 2: Peristiwa */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 rounded-xl bg-pink-300 border-2 border-slate-900 text-slate-900 text-xs inline-flex items-center justify-center font-black shadow-[1px_1px_0px_0px_#26324b]">
                  B
                </span>
                Langkah 2: Sifat Peristiwa
              </label>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-pink-200 border-2 border-slate-900 text-slate-900">
                {selectedEvent}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {eventOptions.map((item) => {
                const isSelected = selectedEvent === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectEvent(item.label)}
                    className={`p-3.5 rounded-2xl border-[3px] border-slate-900 text-left transition-all duration-150 flex flex-col justify-between h-22 relative cursor-pointer ${
                      isSelected
                        ? 'bg-pink-300 shadow-[4px_4px_0px_0px_#26324b] -translate-y-1'
                        : 'bg-white hover:bg-pink-50 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-black text-slate-900">{item.label}</span>
                      <span className="text-[10px] font-bold text-slate-600">{item.tag}</span>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-lg font-mono font-bold bg-white text-slate-900 border border-slate-900 w-max shadow-[1px_1px_0px_0px_#26324b]">
                      {item.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Hasil Penggabungan Waktu + Peristiwa */}
        <div className="bg-sky-100 rounded-3xl p-5 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
            <span className="text-xs font-bold text-slate-500">Waktu:</span>
            <span className="font-black text-sm text-slate-900">{selectedTime}</span>
          </div>

          <span className="text-xl font-black text-slate-900">+</span>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
            <span className="text-xs font-bold text-slate-500">Peristiwa:</span>
            <span className="font-black text-sm text-slate-900">{selectedEvent}</span>
          </div>

          <RiArrowRightLine className="w-5 h-5 text-slate-900 hidden sm:block stroke-[2px]" />

          <div className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-yellow-400 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] transition-transform ${
            isSynthesizing ? 'scale-105 rotate-1' : ''
          }`}>
            <span className="tracking-tight uppercase font-black text-sm sm:text-base text-slate-900">{activeTense.name}</span>
          </div>
        </div>

        {/* Detail Rumus & Contoh Kalimat */}
        <div className="rounded-3xl p-6 sm:p-7 border-[3px] border-slate-900 bg-white space-y-6 shadow-[4px_4px_0px_0px_#26324b]">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-slate-200">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-black text-slate-900">
                {activeTense.name}
              </h3>
              <span className={`text-xs font-black px-3 py-1 rounded-full border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
                activeTense.priority 
                  ? 'bg-emerald-300 text-slate-900' 
                  : 'bg-slate-100 text-slate-700'
              }`}>
                {activeTense.priorityLabel}
              </span>
            </div>

            <div className="text-xs font-bold text-slate-600">
              Logika: <span className="font-black text-slate-900">{activeTense.formulaBreakdown.timeComponent}</span> + <span className="font-black text-slate-900">{activeTense.formulaBreakdown.eventComponent}</span>
            </div>
          </div>

          {/* Kolom Rumus Verbal & Nominal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Rumus Verbal */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-black uppercase text-slate-800 block mb-2 flex items-center gap-2">
                  <RiShieldCheckFill className="w-5 h-5 text-emerald-600" />
                  <span>Rumus Verbal Positif (+)</span>
                </span>
                <div className="bg-emerald-50 border-[3px] border-slate-900 rounded-2xl p-4 flex items-center justify-between shadow-[3px_3px_0px_0px_#26324b]">
                  <span className="text-base sm:text-lg font-mono font-black text-slate-900">
                    {activeTense.formulaPos}
                  </span>
                  <AudioSpeakerButton text={activeTense.exampleVerbal.en} size="md" />
                </div>
              </div>

              {/* Variasi Negatif & Tanya */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                <div className="bg-slate-50 p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  <span className="text-slate-500 block text-[10px] font-black uppercase mb-0.5">Bentuk Negatif (-)</span>
                  <span className="text-slate-900 font-mono font-black">{activeTense.formulaNeg}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  <span className="text-slate-500 block text-[10px] font-black uppercase mb-0.5">Bentuk Tanya (?)</span>
                  <span className="text-slate-900 font-mono font-black">{activeTense.formulaQue}</span>
                </div>
              </div>

              {/* Contoh Kalimat Verbal */}
              <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 space-y-1 shadow-[3px_3px_0px_0px_#26324b]">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  Contoh Kalimat Verbal:
                </span>
                <div className="text-sm font-bold text-slate-900 italic flex items-center justify-between gap-2">
                  <span>&ldquo;{activeTense.exampleVerbal.en}&rdquo;</span>
                  <AudioSpeakerButton text={activeTense.exampleVerbal.en} size="sm" />
                </div>
                <p className="text-xs font-bold text-slate-600 not-italic">
                  Artinya: &ldquo;{activeTense.exampleVerbal.id}&rdquo;
                </p>
              </div>
            </div>

            {/* Rumus Nominal & Tips */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-black uppercase text-slate-800 block mb-2 flex items-center gap-2">
                  <RiBookOpenLine className="w-5 h-5 text-indigo-600" />
                  <span>Rumus Nominal (To Be + ANA)</span>
                </span>
                <div className="bg-indigo-50 border-[3px] border-slate-900 rounded-2xl p-4 flex items-center justify-between shadow-[3px_3px_0px_0px_#26324b]">
                  <span className="text-base sm:text-lg font-mono font-black text-slate-900">
                    {activeTense.nominalPos}
                  </span>
                  <AudioSpeakerButton text={activeTense.exampleNominal.en} size="md" />
                </div>
              </div>

              {/* Contoh Kalimat Nominal */}
              <div className="p-4 rounded-2xl bg-white border-2 border-slate-900 space-y-1 shadow-[3px_3px_0px_0px_#26324b]">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  Contoh Kalimat Nominal:
                </span>
                <div className="text-sm font-bold text-slate-900 italic flex items-center justify-between gap-2">
                  <span>&ldquo;{activeTense.exampleNominal.en}&rdquo;</span>
                  <AudioSpeakerButton text={activeTense.exampleNominal.en} size="sm" />
                </div>
                <p className="text-xs font-bold text-slate-600 not-italic">
                  Artinya: &ldquo;{activeTense.exampleNominal.id}&rdquo;
                </p>
              </div>

              {/* Tips Cepat */}
              <div className="p-4 rounded-2xl bg-yellow-200 border-2 border-slate-900 text-xs text-slate-900 space-y-1 shadow-[3px_3px_0px_0px_#26324b]">
                <strong className="block text-slate-900 font-black">Tips Cepat Ingatan:</strong>
                <p className="leading-relaxed font-bold">
                  {activeTense.memoryHook}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
