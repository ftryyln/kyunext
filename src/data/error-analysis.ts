export interface ErrorCategoryStat {
  tense: string;
  percentage: number;
  color: string;
  bgColor: string;
  primaryCause: string;
  indonesianReason: string;
  exampleWrong: string;
  exampleCorrect: string;
}

export const errorAnalysisData: ErrorCategoryStat[] = [
  {
    tense: "Simple Past",
    percentage: 38,
    color: "#f43f5e",
    bgColor: "bg-rose-500",
    primaryCause: "Omission & Did-V2 Confusion (50% karena lupa mengubah ke V2 atau setelah did tetap pasang V2)",
    indonesianReason: "Bahasa Indonesia tidak mengenal perubahan kata kerja bentuk lampau. Penutur terbiasa hanya menambahkan kata 'kemarin', sehingga sering menulis 'I go to market yesterday' atau 'I didn't went'.",
    exampleWrong: "Yesterday he visit his uncle and didn't went home.",
    exampleCorrect: "Yesterday he visited his uncle and didn't go home."
  },
  {
    tense: "Simple Present",
    percentage: 27,
    color: "#6366f1",
    bgColor: "bg-indigo-500",
    primaryCause: "Third Person Singular -S/ES & To Be Misuse",
    indonesianReason: "Dalam bahasa Indonesia, 'dia makan' dan 'mereka makan' sama persis. Akibatnya penutur lupa menambahkan -s/es pada He/She/It atau mencampur 'is go'.",
    exampleWrong: "She work in a bank and he is agree with me.",
    exampleCorrect: "She works in a bank and he agrees with me."
  },
  {
    tense: "Present Perfect",
    percentage: 27,
    color: "#f59e0b",
    bgColor: "bg-amber-500",
    primaryCause: "Sudah vs Lampau & Salah Memasangkan Auxiliary (Have/Has + V1/V2)",
    indonesianReason: "Kata 'sudah' dalam bahasa Indonesia sering disamakan dengan kejadian kemarin ('Saya sudah makan kemarin'). Akibatnya sering menulis 'I have eaten yesterday'.",
    exampleWrong: "I have submitted the document yesterday.",
    exampleCorrect: "I submitted the document yesterday. / I have submitted the document."
  },
  {
    tense: "Tenses Lainnya (Continuous & Future)",
    percentage: 8,
    color: "#10b981",
    bgColor: "bg-emerald-500",
    primaryCause: "Omission of To Be before -ing, will goes",
    indonesianReason: "Langsung memasang -ing tanpa to be ('I cooking') atau menambahkan to setelah will ('I will to go').",
    exampleWrong: "They cooking right now and will to help us.",
    exampleCorrect: "They are cooking right now and will help us."
  }
];
