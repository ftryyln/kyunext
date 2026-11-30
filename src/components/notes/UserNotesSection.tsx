"use client";

import React, { useState, useEffect } from 'react';
import {
  RiStickyNoteFill,
  RiStickyNoteLine,
  RiAddLine,
  RiPushpin2Fill,
  RiFileCopyLine,
  RiCheckLine,
  RiExternalLinkLine,
  RiDeleteBinLine,
  RiInformationLine
} from 'react-icons/ri';
import {
  UserNote,
  loadUserNotes,
  createNewNote,
  deleteUserNote,
  togglePinNote
} from '@/lib/notes-storage';
import { playClickSound } from '@/lib/sound';

interface UserNotesSectionProps {
  onOpenFullModal: () => void;
}

export function UserNotesSection({ onOpenFullModal }: UserNotesSectionProps) {
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [quickCategory, setQuickCategory] = useState<UserNote['category']>('grammar');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const refreshNotes = () => {
    setNotes(loadUserNotes());
  };

  useEffect(() => {
    refreshNotes();
    window.addEventListener('storage', refreshNotes);
    return () => window.removeEventListener('storage', refreshNotes);
  }, []);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickContent.trim() && !quickTitle.trim()) return;

    playClickSound();
    createNewNote({
      title: quickTitle.trim() || 'Catatan Kilat',
      content: quickContent.trim(),
      category: quickCategory,
      color: quickCategory === 'grammar' ? 'yellow' : quickCategory === 'toefl' ? 'sky' : 'pink'
    });

    setQuickTitle('');
    setQuickContent('');
    refreshNotes();
  };

  const handleCopy = (content: string, id: string) => {
    playClickSound();
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    playClickSound();
    if (window.confirm('Hapus catatan ini?')) {
      deleteUserNote(id);
      refreshNotes();
    }
  };

  const handleTogglePin = (id: string) => {
    playClickSound();
    togglePinNote(id);
    refreshNotes();
  };

  const getColorClasses = (color: UserNote['color']) => {
    switch (color) {
      case 'sky': return 'bg-sky-200';
      case 'pink': return 'bg-pink-200';
      case 'emerald': return 'bg-emerald-200';
      case 'purple': return 'bg-purple-200';
      case 'yellow':
      default: return 'bg-yellow-200';
    }
  };

  return (
    <section id="user-notes-section" className="scroll-mt-24 space-y-6">
      
      {/* Header Modul */}
      <div className="card-pop p-6 sm:p-8 bg-yellow-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b]">
              Penyimpanan Lokal
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Catatan Belajarku (Local Storage)
            </h2>
          </div>
          <p className="text-sm font-bold text-slate-700 leading-relaxed max-w-3xl">
            Tulis ringkasan materi, kosakata baru, atau tips ujian pribadimu. Catatan ini tersimpan aman di perambanmu (localStorage) dan akan tetap ada sampai kamu membersihkan cache atau cookies browser.
          </p>
        </div>

        <button
          type="button"
          onClick={() => { playClickSound(); onOpenFullModal(); }}
          className="btn-pop px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-black transition shrink-0 flex items-center gap-2 cursor-pointer border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b]"
        >
          <RiExternalLinkLine className="w-4 h-4" />
          <span>Buka Buku Catatan Lengkap</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* FORM TAMBAH CATATAN CEPAT (lg:col-span-4) */}
        <div className="lg:col-span-4">
          <div className="card-pop p-5 sm:p-6 bg-white space-y-4 sticky top-24">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 shrink-0 shadow-[1px_1px_0px_0px_#26324b]">
                <RiAddLine className="w-5 h-5" />
              </div>
              <h3 className="font-black text-base text-slate-900 font-display">
                Tulis Catatan Cepat
              </h3>
            </div>

            <form onSubmit={handleQuickAdd} className="space-y-3">
              <div>
                <label className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Judul Catatan
                </label>
                <input
                  type="text"
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="Contoh: Rumus Passive Modal"
                  className="w-full px-3 py-2 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:bg-white shadow-[2px_2px_0px_0px_#26324b]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Kategori
                </label>
                <select
                  value={quickCategory}
                  onChange={(e) => setQuickCategory(e.target.value as UserNote['category'])}
                  className="w-full px-3 py-2 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:bg-white shadow-[2px_2px_0px_0px_#26324b] cursor-pointer"
                >
                  <option value="grammar">Tata Bahasa (Grammar)</option>
                  <option value="vocab">Kosakata (Vocabulary)</option>
                  <option value="toefl">TOEFL &amp; Ujian</option>
                  <option value="cpns">SKD CPNS</option>
                  <option value="general">Umum</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-slate-600 mb-1">
                  Isi Catatan
                </label>
                <textarea
                  value={quickContent}
                  onChange={(e) => setQuickContent(e.target.value)}
                  rows={4}
                  placeholder="Tulis ringkasan, rumus, atau poin penting..."
                  className="w-full p-3 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-medium text-slate-900 focus:outline-none focus:bg-white resize-none shadow-[2px_2px_0px_0px_#26324b]"
                />
              </div>

              <button
                type="submit"
                disabled={!quickContent.trim() && !quickTitle.trim()}
                className="w-full btn-pop py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RiStickyNoteFill className="w-4 h-4" />
                <span>Simpan ke Browser</span>
              </button>
            </form>

            <div className="pt-2 border-t border-slate-200 flex items-center gap-1.5 text-[10px] text-slate-500 font-bold">
              <RiInformationLine className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span>Data tersimpan 100% lokal di browser pengguna.</span>
            </div>
          </div>
        </div>

        {/* LIST KARTU CATATAN (lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-sm text-slate-800 font-display">
              Catatan Tersimpan ({notes.length})
            </h3>
            <button
              type="button"
              onClick={() => { playClickSound(); onOpenFullModal(); }}
              className="text-xs font-black text-slate-700 hover:text-slate-950 underline cursor-pointer"
            >
              Lihat di Layar Penuh →
            </button>
          </div>

          {notes.length === 0 ? (
            <div className="card-pop p-8 bg-white text-center space-y-3">
              <RiStickyNoteLine className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="font-black text-base text-slate-800">
                Belum ada catatan yang tersimpan
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Gunakan form di samping untuk mulai menulis catatan rumus, tips tes, atau kata-kata baru.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {notes.map((note) => {
                const colorClass = getColorClasses(note.color);

                return (
                  <div
                    key={note.id}
                    className={`p-4 rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] flex flex-col justify-between ${colorClass} transition-all`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 border-b border-slate-900/20 pb-2 mb-2">
                        <h4 className="font-black text-sm text-slate-900 leading-tight">
                          {note.title || 'Tanpa Judul'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => handleTogglePin(note.id)}
                          title={note.isPinned ? "Lepas pin" : "Sematkan di atas"}
                          className="shrink-0 text-slate-800 hover:text-slate-950"
                        >
                          {note.isPinned ? (
                            <RiPushpin2Fill className="w-4 h-4 text-amber-800" />
                          ) : (
                            <RiPushpin2Fill className="w-4 h-4 text-slate-400 opacity-40 hover:opacity-100" />
                          )}
                        </button>
                      </div>

                      <p className="text-xs font-medium text-slate-900 whitespace-pre-wrap leading-relaxed line-clamp-4">
                        {note.content || 'Catatan kosong...'}
                      </p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-900/20 flex items-center justify-between text-[11px] font-bold text-slate-800">
                      <span className="uppercase tracking-wider text-[10px] bg-white/70 border border-slate-900 px-2 py-0.5 rounded-md">
                        {note.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(note.content, note.id)}
                          title="Salin isi catatan"
                          className="p-1 rounded-lg bg-white/80 border border-slate-900 hover:bg-white text-slate-900 cursor-pointer"
                        >
                          {copiedId === note.id ? (
                            <RiCheckLine className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <RiFileCopyLine className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(note.id)}
                          title="Hapus catatan"
                          className="p-1 rounded-lg bg-white/80 border border-slate-900 hover:bg-rose-100 text-rose-800 cursor-pointer"
                        >
                          <RiDeleteBinLine className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </section>
  );
}
