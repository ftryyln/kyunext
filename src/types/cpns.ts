export type CPNSSubtest = 'TWK' | 'TIU' | 'TKP';

export interface CPNSQuestion {
  id: number;
  subtest: CPNSSubtest;
  topic: string;
  question: string;
  options: string[];
  key: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  scores?: Record<string, number>; // For TKP: { A: 2, B: 5, C: 3, D: 4, E: 1 }
  explanation: string;
  referenceSource?: string; // Buku / Regulasi / Dokumen Rujukan
  referenceUrl?: string; // Tautan resmi
}

export interface CPNSScores {
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
  twkPass: boolean;
  tiuPass: boolean;
  tkpPass: boolean;
  isPassed: boolean;
}

export interface CPNSTryoutPortal {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  subBadge: string;
  description: string;
  url: string;
}

export interface CPNSPassingGradeRow {
  category: string;
  twk: string;
  tiu: string;
  tkp: string;
  cumulative: string;
}
