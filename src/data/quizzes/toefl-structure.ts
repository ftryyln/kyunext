import { QuizQuestion } from '@/types/quiz';
import { balanceQuizOptions } from '@/lib/balance-options';
import { toeflStructurePart1 } from './toefl-structure-part1';
import { toeflStructurePart2 } from './toefl-structure-part2';

// 8 Soal Awal Terverifikasi (duplikasi lama telah dibersihkan)
const toeflStructureCore: QuizQuestion[] = [
  {
    id: "ts-1",
    category: "toefl_structure",
    number: 1,
    question: "Not until the late nineteenth century _____ physical therapy recognized as a legitimate specialty.",
    options: ["is", "it was", "being", "was"],
    answerIndex: 3,
    explanation: "Inversi setelah frasa negatif pembuka 'Not until...' pada konteks lampau mewajibkan auxiliary 'was' mendahului subjek 'physical therapy'.",
    grammarFocus: "Ekstra: Negative Inversion",
    difficulty: "Tinggi",
    mnemonicTip: "Frasa negatif pembuka (Not until / Never / Rarely / Seldom) memicu pola inversi: Auxiliary + Subject + Verb."
  },
  {
    id: "ts-2",
    category: "toefl_structure",
    number: 2,
    question: "By the time the committee arrived, the chair _____ the presentation.",
    options: ["had already finished", "has already finished", "finishes", "will finish"],
    answerIndex: 0,
    explanation: "Klausa 'By the time + Simple Past' berpasangan mutlak dengan Past Perfect ('had already finished') untuk aksi yang tuntas lebih dulu.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Mudah",
    mnemonicTip: "By the time + V2 (lampau) selalu berpasangan dengan Past Perfect (had + V3)."
  },
  {
    id: "ts-3",
    category: "toefl_structure",
    number: 3,
    question: "Identify the error: Every student [A: who] wishes [B: to register] must [C: submits] the form [D: by Friday].",
    options: ["who", "to register", "submits", "by Friday"],
    answerIndex: 2,
    explanation: "Setelah modal auxiliary 'must', kata kerja wajib berupa bare infinitive (bentuk dasar 'submit' tanpa akhiran '-s').",
    grammarFocus: "2. Verb",
    difficulty: "Sedang",
    mnemonicTip: "Modal auxiliary (must, should, can, will) selalu diikuti V1 murni tanpa akhiran -s/-ed."
  },
  {
    id: "ts-4",
    category: "toefl_structure",
    number: 4,
    question: "The committee demanded that every applicant _____ the documents on time.",
    options: ["submitted", "has submitted", "submit", "submits"],
    answerIndex: 2,
    explanation: "Subjunctive clause setelah kata kerja 'demanded that + S' mewajibkan pemakaian base form 'submit' tanpa memedulikan subjek tunggal.",
    grammarFocus: "25. Subjunctive",
    difficulty: "Tinggi",
    mnemonicTip: "Verba tuntutan (demand/insist/suggest/recommend) + that + S + V1 murni."
  },
  {
    id: "ts-5",
    category: "toefl_structure",
    number: 5,
    question: "Rarely _____ so many distinguished scholars gathered in a single academic colloquium.",
    options: ["has", "they have", "are having", "have"],
    answerIndex: 3,
    explanation: "Ungkapan negatif 'Rarely' di awal kalimat mewajibkan pola inversi (Auxiliary jamak 'have' sebelum subjek jamak 'so many distinguished scholars').",
    grammarFocus: "Ekstra: Negative Inversion",
    difficulty: "Sedang",
    mnemonicTip: "Rarely/Hardly/Seldom di awal kalimat ➔ langsung diikuti auxiliary (have/has/do/did/be) + Subject."
  },
  {
    id: "ts-6",
    category: "toefl_structure",
    number: 6,
    question: "Neither the supervisor nor the lab assistants _____ satisfied with the initial experimental results.",
    options: ["were", "was", "is", "being"],
    answerIndex: 0,
    explanation: "Pada konstruksi 'Neither... nor', kata kerja mengikuti subjek terdekat ('the lab assistants' yang jamak ➔ 'were').",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Untuk 'Neither... nor' dan 'Either... or', cocokkan verb dengan subjek tepat setelah 'nor/or'."
  },
  {
    id: "ts-7",
    category: "toefl_structure",
    number: 7,
    question: "Had the engineers anticipated the stress fractures, the catastrophic collapse _____ prevented.",
    options: ["is", "could have been", "can be", "would be"],
    answerIndex: 1,
    explanation: "Bentuk inversi Conditional Type 3 'Had + S + V3' berpasangan dengan modal lampau pasif 'could have been + V3'.",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Tinggi",
    mnemonicTip: "Inversi Type 3 'Had + S + V3' selalu berpasangan dengan would/could/might + have (+ been) + V3."
  },
  {
    id: "ts-8",
    category: "toefl_structure",
    number: 8,
    question: "The professor recommended that each group _____ a detailed progress log every Monday.",
    options: ["maintained", "to maintain", "maintain", "maintains"],
    answerIndex: 2,
    explanation: "Kata kerja 'recommended that + S' membutuhkan bentuk dasar 'maintain' (mandative subjunctive mood).",
    grammarFocus: "25. Subjunctive",
    difficulty: "Sedang",
    mnemonicTip: "Setelah 'recommend that + Subject', hilangkan akhiran -s/-ed dan gunakan V1 murni."
  }
];

// Urutkan Topik 1–37 di paling depan (Soal 1–201), diikuti 8 soal ekstra TOEFL (202–209)
// Opsi soal Sentence Completion diratakan proporsinya A/B/C/D (Written Expression [A]-[D] tetap utuh)
export const toeflStructureQuestions: QuizQuestion[] = balanceQuizOptions([
  ...toeflStructurePart1,
  ...toeflStructurePart2,
  ...toeflStructureCore,
]).map((item, idx) => ({
  ...item,
  number: idx + 1,
}));
