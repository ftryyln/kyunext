import { QuizQuestion } from '@/types/quiz';

// Topik 19 - 37: Bank Soal Terverifikasi Structure & Written Expression (106 Soal)
export const toeflStructurePart2: QuizQuestion[] = [
  // ==========================================
  // TOPIK 19: KLAUSA NOMINA (6 SOAL)
  // ==========================================
  {
    id: "ts-104",
    category: "toefl_structure",
    number: 104,
    question: "Can you remember _____ at the hotel yesterday?",
    options: [
      "what did they tell us",
      "what they told us",
      "that what they told us",
      "they told us what"
    ],
    answerIndex: 1,
    explanation: "Setelah verba 'remember', rumpang berperan sebagai objek langsung berupa wh-noun clause. Urutan kata di dalam noun clause wajib mengikuti pola pernyataan 'wh-word + Subject + Verb' ('what they told us'), bukan inversi pertanyaan.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Sedang",
    mnemonicTip: "Di dalam noun clause (setelah know/remember/ask/wonder), JANGAN pernah pakai inversi do/does/did."
  },
  {
    id: "ts-105",
    category: "toefl_structure",
    number: 105,
    question: "Identify the error: She [A: explained] [B: how] [C: had done] the experiment [D: in the lab].",
    options: ["explained", "how", "had done", "in the lab"],
    answerIndex: 2,
    explanation: "Setelah penanda klausa nomina 'how' yang menjadi objek verba 'explained', klausa wajib memiliki subjek sebelum kata kerja ('how she had done'). Bagian 'had done' kehilangan subjek.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Sedang",
    mnemonicTip: "Cek kelengkapan: Connector (how/what/that) + Subject + Verb."
  },
  {
    id: "ts-106",
    category: "toefl_structure",
    number: 106,
    question: "I wonder _____ will attend the international conference next month.",
    options: ["whether he", "if that he", "does he", "whether did he"],
    answerIndex: 0,
    explanation: "Klausa tanya tak langsung setelah 'wonder' memakai konektor 'whether' (atau 'if') diikuti langsung oleh subjek 'he' tanpa auxiliary 'does/did' maupun konektor ganda 'if that'.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Sedang",
    mnemonicTip: "Indirect question yes/no: wonder + whether/if + Subject + Verb."
  },
  {
    id: "ts-107",
    category: "toefl_structure",
    number: 107,
    question: "_____ the witness testified during the trial surprised everyone in the courtroom.",
    options: ["What", "That what", "Which", "Whom"],
    answerIndex: 0,
    explanation: "Klausa nomina di awal kalimat berperan sebagai subjek bagi verba utama 'surprised'. Penanda 'What' (= the thing that) tepat karena verba 'testified' membutuhkan objek hal yang disaksikan.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Sedang",
    mnemonicTip: "Gunakan 'What' di awal kalimat untuk makna 'hal yang...' sebagai subjek klausa nomina."
  },
  {
    id: "ts-108",
    category: "toefl_structure",
    number: 108,
    question: "Identify the error: I didn't [A: realize] [B: who] [C: was it] when the [D: stranger] knocked.",
    options: ["realize", "who", "was it", "stranger"],
    answerIndex: 2,
    explanation: "Setelah penanda klausa nomina 'who', susunan klausa harus mengikuti urutan berita 'Subject + Verb' ('who it was'), bukan urutan tanya 'was it'.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Sedang",
    mnemonicTip: "Embedded question: 'who it was', bukan 'who was it'."
  },
  {
    id: "ts-109",
    category: "toefl_structure",
    number: 109,
    question: "The researchers confirmed _____ the new vaccine was effective in clinical trials.",
    options: ["what", "that", "which", "whether if"],
    answerIndex: 1,
    explanation: "Klausa 'the new vaccine was effective...' sudah lengkap secara struktur (memiliki subjek dan pelengkap), sehingga konektor noun clause untuk menyatakan fakta setelah 'confirmed' adalah 'that'.",
    grammarFocus: "19. Klausa Nomina",
    difficulty: "Mudah",
    mnemonicTip: "Jika anak kalimat setelah verba (confirm/believe/know) sudah lengkap S+V+C, gunakan 'that'."
  },

  // ==========================================
  // TOPIK 20: KLAUSA ADJECTIVE (6 SOAL)
  // ==========================================
  {
    id: "ts-110",
    category: "toefl_structure",
    number: 110,
    question: "Identify the error: My suitcases, [A: which] [B: they] are now [C: at] the city airport, have been [D: located].",
    options: ["which", "they", "at", "located"],
    answerIndex: 1,
    explanation: "Pronomina relatif 'which' sudah berfungsi sebagai subjek bagi kata kerja 'are' di dalam klausa adjektiva. Penambahan 'they' menimbulkan subjek ganda yang keliru dan harus dihapus.",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Jangan mengulang subjek dengan pronomina (they/it/he) tepat setelah who/which yang menjadi subjek."
  },
  {
    id: "ts-111",
    category: "toefl_structure",
    number: 111,
    question: "The concert, _____ for Friday, has been cancelled due to weather.",
    options: ["is scheduled", "scheduled it", "which is scheduled", "that scheduled"],
    answerIndex: 2,
    explanation: "Induk kalimat telah memiliki subjek 'The concert' dan verba utama 'has been cancelled'. Bagian sisipan di antara koma memerlukan klausa relatif lengkap 'which is scheduled' (atau bentuk reduksi pasif 'scheduled' tanpa 'it').",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Sedang",
    mnemonicTip: "Di antara dua koma setelah subjek, gunakan 'which is + V3' atau langsung 'V3' (tanpa is/it)."
  },
  {
    id: "ts-112",
    category: "toefl_structure",
    number: 112,
    question: "Identify the error: Asking questions, [A: which] [B: essential] in learning a language, [C: can be] difficult for [D: beginners].",
    options: ["which", "essential", "can be", "beginners"],
    answerIndex: 1,
    explanation: "Klausa relatif yang memakai penanda 'which' wajib memiliki kata kerja terbatas (finite verb). Bagian 'essential' kehilangan linking verb dan harus diperbaiki menjadi 'is essential'.",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Sedang",
    mnemonicTip: "Jika ada 'which', wajib diikuti kata kerja ('which is essential'), bukan langsung adjektiva."
  },
  {
    id: "ts-113",
    category: "toefl_structure",
    number: 113,
    question: "Amelia Earhart, _____ one of the pioneers in aviation, attempted to fly around the world.",
    options: ["that was", "who was", "she was", "which was"],
    answerIndex: 1,
    explanation: "Klausa relatif non-restriktif (diapit koma) yang menerangkan orang ('Amelia Earhart') wajib menggunakan pronomina relatif 'who', bukan 'that' maupun 'which'.",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Setelah koma (,): jangan pernah pakai 'that'; untuk orang gunakan 'who', untuk benda gunakan 'which'."
  },
  {
    id: "ts-114",
    category: "toefl_structure",
    number: 114,
    question: "The student _____ research paper won first prize will present at the symposium.",
    options: ["who", "whom", "whose", "that"],
    answerIndex: 2,
    explanation: "Hubungan kepemilikan antara 'The student' dan nomina 'research paper' (karya tulis milik mahasiswa tersebut) wajib dinyatakan dengan relative pronoun posesif 'whose'.",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Pola 'Orang/Benda + whose + Noun' menyatakan kepemilikan dalam klausa relatif."
  },
  {
    id: "ts-115",
    category: "toefl_structure",
    number: 115,
    question: "Identify the error: Anybody [A: who] [B: find] my lost [C: keys] will be [D: given] a reward.",
    options: ["who", "find", "keys", "given"],
    answerIndex: 1,
    explanation: "Pronomina tak tentu 'Anybody' selalu bersifat tunggal, sehingga verba dalam klausa relatif yang merujuk kepadanya harus berbentuk tunggal 'finds', bukan 'find'.",
    grammarFocus: "20. Klausa Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Indefinite pronouns (anybody, everyone, someone, nobody) + who ➔ selalu pakai verb tunggal (+s)."
  },

  // ==========================================
  // TOPIK 21: KLAUSA ADVERBIAL (6 SOAL)
  // ==========================================
  {
    id: "ts-116",
    category: "toefl_structure",
    number: 116,
    question: "_____ the high-altitude glacier before dawn, the geologists began collecting ice core samples immediately.",
    options: ["Reached", "Having reached", "They reached", "To reaching"],
    answerIndex: 1,
    explanation: "Bagian sebelum koma adalah reduksi klausa adverbial waktu yang pelakunya merujuk pada subjek klausa utama 'the geologists'. Karena mereka melakukan aksi mencapai gletser terlebih dahulu (aktif), digunakan perfect participle 'Having reached'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Tinggi",
    mnemonicTip: "Reduksi klausa aktif yang terjadi lebih dulu memakai 'Having + V3, S + V'."
  },
  {
    id: "ts-117",
    category: "toefl_structure",
    number: 117,
    question: "Paul brought a detailed map _____ he would not get lost in the city.",
    options: ["so that", "because of", "despite", "instead of"],
    answerIndex: 0,
    explanation: "Anak kalimat 'he would not get lost' mengungkapkan tujuan dan berpola lengkap Subject + Verb, sehingga konjungsi adverbial tujuan yang tepat adalah 'so that'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Mudah",
    mnemonicTip: "'So that' diikuti klausa (S + V); 'because of/despite/instead of' hanya diikuti frasa nomina/gerund."
  },
  {
    id: "ts-118",
    category: "toefl_structure",
    number: 118,
    question: "_____ she was exhausted after the long flight, she attended the evening reception.",
    options: ["Because", "Although", "Despite", "Unless"],
    answerIndex: 1,
    explanation: "Kedua klausa menunjukkan hubungan pertentangan (lelah tetapi tetap menghadiri resepsi) dan bagian awal berupa klausa lengkap 'she was exhausted', sehingga memerlukan konjungsi 'Although'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Mudah",
    mnemonicTip: "Cek logika makna (sebab vs pertentangan) sekaligus bentuknya (klausa vs frasa nomina)."
  },
  {
    id: "ts-119",
    category: "toefl_structure",
    number: 119,
    question: "Identify the error: The picnic [A: will be] [B: postponed] [C: unless] the weather [D: doesn't improve] soon.",
    options: ["will be", "postponed", "unless", "doesn't improve"],
    answerIndex: 3,
    explanation: "Konjungsi syarat 'unless' sudah bermakna negatif ('if ... not'), sehingga tidak boleh diikuti kata kerja negatif lagi. Bagian 'doesn't improve' harus diubah menjadi bentuk positif 'improves'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Sedang",
    mnemonicTip: "Unless = If not ➔ jangan pernah menggabungkan 'unless' dengan 'not/don't/doesn't'."
  },
  {
    id: "ts-120",
    category: "toefl_structure",
    number: 120,
    question: "_____ in 1950, the museum houses one of the largest collections of ancient pottery.",
    options: ["Founding", "Founded", "Having founded", "To found"],
    answerIndex: 1,
    explanation: "Subjek klausa utama adalah 'the museum' yang bersifat pasif (didirikan, bukan mendirikan). Reduksi klausa adverbial pasif di awal kalimat menggunakan past participle (V3): 'Founded in 1950'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Sedang",
    mnemonicTip: "Cek subjek setelah koma: jika subjek dikenai aksi (didirikan), buka dengan V3 ('Founded...')."
  },
  {
    id: "ts-121",
    category: "toefl_structure",
    number: 121,
    question: "Identify the error: [A: Because] the museum [B: was] closed for renovations, [C: so] we visited the botanical garden [D: instead].",
    options: ["Because", "was", "so", "instead"],
    answerIndex: 2,
    explanation: "Dalam bahasa Inggris standar, dua klausa hanya dihubungkan oleh satu konjungsi. Menggabungkan 'Because' dan 'so' dalam satu kalimat adalah kesalahan double conjunction; hapus 'so'.",
    grammarFocus: "21. Klausa Adverbial",
    difficulty: "Mudah",
    mnemonicTip: "Larangan ganda: jangan pakai 'Because ... so ...' atau 'Although ... but ...' dalam satu kalimat."
  },

  // ==========================================
  // TOPIK 22: PASSIVE VOICE (6 SOAL)
  // ==========================================
  {
    id: "ts-122",
    category: "toefl_structure",
    number: 122,
    question: "Dr. Clara Morales _____ one of the region's most influential marine biologists.",
    options: ["considers", "considering", "is considered to be", "to be considered"],
    answerIndex: 2,
    explanation: "Kalimat membutuhkan predikat lengkap bermakna pasif ('dianggap sebagai'). Bentuk predikat pasif yang tepat adalah 'is considered to be' (be + V3 + to-infinitive).",
    grammarFocus: "22. Passive Voice",
    difficulty: "Sedang",
    mnemonicTip: "Makna 'dianggap sebagai' dalam TOEFL: Subject + is/was considered (to be) + Complement."
  },
  {
    id: "ts-123",
    category: "toefl_structure",
    number: 123,
    question: "Identify the error: The first [A: electronic] computer components [B: were] [C: inventing] in the [D: early] 1950s.",
    options: ["electronic", "were", "inventing", "early"],
    answerIndex: 2,
    explanation: "Subjek 'electronic computer components' merupakan benda yang diciptakan, bukan pelaku. Bentuk aktif 'were inventing' salah dan harus diubah menjadi pasif 'were invented' (be + V3).",
    grammarFocus: "22. Passive Voice",
    difficulty: "Mudah",
    mnemonicTip: "Subjek benda mati + aksi penciptaan ➔ wajib pasif (be + V3), bukan V-ing."
  },
  {
    id: "ts-124",
    category: "toefl_structure",
    number: 124,
    question: "The chicken hawk _____ by the farmer before it could reach the coop.",
    options: ["killed", "was killed", "killing", "was killing"],
    answerIndex: 1,
    explanation: "Frasa pelaku 'by the farmer' serta kerangka waktu lampau ('could reach') menandai diatesis pasif bentuk lampau: 'was killed' (was + V3).",
    grammarFocus: "22. Passive Voice",
    difficulty: "Mudah",
    mnemonicTip: "Penanda pelaku 'by + agent' umumnya menuntut struktur pasif 'be + V3'."
  },
  {
    id: "ts-125",
    category: "toefl_structure",
    number: 125,
    question: "The manager expects the quarterly report _____ before Friday afternoon.",
    options: ["to submit", "submitting", "to be submitted", "be submitted"],
    answerIndex: 2,
    explanation: "Verba 'expect' diikuti pola 'object + to-infinitive'. Karena 'the quarterly report' diserahkan (pasif), digunakan passive infinitive 'to be submitted'.",
    grammarFocus: "22. Passive Voice",
    difficulty: "Sedang",
    mnemonicTip: "Passive infinitive: 'to be + V3' (untuk diserahkan/diselesaikan)."
  },
  {
    id: "ts-126",
    category: "toefl_structure",
    number: 126,
    question: "Identify the error: When [A: was] this historic [B: photograph] [C: took] by [D: the] journalist?",
    options: ["was", "photograph", "took", "the"],
    answerIndex: 2,
    explanation: "Kalimat tanya pasif berpola 'When + was/were + Subject + V3'. Bentuk lampau V2 'took' keliru dan harus diganti dengan past participle (V3) 'taken'.",
    grammarFocus: "22. Passive Voice",
    difficulty: "Mudah",
    mnemonicTip: "Diatesis pasif selalu wajib menggunakan V3 (take - took - taken), bukan V2."
  },
  {
    id: "ts-127",
    category: "toefl_structure",
    number: 127,
    question: "Nobody enjoys _____ unfairly in front of colleagues during a formal meeting.",
    options: ["criticizing", "to criticize", "being criticized", "criticized"],
    answerIndex: 2,
    explanation: "Kata kerja 'enjoy' wajib diikuti gerund (V-ing). Karena maknanya pasif ('dikritik secara tidak adil'), digunakan passive gerund 'being criticized' (being + V3).",
    grammarFocus: "22. Passive Voice",
    difficulty: "Sedang",
    mnemonicTip: "Passive gerund setelah enjoy/avoid/hate/mind berpola 'being + V3'."
  },

  // ==========================================
  // TOPIK 23: KALIMAT COMPARISON (6 SOAL)
  // ==========================================
  {
    id: "ts-128",
    category: "toefl_structure",
    number: 128,
    question: "Identify the error: He [A: is] [B: more taller] [C: than] his [D: older] brother.",
    options: ["is", "more taller", "than", "older"],
    answerIndex: 1,
    explanation: "Adjektiva satu suku kata 'tall' cukup memakai akhiran '-er' ('taller') tanpa tambahan 'more'. 'More taller' merupakan double comparative yang salah.",
    grammarFocus: "23. Comparison",
    difficulty: "Mudah",
    mnemonicTip: "Jangan pernah menggabungkan 'more' dengan akhiran '-er' sekaligus."
  },
  {
    id: "ts-129",
    category: "toefl_structure",
    number: 129,
    question: "The salary of an entry-level engineer is lower than _____.",
    options: [
      "a project manager",
      "that of a project manager",
      "those of a project manager",
      "a project manager is"
    ],
    answerIndex: 1,
    explanation: "Perbandingan harus logis dan setara: yang dibandingkan adalah nomina tunggal 'The salary' dengan gaji manajer proyek, bukan dengan orangnya. Pronomina tunggal 'that of' menggantikan 'the salary of'.",
    grammarFocus: "23. Comparison",
    difficulty: "Sedang",
    mnemonicTip: "Bandingkan hal yang setara: tunggal pakai 'that of', jamak pakai 'those of'."
  },
  {
    id: "ts-130",
    category: "toefl_structure",
    number: 130,
    question: "The streets of Mumbai are generally more crowded than _____ of Pune.",
    options: ["that", "this", "those", "these"],
    answerIndex: 2,
    explanation: "Nomina yang dibandingkan di sisi kiri adalah bentuk jamak 'The streets', sehingga sisi kanan wajib memakai pronomina jamak 'those' ('those of Pune').",
    grammarFocus: "23. Comparison",
    difficulty: "Sedang",
    mnemonicTip: "'The streets' (jamak) ➔ 'those of'; 'The climate' (tunggal) ➔ 'that of'."
  },
  {
    id: "ts-131",
    category: "toefl_structure",
    number: 131,
    question: "Identify the error: Mary [A: worked] as [B: hard] [C: than] Bill [D: did] on the assignment.",
    options: ["worked", "hard", "than", "did"],
    answerIndex: 2,
    explanation: "Perbandingan setara menggunakan pasangan tetap 'as + adj/adv + as', bukan 'as ... than'. Kata 'than' harus diganti menjadi 'as'.",
    grammarFocus: "23. Comparison",
    difficulty: "Mudah",
    mnemonicTip: "Pasangan tetap: as ... AS (setara), more/-er ... THAN (lebih)."
  },
  {
    id: "ts-132",
    category: "toefl_structure",
    number: 132,
    question: "Identify the error: A senior analyst usually [A: earns] a [B: higher] annual bonus [C: to] a [D: junior] associate does.",
    options: ["earns", "higher", "to", "junior"],
    answerIndex: 2,
    explanation: "Bentuk komparatif 'higher' wajib berpasangan dengan kata penghubung perbandingan 'than', bukan preposisi 'to'.",
    grammarFocus: "23. Comparison",
    difficulty: "Mudah",
    mnemonicTip: "Komparatif (-er/more) memakai 'than'; hanya kata serapan Latin (superior/inferior/prior) memakai 'to'."
  },
  {
    id: "ts-133",
    category: "toefl_structure",
    number: 133,
    question: "Between the two proposed software tools, the second option is _____ to implement.",
    options: ["effective", "more effective", "the most effective", "most effective"],
    answerIndex: 1,
    explanation: "Frasa 'Between the two...' menunjukkan perbandingan tepat dua benda, sehingga wajib memakai bentuk komparatif 'more effective', bukan superlatif 'the most effective'.",
    grammarFocus: "23. Comparison",
    difficulty: "Mudah",
    mnemonicTip: "2 hal ➔ Comparative (-er / more); 3 hal atau lebih ➔ Superlative (the -est / the most)."
  },

  // ==========================================
  // TOPIK 24: SUPERLATIVE (5 SOAL)
  // ==========================================
  {
    id: "ts-134",
    category: "toefl_structure",
    number: 134,
    question: "Identify the error: Indonesia is [A: a] country with [B: the second] [C: most highest] biodiversity in [D: the world].",
    options: ["a", "the second", "most highest", "the world"],
    answerIndex: 2,
    explanation: "Adjektiva satu suku kata 'high' sudah memiliki bentuk superlatif 'highest'. Penambahan 'most' membentuk double superlative yang salah; cukup 'highest'.",
    grammarFocus: "24. Superlative",
    difficulty: "Mudah",
    mnemonicTip: "Larangan ganda: jangan pernah menggabungkan 'most' dengan akhiran '-est'."
  },
  {
    id: "ts-135",
    category: "toefl_structure",
    number: 135,
    question: "Among all his cousins, Rohan is definitely _____.",
    options: ["taller", "the taller", "the tallest", "most tall"],
    answerIndex: 2,
    explanation: "Frasa 'Among all his cousins' menunjukkan perbandingan melibatkan tiga orang atau lebih, sehingga memerlukan superlatif 'the tallest'.",
    grammarFocus: "24. Superlative",
    difficulty: "Mudah",
    mnemonicTip: "Penanda 'among all...', 'of all...', 'in the world' menandai perbandingan Superlative."
  },
  {
    id: "ts-136",
    category: "toefl_structure",
    number: 136,
    question: "The researchers emphasized _____ finding from the five-year clinical study.",
    options: ["the more important", "the most important", "most important", "the importantest"],
    answerIndex: 1,
    explanation: "Bentuk superlatif untuk adjektiva panjang ('important') wajib diawali artikel 'the' diikuti 'most': 'the most important'.",
    grammarFocus: "24. Superlative",
    difficulty: "Mudah",
    mnemonicTip: "Superlatif selalu memakai 'the' + most + long adjective (atau 'the' + short adjective-est)."
  },
  {
    id: "ts-137",
    category: "toefl_structure",
    number: 137,
    question: "Identify the error: Of the [A: four] bridges in the [B: province], this suspension [C: bridge] is the [D: longer].",
    options: ["four", "province", "bridge", "longer"],
    answerIndex: 3,
    explanation: "Perbandingan mencakup empat jembatan ('Of the four bridges'), sehingga harus menggunakan superlatif 'longest', bukan komparatif 'longer'.",
    grammarFocus: "24. Superlative",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan jumlah item pembanding: 'four' (>2) mewajibkan bentuk superlatif (-est)."
  },
  {
    id: "ts-138",
    category: "toefl_structure",
    number: 138,
    question: "Measuring air quality accurately remains one of _____ challenges in urban planning.",
    options: ["the difficultest", "more difficult", "the most difficult", "most difficultly"],
    answerIndex: 2,
    explanation: "Pola 'one of + superlative + plural noun' untuk adjektiva bersuku kata banyak ('difficult') berbentuk 'one of the most difficult challenges'.",
    grammarFocus: "24. Superlative",
    difficulty: "Mudah",
    mnemonicTip: "Pola baku TOEFL: one of + the most/-est + Plural Noun."
  },

  // ==========================================
  // TOPIK 25: SUBJUNCTIVE (6 SOAL)
  // ==========================================
  {
    id: "ts-139",
    category: "toefl_structure",
    number: 139,
    question: "Saltwater corrosion can weaken a steel cable to such a degree that it snaps as if it _____ a thin thread.",
    options: ["is", "was", "were", "has been"],
    answerIndex: 2,
    explanation: "Konjungsi 'as if' mengawali pengandaian yang berlawanan dengan fakta masa kini (kabel baja bukanlah benang tipis). Dalam contrary-to-fact subjunctive, to be wajib memakai 'were' untuk semua subjek termasuk 'it'.",
    grammarFocus: "25. Subjunctive",
    difficulty: "Sedang",
    mnemonicTip: "Setelah 'as if / as though / wish / if' (berlawanan fakta kini), to be selalu 'WERE' untuk semua subjek."
  },
  {
    id: "ts-140",
    category: "toefl_structure",
    number: 140,
    question: "My lecturer suggested that I _____ for the international scholarship immediately.",
    options: ["applies", "applied", "apply", "to apply"],
    answerIndex: 2,
    explanation: "Verba saran/tuntutan seperti 'suggest', 'demand', 'insist', dan 'recommend' yang diikuti klausa 'that' memicu mandative subjunctive, yaitu kata kerja bentuk dasar murni (bare infinitive) 'apply'.",
    grammarFocus: "25. Subjunctive",
    difficulty: "Mudah",
    mnemonicTip: "Suggest/Insist/Demand/Recommend + that + S + V1 murni (tanpa -s/-ed/to)."
  },
  {
    id: "ts-141",
    category: "toefl_structure",
    number: 141,
    question: "His deep wish is that his daughter _____ to university next fall.",
    options: ["goes", "go", "going", "to go"],
    answerIndex: 1,
    explanation: "Dalam bahasa Inggris formal/akademik, ungkapan harapan 'wish is that...' diikuti mandative subjunctive berupa kata kerja dasar tanpa akhiran '-s': 'go' (meski subjeknya 'his daughter').",
    grammarFocus: "25. Subjunctive",
    difficulty: "Tinggi",
    mnemonicTip: "Pada mandative subjunctive, jangan tambahkan akhiran -s walaupun subjeknya he/she/it."
  },
  {
    id: "ts-142",
    category: "toefl_structure",
    number: 142,
    question: "Identify the error: It is [A: essential] that every [B: applicant] [C: submits] the form [D: before] noon.",
    options: ["essential", "applicant", "submits", "before"],
    answerIndex: 2,
    explanation: "Konstruksi adjektiva urgensi 'It is essential/important/imperative that + Subject' dalam standar TOEFL mewajibkan bentuk subjunctive dasar tanpa '-s', yaitu 'submit', bukan 'submits'.",
    grammarFocus: "25. Subjunctive",
    difficulty: "Sedang",
    mnemonicTip: "It is essential/vital/necessary + that + S + V1 murni (atau 'be' untuk pasif/nominal)."
  },
  {
    id: "ts-143",
    category: "toefl_structure",
    number: 143,
    question: "The board demanded that the confidential report _____ released before Monday.",
    options: ["is", "be", "was", "will be"],
    answerIndex: 1,
    explanation: "Setelah verba tuntutan 'demanded that', konstruksi pasif dalam mandative subjunctive selalu memakai bentuk dasar 'be' + V3 ('be released').",
    grammarFocus: "25. Subjunctive",
    difficulty: "Sedang",
    mnemonicTip: "Subjunctive pasif: demand/insist/require + that + S + BE + V3."
  },
  {
    id: "ts-144",
    category: "toefl_structure",
    number: 144,
    question: "Identify the error: He [A: orders] people [B: around] as if he [C: is] the [D: owner] of the restaurant.",
    options: ["orders", "around", "is", "owner"],
    answerIndex: 2,
    explanation: "Pengandaian tidak nyata setelah 'as if' (padahal ia bukan pemilik restoran) mengharuskan bentuk subjunctive 'were', bukan indikatif 'is'.",
    grammarFocus: "25. Subjunctive",
    difficulty: "Sedang",
    mnemonicTip: "'As if + S + were' digunakan saat kenyataannya tidak demikian."
  },

  // ==========================================
  // TOPIK 26: KATA WISH (5 SOAL)
  // ==========================================
  {
    id: "ts-145",
    category: "toefl_structure",
    number: 145,
    question: "I wish that I _____ a doctor now so I could help more patients.",
    options: ["am", "was", "were", "will be"],
    answerIndex: 2,
    explanation: "Keterangan waktu 'now' menandai harapan yang berlawanan dengan fakta masa kini (present wish). Bentuk to be baku setelah 'wish' adalah 'were', bukan 'am' atau 'was'.",
    grammarFocus: "26. Penggunaan Wish",
    difficulty: "Mudah",
    mnemonicTip: "Wish (fakta sekarang) ➔ pakai Past Simple (V2 / were)."
  },
  {
    id: "ts-146",
    category: "toefl_structure",
    number: 146,
    question: "Identify the error: I [A: am wishing] [B: to speak] to Mr. Hennessy [C: regarding] [D: the contract] today.",
    options: ["am wishing", "to speak", "regarding", "the contract"],
    answerIndex: 0,
    explanation: "Ketika 'wish' diikuti 'to-infinitive' (bermakna formal 'want'), kata kerja 'wish' bersifat statif dan tidak dipakai dalam bentuk continuous ('am wishing'). Perbaiki menjadi 'wish'.",
    grammarFocus: "26. Penggunaan Wish",
    difficulty: "Sedang",
    mnemonicTip: "Wish + to V1 (= want formal) selalu memakai Simple Present ('I wish to speak'), bukan 'am wishing'."
  },
  {
    id: "ts-147",
    category: "toefl_structure",
    number: 147,
    question: "I didn't enjoy the horror film I watched yesterday; I really wish I _____ it.",
    options: ["didn't see", "hadn't seen", "haven't seen", "wouldn't see"],
    answerIndex: 1,
    explanation: "Penyesalan terhadap peristiwa yang sudah terjadi di masa lalu ('yesterday') setelah 'wish' wajib menggunakan past perfect ('hadn't seen').",
    grammarFocus: "26. Penggunaan Wish",
    difficulty: "Sedang",
    mnemonicTip: "Wish (penyesalan masa lalu) ➔ pakai Past Perfect (had / hadn't + V3)."
  },
  {
    id: "ts-148",
    category: "toefl_structure",
    number: 148,
    question: "We _____ the weather is fine tomorrow so the ceremony can take place outdoors.",
    options: ["wish", "hope", "are wishing", "wished"],
    answerIndex: 1,
    explanation: "Untuk harapan realistis terhadap kejadian masa depan yang mungkin terjadi (diikuti simple present/future 'is fine tomorrow'), digunakan 'hope', bukan 'wish'.",
    grammarFocus: "26. Penggunaan Wish",
    difficulty: "Mudah",
    mnemonicTip: "Harapan nyata/realistis masa depan (+ present/will) ➔ HOPE; pengandaian tak nyata (+ V2/had V3) ➔ WISH."
  },
  {
    id: "ts-149",
    category: "toefl_structure",
    number: 149,
    question: "I wish you _____ me how the movie ends; you have spoiled it for me!",
    options: ["didn't tell", "haven't told", "hadn't told", "wouldn't tell"],
    answerIndex: 2,
    explanation: "Tindakan membocorkan akhir film sudah telanjur terjadi di masa lampau ('you have spoiled it'), sehingga penyesalan setelah 'wish' menggunakan past perfect 'hadn't told'.",
    grammarFocus: "26. Penggunaan Wish",
    difficulty: "Sedang",
    mnemonicTip: "Jika kejadian yang disesali sudah telanjur selesai terjadi, pakai 'wish + S + had(n't) + V3'."
  },

  // ==========================================
  // TOPIK 27: CONDITIONAL SENTENCE (6 SOAL)
  // ==========================================
  {
    id: "ts-150",
    category: "toefl_structure",
    number: 150,
    question: "If I had studied harder, I _____ the exam with flying colors.",
    options: ["passed", "will pass", "would have passed", "would pass"],
    answerIndex: 2,
    explanation: "Klausa syarat 'If I had studied harder' merupakan Conditional Type 3 (pengandaian masa lampau), sehingga induk kalimatnya wajib berpola 'would have + V3': 'would have passed'.",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Mudah",
    mnemonicTip: "Type 1: V1 ➔ will V1 | Type 2: V2/were ➔ would V1 | Type 3: had V3 ➔ would have V3."
  },
  {
    id: "ts-151",
    category: "toefl_structure",
    number: 151,
    question: "_____ enough money, I would have studied at this academy.",
    options: [
      "If my parents have",
      "Had my parents had",
      "Were my parents have",
      "Should my parents had"
    ],
    answerIndex: 1,
    explanation: "Induk kalimat 'would have studied' menandai Conditional Type 3. Saat 'if' dihilangkan, terjadi inversi 'Had + Subject + V3', sehingga 'If my parents had had' menjadi 'Had my parents had'.",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Tinggi",
    mnemonicTip: "Inversi Type 3: Had + S + V3 (di sini V3 dari 'have' adalah 'had' ➔ Had my parents had)."
  },
  {
    id: "ts-152",
    category: "toefl_structure",
    number: 152,
    question: "_____ I rich, I would build a modern research center in my hometown.",
    options: ["Am", "Was", "Were", "Had"],
    answerIndex: 2,
    explanation: "Induk kalimat 'would build' menandai Conditional Type 2. Inversi formal Type 2 tanpa 'if' menggunakan 'Were + Subject + Complement' ('Were I rich').",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Sedang",
    mnemonicTip: "Inversi Conditional: Type 1 (Should + S + V1), Type 2 (Were + S), Type 3 (Had + S + V3)."
  },
  {
    id: "ts-153",
    category: "toefl_structure",
    number: 153,
    question: "_____ pass my exam, I will make sure to thank you for your guidance.",
    options: ["Should I", "Were I", "Had I", "If I would"],
    answerIndex: 0,
    explanation: "Induk kalimat 'will make sure' menandai Conditional Type 1. Bentuk inversi formal Type 1 tanpa 'if' adalah 'Should + Subject + V1' ('Should I pass').",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Tinggi",
    mnemonicTip: "Jika induk kalimat memakai 'will + V1', inversi syarat di depan selalu diawali 'Should + S + V1'."
  },
  {
    id: "ts-154",
    category: "toefl_structure",
    number: 154,
    question: "Identify the error: If [A: he] [B: had] known Charlie was coming, he [C: would invite] Jane [D: to the dinner].",
    options: ["he", "had", "would invite", "to the dinner"],
    answerIndex: 2,
    explanation: "Anak kalimat syarat menggunakan past perfect 'had known' (Conditional Type 3), sehingga induk kalimatnya tidak boleh memakai 'would invite' (Type 2) dan harus menjadi 'would have invited'.",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Mudah",
    mnemonicTip: "Cek pasangan: 'If + had + V3' selalu mengunci induk kalimat menjadi 'would have + V3'."
  },
  {
    id: "ts-155",
    category: "toefl_structure",
    number: 155,
    question: "Had I not followed your instructions carefully, I _____ made a serious mistake.",
    options: ["will have", "would have", "would", "had"],
    answerIndex: 1,
    explanation: "Inversi 'Had I not followed' adalah bentuk Type 3 ('If I had not followed'), sehingga klausa akibat di depan V3 'made' wajib diisi 'would have'.",
    grammarFocus: "27. Conditional Sentence",
    difficulty: "Sedang",
    mnemonicTip: "Perhatikan V3 'made' setelah rumpang ➔ lengkapi pola Type 3 dengan 'would have'."
  },

  // ==========================================
  // TOPIK 28: PRONOUN (5 SOAL)
  // ==========================================
  {
    id: "ts-156",
    category: "toefl_structure",
    number: 156,
    question: "Identify the error: She [A: lent] me [B: her] book, and [C: I] promised to return [D: them] tomorrow.",
    options: ["lent", "her", "I", "them"],
    answerIndex: 3,
    explanation: "Pronomina wajib selaras jumlah dengan nomina rujukannya (antecedent). Karena 'book' berbentuk tunggal, pronomina objek jamak 'them' salah dan harus diubah menjadi 'it'.",
    grammarFocus: "28. Pronoun",
    difficulty: "Mudah",
    mnemonicTip: "Selalu tarik panah dari pronoun kembali ke noun rujukannya: tunggal (it/him/her) vs jamak (them)."
  },
  {
    id: "ts-157",
    category: "toefl_structure",
    number: 157,
    question: "The manager discussed the budget proposal with _____ before the meeting.",
    options: ["she", "hers", "her", "herself's"],
    answerIndex: 2,
    explanation: "Rumpang terletak langsung setelah preposisi 'with', sehingga membutuhkan bentuk object pronoun 'her' (bukan subject pronoun 'she' atau possessive pronoun 'hers').",
    grammarFocus: "28. Pronoun",
    difficulty: "Mudah",
    mnemonicTip: "Preposisi (with, for, to, between, about) + Object Pronoun (me, him, her, us, them)."
  },
  {
    id: "ts-158",
    category: "toefl_structure",
    number: 158,
    question: "That red umbrella near the entrance is not mine; I believe it is _____.",
    options: ["her", "she", "hers", "herself"],
    answerIndex: 2,
    explanation: "Karena tidak diikuti nomina di belakangnya, posisi kepemilikan yang berdiri sendiri wajib menggunakan possessive pronoun 'hers' (sejajar dengan 'mine').",
    grammarFocus: "28. Pronoun",
    difficulty: "Mudah",
    mnemonicTip: "Possessive adjective + Noun ('her umbrella'); Possessive pronoun berdiri sendiri ('hers')."
  },
  {
    id: "ts-159",
    category: "toefl_structure",
    number: 159,
    question: "Identify the error: Between [A: you] and [B: I], the [C: new] schedule seems [D: completely] unrealistic.",
    options: ["you", "I", "new", "completely"],
    answerIndex: 1,
    explanation: "Kata 'Between' adalah preposisi, sehingga kedua pronomina objeknya wajib berbentuk object pronoun ('between you and me'), bukan subject pronoun 'I'.",
    grammarFocus: "28. Pronoun",
    difficulty: "Sedang",
    mnemonicTip: "Jebakan klasik: selalu katakan 'between you and ME', bukan 'between you and I'."
  },
  {
    id: "ts-160",
    category: "toefl_structure",
    number: 160,
    question: "The colleagues often helped _____ when preparing for the annual audit.",
    options: ["each other", "each others", "one another's", "themselves'"],
    answerIndex: 0,
    explanation: "Pronomina resiprokal baku untuk makna 'saling' tanpa fungsi posesif adalah 'each other' (tanpa akhiran '-s' maupun tanda apostrof).",
    grammarFocus: "28. Pronoun",
    difficulty: "Mudah",
    mnemonicTip: "'Each other' dan 'one another' tidak pernah diberi akhiran -s."
  },

  // ==========================================
  // TOPIK 29: COUNTABLE & UNCOUNTABLE NOUNS (6 SOAL)
  // ==========================================
  {
    id: "ts-161",
    category: "toefl_structure",
    number: 161,
    question: "Identify the error: She has to [A: balance] her account very [B: carefully] because she [C: has] [D: few money].",
    options: ["balance", "carefully", "has", "few money"],
    answerIndex: 3,
    explanation: "Nomina 'money' termasuk uncountable noun (tak terhitung), sehingga tidak boleh dipasangkan dengan 'few' (khusus countable plural). Perbaiki menjadi 'little money'.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "Countable: many, few, a few, number | Uncountable: much, little, a little, amount."
  },
  {
    id: "ts-162",
    category: "toefl_structure",
    number: 162,
    question: "Identify the error: He [A: bought] a [B: small amount] of [C: tickets] for [D: the concert].",
    options: ["bought", "small amount", "tickets", "the concert"],
    answerIndex: 1,
    explanation: "Kata benda 'tickets' berbentuk jamak terhitung (countable plural), sehingga penanda kuantitas 'amount' (untuk uncountable) salah dan harus diubah menjadi 'small number'.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "An amount of + Uncountable; A number of + Countable Plural."
  },
  {
    id: "ts-163",
    category: "toefl_structure",
    number: 163,
    question: "Identify the error: My [A: letter] is short [B: because] there [C: isn't] [D: many news].",
    options: ["letter", "because", "isn't", "many news"],
    answerIndex: 3,
    explanation: "Nomina 'news' selalu berstatus uncountable noun meskipun berakhiran '-s'. Penanda jumlah 'many' salah dan wajib diubah menjadi 'much news'.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "Hafalkan uncountable favorit TOEFL: news, information, advice, equipment, furniture, research, money."
  },
  {
    id: "ts-164",
    category: "toefl_structure",
    number: 164,
    question: "Identify the error: I [A: saw] two [B: childs] playing [C: happily] in [D: the park].",
    options: ["saw", "childs", "happily", "the park"],
    answerIndex: 1,
    explanation: "Kata 'child' memiliki bentuk jamak tidak beraturan (irregular plural) yaitu 'children', bukan 'childs'.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "Irregular plurals: child→children, person→people, mouse→mice, tooth→teeth, foot→feet."
  },
  {
    id: "ts-165",
    category: "toefl_structure",
    number: 165,
    question: "Identify the error: The [A: new] office [B: furniture] [C: are] very [D: comfortable] and durable.",
    options: ["new", "furniture", "are", "comfortable"],
    answerIndex: 2,
    explanation: "Kata benda 'furniture' tergolong uncountable noun yang tidak memiliki bentuk jamak dan selalu berpasangan dengan verba tunggal 'is', bukan 'are'.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "Uncountable noun (furniture, equipment, luggage, information) selalu menggunakan verb tunggal (is/has)."
  },
  {
    id: "ts-166",
    category: "toefl_structure",
    number: 166,
    question: "The consultant provided _____ valuable advice on how to reorganize the archive.",
    options: ["many", "a few", "some", "several"],
    answerIndex: 2,
    explanation: "Nomina 'advice' adalah uncountable noun, sehingga tidak bisa didahului 'many', 'a few', atau 'several' (khusus countable plural). Hanya 'some' yang sah untuk uncountable noun.",
    grammarFocus: "29. Countable & Uncountable",
    difficulty: "Mudah",
    mnemonicTip: "'Some', 'a lot of', dan 'plenty of' bisa dipakai untuk uncountable maupun countable plural."
  },

  // ==========================================
  // TOPIK 30: TRANSITIF & INTRANSITIF (5 SOAL)
  // ==========================================
  {
    id: "ts-167",
    category: "toefl_structure",
    number: 167,
    question: "Identify the error: He [A: opened] [B: to the door] and [C: walked] [D: into] the room.",
    options: ["opened", "to the door", "walked", "into"],
    answerIndex: 1,
    explanation: "Pada konteks ini 'open' berfungsi sebagai verba transitif yang langsung mengambil objek 'the door' tanpa preposisi 'to'. Perbaiki 'to the door' menjadi 'the door'.",
    grammarFocus: "30. Transitif & Intransitif",
    difficulty: "Mudah",
    mnemonicTip: "Verba transitif (open, enter, discuss, reach, approach) langsung bertemu objek tanpa preposisi."
  },
  {
    id: "ts-168",
    category: "toefl_structure",
    number: 168,
    question: "I gave an old jacket of mine _____ before moving out.",
    options: ["my brother", "to my brother", "for my brother", "at my brother"],
    answerIndex: 1,
    explanation: "Jika objek langsung ('an old jacket of mine') diletakkan lebih dulu setelah verba ditransitif 'give', penerima ('my brother') wajib diawali preposisi 'to'.",
    grammarFocus: "30. Transitif & Intransitif",
    difficulty: "Mudah",
    mnemonicTip: "Give/send/lend + Direct Object + TO + Orang; buy/make/cook + Direct Object + FOR + Orang."
  },
  {
    id: "ts-169",
    category: "toefl_structure",
    number: 169,
    question: "Identify the error: Suddenly, [A: the] mysterious guest [B: appeared] [C: him] in the [D: doorway].",
    options: ["the", "appeared", "him", "doorway"],
    answerIndex: 2,
    explanation: "Kata kerja 'appear' (muncul) termasuk verba intransitif yang tidak pernah mengambil objek langsung. Kata ganti 'him' harus dihapus.",
    grammarFocus: "30. Transitif & Intransitif",
    difficulty: "Sedang",
    mnemonicTip: "Verba intransitif (appear, arrive, happen, occur, rise, lie) tidak pernah punya objek langsung."
  },
  {
    id: "ts-170",
    category: "toefl_structure",
    number: 170,
    question: "Identify the error: What [A: was happened] [B: to] the delivery [C: truck] on the [D: highway]?",
    options: ["was happened", "to", "truck", "highway"],
    answerIndex: 0,
    explanation: "Verba 'happen' adalah verba intransitif sehingga tidak dapat dibentuk ke dalam kalimat pasif ('was happened'). Perbaiki menjadi bentuk aktif 'happened'.",
    grammarFocus: "30. Transitif & Intransitif",
    difficulty: "Sedang",
    mnemonicTip: "Verba intransitif (happen, occur, appear, die, exist, arrive) TIDAK BISA dipasifkan (be + V3)."
  },
  {
    id: "ts-171",
    category: "toefl_structure",
    number: 171,
    question: "The receptionist politely _____ me a brief question about my appointment.",
    options: ["explained", "asked", "mentioned", "suggested"],
    answerIndex: 1,
    explanation: "Verba 'ask' dapat langsung diikuti dua objek tanpa preposisi ('asked me a brief question'), sedangkan 'explain', 'mention', dan 'suggest' tidak boleh langsung diikuti objek orang tanpa 'to'.",
    grammarFocus: "30. Transitif & Intransitif",
    difficulty: "Sedang",
    mnemonicTip: "Jangan katakan 'explain me' atau 'suggest me' — wajib 'explain [sth] to me'; tapi 'ask me' boleh langsung."
  },

  // ==========================================
  // TOPIK 31: GERUND & TO-INFINITIVE (6 SOAL)
  // ==========================================
  {
    id: "ts-172",
    category: "toefl_structure",
    number: 172,
    question: "Identify the error: She [A: enjoys] [B: to read] books more [C: than] [D: watching] movies.",
    options: ["enjoys", "to read", "than", "watching"],
    answerIndex: 1,
    explanation: "Kata kerja 'enjoy' wajib diikuti gerund (V-ing), dan sisi kanan perbandingan juga menggunakan gerund 'watching'. Perbaiki 'to read' menjadi 'reading'.",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Mudah",
    mnemonicTip: "Verba wajib Gerund: enjoy, avoid, finish, mind, suggest, deny, consider, keep."
  },
  {
    id: "ts-173",
    category: "toefl_structure",
    number: 173,
    question: "The advisor persuaded the student _____ the summer research program.",
    options: ["join", "joining", "to join", "joined"],
    answerIndex: 2,
    explanation: "Verba 'persuade' mengikuti pola 'Verb + Object + to-infinitive' ('persuaded the student to join').",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Mudah",
    mnemonicTip: "Pola 'Verb + Object + to V1': advise, allow, encourage, force, invite, persuade, remind, warn."
  },
  {
    id: "ts-174",
    category: "toefl_structure",
    number: 174,
    question: "After twenty years of smoking, Marcus finally stopped _____ last spring.",
    options: ["to smoke", "smoking", "smoke", "smoked"],
    answerIndex: 1,
    explanation: "Pola 'stop + gerund (V-ing)' bermakna menghentikan suatu kebiasaan/aktivitas yang sedang atau rutin dilakukan ('berhenti merokok').",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Sedang",
    mnemonicTip: "Stop + V-ing = berhenti dari aktivitas itu; Stop + to V1 = berhenti sejenak UNTUK melakukan hal lain."
  },
  {
    id: "ts-175",
    category: "toefl_structure",
    number: 175,
    question: "Halfway through the long drive, Lena stopped _____ a cup of coffee at a rest area.",
    options: ["buying", "to buy", "buy", "bought"],
    answerIndex: 1,
    explanation: "Pola 'stop + to-infinitive' menyatakan tujuan berhenti dari perjalanan, yakni berhenti sejenak untuk membeli kopi ('to buy').",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Sedang",
    mnemonicTip: "Jika maknanya 'berhenti agar bisa melakukan X', gunakan 'stop + to V1'."
  },
  {
    id: "ts-176",
    category: "toefl_structure",
    number: 176,
    question: "Identify the error: I [A: avoid] [B: to drive] my car [C: downtown] whenever [D: I can].",
    options: ["avoid", "to drive", "downtown", "I can"],
    answerIndex: 1,
    explanation: "Kata kerja 'avoid' selalu diikuti gerund (V-ing) dan tidak pernah diikuti to-infinitive. Perbaiki 'to drive' menjadi 'driving'.",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Mudah",
    mnemonicTip: "'Avoid + V-ing' adalah salah satu pola gerund paling sering keluar di ujian grammar."
  },
  {
    id: "ts-177",
    category: "toefl_structure",
    number: 177,
    question: "She would love _____ the historic museum during her stay in Kyoto.",
    options: ["visiting", "visit", "to visit", "visited"],
    answerIndex: 2,
    explanation: "Meskipun 'love/like' dapat diikuti gerund atau infinitive, bentuk 'would love / would like / would prefer' hanya boleh diikuti to-infinitive ('to visit').",
    grammarFocus: "31. Gerund & To-Infinitive",
    difficulty: "Mudah",
    mnemonicTip: "Would like / would love / would prefer + TO V1 (tidak pernah V-ing)."
  },

  // ==========================================
  // TOPIK 32: OTHER, ANOTHER, OTHERS (6 SOAL)
  // ==========================================
  {
    id: "ts-178",
    category: "toefl_structure",
    number: 178,
    question: "Some people like football, while _____ enjoy basketball.",
    options: ["the other", "another", "others", "other"],
    answerIndex: 2,
    explanation: "Rumpang berdiri sendiri tanpa nomina di belakangnya dan merujuk pada orang lain secara umum dalam jumlah jamak (selaras dengan verba jamak 'enjoy'), sehingga bentuk yang tepat adalah pronomina 'others'.",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Mudah",
    mnemonicTip: "'Other' wajib diikuti noun; 'Others' berdiri sendiri sebagai pronoun jamak."
  },
  {
    id: "ts-179",
    category: "toefl_structure",
    number: 179,
    question: "I have two pencils on the desk. One is blue, and _____ is red.",
    options: ["another", "other", "others", "the other"],
    answerIndex: 3,
    explanation: "Total pensil telah diketahui pasti dua buah dan satu telah disebut ('One is blue'), sehingga satu pensil tersisa bersifat tunggal dan spesifik ('the other').",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Mudah",
    mnemonicTip: "Dari 2 benda: One ... and THE OTHER ... (tunggal spesifik)."
  },
  {
    id: "ts-180",
    category: "toefl_structure",
    number: 180,
    question: "I didn't like that movie. Could we watch _____ one instead?",
    options: ["another", "other", "others", "the others"],
    answerIndex: 0,
    explanation: "Sebelum kata benda/pengganti tunggal terhitung tak spesifik ('one' = satu film lagi), digunakan determiner 'another'.",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Mudah",
    mnemonicTip: "Another = an + other ➔ hanya untuk 1 benda tunggal terhitung tak spesifik."
  },
  {
    id: "ts-181",
    category: "toefl_structure",
    number: 181,
    question: "Identify the error: I [A: don't] like this [B: shirt]; do you [C: have] [D: another] colors?",
    options: ["don't", "shirt", "have", "another"],
    answerIndex: 3,
    explanation: "Kata 'another' hanya dipakai di depan nomina tunggal. Karena 'colors' berbentuk jamak, 'another' keliru dan harus diganti menjadi 'other'.",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Mudah",
    mnemonicTip: "Another + Singular Noun; Other + Plural/Uncountable Noun."
  },
  {
    id: "ts-182",
    category: "toefl_structure",
    number: 182,
    question: "The manual has five chapters; I read two today and will finish _____ tomorrow morning.",
    options: ["another", "other", "the others", "the other"],
    answerIndex: 2,
    explanation: "Total bab telah ditentukan lima buah dan dua sudah dibaca, sehingga sisa tiga bab tertentu (jamak spesifik tanpa mengulang kata 'chapters') dinyatakan dengan 'the others'.",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Sedang",
    mnemonicTip: "Sisa spesifik (1 benda) = the other; sisa spesifik (>1 benda tanpa noun) = the others."
  },
  {
    id: "ts-183",
    category: "toefl_structure",
    number: 183,
    question: "Identify the error: Some [A: of the] students [B: passed] the difficult test, [C: but] [D: other] didn't.",
    options: ["of the", "passed", "but", "other"],
    answerIndex: 3,
    explanation: "Karena tidak ada nomina setelahnya, bentuk adjektiva 'other' tidak dapat berdiri sendiri sebagai subjek. Gunakan pronomina jamak 'others' (atau 'the others').",
    grammarFocus: "32. Other, Another & Others",
    difficulty: "Mudah",
    mnemonicTip: "Jika langsung diikuti verb ('didn't') tanpa noun, gunakan 'others' (dengan -s)."
  },

  // ==========================================
  // TOPIK 33: LIKE & UNLIKE (5 SOAL)
  // ==========================================
  {
    id: "ts-184",
    category: "toefl_structure",
    number: 184,
    question: "Identify the error: [A: Alike] dolphins, whales [B: are] marine mammals [C: that] breathe air [D: through] blowholes.",
    options: ["Alike", "are", "that", "through"],
    answerIndex: 0,
    explanation: "Kata 'alike' adalah adjektiva predikatif yang muncul setelah linking verb dan tidak pernah berdiri di depan nomina di awal kalimat. Ganti 'Alike' menjadi preposisi 'Like'.",
    grammarFocus: "33. Like & Unlike",
    difficulty: "Mudah",
    mnemonicTip: "Like/Unlike + Noun; Subject A and Subject B + be + Alike (di belakang tanpa noun)."
  },
  {
    id: "ts-185",
    category: "toefl_structure",
    number: 185,
    question: "Identify the error: The historic stone pavilion in the botanical park [A: serves] [B: like] the [C: headquarters] of the [D: conservation] society.",
    options: ["serves", "like", "headquarters", "conservation"],
    answerIndex: 1,
    explanation: "Untuk menyatakan peran, jabatan, atau fungsi nyata (setelah 'serve', 'work', 'function'), digunakan 'as' ('serves as'), bukan 'like' (yang berarti hanya menyerupai).",
    grammarFocus: "33. Like & Unlike",
    difficulty: "Sedang",
    mnemonicTip: "Fungsi/peran sebenarnya = serve/work AS; kemiripan = look/be LIKE."
  },
  {
    id: "ts-186",
    category: "toefl_structure",
    number: 186,
    question: "_____ her brother, Priya is a civil engineer at a major firm.",
    options: ["Alike", "Like", "As", "Just as"],
    answerIndex: 1,
    explanation: "Di depan frasa nomina 'her brother' (tanpa kata kerja) untuk menyatakan kesamaan, digunakan preposisi 'Like', bukan 'As/Just as' (untuk klausa) maupun 'Alike'.",
    grammarFocus: "33. Like & Unlike",
    difficulty: "Mudah",
    mnemonicTip: "Like + Noun Phrase; Just as + Subject + Verb."
  },
  {
    id: "ts-187",
    category: "toefl_structure",
    number: 187,
    question: "Identify the error: [A: Just like] swimming [B: is] a great exercise, [C: running] helps build [D: stamina].",
    options: ["Just like", "is", "running", "stamina"],
    answerIndex: 0,
    explanation: "Bagian setelahnya adalah klausa lengkap 'swimming is a great exercise' (Subject + Verb). Dalam bahasa Inggris tulis standar, perbandingan dua klausa wajib memakai 'Just as', bukan 'Just like'.",
    grammarFocus: "33. Like & Unlike",
    difficulty: "Sedang",
    mnemonicTip: "Jika ada Subject + Verb setelahnya, gunakan konjungsi 'as / just as', bukan 'like'."
  },
  {
    id: "ts-188",
    category: "toefl_structure",
    number: 188,
    question: "The government of the United States and that of Canada are _____ in many respects.",
    options: ["like", "unlike", "alike", "as"],
    answerIndex: 2,
    explanation: "Posisi setelah linking verb 'are' tanpa objek nomina langsung setelahnya (langsung diikuti frasa preposisi 'in many respects') wajib diisi adjektiva predikatif 'alike'.",
    grammarFocus: "33. Like & Unlike",
    difficulty: "Sedang",
    mnemonicTip: "'A and B are alike' (tidak perlu objek lagi); 'A is like B' (wajib diikuti objek B)."
  },

  // ==========================================
  // TOPIK 34: AS...AS & THE SAME (5 SOAL)
  // ==========================================
  {
    id: "ts-189",
    category: "toefl_structure",
    number: 189,
    question: "Identify the error: Your [A: shoes] are [B: the same] [C: color] [D: like] mine.",
    options: ["shoes", "the same", "color", "like"],
    answerIndex: 3,
    explanation: "Dalam tata bahasa Inggris tulis standar, frasa 'the same' selalu berpasangan baku dengan 'as' ('the same color as mine'), bukan 'like'.",
    grammarFocus: "34. As...as & The Same",
    difficulty: "Mudah",
    mnemonicTip: "Pasangan mutlak: the same (...) AS, bukan 'the same like'."
  },
  {
    id: "ts-190",
    category: "toefl_structure",
    number: 190,
    question: "Identify the error: We [A: expect] [B: as much as] [C: thirty people] to come [D: tonight].",
    options: ["expect", "as much as", "thirty people", "tonight"],
    answerIndex: 1,
    explanation: "Nomina 'thirty people' adalah kata benda jamak terhitung (countable plural), sehingga perbandingan kuantitas setara yang benar adalah 'as many as', bukan 'as much as'.",
    grammarFocus: "34. As...as & The Same",
    difficulty: "Mudah",
    mnemonicTip: "As MANY as + Countable Plural; As MUCH as + Uncountable/Harga/Ukuran."
  },
  {
    id: "ts-191",
    category: "toefl_structure",
    number: 191,
    question: "She is as talented in mathematics _____ she is hardworking in the lab.",
    options: ["like", "than", "as", "so"],
    answerIndex: 2,
    explanation: "Pola perbandingan kesetaraan menggunakan pasangan korelatif 'as + adjective/adverb + as'.",
    grammarFocus: "34. As...as & The Same",
    difficulty: "Mudah",
    mnemonicTip: "Begitu melihat 'as + Adj/Adv', cari pasangannya 'as' (bukan than/like/so)."
  },
  {
    id: "ts-192",
    category: "toefl_structure",
    number: 192,
    question: "Identify the error: This new [A: printer] costs [B: twice] [C: more than] the older [D: model] did.",
    options: ["printer", "twice", "more than", "model"],
    answerIndex: 2,
    explanation: "Setelah bilangan pengali seperti 'half', 'twice', atau 'three times', pola baku bahasa Inggris standar TOEFL adalah 'twice as much as' (bukan 'twice more than').",
    grammarFocus: "34. As...as & The Same",
    difficulty: "Tinggi",
    mnemonicTip: "Angka kelipatan (half/twice/three times) + AS much/many + AS, bukan 'more than'."
  },
  {
    id: "ts-193",
    category: "toefl_structure",
    number: 193,
    question: "The updated software functions almost _____ the previous version.",
    options: ["the same like", "the same as", "same as", "as same as"],
    answerIndex: 1,
    explanation: "Ungkapan kesamaan persis dalam bahasa Inggris standar wajib memakai artikel 'the' dan pasangan 'as': 'the same as'.",
    grammarFocus: "34. As...as & The Same",
    difficulty: "Mudah",
    mnemonicTip: "'Same' selalu wajib ditemani 'the' dan 'as' ➔ 'the same as'."
  },

  // ==========================================
  // TOPIK 35: EITHER, NEITHER & BOTH (6 SOAL)
  // ==========================================
  {
    id: "ts-194",
    category: "toefl_structure",
    number: 194,
    question: "Either the teacher or the students _____ planning to come to the seminar.",
    options: ["is", "are", "was", "has been"],
    answerIndex: 1,
    explanation: "Pada pasangan konjungsi 'either ... or', bentuk kata kerja ditentukan oleh subjek yang paling dekat dengan verba. Karena 'the students' jamak, digunakan 'are'.",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Aturan subjek terdekat berlaku untuk 'either...or', 'neither...nor', dan 'not only...but also'."
  },
  {
    id: "ts-195",
    category: "toefl_structure",
    number: 195,
    question: "Identify the error: I [A: don't] [B: like] [C: neither] of [D: those] films.",
    options: ["don't", "like", "neither", "those"],
    answerIndex: 2,
    explanation: "Kata kerja bantu 'don't' sudah bermakna negatif, sehingga pemakaian 'neither' menciptakan penyangkalan ganda (double negative) yang tidak baku. Ganti 'neither' menjadi 'either'.",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Pilih satu bentuk negatif saja: 'I don't like EITHER' atau 'I like NEITHER'."
  },
  {
    id: "ts-196",
    category: "toefl_structure",
    number: 196,
    question: "_____ the motorcycle nor the car was badly damaged in the minor collision.",
    options: ["Either", "Neither", "Both", "Not only"],
    answerIndex: 1,
    explanation: "Konjungsi korelatif 'nor' selalu berpasangan mutlak dengan 'Neither' ('Neither ... nor ...').",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Pasangan korelatif wajib: Both...AND | Either...OR | Neither...NOR."
  },
  {
    id: "ts-197",
    category: "toefl_structure",
    number: 197,
    question: "You can _____ take the morning bus or walk to school.",
    options: ["neither", "both", "either", "not only"],
    answerIndex: 2,
    explanation: "Konjungsi pilihan 'or' berpasangan baku dengan 'either' ('either ... or ...').",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Melihat 'or' di belakang ➔ cari pasangannya 'either'."
  },
  {
    id: "ts-198",
    category: "toefl_structure",
    number: 198,
    question: "Identify the error: Neither [A: my] [B: brothers] nor [C: my sister] [D: want] to work in an office.",
    options: ["my", "brothers", "my sister", "want"],
    answerIndex: 3,
    explanation: "Pada pola 'Neither ... nor', verba mengikuti subjek terdekat dengannya. Karena 'my sister' tunggal, verba 'want' salah dan harus berbentuk tunggal 'wants'.",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "Lihat subjek tepat setelah 'nor/or': 'my sister' (tunggal) ➔ 'wants'."
  },
  {
    id: "ts-199",
    category: "toefl_structure",
    number: 199,
    question: "Both Jill and Lydia _____ leaving town for the conference tomorrow morning.",
    options: ["is", "are", "was", "has been"],
    answerIndex: 1,
    explanation: "Subjek gabungan 'Both ... and ...' selalu merujuk pada dua pihak sekaligus sehingga wajib memakai kata kerja jamak 'are'.",
    grammarFocus: "35. Either, Neither & Both",
    difficulty: "Mudah",
    mnemonicTip: "'Both A and B' selalu jamak (are/were/have), berbeda dari either/neither."
  },

  // ==========================================
  // TOPIK 36: KALIMAT REDUNDANCY (5 SOAL)
  // ==========================================
  {
    id: "ts-200",
    category: "toefl_structure",
    number: 200,
    question: "Identify the error: A trained geologist [A: observes and notices] far [B: more] subtle mineral layers [C: than] an untrained visitor [D: does].",
    options: ["observes and notices", "more", "than", "does"],
    answerIndex: 0,
    explanation: "Kata 'observes' dan 'notices' bermakna sinonim dalam konteks ini. Menggabungkan keduanya menimbulkan redundansi (pemborosan kata), sehingga cukup memilih salah satu saja.",
    grammarFocus: "36. Redundancy",
    difficulty: "Sedang",
    mnemonicTip: "Waspadai dua kata bersinonim yang digabung 'and' pada fungsi sama (repeat again, observes and notices)."
  },
  {
    id: "ts-201",
    category: "toefl_structure",
    number: 201,
    question: "Identify the error: The professor [A: she] [B: is] a brilliant researcher [C: who] has published [D: many] papers.",
    options: ["she", "is", "who", "many"],
    answerIndex: 0,
    explanation: "Kalimat sudah memiliki subjek tunggal 'The professor', sehingga penambahan pronomina 'she' tepat setelahnya adalah pengulangan subjek yang berlebihan (double subject) dan wajib dihapus.",
    grammarFocus: "36. Redundancy",
    difficulty: "Mudah",
    mnemonicTip: "Jangan pernah menulis 'Subject + Pronoun + Verb' (The professor she is...)."
  },
  {
    id: "ts-202",
    category: "toefl_structure",
    number: 202,
    question: "Identify the error: The [A: novel] which she [B: is reading] [C: it] is [D: very] inspiring.",
    options: ["novel", "is reading", "it", "very"],
    answerIndex: 2,
    explanation: "Pronomina relatif 'which' sudah menggantikan objek 'novel' bagi kata kerja 'is reading', sehingga penambahan pronomina objek 'it' berlebihan dan harus dihapus.",
    grammarFocus: "36. Redundancy",
    difficulty: "Sedang",
    mnemonicTip: "Dalam relative clause, objek yang sudah diwakili 'which/that/whom' tidak boleh diulang lagi dengan 'it/them'."
  },
  {
    id: "ts-203",
    category: "toefl_structure",
    number: 203,
    question: "Identify the error: Mount Everest [A: is] the [B: most] [C: highest] peak in [D: the world].",
    options: ["is", "most", "highest", "the world"],
    answerIndex: 1,
    explanation: "Adjektiva 'highest' sudah berbentuk superlatif, sehingga kata 'most' di depannya bersifat redundan (double superlative) dan harus dihapus agar menjadi 'the highest peak'.",
    grammarFocus: "36. Redundancy",
    difficulty: "Mudah",
    mnemonicTip: "Cukup 'the highest' tanpa 'most' (atau 'the most + adjektiva panjang')."
  },
  {
    id: "ts-204",
    category: "toefl_structure",
    number: 204,
    question: "Identify the error: The [A: novel] which she [B: is reading] [C: is] [D: belongs] to the library.",
    options: ["novel", "is reading", "is", "belongs"],
    answerIndex: 2,
    explanation: "Induk kalimat 'The novel ... belongs to the library' sudah memiliki kata kerja utama 'belongs', sehingga penyisipan 'is' menciptakan kata kerja ganda (double verb) yang salah dan harus dihapus.",
    grammarFocus: "36. Redundancy",
    difficulty: "Sedang",
    mnemonicTip: "Tutup klausa relatif ('which she is reading') lalu baca induk kalimatnya: 'The novel belongs...'."
  },

  // ==========================================
  // TOPIK 37: KATA MAKE & DO (5 SOAL)
  // ==========================================
  {
    id: "ts-205",
    category: "toefl_structure",
    number: 205,
    question: "Identify the error: The rapid expansion [A: of] digital logistics [B: attracted] dozens of entrepreneurs [C: interested] in [D: doing] a fortune.",
    options: ["of", "attracted", "interested", "doing"],
    answerIndex: 3,
    explanation: "Kolokasi baku bahasa Inggris untuk memperoleh/menghasilkan kekayaan adalah 'make a fortune', bukan 'do a fortune'. Perbaiki 'doing' menjadi 'making'.",
    grammarFocus: "37. Make & Do",
    difficulty: "Sedang",
    mnemonicTip: "MAKE untuk menghasilkan/keputusan/uang: make money, make a fortune, make a decision, make progress."
  },
  {
    id: "ts-206",
    category: "toefl_structure",
    number: 206,
    question: "Before the team could _____ a final decision, they had to _____ extensive research.",
    options: ["do; make", "make; do", "make; make", "do; do"],
    answerIndex: 1,
    explanation: "Dalam kolokasi akademik dan profesional bahasa Inggris, 'decision' berpasangan dengan 'make' ('make a decision'), sedangkan 'research' berpasangan dengan 'do' ('do research').",
    grammarFocus: "37. Make & Do",
    difficulty: "Mudah",
    mnemonicTip: "Ingat pasangan wajib: MAKE a decision/plan/mistake vs DO research/homework/work."
  },
  {
    id: "ts-207",
    category: "toefl_structure",
    number: 207,
    question: "Identify the error: After [A: finishing] high school, she [B: made] an [C: apprenticeship] at a [D: local] workshop.",
    options: ["finishing", "made", "apprenticeship", "local"],
    answerIndex: 1,
    explanation: "Kolokasi baku untuk menjalani pelatihan kerja/magang dalam bahasa Inggris adalah 'do an apprenticeship' (atau 'do a course/internship'), bukan 'make'. Perbaiki 'made' menjadi 'did'.",
    grammarFocus: "37. Make & Do",
    difficulty: "Sedang",
    mnemonicTip: "Aktivitas studi/pelatihan/pekerjaan memakai DO: do a course, do an apprenticeship, do business."
  },
  {
    id: "ts-208",
    category: "toefl_structure",
    number: 208,
    question: "Could you please _____ me a favor and post this urgent letter today?",
    options: ["make", "do", "made", "done"],
    answerIndex: 1,
    explanation: "Ungkapan baku untuk meminta bantuan seseorang adalah 'do someone a favor' (dan setelah modal 'could' wajib memakai bare infinitive 'do').",
    grammarFocus: "37. Make & Do",
    difficulty: "Mudah",
    mnemonicTip: "Kolokasi tetap: DO someone a favor / DO your best / DO damage."
  },
  {
    id: "ts-209",
    category: "toefl_structure",
    number: 209,
    question: "Identify the error: Every [A: morning], he [B: does] his [C: bed] neatly before [D: eating] breakfast.",
    options: ["morning", "does", "bed", "eating"],
    answerIndex: 1,
    explanation: "Meskipun pekerjaan rumah tangga umumnya memakai 'do' (do the dishes/laundry), merapikan tempat tidur adalah kolokasi tetap yang wajib memakai 'make' ('makes his bed').",
    grammarFocus: "37. Make & Do",
    difficulty: "Mudah",
    mnemonicTip: "Pengecualian pekerjaan rumah: DO the laundry/dishes/ironing, tetapi MAKE the bed!"
  }
];
