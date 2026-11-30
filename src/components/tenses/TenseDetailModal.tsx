"use client";

import React from 'react';
import { TenseItem } from '@/types/tense';
import { RiCloseLine, RiShieldCheckFill, RiAlertFill, RiTimeLine } from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { playClickSound } from '@/lib/sound';

interface Props {
  tense: TenseItem | null;
  onClose: () => void;
}

export function TenseDetailModal({ tense, onClose }: Props) {
  if (!tense) return null;

  const handleClose = () => {
    playClickSound();
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border-4 border-slate-900 shadow-[8px_8px_0px_0px_#26324b] space-y-5 relative my-8 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="btn-pop absolute top-5 right-5 w-9 h-9 rounded-xl bg-pink-400 hover:bg-pink-500 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center transition"
          aria-label="Tutup"
        >
          <RiCloseLine className="w-5 h-5 font-black" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
              {tense.name}
            </h3>
            <span className={`text-xs font-black px-2.5 py-0.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
              tense.priority 
                ? 'bg-emerald-300 text-slate-900' 
                : 'bg-slate-200 text-slate-800'
            }`}>
              {tense.priorityLabel}
            </span>
          </div>
          <p className="text-xs text-slate-600 font-bold">
            Kombinasi Logika: {tense.time} × {tense.event}
          </p>
        </div>

        {/* Core Function */}
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs sm:text-sm text-slate-800 leading-relaxed font-sans">
          <strong className="block text-slate-900 font-black mb-1">Fungsi & Konteks Penggunaan:</strong>
          {tense.function}
        </div>

        {/* Formula Comparison (Verbal vs Nominal) */}
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-sky-100/70 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1.5">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <RiShieldCheckFill className="w-4 h-4 text-emerald-600" />
              <span>Rumus Kalimat Verbal (+)</span>
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm sm:text-base font-mono font-black text-indigo-900">
                {tense.formulaPos}
              </span>
              <AudioSpeakerButton text={tense.exampleVerbal.en} size="sm" />
            </div>
            <p className="text-xs text-slate-700 font-medium italic">
              Contoh: &ldquo;{tense.exampleVerbal.en}&rdquo; ({tense.exampleVerbal.id})
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-100/70 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1.5">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <RiShieldCheckFill className="w-4 h-4 text-purple-600" />
              <span>Rumus Kalimat Nominal (To Be + A.N.A)</span>
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm sm:text-base font-mono font-black text-purple-950">
                {tense.nominalPos}
              </span>
              <AudioSpeakerButton text={tense.exampleNominal.en} size="sm" />
            </div>
            <p className="text-xs text-slate-700 font-medium italic">
              Contoh: &ldquo;{tense.exampleNominal.en}&rdquo; ({tense.exampleNominal.id})
            </p>
          </div>
        </div>

        {/* Time Signals & Traps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-100/70 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1">
            <div className="flex items-center gap-1.5 text-slate-900 font-black">
              <RiTimeLine className="w-4 h-4 text-emerald-700" />
              <span>Sinyal Waktu:</span>
            </div>
            <p className="text-slate-800 font-bold font-mono text-[11px]">
              {tense.timeMarkers.join(', ')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-100/70 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1 text-rose-950">
            <div className="flex items-center gap-1.5 font-black text-rose-900">
              <RiAlertFill className="w-4 h-4 text-rose-600" />
              <span>Jebakan Sering Terjadi:</span>
            </div>
            <p className="text-slate-800 font-medium">
              {tense.commonTrap}
            </p>
          </div>
        </div>

        {/* Footer Close */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="btn-pop w-full py-3 rounded-2xl bg-yellow-300 hover:bg-yellow-400 text-slate-900 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] font-black text-sm transition"
          >
            Tutup Jendela Ini
          </button>
        </div>
      </div>
    </div>
  );
}
