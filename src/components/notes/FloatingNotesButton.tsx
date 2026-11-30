"use client";

import React, { useState, useEffect } from 'react';
import { RiStickyNoteFill } from 'react-icons/ri';
import { loadUserNotes } from '@/lib/notes-storage';
import { playClickSound } from '@/lib/sound';

interface FloatingNotesButtonProps {
  onOpenNotes: () => void;
}

export function FloatingNotesButton({ onOpenNotes }: FloatingNotesButtonProps) {
  const [noteCount, setNoteCount] = useState<number>(0);

  useEffect(() => {
    const updateCount = () => {
      const notes = loadUserNotes();
      setNoteCount(notes.length);
    };

    updateCount();
    // Poll or listen for storage changes
    window.addEventListener('storage', updateCount);
    const interval = setInterval(updateCount, 2000);

    return () => {
      window.removeEventListener('storage', updateCount);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={() => { playClickSound(); onOpenNotes(); }}
        title="Buka Catatan Belajar Pribadiku (Local Storage)"
        className="btn-pop group flex items-center gap-2.5 p-3 sm:px-4 sm:py-3 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b] transition-all cursor-pointer font-black text-xs sm:text-sm"
      >
        <div className="relative">
          <RiStickyNoteFill className="w-5 h-5 text-slate-950 group-hover:rotate-6 transition-transform" />
          {noteCount > 0 && (
            <span className="absolute -top-2.5 -right-2.5 w-4 h-4 rounded-full bg-pink-500 border border-slate-900 text-white text-[9px] font-black flex items-center justify-center shadow-[1px_1px_0px_0px_#26324b]">
              {noteCount}
            </span>
          )}
        </div>
        <span className="hidden sm:inline">Catatan Belajar</span>
      </button>
    </div>
  );
}
