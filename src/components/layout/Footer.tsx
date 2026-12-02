import React from 'react';
import Image from 'next/image';
import { RiHeart3Fill } from 'react-icons/ri';

export function Footer() {
  return (
    <footer className="bg-white border-t-4 border-slate-900 mt-20 py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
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
            <p className="text-xs font-bold text-slate-600 leading-relaxed max-w-md">
              Platform belajar bahasa &amp; latihan ujian mandiri (16 Tenses, 37 Topik Grammar TOEFL ITP, BUMN, IELTS, &amp; SKD CPNS).
            </p>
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

        <div className="pt-6 border-t-2 border-slate-200 space-y-2.5 text-center">
          <p className="text-[11px] font-medium text-slate-600 max-w-4xl mx-auto leading-relaxed">
            <strong>Disclaimer Non-Afiliasi &amp; Merek Dagang:</strong> KyuNext adalah platform pembelajaran mandiri independen dan <strong>tidak berafiliasi, disponsori, atau disahkan</strong> oleh ETS (TOEFL®), British Council / IDP / Cambridge (IELTS™), BKN (CPNS), maupun FHCI (BUMN). Seluruh soal latihan ditulis/diadaptasi untuk tujuan edukasi mandiri, estimasi skor bersifat simulasi indikatif, dan seluruh merek dagang serta tautan eksternal adalah milik masing-masing pemegangnya.
          </p>
          <p className="text-slate-500 text-xs font-bold">
            © 2026 KyuNext • Ruang belajar mandiri &amp; persiapan ujian independen.
          </p>
        </div>
      </div>
    </footer>
  );
}
