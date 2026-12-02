"use client";

import React from 'react';
import { 
  RiSparklingFill, 
  RiBookOpenLine, 
  RiFileList3Line, 
  RiArrowRightLine, 
  RiGlobalLine, 
  RiCheckDoubleFill,
  RiLightbulbFlashLine,
  RiTimeLine,
  RiShieldCheckFill,
  RiExchangeLine
} from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';
import { languageTracks } from '@/data/languages';

interface LandingPerkenalanProps {
  onSelectLanguageAndEnter: (languageId: string) => void;
  onEnterCPNS?: () => void;
}

export function LandingPerkenalan({ onSelectLanguageAndEnter, onEnterCPNS }: LandingPerkenalanProps) {
  const scrollTo = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-16">
      
      {/* ============================================================== */}
      {/* 1. HERO PERKENALAN PLATFORM                                     */}
      {/* ============================================================== */}
      <section className="card-pop p-6 sm:p-12 relative overflow-hidden bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Sisi Kiri: Judul & Pengantar Ramah */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Sticker Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-yellow-300 border-[3px] border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#26324b] text-slate-900 text-xs sm:text-sm font-black">
              <RiBookOpenLine className="w-4 h-4 text-slate-900" />
              <span>CATATAN &amp; RUANG BELAJAR BERSAMA</span>
            </div>

            {/* Judul Utama */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.25] font-display">
              Belajar Bareng &amp; <br />
              Latihan Soal{' '}
              <span className="inline-block bg-pink-400 text-white border-[3px] border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_#26324b] -rotate-1 px-3 sm:px-4 py-0.5 sm:py-1 mt-1 sm:mt-0 align-baseline">
                Lebih Santai
              </span>
            </h1>

            {/* Paragraf Pengantar Bersahabat */}
            <p className="text-slate-700 text-base sm:text-lg font-bold leading-relaxed max-w-2xl">
              Ruang belajar mandiri untuk kita pakai sendiri dan bareng teman-teman. Di sini kita kumpulin ringkasan logika 16 tenses, rumus verbal vs nominal, dan bank latihan soal (BUMN, CPNS, TOEFL, IELTS) tanpa jargon berbelit.
            </p>

            {/* Tombol Aksi Awal */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => { playClickSound(); onSelectLanguageAndEnter('en'); }}
                className="btn-pop px-6 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-sm sm:text-base font-black flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
              >
                <RiGlobalLine className="w-5 h-5 text-slate-900" />
                <span>Belajar Bahasa Inggris</span>
                <RiArrowRightLine className="w-5 h-5 text-slate-900" />
              </button>

              <button
                type="button"
                onClick={() => { playClickSound(); onEnterCPNS && onEnterCPNS(); }}
                className="btn-pop px-6 py-3.5 rounded-2xl bg-emerald-300 hover:bg-emerald-400 text-slate-950 text-sm sm:text-base font-black flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
              >
                <RiSparklingFill className="w-5 h-5 text-slate-950" />
                <span>Simulasi SKD CPNS 2026 (110 Soal)</span>
              </button>
            </div>
          </div>

          {/* Sisi Kanan: 4 Stiker Statistik Menarik */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div 
              onClick={() => scrollTo('pillars-overview')}
              className="p-5 rounded-3xl bg-amber-200 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] text-center hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              <span className="block text-3xl sm:text-5xl font-black text-slate-900 font-display">
                16
              </span>
              <span className="text-xs sm:text-sm font-black text-slate-900 mt-1 block font-display">
                Tenses Matriks
              </span>
              <span className="text-[11px] font-bold text-slate-700">Logika 4x4 Tanpa Hafal</span>
            </div>

            <div 
              onClick={() => scrollTo('pillars-overview')}
              className="p-5 rounded-3xl bg-emerald-200 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] text-center hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              <span className="block text-3xl sm:text-5xl font-black text-slate-900 font-display">
                4
              </span>
              <span className="text-xs sm:text-sm font-black text-slate-900 mt-1 block font-display">
                Standar Ujian
              </span>
              <span className="text-[11px] font-bold text-slate-700">BUMN, CPNS, TOEFL, IELTS</span>
            </div>

            <div 
              onClick={() => scrollTo('pillars-overview')}
              className="p-5 rounded-3xl bg-pink-200 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] text-center hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              <span className="block text-3xl sm:text-5xl font-black text-slate-900 font-display">
                500+
              </span>
              <span className="text-xs sm:text-sm font-black text-slate-900 mt-1 block font-display">
                Bank Soal
              </span>
              <span className="text-[11px] font-bold text-slate-700">TOEFL, BUMN, CPNS & Audio</span>
            </div>

            <div 
              onClick={() => onSelectLanguageAndEnter('en')}
              className="p-5 rounded-3xl bg-sky-200 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] text-center hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              <span className="block text-3xl sm:text-5xl font-black text-slate-900 font-display">
                17+
              </span>
              <span className="text-xs sm:text-sm font-black text-slate-900 mt-1 block font-display">
                Web Referensi
              </span>
              <span className="text-[11px] font-bold text-slate-700">100% Gratis &amp; Resmi</span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. PILIHAN MATERI BELAJAR                                      */}
      {/* ============================================================== */}
      <section id="language-selection" className="scroll-mt-24 space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-pink-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3.5 py-1 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider">
            Pilihan Materi
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
            Pilih Ruang Belajar
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-bold">
            Pilih materi yang ingin dipelajari hari ini. Setiap bagian sudah dirapikan konsep dan latihannya.
          </p>
        </div>

        {/* 4 Kartu Bahasa Besar Neo-Brutalist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* KARTU 1: BAHASA INGGRIS (AKTIF & LENGKAP) */}
          <div className="card-pop bg-yellow-300 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-black bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  EN · English
                </span>
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-emerald-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  Aktif & Siap Belajar
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  Bahasa Inggris (English)
                </h3>
                <p className="text-slate-800 text-xs sm:text-sm font-bold mt-1">
                  Kuasai logika 16 Tenses lengkap tanpa hafalan buta dan siapkan diri menghadapi seleksi BUMN, CPNS, TOEFL, dan IELTS.
                </p>
              </div>

              {/* Fitur yang tersedia */}
              <div className="space-y-2 bg-white/80 p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs font-bold text-slate-900">
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Matriks Rumus 4x4 (16 Tenses Praktis)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Tata Bahasa Lanjutan (Pasif, Kondisional, Modal Perfect, Gerund, Konektor)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Aturan Verbal vs Nominal (ANA) & Flashcards</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>500+ Soal Latihan Mandiri &amp; TOEFL ITP (Listening Audio TTS, Structure 37 Topik, Reading)</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { playClickSound(); onSelectLanguageAndEnter('en'); }}
              className="btn-pop w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-base flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_0px_#26324b]"
            >
              <span>Masuk Ruang Belajar Bahasa Inggris</span>
              <RiArrowRightLine className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* KARTU 2: BAHASA JEPANG (SEGERA HADIR) */}
          <div className="card-pop bg-sky-200 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-black bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  JA · 日本語
                </span>
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-white text-slate-800 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  Segera Hadir
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  Bahasa Jepang (Nihongo)
                </h3>
                <p className="text-slate-800 text-xs sm:text-sm font-bold mt-1">
                  Kurikulum aksara Hiragana/Katakana, partikel dasar, dan persiapan ujian kemampuan bahasa Jepang JLPT (N5 hingga N1).
                </p>
              </div>

              {/* Rencana silabus */}
              <div className="space-y-2 bg-white/80 p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs font-bold text-slate-900">
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>Fondasi Aksara: Hiragana, Katakana, & Kanji Dasar</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>Sistem Partikel (wa, ga, o, ni, de, e, to)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>Bentuk Kata Kerja Masu, Te, Nai, & Kamus</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-sky-700 shrink-0" />
                  <span>Simulasi Ujian Resmi JLPT N5 - N3 & JFT-Basic</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { playClickSound(); onSelectLanguageAndEnter('ja'); }}
              className="btn-pop w-full py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-base flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
            >
              <span>Lihat Silabus Bahasa Jepang</span>
              <RiArrowRightLine className="w-5 h-5 text-slate-900" />
            </button>
          </div>

          {/* KARTU 3: BAHASA KOREA (SEGERA HADIR) */}
          <div className="card-pop bg-pink-200 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-black bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  KO · 한국어
                </span>
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-white text-slate-800 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  Segera Hadir
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  Bahasa Korea (Hangeul)
                </h3>
                <p className="text-slate-800 text-xs sm:text-sm font-bold mt-1">
                  Membaca Hangeul dalam 30 menit, memahami tingkatan kesopanan (Honorifics), dan simulasi tes TOPIK I & II serta EPS-TOPIK.
                </p>
              </div>

              {/* Rencana silabus */}
              <div className="space-y-2 bg-white/80 p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs font-bold text-slate-900">
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0" />
                  <span>Logika Huruf Hangeul (Vokal, Konsonan, Batchim)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0" />
                  <span>Tingkatan Bahasa: Formal, Sopan (Yo), & Akrab (Banmal)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0" />
                  <span>Partikel Kalimat & Konjugasi Kata Kerja</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-pink-700 shrink-0" />
                  <span>Latihan Soal TOPIK I/II & EPS-TOPIK Kerja Korea</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { playClickSound(); onSelectLanguageAndEnter('ko'); }}
              className="btn-pop w-full py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-base flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
            >
              <span>Lihat Silabus Bahasa Korea</span>
              <RiArrowRightLine className="w-5 h-5 text-slate-900" />
            </button>
          </div>

          {/* KARTU 4: BAHASA JERMAN (SEGERA HADIR) */}
          <div className="card-pop bg-emerald-200 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-black bg-white border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#26324b]">
                  DE · Deutsch
                </span>
                <span className="text-xs font-black px-3 py-1 rounded-xl bg-white text-slate-800 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  Segera Hadir
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  Bahasa Jerman (Deutsch)
                </h3>
                <p className="text-slate-800 text-xs sm:text-sm font-bold mt-1">
                  Aturan gender kata benda (der, die, das), 4 kasus tata bahasa, dan simulasi sertifikasi Goethe-Zertifikat A1 sampai B2.
                </p>
              </div>

              {/* Rencana silabus */}
              <div className="space-y-2 bg-white/80 p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs font-bold text-slate-900">
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>Gender Kata Benda & Artikel (der, die, das)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>4 Kasus: Nominativ, Akkusativ, Dativ, Genitiv</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>Posisi Kata Kerja (SPO vs Verb di Akhir Nebensatz)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RiCheckDoubleFill className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>Latihan Soal Goethe-Zertifikat A1 - B1 & TestDaF</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { playClickSound(); onSelectLanguageAndEnter('de'); }}
              className="btn-pop w-full py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-base flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
            >
              <span>Lihat Silabus Bahasa Jerman</span>
              <RiArrowRightLine className="w-5 h-5 text-slate-900" />
            </button>
          </div>

        </div>

        {/* BANNER KHUSUS: SIMULASI MANDIRI SKD CPNS 2026 */}
        <div className="card-pop bg-emerald-200 p-6 sm:p-8 border-[3px] border-slate-900 shadow-[5px_5px_0px_0px_#26324b] flex flex-col md:flex-row items-center justify-between gap-6 mt-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border-2 border-slate-900 rounded-full text-xs font-black shadow-[2px_2px_0px_0px_#26324b]">
              <RiSparklingFill className="w-4 h-4 text-emerald-600" />
              <span>SIMULASI KHUSUS CPNS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Latihan Mandiri SKD CPNS (110 Soal CAT)
            </h3>
            <p className="text-slate-800 text-xs sm:text-sm font-bold leading-relaxed">
              Kumpulan 110 latihan soal (30 TWK Kebangsaan, 35 TIU Numerik/Logika, dan 45 TKP) dengan timer CAT 100 menit dan target ambang batas KepmenPANRB No. 674/2026 untuk menguji kesiapan kita sendiri.
            </p>
          </div>

          <button
            type="button"
            onClick={() => { playClickSound(); onEnterCPNS && onEnterCPNS(); }}
            className="btn-pop px-8 py-4 rounded-2xl bg-slate-950 hover:bg-slate-800 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] shrink-0"
          >
            <span>Buka Latihan SKD CPNS</span>
            <RiArrowRightLine className="w-5 h-5 text-white" />
          </button>
        </div>

      </section>

      {/* ============================================================== */}
      {/* 3. DUA BAGIAN UTAMA (STRUKTUR MATERI)                           */}
      {/* ============================================================== */}
      <section id="pillars-overview" className="scroll-mt-24 space-y-8">
        
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-block bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3.5 py-1 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider">
            Struktur Materi
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-display">
            2 Bagian Utama Belajar
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-bold">
            Materi sengaja kita pisah jadi dua bagian: Konsep Dasar Tata Bahasa dan Latihan Soal, biar belajarnya runut dan gak campur aduk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* PILAR 1: PEMBELAJARAN BAHASA */}
          <div className="card-pop p-6 sm:p-8 space-y-5 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-yellow-400 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex items-center justify-center text-slate-900">
                <RiBookOpenLine className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-black text-slate-600 uppercase tracking-wider block">
                  Pilar Pertama
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Pembelajaran Bahasa
                </h3>
              </div>
            </div>

            <p className="text-slate-700 text-xs sm:text-sm font-bold leading-relaxed">
              Fokus pada pembentukan pondasi tata bahasa yang kuat melalui analogi visual dan logika waktu. Kamu tidak dituntut menghafal deretan rumus mati, melainkan memahami <em>kapan</em> dan <em>mengapa</em> bentuk kalimat tersebut digunakan.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiSparklingFill className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">Matriks Rumus 4x4:</span>
                  <span className="text-xs text-slate-700 font-medium">Kombinasi 4 Waktu (Present, Past, Future, Past Future) × 4 Kejadian (Simple, Cont, Perf, Perf Cont).</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiTimeLine className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">Garis Waktu & Konteks:</span>
                  <span className="text-xs text-slate-700 font-medium">Perbandingan langsung tenses yang mirip seperti Present Perfect vs Simple Past.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-purple-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiShieldCheckFill className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">Aturan ANA & Flashcards:</span>
                  <span className="text-xs text-slate-700 font-medium">Kapan wajib memakai To-Be dan memori kilat untuk kata kerja tidak beraturan (irregular verbs).</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-yellow-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiExchangeLine className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">Tata Bahasa Lanjutan (Di Luar 16 Tenses):</span>
                  <span className="text-xs text-slate-700 font-medium">Kalimat Pasif (Be + V3), Pengandaian & Inversi, Modal Perfect, Gerund vs Infinitive, Konektor Klausa, dan Reported Speech.</span>
                </div>
              </div>
            </div>
          </div>

          {/* PILAR 2: LATIHAN UJIAN RESMI */}
          <div className="card-pop p-6 sm:p-8 space-y-5 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-pink-400 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex items-center justify-center text-white">
                <RiFileList3Line className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-black text-slate-600 uppercase tracking-wider block">
                  Pilar Kedua
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Latihan Ujian Mandiri &amp; TOEFL ITP (500+ Soal)
                </h3>
              </div>
            </div>

            <p className="text-slate-700 text-xs sm:text-sm font-bold leading-relaxed">
              Drill soal terstandarisasi untuk menguji ketajaman analisa gramatika dalam situasi tes nyata. Setiap soal dilengkapi penjelasan komprehensif, trik menjawab cepat, dan rujukan ke konsep dasarnya.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-xl bg-pink-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiCheckDoubleFill className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">BUMN & CPNS Kedinasan:</span>
                  <span className="text-xs text-slate-700 font-medium">Error Recognition, regulasi resmi, tata bahasa profesional, dan kalimat pasif.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiCheckDoubleFill className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">TOEFL Structure & IELTS Academic:</span>
                  <span className="text-xs text-slate-700 font-medium">Inversi kalimat, causative, subjunctive mood, paralelisme, dan struktur kalimat kompleks.</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-yellow-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5">
                <RiLightbulbFlashLine className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-slate-900 text-xs sm:text-sm block">2 Mode Latihan Fleksibel:</span>
                  <span className="text-xs text-slate-700 font-medium">Beralih antara Mode Belajar (langsung bahas jawaban) dan Mode Ujian (dengan batas waktu).</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. TIPS BELAJAR BERSAMA                                        */}
      {/* ============================================================== */}
      <section id="why-kyunext" className="scroll-mt-24 card-pop bg-amber-100 p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-block bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-1 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider">
            Tips Belajar Santai
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            3 Kebiasaan Belajar yang Biasa Kita Pakai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-white p-5 rounded-2xl border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
            <span className="w-9 h-9 rounded-xl bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center font-black text-base text-slate-900">
              1
            </span>
            <h4 className="font-black text-base text-slate-900 font-display">Pahami Logika Formula</h4>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              Bukan menghafal abjad mati, tapi menghubungkan waktu kapan peristiwa terjadi dengan sifat kejadiannya.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
            <span className="w-9 h-9 rounded-xl bg-sky-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center font-black text-base text-slate-900">
              2
            </span>
            <h4 className="font-black text-base text-slate-900 font-display">Dengarkan Audio Asli</h4>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              Tekan tombol speaker pada setiap kalimat untuk membiasakan telinga kita dengan pelafalan penutur asli.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
            <span className="w-9 h-9 rounded-xl bg-pink-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center font-black text-base text-slate-900">
              3
            </span>
            <h4 className="font-black text-base text-slate-900 font-display">Uji Pemahaman Bareng</h4>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              Coba kerjakan latihan soal BUMN, CPNS, TOEFL, dan IELTS untuk melihat materi mana yang masih perlu kita ulang.
            </p>
          </div>
        </div>

        {/* CTA Banner Bawah */}
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => { playClickSound(); onSelectLanguageAndEnter('en'); }}
            className="btn-pop px-8 py-4 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-base sm:text-lg inline-flex items-center gap-2.5 cursor-pointer border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]"
          >
            <RiSparklingFill className="w-5 h-5 text-slate-900" />
            <span>Mulai Buka Catatan & Latihan</span>
            <RiArrowRightLine className="w-5 h-5 text-slate-900" />
          </button>
        </div>
      </section>

    </div>
  );
}
