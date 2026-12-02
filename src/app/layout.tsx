import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "KyuNext // Platform Belajar Bahasa & Latihan Tes Resmi (BUMN, CPNS, TOEFL, IELTS)",
  description: "Platform belajar bahasa terpadu & bank latihan 500+ soal ujian resmi: Seleksi CPNS, Rekrutmen BUMN, TOEFL ITP (37 Topik Structure), IELTS Academic, dan 16 Tenses Matrix.",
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
      </body>
    </html>
  );
}
