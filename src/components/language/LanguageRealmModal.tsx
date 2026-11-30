"use client";

import React from 'react';
import { languageTracks } from '@/data/languages';
import { RiCloseFill, RiGlobalLine, RiCheckFill, RiInformationLine, RiArrowRightLine } from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

interface LanguageRealmModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguageId: string;
  onSelectLanguage: (id: string) => void;
}

export function LanguageRealmModal({
  isOpen,
  onClose,
  currentLanguageId,
  onSelectLanguage,
}: LanguageRealmModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white border-4 border-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-[8px_8px_0px_0px_#26324b] relative max-h-[90vh] overflow-y-auto"
      >
        
        {/* Header Modal */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-slate-900">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex items-center justify-center text-slate-900">
              <RiGlobalLine className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-xl text-slate-900">
                Pilih Bahasa Pembelajaran & Ujian
              </h3>
              <p className="text-xs font-bold text-slate-600 font-sans">
                KyuNext dirancang multi-bahasa: Pembelajaran Konsep & Latihan Ujian Resmi.
              </p>
            </div>
          </div>

          <button
            onClick={() => { playClickSound(); onClose(); }}
            className="p-2 rounded-xl bg-slate-100 hover:bg-pink-300 border-2 border-slate-900 text-slate-900 shadow-[2px_2px_0px_0px_#26324b] transition-all cursor-pointer"
          >
            <RiCloseFill className="w-5 h-5 stroke-[2px]" />
          </button>
        </div>

        {/* List Tracks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          {languageTracks.map((track) => {
            const isActive = track.id === currentLanguageId;
            const isAvailable = track.status === 'active';

            return (
              <div
                key={track.id}
                onClick={() => {
                  playClickSound();
                  onSelectLanguage(track.id);
                  onClose();
                }}
                className={`p-5 rounded-2xl border-[3px] border-slate-900 transition-all relative cursor-pointer ${
                  isActive
                    ? 'bg-yellow-200 shadow-[5px_5px_0px_0px_#26324b] -translate-y-1'
                    : 'bg-white hover:bg-slate-50 shadow-[3px_3px_0px_0px_#26324b]'
                }`}
              >
                {/* Badge Status */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border-2 border-slate-900 ${
                    isActive
                      ? 'bg-yellow-400 text-slate-900'
                      : isAvailable
                      ? 'bg-emerald-300 text-slate-900'
                      : 'bg-amber-200 text-slate-900'
                  }`}>
                    {track.badge}
                  </span>
                  
                  {isActive ? (
                    <span className="flex items-center gap-1 text-xs font-black text-slate-900">
                      <RiCheckFill className="w-4 h-4 text-emerald-700" />
                      <span>Sedang Aktif</span>
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500 font-mono font-bold">
                      KODE: {track.code}
                    </span>
                  )}
                </div>

                <div className="space-y-1 mb-3">
                  <h4 className="font-black text-lg text-slate-900 flex items-center justify-between">
                    <span>{track.name}</span>
                    <span className="text-xs text-slate-500 font-bold">{track.nativeName}</span>
                  </h4>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed font-sans line-clamp-2">
                    {track.description}
                  </p>
                </div>

                {/* Target Exam Modules */}
                <div className="space-y-1.5 pt-2 border-t-2 border-slate-200">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-black">
                    Target Latihan Ujian:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {track.examModules.map((exam, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-900 border border-slate-900 font-bold"
                      >
                        {exam.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action button inside card */}
                <div className="mt-4 pt-2">
                  {isActive ? (
                    <div className="w-full py-2 text-center text-xs font-black text-slate-900 bg-yellow-400 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                      Sedang Aktif
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="w-full py-2 text-center text-xs font-black text-slate-900 bg-white hover:bg-sky-200 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Lihat Kurikulum & Ujian</span>
                      <RiArrowRightLine className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Roadmap Footer */}
        <div className="p-4 rounded-2xl bg-amber-100 border-[3px] border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-[3px_3px_0px_0px_#26324b]">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <RiInformationLine className="w-5 h-5 text-slate-900 shrink-0" />
            <span>Klik bahasa apa pun untuk melihat detail silabus modul pembelajaran dan target ujian resminya.</span>
          </div>
          <button
            onClick={() => { playClickSound(); onClose(); }}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black transition shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
