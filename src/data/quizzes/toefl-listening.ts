import { QuizQuestion } from '@/types/quiz';
import { balanceQuizOptions } from '@/lib/balance-options';

// Extended Conversations (Part B)
const CONV_1_SCRIPT =
  "Student: Good afternoon, Professor Lin. I'm thinking about adding a minor in Environmental Engineering, and I wanted to check whether my general chemistry credits count toward the prerequisite. " +
  "Advisor: Let's take a look at your transcript. You completed General Chemistry 101 and 102 with strong grades, so those definitely satisfy the introductory requirement. However, the minor also requires Fluid Mechanics before you can enroll in the water-treatment lab next spring. " +
  "Student: Fluid Mechanics is only offered in the fall, right? If I take it this coming semester, will it clash with my calculus seminar? " +
  "Advisor: There are two lecture sections in the fall—one at nine in the morning and an afternoon section at two. The afternoon section leaves your mornings completely free. Just make sure you submit the minor declaration form to the registrar before Friday, or the system won't let you register during early enrollment.";

const CONV_2_SCRIPT =
  "Student: Excuse me, I'm researching nineteenth-century coastal trade maps for my senior thesis, and the online catalog says the original journals are stored off-site. How long does it take to retrieve them? " +
  "Librarian: Materials kept in the annex storage facility are delivered twice a week, on Tuesdays and Thursdays. If you place a request through your student portal today, the volumes will arrive at the Special Collections reading room by Thursday afternoon. " +
  "Student: Can I check them out overnight? I have a lot of measurements to compare. " +
  "Librarian: Fragile archival volumes cannot leave the reading room, I'm afraid. However, you're welcome to take non-flash reference photos with your phone, or request high-resolution scans—graduate and senior thesis students receive up to thirty free pages per semester.";

// Academic Talks (Part C)
const TALK_1_SCRIPT =
  "Lecturer: For decades, biologists assumed that all complex food webs on Earth ultimately depended on sunlight and photosynthesis. That assumption was overturned in 1977 when deep-sea submersibles discovered thriving communities around hydrothermal vents along the Galapagos Rift, more than two thousand meters below the ocean surface where no sunlight ever penetrates. Instead of plants, the foundation of these ecosystems consists of specialized bacteria that perform chemosynthesis—converting hydrogen sulfide emerging from superheated volcanic water into organic nutrients. Giant tube worms, which lack both a mouth and a digestive tract, host billions of these bacteria inside specialized internal organs, forming a symbiotic partnership that allows life to flourish under crushing pressure and extreme heat.";

const TALK_2_SCRIPT =
  "Lecturer: Long before electric air conditioning existed, architects in arid regions of central Iran engineered passive cooling towers known as badgirs, or windcatchers. Rising high above clay-brick rooftops, these tall chimneys capture cooler prevailing breezes several meters above ground level and funnel them downward into living quarters. In many historic houses, the descending airflow is directed across an underground water canal called a qanat. As dry desert air passes over the cool water, evaporation absorbs heat and lowers the indoor temperature by up to twelve degrees Celsius—without consuming a single watt of electricity. Modern sustainable architects now study windcatcher aerodynamics to reduce cooling loads in contemporary zero-energy buildings.";

const TALK_3_SCRIPT =
  "Lecturer: Almost every student has tried cramming for an exam the night before, a strategy cognitive psychologists call massed practice. While cramming can produce decent scores on an immediate quiz the next morning, controlled memory experiments consistently show that retention collapses within a week. By contrast, distributed practice—often called the spacing effect—spreads identical study time across several shorter sessions separated by days. Each time a learner returns to the material after a slight delay, the brain must work harder to retrieve the concept from memory, and that effortful retrieval strengthens neural pathways. In short, forgetting a little between study sessions actually helps consolidate durable long-term memory.";

const rawToeflListeningQuestions: QuizQuestion[] = [
  // =====================================================================
  // PART A: SHORT DIALOGUES (30 SOAL UNIK: tl-1 s.d. tl-30)
  // =====================================================================
  {
    id: "tl-1",
    category: "toefl_listening",
    number: 1,
    audioScript: "Woman: Have you finished analyzing the survey data for Professor Malik? Man: Not quite—I've been at it since six this morning, so I think I'll call it a day and wrap up the charts tomorrow.",
    question: "What does the man mean?",
    options: [
      "He will stop working now and finish the charts tomorrow.",
      "He plans to call Professor Malik later today.",
      "He has already completed all of the survey charts.",
      "He wants to start working at six tomorrow morning."
    ],
    answerIndex: 0,
    explanation: "Idiom 'call it a day' berarti berhenti bekerja untuk hari ini dan melanjutkannya besok ('wrap up the charts tomorrow').",
    grammarFocus: "Part A: Idiom (Call it a day)",
    difficulty: "Mudah",
    mnemonicTip: "Fokus pada pembicara kedua! 'Call it a day' = berhenti bekerja hari ini."
  },
  {
    id: "tl-2",
    category: "toefl_listening",
    number: 2,
    audioScript: "Man: Did the department cancel tomorrow's guest lecture? Woman: Quite the opposite—they moved it to the main auditorium because so many people signed up.",
    question: "What does the woman say about the guest lecture?",
    options: [
      "It was canceled due to low attendance.",
      "It was relocated to a larger room because of high demand.",
      "It will be rescheduled to another week.",
      "Only registered faculty members may attend."
    ],
    answerIndex: 1,
    explanation: "Frasa 'Quite the opposite' membantah pembatalan; kuliah justru dipindah ke auditorium utama karena pendaftarnya sangat banyak.",
    grammarFocus: "Part A: Contradiction & Detail",
    difficulty: "Mudah",
    mnemonicTip: "Dengarkan penanda kontras seperti 'Quite the opposite' atau 'Actually'."
  },
  {
    id: "tl-3",
    category: "toefl_listening",
    number: 3,
    audioScript: "Woman: You don't happen to know whether the campus print shop is open on Sundays, do you? Man: If it were, I wouldn't have rushed over there right before closing on Saturday.",
    question: "What does the man imply about the print shop?",
    options: [
      "It stays open late on Sundays.",
      "It is closed on Sundays.",
      "It opens earlier on Saturdays than on weekdays.",
      "He forgot to pick up his printing on Saturday."
    ],
    answerIndex: 1,
    explanation: "Pengandaian 'If it were (open on Sundays), I wouldn't have rushed on Saturday' menyiratkan bahwa toko cetak TUTUP pada hari Minggu.",
    grammarFocus: "Part A: Contrary-to-Fact Conditional",
    difficulty: "Sedang",
    mnemonicTip: "Kalimat pengandaian 'If it were...' selalu bermakna kebalikan dari fakta sebenarnya."
  },
  {
    id: "tl-4",
    category: "toefl_listening",
    number: 4,
    audioScript: "Man: I'm still on the fence about applying for the summer internship in Osaka. Woman: Well, the deadline is Friday, so you'd better make up your mind soon.",
    question: "What does the man mean?",
    options: [
      "He has already accepted an internship in Osaka.",
      "He has not yet decided whether to apply.",
      "He missed the application deadline on Friday.",
      "He plans to visit Osaka next winter instead."
    ],
    answerIndex: 1,
    explanation: "Idiom 'on the fence' berarti masih ragu / belum mengambil keputusan.",
    grammarFocus: "Part A: Idiom (On the fence)",
    difficulty: "Mudah",
    mnemonicTip: "'On the fence' = bimbang / belum memutuskan; 'make up one's mind' = memutuskan."
  },
  {
    id: "tl-5",
    category: "toefl_listening",
    number: 5,
    audioScript: "Woman: That documentary on coral reefs was far more informative than I expected. Man: You can say that again!",
    question: "What does the man mean?",
    options: [
      "He did not hear what the woman just said.",
      "He wants to watch the documentary a second time.",
      "He strongly agrees with the woman's opinion.",
      "He thought the documentary was too repetitive."
    ],
    answerIndex: 2,
    explanation: "Ungkapan idiomatis 'You can say that again!' mengekspresikan persetujuan penuh, bukan permintaan untuk mengulang kalimat.",
    grammarFocus: "Part A: Agreement Expression",
    difficulty: "Mudah",
    mnemonicTip: "'You can say that again' / 'I couldn't agree more' = sangat setuju!"
  },
  {
    id: "tl-6",
    category: "toefl_listening",
    number: 6,
    audioScript: "Man: Why didn't Sarah join our lab meeting this afternoon? Woman: She's been feeling a bit under the weather since yesterday evening.",
    question: "Why was Sarah absent from the lab meeting?",
    options: [
      "She was caught in a heavy rainstorm.",
      "She was not feeling well.",
      "She had to repair equipment outside.",
      "She forgot the meeting schedule."
    ],
    answerIndex: 1,
    explanation: "Idiom 'under the weather' berarti sedang tidak enak badan / kurang sehat (hindari jebakan literal kata 'weather' = cuaca!).",
    grammarFocus: "Part A: Idiom (Under the weather)",
    difficulty: "Mudah",
    mnemonicTip: "Waspadai jebakan bunyi literal! 'Under the weather' = sakit ringan, bukan soal cuaca."
  },
  {
    id: "tl-7",
    category: "toefl_listening",
    number: 7,
    audioScript: "Woman: Could you give me a hand carrying these microscope cases up to the third floor? Man: Sure thing—let me just lock my office door first.",
    question: "What will the man probably do next?",
    options: [
      "Lock his office and help the woman carry the cases.",
      "Call someone on the third floor to bring a cart.",
      "Leave the cases inside his locked office.",
      "Repair the microscopes before moving them."
    ],
    answerIndex: 0,
    explanation: "Idiom 'give me a hand' berarti membantu, dan pria tersebut langsung menyetujui ('Sure thing') setelah mengunci pintu kantornya.",
    grammarFocus: "Part A: Idiom (Give a hand) & Next Action",
    difficulty: "Mudah",
    mnemonicTip: "'Give someone a hand' = membantu seseorang."
  },
  {
    id: "tl-8",
    category: "toefl_listening",
    number: 8,
    audioScript: "Man: I'm worried I'll forget all the Spanish vocabulary before our exchange program begins. Woman: Why don't you brush up on it with the conversation group at the language center?",
    question: "What does the woman suggest the man do?",
    options: [
      "Cancel his participation in the exchange program.",
      "Review his Spanish by joining a conversation group.",
      "Buy a new Spanish dictionary at the bookstore.",
      "Switch to a different foreign language."
    ],
    answerIndex: 1,
    explanation: "Phrasal verb 'brush up on' berarti menyegarkan kembali atau mengulang keterampilan/bahasa yang lama tidak dipakai.",
    grammarFocus: "Part A: Phrasal Verb (Brush up on)",
    difficulty: "Mudah",
    mnemonicTip: "'Why don't you...' selalu menandai saran (suggestion); 'brush up on' = mengasah kembali."
  },
  {
    id: "tl-9",
    category: "toefl_listening",
    number: 9,
    audioScript: "Woman: Is it unusual for the mountain trail to be foggy this late in the morning? Man: Actually, it's not uncommon at all during early autumn.",
    question: "What does the man say about the fog?",
    options: [
      "It rarely appears during autumn.",
      "It happens fairly often in early autumn.",
      "It usually clears up before sunrise.",
      "It makes the trail permanently closed."
    ],
    answerIndex: 1,
    explanation: "Negatif ganda 'not uncommon' bermakna positif: cukup sering / biasa terjadi ('fairly often').",
    grammarFocus: "Part A: Double Negative",
    difficulty: "Sedang",
    mnemonicTip: "Double negative ('not uncommon', 'not impossible') selalu saling meniadakan menjadi makna positif."
  },
  {
    id: "tl-10",
    category: "toefl_listening",
    number: 10,
    audioScript: "Man: Did you manage to get tickets for Friday's symphony concert? Woman: By the time I logged onto the website, every single seat had been sold out.",
    question: "What happened to the woman?",
    options: [
      "She bought the last available ticket online.",
      "She was unable to get any tickets.",
      "The website crashed before tickets went on sale.",
      "She decided to attend Saturday's concert instead."
    ],
    answerIndex: 1,
    explanation: "Ungkapan 'every single seat had been sold out' menjelaskan bahwa seluruh tiket sudah habis sebelum ia sempat membeli.",
    grammarFocus: "Part A: Passive Restatement",
    difficulty: "Mudah",
    mnemonicTip: "Cari parafrase yang mempertahankan makna utama tanpa mengulang kata persis."
  },
  {
    id: "tl-11",
    category: "toefl_listening",
    number: 11,
    audioScript: "Woman: Wait—I thought you said you were skipping tonight's review session! Man: I was, until Professor Ortiz announced that sample exam problems would be handed out.",
    question: "What will the man probably do tonight?",
    options: [
      "Attend the review session.",
      "Skip the session and study alone.",
      "Email Professor Ortiz for the sample problems.",
      "Meet the woman after the exam."
    ],
    answerIndex: 0,
    explanation: "Awalnya ia berencana tidak hadir ('I was'), tetapi berubah pikiran setelah tahu contoh soal ujian akan dibagikan.",
    grammarFocus: "Part A: Change of Plans",
    difficulty: "Sedang",
    mnemonicTip: "Perhatikan perubahan keputusan setelah kata 'until' atau 'but then'."
  },
  {
    id: "tl-12",
    category: "toefl_listening",
    number: 12,
    audioScript: "Man: I haven't even started drafting my history paper yet, and it's due Thursday. Woman: Looks like we're in the same boat—I've only written the outline.",
    question: "What does the woman mean?",
    options: [
      "They are taking a ferry together on Thursday.",
      "She is also behind on writing her history paper.",
      "She has already completed her entire paper.",
      "They are working together as partners on the same essay."
    ],
    answerIndex: 1,
    explanation: "Idiom 'in the same boat' berarti berada dalam situasi sulit yang sama (sama-sama belum menyelesaikan tugasnya).",
    grammarFocus: "Part A: Idiom (In the same boat)",
    difficulty: "Mudah",
    mnemonicTip: "'In the same boat' = senasib / berada dalam keadaan yang sama."
  },
  {
    id: "tl-13",
    category: "toefl_listening",
    number: 13,
    audioScript: "Woman: Does the name Dr. Evelyn Cho ring a bell? Man: Now that you mention it, didn't she write the textbook we used in Microeconomics?",
    question: "What does the man say about Dr. Evelyn Cho?",
    options: [
      "He has never heard her name before.",
      "He thinks she authored their Microeconomics textbook.",
      "He heard her bell ring during lecture.",
      "She is currently teaching his afternoon class."
    ],
    answerIndex: 1,
    explanation: "'Ring a bell' berarti terdengar familier; pria tersebut mengingat bahwa Dr. Cho menulis buku teks Mikroekonomi mereka.",
    grammarFocus: "Part A: Idiom (Ring a bell)",
    difficulty: "Mudah",
    mnemonicTip: "'Ring a bell' = terdengar familier / mengingatkan pada sesuatu."
  },
  {
    id: "tl-14",
    category: "toefl_listening",
    number: 14,
    audioScript: "Man: Excuse me, how many days can I borrow this reference manual? Woman: Reference volumes are for in-library use only, though you're welcome to scan the chapters you need at the kiosk over there.",
    question: "Where does this conversation most likely take place?",
    options: [
      "At a campus bookstore.",
      "Inside a university library.",
      "In a computer repair shop.",
      "At a student housing office."
    ],
    answerIndex: 1,
    explanation: "Kata kunci 'borrow', 'reference volumes', 'in-library use only', dan 'scan' secara jelas menunjukkan lokasi di perpustakaan universitas.",
    grammarFocus: "Part A: Implied Location",
    difficulty: "Mudah",
    mnemonicTip: "Kumpulkan kata petunjuk tempat (borrow, reference, kiosk) untuk soal 'Where does this conversation take place?'."
  },
  {
    id: "tl-15",
    category: "toefl_listening",
    number: 15,
    audioScript: "Woman: Should we skip the calibration step so we can finish the experiment before noon? Man: We can't afford to cut corners—one inaccurate reading would invalidate the whole dataset.",
    question: "What does the man mean?",
    options: [
      "They should take a shorter route back to the lab.",
      "They must not skip important steps just to save time.",
      "The calibration equipment is too expensive to use.",
      "The experiment has already produced invalid results."
    ],
    answerIndex: 1,
    explanation: "Idiom 'cut corners' berarti mengambil jalan pintas yang menurunkan kualitas/ketelitian. Pria itu menolak melakukannya.",
    grammarFocus: "Part A: Idiom (Cut corners)",
    difficulty: "Sedang",
    mnemonicTip: "'Cut corners' = asal-asalan / memangkas prosedur penting demi cepat atau murah."
  },
  {
    id: "tl-16",
    category: "toefl_listening",
    number: 16,
    audioScript: "Man: You look exhausted! Did you stay up late again? Woman: I had to pull an all-nighter to debug the robotics code before this morning's demonstration.",
    question: "Why is the woman tired?",
    options: [
      "She stayed awake all night fixing her code.",
      "She arrived too early for the demonstration.",
      "She spent the whole day building a robot.",
      "She forgot to save her computer files."
    ],
    answerIndex: 0,
    explanation: "Ungkapan kampus 'pull an all-nighter' berarti begadang semalam suntuk untuk menyelesaikan pekerjaan/belajar.",
    grammarFocus: "Part A: Campus Idiom (All-nighter)",
    difficulty: "Mudah",
    mnemonicTip: "'Pull an all-nighter' sangat sering muncul di TOEFL Listening = begadang semalaman."
  },
  {
    id: "tl-17",
    category: "toefl_listening",
    number: 17,
    audioScript: "Woman: I wish I had reserved a study room earlier this week. Man: Tell me about it—during finals week, every room gets booked within ten minutes.",
    question: "What does the woman imply?",
    options: [
      "She successfully booked a room for finals week.",
      "She regrets not reserving a study room sooner.",
      "She prefers studying in the hallway.",
      "The library no longer offers study rooms."
    ],
    answerIndex: 1,
    explanation: "Pola 'I wish I had + V3' menyatakan penyesalan atas hal yang tidak dilakukan di masa lalu (tidak memesan ruang belajar lebih awal).",
    grammarFocus: "Part A: Past Wish Implication",
    difficulty: "Sedang",
    mnemonicTip: "'I wish I had done X' selalu bermakna: dia TIDAK melakukan X dan menyesalinya."
  },
  {
    id: "tl-18",
    category: "toefl_listening",
    number: 18,
    audioScript: "Man: How did you hear about the new research grant? Woman: Totally out of the blue—my former advisor forwarded me the announcement yesterday.",
    question: "How did the woman learn about the grant?",
    options: [
      "She expected the announcement all month.",
      "She received the news unexpectedly from her former advisor.",
      "She read about it on a blue poster on campus.",
      "She applied for it before speaking to her advisor."
    ],
    answerIndex: 1,
    explanation: "Idiom 'out of the blue' berarti secara tiba-tiba atau tak terduga sama sekali.",
    grammarFocus: "Part A: Idiom (Out of the blue)",
    difficulty: "Mudah",
    mnemonicTip: "'Out of the blue' = mendadak / tidak terduga (abaikan makna literal warna biru)."
  },
  {
    id: "tl-19",
    category: "toefl_listening",
    number: 19,
    audioScript: "Woman: Neither Daniel nor I can figure out how to export the audio file from this software. Man: Let me take a quick look—I used that same program for my podcast last semester.",
    question: "What does the man offer to do?",
    options: [
      "Record a new podcast for the woman.",
      "Help them export the audio file.",
      "Install a different audio program.",
      "Ask Daniel to explain the software."
    ],
    answerIndex: 1,
    explanation: "Frasa 'Let me take a quick look' disertai pengalamannya memakai program yang sama menunjukkan ia menawarkan bantuan.",
    grammarFocus: "Part A: Offer of Assistance",
    difficulty: "Mudah",
    mnemonicTip: "'Let me take a look' = izinkan saya melihat/membantu memeriksanya."
  },
  {
    id: "tl-20",
    category: "toefl_listening",
    number: 20,
    audioScript: "Man: The shuttle bus usually arrives at the north gate every fifteen minutes, doesn't it? Woman: Normally yes, but construction on Elm Street has been slowing it down all week.",
    question: "What does the woman imply about the shuttle bus?",
    options: [
      "It is currently running behind its usual schedule.",
      "It has stopped serving the north gate permanently.",
      "It arrives faster now because of the new road.",
      "It only runs on Elm Street on weekends."
    ],
    answerIndex: 0,
    explanation: "Perbaikan jalan membuat bus melambat sepanjang minggu ('slowing it down'), artinya bus terlambat dari jadwal biasanya.",
    grammarFocus: "Part A: Implied Delay",
    difficulty: "Mudah",
    mnemonicTip: "'Slowing it down' = mengalami keterlambatan / berjalan lebih lambat dari biasa."
  },
  {
    id: "tl-21",
    category: "toefl_listening",
    number: 21,
    audioScript: "Woman: Are you sure you don't mind driving me to the train station at five in the morning? Man: Not at all—I'm an early riser anyway.",
    question: "What does the man mean?",
    options: [
      "He prefers not to wake up at five.",
      "He is happy to drive her because he wakes up early anyway.",
      "He will take the train with her in the morning.",
      "He thinks five o'clock is too late to leave."
    ],
    answerIndex: 1,
    explanation: "Jawaban 'Not at all' terhadap 'Do you mind...?' berarti 'Sama sekali tidak keberatan' (bersedia membantu).",
    grammarFocus: "Part A: Polite Negative Agreement (Do you mind?)",
    difficulty: "Mudah",
    mnemonicTip: "Hati-hati! 'Do you mind...?' dijawab 'Not at all / No problem' = BOLEH / BERSEDIA!"
  },
  {
    id: "tl-22",
    category: "toefl_listening",
    number: 22,
    audioScript: "Man: Have you seen the new cafeteria menu? They finally added more vegetarian options. Woman: It's about time!",
    question: "What does the woman mean?",
    options: [
      "She needs to check what time the cafeteria closes.",
      "She thinks the menu change should have happened much earlier.",
      "She does not have time to eat lunch today.",
      "She dislikes the new vegetarian dishes."
    ],
    answerIndex: 1,
    explanation: "Ungkapan 'It's about time!' bermakna 'Akhirnya! Seharusnya sudah dilakukan sejak lama.'",
    grammarFocus: "Part A: Idiom (It's about time)",
    difficulty: "Sedang",
    mnemonicTip: "'It's about time!' = sudah lama ditunggu-tunggu / akhirnya terjadi juga."
  },
  {
    id: "tl-23",
    category: "toefl_listening",
    number: 23,
    audioScript: "Woman: I heard Dr. Patel's seminar on urban ecology is almost impossible to get into. Man: Hardly—I registered ten minutes ago and there were still plenty of open seats.",
    question: "What does the man mean?",
    options: [
      "The seminar is very difficult to pass.",
      "It was actually easy to register because many seats remain.",
      "He barely got the last open seat.",
      "Dr. Patel canceled the urban ecology seminar."
    ],
    answerIndex: 1,
    explanation: "Kata 'Hardly' sebagai respons tunggal bermakna 'Sama sekali tidak / hampir tidak begitu', diperkuat fakta masih banyak kursi kosong.",
    grammarFocus: "Part A: Negative Adverb Response (Hardly)",
    difficulty: "Sedang",
    mnemonicTip: "'Hardly!' / 'Not really!' digunakan untuk membantah anggapan pembicara pertama."
  },
  {
    id: "tl-24",
    category: "toefl_listening",
    number: 24,
    audioScript: "Man: Can I drop off my lab notebook at your desk after class? Woman: Better yet, upload a PDF to the course portal so I can grade it on the train home.",
    question: "What does the woman want the man to do?",
    options: [
      "Leave the physical notebook on her desk.",
      "Submit a digital PDF version through the online portal.",
      "Meet her at the train station after class.",
      "Wait until next week to hand in the notebook."
    ],
    answerIndex: 1,
    explanation: "Frasa 'Better yet' mengajukan alternatif yang lebih disukai, yakni mengunggah PDF ke portal mata kuliah.",
    grammarFocus: "Part A: Preferred Alternative (Better yet)",
    difficulty: "Mudah",
    mnemonicTip: "'Better yet' = lebih baik lagi jika..."
  },
  {
    id: "tl-25",
    category: "toefl_listening",
    number: 25,
    audioScript: "Woman: Did you think Professor Grant's lecture on Renaissance painting was too fast? Man: No one could have explained those techniques any more clearly.",
    question: "What does the man think of Professor Grant's lecture?",
    options: [
      "It was extremely clear and well explained.",
      "Nobody in the room understood the techniques.",
      "The professor spoke far too quickly.",
      "Another instructor should teach the class."
    ],
    answerIndex: 0,
    explanation: "Pola 'No one + comparative (... more clearly)' bermakna superlatif: penjelasan profesor itu adalah yang PALING jelas.",
    grammarFocus: "Part A: Negative Comparative = Superlative",
    difficulty: "Tinggi",
    mnemonicTip: "'No one/Nothing could be more + Adj' selalu bermakna 'SANGAT + Adj' (pujian tertinggi)."
  },
  {
    id: "tl-26",
    category: "toefl_listening",
    number: 26,
    audioScript: "Man: Wait a second—didn't we agree to split the printing costs for the club flyers? Woman: Oh, that completely slipped my mind! Let me transfer my half right now.",
    question: "What does the woman mean?",
    options: [
      "She forgot about sharing the printing expenses.",
      "She already transferred her share yesterday.",
      "She disagrees with splitting the cost.",
      "She lost the club flyers on her way to class."
    ],
    answerIndex: 0,
    explanation: "Idiom 'slipped my mind' berarti terlupa begitu saja.",
    grammarFocus: "Part A: Idiom (Slip one's mind)",
    difficulty: "Mudah",
    mnemonicTip: "'It slipped my mind' = saya lupa!"
  },
  {
    id: "tl-27",
    category: "toefl_listening",
    number: 27,
    audioScript: "Woman: I thought the chemistry midterm had been postponed to next Wednesday. Man: Only the lab practical was moved—the written exam is still on Monday.",
    question: "What will happen on Monday?",
    options: [
      "Both the written exam and lab practical will take place.",
      "Students will take the written chemistry midterm.",
      "The chemistry midterm will be canceled.",
      "Only the lab practical will be held."
    ],
    answerIndex: 1,
    explanation: "Hanya ujian praktik lab yang digeser ke Rabu; ujian tertulis ('the written exam') tetap berlangsung hari Senin.",
    grammarFocus: "Part A: Contrast & Schedule Detail",
    difficulty: "Mudah",
    mnemonicTip: "Pisahkan dua jadwal berbeda yang disebut dalam kalimat kontras."
  },
  {
    id: "tl-28",
    category: "toefl_listening",
    number: 28,
    audioScript: "Man: Your bicycle tire looks completely flat. Woman: No wonder it felt so heavy pedaling up the hill this morning!",
    question: "What does the woman mean?",
    options: [
      "She is surprised the hill was so steep.",
      "Now she understands why riding uphill was so hard.",
      "She already knew the tire was flat before leaving home.",
      "She plans to buy a lighter bicycle."
    ],
    answerIndex: 1,
    explanation: "Ungkapan 'No wonder...' bermakna 'Pantas saja...' (baru menyadari penyebab kejadian sebelumnya).",
    grammarFocus: "Part A: Expression (No wonder)",
    difficulty: "Mudah",
    mnemonicTip: "'No wonder...' = pantas saja / tidak heran!"
  },
  {
    id: "tl-29",
    category: "toefl_listening",
    number: 29,
    audioScript: "Woman: Should I ask the registrar to sign this transfer credit form? Man: Actually, you'll need the department chair's signature before the registrar will even look at it.",
    question: "What must the woman do first?",
    options: [
      "Submit the unsigned form to the registrar.",
      "Get the department chair to sign the form.",
      "Retake the course in another department.",
      "Wait for the registrar to call her."
    ],
    answerIndex: 1,
    explanation: "Kata 'before' menunjukkan urutan wajib: tanda tangan ketua jurusan ('department chair') harus diperoleh terlebih dahulu sebelum ke registrar.",
    grammarFocus: "Part A: Sequence of Actions",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan urutan waktu dengan kata 'before' dan 'first'."
  },
  {
    id: "tl-30",
    category: "toefl_listening",
    number: 30,
    audioScript: "Man: Have you had a chance to read the feedback on our group presentation? Woman: Just the summary—I haven't gone through the detailed rubric yet.",
    question: "What has the woman read so far?",
    options: [
      "The entire detailed grading rubric.",
      "Only the summary portion of the feedback.",
      "Neither the summary nor the rubric.",
      "Another group's presentation slides."
    ],
    answerIndex: 1,
    explanation: "Ia baru membaca ringkasannya saja ('Just the summary') dan belum menelaah rubrik detail ('gone through').",
    grammarFocus: "Part A: Phrasal Verb (Go through)",
    difficulty: "Mudah",
    mnemonicTip: "'Go through' = memeriksa/membaca secara teliti."
  },

  // =====================================================================
  // PART B: EXTENDED CONVERSATIONS (8 SOAL UNIK: tl-31 s.d. tl-38)
  // =====================================================================
  {
    id: "tl-31",
    category: "toefl_listening",
    number: 31,
    audioScript: CONV_1_SCRIPT,
    question: "Why does the student visit Professor Lin?",
    options: [
      "To drop his General Chemistry class.",
      "To check requirements for adding an Environmental Engineering minor.",
      "To complain about a scheduling conflict with his lab.",
      "To request a grade review on his transcript."
    ],
    answerIndex: 1,
    explanation: "Di awal percakapan mahasiswa menyatakan: 'I'm thinking about adding a minor in Environmental Engineering, and I wanted to check whether my general chemistry credits count...'",
    grammarFocus: "Part B: Extended Conversation 1 (Main Purpose)",
    difficulty: "Mudah",
    mnemonicTip: "Tujuan utama percakapan Part B hampir selalu disampaikan pada 2 kalimat pertama."
  },
  {
    id: "tl-32",
    category: "toefl_listening",
    number: 32,
    audioScript: CONV_1_SCRIPT,
    question: "Which course must the student complete before taking the water-treatment lab?",
    options: [
      "General Chemistry 101",
      "Calculus Seminar",
      "Fluid Mechanics",
      "Environmental Policy"
    ],
    answerIndex: 2,
    explanation: "Profesor Lin menjelaskan bahwa prasyarat wajib sebelum water-treatment lab di musim semi adalah Fluid Mechanics.",
    grammarFocus: "Part B: Extended Conversation 1 (Prerequisite Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Catat nama mata kuliah dan syarat urutannya saat mendengarkan percakapan akademik."
  },
  {
    id: "tl-33",
    category: "toefl_listening",
    number: 33,
    audioScript: CONV_1_SCRIPT,
    question: "How can the student avoid a schedule conflict with his calculus seminar?",
    options: [
      "By taking Fluid Mechanics online during the summer.",
      "By enrolling in the two o'clock afternoon lecture section.",
      "By postponing the calculus seminar until next year.",
      "By auditing the morning lecture instead of registering."
    ],
    answerIndex: 1,
    explanation: "Penasihat akademik menyebut ada kelas Fluid Mechanics pukul 2 siang yang membuat jadwal paginya tetap kosong.",
    grammarFocus: "Part B: Extended Conversation 1 (Solution Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan solusi jadwal (morning vs afternoon section)."
  },
  {
    id: "tl-34",
    category: "toefl_listening",
    number: 34,
    audioScript: CONV_1_SCRIPT,
    question: "What does Professor Lin remind the student to do before Friday?",
    options: [
      "Pay an extra laboratory fee.",
      "Submit the minor declaration form to the registrar.",
      "Speak with the Fluid Mechanics instructor.",
      "Print an official copy of his transcript."
    ],
    answerIndex: 1,
    explanation: "Di akhir percakapan, profesor mengingatkan agar formulir pengajuan minor diserahkan ke registrar sebelum hari Jumat agar bisa ikut early enrollment.",
    grammarFocus: "Part B: Extended Conversation 1 (Action Item)",
    difficulty: "Mudah",
    mnemonicTip: "Kalimat terakhir Part B sering menyimpan syarat tenggat waktu (deadline)."
  },
  {
    id: "tl-35",
    category: "toefl_listening",
    number: 35,
    audioScript: CONV_2_SCRIPT,
    question: "What is the student trying to obtain for his senior thesis?",
    options: [
      "Modern shipping regulations.",
      "Nineteenth-century coastal trade maps and original journals.",
      "A permit to visit the off-site storage building.",
      "Digital photographs of the campus library."
    ],
    answerIndex: 1,
    explanation: "Mahasiswa sedang meneliti peta perdagangan pesisir abad ke-19 dan jurnal aslinya yang tersimpan di fasilitas penyimpanan luar kampus.",
    grammarFocus: "Part B: Extended Conversation 2 (Topic Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Identifikasi objek utama yang dicari mahasiswa pada kalimat pembuka."
  },
  {
    id: "tl-36",
    category: "toefl_listening",
    number: 36,
    audioScript: CONV_2_SCRIPT,
    question: "How often are items delivered from the annex storage facility?",
    options: [
      "Every morning.",
      "Once a week on Fridays.",
      "Twice a week on Tuesdays and Thursdays.",
      "Only at the beginning of each semester."
    ],
    answerIndex: 2,
    explanation: "Pustakawan menyebutkan pengiriman dari annex storage dilakukan dua kali seminggu, yakni hari Selasa dan Kamis.",
    grammarFocus: "Part B: Extended Conversation 2 (Frequency Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Catat frekuensi dan hari pengiriman (twice a week: Tuesdays and Thursdays)."
  },
  {
    id: "tl-37",
    category: "toefl_listening",
    number: 37,
    audioScript: CONV_2_SCRIPT,
    question: "Why can the student NOT borrow the journals overnight?",
    options: [
      "Another student has already reserved them.",
      "Fragile archival volumes must remain inside the reading room.",
      "His student library card has expired.",
      "The journals are currently being repaired."
    ],
    answerIndex: 1,
    explanation: "Pustakawan menjelaskan bahwa dokumen arsip yang rapuh ('fragile archival volumes') dilarang keluar dari ruang baca Special Collections.",
    grammarFocus: "Part B: Extended Conversation 2 (Policy Reason)",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan alasan larangan yang diucapkan staf kampus."
  },
  {
    id: "tl-38",
    category: "toefl_listening",
    number: 38,
    audioScript: CONV_2_SCRIPT,
    question: "What benefit do senior thesis students receive for document scanning?",
    options: [
      "Unlimited free color photocopies.",
      "Up to thirty free high-resolution scanned pages per semester.",
      "Priority overnight checkout privileges.",
      "A dedicated personal scanner in the reading room."
    ],
    answerIndex: 1,
    explanation: "Mahasiswa pascasarjana dan skripsi tingkat akhir mendapat fasilitas hingga 30 halaman pindaian resolusi tinggi gratis per semester.",
    grammarFocus: "Part B: Extended Conversation 2 (Specific Benefit)",
    difficulty: "Sedang",
    mnemonicTip: "Angka spesifik (thirty free pages per semester) hampir selalu ditanyakan di Part B."
  },

  // =====================================================================
  // PART C: ACADEMIC TALKS / MINI-LECTURES (12 SOAL UNIK: tl-39 s.d. tl-50)
  // =====================================================================
  {
    id: "tl-39",
    category: "toefl_listening",
    number: 39,
    audioScript: TALK_1_SCRIPT,
    question: "What is the main topic of the talk?",
    options: [
      "How submarine technology evolved during the 1970s.",
      "How deep-sea ecosystems survive without sunlight through chemosynthesis.",
      "Why photosynthesis stops working in cold coastal waters.",
      "The migration patterns of deep-ocean fish near the Galapagos."
    ],
    answerIndex: 1,
    explanation: "Kuliah singkat ini membahas penemuan ekosistem ventilasi hidrotermal laut dalam yang bertahan tanpa cahaya matahari melalui kemosintesis.",
    grammarFocus: "Part C: Academic Talk 1 (Main Idea)",
    difficulty: "Mudah",
    mnemonicTip: "Ide pokok Part C menggabungkan gagasan pembuka dan inti penjelasannya."
  },
  {
    id: "tl-40",
    category: "toefl_listening",
    number: 40,
    audioScript: TALK_1_SCRIPT,
    question: "What long-held biological assumption was overturned in 1977?",
    options: [
      "That volcanic activity does not occur on the ocean floor.",
      "That all complex food webs depend ultimately on sunlight and photosynthesis.",
      "That bacteria cannot survive in saltwater environments.",
      "That tube worms only inhabit shallow coral reefs."
    ],
    answerIndex: 1,
    explanation: "Dosen menjelaskan bahwa selama puluhan tahun biolog mengira semua jaring makanan kompleks bergantung pada sinar matahari dan fotosintesis.",
    grammarFocus: "Part C: Academic Talk 1 (Historical Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan kalimat 'assumed that...' dan 'was overturned in 1977'."
  },
  {
    id: "tl-41",
    category: "toefl_listening",
    number: 41,
    audioScript: TALK_1_SCRIPT,
    question: "What substance do vent bacteria convert into organic nutrients?",
    options: [
      "Dissolved carbon dioxide from surface waves.",
      "Hydrogen sulfide from superheated volcanic water.",
      "Liquid nitrogen trapped in ocean sediment.",
      "Calcium carbonate from sunken shells."
    ],
    answerIndex: 1,
    explanation: "Bakteri kemosintesis mengubah hidrogen sulfida ('hydrogen sulfide') dari air vulkanik superpanas menjadi nutrien organik.",
    grammarFocus: "Part C: Academic Talk 1 (Scientific Process)",
    difficulty: "Sedang",
    mnemonicTip: "Dalam kuliah sains Part C, catat bahan baku + proses + hasilnya."
  },
  {
    id: "tl-42",
    category: "toefl_listening",
    number: 42,
    audioScript: TALK_1_SCRIPT,
    question: "How do giant tube worms obtain nourishment despite lacking a mouth and digestive tract?",
    options: [
      "By absorbing sunlight during seasonal migrations to the surface.",
      "By hosting symbiotic chemosynthetic bacteria inside internal organs.",
      "By filtering dead plankton falling from shallow waters.",
      "By consuming smaller crustaceans through their skin."
    ],
    answerIndex: 1,
    explanation: "Cacing tabung raksasa menampung miliaran bakteri kemosintesis di organ internalnya dalam simbiosis mutualisme.",
    grammarFocus: "Part C: Academic Talk 1 (Biological Mechanism)",
    difficulty: "Sedang",
    mnemonicTip: "Dengarkan hubungan sebab-akibat: tidak punya mulut ➔ mengandalkan bakteri simbiosis."
  },
  {
    id: "tl-43",
    category: "toefl_listening",
    number: 43,
    audioScript: TALK_2_SCRIPT,
    question: "What is the primary purpose of a badgir?",
    options: [
      "To store rainwater collected during desert storms.",
      "To passively cool buildings by capturing and channeling prevailing breezes.",
      "To vent smoke from clay-brick pottery kilns.",
      "To generate mechanical power for grinding grain."
    ],
    answerIndex: 1,
    explanation: "Badgir (windcatcher) adalah menara pendingin pasif tradisional di Iran yang menangkap angin lebih sejuk di atas atap dan mengalirkannya ke dalam rumah.",
    grammarFocus: "Part C: Academic Talk 2 (Main Purpose)",
    difficulty: "Mudah",
    mnemonicTip: "Definisi istilah asing ('known as badgirs, or windcatchers') hampir selalu menjadi soal utama."
  },
  {
    id: "tl-44",
    category: "toefl_listening",
    number: 44,
    audioScript: TALK_2_SCRIPT,
    question: "What role does a qanat play in the cooling system described by the lecturer?",
    options: [
      "It provides an underground water channel that cools the air through evaporation.",
      "It serves as a rooftop solar shield made of baked clay.",
      "It acts as a wooden valve to block sandstorms.",
      "It pumps heated air back out through the basement."
    ],
    answerIndex: 0,
    explanation: "Udara kering yang turun diarahkan melewati kanal air bawah tanah (qanat) sehingga penguapan menyerap panas dan mendinginkan udara.",
    grammarFocus: "Part C: Academic Talk 2 (Component Function)",
    difficulty: "Sedang",
    mnemonicTip: "Hubungkan istilah teknis kedua ('qanat') dengan fungsinya ('underground water canal' ➔ evaporation)."
  },
  {
    id: "tl-45",
    category: "toefl_listening",
    number: 45,
    audioScript: TALK_2_SCRIPT,
    question: "By how much can the windcatcher-and-qanat system lower indoor temperatures?",
    options: [
      "By up to three degrees Celsius.",
      "By up to twelve degrees Celsius.",
      "By exactly twenty degrees Celsius.",
      "Only during nighttime winter winds."
    ],
    answerIndex: 1,
    explanation: "Dosen menyebut penguapan di atas qanat mampu menurunkan suhu dalam ruangan hingga 12 derajat Celsius tanpa listrik.",
    grammarFocus: "Part C: Academic Talk 2 (Quantitative Detail)",
    difficulty: "Mudah",
    mnemonicTip: "Catat angka pengukuran (twelve degrees Celsius) saat mendengarkan kuliah."
  },
  {
    id: "tl-46",
    category: "toefl_listening",
    number: 46,
    audioScript: TALK_2_SCRIPT,
    question: "Why do contemporary sustainable architects study ancient windcatchers?",
    options: [
      "To preserve historic brick-making recipes.",
      "To reduce cooling energy demands in modern zero-energy buildings.",
      "To replace underground plumbing networks in cities.",
      "To design taller residential skyscrapers."
    ],
    answerIndex: 1,
    explanation: "Di kalimat akhir, dosen menjelaskan arsitek berkelanjutan modern mempelajari aerodinamika windcatcher untuk mengurangi beban energi pendinginan gedung modern.",
    grammarFocus: "Part C: Academic Talk 2 (Modern Application)",
    difficulty: "Mudah",
    mnemonicTip: "Kalimat penutup kuliah Part C sering menanyakan relevansi modern dari topik."
  },
  {
    id: "tl-47",
    category: "toefl_listening",
    number: 47,
    audioScript: TALK_3_SCRIPT,
    question: "What does the term 'massed practice' refer to in the talk?",
    options: [
      "Studying in large groups inside a lecture hall.",
      "Cramming a large amount of material right before an exam.",
      "Reviewing notes across several weeks.",
      "Testing memory using physical flashcards."
    ],
    answerIndex: 1,
    explanation: "Dosen mendefinisikan 'cramming for an exam the night before' sebagai 'massed practice'.",
    grammarFocus: "Part C: Academic Talk 3 (Term Definition)",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan sinyal definisi: 'a strategy cognitive psychologists call...'."
  },
  {
    id: "tl-48",
    category: "toefl_listening",
    number: 48,
    audioScript: TALK_3_SCRIPT,
    question: "According to memory experiments, what happens within a week after cramming?",
    options: [
      "Long-term retention becomes permanently locked in.",
      "Retention drops sharply despite decent next-day quiz scores.",
      "Students recall more details than they did the next morning.",
      "Neural pathways grow stronger without further review."
    ],
    answerIndex: 1,
    explanation: "Meski nilai kuis keesokan harinya cukup baik, eksperimen menunjukkan daya ingat dari cramming anjlok drastis ('collapses') dalam seminggu.",
    grammarFocus: "Part C: Academic Talk 3 (Experimental Finding)",
    difficulty: "Mudah",
    mnemonicTip: "Catat hasil kontras: immediate quiz (decent) vs within a week (collapses)."
  },
  {
    id: "tl-49",
    category: "toefl_listening",
    number: 49,
    audioScript: TALK_3_SCRIPT,
    question: "Why does distributed practice strengthen long-term memory?",
    options: [
      "It doubles the total number of hours spent reading.",
      "Effortful retrieval after a slight delay reinforces neural pathways.",
      "It prevents learners from ever forgetting a single detail.",
      "It eliminates the need to take practice quizzes."
    ],
    answerIndex: 1,
    explanation: "Ketika otak harus berusaha mengingat kembali materi setelah jeda singkat ('effortful retrieval'), jalur saraf memori justru makin kuat.",
    grammarFocus: "Part C: Academic Talk 3 (Causal Mechanism)",
    difficulty: "Sedang",
    mnemonicTip: "Fokus pada mekanisme 'mengapa' (effortful retrieval strengthens neural pathways)."
  },
  {
    id: "tl-50",
    category: "toefl_listening",
    number: 50,
    audioScript: TALK_3_SCRIPT,
    question: "What counterintuitive conclusion does the lecturer emphasize at the end of the talk?",
    options: [
      "Sleeping less improves recall during finals week.",
      "Forgetting a little between sessions actually aids durable memory consolidation.",
      "Long uninterrupted sessions are superior for complex subjects.",
      "Short study sessions only help with foreign vocabulary."
    ],
    answerIndex: 1,
    explanation: "Kalimat penutup menegaskan: 'forgetting a little between study sessions actually helps consolidate durable long-term memory.'",
    grammarFocus: "Part C: Academic Talk 3 (Main Conclusion)",
    difficulty: "Sedang",
    mnemonicTip: "Frasa penutup 'In short, ...' selalu merangkum simpulan utama pembicara."
  }
];

export const toeflListeningQuestions: QuizQuestion[] = balanceQuizOptions(rawToeflListeningQuestions);
