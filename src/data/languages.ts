import { LanguageRealm } from '@/types/language';

export interface LanguageTrack {
  id: string;
  name: string;
  nativeName: string;
  code: string;
  status: 'active' | 'upcoming';
  badge: string;
  description: string;
  learningModules: {
    title: string;
    description: string;
    topicsCount: string;
  }[];
  examModules: {
    name: string;
    description: string;
    questionCount: number;
    status: 'available' | 'in_development';
  }[];
}

export const languageTracks: LanguageTrack[] = [
  {
    id: 'en',
    name: 'Bahasa Inggris',
    nativeName: 'English (US/UK)',
    code: 'EN',
    status: 'active',
    badge: 'Tersedia Lengkap',
    description: 'Pusat pembelajaran tata bahasa 16 Tenses terpadu serta bank 500+ soal latihan ujian resmi CPNS, Rekrutmen BUMN, TOEFL ITP (37 topik Structure), dan IELTS Academic.',
    learningModules: [
      {
        title: 'Logika Rumus 4×4',
        description: 'Penyusunan 16 tenses berdasarkan 4 Dimensi Waktu × 4 Sifat Kejadian tanpa hafalan buta.',
        topicsCount: '16 Rumus'
      },
      {
        title: 'Garis Waktu & Pembeda Tenses',
        description: 'Komparasi tenses yang sering tertukar dengan contoh kontekstual.',
        topicsCount: '5 Pasangan Kunci'
      },
      {
        title: 'Tabel Master 16 Tenses',
        description: 'Kamus tenses komprehensif dengan filter pencarian dan contoh kalimat positif, negatif, tanya.',
        topicsCount: '16 Tenses Lengkap'
      },
      {
        title: 'Kalimat Verbal vs Nominal',
        description: 'Pedoman penggunaan kata kerja bantu to be, do/does, did, have/has.',
        topicsCount: 'Panduan Lengkap'
      },
      {
        title: 'Kartu Memori (Flashcards)',
        description: 'Drill memori interaktif untuk kata kerja tidak beraturan (V1-V2-V3) dan penanda waktu.',
        topicsCount: '12 Kartu Inti'
      }
    ],
    examModules: [
      {
        name: 'Fondasi 16 Tenses',
        description: '50 soal latihan tenses dasar, sinyal waktu, dan bentuk kalimat.',
        questionCount: 50,
        status: 'available'
      },
      {
        name: 'Rekrutmen Bersama BUMN',
        description: '30 soal Error Recognition, Business Grammar, dan kosakata profesional.',
        questionCount: 30,
        status: 'available'
      },
      {
        name: 'CPNS SKD & SKB',
        description: '50 soal standar kedinasan BKN: regulasi, passive voice, dan kalimat berita.',
        questionCount: 50,
        status: 'available'
      },
      {
        name: 'TOEFL Structure',
        description: '209 soal Structure & Written Expression lengkap 37 topik tata bahasa akademik + inversi.',
        questionCount: 209,
        status: 'available'
      },
      {
        name: 'IELTS Academic',
        description: '20 soal kalimat kompleks, nominalisation, dan kolokasi akademis.',
        questionCount: 20,
        status: 'available'
      }
    ]
  },
  {
    id: 'ja',
    name: 'Bahasa Jepang',
    nativeName: '日本語 (Nihongo)',
    code: 'JA',
    status: 'upcoming',
    badge: 'Segera Hadir',
    description: 'Kurikulum tata bahasa bertingkat (Bunpou), aksara Kanji, serta bank soal simulasi JLPT (N5 sampai N1) dan ujian kerja Tokutei Ginou SSW.',
    learningModules: [
      {
        title: 'Aksara & Huruf Dasar',
        description: 'Hiragana, Katakana, dan 100 Kanji esensial dasar N5 dengan visualisasi urutan goresan.',
        topicsCount: 'N5-N4 Huruf'
      },
      {
        title: 'Logika Partikel Kalimat',
        description: 'Pembeda fungsi partikel yang sering membingungkan (Wa vs Ga, Ni vs De, Wo, He, Kara, Made).',
        topicsCount: '18 Partikel Utama'
      },
      {
        title: 'Perubahan Bentuk Kata Kerja',
        description: 'Konjugasi Golongan I, II, III (Bentuk Te, Nai, Masu, Ta, Potensial, Pasif, Kausatif).',
        topicsCount: '8 Pola Konjugasi'
      },
      {
        title: 'Tata Bahasa Tingkat Kesopanan',
        description: 'Perbedaan Teineigo (formal), Kudaketa (akrab), Keigo (hormat), dan Kenjougo (merendah).',
        topicsCount: '4 Tingkatan'
      }
    ],
    examModules: [
      {
        name: 'Simulasi JLPT N5',
        description: 'Soal kosakata, tata bahasa pemula, dan pemahaman bacaan pendek berstandar resmi JLPT.',
        questionCount: 50,
        status: 'in_development'
      },
      {
        name: 'Simulasi JLPT N4 & N3',
        description: 'Latihan tata bahasa menengah dan pemahaman bacaan kontekstual.',
        questionCount: 50,
        status: 'in_development'
      },
      {
        name: 'Tokutei Ginou (SSW) Pekerja',
        description: 'Tes kompetensi bahasa kerja untuk bidang caregiver, pengolahan makanan, dan industri manufaktur.',
        questionCount: 40,
        status: 'in_development'
      }
    ]
  },
  {
    id: 'ko',
    name: 'Bahasa Korea',
    nativeName: '한국어 (Hangugeo)',
    code: 'KO',
    status: 'upcoming',
    badge: 'Segera Hadir',
    description: 'Sistem pembelajaran tata bahasa Korea berjenjang, partikel subjek/topik, serta simulasi ujian TOPIK I & II dan EPS-TOPIK Pekerja.',
    learningModules: [
      {
        title: 'Fondasi Hangeul & Batchim',
        description: 'Konsonan dasar, vokal rangkap, dan aturan pelafalan konsonan akhir (Batchim).',
        topicsCount: '40 Huruf & Aturan'
      },
      {
        title: 'Partikel Penanda Kalimat',
        description: 'Penggunaan partikel Eun/Neun (Topik), I/Ga (Subjek), Eul/Reul (Objek), dan E/Eseo (Tempat).',
        topicsCount: '14 Partikel Kunci'
      },
      {
        title: 'Konjugasi Akhiran Kalimat',
        description: 'Bentuk formal (-sumnida), informal sopan (-ayo/eoyo), dan bahasa akrab (banmal).',
        topicsCount: '6 Pola Akhiran'
      }
    ],
    examModules: [
      {
        name: 'Simulasi TOPIK I (Level 1-2)',
        description: 'Soal tata bahasa dasar dan membaca untuk pemula berstandar NIIED Korea.',
        questionCount: 50,
        status: 'in_development'
      },
      {
        name: 'Simulasi EPS-TOPIK',
        description: 'Soal tes kemampuan bahasa Korea khusus tenaga kerja migran resmi HRD Korea.',
        questionCount: 40,
        status: 'in_development'
      }
    ]
  },
  {
    id: 'de',
    name: 'Bahasa Jerman',
    nativeName: 'Deutsch',
    code: 'DE',
    status: 'upcoming',
    badge: 'Roadmap',
    description: 'Pemahaman 4 Kasus gramatika, gender artikel Der/Die/Das, dan latihan ujian Goethe-Zertifikat A1-B2 & Ausbildung.',
    learningModules: [
      {
        title: 'Sistem 4 Kasus Gramatika',
        description: 'Logika perubahan artikel dan kata ganti pada Nominativ, Akkusativ, Dativ, dan Genitiv.',
        topicsCount: '4 Kasus Utama'
      },
      {
        title: 'Gender Kata Benda & Plural',
        description: 'Trik mengenali kata maskulin, feminin, dan netral melalui akhiran kata.',
        topicsCount: 'Trik Gender'
      }
    ],
    examModules: [
      {
        name: 'Goethe-Zertifikat A1-A2',
        description: 'Latihan soal tata bahasa dan struktur kalimat standar Goethe Institut.',
        questionCount: 40,
        status: 'in_development'
      },
      {
        name: 'Persiapan Ausbildung & Kerja',
        description: 'Tata bahasa praktis untuk komunikasi profesional di Jerman.',
        questionCount: 30,
        status: 'in_development'
      }
    ]
  }
];

// Compatibility export
export const languageRealms = languageTracks.map(t => ({
  id: t.id as any,
  name: t.name,
  nativeName: t.nativeName,
  code: t.code,
  status: (t.status === 'active' ? 'active' : 'locked') as 'active' | 'locked',
  badge: t.badge,
  description: t.description,
  supportedExams: t.examModules.map(e => e.name),
  bannerSubtitle: t.description,
  colorScheme: {
    primary: 'text-indigo-600',
    border: 'border-slate-200',
    glow: 'shadow-sm'
  }
}));
