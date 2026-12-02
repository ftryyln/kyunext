"use client";

import React, { useState, useEffect } from 'react';
import {
  IELTS_TREND_VOCAB,
  IELTS_WRITING_COMPARISONS,
  IELTS_TFNG_PASSAGE,
  IELTS_TFNG_QUESTIONS,
  IELTS_SPEAKING_CARDS,
  IELTS_MATCHING_HEADINGS_TITLE,
  IELTS_HEADING_OPTIONS,
  IELTS_HEADING_PARAGRAPHS,
  IELTS_LISTENING_NOTE_TASK
} from '@/data/ielts-prep';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { playDialogueScript, stopDialogueAudio } from '@/lib/dialogue-tts';
import { playClickSound, playCorrectSound, playWrongSound } from '@/lib/sound';
import { IeltsHubDraft, saveDraft, loadDraft, clearDraft } from '@/lib/session-cache';
import {
  RiEdit2Line,
  RiFileSearchLine,
  RiMicLine,
  RiCheckDoubleFill,
  RiLightbulbFlashLine,
  RiListOrdered,
  RiHeadphoneLine,
  RiVolumeUpFill,
  RiStopCircleFill
} from 'react-icons/ri';

type IeltsTab = 'writing' | 'tfng' | 'headings' | 'listening' | 'speaking';

const IELTS_DRAFT_KEY = 'ielts_mastery_hub';

export function IELTSMasteryHub() {
  const [activeTab, setActiveTab] = useState<IeltsTab>('writing');
  const [tfngAnswers, setTfngAnswers] = useState<Record<string, 'TRUE' | 'FALSE' | 'NOT GIVEN'>>({});
  const [headingAnswers, setHeadingAnswers] = useState<Record<string, string>>({});
  const [listeningInputs, setListeningInputs] = useState<Record<string, string>>({});
  const [listeningChecked, setListeningChecked] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);
  const [isPlayingListening, setIsPlayingListening] = useState(false);
  const [listeningSpeaker, setListeningSpeaker] = useState<string | null>(null);
  const [listeningRate, setListeningRate] = useState<0.85 | 1.0 | 1.15>(1.0);

  useEffect(() => {
    const saved = loadDraft<IeltsHubDraft>(IELTS_DRAFT_KEY);
    if (saved) {
      if (saved.tfngAnswers) setTfngAnswers(saved.tfngAnswers);
      if (saved.headingAnswers) setHeadingAnswers(saved.headingAnswers);
      if (saved.listeningInputs) setListeningInputs(saved.listeningInputs);
      if (typeof saved.listeningChecked === 'boolean') setListeningChecked(saved.listeningChecked);
    }
    setHydrated(true);
    return () => {
      stopDialogueAudio();
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (
      Object.keys(tfngAnswers).length === 0 &&
      Object.keys(headingAnswers).length === 0 &&
      Object.keys(listeningInputs).length === 0
    ) {
      return;
    }
    saveDraft<IeltsHubDraft>(IELTS_DRAFT_KEY, {
      tfngAnswers,
      headingAnswers,
      listeningInputs,
      listeningChecked,
      savedAt: new Date().toISOString()
    });
  }, [tfngAnswers, headingAnswers, listeningInputs, listeningChecked, hydrated]);

  const handleSelectTfng = (id: string, val: 'TRUE' | 'FALSE' | 'NOT GIVEN', correct: 'TRUE' | 'FALSE' | 'NOT GIVEN') => {
    if (val === correct) playCorrectSound();
    else playWrongSound();
    setTfngAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleSelectHeading = (id: string, val: string, correct: string) => {
    if (!val) return;
    if (val === correct) playCorrectSound();
    else playWrongSound();
    setHeadingAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const isBlankCorrect = (id: string, accepted: string[]) => {
    const raw = (listeningInputs[id] || '').trim().toLowerCase();
    return accepted.some((acc) => acc.toLowerCase() === raw);
  };

  const handlePlayIeltsListening = () => {
    setIsPlayingListening(true);
    playDialogueScript({
      script: IELTS_LISTENING_NOTE_TASK.script,
      rate: listeningRate,
      onTurnChange: (sp) => setListeningSpeaker(sp),
      onEnd: () => {
        setIsPlayingListening(false);
        setListeningSpeaker(null);
      },
      onError: () => {
        setIsPlayingListening(false);
        setListeningSpeaker(null);
      }
    });
  };

  const handleStopIeltsListening = () => {
    stopDialogueAudio();
    setIsPlayingListening(false);
    setListeningSpeaker(null);
  };

  const tfngScore = IELTS_TFNG_QUESTIONS.filter((q) => tfngAnswers[q.id] === q.answer).length;
  const tfngAnsweredCount = Object.keys(tfngAnswers).length;
  const headingsScore = IELTS_HEADING_PARAGRAPHS.filter((p) => headingAnswers[p.id] === p.answerCode).length;
  const listeningScore = IELTS_LISTENING_NOTE_TASK.blanks.filter((b) =>
    isBlankCorrect(b.id, b.acceptedAnswers)
  ).length;

  return (
    <section id="ielts-mastery" className="space-y-6">
      {/* Header */}
      <div className="card-pop p-6 sm:p-7 bg-pink-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 inline-block">
            Panduan IELTS Academic (Band 6.5 – 8.0+)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            IELTS Writing, Reading, Listening &amp; Speaking
          </h2>
          <p className="text-xs sm:text-sm font-bold text-slate-700 max-w-2xl">
            Fokus pada 5 keterampilan khas IELTS Academic: Writing Task 1 &amp; 2, Reading T/F/NG, Matching Headings, Listening Note Completion (audio multi-suara), serta Speaking Cue Cards.
          </p>
        </div>

        {/* 5 Sub-Tabs */}
        <div className="flex flex-wrap gap-2 shrink-0">
          {[
            { id: 'writing' as const, label: '1. Writing Task 1 & 2', icon: RiEdit2Line, color: 'bg-yellow-300' },
            { id: 'tfng' as const, label: '2. Reading T/F/NG (6)', icon: RiFileSearchLine, color: 'bg-sky-200' },
            { id: 'headings' as const, label: '3. Matching Headings (5)', icon: RiListOrdered, color: 'bg-amber-200' },
            { id: 'listening' as const, label: '4. Listening Note (6)', icon: RiHeadphoneLine, color: 'bg-purple-200' },
            { id: 'speaking' as const, label: '5. Speaking Cue Cards', icon: RiMicLine, color: 'bg-emerald-300' }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  stopDialogueAudio();
                  setIsPlayingListening(false);
                  setListeningSpeaker(null);
                  setActiveTab(tab.id);
                }}
                className={`px-3.5 py-2 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center gap-1.5 cursor-pointer transition ${
                  isActive
                    ? `${tab.color} text-slate-950 shadow-[3px_3px_0px_0px_#26324b]`
                    : 'bg-white text-slate-800 hover:bg-slate-50 shadow-[1px_1px_0px_0px_#26324b]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: IELTS WRITING TASK 1 & 2                                */}
      {/* ============================================================== */}
      {activeTab === 'writing' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Kosakata Tren Task 1 */}
          <div className="card-pop p-6 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-black text-slate-900 font-display">
                Kosakata Wajib Writing Task 1 (Deskripsi Grafik &amp; Data)
              </h3>
              <span className="text-[11px] font-black px-2.5 py-1 rounded-lg bg-yellow-200 border border-slate-900">
                4 Paragraf: Intro ➔ Overview ➔ Detail 1 ➔ Detail 2
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {IELTS_TREND_VOCAB.map((item, idx) => (
                <div key={idx} className={`p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] ${item.color} space-y-1`}>
                  <span className="text-xs font-black text-slate-950 block">{item.trend}</span>
                  <p className="text-[11px] font-bold text-slate-800"><strong>Verb:</strong> {item.verbs}</p>
                  <p className="text-[11px] font-bold text-slate-800"><strong>Noun:</strong> {item.nouns}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Perbandingan Band 6.0 vs Band 7.5+ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {IELTS_WRITING_COMPARISONS.map((item, idx) => (
              <div key={idx} className="card-pop p-6 bg-white space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-purple-200 border border-slate-900 inline-block">
                    {item.task}
                  </span>
                  <p className="text-xs font-bold text-slate-600 italic">&ldquo;{item.prompt}&rdquo;</p>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50 border-2 border-slate-900 space-y-1">
                  <span className="text-[10px] font-black uppercase text-rose-800 block">Contoh Band 6.0 (Terlalu Sederhana):</span>
                  <p className="text-xs text-slate-800 font-medium leading-relaxed">{item.band6}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase text-emerald-900">Contoh Band 7.5+ (Akademik &amp; Ringkas):</span>
                    <AudioSpeakerButton text={item.band75} size="sm" />
                  </div>
                  <p className="text-xs text-slate-900 font-bold leading-relaxed">{item.band75}</p>
                </div>

                <ul className="space-y-1 text-xs text-slate-700 font-medium">
                  {item.whyBetter.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-1.5">
                      <RiCheckDoubleFill className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: IELTS READING TRUE / FALSE / NOT GIVEN INTERAKTIF       */}
      {/* ============================================================== */}
      {activeTab === 'tfng' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fadeIn">
          {/* Kolom Kiri: Teks Bacaan + Rumus Pembeda */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card-pop p-5 bg-amber-50 space-y-3">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-amber-300 border border-slate-900 inline-block">
                Teks Bacaan IELTS Academic
              </span>
              <h3 className="text-base font-black text-slate-900 font-display">
                {IELTS_TFNG_PASSAGE.title}
              </h3>
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                {IELTS_TFNG_PASSAGE.body.split('\n\n').map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-bold text-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-950 font-black">
                <RiLightbulbFlashLine className="w-4 h-4 text-amber-600" />
                <span>Trik Membedakan FALSE vs. NOT GIVEN:</span>
              </div>
              <p>• <strong>TRUE</strong>: Makna sesuai/parafrase langsung dari teks.</p>
              <p>• <strong>FALSE</strong>: Ada kalimat di teks yang <strong>secara langsung membantah</strong> pernyataan.</p>
              <p>• <strong>NOT GIVEN</strong>: Tidak dibahas sama sekali di teks (jangan menebak dari wawasan umum!).</p>
            </div>
          </div>

          {/* Kolom Kanan: 6 Soal Interaktif */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between px-1 text-xs font-black text-slate-800">
              <span>Latihan 6 Pernyataan T/F/NG</span>
              <span className="px-3 py-1 rounded-xl bg-yellow-300 border-2 border-slate-900">
                Skor: {tfngScore} / {IELTS_TFNG_QUESTIONS.length} ({tfngAnsweredCount} dijawab)
              </span>
            </div>

            {IELTS_TFNG_QUESTIONS.map((q, idx) => {
              const picked = tfngAnswers[q.id];
              const isCorrect = picked === q.answer;
              return (
                <div key={q.id} className="card-pop p-4 sm:p-5 bg-white space-y-3">
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    <span className="font-black text-indigo-700 mr-1.5">{idx + 1}.</span>
                    {q.statement}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {(['TRUE', 'FALSE', 'NOT GIVEN'] as const).map((choice) => {
                      const isPicked = picked === choice;
                      const isRightChoice = choice === q.answer;
                      let style = 'bg-slate-50 text-slate-900 hover:bg-yellow-100';
                      if (picked) {
                        if (isRightChoice) style = 'bg-emerald-300 text-slate-950';
                        else if (isPicked && !isRightChoice) style = 'bg-rose-300 text-slate-950';
                        else style = 'bg-slate-50 text-slate-400 opacity-60';
                      }
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => handleSelectTfng(q.id, choice, q.answer)}
                          className={`px-3.5 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer transition ${style}`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  {picked && (
                    <div className={`p-3 rounded-xl border-2 border-slate-900 text-xs font-medium ${isCorrect ? 'bg-emerald-50' : 'bg-yellow-50'}`}>
                      <p className="font-bold text-slate-900">{q.explanation}</p>
                      {q.evidenceQuote && (
                        <p className="text-[11px] text-slate-700 mt-1 italic">
                          Bukti teks: &ldquo;{q.evidenceQuote}&rdquo;
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: IELTS READING MATCHING HEADINGS (5 PARAGRAF)            */}
      {/* ============================================================== */}
      {activeTab === 'headings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fadeIn">
          {/* Kolom Kiri: Daftar 7 Pilihan Headings (2 Distractors) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="card-pop p-5 bg-amber-50 space-y-3">
              <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-amber-300 border border-slate-900 inline-block">
                List of Headings (i – vii)
              </span>
              <p className="text-xs font-bold text-slate-700">
                Pilih 1 heading paling tepat untuk setiap paragraf (A–E). Ada <strong>2 heading pengecoh</strong> yang tidak digunakan.
              </p>
              <ul className="space-y-2 text-xs font-bold text-slate-900">
                {IELTS_HEADING_OPTIONS.map((opt) => (
                  <li key={opt.code} className="p-2.5 rounded-xl bg-white border-2 border-slate-900 flex items-start gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-yellow-300 border border-slate-900 font-black uppercase shrink-0">
                      {opt.code}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50 border-2 border-slate-900 text-xs font-bold text-slate-800 space-y-1">
              <p className="font-black text-slate-950">Trik Matching Headings IELTS:</p>
              <p>• Baca kalimat pertama &amp; kalimat terakhir paragraf untuk menangkap <strong>ide utama menyeluruh</strong>, bukan sekadar satu kata yang sama.</p>
              <p>• Hati-hati jebakan <em>word-matching</em> (kata sama muncul di paragraf, tetapi bukan gagasan utamanya).</p>
            </div>
          </div>

          {/* Kolom Kanan: 5 Paragraf + Dropdown Pilihan */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <h3 className="text-sm sm:text-base font-black text-slate-900 font-display">
                {IELTS_MATCHING_HEADINGS_TITLE}
              </h3>
              <span className="px-3 py-1 rounded-xl bg-yellow-300 border-2 border-slate-900 text-xs font-black">
                Skor: {headingsScore} / {IELTS_HEADING_PARAGRAPHS.length}
              </span>
            </div>

            {IELTS_HEADING_PARAGRAPHS.map((para) => {
              const picked = headingAnswers[para.id] || '';
              const isCorrect = picked === para.answerCode;
              return (
                <div key={para.id} className="card-pop p-5 bg-white space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-black">
                      {para.label}
                    </span>
                    <select
                      aria-label={`Pilih heading untuk ${para.label}`}
                      value={picked}
                      onChange={(e) => handleSelectHeading(para.id, e.target.value, para.answerCode)}
                      className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black cursor-pointer max-w-full sm:w-80 ${
                        !picked
                          ? 'bg-white text-slate-900'
                          : isCorrect
                          ? 'bg-emerald-200 text-slate-950'
                          : 'bg-rose-200 text-slate-950'
                      }`}
                    >
                      <option value="">-- Pilih Heading (i – vii) --</option>
                      {IELTS_HEADING_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.code}. {opt.text}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                    {para.body}
                  </p>

                  {picked && (
                    <div className={`p-3 rounded-xl border-2 border-slate-900 text-xs font-bold ${isCorrect ? 'bg-emerald-50 text-emerald-950' : 'bg-yellow-50 text-slate-900'}`}>
                      {isCorrect ? '✓ Tepat! ' : `✗ Jawaban tepat: (${para.answerCode}). `}
                      {para.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 4: IELTS LISTENING NOTE COMPLETION (6 SOAL AUDIO)          */}
      {/* ============================================================== */}
      {activeTab === 'listening' && (
        <div className="space-y-5 animate-fadeIn">
          {/* Audio Player */}
          <div className="card-pop p-5 sm:p-6 bg-slate-900 text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-purple-300 text-slate-950 font-black text-xs">
                    {IELTS_LISTENING_NOTE_TASK.title}
                  </span>
                  {listeningSpeaker && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-400 text-slate-950 font-black text-xs animate-pulse">
                      Berbicara: {listeningSpeaker}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 font-bold">
                  {IELTS_LISTENING_NOTE_TASK.instruction}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center bg-slate-800 rounded-xl p-0.5 border border-slate-700 text-[11px] font-black">
                  {([0.85, 1.0, 1.15] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setListeningRate(r)}
                      className={`px-2 py-1 rounded-lg cursor-pointer transition ${
                        listeningRate === r ? 'bg-purple-300 text-slate-950' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handlePlayIeltsListening}
                  className="px-3.5 py-1.5 rounded-xl bg-purple-300 hover:bg-purple-200 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RiVolumeUpFill className="w-4 h-4" />
                  <span>{isPlayingListening ? 'Putar Ulang' : 'Putar Audio'}</span>
                </button>

                {isPlayingListening && (
                  <button
                    type="button"
                    onClick={handleStopIeltsListening}
                    className="px-3 py-1.5 rounded-xl bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <RiStopCircleFill className="w-4 h-4" />
                    <span>Stop</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowListeningTranscript(!showListeningTranscript)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs border border-slate-700 cursor-pointer"
                >
                  {showListeningTranscript ? 'Sembunyikan Transkrip' : 'Lihat Transkrip'}
                </button>
              </div>
            </div>

            {showListeningTranscript && (
              <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 font-mono text-xs text-yellow-300 leading-relaxed">
                {IELTS_LISTENING_NOTE_TASK.script}
              </div>
            )}
          </div>

          {/* Note Completion Form */}
          <div className="card-pop p-5 sm:p-6 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 font-display">
                Form Catatan Pendaftaran (Isi 1 Kata dan/atau Angka)
              </h3>
              {listeningChecked && (
                <span className="px-3 py-1 rounded-xl bg-yellow-300 border-2 border-slate-900 text-xs font-black">
                  Skor: {listeningScore} / {IELTS_LISTENING_NOTE_TASK.blanks.length}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IELTS_LISTENING_NOTE_TASK.blanks.map((blank, idx) => {
                const ok = isBlankCorrect(blank.id, blank.acceptedAnswers);
                return (
                  <div
                    key={blank.id}
                    className={`p-4 rounded-2xl border-2 border-slate-900 space-y-2 ${
                      !listeningChecked
                        ? 'bg-slate-50'
                        : ok
                        ? 'bg-emerald-50'
                        : 'bg-rose-50'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-200 border border-slate-900 inline-block">
                      No. {idx + 1} • {blank.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                      <span>{blank.beforeText}</span>
                      <input
                        type="text"
                        value={listeningInputs[blank.id] || ''}
                        onChange={(e) => {
                          setListeningInputs((prev) => ({ ...prev, [blank.id]: e.target.value }));
                          if (listeningChecked) setListeningChecked(false);
                        }}
                        placeholder="Ketik jawaban..."
                        className="px-3 py-1.5 rounded-xl bg-white border-2 border-slate-900 text-xs font-black text-slate-950 w-36 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                      {blank.afterText && <span>{blank.afterText}</span>}
                    </div>
                    {listeningChecked && (
                      <p className="text-xs font-bold text-slate-800">
                        {ok ? '✓ Benar! ' : `✗ Kunci: "${blank.displayAnswer}". `}
                        {blank.tip}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (listeningScore === IELTS_LISTENING_NOTE_TASK.blanks.length) playCorrectSound();
                  else playClickSound();
                  setListeningChecked(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] cursor-pointer"
              >
                Periksa 6 Jawaban Listening
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setListeningInputs({});
                  setListeningChecked(false);
                  if (Object.keys(tfngAnswers).length === 0 && Object.keys(headingAnswers).length === 0) {
                    clearDraft(IELTS_DRAFT_KEY);
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-black text-xs border-2 border-slate-900 cursor-pointer"
              >
                Reset Isian
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 5: IELTS SPEAKING CUE CARDS                                */}
      {/* ============================================================== */}
      {activeTab === 'speaking' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-fadeIn">
          {IELTS_SPEAKING_CARDS.map((card) => (
            <div key={card.id} className="card-pop p-5 bg-white flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-emerald-200 border border-slate-900">
                    {card.part}
                  </span>
                  <span className="text-xs font-black text-slate-600">{card.topic}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-slate-900 text-xs sm:text-sm font-black text-slate-900">
                  &ldquo;{card.prompt}&rdquo;
                </div>

                <ul className="space-y-1 text-xs text-slate-700 font-medium list-disc pl-4">
                  {card.bulletPoints.map((bp, idx) => (
                    <li key={idx}>{bp}</li>
                  ))}
                </ul>

                <div className="p-3.5 rounded-xl bg-sky-50 border-2 border-slate-900 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-sky-900">Contoh Jawaban Band 7.5+</span>
                    <AudioSpeakerButton text={card.modelAnswer} size="sm" />
                  </div>
                  <p className="text-xs text-slate-800 font-medium leading-relaxed">
                    {card.modelAnswer}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200">
                {card.bandBoostVocab.map((v, i) => (
                  <span key={i} className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-yellow-200 border border-slate-900 text-slate-900">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
