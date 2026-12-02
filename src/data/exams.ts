import { ExamTrack } from '@/types/exam';

export const examTracks: ExamTrack[] = [
  {
    id: 'bumn',
    name: 'BUMN English Test',
    code: 'RBB-BUMN',
    targetExam: 'Rekrutmen Bersama BUMN (FHCI)',
    group: 'career',
    languageId: 'en',
    totalQuests: 50,
    status: 'active',
    tierBadge: '[STATE RECRUITMENT RAID]',
    accentColor: {
      bg: 'bg-sky-950/40',
      border: 'border-sky-500/50',
      text: 'text-sky-400',
      hoverBg: 'hover:bg-sky-900/30',
    },
    description: 'Drill resmi pola soal tes bahasa Inggris Rekrutmen Bersama BUMN: Error Recognition, Business Grammar, Corporate Communication, dan Vocabulary Contextual.',
    keySkills: ['Error Identification', 'Business Vocabulary', 'Modal Auxiliaries', 'Prepositional Phrases']
  },
  {
    id: 'cpns',
    name: 'CPNS SKD & SKB English',
    code: 'CPNS-CAT',
    targetExam: 'Seleksi Calon Pegawai Negeri Sipil (BKN)',
    group: 'career',
    languageId: 'en',
    totalQuests: 50,
    status: 'active',
    tierBadge: '[IMPERIAL CIVIL TRIAL]',
    accentColor: {
      bg: 'bg-emerald-950/40',
      border: 'border-emerald-500/50',
      text: 'text-emerald-400',
      hoverBg: 'hover:bg-emerald-900/30',
    },
    description: 'Drill standar BKN untuk SKD TIU Bahasa Inggris & SKB Kementerian (Kemenlu, Kemenkeu, Bappenas): Passive Voice regulasi, Conditional Sentence, dan Kalimat Berita Resmi.',
    keySkills: ['Official Regulations', 'Passive Voice Law', 'Reported Speech', 'Complex Conjunctions']
  },
  {
    id: 'toefl',
    name: 'TOEFL ITP / PBT Structure',
    code: 'TOEFL-ITP',
    targetExam: 'TOEFL ITP / PBT Official Score 500-600+',
    group: 'academic',
    languageId: 'en',
    totalQuests: 209,
    status: 'active',
    tierBadge: '[TIER-S ACADEMIC RAID]',
    accentColor: {
      bg: 'bg-indigo-950/40',
      border: 'border-indigo-500/50',
      text: 'text-indigo-400',
      hoverBg: 'hover:bg-indigo-900/30',
    },
    description: 'Simulasi Structure & Written Expression tingkat lanjut: Subject-Verb Inversion, Subjunctive Mood, Causative Verbs, Parallelism, dan Reduced Relative Clauses.',
    keySkills: ['Negative Inversion', 'Parallel Structure', 'Causative Verbs', 'Noun Clause Markers']
  },
  {
    id: 'ielts',
    name: 'IELTS Academic Grammar & Lexis',
    code: 'IELTS-ACAD',
    targetExam: 'IELTS Academic Band 6.5 - 8.0+',
    group: 'academic',
    languageId: 'en',
    totalQuests: 50,
    status: 'active',
    tierBadge: '[GLOBAL CITIZEN TRIAL]',
    accentColor: {
      bg: 'bg-rose-950/40',
      border: 'border-rose-500/50',
      text: 'text-rose-400',
      hoverBg: 'hover:bg-rose-900/30',
    },
    description: 'Drill struktur kalimat kompleks yang dinilai pada kriteria Grammatical Range & Accuracy (GRA) serta Lexical Resource untuk Academic Writing & Reading.',
    keySkills: ['Complex Compound Sentences', 'Academic Collocations', 'Cohesive Devices', 'Nominalisation']
  },
  {
    id: 'foundation',
    name: '16 Tenses Core Matrix',
    code: 'CORE-MATRIX',
    targetExam: 'Fondasi Utama Segala Ujian Standar',
    group: 'grammar_core',
    languageId: 'en',
    totalQuests: 50,
    status: 'active',
    tierBadge: '[GENESIS ALCHEMY FORGE]',
    accentColor: {
      bg: 'bg-amber-950/40',
      border: 'border-amber-500/50',
      text: 'text-amber-400',
      hoverBg: 'hover:bg-amber-900/30',
    },
    description: 'Uji pemahaman komprehensif 16 Tenses berdasarkan logika 4 Waktu x 4 Peristiwa, Time Signals, serta eliminasi jebakan stative verbs & irregular past participles.',
    keySkills: ['4x4 Matrix Logic', 'Time Signal Recognition', 'Irregular Verbs', 'Aspect Distinctions']
  }
];
