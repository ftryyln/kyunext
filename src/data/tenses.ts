import { TenseItem } from '@/types/tense';

export const tensesData: TenseItem[] = [
  {
    id: "simple-present",
    name: "Simple Present",
    time: "Present",
    event: "Simple",
    priority: true,
    priorityRank: 1,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + V1 (+ s/es)",
    formulaNeg: "S + do/does + not + V1",
    formulaQue: "Do/Does + S + V1?",
    nominalPos: "S + am/is/are + ANA",
    nominalNeg: "S + am/is/are + not + ANA",
    nominalQue: "Am/Is/Are + S + ANA?",
    function: "Mengekspresikan rutinitas harian, kebiasaan berulang, dan fakta ilmiah abadi.",
    memoryHook: "Pikirkan 'Jadwal Quest Harian' yang berulang tanpa henti. Ingat: Dia (He/She/It) butuh buff huruf S (tambah s/es)!",
    formulaBreakdown: {
      timeComponent: "Present = Bentuk kata kerja V1 / to be (am/is/are)",
      eventComponent: "Simple = Tidak butuh kata bantu kompleks, langsung kata kerja dasar",
      resultLogic: "V1 murni (I/You/They/We) atau V1 + s/es (He/She/It)"
    },
    exampleVerbal: {
      en: "He studies English every single night.",
      id: "Dia belajar bahasa Inggris setiap malam."
    },
    exampleNominal: {
      en: "She is a diligent government officer.",
      id: "Dia adalah seorang pegawai negeri yang rajin."
    },
    timeMarkers: ["every day", "usually", "always", "often", "seldom", "routinely", "never"],
    commonTrap: "Orang Indonesia sering bilang 'She study English' (lupa -s) atau 'He is go to office' (is bertemu V1 secara harfiah).",
    proTip: "Jika subjeknya orang ketiga tunggal (He, She, It, Budi), kata kerjanya wajib diakhiri -s atau -es."
  },
  {
    id: "present-continuous",
    name: "Present Continuous",
    time: "Present",
    event: "Continuous",
    priority: true,
    priorityRank: 2,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + am/is/are + V-ing",
    formulaNeg: "S + am/is/are + not + V-ing",
    formulaQue: "Am/Is/Are + S + V-ing?",
    nominalPos: "S + am/is/are + being + ANA",
    nominalNeg: "S + am/is/are + not + being + ANA",
    nominalQue: "Am/Is/Are + S + being + ANA?",
    function: "Menyatakan aktivitas yang sedang terjadi detik ini atau rencana pasti dalam waktu dekat.",
    memoryHook: "Kata kuncinya '-ING' = sedang berlangsung (Casting Spell). Ingat: -ing tidak bisa berdiri sendiri, harus dipayungi 'to be' (am/is/are)!",
    formulaBreakdown: {
      timeComponent: "Present = am / is / are",
      eventComponent: "Continuous = be + V-ing",
      resultLogic: "am/is/are + Verb-ing"
    },
    exampleVerbal: {
      en: "I am preparing the official presentation right now.",
      id: "Saya sedang menyiapkan presentasi resmi saat ini juga."
    },
    exampleNominal: {
      en: "He is being very patient with the new applicants.",
      id: "Dia sedang bersikap sangat sabar menghadapi para pelamar baru."
    },
    timeMarkers: ["now", "right now", "at the moment", "currently", "Listen!", "Look!"],
    commonTrap: "Menghilangkan to be seperti 'I cooking' atau memasang -ing pada kata kerja perasaan: 'I am loving you' (salah).",
    proTip: "Stative verbs (know, believe, understand, love, want) pantang memakai Continuous."
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    time: "Present",
    event: "Perfect",
    priority: true,
    priorityRank: 3,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + have/has + V3",
    formulaNeg: "S + have/has + not + V3",
    formulaQue: "Have/Has + S + V3?",
    nominalPos: "S + have/has + been + ANA",
    nominalNeg: "S + have/has + not + been + ANA",
    nominalQue: "Have/Has + S + been + ANA?",
    function: "Aksi sudah tuntas di masa lalu tetapi dampaknya atau bukti hasilnya masih eksis dan penting saat ini.",
    memoryHook: "Perfect = 'QUEST SELESAI & LOOT MASIH ADA SEKARANG'. Jangan sebut tanggal/jam masa lalu!",
    formulaBreakdown: {
      timeComponent: "Present = have / has",
      eventComponent: "Perfect = kata kerja V3 (Past Participle)",
      resultLogic: "have/has + V3"
    },
    exampleVerbal: {
      en: "The Ministry has approved the budget proposal.",
      id: "Kementerian telah menyetujui proposal anggaran tersebut (sekarang siap dicairkan)."
    },
    exampleNominal: {
      en: "They have been in Bali for three weeks.",
      id: "Mereka sudah berada di Bali selama tiga minggu (dan sekarang masih di sana)."
    },
    timeMarkers: ["already", "just", "yet", "ever", "never", "since 2020", "for 5 years", "so far"],
    commonTrap: "Menggabungkan Present Perfect dengan waktu lampau spesifik: 'I have met him yesterday' (SALAH BESAR!).",
    proTip: "Jika ada waktu spesifik (yesterday, last year, two days ago), otomatis turunkan ke Simple Past (V2)."
  },
  {
    id: "present-perfect-continuous",
    name: "Present Perfect Continuous",
    time: "Present",
    event: "Perfect Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + have/has + been + V-ing",
    formulaNeg: "S + have/has + not + been + V-ing",
    formulaQue: "Have/Has + S + been + V-ing?",
    nominalPos: "S + have/has + been + being + ANA",
    nominalNeg: "S + have/has + not + been + being + ANA",
    nominalQue: "Have/Has + S + been + being + ANA?",
    function: "Aksi dimulai di masa lalu dan masih terus berjalan tanpa jeda sampai detik ini, menekankan lamanya durasi.",
    memoryHook: "Bayangkan karakter sedang grinding dungeon maraton: sudah mulai sejak tadi (have been) dan masih terus bertarung sekarang (-ing)!",
    formulaBreakdown: {
      timeComponent: "Present = have/has",
      eventComponent: "Perfect Continuous = been + V-ing",
      resultLogic: "have/has + been + V-ing"
    },
    exampleVerbal: {
      en: "She has been studying the TOEFL material for four hours straight.",
      id: "Dia sudah dan masih terus belajar materi TOEFL selama 4 jam tanpa henti."
    },
    exampleNominal: {
      en: "The officers have been being active in public counseling all morning.",
      id: "Para petugas telah bersikap aktif dalam penyuluhan masyarakat sepanjang pagi ini."
    },
    timeMarkers: ["for hours", "since 7 AM", "all day", "the whole week", "lately"],
    commonTrap: "Sering tertukar dengan Present Continuous; jika ada durasi 'for' atau 'since', gunakan bentuk Perfect Continuous.",
    proTip: "Gunakan saat Anda ingin menonjolkan lamanya proses grinding suatu hal."
  },
  {
    id: "simple-past",
    name: "Simple Past",
    time: "Past",
    event: "Simple",
    priority: true,
    priorityRank: 4,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + V2",
    formulaNeg: "S + did + not + V1",
    formulaQue: "Did + S + V1?",
    nominalPos: "S + was/were + ANA",
    nominalNeg: "S + was/were + not + ANA",
    nominalQue: "Was/Were + S + ANA?",
    function: "Kejadian yang sudah tuntas sempurna di masa lalu pada titik waktu tertentu dan tidak berlanjut lagi.",
    memoryHook: "Hukum V1 Murni: 'Begitu ada DID / DID NOT, kata kerja V2 langsung KEMBALI GUNDUL ke V1!'",
    formulaBreakdown: {
      timeComponent: "Past = Bentuk lampau V2 atau was/were",
      eventComponent: "Simple = Mandiri tanpa auxiliary berantai",
      resultLogic: "V2 pada positif, did + V1 pada negatif/tanya"
    },
    exampleVerbal: {
      en: "The candidate submitted the CPNS application yesterday.",
      id: "Pelamar tersebut menyerahkan berkas CPNS kemarin."
    },
    exampleNominal: {
      en: "The participants were enthusiastic during the preliminary test.",
      id: "Para peserta sangat antusias selama tes pendahuluan kemarin."
    },
    timeMarkers: ["yesterday", "last night", "two days ago", "in 1945", "this morning (yang sudah lewat)"],
    commonTrap: "Kesalahan nomor 1 di Indonesia: 'I didn't went' atau 'Did you bought?'. Setelah 'did', WAJIB V1!",
    proTip: "Ciri paling mutlak adalah penanda waktu yang sudah mati/berlalu."
  },
  {
    id: "past-continuous",
    name: "Past Continuous",
    time: "Past",
    event: "Continuous",
    priority: true,
    priorityRank: 5,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + was/were + V-ing",
    formulaNeg: "S + was/were + not + V-ing",
    formulaQue: "Was/Were + S + V-ing?",
    nominalPos: "S + was/were + being + ANA",
    nominalNeg: "S + was/were + not + being + ANA",
    nominalQue: "Was/Were + S + being + ANA?",
    function: "Aksi yang SEDANG berlangsung di masa lampau ketika tiba-tiba disela oleh aksi lain (Simple Past).",
    memoryHook: "Skenario Game: Sedang jalan santai (was walking), tiba-tiba diserang monster musuh (monster attacked)! Long action + Short interrupt.",
    formulaBreakdown: {
      timeComponent: "Past = was / were",
      eventComponent: "Continuous = be + V-ing",
      resultLogic: "was/were + V-ing"
    },
    exampleVerbal: {
      en: "The auditor was reviewing the budget when the electricity went out.",
      id: "Auditor sedang memeriksa anggaran ketika tiba-tiba listrik padam."
    },
    exampleNominal: {
      en: "He was being very cooperative while we were interrogating the witness.",
      id: "Dia bersikap sangat kooperatif saat kami menginterogasi saksi."
    },
    timeMarkers: ["when + Simple Past", "while + Past Continuous", "at 8 PM yesterday", "all evening yesterday"],
    commonTrap: "Tertukar meletakkan 'when' dan 'while': Biasanya 'While' + Continuous, sedangkan 'When' + Simple Past.",
    proTip: "Formula ampuh: While S + was/were + V-ing, S + V2."
  },
  {
    id: "past-perfect",
    name: "Past Perfect",
    time: "Past",
    event: "Perfect",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + had + V3",
    formulaNeg: "S + had + not + V3",
    formulaQue: "Had + S + V3?",
    nominalPos: "S + had + been + ANA",
    nominalNeg: "S + had + not + been + ANA",
    nominalQue: "Had + S + been + ANA?",
    function: "Menjelaskan mana dari 2 kejadian di masa lalu yang terjadi LEBIH DULU (Kakek buyut kejadian lampau).",
    memoryHook: "Si 'Mbah-nya Lampau'. Di antara dua hal yang sudah lewat, yang paling purba wajib diberi 'HAD + V3'!",
    formulaBreakdown: {
      timeComponent: "Past = had",
      eventComponent: "Perfect = V3",
      resultLogic: "had + V3"
    },
    exampleVerbal: {
      en: "The exam had already started before we arrived at the venue.",
      id: "Ujian sudah dimulai lebih dulu sebelum kami tiba di lokasi."
    },
    exampleNominal: {
      en: "The room had been completely sanitized before the Governor inspected it.",
      id: "Ruangan itu sudah disterilkan secara total sebelum Gubernur memeriksanya."
    },
    timeMarkers: ["before + Simple Past", "after + Past Perfect", "by the time + Simple Past", "already"],
    commonTrap: "Menggunakan Past Perfect sendirian tanpa ada referensi kejadian lampau pembandingnya.",
    proTip: "Urutan waktu: Kejadian 1 = Had + V3 (Past Perfect), Kejadian 2 = V2 (Simple Past)."
  },
  {
    id: "past-perfect-continuous",
    name: "Past Perfect Continuous",
    time: "Past",
    event: "Perfect Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + had + been + V-ing",
    formulaNeg: "S + had + not + been + V-ing",
    formulaQue: "Had + S + been + V-ing?",
    nominalPos: "S + had + been + being + ANA",
    nominalNeg: "S + had + not + been + being + ANA",
    nominalQue: "Had + S + been + being + ANA?",
    function: "Aksi yang berlangsung dalam durasi tertentu di masa lalu hingga titik kejadian lampau lainnya terjadi.",
    memoryHook: "Sudah jalan berjam-jam di masa lampau (had been V-ing) sampai akhirnya kejadian kedua menghentikannya.",
    formulaBreakdown: {
      timeComponent: "Past = had",
      eventComponent: "Perfect Continuous = been + V-ing",
      resultLogic: "had + been + V-ing"
    },
    exampleVerbal: {
      en: "The analysts had been debating for two hours before they finally signed the agreement.",
      id: "Para analis telah berdebat selama 2 jam sebelum mereka akhirnya menandatangani perjanjian."
    },
    exampleNominal: {
      en: "She had been being optimistic until the final announcement was released.",
      id: "Dia telah bersikap optimis sampai pengumuman akhir dirilis."
    },
    timeMarkers: ["for ... before + Simple Past", "by the time"],
    commonTrap: "Jarang keluar di percakapan sehari-hari, namun sering muncul di bacaan naratif novel / teks TOEFL bagian Reading.",
    proTip: "Selalu cari kombinasi kata 'for (durasi)' diikuti oleh kata sambung 'before / when (V2)'."
  },
  {
    id: "simple-future",
    name: "Simple Future",
    time: "Future",
    event: "Simple",
    priority: true,
    priorityRank: 6,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + will/shall + V1",
    formulaNeg: "S + will/shall + not + V1",
    formulaQue: "Will/Shall + S + V1?",
    nominalPos: "S + will/shall + be + ANA",
    nominalNeg: "S + will/shall + not + be + ANA",
    nominalQue: "Will/Shall + S + be + ANA?",
    function: "Keputusan spontan saat itu juga, prediksi masa depan, atau janji.",
    memoryHook: "Modal 'WILL' selalu menuntut kesucian kata kerja: 'WILL + V1 murni' tanpa -s, -ed, atau -ing!",
    formulaBreakdown: {
      timeComponent: "Future = will / shall",
      eventComponent: "Simple = V1 murni",
      resultLogic: "will/shall + V1 (atau will be + ANA)"
    },
    exampleVerbal: {
      en: "The agency will announce the official cut-off score next week.",
      id: "Badan tersebut akan mengumumkan nilai ambang batas resmi minggu depan."
    },
    exampleNominal: {
      en: "The meeting will be highly productive tomorrow.",
      id: "Pertemuan tersebut akan sangat produktif besok."
    },
    timeMarkers: ["tomorrow", "next week", "in 2030", "later", "soon", "I think", "I hope"],
    commonTrap: "Bicara 'will to go' atau 'will goes' (salah). Setelah will, hilangkan 'to' dan jangan tambah akhiran apapun.",
    proTip: "Bandingkan: 'will' = spontan/prediksi opini, 'be going to' = rencana matang atau ada tanda visual nyata."
  },
  {
    id: "future-continuous",
    name: "Future Continuous",
    time: "Future",
    event: "Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + will/shall + be + V-ing",
    formulaNeg: "S + will/shall + not + be + V-ing",
    formulaQue: "Will/Shall + S + be + V-ing?",
    nominalPos: "S + will/shall + be + being + ANA",
    nominalNeg: "S + will/shall + not + be + being + ANA",
    nominalQue: "Will/Shall + S + be + being + ANA?",
    function: "Aksi yang AKAN SEDANG berlangsung pada jam / titik waktu tertentu di masa depan.",
    memoryHook: "Bayangkan jadwal raid: 'Besok jam 8 malam jangan ajak ngobrol, aku bakal LAGI raid boss (will be fighting)!'",
    formulaBreakdown: {
      timeComponent: "Future = will/shall",
      eventComponent: "Continuous = be + V-ing",
      resultLogic: "will/shall + be + V-ing"
    },
    exampleVerbal: {
      en: "At this exact time tomorrow, we will be flying to Tokyo.",
      id: "Pada jam persis seperti ini besok, kami akan sedang terbang menuju Tokyo."
    },
    exampleNominal: {
      en: "She will be being ready when the chief calls.",
      id: "Dia akan sedang bersiap-siap ketika sang ketua memanggil."
    },
    timeMarkers: ["at 8 PM tomorrow", "at this time next week", "this time tomorrow"],
    commonTrap: "Lupa kata 'be': 'I will watching' (salah). Wajib pasang 'be' setelah modal 'will'!",
    proTip: "Kuncinya ada pada 'Jam Spesifik' di masa depan."
  },
  {
    id: "future-perfect",
    name: "Future Perfect",
    time: "Future",
    event: "Perfect",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + will/shall + have + V3",
    formulaNeg: "S + will/shall + not + have + V3",
    formulaQue: "Will/Shall + S + have + V3?",
    nominalPos: "S + will/shall + have + been + ANA",
    nominalNeg: "S + will/shall + not + have + been + ANA",
    nominalQue: "Will/Shall + S + have + been + ANA?",
    function: "Target atau pencapaian yang diproyeksikan AKAN SUDAH SELESAI sebelum suatu tenggat waktu di masa depan.",
    memoryHook: "Kata kuncinya: 'BY THE TIME / BY NEXT MONTH' (Menjelang / Sebelum). Target quest sudah beres duluan di masa depan!",
    formulaBreakdown: {
      timeComponent: "Future = will/shall",
      eventComponent: "Perfect = have + V3",
      resultLogic: "will have + V3"
    },
    exampleVerbal: {
      en: "By next December, I will have completed my master's degree.",
      id: "Menjelang Desember depan, saya akan telah menyelesaikan gelar magister saya."
    },
    exampleNominal: {
      en: "They will have been in the new office by next Monday.",
      id: "Mereka akan sudah berada di kantor baru sebelum hari Senin depan."
    },
    timeMarkers: ["by next year", "by 2030", "by the time + Simple Present", "before tomorrow"],
    commonTrap: "Menggunakan 'has' setelah will untuk subjek tunggal: 'He will has finished' (SALAH!). Setelah will, selalu 'HAVE'.",
    proTip: "Ini adalah salah satu rumus paling sering diuji pada tes TOEFL PBT/ITP Structure bagian Time Clauses!"
  },
  {
    id: "future-perfect-continuous",
    name: "Future Perfect Continuous",
    time: "Future",
    event: "Perfect Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + will/shall + have + been + V-ing",
    formulaNeg: "S + will/shall + not + have + been + V-ing",
    formulaQue: "Will/Shall + S + have + been + V-ing?",
    nominalPos: "S + will/shall + have + been + being + ANA",
    nominalNeg: "S + will/shall + not + have + been + being + ANA",
    nominalQue: "Will/Shall + S + have + been + being + ANA?",
    function: "Menekankan durasi waktu dari suatu aksi yang telah dan akan terus berlanjut hingga titik waktu tertentu di masa depan.",
    memoryHook: "Momen perayaan rekor grinding: 'Tahun depan, saya genap SUDAH SEDANG bermain game ini selama 10 tahun!'",
    formulaBreakdown: {
      timeComponent: "Future = will/shall",
      eventComponent: "Perfect Continuous = have been + V-ing",
      resultLogic: "will have been + V-ing"
    },
    exampleVerbal: {
      en: "By 2028, Dr. Adrian will have been teaching for 25 years.",
      id: "Menjelang tahun 2028, Dr. Adrian akan telah mengajar selama 25 tahun."
    },
    exampleNominal: {
      en: "They will have been being partners for decades by then.",
      id: "Mereka akan telah menjadi mitra selama berdekade-dekade menjelang waktu itu."
    },
    timeMarkers: ["by ... for ...", "by next month for 3 years"],
    commonTrap: "Rumus paling panjang dari 16 tenses. Jangan pusing: rakit dari Will (Future) + Have (Perfect) + Been (Continuous) + V-ing.",
    proTip: "Hanya gunakan bila Anda ingin menyoroti 'rekor durasi waktu' di masa mendatang."
  },
  {
    id: "simple-past-future",
    name: "Simple Past Future",
    time: "Past Future",
    event: "Simple",
    priority: true,
    priorityRank: 7,
    priorityLabel: "[S-TIER] Prioritas Utama",
    formulaPos: "S + would/should + V1",
    formulaNeg: "S + would/should + not + V1",
    formulaQue: "Would/Should + S + V1?",
    nominalPos: "S + would/should + be + ANA",
    nominalNeg: "S + would/should + not + be + ANA",
    nominalQue: "Would/Should + S + be + ANA?",
    function: "Rencana masa depan yang diucapkan di masa lalu (Reported Speech) atau pengandaian masa kini yang mustahil (Conditional Type 2).",
    memoryHook: "Pikirkan 'Janji Mantan di Masa Lalu': Dulu bilang 'AKAN' datang, tapi itu dulu! Ubah WILL menjadi WOULD.",
    formulaBreakdown: {
      timeComponent: "Past Future = would / should (lampau dari will)",
      eventComponent: "Simple = V1 murni",
      resultLogic: "would/should + V1"
    },
    exampleVerbal: {
      en: "He promised he would sign the decree the following day.",
      id: "Dia berjanji bahwa dia akan menandatangani SK tersebut keesokan harinya."
    },
    exampleNominal: {
      en: "I would be delighted if you joined our committee.",
      id: "Saya akan sangat senang jika Anda bergabung dengan komite kami."
    },
    timeMarkers: ["the following day", "in reported speech", "if + Simple Past (Conditional Type 2)"],
    commonTrap: "Menulis 'She said she will come' (campur aduk lampau dengan will). Kalimat lampau harus berpasangan dengan WOULD.",
    proTip: "Pasangan abadi Conditional Type 2: 'If + S + V2 / were, S + would + V1'."
  },
  {
    id: "past-future-continuous",
    name: "Past Future Continuous",
    time: "Past Future",
    event: "Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + would/should + be + V-ing",
    formulaNeg: "S + would/should + not + be + V-ing",
    formulaQue: "Would/Should + S + be + V-ing?",
    nominalPos: "S + would/should + be + being + ANA",
    nominalNeg: "S + would/should + not + be + being + ANA",
    nominalQue: "Would/Should + S + be + being + ANA?",
    function: "Menyatakan aksi yang diproyeksikan sedang berlangsung pada jam tertentu bila dilihat dari sudut pandang masa lalu.",
    memoryHook: "Bentuk Reported Speech dari Future Continuous: 'will be V-ing' digeser ke masa lalu menjadi 'would be V-ing'.",
    formulaBreakdown: {
      timeComponent: "Past Future = would/should",
      eventComponent: "Continuous = be + V-ing",
      resultLogic: "would/should + be + V-ing"
    },
    exampleVerbal: {
      en: "She said she would be preparing the hall at 9 AM that morning.",
      id: "Dia berkata bahwa dia akan sedang mempersiapkan aula pada pukul 9 pagi waktu itu."
    },
    exampleNominal: {
      en: "He thought they would be being calm during the interview.",
      id: "Dia mengira mereka akan bersikap tenang selama wawancara berlangsung."
    },
    timeMarkers: ["at that time", "the next morning", "reported speech"],
    commonTrap: "Hati-hati dengan kata sambung waktu dalam kalimat tak langsung (said that...).",
    proTip: "Kerap digunakan dalam laporan berita investigatif atau tulisan naratif formal."
  },
  {
    id: "past-future-perfect",
    name: "Past Future Perfect",
    time: "Past Future",
    event: "Perfect",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + would/should + have + V3",
    formulaNeg: "S + would/should + not + have + V3",
    formulaQue: "Would/Should + S + have + V3?",
    nominalPos: "S + would/should + have + been + ANA",
    nominalNeg: "S + would/should + not + have + been + ANA",
    nominalQue: "Would/Should + S + have + been + ANA?",
    function: "Menyatakan penyesalan atas peristiwa yang SEHARUSNYA SUDAH TERJADI di masa lalu tetapi ternyata TIDAK TERJADI (Conditional Type 3).",
    memoryHook: "Jembatan Keledai: 'Tense Penyesalan Mantan Terindah'. Andaikan dulu begini, pasti jadinya begitu! (Would have + V3).",
    formulaBreakdown: {
      timeComponent: "Past Future = would/should",
      eventComponent: "Perfect = have + V3",
      resultLogic: "would/should + have + V3"
    },
    exampleVerbal: {
      en: "We would have passed the civil service exam if we had studied harder.",
      id: "Kita pasti sudah lulus ujian CPNS jika saja kita belajar lebih giat waktu itu."
    },
    exampleNominal: {
      en: "She would have been ready if they had notified her earlier.",
      id: "Dia pasti sudah siap andai saja mereka memberitahunya lebih awal."
    },
    timeMarkers: ["if + Past Perfect (had + V3)", "by that time yesterday"],
    commonTrap: "Menggunakan 'would have' di kedua sisi kalimat. Sisi IF harus 'HAD + V3', sisi akibat baru 'WOULD HAVE + V3'.",
    proTip: "Bentuk inversi TOEFL: 'Had we studied harder, we would have passed'."
  },
  {
    id: "past-future-perfect-continuous",
    name: "Past Future Perfect Continuous",
    time: "Past Future",
    event: "Perfect Continuous",
    priority: false,
    priorityLabel: "[ADVANCED] Tingkat Lanjut",
    formulaPos: "S + would/should + have + been + V-ing",
    formulaNeg: "S + would/should + not + have + been + V-ing",
    formulaQue: "Would/Should + S + have + been + V-ing?",
    nominalPos: "S + would/should + have + been + being + ANA",
    nominalNeg: "S + would/should + not + have + been + being + ANA",
    nominalQue: "Would/Should + S + have + been + being + ANA?",
    function: "Menyatakan durasi aksi yang seharusnya sudah dan masih akan berlangsung dari sudut pandang masa lalu bila syarat terpenuhi.",
    memoryHook: "Pengandaian bersyarat paling kompleks: seandainya tidak dipecat, dia pasti sudah mengabdi selama 20 tahun saat itu!",
    formulaBreakdown: {
      timeComponent: "Past Future = would/should",
      eventComponent: "Perfect Continuous = have been + V-ing",
      resultLogic: "would have been + V-ing"
    },
    exampleVerbal: {
      en: "By last December, she would have been working at the agency for ten years if she had not resigned.",
      id: "Menjelang Desember lalu, dia pasti telah bekerja di instansi itu selama 10 tahun andai dia tidak mengundurkan diri."
    },
    exampleNominal: {
      en: "They would have been being cooperative if the terms had been clear.",
      id: "Mereka pasti telah bersikap kooperatif jika klausulnya jelas sejak dulu."
    },
    timeMarkers: ["by ... for ... if + had + V3"],
    commonTrap: "Terlalu takut dengan panjangnya rumus. Ingat: ini hanya bentuk lampau dari Future Perfect Continuous.",
    proTip: "Sangat jarang dijumpai di percakapan santai, tetapi sering menjadi jebakan pembeda di level advanced TOEFL Grammar."
  }
];

export const top7PriorityTenseIds = [
  "simple-present",
  "present-continuous",
  "present-perfect",
  "simple-past",
  "past-continuous",
  "simple-future",
  "simple-past-future"
];
