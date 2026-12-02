export type FiguralGlyph =
  | { kind: 'arrow'; angle: number; color?: string }
  | { kind: 'cornerDots'; count: number }
  | { kind: 'shape'; shape: 'triangle' | 'square' | 'rect' | 'diamond' | 'circle'; filled?: boolean; dotPos?: 'inside' | 'outside' }
  | { kind: 'grid2x2'; activeCell: 0 | 1 | 2 | 3 }
  | { kind: 'mirrorL'; flipped: boolean; upsideDown?: boolean }
  | { kind: 'clockHand'; angle: number }
  | { kind: 'nested'; outer: 'square' | 'circle' | 'triangle'; inner: 'square' | 'circle' | 'triangle' }
  | { kind: 'grid3x3'; blackPos: [number, number]; pinkPos: [number, number] };

export interface FiguralQuestion {
  id: string;
  category: 'Serial Rotasi' | 'Serial Pola' | 'Analogi Bangun' | 'Ketidaksamaan' | 'Pencerminan' | 'Matriks 3×3';
  prompt: string;
  sequence?: FiguralGlyph[]; // For serial / analogy visual stimulus
  analogyMode?: boolean;     // Renders A : B :: C : ?
  options: FiguralGlyph[];   // 4 SVG options (A, B, C, D)
  answerIndex: number;
  explanation: string;
  tip: string;
}

export const FIGURAL_QUESTIONS: FiguralQuestion[] = [
  {
    id: 'fig-1',
    category: 'Serial Rotasi',
    prompt: 'Perhatikan urutan rotasi panah berikut. Gambar manakah yang melanjutkan pola ke-4?',
    sequence: [
      { kind: 'arrow', angle: 0 },
      { kind: 'arrow', angle: 90 },
      { kind: 'arrow', angle: 180 }
    ],
    options: [
      { kind: 'arrow', angle: 0 },
      { kind: 'arrow', angle: 270 },
      { kind: 'arrow', angle: 135 },
      { kind: 'arrow', angle: 90 }
    ],
    answerIndex: 1,
    explanation: 'Panah berputar 90° searah jarum jam (CW) pada setiap langkah: Atas (0°) ➔ Kanan (90°) ➔ Bawah (180°) ➔ Kiri (270°).',
    tip: 'Tentukan arah putar (CW / CCW) dan besar sudut (45° atau 90°) dari gambar 1 ke gambar 2.'
  },
  {
    id: 'fig-2',
    category: 'Serial Pola',
    prompt: 'Amati penambahan titik hitam di dalam kotak. Gambar ke-4 yang paling tepat adalah...',
    sequence: [
      { kind: 'cornerDots', count: 1 },
      { kind: 'cornerDots', count: 2 },
      { kind: 'cornerDots', count: 3 }
    ],
    options: [
      { kind: 'cornerDots', count: 2 },
      { kind: 'cornerDots', count: 1 },
      { kind: 'cornerDots', count: 4 },
      { kind: 'cornerDots', count: 0 }
    ],
    answerIndex: 2,
    explanation: 'Setiap langkah menambahkan tepat 1 titik searah jarum jam pada sudut kotak: 1 titik ➔ 2 titik ➔ 3 titik ➔ 4 titik (semua sudut terisi).',
    tip: 'Hitung jumlah elemen (titik/garis) di tiap kotak terlebih dahulu sebelum memeriksa posisi.'
  },
  {
    id: 'fig-3',
    category: 'Analogi Bangun',
    prompt: 'Hubungan gambar 1 ke gambar 2 berlaku sama dari gambar 3 ke gambar 4. Pilihan yang tepat adalah...',
    analogyMode: true,
    sequence: [
      { kind: 'shape', shape: 'triangle', filled: false },
      { kind: 'shape', shape: 'triangle', filled: true },
      { kind: 'shape', shape: 'square', filled: false }
    ],
    options: [
      { kind: 'shape', shape: 'square', filled: true },
      { kind: 'shape', shape: 'circle', filled: true },
      { kind: 'shape', shape: 'square', filled: false },
      { kind: 'shape', shape: 'triangle', filled: true }
    ],
    answerIndex: 0,
    explanation: 'Transformasi dari gambar 1 ke 2 adalah mempertahankan bentuk bangun sambil mengubah isiannya dari putih (kosong) menjadi hitam (penuh). Maka persegi putih berubah menjadi persegi hitam (A).',
    tip: 'Pada analogi figural (A : B :: C : ?), kunci aturan perubahan dari A ke B lalu terapkan persis pada C.'
  },
  {
    id: 'fig-4',
    category: 'Ketidaksamaan',
    prompt: 'Pilih SATU gambar yang paling berbeda (tidak termasuk kelompok yang sama) dari keempat bangun berikut:',
    options: [
      { kind: 'shape', shape: 'square', filled: false },
      { kind: 'shape', shape: 'rect', filled: false },
      { kind: 'shape', shape: 'diamond', filled: false },
      { kind: 'shape', shape: 'triangle', filled: false }
    ],
    answerIndex: 3,
    explanation: 'Opsi A (persegi), B (persegi panjang), dan C (belah ketupat) seluruhnya merupakan segi empat (4 sisi), sedangkan opsi D (segitiga) hanya memiliki 3 sisi.',
    tip: 'Pada soal ketidaksamaan (odd-one-out), cek jumlah sisi, simetri, atau warna isian terlebih dahulu.'
  },
  {
    id: 'fig-5',
    category: 'Serial Pola',
    prompt: 'Perhatikan pergerakan kotak gelap pada grid 2×2 berikut. Posisi selanjutnya adalah...',
    sequence: [
      { kind: 'grid2x2', activeCell: 0 },
      { kind: 'grid2x2', activeCell: 1 },
      { kind: 'grid2x2', activeCell: 2 }
    ],
    options: [
      { kind: 'grid2x2', activeCell: 0 },
      { kind: 'grid2x2', activeCell: 1 },
      { kind: 'grid2x2', activeCell: 3 },
      { kind: 'grid2x2', activeCell: 2 }
    ],
    answerIndex: 2,
    explanation: 'Kotak gelap berpindah 1 petak searah jarum jam: Kiri Atas ➔ Kanan Atas ➔ Kanan Bawah ➔ Kiri Bawah (Opsi C).',
    tip: 'Bayangkan grid 2×2 seperti lintasan melingkar searah jarum jam.'
  },
  {
    id: 'fig-6',
    category: 'Pencerminan',
    prompt: 'Manakah hasil pencerminan HORIZONTAL (cermin tegak di sebelah kanan) dari gambar berikut?',
    sequence: [{ kind: 'mirrorL', flipped: false }],
    options: [
      { kind: 'mirrorL', flipped: false },
      { kind: 'mirrorL', flipped: true },
      { kind: 'mirrorL', flipped: false, upsideDown: true },
      { kind: 'mirrorL', flipped: true, upsideDown: true }
    ],
    answerIndex: 1,
    explanation: 'Pencerminan terhadap cermin tegak (horizontal flip) menukar sisi kiri dan kanan tanpa membalik atas-bawah. Huruf L menghadap kanan dengan titik di kanan atas berubah menjadi menghadap kiri dengan titik di kiri atas (B).',
    tip: 'Cermin tegak: Kiri ↔ Kanan bertukar, tetapi Atas & Bawah tetap sama!'
  },
  {
    id: 'fig-7',
    category: 'Serial Rotasi',
    prompt: 'Amati perputaran jarum penunjuk berikut. Posisi jarum pada langkah ke-4 adalah...',
    sequence: [
      { kind: 'clockHand', angle: 0 },
      { kind: 'clockHand', angle: 315 },
      { kind: 'clockHand', angle: 270 }
    ],
    options: [
      { kind: 'clockHand', angle: 180 },
      { kind: 'clockHand', angle: 315 },
      { kind: 'clockHand', angle: 135 },
      { kind: 'clockHand', angle: 225 }
    ],
    answerIndex: 3,
    explanation: 'Jarum berputar 45° berlawanan arah jarum jam (CCW) setiap langkah: 0° (pukul 12) ➔ 315° (pukul 10.30) ➔ 270° (pukul 9) ➔ 225° (pukul 7.30, Opsi D).',
    tip: '45° = seperdelapan putaran (dari vertikal ke diagonal).'
  },
  {
    id: 'fig-8',
    category: 'Ketidaksamaan',
    prompt: 'Tiga gambar mengikuti aturan posisi titik yang sama, sedangkan SATU gambar berbeda. Pilih yang berbeda:',
    options: [
      { kind: 'shape', shape: 'circle', dotPos: 'inside' },
      { kind: 'shape', shape: 'square', dotPos: 'inside' },
      { kind: 'shape', shape: 'triangle', dotPos: 'inside' },
      { kind: 'shape', shape: 'diamond', dotPos: 'outside' }
    ],
    answerIndex: 3,
    explanation: 'Pada opsi A, B, dan C, titik hitam berada DI DALAM bangun datar. Hanya pada opsi D titik berada DI LUAR bangun belah ketupat.',
    tip: 'Periksa relasi antar-elemen (di dalam vs di luar, menyentuh vs terpisah).'
  },
  {
    id: 'fig-9',
    category: 'Analogi Bangun',
    prompt: 'Amati perubahan bangun luar dan bangun dalam dari gambar 1 ke gambar 2. Lengkapi analogi untuk gambar 3:',
    analogyMode: true,
    sequence: [
      { kind: 'nested', outer: 'square', inner: 'circle' },
      { kind: 'nested', outer: 'circle', inner: 'square' },
      { kind: 'nested', outer: 'triangle', inner: 'circle' }
    ],
    options: [
      { kind: 'nested', outer: 'triangle', inner: 'square' },
      { kind: 'nested', outer: 'circle', inner: 'triangle' },
      { kind: 'nested', outer: 'square', inner: 'triangle' },
      { kind: 'nested', outer: 'circle', inner: 'square' }
    ],
    answerIndex: 1,
    explanation: 'Polanya adalah pertukaran posisi bangun luar dan bangun dalam (Persegi luar + Lingkaran dalam ➔ Lingkaran luar + Persegi dalam). Maka Segitiga luar + Lingkaran dalam berubah menjadi Lingkaran luar + Segitiga dalam (B).',
    tip: 'Pola pertukaran dalam-luar (swap) sangat sering muncul di TIU BKN & BUMN.'
  },
  {
    id: 'fig-10',
    category: 'Matriks 3×3',
    prompt: 'Perhatikan pergerakan DUA elemen (titik hitam & kotak merah muda) di grid 3×3. Posisi ke-4 yang benar adalah...',
    sequence: [
      { kind: 'grid3x3', blackPos: [0, 0], pinkPos: [1, 0] },
      { kind: 'grid3x3', blackPos: [2, 0], pinkPos: [2, 1] },
      { kind: 'grid3x3', blackPos: [2, 2], pinkPos: [1, 2] }
    ],
    options: [
      { kind: 'grid3x3', blackPos: [0, 2], pinkPos: [1, 0] },
      { kind: 'grid3x3', blackPos: [0, 0], pinkPos: [0, 1] },
      { kind: 'grid3x3', blackPos: [0, 2], pinkPos: [0, 1] },
      { kind: 'grid3x3', blackPos: [2, 0], pinkPos: [0, 1] }
    ],
    answerIndex: 2,
    explanation: 'Lacak satu elemen per satu: (1) Titik hitam berpindah sudut searah jarum jam: Kiri Atas ➔ Kanan Atas ➔ Kanan Bawah ➔ Kiri Bawah (0,2). (2) Kotak pink berpindah di sisi tengah searah jarum jam: Atas ➔ Kanan ➔ Bawah ➔ Kiri (0,1). Pasangan yang tepat adalah Opsi C.',
    tip: 'Saat ada 2+ elemen bergerak bersamaan, lacak HANYA 1 elemen dulu untuk langsung mengeliminasi 2–3 opsi salah!'
  }
];
