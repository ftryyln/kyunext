export interface Flashcard {
  id: string;
  category: 'irregular-verb' | 'time-signal' | 'formula-quick';
  front: string;
  frontSub: string;
  back: string;
  backSub: string;
  tag: string;
}

export const flashcardsData: Flashcard[] = [
  {
    id: "fc-1",
    category: "irregular-verb",
    front: "Eat",
    frontSub: "V1 (Makan)",
    back: "Ate (V2) — Eaten (V3)",
    backSub: "Past: I ate yesterday. Perfect: I have eaten.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-2",
    category: "irregular-verb",
    front: "Go",
    frontSub: "V1 (Pergi)",
    back: "Went (V2) — Gone (V3)",
    backSub: "Past: He went home. Perfect: He has gone.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-3",
    category: "irregular-verb",
    front: "Write",
    frontSub: "V1 (Menulis)",
    back: "Wrote (V2) — Written (V3)",
    backSub: "Past: She wrote a letter. Perfect: She has written.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-4",
    category: "irregular-verb",
    front: "See",
    frontSub: "V1 (Melihat)",
    back: "Saw (V2) — Seen (V3)",
    backSub: "Past: We saw him. Perfect: We have seen him.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-5",
    category: "irregular-verb",
    front: "Take",
    frontSub: "V1 (Mengambil)",
    back: "Took (V2) — Taken (V3)",
    backSub: "Past: He took the test. Perfect: He has taken the test.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-6",
    category: "irregular-verb",
    front: "Speak",
    frontSub: "V1 (Berbicara)",
    back: "Spoke (V2) — Spoken (V3)",
    backSub: "Past: She spoke slowly. Perfect: She has spoken.",
    tag: "Irregular Verb"
  },
  {
    id: "fc-7",
    category: "time-signal",
    front: "Yesterday, Last..., ...Ago",
    frontSub: "Penanda Waktu",
    back: "SIMPLE PAST (V2)",
    backSub: "Dilarang keras memakai have/has! Kejadian sudah putus total dari masa kini.",
    tag: "Time Signal"
  },
  {
    id: "fc-8",
    category: "time-signal",
    front: "Since..., For (durasi), Already, Yet",
    frontSub: "Penanda Waktu",
    back: "PRESENT PERFECT (have/has + V3)",
    backSub: "Dampaknya terasa sampai sekarang atau rentang waktunya belum selesai.",
    tag: "Time Signal"
  },
  {
    id: "fc-9",
    category: "time-signal",
    front: "Right now, At the moment, Look!",
    frontSub: "Penanda Waktu",
    back: "PRESENT CONTINUOUS (am/is/are + V-ing)",
    backSub: "Aktivitas sedang bergerak berlangsung detik ini.",
    tag: "Time Signal"
  },
  {
    id: "fc-10",
    category: "time-signal",
    front: "By tomorrow, By next year, By the time",
    frontSub: "Penanda Waktu 'By'",
    back: "FUTURE PERFECT (will have + V3)",
    backSub: "Target sudah akan selesai sebelum titik batas waktu di masa depan.",
    tag: "Time Signal"
  },
  {
    id: "fc-11",
    category: "formula-quick",
    front: "Rumus ANA",
    frontSub: "Adjective, Noun, Adverb",
    back: "S + To Be + A.N.A",
    backSub: "Tidak ada kata kerja aksi? WAJIB pasang to be (am, is, are, was, were, been)!",
    tag: "Mnemonic"
  },
  {
    id: "fc-12",
    category: "formula-quick",
    front: "Hukum V1 Murni",
    frontSub: "Setelah Modal & Did",
    back: "Modal / Did + V1 POLOS",
    backSub: "Hilangkan akhiran -s, -ed, atau -ing setelah will, would, can, must, did!",
    tag: "Mnemonic"
  }
];
