import { CPNSQuestion, CPNSTryoutPortal, CPNSPassingGradeRow } from '@/types/cpns';
import { TWK_UNIQUE_QUESTIONS } from '@/data/cpns/twk-questions';
import { TIU_UNIQUE_QUESTIONS } from '@/data/cpns/tiu-questions';
import { TKP_UNIQUE_QUESTIONS } from '@/data/cpns/tkp-questions';

function shuffleQuestionOptions(
  rawOptions: string[],
  origKey: string,
  id: number,
  origScores?: Record<string, number>
) {
  const options = [...rawOptions];
  const origIndex = origKey.charCodeAt(0) - 65;
  const targetIndex = (id * 7 + 2) % options.length;

  // Deterministic swap so answer keys distribute evenly across A-E
  const temp = options[origIndex];
  options[origIndex] = options[targetIndex];
  options[targetIndex] = temp;

  const newKey = String.fromCharCode(65 + targetIndex);

  let newScores: Record<string, number> | undefined;
  if (origScores) {
    newScores = { ...origScores };
    const origLetter = origKey;
    const targetLetter = newKey;
    if (origLetter !== targetLetter) {
      const origVal = newScores[origLetter] ?? 5;
      const targetVal = newScores[targetLetter] ?? 1;
      newScores[origLetter] = targetVal;
      newScores[targetLetter] = origVal;
    }
  }

  const formattedOptions = options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`);
  return { options: formattedOptions, key: newKey, scores: newScores };
}

export function buildCPNSQuestions(): CPNSQuestion[] {
  const list: CPNSQuestion[] = [];

  // 1. TWK: 30 Soal 100% Unik (#1 - #30)
  TWK_UNIQUE_QUESTIONS.forEach((item, idx) => {
    const id = idx + 1;
    const [topic, question, rawOptions, key, explanation, referenceSource, referenceUrl] = item;
    const shuffled = shuffleQuestionOptions(rawOptions, key, id);
    list.push({
      id,
      subtest: 'TWK',
      topic,
      question,
      options: shuffled.options,
      key: shuffled.key,
      explanation,
      referenceSource,
      referenceUrl
    });
  });

  // 2. TIU: 35 Soal 100% Unik (#31 - #65)
  TIU_UNIQUE_QUESTIONS.forEach((item, idx) => {
    const id = 31 + idx;
    const [topic, question, rawOptions, key, explanation, referenceSource, referenceUrl] = item;
    const shuffled = shuffleQuestionOptions(rawOptions, key, id);
    list.push({
      id,
      subtest: 'TIU',
      topic,
      question,
      options: shuffled.options,
      key: shuffled.key,
      explanation,
      referenceSource,
      referenceUrl
    });
  });

  // 3. TKP: 45 Soal 100% Unik (#66 - #110) dengan bobot skor 1-5 terkalibrasi
  TKP_UNIQUE_QUESTIONS.forEach((item, idx) => {
    const id = 66 + idx;
    const [topic, question, rawOptions, key, scores, explanation, referenceSource, referenceUrl] = item;
    const shuffled = shuffleQuestionOptions(rawOptions, key, id, scores);
    list.push({
      id,
      subtest: 'TKP',
      topic,
      question,
      options: shuffled.options,
      key: shuffled.key,
      scores: shuffled.scores,
      explanation,
      referenceSource,
      referenceUrl
    });
  });

  return list;
}

export const officialPassingGrades = {
  twk: 65,
  twkMax: 150,
  tiu: 80,
  tiuMax: 175,
  tkp: 166,
  tkpMax: 225,
  totalMax: 550,
  timeMinutes: 100
};

export const formasiPassingGradeList: CPNSPassingGradeRow[] = [
  {
    category: "Kebutuhan Umum",
    twk: "65",
    tiu: "80",
    tkp: "166",
    cumulative: "-"
  },
  {
    category: "Lulusan Terbaik (Cumlaude)",
    twk: "-",
    tiu: "85",
    tkp: "-",
    cumulative: "311"
  },
  {
    category: "Diaspora",
    twk: "-",
    tiu: "85",
    tkp: "-",
    cumulative: "311"
  },
  {
    category: "Penyandang Disabilitas",
    twk: "-",
    tiu: "60",
    tkp: "-",
    cumulative: "286"
  },
  {
    category: "Putra/Putri Wilayah Papua",
    twk: "-",
    tiu: "60",
    tkp: "-",
    cumulative: "286"
  }
];

export const tryoutPortals: CPNSTryoutPortal[] = [
  {
    id: 'bkn',
    name: 'Simulasi CAT BKN Resmi',
    badge: 'RESMI BKN',
    badgeColor: 'bg-emerald-300 text-slate-950',
    subBadge: 'Gratis',
    description: 'Portal resmi Badan Kepegawaian Negara untuk membiasakan peserta dengan antarmuka sistem ujian CAT CPNS sesungguhnya.',
    url: 'https://cat.bkn.go.id/simulasi/auth/login'
  },
  {
    id: 'belajarbro',
    name: 'BelajarBro CPNS',
    badge: 'BelajarBro',
    badgeColor: 'bg-sky-300 text-slate-950',
    subBadge: '1.781+ Soal',
    description: 'Menyediakan ribuan bank soal TIU dan TWK update KepmenPANRB 321/2024 (Penalaran Induktif, Matriks 3x3, Analogi).',
    url: 'https://belajarbro.id/cpns/soal-tiu-skd'
  },
  {
    id: 'misipns',
    name: 'MisiPNS Latihan Soal',
    badge: 'MisiPNS',
    badgeColor: 'bg-amber-300 text-slate-950',
    subBadge: 'Bank Subtopik',
    description: 'Kumpulan 1.406+ TWK Pilar Negara, 296 Berhitung Cepat, 261 Deret Angka, dan Latihan Soal Verbal Analitis.',
    url: 'https://www.misipns.com/latihan-soal'
  },
  {
    id: 'jadiasn',
    name: 'JadiASN Tryout SKD',
    badge: 'JadiASN',
    badgeColor: 'bg-purple-300 text-slate-950',
    subBadge: 'Tryout Gratis',
    description: 'Fitur uji coba TryOut Gratis SKD CPNS lengkap dengan simulasi waktu nyata dan bank visual Figural Matriks.',
    url: 'https://app.jadiasn.id/tryout-cpns'
  },
  {
    id: 'rekrutmencpns',
    name: 'RekrutmenCPNS Tryout',
    badge: 'RekrutmenCPNS',
    badgeColor: 'bg-indigo-300 text-slate-950',
    subBadge: '110 Soal Sim',
    description: 'Simulasi 110 soal berdurasi 100 menit dengan sistem pemeringkatan nasional dan evaluasi grafik kelemahan subtes.',
    url: 'https://rekrutmencpns.id/'
  },
  {
    id: 'gaspolsukses',
    name: 'GaspolSukses & Analitica',
    badge: 'GaspolSukses',
    badgeColor: 'bg-rose-300 text-slate-950',
    subBadge: 'Materi Spesifik',
    description: 'Spesialis latihan Penalaran Matriks 3x3, Penalaran Induktif, dan TWK berbasis studi kasus nyata aparatur sipil negara.',
    url: 'https://gaspolsukses.com/latihan-soal-cpns/tiu-penalaran-matriks/'
  }
];
