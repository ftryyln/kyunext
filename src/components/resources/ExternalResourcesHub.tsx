"use client";

import React, { useState, useMemo } from 'react';
import {
  RiCompass3Line,
  RiExternalLinkLine,
  RiSearchLine,
  RiBookOpenLine,
  RiCheckDoubleFill,
  RiSparklingFill,
  RiInformationLine,
  RiGlobalLine,
  RiShieldCheckFill
} from 'react-icons/ri';
import {
  LearningResource,
  RESOURCE_CATEGORIES,
  LEARNING_RESOURCES
} from '@/data/learning-resources';
import { playClickSound } from '@/lib/sound';

interface ExternalResourcesHubProps {
  scope?: 'all' | 'english';
}

const ENGLISH_RESOURCE_CATS = new Set(['english_grammar', 'toefl_ielts']);

export function ExternalResourcesHub({ scope = 'all' }: ExternalResourcesHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const scopedResources = useMemo(() => {
    if (scope === 'english') {
      return LEARNING_RESOURCES.filter((r) => ENGLISH_RESOURCE_CATS.has(r.category));
    }
    return LEARNING_RESOURCES;
  }, [scope]);

  const scopedCategories = useMemo(() => {
    if (scope === 'english') {
      return RESOURCE_CATEGORIES.filter((c) => c.id === 'all' || ENGLISH_RESOURCE_CATS.has(c.id));
    }
    return RESOURCE_CATEGORIES;
  }, [scope]);

  const filteredResources = useMemo(() => {
    return scopedResources.filter(res => {
      const matchCat = selectedCategory === 'all' || res.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchQuery = query === '' ||
        res.title.toLowerCase().includes(query) ||
        res.provider.toLowerCase().includes(query) ||
        res.description.toLowerCase().includes(query) ||
        res.highlights.some(h => h.toLowerCase().includes(query));

      return matchCat && matchQuery;
    });
  }, [scopedResources, selectedCategory, searchQuery]);

  return (
    <section id="external-resources" className="scroll-mt-24 space-y-6">
      
      {/* Header Sticker Banner */}
      <div className="card-pop p-6 sm:p-8 bg-sky-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
              Eksplorasi Tambahan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Referensi Belajar &amp; Simulasi Gratis
            </h2>
          </div>
          <p className="text-sm font-bold text-slate-700 leading-relaxed max-w-3xl">
            {scope === 'english'
              ? 'Kumpulan situs dan portal Bahasa Inggris eksternal terpercaya yang 100% gratis untuk latihan mandiri: BBC Learning English, British Council, Cambridge Grammar, hingga simulasi TOEFL & IELTS resmi.'
              : 'Kumpulan situs dan portal eksternal terpercaya yang 100% gratis untuk latihan mandiri: dari rujukan resmi BKN CAT, materi grammar internasional (BBC, British Council, Cambridge), hingga kursus audio bahasa Jepang, Korea, dan Jerman.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] shrink-0 text-xs font-black text-slate-900">
          <RiShieldCheckFill className="w-4 h-4 text-emerald-600" />
          <span>100% Akses Gratis</span>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="card-pop p-4 sm:p-5 bg-white space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {scopedCategories.map(cat => {
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all' 
                ? scopedResources.length 
                : scopedResources.filter(r => r.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { playClickSound(); setSelectedCategory(cat.id); }}
                  className={`px-3 py-1.5 rounded-xl border-2 border-slate-900 text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-[2px_2px_0px_0px_#26324b]'
                      : 'bg-slate-50 text-slate-800 hover:bg-slate-100 shadow-[1px_1px_0px_0px_#26324b]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                    isActive ? 'bg-yellow-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <RiSearchLine className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={scope === 'english' ? 'Cari BBC, Cambridge, TOEFL, IELTS...' : 'Cari web rujukan, topik, atau BKN...'}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:bg-white shadow-[1px_1px_0px_0px_#26324b]"
            />
          </div>

        </div>
      </div>

      {/* Grid of Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.length === 0 ? (
          <div className="col-span-full card-pop p-10 bg-white text-center space-y-3">
            <RiCompass3Line className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="font-black text-base text-slate-800 font-display">
              Tidak Ditemukan Referensi yang Sesuai
            </h4>
            <p className="text-xs text-slate-600">
              Coba kata kunci pencarian lain atau pilih kategori &ldquo;Semua Referensi&rdquo;.
            </p>
          </div>
        ) : (
          filteredResources.map(res => (
            <div
              key={res.id}
              className="card-pop p-5 sm:p-6 bg-white flex flex-col justify-between space-y-4 hover:translate-x-[2px] hover:translate-y-[2px] transition-transform"
            >
              <div className="space-y-3">
                
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] ${res.badgeColor} text-slate-950`}>
                    {res.badge}
                  </span>

                  {res.isFeatured && (
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-100 border border-amber-600 text-amber-900 flex items-center gap-1">
                      <RiSparklingFill className="w-3 h-3 text-amber-600" />
                      Rekomendasi
                    </span>
                  )}
                </div>

                {/* Title & Provider */}
                <div>
                  <h3 className="text-lg font-black text-slate-900 leading-snug font-display">
                    {res.title}
                  </h3>
                  <span className="text-[11px] font-bold text-slate-500 block mt-0.5">
                    Oleh: {res.provider}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs font-medium text-slate-700 leading-relaxed">
                  {res.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-800 font-bold">
                  {res.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <RiCheckDoubleFill className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-[11px] font-medium text-slate-800 leading-tight">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Bottom Action Button */}
              <div className="pt-3 border-t border-slate-200">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound()}
                  className="btn-pop w-full py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-black flex items-center justify-center gap-2 cursor-pointer border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] transition-all"
                >
                  <span>Kunjungi Website Resmi</span>
                  <RiExternalLinkLine className="w-4 h-4 text-slate-900" />
                </a>
              </div>

            </div>
          ))
        )}
      </div>

      {/* Footer Info Box */}
      <div className="p-4 rounded-2xl bg-slate-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center gap-2.5 text-xs text-slate-700 font-bold">
        <RiInformationLine className="w-5 h-5 text-sky-700 shrink-0" />
        <span>
          Semua tautan di atas mengarah langsung ke website resmi penyedia layanan pihak ketiga yang dapat diakses secara gratis tanpa biaya langganan.
        </span>
      </div>

    </section>
  );
}
