import type { Metadata, Viewport } from "next";
import "./globals.css";
import { OfflineCacheManager } from "@/components/common/OfflineCacheManager";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "KyuNext // Platform Belajar Bahasa & Persiapan Tes Mandiri (TOEFL, IELTS, CPNS, BUMN)",
  description: "Platform belajar bahasa independen & bank latihan 539+ soal persiapan ujian: TOEFL ITP (37 Topik Structure), IELTS Academic, Rekrutmen BUMN (Inggris & AKHLAK), SKD CPNS, dan 16 Tenses Matrix.",
  icons: {
    icon: "/kyunext-logo.svg",
    shortcut: "/kyunext-logo.svg",
    apple: "/kyunext-logo.svg",
  },
  keywords: [
    "kyunext",
    "bumn bahasa inggris drill",
    "cpns skd tiu bahasa inggris",
    "toefl structure 50 soal",
    "ielts academic grammar",
    "16 tenses bahasa inggris",
    "belajar bahasa jepang jlpt",
    "belajar bahasa korea topik",
    "titik nol english course"
  ],
  authors: [{ name: "KyuNext Team" }]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className="h-full antialiased scroll-smooth"
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        {children}
        <OfflineCacheManager />
      </body>
    </html>
  );
}
