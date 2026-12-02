"use client";

import React from 'react';
import {
  RiSparklingFill,
  RiBookOpenLine,
  RiFileList3Line,
  RiArrowRightLine,
  RiGlobalLine,
  RiCheckDoubleFill
} from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

interface LandingPerkenalanProps {
  onSelectLanguageAndEnter: (languageId: string, tab?: 'learning' | 'exams') => void;
  onEnterCPNS?: () => void;
}

export function LandingPerkenalan({
  onSelectLanguageAndEnter,
  onEnterCPNS
}: LandingPerkenalanProps) {
  return (
    <div className="space-y-10">
      {/* ============================================================== */}
      {/* 1. HERO RINGKAS & FOKUS                                        */}
      {/* ============================================================== */}
      <section className="card-pop p-6 sm:p-10 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-yellow-300 border-2 border-slate-900 rounded-xl shadow-[2px_2px_0px_0px_#26324b] text-slate-900 text-xs font-black">
              <RiBookOpenLine className="w-4 h-4" />
              <span>RUANG BELAJAR MANDIRI • RUNTUT &amp; FOKUS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.2] font-display">
              Belajar Bahasa Inggris &amp;{' '}
              <span className="inline-block bg-pink-400 text-white border-[3px] border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_#26324b] px-3 py-0.5 mt-1 sm:mt-0">
                Latihan Ujian
              </span>{' '}
              Lebih Terarah
            </h1>

            <p className="text-slate-700 text-sm sm:text-base font-bold leading-relaxed max-w-2xl">
              Materi dan latihan soal dipisahkan ke halaman masing-masing agar nyaman dipelajari selangkah demi selangkah — mulai dari 16 Tenses, 37 Topik Grammar TOEFL ITP, IELTS Writing &amp; Speaking, Bank 539 Soal (termasuk BUMN AKHLAK), hingga Simulasi SKD CPNS 110 Soal + Figural SVG.
            </p>

            {/* 3 Tombol Tujuan Utama */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onSelectLanguageAndEnter('en', 'learning');
                }}
                className="btn-pop px-5 py-3 rounded-2xl bg-yellow-300 hover:bg-yellow-400 text-slate-900 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
              >
                <RiBookOpenLine className="w-4 h-4" />
                <span>1. Mulai Materi Inggris</span>
                <RiArrowRightLine className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onSelectLanguageAndEnter('en', 'exams');
                }}
                className="btn-pop px-5 py-3 rounded-2xl bg-pink-400 hover:bg-pink-500 text-white text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
              >
                <RiFileList3Line className="w-4 h-4" />
                <span>2. Bank Soal &amp; AKHLAK (539)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onEnterCPNS && onEnterCPNS();
                }}
                className="btn-pop px-5 py-3 rounded-2xl bg-emerald-300 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
              >
                <RiSparklingFill className="w-4 h-4" />
                <span>3. SKD CPNS (110 Soal)</span>
              </button>
            </div>
          </div>

          {/* Ringkasan Angka Singkat */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
            <div className="p-4 rounded-2xl bg-amber-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">37</span>
              <span className="text-xs font-black text-slate-800">Topik Grammar &amp; 16 Tenses</span>
            </div>
            <div className="p-4 rounded-2xl bg-pink-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">539</span>
              <span className="text-xs font-black text-slate-800">Bank Soal Inggris &amp; AKHLAK</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">110</span>
              <span className="text-xs font-black text-slate-800">Simulasi CAT SKD CPNS</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. ALUR BELAJAR 3 LANGKAH BERURUTAN                            */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-1">
          <span className="inline-block bg-sky-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider">
            Alur Belajar Runtut
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Pilih Tujuan Anda Hari Ini
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Langkah 1: Materi Inggris */}
          <div className="card-pop p-6 bg-yellow-100 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-xl bg-white border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b]">
                  Langkah 1 • Materi
                </span>
                <RiBookOpenLine className="w-5 h-5 text-slate-900" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-display">
                Materi Bahasa Inggris (4 Bab)
              </h3>
              <ul className="space-y-1.5 text-xs font-bold text-slate-800">
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Bab 1: 16 Tenses (Matriks 4×4, Garis Waktu, Tabel)</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Bab 2: 37 Topik Grammar (Verbal/Nominal + 10 Tab)</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Bab 3 &amp; 4: Jembatan Keledai, Flashcards, IELTS Writing/Speaking &amp; AWL</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                onSelectLanguageAndEnter('en', 'learning');
              }}
              className="btn-pop w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
            >
              <span>Buka Halaman Materi</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>

          {/* Langkah 2: Bank Soal Inggris */}
          <div className="card-pop p-6 bg-pink-100 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-xl bg-white border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b]">
                  Langkah 2 • Latihan
                </span>
                <RiFileList3Line className="w-5 h-5 text-slate-900" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-display">
                Bank Soal &amp; AKHLAK (539 Soal)
              </h3>
              <ul className="space-y-1.5 text-xs font-bold text-slate-800">
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0 mt-0.5" />
                  <span><strong>TOEFL Structure (209 Soal)</strong> + Mini-Test 40 Soal &amp; Simulasi Skor 310–677</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0 mt-0.5" />
                  <span><strong>BUMN Core Values AKHLAK (30)</strong> + Inggris BUMN, CPNS, IELTS</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0 mt-0.5" />
                  <span>Radar Kelemahan Topik &amp; Mode &ldquo;Ulangi Soal Salah&rdquo; otomatis</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                onSelectLanguageAndEnter('en', 'exams');
              }}
              className="btn-pop w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
            >
              <span>Buka Halaman Soal</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>

          {/* Langkah 3: Portal SKD CPNS */}
          <div className="card-pop p-6 bg-emerald-100 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-xl bg-white border-2 border-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b]">
                  Portal Terpisah • CPNS
                </span>
                <RiSparklingFill className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-display">
                Simulasi SKD CPNS (110 Soal)
              </h3>
              <ul className="space-y-1.5 text-xs font-bold text-slate-800">
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>30 TWK, 35 TIU, &amp; 45 TKP lengkap dengan timer 100 menit</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Kalkulasi ambang batas resmi &amp; pembobotan TKP 1–5</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Variasi Paket A/B/C + 10 Soal Figural TIU Visual (SVG) &amp; Buku Saku SKD</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                onEnterCPNS && onEnterCPNS();
              }}
              className="btn-pop w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#26324b]"
            >
              <span>Buka Portal SKD CPNS</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. ROADMAP BAHASA LAIN (RINGKAS 1 BARIS)                       */}
      {/* ============================================================== */}
      <section className="card-pop p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-200 border-2 border-slate-900 flex items-center justify-center shrink-0">
            <RiGlobalLine className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <h3 className="font-black text-sm text-slate-900 font-display">
              Roadmap Bahasa Berikutnya (Segera Hadir)
            </h3>
            <p className="text-xs font-bold text-slate-600">
              Intip silabus pengembangan bahasa Jepang, Korea, dan Jerman:
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ja', label: '🇯🇵 Jepang (JLPT)', bg: 'bg-sky-100 hover:bg-sky-200' },
            { id: 'ko', label: '🇰🇷 Korea (TOPIK)', bg: 'bg-pink-100 hover:bg-pink-200' },
            { id: 'de', label: '🇩🇪 Jerman (Goethe)', bg: 'bg-emerald-100 hover:bg-emerald-200' }
          ].map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => {
                playClickSound();
                onSelectLanguageAndEnter(lang.id, 'learning');
              }}
              className={`px-3.5 py-2 rounded-xl border-2 border-slate-900 text-xs font-black text-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer transition ${lang.bg}`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
