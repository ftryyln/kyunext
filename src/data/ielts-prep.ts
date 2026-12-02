export interface IeltsTfngQuestion {
  id: string;
  statement: string;
  answer: 'TRUE' | 'FALSE' | 'NOT GIVEN';
  explanation: string;
  evidenceQuote?: string;
}

export interface IeltsSpeakingCard {
  id: string;
  part: 'Part 1' | 'Part 2 (Cue Card)' | 'Part 3 (Discussion)';
  topic: string;
  prompt: string;
  bulletPoints: string[];
  modelAnswer: string;
  bandBoostVocab: string[];
}

export const IELTS_TREND_VOCAB = [
  { trend: 'Naik Tajam', verbs: 'surge, soar, rocket, climb sharply', nouns: 'a sharp surge, a dramatic rise', color: 'bg-emerald-100' },
  { trend: 'Naik Stabil', verbs: 'increase steadily, rise gradually', nouns: 'a steady upward trend', color: 'bg-sky-100' },
  { trend: 'Turun Drastis', verbs: 'plummet, plunge, drop sharply', nouns: 'a steep decline, a sharp fall', color: 'bg-rose-100' },
  { trend: 'Stabil / Datar', verbs: 'remain stable, level off, plateau', nouns: 'a period of stability, a plateau', color: 'bg-amber-100' },
  { trend: 'Naik-Turun', verbs: 'fluctuate, vary considerably', nouns: 'notable fluctuations', color: 'bg-purple-100' },
  { trend: 'Proporsi / Porsi', verbs: 'account for, constitute, make up', nouns: 'the lion’s share, a minor fraction', color: 'bg-yellow-100' }
];

export const IELTS_WRITING_COMPARISONS = [
  {
    task: 'Writing Task 1 — Deskripsi Grafik (Academic)',
    prompt: 'The chart shows renewable electricity generation in three countries between 2010 and 2024.',
    band6: 'In 2010, Country A made 20% renewable energy and in 2024 it went up a lot to 65%. Country B also went up from 15% to 40%. Country C stayed almost the same at 10%.',
    band75: 'Overall, renewable power generation expanded substantially in Countries A and B over the 14-year period, whereas Country C experienced negligible growth. Most notably, Country A more than tripled its share, surging from 20% in 2010 to a peak of 65% by 2024.',
    whyBetter: [
      'Dimulai dengan Overview jelas ("Overall, ...") tanpa langsung menumpuk angka mentah.',
      'Memakai kata kerja tren presisi ("expanded substantially", "surging from... to a peak of") dan kontras ("whereas").',
      'Mengelompokkan data secara logis (negara yang tumbuh pesat vs stagnan).'
    ]
  },
  {
    task: 'Writing Task 2 — Esai Opini / Diskusi (250+ Kata)',
    prompt: 'Some people believe remote work improves productivity, while others argue it weakens team collaboration. Discuss both views and give your own opinion.',
    band6: 'Working from home is good because people do not waste time in traffic so they can work more. However, some people think working in an office is better because workers can talk together easily. I think both are good.',
    band75: 'While telecommuting eliminates daily commutes and enables deeper individual focus, physical workplaces remain vital for spontaneous problem-solving and mentorship. Nevertheless, I contend that a structured hybrid model reconciles both priorities most effectively.',
    whyBetter: [
      'Posisi penulis tegas dan bernuansa ("I contend that a structured hybrid model..."), bukan jawaban mengambang ("both are good").',
      'Kolokasi akademik natural ("eliminates daily commutes", "spontaneous problem-solving", "reconciles both priorities").',
      'Struktur kalimat kompleks rapi (subordinasi "While..." + transisi kontras "Nevertheless...").'
    ]
  }
];

export const IELTS_TFNG_PASSAGE = {
  title: 'Urban Vertical Farming and Modern Food Security',
  body: `Vertical farming—the practice of cultivating crops in vertically stacked layers inside controlled indoor environments—has expanded rapidly across major Asian and European metropolises since 2018. Unlike conventional open-field agriculture, vertical farms rely on hydroponic or aeroponic systems that recycle up to 95 percent of their water, making them particularly attractive in arid regions.

Proponents emphasize that locating farms inside or adjacent to cities drastically reduces transportation emissions and enables year-round harvests independent of seasonal weather shocks. Leafy greens such as lettuce, spinach, and culinary herbs currently dominate commercial vertical production because they grow quickly and have high market value per square meter.

However, agricultural economists caution that vertical farming is unlikely to replace traditional staple-crop agriculture in the foreseeable future. Staple grains including wheat, rice, and maize require vast energy inputs for artificial lighting and yield far fewer calories per kilowatt-hour than outdoor fields. Consequently, most researchers view vertical farming as a complementary urban food strategy rather than a universal substitute for rural farms.`
};

export const IELTS_TFNG_QUESTIONS: IeltsTfngQuestion[] = [
  {
    id: 'tfng-1',
    statement: 'Vertical farms can reuse almost all of the water they consume.',
    answer: 'TRUE',
    evidenceQuote: 'recycle up to 95 percent of their water',
    explanation: 'TRUE — Teks secara langsung menyatakan sistem hidroponik/aeroponik mendaur ulang hingga 95% air ("almost all" = parafrase yang sah dari "up to 95 percent").'
  },
  {
    id: 'tfng-2',
    statement: 'Commercial vertical farms currently earn more profit from wheat than from leafy greens.',
    answer: 'FALSE',
    evidenceQuote: 'Leafy greens... currently dominate commercial vertical production',
    explanation: 'FALSE — Pernyataan ini BERTENTANGAN langsung dengan teks. Teks menyatakan sayuran daun (lettuce, spinach, herbs) mendominasi produksi komersial, sedangkan gandum (wheat) terlalu boros energi.'
  },
  {
    id: 'tfng-3',
    statement: 'Singapore has invested more government funding in vertical farming than any European country.',
    answer: 'NOT GIVEN',
    explanation: 'NOT GIVEN — Teks hanya menyebut vertical farming berkembang pesat di kota besar Asia dan Eropa sejak 2018, namun TIDAK pernah menyebut Singapura maupun perbandingan dana pemerintah.'
  },
  {
    id: 'tfng-4',
    statement: 'Indoor vertical farms allow crops to be harvested throughout the entire year regardless of outdoor seasons.',
    answer: 'TRUE',
    evidenceQuote: 'enables year-round harvests independent of seasonal weather shocks',
    explanation: 'TRUE — Sesuai langsung dengan pernyataan "year-round harvests independent of seasonal weather shocks".'
  },
  {
    id: 'tfng-5',
    statement: 'Most researchers expect vertical farming to completely replace rural agriculture within the next decade.',
    answer: 'FALSE',
    evidenceQuote: 'view vertical farming as a complementary urban food strategy rather than a universal substitute for rural farms',
    explanation: 'FALSE — Bertentangan langsung dengan teks: peneliti melihatnya sebagai pelengkap (complementary), BUKAN pengganti menyeluruh bagi pertanian pedesaan.'
  },
  {
    id: 'tfng-6',
    statement: 'Consumers generally report that hydroponic lettuce tastes sweeter than field-grown lettuce.',
    answer: 'NOT GIVEN',
    explanation: 'NOT GIVEN — Teks tidak pernah membahas rasa (taste) atau persepsi konsumen tentang selada hidroponik dibanding selada ladang. Jangan menebak dari pengetahuan luar teks!'
  }
];

export const IELTS_SPEAKING_CARDS: IeltsSpeakingCard[] = [
  {
    id: 'sp-1',
    part: 'Part 1',
    topic: 'Work / Study Routine',
    prompt: 'What part of your daily work or study routine do you enjoy the most?',
    bulletPoints: [
      'Gunakan rumus PREP: Point (Jawaban langsung) → Reason (Alasan) → Example (Contoh nyata) → Point (Penutup ringkas).',
      'Hindari menjawab hanya 1 kalimat pendek; targetkan 3–4 kalimat natural.'
    ],
    modelAnswer: 'I genuinely enjoy the first two hours of my morning because my concentration is at its peak. For instance, I usually tackle analytical tasks or read technical articles before checking emails. Starting with deep work gives me a strong sense of momentum for the rest of the day.',
    bandBoostVocab: ['at its peak', 'tackle analytical tasks', 'sense of momentum']
  },
  {
    id: 'sp-2',
    part: 'Part 2 (Cue Card)',
    topic: 'A Skill You Learned Recently',
    prompt: 'Describe a practical skill you learned recently. You should say: what the skill is, how you learned it, why it was challenging, and how it helps you now.',
    bulletPoints: [
      'Gunakan alur PPF (Past → Present → Future) agar bicara lancar 1,5–2 menit tanpa kehabisan ide.',
      'Past: awal mula & tantangan | Present: manfaat sekarang | Future: rencana pengembangannya.'
    ],
    modelAnswer: 'One practical skill I picked up recently is data visualization using interactive spreadsheets. Initially, I struggled to choose the right chart types, so I followed structured online tutorials every evening for three weeks. Nowadays, I can turn raw figures into concise dashboards in half the time, which has made my team presentations far more persuasive. Going forward, I plan to build on this foundation by learning Python for automated reporting.',
    bandBoostVocab: ['picked up recently', 'structured online tutorials', 'turn raw figures into', 'build on this foundation']
  },
  {
    id: 'sp-3',
    part: 'Part 3 (Discussion)',
    topic: 'Technology & Education',
    prompt: 'Do you think online self-study platforms will eventually replace traditional classrooms?',
    bulletPoints: [
      'Jawab secara analitis (bukan hanya pengalaman pribadi): bandingkan dua sisi, lalu beri kesimpulan bernuansa.',
      'Pakai penanda struktur: "To a certain extent...", "On the flip side...", "Ultimately..."'
    ],
    modelAnswer: 'To a certain extent, digital platforms have democratized education by allowing learners anywhere to access high-quality materials at their own pace. On the flip side, traditional classrooms still offer irreplaceable face-to-face mentorship and peer accountability. Ultimately, I believe blended learning—combining self-paced digital drills with interactive discussion—will become the dominant model rather than a complete replacement.',
    bandBoostVocab: ['democratized education', 'at their own pace', 'peer accountability', 'blended learning']
  }
];

// =========================================================================
// IELTS READING: MATCHING HEADINGS (5 PARAGRAF + 7 PILIHAN HEADING)
// =========================================================================
export interface IeltsHeadingOption {
  code: string;
  text: string;
}

export interface IeltsHeadingParagraph {
  id: string;
  label: string;
  body: string;
  answerCode: string;
  explanation: string;
}

export const IELTS_MATCHING_HEADINGS_TITLE = 'Passive Architecture and Sponge Cities in Tropical Metropolises';

export const IELTS_HEADING_OPTIONS: IeltsHeadingOption[] = [
  { code: 'i', text: 'Financial barriers that delay municipal infrastructure upgrades' },
  { code: 'ii', text: 'Why conventional concrete drainage worsens urban flooding' },
  { code: 'iii', text: 'How permeable surfaces mimic natural wetlands' },
  { code: 'iv', text: 'Historical origins of canal networks in ancient Europe' },
  { code: 'v', text: 'Cooling effects of urban vegetation on microclimates' },
  { code: 'vi', text: 'Long-term maintenance challenges for green roofs' },
  { code: 'vii', text: 'Measurable reductions in runoff from pilot city districts' }
];

export const IELTS_HEADING_PARAGRAPHS: IeltsHeadingParagraph[] = [
  {
    id: 'mh-a',
    label: 'Paragraph A',
    body: 'For much of the twentieth century, urban planners treated rainwater as a nuisance to be expelled as rapidly as possible through impermeable asphalt roads and underground concrete pipes. Yet as tropical storms intensify, this hard-engineering model frequently backfires: sealed surfaces prevent soil absorption, channeling massive volumes of runoff simultaneously into overloaded drainage canals and triggering sudden flash floods.',
    answerCode: 'ii',
    explanation: 'Heading ii ("Why conventional concrete drainage worsens urban flooding") merangkum fokus paragraf tentang permukaan aspal/pipa beton kedap air yang justru memicu banjir bandang.'
  },
  {
    id: 'mh-b',
    label: 'Paragraph B',
    body: 'In response, landscape architects increasingly champion the "sponge city" paradigm. Instead of sealing the ground, designers integrate porous pavements, sunken bioswales, and restored retention ponds that capture stormwater where it falls. Water gradually filters through gravel and root systems into underlying aquifers, closely replicating the hydrological function of natural marshlands.',
    answerCode: 'iii',
    explanation: 'Heading iii ("How permeable surfaces mimic natural wetlands") sesuai langsung dengan frasa "porous pavements... closely replicating the hydrological function of natural marshlands".'
  },
  {
    id: 'mh-c',
    label: 'Paragraph C',
    body: 'Beyond flood control, hydrological greenery delivers substantial thermal relief. Dense tree canopies and vegetated retention corridors shade heat-absorbing facades while releasing moisture through evapotranspiration. Field sensors installed across landscaped neighborhoods consistently record afternoon air temperatures two to four degrees Celsius lower than adjacent concrete commercial blocks.',
    answerCode: 'v',
    explanation: 'Heading v ("Cooling effects of urban vegetation on microclimates") cocok dengan pembahasan penurunan suhu udara 2–4°C berkat kanopi pohon dan evapotranspirasi.'
  },
  {
    id: 'mh-d',
    label: 'Paragraph D',
    body: 'Empirical monitoring from early demonstration zones underscores the strategy’s practical impact. In a three-year coastal district trial involving twelve square kilometers of retrofitted parks and permeable streets, municipal hydrologists documented a 68 percent drop in peak storm runoff and a marked decline in sediment pollution entering nearby estuaries.',
    answerCode: 'vii',
    explanation: 'Heading vii ("Measurable reductions in runoff from pilot city districts") tepat karena paragraf memaparkan data terukur (penurunan 68% puncak limpasan air) dari kawasan percontohan.'
  },
  {
    id: 'mh-e',
    label: 'Paragraph E',
    body: 'Despite proven ecological dividends, scaling sponge infrastructure across entire metropolitan areas remains politically and fiscally demanding. Retrofitting densely built streets requires high upfront capital, disrupts street-level commerce during excavation, and competes with immediate budget priorities such as public transit and healthcare—leading many cash-strapped city councils to postpone adoption.',
    answerCode: 'i',
    explanation: 'Heading i ("Financial barriers that delay municipal infrastructure upgrades") merangkum hambatan modal awal tinggi dan keterbatasan anggaran kota yang menunda penerapan. (Heading iv dan vi adalah pengecoh/distractor).'
  }
];

// =========================================================================
// IELTS LISTENING: SECTION 1 FORM / NOTE COMPLETION (6 SOAL AUDIO)
// =========================================================================
export interface IeltsListeningBlank {
  id: string;
  label: string;
  beforeText: string;
  afterText: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  tip: string;
}

export const IELTS_LISTENING_NOTE_TASK = {
  title: 'IELTS Listening Section 1 — Campus Sports Centre Registration',
  instruction: 'Dengarkan percakapan antara mahasiswa dan resepsionis, lalu lengkapi catatan dengan ONE WORD AND/OR A NUMBER.',
  script:
    "Receptionist: Good morning, Greenfield University Sports Centre. How can I help you today? " +
    "Student: Hi, I'd like to sign up for the student fitness membership for this semester. " +
    "Receptionist: Certainly. Could I take your surname first, please? " +
    "Student: Sure, it's Henderson—that's H-E-N-D-E-R-S-O-N. " +
    "Receptionist: Lovely. We offer two student tiers. The Off-Peak pass lets you use the gym and pool before four in the afternoon for twenty-six pounds a month, whereas the All-Access pass costs thirty-eight pounds a month and includes evening classes. " +
    "Student: I have lectures all morning, so I'll definitely need the All-Access pass. Does it require a separate registration fee? " +
    "Receptionist: Normally fifteen pounds, but during orientation week we waive it completely if you bring your student card. You just need to book a short induction session before using the weight room. " +
    "Student: When is the next induction available? " +
    "Receptionist: Let me check... Wednesday is fully booked, so our earliest slot is on Thursday at six thirty in the evening. It takes about forty-five minutes. " +
    "Student: Thursday at six thirty works well for me. Oh, and where do I store my backpack during workouts? " +
    "Receptionist: Lockers are in the basement changing rooms. They take a refundable one-pound coin, or you can use a small padlock of your own. Lastly, please remember to wear clean indoor trainers and bring a towel whenever you use the studio.",
  blanks: [
    {
      id: 'il-1',
      label: 'Applicant Surname',
      beforeText: 'Member Name: Alex',
      afterText: '',
      acceptedAnswers: ['henderson'],
      displayAnswer: 'Henderson',
      tip: 'Perhatikan ejaan langsung (spelling) di audio: H-E-N-D-E-R-S-O-N — ciri khas soal nomor 1 IELTS Listening!'
    },
    {
      id: 'il-2',
      label: 'Monthly Fee (All-Access)',
      beforeText: 'Selected Tier Cost: £',
      afterText: 'per month',
      acceptedAnswers: ['38', 'thirty-eight', 'thirty eight', '£38'],
      displayAnswer: '38',
      tip: 'Hati-hati distractor! £26 adalah harga Off-Peak, sedangkan mahasiswa memilih All-Access seharga £38.'
    },
    {
      id: 'il-3',
      label: 'Induction Day',
      beforeText: 'Next Available Induction:',
      afterText: 'at 6:30 PM',
      acceptedAnswers: ['thursday'],
      displayAnswer: 'Thursday',
      tip: 'Hati-hati distractor! Wednesday disebut dulu tetapi sudah penuh ("fully booked"), jadi jawaban yang benar adalah Thursday.'
    },
    {
      id: 'il-4',
      label: 'Induction Duration',
      beforeText: 'Session Length:',
      afterText: 'minutes',
      acceptedAnswers: ['45', 'forty-five', 'forty five'],
      displayAnswer: '45',
      tip: 'Dengarkan angka durasi sesi orientasi: "about forty-five minutes".'
    },
    {
      id: 'il-5',
      label: 'Locker Location',
      beforeText: 'Changing rooms & lockers are located in the',
      afterText: '',
      acceptedAnswers: ['basement'],
      displayAnswer: 'basement',
      tip: 'Resepsionis menjawab langsung: "Lockers are in the basement changing rooms."'
    },
    {
      id: 'il-6',
      label: 'Required Studio Item',
      beforeText: 'Must wear indoor trainers and bring a',
      afterText: '',
      acceptedAnswers: ['towel'],
      displayAnswer: 'towel',
      tip: 'Cermati kata benda tunggal setelah artikel "a": "bring a towel whenever you use the studio".'
    }
  ] as IeltsListeningBlank[]
};
