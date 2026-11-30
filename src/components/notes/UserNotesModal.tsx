"use client";

import React, { useState, useEffect, useMemo } from 'react';
import {
  RiStickyNoteFill,
  RiStickyNoteLine,
  RiAddLine,
  RiCloseLine,
  RiDeleteBinLine,
  RiFileCopyLine,
  RiCheckLine,
  RiPushpin2Fill,
  RiPushpin2Line,
  RiSearchLine,
  RiDownload2Line,
  RiInformationLine,
  RiCalendarLine,
  RiPriceTag3Line
} from 'react-icons/ri';
import {
  UserNote,
  NOTE_CATEGORIES,
  NOTE_COLORS,
  loadUserNotes,
  saveUserNotes,
  createNewNote,
  updateUserNote,
  deleteUserNote,
  togglePinNote
} from '@/lib/notes-storage';
import { playClickSound } from '@/lib/sound';

interface UserNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UserNotesModal({ isOpen, onClose }: UserNotesModalProps) {
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<string>('Tersimpan');

  // Load notes on open
  useEffect(() => {
    if (isOpen) {
      const loaded = loadUserNotes();
      setNotes(loaded);
      if (loaded.length > 0 && !selectedNoteId) {
        setSelectedNoteId(loaded[0].id);
      }
    }
  }, [isOpen, selectedNoteId]);

  // Selected note
  const currentNote = useMemo(() => {
    return notes.find(n => n.id === selectedNoteId) || notes[0] || null;
  }, [notes, selectedNoteId]);

  // Filtered notes
  const filteredNotes = useMemo(() => {
    return notes
      .filter(n => {
        const matchesCategory = selectedCategory === 'all' || n.category === selectedCategory;
        const matchesQuery = searchQuery.trim() === '' || 
          n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.content.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        // Pinned notes always on top
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [notes, selectedCategory, searchQuery]);

  if (!isOpen) return null;

  const handleCreateNew = () => {
    playClickSound();
    const created = createNewNote({
      title: 'Catatan Baru',
      content: '',
      category: (selectedCategory !== 'all' ? selectedCategory : 'general') as UserNote['category'],
      color: 'yellow'
    });
    setNotes(loadUserNotes());
    setSelectedNoteId(created.id);
  };

  const handleUpdateCurrent = (field: keyof UserNote, value: unknown) => {
    if (!currentNote) return;
    setSaveStatus('Menyimpan...');
    const updated = updateUserNote(currentNote.id, { [field]: value });
    setNotes(updated);
    setTimeout(() => {
      setSaveStatus('Tersimpan');
    }, 300);
  };

  const handleDelete = (id: string) => {
    playClickSound();
    if (window.confirm('Hapus catatan ini? Catatan yang dihapus tidak bisa dikembalikan.')) {
      const remaining = deleteUserNote(id);
      setNotes(remaining);
      if (selectedNoteId === id) {
        setSelectedNoteId(remaining.length > 0 ? remaining[0].id : null);
      }
    }
  };

  const handleTogglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playClickSound();
    const updated = togglePinNote(id);
    setNotes(updated);
  };

  const handleCopy = (content: string, id: string) => {
    playClickSound();
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (note: UserNote) => {
    playClickSound();
    const blob = new Blob([`${note.title}\n${'='.repeat(note.title.length)}\nKategori: ${note.category}\nTerakhir Diubah: ${new Date(note.updatedAt).toLocaleString('id-ID')}\n\n${note.content}`], {
      type: 'text/plain;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.replace(/[^a-zA-Z0-9_-]/g, '_') || 'catatan'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div 
        className="w-full max-w-5xl h-[90vh] max-h-[850px] bg-slate-50 rounded-3xl border-4 border-slate-900 shadow-[8px_8px_0px_0px_#26324b] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* HEADER MODAL */}
        <div className="p-4 sm:p-5 bg-white border-b-4 border-slate-900 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 border-[3px] border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center text-slate-900 shrink-0">
              <RiStickyNoteFill className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                  Catatan Belajar Pribadiku
                </h2>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-lg bg-emerald-300 text-slate-900 border border-slate-900 shadow-[1px_1px_0px_0px_#26324b]">
                  Local Storage
                </span>
              </div>
              <p className="text-xs text-slate-600 font-bold mt-0.5">
                Tersimpan di browsermu sampai cache/cookies dibersihkan
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCreateNew}
              className="btn-pop px-3.5 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-black flex items-center gap-1.5 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer"
            >
              <RiAddLine className="w-4 h-4" />
              <span>Catatan Baru</span>
            </button>

            <button
              type="button"
              onClick={() => { playClickSound(); onClose(); }}
              className="w-9 h-9 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Tutup Catatan"
            >
              <RiCloseLine className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* BODY CONTAINER (2 COLUMNS: LIST & EDITOR) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          
          {/* KOLOM KIRI: LIST CATATAN & FILTER (md:col-span-4 lg:col-span-5) */}
          <div className="md:col-span-5 lg:col-span-4 border-r-0 md:border-r-4 border-b-4 md:border-b-0 border-slate-900 bg-white flex flex-col h-[40vh] md:h-full overflow-hidden">
            
            {/* Search Bar */}
            <div className="p-3 border-b-2 border-slate-200 space-y-2">
              <div className="relative">
                <RiSearchLine className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari dalam catatan..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl border-2 border-slate-900 bg-slate-50 text-xs font-bold text-slate-900 focus:outline-none focus:bg-white shadow-[1px_1px_0px_0px_#26324b]"
                />
              </div>

              {/* Kategori Tabs */}
              <div className="flex flex-wrap gap-1 text-[11px] font-black">
                {NOTE_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { playClickSound(); setSelectedCategory(cat.id); }}
                    className={`px-2 py-0.5 rounded-lg border border-slate-900 transition-all cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-slate-900 text-white shadow-[1px_1px_0px_0px_#26324b]'
                        : 'bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List Notes Scrollable */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scroll">
              {filteredNotes.length === 0 ? (
                <div className="text-center py-8 px-4 space-y-2">
                  <RiStickyNoteLine className="w-10 h-10 text-slate-400 mx-auto" />
                  <p className="text-xs font-bold text-slate-600">
                    Belum ada catatan di kategori ini.
                  </p>
                  <button
                    type="button"
                    onClick={handleCreateNew}
                    className="px-3 py-1.5 rounded-xl bg-yellow-300 border-2 border-slate-900 text-slate-900 text-xs font-black shadow-[2px_2px_0px_0px_#26324b] inline-block"
                  >
                    + Buat Catatan
                  </button>
                </div>
              ) : (
                filteredNotes.map(note => {
                  const isSelected = currentNote?.id === note.id;
                  const colorClass = getColorClasses(note.color);

                  return (
                    <div
                      key={note.id}
                      onClick={() => { playClickSound(); setSelectedNoteId(note.id); }}
                      className={`p-3 rounded-2xl border-[3px] border-slate-900 text-left cursor-pointer transition-all ${colorClass} ${
                        isSelected 
                          ? 'shadow-[4px_4px_0px_0px_#26324b] translate-x-[1px] translate-y-[1px] ring-2 ring-slate-900' 
                          : 'shadow-[2px_2px_0px_0px_#26324b] hover:translate-x-[1px]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 truncate leading-snug">
                          {note.title || 'Tanpa Judul'}
                        </h4>
                        <button
                          type="button"
                          onClick={(e) => handleTogglePin(note.id, e)}
                          title={note.isPinned ? "Lepas sematan" : "Sematkan di atas"}
                          className="text-slate-800 hover:text-slate-950 p-0.5 shrink-0"
                        >
                          {note.isPinned ? (
                            <RiPushpin2Fill className="w-3.5 h-3.5 text-amber-700" />
                          ) : (
                            <RiPushpin2Line className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </button>
                      </div>

                      <p className="text-[11px] font-medium text-slate-800 mt-1 line-clamp-2 leading-relaxed">
                        {note.content || 'Catatan masih kosong...'}
                      </p>

                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-900/20 text-[10px] font-bold text-slate-700">
                        <span className="uppercase tracking-wider">
                          {NOTE_CATEGORIES.find(c => c.id === note.category)?.label || note.category}
                        </span>
                        <span>
                          {new Date(note.updatedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* KOLOM KANAN: EDITOR CATATAN AKTIF (md:col-span-7 lg:col-span-8) */}
          <div className="md:col-span-7 lg:col-span-8 bg-slate-50 flex flex-col h-[50vh] md:h-full overflow-hidden">
            {currentNote ? (
              <div className="flex-1 flex flex-col h-full overflow-hidden">
                
                {/* Editor Bar Control */}
                <div className="p-3 sm:p-4 bg-white border-b-2 border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
                  
                  {/* Category & Color Pickers */}
                  <div className="flex items-center gap-2 flex-wrap">
                    
                    {/* Category Selector */}
                    <div className="flex items-center gap-1">
                      <RiPriceTag3Line className="w-3.5 h-3.5 text-slate-500" />
                      <select
                        value={currentNote.category}
                        onChange={(e) => handleUpdateCurrent('category', e.target.value)}
                        className="text-xs font-black bg-slate-100 border-2 border-slate-900 rounded-xl px-2 py-1 text-slate-900 shadow-[1px_1px_0px_0px_#26324b] focus:outline-none cursor-pointer"
                      >
                        {NOTE_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                          <option key={c.id} value={c.id}>{c.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Color Swatches */}
                    <div className="flex items-center gap-1.5 ml-2">
                      {NOTE_COLORS.map(c => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleUpdateCurrent('color', c.id)}
                          title={`Warna ${c.label}`}
                          className={`w-5 h-5 rounded-full border-2 border-slate-900 ${c.bg} transition-transform ${
                            currentNote.color === c.id 
                              ? 'scale-125 ring-2 ring-slate-900 shadow-[1px_1px_0px_0px_#26324b]' 
                              : 'hover:scale-110 opacity-70 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Actions (Pin, Copy, Download, Delete) */}
                  <div className="flex items-center gap-1.5 text-xs font-black">
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-400 px-2 py-0.5 rounded-lg flex items-center gap-1">
                      <RiCheckLine className="w-3 h-3" />
                      {saveStatus}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(currentNote.content, currentNote.id)}
                      title="Salin isi catatan"
                      className="p-1.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 shadow-[1px_1px_0px_0px_#26324b] cursor-pointer flex items-center gap-1"
                    >
                      {copiedId === currentNote.id ? (
                        <>
                          <RiCheckLine className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-[10px]">Tersalin</span>
                        </>
                      ) : (
                        <RiFileCopyLine className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownload(currentNote)}
                      title="Download teks (.txt)"
                      className="p-1.5 rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 shadow-[1px_1px_0px_0px_#26324b] cursor-pointer"
                    >
                      <RiDownload2Line className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(currentNote.id)}
                      title="Hapus catatan"
                      className="p-1.5 rounded-xl border-2 border-slate-900 bg-rose-100 hover:bg-rose-200 text-rose-900 shadow-[1px_1px_0px_0px_#26324b] cursor-pointer"
                    >
                      <RiDeleteBinLine className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Note Editor Area */}
                <div className={`flex-1 p-4 sm:p-6 overflow-y-auto flex flex-col space-y-3 ${getColorClasses(currentNote.color)} transition-colors`}>
                  
                  {/* Note Title Input */}
                  <input
                    type="text"
                    value={currentNote.title}
                    onChange={(e) => handleUpdateCurrent('title', e.target.value)}
                    placeholder="Judul Catatan..."
                    className="w-full text-lg sm:text-2xl font-black text-slate-900 bg-transparent border-b-2 border-slate-900/30 pb-2 focus:border-slate-900 focus:outline-none placeholder:text-slate-600 font-display"
                  />

                  {/* Note Content Textarea */}
                  <textarea
                    value={currentNote.content}
                    onChange={(e) => handleUpdateCurrent('content', e.target.value)}
                    placeholder="Tulis rumus, kosakata baru, ringkasan belajar, atau catatan penting di sini..."
                    className="flex-1 w-full bg-transparent resize-none font-medium text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none placeholder:text-slate-600 min-h-[220px]"
                  />

                  {/* Note Timestamp Footer */}
                  <div className="pt-2 border-t border-slate-900/20 flex items-center justify-between text-[11px] font-bold text-slate-700">
                    <span className="flex items-center gap-1">
                      <RiCalendarLine className="w-3.5 h-3.5" />
                      Terakhir diperbarui: {new Date(currentNote.updatedAt).toLocaleString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    <span>
                      {currentNote.content.length} karakter
                    </span>
                  </div>

                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <RiStickyNoteLine className="w-16 h-16 text-slate-300" />
                <h3 className="font-black text-lg text-slate-800 font-display">
                  Belum Ada Catatan yang Dipilih
                </h3>
                <p className="text-xs text-slate-600 max-w-sm font-medium">
                  Klik catatan di sebelah kiri atau buat catatan baru untuk mencatat rumus tenses, trik ujian, atau kosakata.
                </p>
                <button
                  type="button"
                  onClick={handleCreateNew}
                  className="btn-pop px-4 py-2 rounded-xl bg-yellow-400 text-slate-900 font-black text-xs border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer"
                >
                  + Buat Catatan Baru
                </button>
              </div>
            )}
          </div>

        </div>

        {/* MODAL FOOTER NOTE */}
        <div className="p-3 bg-white border-t-4 border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-700 font-bold">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
            <RiInformationLine className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              Catatan tersimpan di penyimpanan lokal browser (localStorage). Tidak dikirim ke server.
            </span>
          </div>

          <button
            type="button"
            onClick={() => { playClickSound(); onClose(); }}
            className="px-4 py-1.5 rounded-xl bg-slate-900 text-white font-black text-xs border-2 border-slate-900 hover:bg-slate-800 shadow-[2px_2px_0px_0px_#26324b] cursor-pointer"
          >
            Selesai &amp; Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
