export type TimeType = 'Present' | 'Past' | 'Future' | 'Past Future';
export type EventType = 'Simple' | 'Continuous' | 'Perfect' | 'Perfect Continuous';

export interface TenseItem {
  id: string;
  name: string;
  time: TimeType;
  event: EventType;
  priority: boolean;
  priorityRank?: number; // 1 to 7 for core essential tenses
  priorityLabel: string;
  formulaPos: string;
  formulaNeg: string;
  formulaQue: string;
  nominalPos: string;
  nominalNeg: string;
  nominalQue: string;
  function: string;
  memoryHook: string; // Mnemonic / Jembatan Keledai cepat
  formulaBreakdown: {
    timeComponent: string;
    eventComponent: string;
    resultLogic: string;
  };
  exampleVerbal: {
    en: string;
    id: string;
  };
  exampleNominal: {
    en: string;
    id: string;
  };
  timeMarkers: string[];
  commonTrap: string; // Kesalahan fatal yang sering dilakukan orang Indonesia
  proTip: string;
}
