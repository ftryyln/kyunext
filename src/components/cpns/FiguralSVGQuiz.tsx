"use client";

import React, { useState, useEffect } from 'react';
import { FIGURAL_QUESTIONS, FiguralGlyph } from '@/data/cpns-figural';
import { playClickSound, playCorrectSound, playWrongSound } from '@/lib/sound';
import { FiguralDraft, saveDraft, loadDraft, clearDraft } from '@/lib/session-cache';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiLightbulbFlashLine,
  RiRestartLine,
  RiShapesLine
} from 'react-icons/ri';

function FiguralTile({ glyph, size = 76 }: { glyph: FiguralGlyph; size?: number }) {
  const renderInnerShape = (
    shape: 'square' | 'circle' | 'triangle',
    isOuter: boolean
  ) => {
    if (shape === 'square') {
      return isOuter ? (
        <rect x="14" y="14" width="52" height="52" fill="none" stroke="#0f172a" strokeWidth="3.5" rx="4" />
      ) : (
        <rect x="29" y="29" width="22" height="22" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" rx="2" />
      );
    }
    if (shape === 'circle') {
      return isOuter ? (
        <circle cx="40" cy="40" r="28" fill="none" stroke="#0f172a" strokeWidth="3.5" />
      ) : (
        <circle cx="40" cy="40" r="12" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
      );
    }
    return isOuter ? (
      <polygon points="40,12 68,64 12,64" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinejoin="round" />
    ) : (
      <polygon points="40,26 53,51 27,51" fill="#f472b6" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
    );
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className="bg-white rounded-xl border-2 border-slate-900 shrink-0"
      aria-hidden="true"
    >
      {glyph.kind === 'arrow' && (
        <g transform={`rotate(${glyph.angle} 40 40)`}>
          <line x1="40" y1="62" x2="40" y2="20" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="40,12 28,28 52,28" fill={glyph.color || '#facc15'} stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      )}

      {glyph.kind === 'cornerDots' && (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          {[
            [25, 25],
            [55, 25],
            [55, 55],
            [25, 55]
          ]
            .slice(0, glyph.count)
            .map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6.5" fill="#0f172a" />
            ))}
        </g>
      )}

      {glyph.kind === 'shape' && (
        <g>
          {glyph.shape === 'triangle' && (
            <polygon
              points="40,15 66,62 14,62"
              fill={glyph.filled ? '#0f172a' : '#fef08a'}
              stroke="#0f172a"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
          {glyph.shape === 'square' && (
            <rect
              x="16"
              y="16"
              width="48"
              height="48"
              rx="4"
              fill={glyph.filled ? '#0f172a' : '#bae6fd'}
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          )}
          {glyph.shape === 'rect' && (
            <rect
              x="10"
              y="24"
              width="60"
              height="32"
              rx="4"
              fill={glyph.filled ? '#0f172a' : '#bbf7d0'}
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          )}
          {glyph.shape === 'diamond' && (
            <polygon
              points="40,12 66,40 40,68 14,40"
              fill={glyph.filled ? '#0f172a' : '#fbcfe8'}
              stroke="#0f172a"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
          {glyph.shape === 'circle' && (
            <circle
              cx="40"
              cy="40"
              r="25"
              fill={glyph.filled ? '#0f172a' : '#ddd6fe'}
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          )}
          {glyph.dotPos === 'inside' && <circle cx="40" cy="43" r="5" fill="#0f172a" />}
          {glyph.dotPos === 'outside' && <circle cx="67" cy="14" r="5" fill="#e11d48" />}
        </g>
      )}

      {glyph.kind === 'grid2x2' && (
        <g>
          {[
            { idx: 0, x: 14, y: 14 },
            { idx: 1, x: 40, y: 14 },
            { idx: 2, x: 40, y: 40 },
            { idx: 3, x: 14, y: 40 }
          ].map((cell) => (
            <rect
              key={cell.idx}
              x={cell.x}
              y={cell.y}
              width="26"
              height="26"
              fill={glyph.activeCell === cell.idx ? '#0f172a' : '#f8fafc'}
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          ))}
        </g>
      )}

      {glyph.kind === 'mirrorL' && (
        <g
          transform={`translate(40 40) scale(${glyph.flipped ? -1 : 1} ${glyph.upsideDown ? -1 : 1}) translate(-40 -40)`}
        >
          <path
            d="M24 16 V62 H58"
            fill="none"
            stroke="#0f172a"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="54" cy="24" r="6" fill="#ec4899" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}

      {glyph.kind === 'clockHand' && (
        <g>
          <circle cx="40" cy="40" r="28" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          <circle cx="40" cy="40" r="4" fill="#0f172a" />
          <g transform={`rotate(${glyph.angle} 40 40)`}>
            <line x1="40" y1="40" x2="40" y2="16" stroke="#e11d48" strokeWidth="4" strokeLinecap="round" />
            <circle cx="40" cy="16" r="3.5" fill="#e11d48" />
          </g>
        </g>
      )}

      {glyph.kind === 'nested' && (
        <g>
          {renderInnerShape(glyph.outer, true)}
          {renderInnerShape(glyph.inner, false)}
        </g>
      )}

      {glyph.kind === 'grid3x3' && (
        <g>
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={10 + col * 20}
                y={10 + row * 20}
                width="20"
                height="20"
                fill="#f8fafc"
                stroke="#0f172a"
                strokeWidth="2"
              />
            ))
          )}
          <circle
            cx={20 + glyph.blackPos[0] * 20}
            cy={20 + glyph.blackPos[1] * 20}
            r="6"
            fill="#0f172a"
          />
          <rect
            x={14 + glyph.pinkPos[0] * 20}
            y={14 + glyph.pinkPos[1] * 20}
            width="12"
            height="12"
            rx="2"
            fill="#ec4899"
            stroke="#0f172a"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
}

const FIGURAL_DRAFT_KEY = 'cpns_figural';

export function FiguralSVGQuiz() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadDraft<FiguralDraft>(FIGURAL_DRAFT_KEY);
    if (saved) {
      setIdx(Math.min(saved.currentIdx || 0, FIGURAL_QUESTIONS.length - 1));
      setAnswers(saved.answers || {});
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (Object.keys(answers).length === 0 && idx === 0) return;
    saveDraft<FiguralDraft>(FIGURAL_DRAFT_KEY, {
      currentIdx: idx,
      answers,
      savedAt: new Date().toISOString()
    });
  }, [idx, answers, hydrated]);

  const q = FIGURAL_QUESTIONS[idx];
  const selected = answers[q.id];
  const isAnswered = selected !== undefined;
  const isCorrect = selected === q.answerIndex;
  const totalCorrect = FIGURAL_QUESTIONS.filter((item) => answers[item.id] === item.answerIndex).length;

  const handlePick = (optIdx: number) => {
    if (isAnswered) return;
    if (optIdx === q.answerIndex) playCorrectSound();
    else playWrongSound();
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="bg-white border-[3px] border-slate-900 rounded-3xl p-5 sm:p-6 shadow-[5px_5px_0px_0px_#26324b] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-purple-200 border border-slate-900 text-[11px] font-black text-slate-950">
            <RiShapesLine className="w-3.5 h-3.5" />
            <span>LATIHAN FIGURAL TIU BKN &amp; DIAGRAM BUMN (SVG)</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 font-display">
            10 Soal Penalaran Figural Visual (Rotasi, Cermin, Analogi, Matriks 3×3)
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-yellow-300 border-2 border-slate-900 text-xs font-black text-slate-950">
            Benar: {totalCorrect} / {FIGURAL_QUESTIONS.length}
          </span>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              clearDraft(FIGURAL_DRAFT_KEY);
              setAnswers({});
              setIdx(0);
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-xs font-black text-slate-900 cursor-pointer flex items-center gap-1"
          >
            <RiRestartLine className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Kartu Soal Aktif */}
      <div className="bg-white border-[3px] border-slate-900 rounded-3xl p-5 sm:p-8 shadow-[5px_5px_0px_0px_#26324b] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-yellow-300 border-2 border-slate-900 text-xs font-black text-slate-900">
              Soal {idx + 1} / {FIGURAL_QUESTIONS.length}
            </span>
            <span className="px-3 py-1 rounded-xl bg-sky-200 border-2 border-slate-900 text-xs font-black text-slate-900">
              {q.category}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FIGURAL_QUESTIONS.map((item, i) => {
              const ans = answers[item.id];
              const right = ans === item.answerIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setIdx(i);
                  }}
                  className={`w-7 h-7 rounded-lg border-2 border-slate-900 text-[11px] font-black cursor-pointer ${
                    i === idx
                      ? 'bg-slate-900 text-white'
                      : ans !== undefined
                      ? right
                        ? 'bg-emerald-300 text-slate-950'
                        : 'bg-rose-300 text-slate-950'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-sm sm:text-base font-bold text-slate-900">{q.prompt}</p>

        {/* Visual Stimulus Sequence */}
        {q.sequence && q.sequence.length > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 flex flex-wrap items-center justify-center gap-3">
            {q.sequence.map((glyph, sIdx) => (
              <React.Fragment key={sIdx}>
                <FiguralTile glyph={glyph} size={82} />
                {q.analogyMode && sIdx === 0 && (
                  <span className="font-black text-xl text-slate-900 px-1">➔</span>
                )}
                {q.analogyMode && sIdx === 1 && (
                  <span className="font-black text-lg text-indigo-700 px-2">::</span>
                )}
                {q.analogyMode && sIdx === 2 && (
                  <span className="font-black text-xl text-slate-900 px-1">➔</span>
                )}
                {!q.analogyMode && q.sequence && q.sequence.length > 1 && sIdx < q.sequence.length - 1 && (
                  <span className="font-black text-lg text-slate-500">➔</span>
                )}
                {!q.analogyMode && q.sequence && q.sequence.length > 1 && sIdx === q.sequence.length - 1 && (
                  <span className="font-black text-lg text-slate-500">➔</span>
                )}
              </React.Fragment>
            ))}
            {q.sequence.length > 1 && (
              <div className="w-[82px] h-[82px] rounded-xl border-[3px] border-dashed border-slate-900 bg-yellow-100 flex items-center justify-center font-black text-2xl text-slate-900">
                ?
              </div>
            )}
          </div>
        )}

        {/* Pilihan A, B, C, D (SVG) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {q.options.map((optGlyph, oIdx) => {
            const label = String.fromCharCode(65 + oIdx);
            const isPicked = selected === oIdx;
            const isRight = oIdx === q.answerIndex;
            let cardClass = 'bg-white hover:bg-yellow-50 shadow-[3px_3px_0px_0px_#26324b]';
            if (isAnswered) {
              if (isRight) cardClass = 'bg-emerald-200 ring-2 ring-emerald-500 shadow-[3px_3px_0px_0px_#26324b]';
              else if (isPicked && !isRight) cardClass = 'bg-rose-200 ring-2 ring-rose-500 shadow-[3px_3px_0px_0px_#26324b]';
              else cardClass = 'bg-slate-50 opacity-60';
            }

            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => handlePick(oIdx)}
                className={`p-4 rounded-2xl border-[3px] border-slate-900 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition ${cardClass}`}
              >
                <span className="px-2.5 py-0.5 rounded-lg bg-yellow-300 border-2 border-slate-900 text-xs font-black text-slate-900">
                  Pilihan {label}
                </span>
                <FiguralTile glyph={optGlyph} size={78} />
              </button>
            );
          })}
        </div>

        {/* Pembahasan */}
        {isAnswered && (
          <div className={`p-4 sm:p-5 rounded-2xl border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2 ${isCorrect ? 'bg-emerald-100' : 'bg-yellow-100'}`}>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-black px-2.5 py-0.5 rounded-lg border-2 border-slate-900 ${isCorrect ? 'bg-emerald-300' : 'bg-rose-300'}`}>
                {isCorrect ? 'Benar!' : `Kunci: Pilihan ${String.fromCharCode(65 + q.answerIndex)}`}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-900">
              <strong>Pembahasan:</strong> {q.explanation}
            </p>
            <p className="text-xs font-bold text-slate-900 flex items-start gap-1.5">
              <RiLightbulbFlashLine className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Trik Cepat:</strong> {q.tip}</span>
            </p>
          </div>
        )}

        {/* Navigasi */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-slate-200">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => {
              playClickSound();
              setIdx(idx - 1);
            }}
            className={`px-4 py-2 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center gap-1.5 ${
              idx === 0 ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed' : 'bg-white hover:bg-slate-50 text-slate-900 cursor-pointer shadow-[2px_2px_0px_0px_#26324b]'
            }`}
          >
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={idx === FIGURAL_QUESTIONS.length - 1}
            onClick={() => {
              playClickSound();
              setIdx(idx + 1);
            }}
            className={`px-4 py-2 rounded-xl border-2 border-slate-900 text-xs font-black flex items-center gap-1.5 ${
              idx === FIGURAL_QUESTIONS.length - 1
                ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                : 'bg-pink-400 hover:bg-pink-500 text-white cursor-pointer shadow-[2px_2px_0px_0px_#26324b]'
            }`}
          >
            <span>Selanjutnya</span>
            <RiArrowRightLine className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
