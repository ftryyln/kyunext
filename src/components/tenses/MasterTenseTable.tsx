"use client";

import React, { useState, useMemo } from 'react';
import { TenseItem, TimeType } from '@/types/tense';
import { tensesData } from '@/data/tenses';
import { TenseDetailModal } from '@/components/tenses/TenseDetailModal';
import { RiSearchLine, RiInformationLine, RiSparklingFill } from 'react-icons/ri';
import { playClickSound } from '@/lib/sound';

type FilterGroup = 'all' | 'priority' | TimeType;

export function MasterTenseTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState<FilterGroup>('all');
  const [selectedTenseForModal, setSelectedTenseForModal] = useState<TenseItem | null>(null);

  const filteredTenses = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return tensesData.filter((t) => {
      const matchSearch =
        t.name.toLowerCase().includes(term) ||
        t.formulaPos.toLowerCase().includes(term) ||
        t.function.toLowerCase().includes(term) ||
        t.exampleVerbal.en.toLowerCase().includes(term) ||
        t.timeMarkers.some((m) => m.toLowerCase().includes(term));

      let matchFilter = true;
      if (filterGroup === 'priority') {
        matchFilter = t.priority;
      } else if (filterGroup !== 'all') {
        matchFilter = t.time === filterGroup;
      }

      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterGroup]);

  const handleFilterChange = (group: FilterGroup) => {
    playClickSound();
    setFilterGroup(group);
  };

  const handleOpenDetail = (tense: TenseItem) => {
    playClickSound();
    setSelectedTenseForModal(tense);
  };

  return (
    <section id="master-table" className="scroll-mt-24 space-y-6">
      {/* Header Modul */}
      <div className="space-y-1">
        <div className="inline-block bg-emerald-300 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Tabel Referensi 16 Tenses
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Tabel Lengkap 16 Tenses
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm font-bold mt-1">
          Ringkasan seluruh rumus kalimat verbal dan nominal. Gunakan filter untuk melihat <strong>7 Tenses Utama</strong> yang paling sering muncul dalam tes.
        </p>
      </div>

      <div className="card-pop overflow-hidden bg-white p-0">
        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-6 bg-amber-50/50 border-b-[3px] border-slate-900 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="w-full md:w-80 relative font-sans">
            <RiSearchLine className="w-5 h-5 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari tenses, rumus, kata..."
              className="w-full pl-11 pr-4 py-2.5 text-xs sm:text-sm bg-white border-[3px] border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#26324b] font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400 text-slate-900 placeholder:text-slate-400"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto text-xs font-black">
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className={`px-3.5 py-2 rounded-xl transition ${
                filterGroup === 'all'
                  ? 'bg-yellow-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-900'
              }`}
            >
              Semua (16)
            </button>

            <button
              type="button"
              onClick={() => handleFilterChange('priority')}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
                filterGroup === 'priority'
                  ? 'bg-emerald-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-emerald-800 hover:border-slate-900'
              }`}
            >
              <RiSparklingFill className="w-3.5 h-3.5 text-emerald-700" />
              <span>7 Tenses Utama</span>
            </button>

            <button
              type="button"
              onClick={() => handleFilterChange('Present')}
              className={`px-3.5 py-2 rounded-xl transition ${
                filterGroup === 'Present'
                  ? 'bg-sky-200 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-900'
              }`}
            >
              Present
            </button>

            <button
              type="button"
              onClick={() => handleFilterChange('Past')}
              className={`px-3.5 py-2 rounded-xl transition ${
                filterGroup === 'Past'
                  ? 'bg-pink-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-900'
              }`}
            >
              Past
            </button>

            <button
              type="button"
              onClick={() => handleFilterChange('Future')}
              className={`px-3.5 py-2 rounded-xl transition ${
                filterGroup === 'Future'
                  ? 'bg-purple-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-900'
              }`}
            >
              Future
            </button>

            <button
              type="button"
              onClick={() => handleFilterChange('Past Future')}
              className={`px-3.5 py-2 rounded-xl transition ${
                filterGroup === 'Past Future'
                  ? 'bg-amber-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]'
                  : 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-900'
              }`}
            >
              Past Future
            </button>
          </div>
        </div>

        {/* Mobile Card View (< md) — Rapi Tanpa Teks Terpotong */}
        <div className="md:hidden divide-y-2 divide-slate-200">
          {filteredTenses.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-bold text-xs">
              Tidak ditemukan tenses yang cocok dengan kata kunci Anda.
            </div>
          ) : (
            filteredTenses.map((tense) => (
              <div
                key={tense.id}
                onClick={() => handleOpenDetail(tense)}
                className="p-4 space-y-2.5 hover:bg-yellow-50/80 active:bg-yellow-100 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display text-sm font-black text-slate-900">
                      {tense.name}
                    </span>
                    {tense.priority && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-200 text-emerald-950 border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                        Utama
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-black text-slate-500 shrink-0">
                    Detail ➔
                  </span>
                </div>

                <div className="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 font-mono font-black text-indigo-900 text-xs">
                  {tense.formulaPos}
                </div>

                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {tense.function}
                </p>

                <p className="text-xs italic font-semibold text-slate-800 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                  &ldquo;{tense.exampleVerbal.en}&rdquo;
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[10px] font-black uppercase text-slate-500 mr-0.5">
                    Sinyal:
                  </span>
                  {tense.timeMarkers.slice(0, 4).map((marker, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-amber-100 text-slate-900 border border-slate-300"
                    >
                      {marker}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View (>= md) */}
        <div className="hidden md:block w-full overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white font-black uppercase tracking-wider text-[11px]">
                <th className="p-4 w-[18%]">Nama Tenses</th>
                <th className="p-4 w-[20%]">Rumus Positif (+)</th>
                <th className="p-4 w-[23%]">Fungsi Utama</th>
                <th className="p-4 w-[21%]">Contoh Kalimat</th>
                <th className="p-4 w-[18%]">Sinyal Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-100 font-sans">
              {filteredTenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500 font-bold">
                    Tidak ditemukan tenses yang cocok dengan kata kunci Anda.
                  </td>
                </tr>
              ) : (
                filteredTenses.map((tense) => (
                  <tr
                    key={tense.id}
                    onClick={() => handleOpenDetail(tense)}
                    className="hover:bg-yellow-50/80 transition-colors cursor-pointer group"
                  >
                    {/* 1. Nama Tenses */}
                    <td className="p-4 align-top">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-display text-sm font-black text-slate-900 leading-tight">
                          {tense.name}
                        </span>
                        {tense.priority && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-emerald-200 text-emerald-950 border border-slate-900 shadow-[1px_1px_0px_0px_#26324b] shrink-0">
                            Utama
                          </span>
                        )}
                      </div>
                    </td>

                    {/* 2. Rumus Positif */}
                    <td className="p-4 align-top font-mono font-black text-indigo-900 text-[13px]">
                      {tense.formulaPos}
                    </td>

                    {/* 3. Fungsi Utama */}
                    <td className="p-4 align-top text-slate-700 font-medium text-xs leading-snug">
                      <p className="line-clamp-3">
                        {tense.function}
                      </p>
                    </td>

                    {/* 4. Contoh Kalimat */}
                    <td className="p-4 align-top italic font-semibold text-slate-800 text-xs leading-snug">
                      <p className="line-clamp-3">
                        &ldquo;{tense.exampleVerbal.en}&rdquo;
                      </p>
                    </td>

                    {/* 5. Sinyal Waktu */}
                    <td className="p-4 align-top">
                      <div className="flex flex-wrap gap-1">
                        {tense.timeMarkers.slice(0, 3).map((marker, idx) => (
                          <span
                            key={idx}
                            className="inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-50 text-slate-800 border border-amber-200 whitespace-nowrap"
                          >
                            {marker}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-50 border-t-[3px] border-slate-900 flex flex-wrap items-center justify-between text-xs text-slate-700 font-bold gap-2">
          <span>Menampilkan {filteredTenses.length} dari {tensesData.length} Tenses</span>
          <span>Klik baris mana saja untuk membuka ringkasan lengkap</span>
        </div>
      </div>

      {/* Detail Modal */}
      <TenseDetailModal
        tense={selectedTenseForModal}
        onClose={() => setSelectedTenseForModal(null)}
      />
    </section>
  );
}
