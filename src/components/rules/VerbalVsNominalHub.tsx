"use client";

import React, { useState } from 'react';
import { RiShieldFlashFill, RiFocus3Line, RiBookOpenLine, RiSparklingFill } from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { playClickSound } from '@/lib/sound';

interface SentenceCheck {
  text: string;
  isVerbal: boolean;
  type: string;
  explanation: string;
}

const sampleSentences: SentenceCheck[] = [
  {
    text: "She works in a government office.",
    isVerbal: true,
    type: "Kalimat Verbal (Kata Kerja: 'works')",
    explanation: "Memiliki kata kerja fisik nyata 'works'. Tidak butuh to be (am/is/are)!"
  },
  {
    text: "She is a government officer.",
    isVerbal: false,
    type: "Kalimat Nominal (Kata Benda: 'officer')",
    explanation: "Tidak memiliki kata kerja tindakan. Wajib menggunakan to be 'is' + Noun (ANA)!"
  },
  {
    text: "They are very diligent today.",
    isVerbal: false,
    type: "Kalimat Nominal (Kata Sifat: 'diligent')",
    explanation: "'diligent' adalah kata sifat. Wajib memasang to be 'are' sebelum kata sifat."
  },
  {
    text: "They study very diligently today.",
    isVerbal: true,
    type: "Kalimat Verbal (Kata Kerja: 'study')",
    explanation: "Memiliki kata kerja tindakan 'study', diikuti keterangan cara 'diligently'."
  },
  {
    text: "We were in Bali last week.",
    isVerbal: false,
    type: "Kalimat Nominal (Keterangan Tempat: 'in Bali')",
    explanation: "'in Bali' adalah keterangan tempat. Wajib menggunakan to be lampau 'were'."
  }
];

export function VerbalVsNominalHub() {
  const [selectedSample, setSelectedSample] = useState<number>(0);
  const current = sampleSentences[selectedSample];

  const handleSelectSample = (idx: number) => {
    playClickSound();
    setSelectedSample(idx);
  };

  return (
    <section id="rules-mnemonics" className="scroll-mt-24 space-y-6">
      {/* Header Modul */}
      <div className="space-y-1">
        <div className="inline-block bg-purple-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Bagian 4: Aturan Dasar
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Kalimat Verbal vs. Kalimat Nominal (Aturan ANA)
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm font-bold mt-1">
          Kunci utama dalam bahasa Inggris: pahami kapan menggunakan kata kerja tindakan (Verbal) dan kapan wajib memakai To-Be (Nominal: <strong>A</strong>djective, <strong>N</strong>oun, <strong>A</strong>dverb).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: Konsep Dasar */}
        <div className="card-pop p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-slate-900">
              <RiShieldFlashFill className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base sm:text-lg font-display">
                Verbal vs. Nominal (Aturan ANA)
              </h3>
              <p className="text-xs text-slate-600 font-bold">Kapan Wajib Memakai To Be?</p>
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs sm:text-sm text-slate-800 leading-relaxed space-y-2 font-medium">
            <p>
              Dalam bahasa Indonesia, kita bisa mengatakan:
              <br />
              <span className="text-rose-600 font-black">&ldquo;Saya senang&rdquo;</span> atau <span className="text-rose-600 font-black">&ldquo;Dia dokter&rdquo;</span> tanpa kata kerja.
            </p>
            <p>
              Namun dalam Bahasa Inggris, setiap kalimat <strong className="underline text-slate-950">wajib memiliki kata kerja (Verb)</strong>! Jika kalimat Anda tidak memiliki kata kerja tindakan fisik, Anda <strong>wajib memasang To-Be</strong> sebagai jembatan ke pelengkap <strong>A.N.A</strong> (Adjective, Noun, Adverb).
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm font-sans">
            <div className="p-4 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="font-black text-slate-900 block bg-sky-200 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block">
                1. Simple Present:
              </span>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Verbal: <em>&ldquo;She <strong className="text-indigo-700 underline">studies</strong> English.&rdquo;</em></span>
                <AudioSpeakerButton text="She studies English." size="sm" />
              </div>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Nominal: <em>&ldquo;She <strong className="text-purple-700 underline">is</strong> a diligent teacher.&rdquo;</em></span>
                <AudioSpeakerButton text="She is a diligent teacher." size="sm" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="font-black text-slate-900 block bg-amber-200 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block">
                2. Simple Past:
              </span>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Verbal: <em>&ldquo;I <strong className="text-amber-700 underline">visited</strong> the office last week.&rdquo;</em></span>
                <AudioSpeakerButton text="I visited the office last week." size="sm" />
              </div>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Nominal: <em>&ldquo;They <strong className="text-amber-700 underline">were</strong> very tired yesterday.&rdquo;</em></span>
                <AudioSpeakerButton text="They were very tired yesterday." size="sm" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-2">
              <span className="font-black text-slate-900 block bg-emerald-200 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block">
                3. Present Perfect:
              </span>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Verbal: <em>&ldquo;We <strong className="text-emerald-700 underline">have finished</strong> the report.&rdquo;</em></span>
                <AudioSpeakerButton text="We have finished the report." size="sm" />
              </div>
              <div className="flex items-center justify-between text-slate-800 font-medium">
                <span>Nominal: <em>&ldquo;We <strong className="text-emerald-700 underline">have been</strong> here for three hours.&rdquo;</em></span>
                <AudioSpeakerButton text="We have been here for three hours." size="sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Simulator Uji Kalimat */}
        <div className="card-pop p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-slate-900">
                  <RiFocus3Line className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-base sm:text-lg font-display">
                    Uji Coba Kalimat Interaktif
                  </h3>
                  <p className="text-xs text-slate-600 font-bold">Klik contoh untuk melihat analisisnya</p>
                </div>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-pink-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                Simulasi
              </span>
            </div>

            {/* Quick Picker Buttons */}
            <div className="flex flex-wrap gap-2 text-xs font-black">
              {sampleSentences.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSample(idx)}
                  className={`px-3 py-1.5 rounded-xl border-2 transition ${
                    selectedSample === idx
                      ? 'bg-yellow-300 text-slate-900 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900'
                  }`}
                >
                  Contoh {idx + 1}
                </button>
              ))}
            </div>

            {/* Selected Sentence Card */}
            <div className="p-5 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-700 uppercase">Kalimat yang Dianalisis:</span>
                <AudioSpeakerButton text={current.text} size="sm" />
              </div>
              <p className="text-lg sm:text-xl font-black text-slate-900 italic font-display">
                &ldquo;{current.text}&rdquo;
              </p>
              
              <div className="pt-2 border-t-2 border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-600">Klasifikasi Kalimat:</span>
                <span className={`text-xs font-black px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${
                  current.isVerbal
                    ? 'bg-indigo-300 text-slate-900'
                    : 'bg-pink-300 text-slate-900'
                }`}>
                  {current.type}
                </span>
              </div>
            </div>

            {/* Explanation box */}
            <div className="p-4 rounded-2xl bg-yellow-100 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] text-xs sm:text-sm text-slate-900 space-y-1">
              <strong className="block text-slate-950 font-black">Penjelasan Analisis:</strong>
              <p className="leading-relaxed font-medium">
                {current.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
