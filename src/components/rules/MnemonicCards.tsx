"use client";

import React from 'react';
import { mnemonicCards } from '@/data/mnemonics';
import { RiCheckLine, RiCloseLine, RiLightbulbFlashLine, RiSparklingFill } from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';

export function MnemonicCards() {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <div className="inline-block bg-yellow-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Tips & Jembatan Keledai
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2 font-display">
          <RiSparklingFill className="w-6 h-6 text-yellow-500" />
          <span>6 Tips Cepat & Jembatan Keledai (Anti-Lupa)</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-bold">
          Aturan praktis untuk mengingat pola tata bahasa penting seumur hidup tanpa rumus yang berbelit-belit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mnemonicCards.map((card, idx) => {
          const pastelColors = [
            'bg-yellow-300',
            'bg-pink-300',
            'bg-sky-200',
            'bg-emerald-300',
            'bg-purple-300',
            'bg-amber-300'
          ];
          const badgeColor = pastelColors[idx % pastelColors.length];

          return (
            <div
              key={card.id}
              className="card-pop p-6 flex flex-col justify-between space-y-4 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform"
            >
              <div className="space-y-3 font-sans">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-slate-900 ${badgeColor}`}>
                    {card.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-600">
                    {card.subtitle}
                  </span>
                </div>

                <h4 className="font-black text-slate-900 text-base leading-snug font-display">
                  {card.title}
                </h4>

                {/* Analogy Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/80 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] text-xs text-slate-800 leading-relaxed font-medium">
                  <strong className="block text-slate-950 font-black mb-1">Penjelasan Praktis:</strong>
                  {card.analogy}
                </div>

                {/* Rule */}
                <div className="p-2.5 rounded-xl bg-yellow-200 text-slate-900 font-mono text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
                  {card.rule}
                </div>

                {/* Wrong vs Right comparison */}
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-rose-100 text-rose-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2">
                    <RiCloseLine className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black text-[10px] uppercase text-rose-800 block">Salah:</span>
                      <span className="line-through text-rose-900 font-semibold">{card.wrongExample}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <RiCheckLine className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-black text-[10px] uppercase text-emerald-800 block">Benar:</span>
                        <span className="font-bold text-emerald-950">{card.rightExample}</span>
                      </div>
                    </div>
                    <AudioSpeakerButton text={card.rightExample} size="sm" />
                  </div>
                </div>
              </div>

              {/* Quick Check */}
              <div className="pt-3 border-t-2 border-slate-200 text-xs text-slate-700 font-medium">
                <strong className="text-slate-900 font-bold">Tips Pengingat:</strong> {card.quickCheck}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
