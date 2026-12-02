"use client";

import React, { useEffect, useState } from 'react';
import { RiWifiOffLine, RiWifiLine } from 'react-icons/ri';

export function OfflineCacheManager() {
  const [isOffline, setIsOffline] = useState(false);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register lightweight Service Worker for asset caching & offline resilience
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore SW registration failure in restricted environments
      });
    }

    setIsOffline(!navigator.onLine);

    const handleOffline = () => {
      setIsOffline(true);
      setShowReconnected(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setShowReconnected(true);
      window.setTimeout(() => setShowReconnected(false), 3500);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !showReconnected) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 max-w-sm animate-fadeIn"
    >
      {isOffline ? (
        <div className="px-4 py-2.5 rounded-2xl bg-amber-300 text-slate-950 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#26324b] flex items-center gap-2 text-xs font-black">
          <RiWifiOffLine className="w-4 h-4 shrink-0" />
          <span>Mode Offline — Jawaban Anda tetap tersimpan otomatis di perangkat ini.</span>
        </div>
      ) : (
        <div className="px-4 py-2.5 rounded-2xl bg-emerald-300 text-slate-950 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#26324b] flex items-center gap-2 text-xs font-black">
          <RiWifiLine className="w-4 h-4 shrink-0" />
          <span>Terhubung kembali ke internet — seluruh progres soal Anda aman.</span>
        </div>
      )}
    </div>
  );
}
