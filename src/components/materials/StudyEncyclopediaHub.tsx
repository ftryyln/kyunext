"use client";

import React, { useState, useMemo } from 'react';
import {
  RiBookOpenFill,
  RiBookOpenLine,
  RiSearchLine,
  RiTimeLine,
  RiLightbulbFlashLine,
  RiCheckDoubleFill,
  RiFileCopyLine,
  RiCheckLine,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiFileList3Line,
  RiFontSize,
  RiShareForwardLine,
  RiExternalLinkLine,
  RiShieldCheckFill,
  RiBookmarkLine
} from 'react-icons/ri';
import {
  StudyArticle,
  STUDY_MATERIAL_CATEGORIES,
  STUDY_ARTICLES
} from '@/data/study-materials';
import { playClickSound } from '@/lib/sound';

interface StudyEncyclopediaHubProps {
  scope?: 'all' | 'english' | 'cpns';
}

const ENGLISH_CATS = new Set(['english_reading', 'english_vocab']);
const CPNS_CATS = new Set(['twk', 'tiu', 'tkp']);

export function StudyEncyclopediaHub({ scope = 'all' }: StudyEncyclopediaHubProps) {
  const scopedArticles = useMemo(() => {
    if (scope === 'english') return STUDY_ARTICLES.filter((a) => ENGLISH_CATS.has(a.category));
    if (scope === 'cpns') return STUDY_ARTICLES.filter((a) => CPNS_CATS.has(a.category));
    return STUDY_ARTICLES;
  }, [scope]);

  const scopedCategories = useMemo(() => {
    if (scope === 'english') {
      return STUDY_MATERIAL_CATEGORIES.filter((c) => c.id === 'all' || ENGLISH_CATS.has(c.id));
    }
    if (scope === 'cpns') {
      return STUDY_MATERIAL_CATEGORIES.filter((c) => c.id === 'all' || CPNS_CATS.has(c.id));
    }
    return STUDY_MATERIAL_CATEGORIES;
  }, [scope]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticleId, setActiveArticleId] = useState<string>(scopedArticles[0]?.id || STUDY_ARTICLES[0].id);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [copiedKey, setCopiedKey] = useState<boolean>(false);

  // Filtered articles
  const filteredArticles = useMemo(() => {
    return scopedArticles.filter(art => {
      const matchCat = selectedCategory === 'all' || art.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchQuery = query === '' ||
        art.title.toLowerCase().includes(query) ||
        art.subtitle.toLowerCase().includes(query) ||
        art.summary.toLowerCase().includes(query) ||
        art.sections.some(s => s.heading.toLowerCase().includes(query) || s.content.toLowerCase().includes(query));

      return matchCat && matchQuery;
    });
  }, [scopedArticles, selectedCategory, searchQuery]);

  // Current active article
  const currentArticle = useMemo(() => {
    return scopedArticles.find(a => a.id === activeArticleId) || scopedArticles[0];
  }, [scopedArticles, activeArticleId]);

  const currentIndex = scopedArticles.findIndex(a => a.id === currentArticle.id);
  const prevArticle = currentIndex > 0 ? scopedArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < scopedArticles.length - 1 ? scopedArticles[currentIndex + 1] : null;

  const headerCopy =
    scope === 'english'
      ? {
          badge: 'Panduan Reading & Kosakata',
          title: 'Strategi Reading & Kosakata Akademik (AWL)',
          description:
            'Strategi skimming-scanning TOEFL/IELTS, pola soal Inference & Main Idea, serta 50 kosakata akademik (AWL) dan jebakan struktur tersering.',
          placeholder: 'Cari strategi reading, inference, atau kosakata AWL...'
        }
      : scope === 'cpns'
      ? {
          badge: 'Buku Saku SKD CPNS',
          title: 'Materi Wawasan Kebangsaan, TIU & TKP',
          description:
            'Pahami konsep dasar TWK (Pancasila, UUD 1945 & Amandemen), trik penalaran & hitung cepat TIU, serta formula jawaban nilai 5 TKP.',
          placeholder: 'Cari pasal, amandemen, TWK, TIU, atau TKP...'
        }
      : {
          badge: 'Pusat Wawasan & Materi Inti',
          title: 'Buku Saku Wawasan & Konsep Belajar',
          description:
            'Pahami materi konsep dasar TWK, trik penalaran & aljabar cepat TIU, formula TKP, serta strategi membaca cepat dan kosakata akademik TOEFL/IELTS.',
          placeholder: 'Cari pasal, amandemen, rumus, AWL...'
        };

  const handleSelectArticle = (id: string) => {
    playClickSound();
    setActiveArticleId(id);
    const el = document.getElementById('article-reader');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopySummary = () => {
    playClickSound();
    const textToCopy = `${currentArticle.title}\n\n${currentArticle.summary}\n\nPoin Kunci:\n${currentArticle.keyTakeaways.map(k => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <section id="study-encyclopedia" className="scroll-mt-24 space-y-6">
      
      {/* Header Banner */}
      <div className="card-pop p-6 sm:p-8 bg-amber-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
              {headerCopy.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {headerCopy.title}
            </h2>
          </div>
          <p className="text-sm font-bold text-slate-700 leading-relaxed max-w-3xl">
            {headerCopy.description}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] shrink-0 text-xs font-black text-slate-900">
          <RiBookOpenFill className="w-4 h-4 text-amber-700" />
          <span>{scopedArticles.length} Modul Materi</span>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="card-pop p-4 sm:p-5 bg-white space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {scopedCategories.map(cat => {
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all'
                ? scopedArticles.length
                : scopedArticles.filter(a => a.category === cat.id).length;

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

          {/* Search Bar */}
          <div className="relative min-w-[240px]">
            <RiSearchLine className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={headerCopy.placeholder}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:bg-white shadow-[1px_1px_0px_0px_#26324b]"
            />
          </div>

        </div>
      </div>

      {/* Main Split Layout: Left Articles List & Right Interactive Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* KOLOM KIRI: DAFTAR MATERI (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black uppercase tracking-wider text-slate-700">
              Daftar Topik ({filteredArticles.length})
            </span>
            <span className="text-[11px] font-bold text-slate-500">
              Pilih untuk Membaca
            </span>
          </div>

          <div className="space-y-3">
            {filteredArticles.length === 0 ? (
              <div className="card-pop p-6 bg-white text-center text-xs font-bold text-slate-600">
                Tidak ada materi yang cocok dengan pencarian.
              </div>
            ) : (
              filteredArticles.map(art => {
                const isSelected = art.id === currentArticle.id;

                return (
                  <div
                    key={art.id}
                    onClick={() => handleSelectArticle(art.id)}
                    className={`card-pop p-4.5 rounded-2xl border-[3px] border-slate-900 text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_#26324b] translate-x-[2px]'
                        : 'bg-white hover:bg-slate-50 shadow-[2px_2px_0px_0px_#26324b]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border border-slate-900 ${art.badgeColor} text-slate-950`}>
                        {art.badge}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600">
                        <RiTimeLine className="w-3 h-3" />
                        <span>{art.readTimeMinutes} mnt baca</span>
                      </div>
                    </div>

                    <h3 className="font-black text-sm text-slate-900 leading-snug font-display line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="text-[11px] font-medium text-slate-700 mt-1 line-clamp-2 leading-relaxed">
                      {art.subtitle}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* KOLOM KANAN: ARTICLE READER (lg:col-span-8) */}
        <div id="article-reader" className="lg:col-span-8 space-y-6">
          <div className="card-pop p-6 sm:p-8 bg-white border-4 border-slate-900 space-y-6">
            
            {/* Article Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-black uppercase px-3 py-1 rounded-xl border-2 border-slate-900 shadow-[1px_1px_0px_0px_#26324b] ${currentArticle.badgeColor} text-slate-950`}>
                  {currentArticle.badge}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {currentArticle.categoryLabel}
                </span>
              </div>

              {/* Reader Controls: Font Size & Copy */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { playClickSound(); setFontSize(fontSize === 'normal' ? 'large' : 'normal'); }}
                  className="px-2.5 py-1 rounded-xl border-2 border-slate-900 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black flex items-center gap-1 cursor-pointer"
                  title="Ubah Ukuran Teks"
                >
                  <RiFontSize className="w-3.5 h-3.5" />
                  <span>{fontSize === 'normal' ? 'Teks Besar' : 'Teks Standar'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-2.5 py-1 rounded-xl border-2 border-slate-900 bg-yellow-300 hover:bg-yellow-400 text-slate-900 text-xs font-black flex items-center gap-1 cursor-pointer shadow-[1px_1px_0px_0px_#26324b]"
                  title="Salin Ringkasan Materi"
                >
                  {copiedKey ? <RiCheckLine className="w-3.5 h-3.5 text-emerald-800" /> : <RiFileCopyLine className="w-3.5 h-3.5" />}
                  <span>{copiedKey ? 'Tersalin' : 'Salin Poin'}</span>
                </button>
              </div>
            </div>

            {/* Article Titles & Summary */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 font-display leading-tight">
                {currentArticle.title}
              </h1>
              <p className="text-xs sm:text-sm font-bold text-slate-600">
                {currentArticle.subtitle}
              </p>
              
              {/* Summary Callout Box */}
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] mt-3">
                <span className="text-[11px] font-black uppercase text-amber-800 block mb-1">
                  Intisari Modul:
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                  {currentArticle.summary}
                </p>
              </div>
            </div>

            {/* Article Content Sections */}
            <div className={`space-y-6 pt-2 text-slate-800 ${
              fontSize === 'large' ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
            }`}>
              {currentArticle.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3 border-t-2 border-slate-100 pt-5">
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                    {sec.heading}
                  </h2>

                  <div className="font-medium whitespace-pre-wrap leading-relaxed text-slate-700">
                    {sec.content}
                  </div>

                  {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                    <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-900 space-y-1.5 my-3">
                      {sec.bulletPoints.map((bp, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2">
                          <RiCheckDoubleFill className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-bold text-slate-800 text-xs sm:text-sm leading-snug">
                            {bp}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.tipsOrTraps && (
                    <div className="p-4 rounded-2xl bg-yellow-100 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1 my-3">
                      <div className="flex items-center gap-1.5 font-black text-xs sm:text-sm text-slate-950">
                        <RiLightbulbFlashLine className="w-4 h-4 text-amber-700" />
                        <span>Tips &amp; Jebakan Soal:</span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed whitespace-pre-wrap">
                        {sec.tipsOrTraps}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Key Takeaways Section */}
            <div className="p-5 sm:p-6 rounded-2xl bg-emerald-100 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3 mt-6">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-emerald-300 border-2 border-slate-900 flex items-center justify-center font-black text-slate-950">
                  ✓
                </span>
                <h3 className="font-black text-base text-slate-950 font-display">
                  Poin Kunci yang Harus Diingat:
                </h3>
              </div>
              <ul className="space-y-1.5">
                {currentArticle.keyTakeaways.map((takeaway, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2 text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                    <span className="text-emerald-700 font-black">•</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Daftar Literatur & Rujukan Resmi Pembahasan */}
            {currentArticle.literatures && currentArticle.literatures.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] space-y-3 mt-6">
                <div className="flex items-center justify-between border-b-2 border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-xl bg-sky-200 border-2 border-slate-900 flex items-center justify-center font-black text-slate-950">
                      <RiBookmarkLine className="w-4 h-4" />
                    </span>
                    <h3 className="font-black text-base text-slate-900 font-display">
                      Literatur &amp; Rujukan Resmi Materi:
                    </h3>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-white border border-slate-900 text-slate-700 shadow-[1px_1px_0px_0px_#26324b]">
                    Sumber Valid
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {currentArticle.literatures.map((lit, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-3.5 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] space-y-1.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-100 border border-slate-900 text-slate-800">
                            {lit.type}
                          </span>
                        </div>

                        <h4 className="font-black text-xs text-slate-900 leading-snug">
                          {lit.title}
                        </h4>

                        <span className="text-[11px] font-bold text-slate-500 block">
                          Penulis/Penerbit: {lit.authorOrPublisher}
                        </span>

                        <p className="text-[11px] text-slate-700 font-medium leading-relaxed mt-1">
                          {lit.relevantTopic}
                        </p>
                      </div>

                      {lit.url && (
                        <div className="pt-2 border-t border-slate-100">
                          <a
                            href={lit.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            className="inline-flex items-center gap-1 text-[11px] font-black text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                          >
                            <span>Buka Dokumen/Website Resmi</span>
                            <RiExternalLinkLine className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Navigation Buttons (Prev / Next Article) */}
            <div className="pt-4 border-t-2 border-slate-200 flex items-center justify-between gap-3">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => handleSelectArticle(prevArticle.id)}
                  className="btn-pop px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#26324b]"
                >
                  <RiArrowLeftLine className="w-4 h-4" />
                  <span className="hidden sm:inline truncate max-w-[200px]">{prevArticle.title}</span>
                  <span className="sm:hidden">Sebelumnya</span>
                </button>
              ) : <div />}

              {nextArticle ? (
                <button
                  type="button"
                  onClick={() => handleSelectArticle(nextArticle.id)}
                  className="btn-pop px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#26324b]"
                >
                  <span className="hidden sm:inline truncate max-w-[200px]">{nextArticle.title}</span>
                  <span className="sm:hidden">Materi Selanjutnya</span>
                  <RiArrowRightLine className="w-4 h-4" />
                </button>
              ) : <div />}
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
