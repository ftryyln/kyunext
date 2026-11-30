"use client";

import React, { useState } from 'react';
import { RiVolumeUpFill, RiLoader4Line } from 'react-icons/ri';
import { speakEnglish } from '@/lib/speech';
import { playClickSound } from '@/lib/sound';

interface Props {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
}

export function AudioSpeakerButton({ 
  text, 
  size = 'sm', 
  className = '', 
  title = 'Dengarkan Pengucapan' 
}: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      playClickSound();
      setIsPlaying(true);
      speakEnglish(text);
      setTimeout(() => {
        setIsPlaying(false);
      }, 1800);
    } catch {
      setIsPlaying(false);
    }
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5 text-xs',
    md: 'w-4 h-4 text-sm',
    lg: 'w-5 h-5 text-base'
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={title}
      aria-label={title}
      className={`inline-flex items-center justify-center p-1.5 rounded-lg border border-slate-200 bg-slate-100 text-indigo-600 hover:text-indigo-800 hover:bg-slate-200 transition-all duration-150 active:scale-95 shadow-2xs cursor-pointer ${
        isPlaying ? 'text-indigo-800 bg-indigo-50 border-indigo-400 animate-pulse ring-1 ring-indigo-400' : ''
      } ${className}`}
    >
      {isPlaying ? (
        <RiLoader4Line className={`${iconSizes[size]} animate-spin`} />
      ) : (
        <RiVolumeUpFill className={iconSizes[size]} />
      )}
    </button>
  );
}
