import React from 'react';
import Image from 'next/image';
import { RiHeart3Fill } from 'react-icons/ri';

export function Footer() {
  return (
    <footer className="bg-white border-t-4 border-slate-900 mt-20 py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-yellow-400 border-[3.5px] border-slate-900 p-1.5 flex items-center justify-center shadow-[3px_3px_0px_0px_#26324b] shrink-0">
                <Image 
                  src="/kyunext-logo.svg" 
                  alt="KyuNext Logo" 
                  width={34} 
                  height={34} 
                  className="w-9 h-9 object-contain" 
                />
              </div>
              <span className="font-black text-3xl text-slate-900 tracking-tight font-display">KyuNext</span>
            </div>
            <p className="text-xs font-bold text-slate-600 leading-relaxed max-w-sm">
              Catatan belajar bahasa & latihan mandiri ujian (16 Tenses, BUMN, CPNS, TOEFL, dan IELTS).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-black text-slate-900 justify-start md:justify-center">
            <a href="#matrix-builder" className="px-3 py-1.5 rounded-xl bg-yellow-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] hover:-translate-y-0.5 transition-all">Rumus 4×4</a>
            <a href="#timeline-comparison" className="px-3 py-1.5 rounded-xl bg-sky-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] hover:-translate-y-0.5 transition-all">Garis Waktu</a>
            <a href="#master-table" className="px-3 py-1.5 rounded-xl bg-emerald-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] hover:-translate-y-0.5 transition-all">Tabel Tenses</a>
            <a href="#latihan-soal" className="px-3 py-1.5 rounded-xl bg-pink-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] hover:-translate-y-0.5 transition-all">Latihan Soal</a>
          </div>

          <div className="text-xs text-slate-600 md:text-right space-y-1 font-bold">
            <p className="flex items-center md:justify-end gap-1.5 font-black text-slate-900">
              <RiHeart3Fill className="w-4 h-4 text-rose-500" />
              <span>Semangat Belajar Bareng!</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Sedikit demi sedikit, yang penting rutin dan paham konsep dasarnya.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t-2 border-slate-200 text-center text-slate-500 text-xs font-bold">
          (C) 2026 KyuNext • Ruang belajar mandiri & bareng teman-teman.
        </div>
      </div>
    </footer>
  );
}
