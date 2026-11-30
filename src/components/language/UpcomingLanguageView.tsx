"use client";

import React from 'react';
import { LanguageTrack } from '@/data/languages';
import { 
  RiBookOpenLine, 
  RiFileList3Line, 
  RiArrowRightLine, 
  RiInformationLine, 
  RiTimeLine, 
  RiArrowLeftLine,
  RiSparklingFill
} from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

interface UpcomingLanguageViewProps {
  track: LanguageTrack;
  onBackToEnglish: () => void;
}

export function UpcomingLanguageView({ track, onBackToEnglish }: UpcomingLanguageViewProps) {
  return (
    <div className="space-y-8">
      {/* Banner Bahasa Terpilih */}
      <div className="card-pop p-6 sm:p-8 space-y-4 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black px-3 py-1 rounded-xl bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
              {track.badge}
            </span>
            <span className="text-xs font-bold text-slate-600">
              Kode Bahasa: {track.code} · {track.nativeName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => { playClickSound(); onBackToEnglish(); }}
            className="btn-pop inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-yellow-300 hover:bg-yellow-400 text-slate-900 text-xs sm:text-sm font-black border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] transition"
          >
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Kembali ke Bahasa Inggris (Aktif)</span>
          </button>
        </div>

        <div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
            {track.name} ({track.nativeName})
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-bold mt-2 max-w-3xl leading-relaxed">
            {track.description}
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs sm:text-sm text-slate-900 font-medium">
          <RiInformationLine className="w-5 h-5 text-amber-700 shrink-0" />
          <span>
            Database soal dan kurikulum interaktif untuk {track.name} sedang dalam proses perakitan berstandar ujian internasional. Berikut adalah rancangan kategorisasi modulnya:
          </span>
        </div>
      </div>

      {/* Grid 2 Kategori: Pembelajaran Bahasa vs Latihan Ujian */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        
        {/* Kategori 1: Pembelajaran Bahasa */}
        <div className="card-pop p-6 sm:p-8 space-y-6 bg-white">
          <div className="space-y-1">
            <span className="inline-block bg-purple-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
              Kategori 1: Materi & Teori
            </span>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 font-display">
              <RiBookOpenLine className="w-5 h-5 text-indigo-700" />
              <span>Pembelajaran Bahasa {track.name}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-bold mt-1">
              Kurikulum konsep tata bahasa, aksara, aturan kalimat, dan pola kata.
            </p>
          </div>

          <div className="space-y-3.5">
            {track.learningModules.map((module, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-slate-900 font-display">
                    {idx + 1}. {module.title}
                  </h4>
                  <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-sky-200 text-slate-900 border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                    {module.topicsCount}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {module.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Kategori 2: Latihan Ujian Resmi */}
        <div className="card-pop p-6 sm:p-8 space-y-6 bg-white">
          <div className="space-y-1">
            <span className="inline-block bg-emerald-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
              Kategori 2: Tes Terstandarisasi
            </span>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 font-display">
              <RiFileList3Line className="w-5 h-5 text-emerald-700" />
              <span>Latihan Ujian Resmi {track.name}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-bold mt-1">
              Bank soal simulasi persiapan sertifikasi kemampuan bahasa dan kerja.
            </p>
          </div>

          <div className="space-y-3.5">
            {track.examModules.map((exam, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-slate-900 font-display">
                    {exam.name}
                  </h4>
                  <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-amber-200 text-slate-900 border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                    {exam.questionCount} Soal Target
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {exam.description}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-amber-900 font-bold pt-1">
                  <RiTimeLine className="w-4 h-4" />
                  <span>Tahap Penyusunan Bank Soal</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Action Footer */}
      <div className="card-pop bg-yellow-200 p-6 sm:p-8 text-center space-y-3">
        <h4 className="font-black text-lg sm:text-xl text-slate-900 font-display">
          Ingin mencoba latihan yang sudah aktif sekarang?
        </h4>
        <p className="text-xs sm:text-sm text-slate-800 font-bold max-w-xl mx-auto">
          Modul Bahasa Inggris telah lengkap dengan 16 Tenses, logika 4x4, garis waktu, dan 250 soal latihan ujian TOEFL, IELTS, CPNS, dan BUMN.
        </p>
        <button
          type="button"
          onClick={() => { playClickSound(); onBackToEnglish(); }}
          className="btn-pop inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-pink-400 hover:bg-pink-500 text-white text-xs sm:text-sm font-black border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] transition"
        >
          <span>Buka Modul Bahasa Inggris</span>
          <RiArrowRightLine className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
