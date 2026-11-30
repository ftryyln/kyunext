import Link from 'next/link';
import { RiCompass3Fill, RiArrowRightLine } from 'react-icons/ri';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center mx-auto">
          <RiCompass3Fill className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">404 - Halaman Tidak Ditemukan</h1>
        <p className="text-xs sm:text-sm text-slate-600 font-sans">
          Halaman yang Anda cari tidak dapat ditemukan atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition shadow-sm"
        >
          <span>Kembali ke Beranda</span>
          <RiArrowRightLine className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
