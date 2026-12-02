"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { QuizQuestion } from '@/types/quiz';
import {
  toeflListeningQuestions,
  toeflStructureQuestions,
  toeflReadingQuestions
} from '@/data/quizzes/toefl';
import {
  estimateToeflSectionScore,
  calculateToeflComposite,
  recordExamSubmission,
  ExamAnalyticsStore
} from '@/lib/exam-analytics';
import { playDialogueScript, stopDialogueAudio } from '@/lib/dialogue-tts';
import { playClickSound } from '@/lib/sound';
import { addXP } from '@/lib/storage';
import {
  ToeflFullTestDraft,
  saveDraft,
  loadDraft,
  clearDraft,
  formatSavedTime
} from '@/lib/session-cache';
import {
  RiTimeLine,
  RiVolumeUpFill,
  RiStopCircleFill,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiArticleLine,
  RiFileList3Line,
  RiLockLine,
  RiTrophyLine,
  RiRestartLine,
  RiCheckDoubleLine
} from 'react-icons/ri';

interface ToeflFullTestRunnerProps {
  onExit: () => void;
  onAnalyticsUpdated?: (updated: ExamAnalyticsStore) => void;
}

type FullTestStage = 0 | 1 | 2 | 'done';

const SECTION_META = [
  {
    key: 'toefl_listening' as const,
    sectionType: 'listening' as const,
    shortTitle: 'Section 1: Listening',
    fullTitle: 'Section 1 — Listening Comprehension',
    durationSeconds: 35 * 60,
    badgeColor: 'bg-sky-300',
    description: '50 soal (Part A: 30, Part B: 8, Part C: 12) • Transkrip dikunci selama ujian'
  },
  {
    key: 'toefl_structure' as const,
    sectionType: 'structure' as const,
    shortTitle: 'Section 2: Structure',
    fullTitle: 'Section 2 — Structure & Written Expression',
    durationSeconds: 25 * 60,
    badgeColor: 'bg-purple-300',
    description: '40 soal acak (15 Structure + 25 Written Expression) • Standar 25 menit'
  },
  {
    key: 'toefl_reading' as const,
    sectionType: 'reading' as const,
    shortTitle: 'Section 3: Reading',
    fullTitle: 'Section 3 — Reading Comprehension',
    durationSeconds: 55 * 60,
    badgeColor: 'bg-amber-300',
    description: '50 soal dari 5 teks akademik penuh • Standar 55 menit'
  }
];

function buildRandomStructure40(): QuizQuestion[] {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const we = shuffle(toeflStructureQuestions.filter((q) => q.question.startsWith('Identify the error:')));
  const str = shuffle(toeflStructureQuestions.filter((q) => !q.question.startsWith('Identify the error:')));
  return [...str.slice(0, 15), ...we.slice(0, 25)];
}

const FULL_TEST_DRAFT_KEY = 'toefl_full_test';

function resolveStructureFromIds(ids: string[]): QuizQuestion[] | null {
  if (!Array.isArray(ids) || ids.length !== 40) return null;
  const map = new Map(toeflStructureQuestions.map((q) => [q.id, q]));
  const resolved: QuizQuestion[] = [];
  for (const id of ids) {
    const found = map.get(id);
    if (!found) return null;
    resolved.push(found);
  }
  return resolved;
}

export function ToeflFullTestRunner({ onExit, onAnalyticsUpdated }: ToeflFullTestRunnerProps) {
  const [structureSet, setStructureSet] = useState<QuizQuestion[]>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    if (saved && saved.stage !== 'done') {
      const restored = resolveStructureFromIds(saved.structureQuestionIds);
      if (restored) return restored;
    }
    return buildRandomStructure40();
  });

  const sectionQuestions = useMemo<[QuizQuestion[], QuizQuestion[], QuizQuestion[]]>(() => {
    return [toeflListeningQuestions, structureSet, toeflReadingQuestions];
  }, [structureSet]);

  const [stage, setStage] = useState<FullTestStage>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    return saved && saved.stage !== 'done' ? saved.stage : 0;
  });
  const [currentIdx, setCurrentIdx] = useState<number>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    return saved && saved.stage !== 'done' ? saved.currentIdx : 0;
  });
  const [answersBySection, setAnswersBySection] = useState<[Record<number, number>, Record<number, number>, Record<number, number>]>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    if (saved && saved.stage !== 'done' && Array.isArray(saved.answersBySection) && saved.answersBySection.length === 3) {
      return saved.answersBySection;
    }
    return [{}, {}, {}];
  });
  const [timerSeconds, setTimerSeconds] = useState<number>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    return saved && saved.stage !== 'done' && saved.timerSeconds > 0
      ? saved.timerSeconds
      : SECTION_META[0].durationSeconds;
  });
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => {
    const saved = loadDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY);
    return saved && saved.stage !== 'done' ? saved.savedAt : null;
  });
  const [showDrawer, setShowDrawer] = useState(false);

  // Auto-save progress on answers, stage, or question change
  useEffect(() => {
    if (stage === 'done') return;
    const now = new Date().toISOString();
    saveDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY, {
      stage,
      currentIdx,
      answersBySection,
      timerSeconds,
      structureQuestionIds: structureSet.map((q) => q.id),
      savedAt: now
    });
    setLastSavedAt(now);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, currentIdx, answersBySection, structureSet]);

  // Periodically save remaining timer every 10 seconds so timer survives disconnect
  useEffect(() => {
    if (stage === 'done' || timerSeconds % 10 !== 0) return;
    const now = new Date().toISOString();
    saveDraft<ToeflFullTestDraft>(FULL_TEST_DRAFT_KEY, {
      stage,
      currentIdx,
      answersBySection,
      timerSeconds,
      structureQuestionIds: structureSet.map((q) => q.id),
      savedAt: now
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerSeconds]);

  // Audio player state for Section 1
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<string | null>(null);
  const [audioRate, setAudioRate] = useState<0.85 | 1.0 | 1.15>(1.0);

  // Cleanup audio on unmount or question/stage change
  useEffect(() => {
    stopDialogueAudio();
    setIsPlayingAudio(false);
    setActiveSpeaker(null);
    return () => {
      stopDialogueAudio();
    };
  }, [currentIdx, stage]);

  // Countdown timer per section
  useEffect(() => {
    if (stage === 'done') return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAdvanceSection();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const finalizeFullTest = (
    finalAnswers: [Record<number, number>, Record<number, number>, Record<number, number>]
  ) => {
    stopDialogueAudio();
    let latestStore: ExamAnalyticsStore | null = null;
    let totalCorrect = 0;

    ([0, 1, 2] as const).forEach((secIdx) => {
      const qs = sectionQuestions[secIdx];
      const ans = finalAnswers[secIdx];
      let correctCount = 0;
      const results = qs.map((item, qIdx) => {
        const ok = ans[qIdx] === item.answerIndex;
        if (ok) correctCount += 1;
        return { id: item.id, topic: item.grammarFocus, isCorrect: ok };
      });
      totalCorrect += correctCount;

      latestStore = recordExamSubmission({
        categoryKey: SECTION_META[secIdx].key,
        label: `Full Test • ${SECTION_META[secIdx].shortTitle}`,
        score: correctCount,
        total: qs.length,
        results
      });
    });

    if (latestStore && onAnalyticsUpdated) {
      onAnalyticsUpdated(latestStore);
    }

    addXP(totalCorrect * 10);
    if (totalCorrect >= 90 && typeof window !== 'undefined') {
      import('canvas-confetti')
        .then((mod) => {
          const fn = mod.default || mod;
          fn({ particleCount: 100, spread: 75, origin: { y: 0.6 } });
        })
        .catch(() => {});
    }

    clearDraft(FULL_TEST_DRAFT_KEY);
    setLastSavedAt(null);
    setStage('done');
  };

  const handleAdvanceSection = () => {
    playClickSound();
    stopDialogueAudio();
    setShowDrawer(false);
    if (stage === 0) {
      setStage(1);
      setCurrentIdx(0);
      setTimerSeconds(SECTION_META[1].durationSeconds);
    } else if (stage === 1) {
      setStage(2);
      setCurrentIdx(0);
      setTimerSeconds(SECTION_META[2].durationSeconds);
    } else if (stage === 2) {
      finalizeFullTest(answersBySection);
    }
  };

  const handleRestartFullTest = () => {
    playClickSound();
    stopDialogueAudio();
    clearDraft(FULL_TEST_DRAFT_KEY);
    setStructureSet(buildRandomStructure40());
    setAnswersBySection([{}, {}, {}]);
    setStage(0);
    setCurrentIdx(0);
    setTimerSeconds(SECTION_META[0].durationSeconds);
    setLastSavedAt(null);
    setShowDrawer(false);
  };

  // =========================================================================
  // FINAL REPORT VIEW (310 - 677)
  // =========================================================================
  if (stage === 'done') {
    const secStats = ([0, 1, 2] as const).map((secIdx) => {
      const qs: QuizQuestion[] = sectionQuestions[secIdx];
      const ans: Record<number, number> = answersBySection[secIdx];
      const correct = qs.filter((q: QuizQuestion, idx: number) => ans[idx] === q.answerIndex).length;
      const scaled = estimateToeflSectionScore(SECTION_META[secIdx].sectionType, correct, qs.length);
      const wrongItems: Array<{ q: QuizQuestion; idx: number; userAns: number | undefined }> = qs
        .map((q: QuizQuestion, idx: number) => ({ q, idx, userAns: ans[idx] }))
        .filter((entry) => entry.userAns !== entry.q.answerIndex);
      return {
        meta: SECTION_META[secIdx],
        correct,
        total: qs.length,
        scaled,
        wrongItems
      };
    });

    const composite = calculateToeflComposite(secStats[0].scaled, secStats[1].scaled, secStats[2].scaled);

    return (
      <div className="card-pop p-6 sm:p-8 bg-white space-y-6 animate-fadeIn">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-100 via-amber-50 to-sky-100 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-black uppercase">
            <RiTrophyLine className="w-4 h-4 text-yellow-300" />
            <span>Laporan Hasil Simulasi TOEFL ITP (140 Soal)</span>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-black text-slate-600 uppercase">Estimasi Skor Total (Skala 310–677)</p>
            <div className="text-5xl sm:text-6xl font-black text-slate-950 font-display">
              {composite?.score ?? 310}
            </div>
            <p className="text-sm font-black text-indigo-800">{composite?.cefr}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-2xl mx-auto">
            {secStats.map((st, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-1"
              >
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${st.meta.badgeColor} border border-slate-900 inline-block`}>
                  {st.meta.shortTitle}
                </span>
                <div className="text-2xl font-black text-slate-950">{st.scaled}</div>
                <p className="text-xs font-bold text-slate-600">
                  Benar {st.correct} / {st.total} ({Math.round((st.correct / st.total) * 100)}%)
                </p>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-medium text-slate-600 max-w-xl mx-auto pt-1">
            Estimasi ini menggunakan rumus konversi proporsional latihan mandiri untuk evaluasi belajar, bukan sertifikat resmi ETS. Seluruh hasil sudah tersimpan ke Radar Kelemahan Anda.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartFullTest}
              className="px-5 py-2.5 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] flex items-center gap-1.5 cursor-pointer"
            >
              <RiRestartLine className="w-4 h-4" />
              <span>Ulangi Simulasi 140 Soal</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onExit();
              }}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-black text-xs border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] cursor-pointer"
            >
              Kembali ke Bank Soal
            </button>
          </div>
        </div>

        {/* Ringkasan Pembahasan Soal Salah per Section */}
        <div className="space-y-4">
          <h3 className="font-black text-base text-slate-900 font-display">
            Evaluasi Soal yang Perlu Diperbaiki
          </h3>
          {secStats.map((st, idx) => (
            <details
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]"
            >
              <summary className="cursor-pointer font-black text-xs sm:text-sm text-slate-900 flex items-center justify-between">
                <span>
                  {st.meta.fullTitle} — {st.wrongItems.length} soal belum tepat
                </span>
                <span className="text-xs text-indigo-700 underline">Lihat Pembahasan</span>
              </summary>
              {st.wrongItems.length === 0 ? (
                <p className="text-xs font-bold text-emerald-700 mt-3">
                  Sempurna! Tidak ada jawaban salah pada bagian ini.
                </p>
              ) : (
                <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {st.wrongItems.slice(0, 15).map(({ q, idx: qIdx, userAns }) => (
                    <div key={q.id} className="p-3 rounded-xl bg-white border border-slate-300 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-slate-900">
                          No. {qIdx + 1} • {q.grammarFocus}
                        </span>
                        <span className="text-[10px] font-black text-rose-700">
                          Jawaban Anda: {userAns !== undefined ? String.fromCharCode(65 + userAns) : 'Kosong'} | Kunci:{' '}
                          {String.fromCharCode(65 + q.answerIndex)}
                        </span>
                      </div>
                      <p className="font-bold text-slate-800">{q.question}</p>
                      <p className="text-slate-600 font-medium">{q.explanation}</p>
                    </div>
                  ))}
                  {st.wrongItems.length > 15 && (
                    <p className="text-[11px] font-bold text-slate-500 text-center">
                      +{st.wrongItems.length - 15} soal lainnya otomatis masuk ke tombol &ldquo;Ulangi Soal Salah&rdquo; di Bank Soal.
                    </p>
                  )}
                </div>
              )}
            </details>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE EXAM SECTION VIEW
  // =========================================================================
  const activeMeta = SECTION_META[stage];
  const currentQuestions = sectionQuestions[stage];
  const activeAnswers = answersBySection[stage];
  const q = currentQuestions[currentIdx];
  const userAnswer = activeAnswers[currentIdx];
  const answeredCount = Object.keys(activeAnswers).length;

  const handleSelectOption = (optIdx: number) => {
    playClickSound();
    setAnswersBySection((prev) => {
      const next: [Record<number, number>, Record<number, number>, Record<number, number>] = [
        { ...prev[0] },
        { ...prev[1] },
        { ...prev[2] }
      ];
      next[stage][currentIdx] = optIdx;
      return next;
    });
  };

  const handlePlayAudio = () => {
    if (!q.audioScript) return;
    setIsPlayingAudio(true);
    playDialogueScript({
      script: q.audioScript,
      trailingQuestion: q.question,
      rate: audioRate,
      onTurnChange: (speaker) => setActiveSpeaker(speaker),
      onEnd: () => {
        setIsPlayingAudio(false);
        setActiveSpeaker(null);
      },
      onError: () => {
        setIsPlayingAudio(false);
        setActiveSpeaker(null);
      }
    });
  };

  const handleStopAudio = () => {
    stopDialogueAudio();
    setIsPlayingAudio(false);
    setActiveSpeaker(null);
  };

  const mins = Math.floor(timerSeconds / 60);
  const secs = String(timerSeconds % 60).padStart(2, '0');

  return (
    <div className="card-pop p-5 sm:p-7 bg-white space-y-5 animate-fadeIn">
      {/* Top Stepper Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b-2 border-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          {SECTION_META.map((sec, sIdx) => {
            const isCurrent = sIdx === stage;
            const isDone = sIdx < stage;
            return (
              <div
                key={sec.key}
                className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center gap-1.5 ${
                  isCurrent
                    ? `${sec.badgeColor} text-slate-950 shadow-[2px_2px_0px_0px_#26324b]`
                    : isDone
                    ? 'bg-emerald-200 text-slate-900'
                    : 'bg-slate-100 text-slate-500 border-slate-300'
                }`}
              >
                {isDone && <RiCheckDoubleLine className="w-4 h-4 text-emerald-800" />}
                <span>{sec.shortTitle}</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] font-mono text-xs font-black text-slate-950">
            <RiTimeLine className="w-4 h-4" />
            <span>
              {mins}:{secs}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setShowDrawer(!showDrawer);
            }}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-900 flex items-center gap-1.5 cursor-pointer"
          >
            <RiFileList3Line className="w-4 h-4 text-indigo-600" />
            <span>
              {answeredCount}/{currentQuestions.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              stopDialogueAudio();
              onExit();
            }}
            className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 border-2 border-slate-900 text-xs font-black text-rose-900 cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>

      {/* Active Section Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <h3 className="font-black text-sm sm:text-base text-slate-900 font-display">{activeMeta.fullTitle}</h3>
          <p className="text-slate-600 font-bold">
            {activeMeta.description}
            {lastSavedAt ? ` • ✓ Tersimpan lokal (${formatSavedTime(lastSavedAt)})` : ''}
          </p>
        </div>
        <span className="px-3 py-1 rounded-xl bg-yellow-300 border-2 border-slate-900 font-black text-slate-950">
          Soal {currentIdx + 1} / {currentQuestions.length}
        </span>
      </div>

      {/* Number Drawer */}
      {showDrawer && (
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-black text-slate-800">
            <span>NAVIGASI NOMOR — {activeMeta.shortTitle.toUpperCase()}</span>
            <button type="button" onClick={() => setShowDrawer(false)} className="underline cursor-pointer">
              Tutup
            </button>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 max-h-44 overflow-y-auto">
            {currentQuestions.map((_, i) => {
              const answered = activeAnswers[i] !== undefined;
              const isCurrent = i === currentIdx;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setCurrentIdx(i);
                    setShowDrawer(false);
                  }}
                  className={`h-8 rounded-lg text-xs font-black border-2 border-slate-900 cursor-pointer ${
                    isCurrent
                      ? 'bg-yellow-300 text-slate-950'
                      : answered
                      ? 'bg-emerald-200 text-slate-900'
                      : 'bg-white text-slate-700'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Reading Passage (Section 3) */}
      {q.passageBody && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-300 text-slate-950 font-black text-xs border border-slate-900 flex items-center gap-1">
              <RiArticleLine className="w-3.5 h-3.5" />
              <span>Reading Passage</span>
            </span>
            {q.passageTitle && <h4 className="font-black text-xs sm:text-sm text-slate-900">{q.passageTitle}</h4>}
          </div>
          <div className="text-xs sm:text-sm text-slate-800 leading-relaxed space-y-2 font-medium max-h-56 overflow-y-auto pr-2 border-t border-amber-200 pt-2">
            {q.passageBody.split('\n\n').map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}
          </div>
        </div>
      )}

      {/* Listening Audio Player (Section 1 — Transcript Locked!) */}
      {q.audioScript && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-sky-400 text-slate-950 font-black text-xs">
                Audio Listening (Multi-Suara)
              </span>
              {activeSpeaker && (
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-400 text-slate-950 font-black text-[11px] animate-pulse">
                  Berbicara: {activeSpeaker}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 font-bold">
                <RiLockLine className="w-3.5 h-3.5" />
                Transkrip dikunci selama Full Test
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-slate-800 rounded-xl p-0.5 border border-slate-700 text-[11px] font-black">
                {([0.85, 1.0, 1.15] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setAudioRate(r)}
                    className={`px-2 py-1 rounded-lg cursor-pointer transition ${
                      audioRate === r ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handlePlayAudio}
                className="px-3.5 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <RiVolumeUpFill className="w-4 h-4" />
                <span>{isPlayingAudio ? 'Putar Ulang' : 'Putar Audio'}</span>
              </button>

              {isPlayingAudio && (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="px-3 py-1.5 rounded-xl bg-rose-400 hover:bg-rose-300 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                >
                  <RiStopCircleFill className="w-4 h-4" />
                  <span>Stop</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Question Text */}
      <div className="p-5 rounded-2xl bg-sky-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_#26324b]">
        <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">{q.question}</p>
      </div>

      {/* Options A-D */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, optIdx) => {
          const optLabel = String.fromCharCode(65 + optIdx);
          const isSelected = userAnswer === optIdx;
          return (
            <button
              key={optIdx}
              type="button"
              onClick={() => handleSelectOption(optIdx)}
              className={`p-4 rounded-2xl border-2 border-slate-900 text-left transition-all flex items-center gap-3 cursor-pointer ${
                isSelected
                  ? 'bg-yellow-300 text-slate-950 font-black shadow-[3px_3px_0px_0px_#26324b]'
                  : 'bg-white text-slate-900 hover:bg-yellow-50 shadow-[2px_2px_0px_0px_#26324b]'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shrink-0 border-2 border-slate-900 ${
                  isSelected ? 'bg-slate-900 text-white' : 'bg-yellow-300 text-slate-900'
                }`}
              >
                {optLabel}
              </span>
              <span className="text-sm font-bold leading-snug flex-1">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Navigation & Section Advance */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-slate-200">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
          }}
          disabled={currentIdx === 0}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 disabled:opacity-40 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          <RiArrowLeftLine className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {currentIdx < currentQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setCurrentIdx(currentIdx + 1);
              }}
              className="px-4 py-2 rounded-xl bg-sky-300 hover:bg-sky-400 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-950 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Berikutnya</span>
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleAdvanceSection}
            className="px-4 py-2 rounded-xl bg-emerald-300 hover:bg-emerald-400 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs font-black text-slate-950 flex items-center gap-1.5 cursor-pointer"
          >
            <span>
              {stage === 2
                ? 'Selesai & Hitung Skor Total (310–677)'
                : `Lanjut ke ${SECTION_META[stage + 1].shortTitle}`}
            </span>
            <RiArrowRightLine className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
