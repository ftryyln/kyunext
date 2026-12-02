export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  url: string;
  category: 'english_grammar' | 'toefl_ielts' | 'cpns_bkn' | 'world_languages';
  categoryLabel: string;
  badge: string;
  badgeColor: string; // Tailwind class, e.g. 'bg-yellow-300'
  description: string;
  highlights: string[];
  isFeatured?: boolean;
}

export const RESOURCE_CATEGORIES = [
  { id: 'all', label: 'Semua Referensi' },
  { id: 'english_grammar', label: 'Tata Bahasa Inggris' },
  { id: 'toefl_ielts', label: 'TOEFL & IELTS' },
  { id: 'cpns_bkn', label: 'Simulasi Resmi CPNS' },
  { id: 'world_languages', label: 'Bahasa Dunia (JP/KR/DE)' }
] as const;

export const LEARNING_RESOURCES: LearningResource[] = [
  // --- KATEGORI 1: BAHASA INGGRIS & TATA BAHASA ---
  {
    id: 'bbc-learning-english',
    title: 'BBC Learning English',
    provider: 'British Broadcasting Corporation (BBC)',
    url: 'https://www.bbc.co.uk/learningenglish',
    category: 'english_grammar',
    categoryLabel: 'Tata Bahasa Inggris',
    badge: '100% Gratis • Audio & Video',
    badgeColor: 'bg-yellow-300',
    description: 'Portal pembelajaran legendaris BBC dengan program "6 Minute English", "The Grammar Gameshow", dan latihan kosakata harian.',
    highlights: ['Podcast audio dengan transkrip lengkap', 'Kuis interaktif setiap topik tata bahasa', 'Cocok untuk level Dasar hingga Lanjutan'],
    isFeatured: true
  },
  {
    id: 'british-council-learnenglish',
    title: 'British Council LearnEnglish',
    provider: 'British Council',
    url: 'https://learnenglish.britishcouncil.org',
    category: 'english_grammar',
    categoryLabel: 'Tata Bahasa Inggris',
    badge: 'Standar Resmi CEFR A1–C1',
    badgeColor: 'bg-emerald-300',
    description: 'Materi terstruktur standar internasional dari British Council mencakup Grammar Reference, Vocabulary Games, dan latihan Listening berjenjang.',
    highlights: ['Penjelasan grammar berdasarkan tingkatan A1-C1', 'Soal latihan pemahaman instan', 'Materi bisnis dan percakapan sehari-hari'],
    isFeatured: true
  },
  {
    id: 'cambridge-grammar',
    title: 'Cambridge English Grammar Reference',
    provider: 'Cambridge University Press',
    url: 'https://dictionary.cambridge.org/grammar/british-grammar/',
    category: 'english_grammar',
    categoryLabel: 'Tata Bahasa Inggris',
    badge: 'Rujukan Kamus Otentik',
    badgeColor: 'bg-sky-200',
    description: 'Panduan tata bahasa Inggris terlengkap dari Cambridge Dictionary yang membedakan British English vs American English serta kolokasi kata kerja.',
    highlights: ['Aturan formal vs informal', 'Contoh kalimat dari korpus bahasa Inggris nyata', 'Penjelasan detail preposisi dan modal verbs']
  },
  {
    id: 'purdue-owl',
    title: 'Purdue OWL (Online Writing Lab)',
    provider: 'Purdue University',
    url: 'https://owl.purdue.edu/owl/general_writing/grammar/',
    category: 'english_grammar',
    categoryLabel: 'Tata Bahasa Inggris',
    badge: 'Standar Akademik & Essay',
    badgeColor: 'bg-pink-300',
    description: 'Rujukan nomor satu dunia untuk penulisan akademik, struktur kalimat kompleks, tanda baca, dan identifikasi kesalahan (Error Recognition).',
    highlights: ['Pembahasan Subject-Verb Agreement', 'Panduan Active vs Passive Voice ilmiah', 'Latihan pembenahan Run-on Sentences']
  },
  {
    id: 'english-club',
    title: 'EnglishClub Grammar & Tenses',
    provider: 'EnglishClub.com',
    url: 'https://www.englishclub.com/grammar/',
    category: 'english_grammar',
    categoryLabel: 'Tata Bahasa Inggris',
    badge: 'Tabel Rumus Ringkas',
    badgeColor: 'bg-purple-300',
    description: 'Koleksi lembar contekan tata bahasa praktis, daftar kata kerja tak beraturan (Irregular Verbs), dan tips pelafalan (Pronunciation).',
    highlights: ['Matriks 12-16 tenses ringkas', 'Daftar preposisi yang sering mengecoh', 'Kuis cepat per modul']
  },

  // --- KATEGORI 2: TOEFL & IELTS ---
  {
    id: 'exam-english-toefl',
    title: 'Exam English: Free Practice Tests',
    provider: 'Exam English Ltd',
    url: 'https://www.examenglish.com/TOEFL/',
    category: 'toefl_ielts',
    categoryLabel: 'TOEFL & IELTS',
    badge: 'Drill Soal Lengkap',
    badgeColor: 'bg-amber-300',
    description: 'Simulasi gratis terpercaya untuk TOEFL ITP, TOEFL iBT, IELTS, dan TOEIC dengan timer waktu dan skor instan.',
    highlights: ['Listening dengan audio player bawaan', 'Section Structure & Written Expression', 'Reading Comprehension berbasis artikel akademik'],
    isFeatured: true
  },
  {
    id: 'ielts-org-practice',
    title: 'IELTS Official Free Practice Materials',
    provider: 'IELTS.org / Cambridge / IDP',
    url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests',
    category: 'toefl_ielts',
    categoryLabel: 'TOEFL & IELTS',
    badge: 'Format Resmi Penguji',
    badgeColor: 'bg-rose-300',
    description: 'Paket latihan resmi langsung dari penyelenggara IELTS untuk modul Academic & General Training.',
    highlights: ['Audio asli tes Listening beserta lembar jawaban', 'Kunci jawaban dan kriteria penilaian Speaking/Writing', 'Panduan skor Band 1.0 – 9.0']
  },
  {
    id: 'test-guide-toefl',
    title: 'Test-Guide: Free TOEFL Practice',
    provider: 'Test-Guide',
    url: 'https://www.test-guide.com/free-toefl-practice-tests.html',
    category: 'toefl_ielts',
    categoryLabel: 'TOEFL & IELTS',
    badge: 'Penjelasan Kunci Detail',
    badgeColor: 'bg-sky-200',
    description: 'Kumpulan paket latihan TOEFL gratis tanpa perlu registrasi, dilengkapi penjelasan mengapa suatu opsi benar atau salah.',
    highlights: ['Penjelasan mendalam tiap pilihan jawaban', 'Bank soal per bagian tes', 'Trik efisiensi waktu pengerjaan']
  },
  {
    id: 'toefl-resources',
    title: 'TOEFL Resources (Guides & Templates)',
    provider: 'Michael Goodine',
    url: 'https://www.toeflresources.com/',
    category: 'toefl_ielts',
    categoryLabel: 'TOEFL & IELTS',
    badge: 'Template Writing & Speaking',
    badgeColor: 'bg-emerald-300',
    description: 'Panduan strategi, template essay terstruktur, dan contoh transkrip skor tinggi untuk bagian tes produktif.',
    highlights: ['Template esai Independent & Integrated', 'Struktur kalimat bernilai tinggi', 'Tips menghindari jebakan scoring']
  },

  // --- KATEGORI 3: SIMULASI & PORTAL RESMI CPNS BKN ---
  {
    id: 'cat-bkn-simulasi',
    title: 'Simulasi CAT Resmi BKN',
    provider: 'Badan Kepegawaian Negara (BKN)',
    url: 'https://cat.bkn.go.id/simulasi/',
    category: 'cpns_bkn',
    categoryLabel: 'Simulasi Resmi CPNS',
    badge: 'Resmi BKN RI',
    badgeColor: 'bg-emerald-300',
    description: 'Website resmi simulasi Computer Assisted Test (CAT) dari BKN untuk mengenali antarmuka, timer, dan navigasi ujian CPNS sesungguhnya.',
    highlights: ['Tampilan UI sama persis dengan ruang ujian asli', 'Timer hitung mundur sistemik', 'Mencakup gabungan TWK, TIU, dan TKP'],
    isFeatured: true
  },
  {
    id: 'sscasn-bkn',
    title: 'Portal SSCASN Resmi',
    provider: 'Badan Kepegawaian Negara (BKN)',
    url: 'https://sscasn.bkn.go.id/',
    category: 'cpns_bkn',
    categoryLabel: 'Simulasi Resmi CPNS',
    badge: 'Pintu Gerbang Seleksi',
    badgeColor: 'bg-yellow-300',
    description: 'Pusat informasi resmi formasi nasional CPNS dan PPPK, pengumuman jadwal seleksi, dan FAQ syarat pendaftaran.',
    highlights: ['Pengecekan syarat kualifikasi ijazah', 'Jadwal pembukaan seleksi berkala', 'Regulasi resmi instansi pusat & daerah']
  },
  {
    id: 'jdih-menpan',
    title: 'JDIH KemenPAN-RB (Regulasi & Passing Grade)',
    provider: 'Kementerian PAN-RB RI',
    url: 'https://jdih.menpan.go.id/',
    category: 'cpns_bkn',
    categoryLabel: 'Simulasi Resmi CPNS',
    badge: 'Dokumen Negara Asli',
    badgeColor: 'bg-sky-200',
    description: 'Katalog hukum resmi untuk membaca langsung KepmenPANRB dan PermenPANRB terkait nilai ambang batas SKD, kisi-kisi materi, dan pembobotan nilai.',
    highlights: ['File PDF resmi KepmenPANRB No. 321 Tahun 2024', 'Aturan afirmasi wilayah dan formasi khusus', 'Rincian kisi-kisi butir soal TWK, TIU, TKP']
  },

  // --- KATEGORI 4: BAHASA DUNIA LAINNYA ---
  {
    id: 'nhk-easy-japanese',
    title: 'NHK World: Easy Japanese',
    provider: 'NHK WORLD-JAPAN',
    url: 'https://www.nhk.or.jp/lesson/id/',
    category: 'world_languages',
    categoryLabel: 'Bahasa Dunia (JP/KR/DE)',
    badge: 'Jepang • Bahasa Indonesia',
    badgeColor: 'bg-rose-300',
    description: 'Kursus bahasa Jepang gratis terlengkap dari radio publik Jepang (NHK) dengan panduan audio bahasa Indonesia, teks romaji, dan kanji dasar.',
    highlights: ['Audio drama percakapan otentik', 'Tersedia lembar latihan Hiragana & Katakana', 'Penjelasan budaya dan etika bicara Jepang'],
    isFeatured: true
  },
  {
    id: 'sejong-korean',
    title: 'King Sejong Institute (Nuri Sejong)',
    provider: 'King Sejong Institute Foundation (Korea)',
    url: 'https://www.sejonghakdang.org/',
    category: 'world_languages',
    categoryLabel: 'Bahasa Dunia (JP/KR/DE)',
    badge: 'Korea • Resmi Pemerintah',
    badgeColor: 'bg-pink-300',
    description: 'Portal resmi kebudayaan dan bahasa Korea dari pemerintah Korsel. Menawarkan modul interaktif dari level pemula sampai persiapan TOPIK.',
    highlights: ['Latihan membaca Hangeul dan Batchim', 'E-book materi standar Sejong Korean', 'Video percakapan aktor penutur asli']
  },
  {
    id: 'how-to-study-korean',
    title: 'How to Study Korean (Grammar Deep Dive)',
    provider: 'HowToStudyKorean.com',
    url: 'https://www.howtostudykorean.com/',
    category: 'world_languages',
    categoryLabel: 'Bahasa Dunia (JP/KR/DE)',
    badge: 'Korea • Logika Tata Bahasa',
    badgeColor: 'bg-purple-300',
    description: 'Penjelasan tata bahasa Korea paling komprehensif di internet: partikel kalimat (~는/은, ~이/가), konjugasi kata kerja, hingga tingkat honorifik.',
    highlights: ['150+ pelajaran terstruktur bertahap', 'Latihan kosakata per bab', 'Panduan persiapan ujian TOPIK I & II']
  },
  {
    id: 'dw-deutsch-lernen',
    title: 'DW Deutsch Lernen (Nicos Weg)',
    provider: 'Deutsche Welle (Jerman)',
    url: 'https://learngerman.dw.com/en/overview',
    category: 'world_languages',
    categoryLabel: 'Bahasa Dunia (JP/KR/DE)',
    badge: 'Jerman • Seri Film Interaktif',
    badgeColor: 'bg-emerald-300',
    description: 'Platform belajar bahasa Jerman gratis terbaik dunia persembahan Deutsche Welle. Belajar dari A1 sampai C1 lewat film berseri dan latihan interaktif.',
    highlights: ['Seri telenovela "Nicos Weg" (A1-B1)', 'Kuis interaktif tata bahasa dan artikel der/die/das', 'Latihan mendengarkan berita pelan (Langsam gesprochene Nachrichten)'],
    isFeatured: true
  },
  {
    id: 'goethe-praxis',
    title: 'Goethe-Institut: Latihan Ujian Mandiri',
    provider: 'Goethe-Institut e.V.',
    url: 'https://www.goethe.de/en/spr/kup/prf/prf.html',
    category: 'world_languages',
    categoryLabel: 'Bahasa Dunia (JP/KR/DE)',
    badge: 'Jerman • Ujian Sertifikasi',
    badgeColor: 'bg-yellow-300',
    description: 'Set latihan soal gratis resmi dari Goethe-Institut untuk persiapan sertifikasi bahasa Jerman (Goethe-Zertifikat A1, A2, B1, B2).',
    highlights: ['Soal latihan Lesen, Hören, Schreiben, Sprechen', 'File audio tes Hören resmi', 'Kunci jawaban dan kriteria penilaian CEFR']
  }
];
