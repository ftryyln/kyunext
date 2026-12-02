import { QuizQuestion } from '@/types/quiz';

// Topik 1 - 18: Bank Soal Terverifikasi Structure & Written Expression (95 Soal)
export const toeflStructurePart1: QuizQuestion[] = [
  // ==========================================
  // TOPIK 1: SUBJECT (5 SOAL)
  // ==========================================
  {
    id: "ts-9",
    category: "toefl_structure",
    number: 9,
    question: "Identify the error: The list [A: of] recent [B: documents] [C: are] currently [D: on the table].",
    options: ["of", "documents", "are", "on the table"],
    answerIndex: 2,
    explanation: "Subjek utama kalimat ini adalah kata benda tunggal 'list', bukan kata benda jamak 'documents' di dalam frasa preposisi 'of recent documents'. Oleh karena itu, kata kerja yang tepat adalah 'is', bukan 'are'.",
    grammarFocus: "1. Subject",
    difficulty: "Mudah",
    mnemonicTip: "Abaikan frasa preposisi (of/in/on/with ...) saat menentukan apakah inti subjek tunggal atau jamak."
  },
  {
    id: "ts-10",
    category: "toefl_structure",
    number: 10,
    question: "_____, which is essential in learning a language, can be difficult for beginners.",
    options: ["Asking questions", "Ask questions", "For asking questions", "When asking questions"],
    answerIndex: 0,
    explanation: "Posisi di awal kalimat sebelum klausa penjelas 'which is essential...' memerlukan subjek yang sah dan selaras dengan verba tunggal 'is'. Frasa gerund 'Asking questions' berperan sebagai subjek tunggal yang tepat.",
    grammarFocus: "1. Subject",
    difficulty: "Sedang",
    mnemonicTip: "Gerund (V-ing) dapat berdiri sebagai subjek tunggal; kata kerja dasar atau frasa preposisi tidak bisa menjadi subjek."
  },
  {
    id: "ts-11",
    category: "toefl_structure",
    number: 11,
    question: "_____ on the coastal highway has increased significantly this year.",
    options: ["Traffic", "There is traffic", "It is traffic", "Because traffic"],
    answerIndex: 0,
    explanation: "Kalimat sudah memiliki predikat utama 'has increased', sehingga bagian awal cukup diisi nomina tunggal 'Traffic' sebagai subjek tanpa tambahan 'there is', 'it is', atau konjungsi 'because'.",
    grammarFocus: "1. Subject",
    difficulty: "Mudah",
    mnemonicTip: "Jika sudah ada verb utama tanpa konektor, isi slot subjek dengan noun/noun phrase saja."
  },
  {
    id: "ts-12",
    category: "toefl_structure",
    number: 12,
    question: "Identify the error: Utensils and [A: condiments] [B: that] [C: are found] on the table [D: by the door].",
    options: ["condiments", "that", "are found", "by the door"],
    answerIndex: 1,
    explanation: "Kehadiran kata 'that' mengubah 'are found' menjadi anak kalimat relatif sehingga kalimat utama kehilangan kata kerja utamanya (sentence fragment). Hapus 'that' agar 'are found' menjadi predikat utama.",
    grammarFocus: "1. Subject",
    difficulty: "Sedang",
    mnemonicTip: "Pastikan kalimat punya minimal satu main verb di luar relative clause (who/which/that)."
  },
  {
    id: "ts-13",
    category: "toefl_structure",
    number: 13,
    question: "_____ was Tom who accidentally broke the laboratory window yesterday.",
    options: ["He", "Him", "It", "There"],
    answerIndex: 2,
    explanation: "Konstruksi penekanan (cleft sentence) dalam bahasa Inggris standar menggunakan subjek pengisi 'It' dengan pola 'It + be + fokus + who/that...'.",
    grammarFocus: "1. Subject",
    difficulty: "Sedang",
    mnemonicTip: "Pola penekanan cleft sentence selalu diawali 'It is/was + [orang/hal] + who/that'."
  },

  // ==========================================
  // TOPIK 2: VERB (5 SOAL)
  // ==========================================
  {
    id: "ts-14",
    category: "toefl_structure",
    number: 14,
    question: "Because liquid gallium _____ at a remarkably low temperature, engineers often study it for flexible electronics.",
    options: ["melting", "melts", "it melts", "to melt"],
    answerIndex: 1,
    explanation: "Anak kalimat 'Because' sudah memiliki subjek tunggal 'liquid gallium', sehingga memerlukan kata kerja terbatas (finite verb). Untuk fakta ilmiah umum digunakan simple present 'melts'.",
    grammarFocus: "2. Verb",
    difficulty: "Mudah",
    mnemonicTip: "Setelah 'Because + Subject', wajib diikuti kata kerja terkonjugasi, bukan V-ing atau to-infinitive."
  },
  {
    id: "ts-15",
    category: "toefl_structure",
    number: 15,
    question: "Identify the error: He [A: didn't] [B: came] to the [C: morning] [D: meeting] yesterday.",
    options: ["didn't", "came", "morning", "meeting"],
    answerIndex: 1,
    explanation: "Setelah kata kerja bantu negatif bentuk lampau 'didn't', kata kerja utama wajib kembali ke bentuk dasar (base form / V1). Kata 'came' harus diperbaiki menjadi 'come'.",
    grammarFocus: "2. Verb",
    difficulty: "Mudah",
    mnemonicTip: "Setelah do/does/did (+ not), kata kerja utama selalu kembali ke V1 murni."
  },
  {
    id: "ts-16",
    category: "toefl_structure",
    number: 16,
    question: "During final exam week, the university library _____ open all night.",
    options: ["staying", "that is", "is", "it is"],
    answerIndex: 2,
    explanation: "Kalimat telah memiliki subjek 'the university library' dan pelengkap 'open all night', sehingga hanya membutuhkan linking verb utama 'is' tanpa subjek ganda atau konektor.",
    grammarFocus: "2. Verb",
    difficulty: "Mudah",
    mnemonicTip: "Satu klausa independen butuh tepat satu Subject dan satu finite Verb."
  },
  {
    id: "ts-17",
    category: "toefl_structure",
    number: 17,
    question: "Identify the error: The [A: students] [B: must] [C: to submit] their essays [D: before] Friday.",
    options: ["students", "must", "to submit", "before"],
    answerIndex: 2,
    explanation: "Kata kerja modal seperti 'must' wajib diikuti bare infinitive (bentuk dasar tanpa 'to'). Bagian 'to submit' keliru dan harus diperbaiki menjadi 'submit'.",
    grammarFocus: "2. Verb",
    difficulty: "Mudah",
    mnemonicTip: "Modal (can, could, will, would, must, may, might, should) + V1 tanpa 'to'."
  },
  {
    id: "ts-18",
    category: "toefl_structure",
    number: 18,
    question: "The newly appointed manager _____ the quarterly financial report before the board arrived.",
    options: ["reviewing", "had reviewed", "to review", "review"],
    answerIndex: 1,
    explanation: "Subjek tunggal 'The newly appointed manager' memerlukan kata kerja terbatas. Karena aksi meninjau laporan selesai sebelum kejadian lampau 'arrived', bentuk yang tepat adalah past perfect 'had reviewed'.",
    grammarFocus: "2. Verb",
    difficulty: "Sedang",
    mnemonicTip: "Cek apakah opsi berbentuk finite verb; 'reviewing' dan 'to review' bukan predikat utama."
  },

  // ==========================================
  // TOPIK 3: OBJECT (5 SOAL)
  // ==========================================
  {
    id: "ts-19",
    category: "toefl_structure",
    number: 19,
    question: "She gave _____ for his birthday last week.",
    options: [
      "to her brother an MP3 player",
      "an MP3 player her brother",
      "her brother an MP3 player",
      "for her brother an MP3 player"
    ],
    answerIndex: 2,
    explanation: "Kata kerja 'give' mengikuti pola dua objek baku 'Verb + Indirect Object + Direct Object' tanpa preposisi: 'gave her brother an MP3 player'.",
    grammarFocus: "3. Object",
    difficulty: "Mudah",
    mnemonicTip: "Urutan tanpa preposisi: Give + Orang (IO) + Benda (DO). Jika Benda dulu, wajib pakai 'to'."
  },
  {
    id: "ts-20",
    category: "toefl_structure",
    number: 20,
    question: "Identify the error: I [A: don't] [B: listen] [C: on] the [D: radio] much at night.",
    options: ["don't", "listen", "on", "radio"],
    answerIndex: 2,
    explanation: "Kata kerja 'listen' merupakan prepositional verb yang berpasangan baku dengan preposisi 'to' sebelum objeknya ('listen to the radio'), bukan 'on'.",
    grammarFocus: "3. Object",
    difficulty: "Mudah",
    mnemonicTip: "Ingat pasangan tetap: listen TO, depend ON, wait FOR, look AT."
  },
  {
    id: "ts-21",
    category: "toefl_structure",
    number: 21,
    question: "The professor always gives too much homework _____.",
    options: ["the class", "to the class", "for the class", "at the class"],
    answerIndex: 1,
    explanation: "Apabila objek langsung ('too much homework') ditempatkan lebih dahulu setelah 'give', penerima ('the class') wajib diperkenalkan dengan preposisi 'to'.",
    grammarFocus: "3. Object",
    difficulty: "Mudah",
    mnemonicTip: "Give + [Direct Object] + TO + [Recipient]."
  },
  {
    id: "ts-22",
    category: "toefl_structure",
    number: 22,
    question: "Identify the error: Everyone [A: in the office] [B: likes] [C: she] because of her [D: dedication].",
    options: ["in the office", "likes", "she", "dedication"],
    answerIndex: 2,
    explanation: "Posisi setelah kata kerja transitif 'likes' merupakan objek langsung, sehingga wajib menggunakan object pronoun 'her', bukan subject pronoun 'she'.",
    grammarFocus: "3. Object",
    difficulty: "Mudah",
    mnemonicTip: "Setelah verb transitif atau preposisi, selalu pakai object pronoun (me, him, her, us, them)."
  },
  {
    id: "ts-23",
    category: "toefl_structure",
    number: 23,
    question: "Can you explain _____ in the laboratory yesterday?",
    options: [
      "how did they solve the problem",
      "how they solved the problem",
      "that how they solved the problem",
      "they solved the problem how"
    ],
    answerIndex: 1,
    explanation: "Setelah kata kerja transitif 'explain', objek langsung berupa wh-clause harus mengikuti urutan pernyataan 'wh-word + Subject + Verb' ('how they solved the problem'), bukan urutan pertanyaan.",
    grammarFocus: "3. Object",
    difficulty: "Sedang",
    mnemonicTip: "Klausa objek yang diawali wh-word tidak memakai inversi pertanyaan (did/do/does)."
  },

  // ==========================================
  // TOPIK 4: COMPLEMENT (5 SOAL)
  // ==========================================
  {
    id: "ts-24",
    category: "toefl_structure",
    number: 24,
    question: "Identify the error: After [A: working] all day, she [B: felt] [C: really] [D: tiredly].",
    options: ["working", "felt", "really", "tiredly"],
    answerIndex: 3,
    explanation: "Kata kerja 'felt' berfungsi sebagai linking verb yang menerangkan kondisi subjek 'she', sehingga pelengkap subjek yang tepat adalah adjektiva 'tired', bukan adverbia 'tiredly'.",
    grammarFocus: "4. Complement",
    difficulty: "Mudah",
    mnemonicTip: "Linking verbs (feel, look, seem, sound, become, remain) diikuti Adjective, bukan Adverb (-ly)."
  },
  {
    id: "ts-25",
    category: "toefl_structure",
    number: 25,
    question: "The board _____ the new director at the annual meeting.",
    options: ["declared him", "declared to him", "declared as he", "was declared him"],
    answerIndex: 0,
    explanation: "Verba penunjukan posisi seperti 'declare', 'appoint', dan 'elect' mengikuti pola aktif 'Verb + Object + Object Complement' ('declared him the new director') tanpa preposisi 'to'.",
    grammarFocus: "4. Complement",
    difficulty: "Sedang",
    mnemonicTip: "Pola verba penunjukan jabatan: appoint/declare/elect + Object + Jabatan (Complement)."
  },
  {
    id: "ts-26",
    category: "toefl_structure",
    number: 26,
    question: "Identify the error: The new [A: engine] [B: remains] [C: remarkably] [D: quietly] even at high speed.",
    options: ["engine", "remains", "remarkably", "quietly"],
    answerIndex: 3,
    explanation: "Kata kerja 'remains' berperan sebagai linking verb yang menerangkan sifat subjek 'The new engine'. Oleh karena itu, pelengkapnya harus berupa adjektiva 'quiet', bukan adverbia 'quietly'.",
    grammarFocus: "4. Complement",
    difficulty: "Sedang",
    mnemonicTip: "Adverbia 'remarkably' memodifikasi adjektiva 'quiet' setelah linking verb 'remains'."
  },
  {
    id: "ts-27",
    category: "toefl_structure",
    number: 27,
    question: "According to the report, the new policy sounds _____ to most employees.",
    options: ["reasonable", "reasonably", "reason", "reasonableness"],
    answerIndex: 0,
    explanation: "Linking verb indra 'sounds' memerlukan subject complement berupa adjektiva 'reasonable' untuk menerangkan sifat 'the new policy'.",
    grammarFocus: "4. Complement",
    difficulty: "Mudah",
    mnemonicTip: "Sound/taste/smell/look + Adjective untuk menerangkan sifat subjek."
  },
  {
    id: "ts-28",
    category: "toefl_structure",
    number: 28,
    question: "Identify the error: Lucy [A: is] [B: my] [C: sister-in-law], and she looks [D: happily] today.",
    options: ["is", "my", "sister-in-law", "happily"],
    answerIndex: 3,
    explanation: "Pada kalimat ini, 'looks' berfungsi sebagai linking verb ('tampak/terlihat'), sehingga harus diikuti adjektiva 'happy', bukan adverbia 'happily'.",
    grammarFocus: "4. Complement",
    difficulty: "Mudah",
    mnemonicTip: "Bedakan 'look happy' (tampak bahagia) vs 'look carefully' (melihat dengan teliti)."
  },

  // ==========================================
  // TOPIK 5: ADJECTIVE (5 SOAL)
  // ==========================================
  {
    id: "ts-29",
    category: "toefl_structure",
    number: 29,
    question: "Identify the error: She [A: bought] [B: a car big red] [C: at] a local [D: dealership].",
    options: ["bought", "a car big red", "at", "dealership"],
    answerIndex: 1,
    explanation: "Dalam tata bahasa Inggris standar, adjektiva atributif harus mendahului nomina yang diterangkannya. Susunan 'a car big red' salah dan seharusnya 'a big red car'.",
    grammarFocus: "5. Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Urutan baku bahasa Inggris adalah Adjective + Noun (kebalikan dari bahasa Indonesia)."
  },
  {
    id: "ts-30",
    category: "toefl_structure",
    number: 30,
    question: "The _____ garden attracted many visitors during the spring festival.",
    options: ["beauty", "beautifully", "beautiful", "beautify"],
    answerIndex: 2,
    explanation: "Slot di antara artikel 'The' dan kata benda 'garden' membutuhkan adjektiva 'beautiful' (Adjective + Noun), bukan nomina ('beauty'), adverbia ('beautifully'), atau verba ('beautify').",
    grammarFocus: "5. Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Pola 'The + [Adjective] + Noun' sering menguji ketepatan kelas kata (word form)."
  },
  {
    id: "ts-31",
    category: "toefl_structure",
    number: 31,
    question: "The scientist conducted a _____ analysis of the water samples.",
    options: ["care", "carefully", "careful", "carefulness"],
    answerIndex: 2,
    explanation: "Nomina 'analysis' perlu diterangkan oleh adjektiva 'careful' ('a careful analysis'), bukan nomina atau adverbia.",
    grammarFocus: "5. Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Akhiran '-ful' umumnya menandai Adjective, sedangkan '-ly' menandai Adverb dan '-ness' menandai Noun."
  },
  {
    id: "ts-32",
    category: "toefl_structure",
    number: 32,
    question: "Identify the error: The [A: speaker] gave [B: an] [C: interest] lecture on [D: renewable] energy.",
    options: ["speaker", "an", "interest", "renewable"],
    answerIndex: 2,
    explanation: "Nomina 'lecture' memerlukan modifikator adjektiva partisipial 'interesting' (menarik), bukan kata benda/verba 'interest'.",
    grammarFocus: "5. Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Adjektiva '-ing' bermakna 'menimbulkan rasa' (interesting lecture); '-ed' bermakna 'merasakan' (interested student)."
  },
  {
    id: "ts-33",
    category: "toefl_structure",
    number: 33,
    question: "The freshly painted hallway looks _____ under the new lighting.",
    options: ["brightness", "brightly", "bright", "brighten"],
    answerIndex: 2,
    explanation: "Setelah linking verb 'looks', digunakan adjektiva predikatif 'bright' untuk mendeskripsikan kondisi lorong.",
    grammarFocus: "5. Adjective",
    difficulty: "Mudah",
    mnemonicTip: "Cek akhiran kata: -ness (noun), -ly (adverb), -en (verb), bentuk dasar 'bright' (adjective)."
  },

  // ==========================================
  // TOPIK 6: ADVERB (5 SOAL)
  // ==========================================
  {
    id: "ts-34",
    category: "toefl_structure",
    number: 34,
    question: "The young boy runs very _____ whenever he sees his friends.",
    options: ["quick", "quickly", "quickness", "quicker"],
    answerIndex: 1,
    explanation: "Kata yang mengisi rumpang menjelaskan cara kata kerja 'runs' dilakukan, sehingga kelas kata yang dibutuhkan adalah adverbia 'quickly'.",
    grammarFocus: "6. Adverb",
    difficulty: "Mudah",
    mnemonicTip: "Action verb (run, speak, walk) dijelaskan oleh Adverb (-ly), bukan Adjective."
  },
  {
    id: "ts-35",
    category: "toefl_structure",
    number: 35,
    question: "Identify the error: The program [A: helps] students [B: to read], [C: write], and speak [D: confident].",
    options: ["helps", "to read", "write", "confident"],
    answerIndex: 3,
    explanation: "Kata 'confident' adalah adjektiva, padahal posisinya menerangkan cara kerja verba 'read, write, and speak'. Bentuk yang tepat adalah adverbia 'confidently'.",
    grammarFocus: "6. Adverb",
    difficulty: "Mudah",
    mnemonicTip: "Jika kata menjelaskan 'bagaimana' tindakan dilakukan, gunakan Adverb."
  },
  {
    id: "ts-36",
    category: "toefl_structure",
    number: 36,
    question: "The technician calibrated the sensitive instrument _____ to avoid measurement errors.",
    options: ["extreme careful", "extremely careful", "extremely carefully", "extreme carefully"],
    answerIndex: 2,
    explanation: "Verba 'calibrated' diterangkan oleh adverbia 'carefully', dan adverbia 'carefully' itu sendiri dimodifikasi oleh adverbia penguat 'extremely' ('extremely carefully').",
    grammarFocus: "6. Adverb",
    difficulty: "Sedang",
    mnemonicTip: "Adverb + Adverb + Verb (atau Verb + ... + Adverb + Adverb) untuk penguatan cara."
  },
  {
    id: "ts-37",
    category: "toefl_structure",
    number: 37,
    question: "Identify the error: The [A: train] arrived [B: late], so the passengers [C: walked] [D: rapid] toward the exit.",
    options: ["train", "late", "walked", "rapid"],
    answerIndex: 3,
    explanation: "Kata 'rapid' adalah adjektiva yang keliru dipakai untuk menerangkan kata kerja aksi 'walked'. Seharusnya digunakan adverbia 'rapidly'. (Catatan: 'late' sah sebagai adverbia waktu).",
    grammarFocus: "6. Adverb",
    difficulty: "Sedang",
    mnemonicTip: "Waspadai jebakan 'late' (bisa adverbia) vs 'rapid' (hanya adjektiva -> harus 'rapidly')."
  },
  {
    id: "ts-38",
    category: "toefl_structure",
    number: 38,
    question: "She speaks French _____ after living in Lyon for three years.",
    options: ["fluent", "fluency", "fluently", "more fluent"],
    answerIndex: 2,
    explanation: "Kata kerja aksi 'speaks' (memiliki objek 'French') diterangkan oleh adverbia penunjuk cara 'fluently'.",
    grammarFocus: "6. Adverb",
    difficulty: "Mudah",
    mnemonicTip: "Speak [language] + fluently (adverb), bukan fluent (adjective)."
  },

  // ==========================================
  // TOPIK 7: KESESUAIAN SUBJECT & VERB (7 SOAL)
  // ==========================================
  {
    id: "ts-39",
    category: "toefl_structure",
    number: 39,
    question: "Identify the error: The [A: cats] [B: sleeps] peacefully [C: on] the [D: sofa].",
    options: ["cats", "sleeps", "on", "sofa"],
    answerIndex: 1,
    explanation: "Subjek 'The cats' berbentuk jamak, sehingga kata kerja simple present tidak boleh memakai akhiran tunggal '-s'. Kata 'sleeps' harus diganti menjadi 'sleep'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Mudah",
    mnemonicTip: "Subjek jamak (-s) berpasangan dengan verb tanpa -s; subjek tunggal berpasangan dengan verb + -s."
  },
  {
    id: "ts-40",
    category: "toefl_structure",
    number: 40,
    question: "A number of items _____ been deleted from the final inventory list.",
    options: ["has", "have", "was", "is"],
    answerIndex: 1,
    explanation: "Ungkapan 'A number of + plural noun' bermakna 'sejumlah/banyak' sehingga selalu diikuti kata kerja jamak 'have'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "A number of = Jamak (have/are); The number of = Tunggal (has/is)."
  },
  {
    id: "ts-41",
    category: "toefl_structure",
    number: 41,
    question: "The number of students taking the TOEFL exam _____ increasing every year.",
    options: ["are", "were", "is", "have been"],
    answerIndex: 2,
    explanation: "Frasa 'The number of...' merujuk pada satu angka/jumlah tunggal sehingga wajib diikuti kata kerja tunggal 'is'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "Lihat artikelnya: 'The number' fokus pada 'number' (tunggal) ➔ selalu pakai verb tunggal."
  },
  {
    id: "ts-42",
    category: "toefl_structure",
    number: 42,
    question: "Identify the error: Physics [A: provide] an [B: important] background [C: to] the study of [D: engineering].",
    options: ["provide", "important", "to", "engineering"],
    answerIndex: 0,
    explanation: "Nama bidang ilmu yang berakhiran '-s' seperti Physics, Mathematics, dan Economics tergolong tunggal sehingga memerlukan kata kerja tunggal 'provides'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "Bidang ilmu berakhiran -ics (Physics, Economics, Statistics sebagai ilmu) selalu dianggap tunggal."
  },
  {
    id: "ts-43",
    category: "toefl_structure",
    number: 43,
    question: "The boy, along with his two companions, _____ splitting the wood right now.",
    options: ["are", "were", "is", "have been"],
    answerIndex: 2,
    explanation: "Frasa penyerta yang diawali 'along with', 'together with', atau 'as well as' tidak mengubah jumlah subjek utama. Karena 'The boy' tunggal, digunakan 'is'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "Abaikan frasa sisipan di antara koma (along with, together with, as well as, accompanied by)."
  },
  {
    id: "ts-44",
    category: "toefl_structure",
    number: 44,
    question: "Identify the error: Two billion [A: dollars] [B: are] not enough [C: to rebuild] the damaged [D: infrastructure].",
    options: ["dollars", "are", "to rebuild", "infrastructure"],
    answerIndex: 1,
    explanation: "Jumlah uang, waktu, jarak, atau ukuran yang dipandang sebagai satu kesatuan nilai selalu berpasangan dengan verba tunggal 'is', bukan 'are'.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "Nominal uang/waktu/jarak sebagai satu unit (Two billion dollars, Five miles, Ten years) = Tunggal (is)."
  },
  {
    id: "ts-45",
    category: "toefl_structure",
    number: 45,
    question: "The recent news about the budget cuts _____ caused considerable concern among staff.",
    options: ["have", "are", "has", "were"],
    answerIndex: 2,
    explanation: "Subjek utama kalimat adalah 'news', yang tergolong uncountable noun sehingga selalu berpasangan dengan verba tunggal 'has' meskipun terdapat kata jamak 'cuts' dalam frasa preposisi.",
    grammarFocus: "7. Subject-Verb Agreement",
    difficulty: "Sedang",
    mnemonicTip: "'News' selalu tunggal (uncountable), jangan terkecoh akhiran -s atau noun jamak di dalam frasa 'about...'."
  },

  // ==========================================
  // TOPIK 8: KALA / TENSE (6 SOAL)
  // ==========================================
  {
    id: "ts-46",
    category: "toefl_structure",
    number: 46,
    question: "Identify the error: Shortly after sunset the wind [A: strengthened], the harbor waves [B: rose] rapidly, and a distant flash [C: signals] the [D: oncoming] squall.",
    options: ["strengthened", "rose", "signals", "oncoming"],
    answerIndex: 2,
    explanation: "Ketiga peristiwa berlangsung dalam satu rangkaian narasi lampau yang sama ('strengthened', 'rose'). Bentuk present 'signals' melanggar konsistensi kala dan harus menjadi 'signaled'.",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Sedang",
    mnemonicTip: "Jaga konsistensi tense dalam satu rangkaian peristiwa yang terjadi pada waktu yang sama."
  },
  {
    id: "ts-47",
    category: "toefl_structure",
    number: 47,
    question: "The instructor explains the diagram to students who _____ questions during the lecture.",
    options: ["asked", "ask", "had asked", "were asking"],
    answerIndex: 1,
    explanation: "Verba utama 'explains' berbentuk simple present yang menggambarkan situasi rutin perkuliahan saat ini, sehingga klausa relatifnya tetap memakai bentuk present 'ask'.",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Mudah",
    mnemonicTip: "Verb utama present (explains) berpasangan konsisten dengan verb present (ask) bila waktunya sama."
  },
  {
    id: "ts-48",
    category: "toefl_structure",
    number: 48,
    question: "Every morning, she _____ up early and prepares breakfast before leaving for the hospital.",
    options: ["woke", "is waking", "wakes", "will wake"],
    answerIndex: 2,
    explanation: "Penanda kebiasaan rutin 'Every morning' serta verba sejajar 'prepares' menuntut penggunaan simple present tense untuk subjek tunggal: 'wakes'.",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Mudah",
    mnemonicTip: "Penanda rutinitas (every morning/always/usually) selalu mengarah ke Simple Present."
  },
  {
    id: "ts-49",
    category: "toefl_structure",
    number: 49,
    question: "Identify the error: Yesterday we [A: walk] to school [B: in the morning], [C: but] later [D: rode] the bus home.",
    options: ["walk", "in the morning", "but", "rode"],
    answerIndex: 0,
    explanation: "Penanda waktu lampau 'Yesterday' serta pasangan verba lampau 'rode' mengharuskan bentuk past tense 'walked', bukan 'walk'.",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Mudah",
    mnemonicTip: "Penanda waktu lampau spesifik (yesterday, last week, ago) wajib menggunakan Simple Past (V2)."
  },
  {
    id: "ts-50",
    category: "toefl_structure",
    number: 50,
    question: "The chemistry lecturer explained that pure water _____ at 100 degrees Celsius under standard pressure.",
    options: ["boiled", "has boiled", "boils", "had boiled"],
    answerIndex: 2,
    explanation: "Meskipun induk kalimat memakai past tense ('explained'), fakta ilmiah universal yang selalu benar sepanjang waktu tetap dinyatakan dalam simple present tense ('boils').",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Sedang",
    mnemonicTip: "Fakta ilmiah/kebenaran umum (general truth) selalu menggunakan Simple Present meski induknya lampau."
  },
  {
    id: "ts-51",
    category: "toefl_structure",
    number: 51,
    question: "Identify the error: She [A: is living] in this [B: quiet] neighborhood [C: since] [D: 2018].",
    options: ["is living", "quiet", "since", "2018"],
    answerIndex: 0,
    explanation: "Penanda durasi 'since 2018' menyatakan keadaan yang dimulai di masa lalu dan masih berlanjut hingga sekarang, sehingga wajib memakai present perfect (continuous): 'has been living' atau 'has lived'.",
    grammarFocus: "8. Kala (Tense)",
    difficulty: "Mudah",
    mnemonicTip: "Penanda 'since + titik waktu' menuntut aspek Perfect (has/have + V3 / been + V-ing), bukan is + V-ing."
  },

  // ==========================================
  // TOPIK 9: PENGGUNAAN BE (5 SOAL)
  // ==========================================
  {
    id: "ts-52",
    category: "toefl_structure",
    number: 52,
    question: "Identify the error: Nadia's architectural design [A: is] [B: very differs] [C: from] [D: her colleague's] draft.",
    options: ["is", "very differs", "from", "her colleague's"],
    answerIndex: 1,
    explanation: "Kata kerja 'differ' tidak boleh digabungkan dengan kata kerja bantu 'be' ('is'). Karena 'is' dipertahankan sebagai linking verb, bagian 'very differs' harus diubah menjadi frasa adjektiva 'very different'.",
    grammarFocus: "9. Penggunaan Be",
    difficulty: "Sedang",
    mnemonicTip: "Pilih salah satu: 'is different from' (be + Adjective) atau 'differs from' (Verb tanpa be)."
  },
  {
    id: "ts-53",
    category: "toefl_structure",
    number: 53,
    question: "They expected the outdoor concert _____ because of the heavy storm.",
    options: ["to be cancelled", "be cancelled", "cancelling", "been cancelled"],
    answerIndex: 0,
    explanation: "Verba 'expect' mengikuti pola 'expect + object + to-infinitive'. Karena konser adalah penerima aksi, digunakan bentuk pasif 'to be cancelled'.",
    grammarFocus: "9. Penggunaan Be",
    difficulty: "Sedang",
    mnemonicTip: "Expect + Object + to be + V3 untuk konstruksi pasif."
  },
  {
    id: "ts-54",
    category: "toefl_structure",
    number: 54,
    question: "All safety equipment must _____ inspected thoroughly before the laboratory opens.",
    options: ["is", "be", "being", "been"],
    answerIndex: 1,
    explanation: "Setelah modal auxiliary 'must', kata kerja to be untuk membentuk kalimat pasif wajib memakai bentuk dasar 'be' ('must be inspected').",
    grammarFocus: "9. Penggunaan Be",
    difficulty: "Mudah",
    mnemonicTip: "Pola pasif dengan modal selalu: Modal + be + V3."
  },
  {
    id: "ts-55",
    category: "toefl_structure",
    number: 55,
    question: "Identify the error: There [A: was] six [B: experienced] sailors [C: in] the small [D: wooden] boat.",
    options: ["was", "experienced", "in", "wooden"],
    answerIndex: 0,
    explanation: "Pada konstruksi 'There + be', bentuk to be mengikuti nomina di belakangnya. Karena 'six experienced sailors' berbentuk jamak, 'was' harus diperbaiki menjadi 'were'.",
    grammarFocus: "9. Penggunaan Be",
    difficulty: "Mudah",
    mnemonicTip: "Pada kalimat 'There is/are/was/were', cek kata benda SETELAH to be untuk menentukan tunggal/jamak."
  },
  {
    id: "ts-56",
    category: "toefl_structure",
    number: 56,
    question: "When the guests arrive tonight, the main hall _____ decorated with fresh flowers.",
    options: ["will be", "is being", "was", "had been"],
    answerIndex: 0,
    explanation: "Anak kalimat waktu 'When the guests arrive tonight' merujuk ke waktu mendatang (memakai simple present setelah 'when'), sehingga induk kalimat pasifnya memakai 'will be' ('will be decorated').",
    grammarFocus: "9. Penggunaan Be",
    difficulty: "Mudah",
    mnemonicTip: "Klausa waktu masa depan (when + S + V1) berpasangan dengan Future (will be + V3/Adj)."
  },

  // ==========================================
  // TOPIK 10: PENGGUNAAN WILL DAN WOULD (5 SOAL)
  // ==========================================
  {
    id: "ts-57",
    category: "toefl_structure",
    number: 57,
    question: "As children, we would _____ together every day in the neighborhood park.",
    options: ["playing", "to play", "play", "played"],
    answerIndex: 2,
    explanation: "Frasa 'As children' menandai kebiasaan di masa lalu yang dinyatakan dengan modal 'would'. Sebagai kata kerja modal, 'would' wajib diikuti bare infinitive 'play'.",
    grammarFocus: "10. Will & Would",
    difficulty: "Mudah",
    mnemonicTip: "'Would + V1' dipakai untuk kebiasaan rutin masa lampau, selalu diikuti bentuk dasar tanpa 'to'."
  },
  {
    id: "ts-58",
    category: "toefl_structure",
    number: 58,
    question: "Identify the error: The brakes [A: hissed] loudly [B: as] the express train slowed down, and commuters realized it [C: will] [D: arrive] early.",
    options: ["hissed", "as", "will", "arrive"],
    answerIndex: 2,
    explanation: "Narasi utama kalimat menggunakan kala lampau ('hissed', 'slowed down', 'realized'). Dalam pelaporan/pemikiran lampau, bentuk masa depan dari masa lalu harus memakai 'would', bukan 'will'.",
    grammarFocus: "10. Will & Would",
    difficulty: "Sedang",
    mnemonicTip: "Induk kalimat lampau (realized/knew/said/thought) mengubah 'will' menjadi 'would'."
  },
  {
    id: "ts-59",
    category: "toefl_structure",
    number: 59,
    question: "I wish you _____ stop making so much noise while I am studying.",
    options: ["will", "would", "can", "shall"],
    answerIndex: 1,
    explanation: "Pola 'wish + subject + would + V1' digunakan untuk mengungkapkan keluhan atau harapan agar orang lain mengubah perilaku yang mengganggu.",
    grammarFocus: "10. Will & Would",
    difficulty: "Sedang",
    mnemonicTip: "Wish + seseorang + WOULD + V1 = keluhan/harapan agar seseorang mengubah perilaku."
  },
  {
    id: "ts-60",
    category: "toefl_structure",
    number: 60,
    question: "Identify the error: She [A: will] [B: to work] at the [C: regional] hospital [D: next] month.",
    options: ["will", "to work", "regional", "next"],
    answerIndex: 1,
    explanation: "Modal 'will' selalu diikuti kata kerja bentuk dasar tanpa partikel 'to'. Bagian 'to work' harus diperbaiki menjadi 'work'.",
    grammarFocus: "10. Will & Would",
    difficulty: "Mudah",
    mnemonicTip: "Jangan pernah menyisipkan 'to' langsung setelah modal 'will/would'."
  },
  {
    id: "ts-61",
    category: "toefl_structure",
    number: 61,
    question: "Next week, the committee _____ announce the final list of scholarship recipients.",
    options: ["would have", "will", "was", "has"],
    answerIndex: 1,
    explanation: "Penanda waktu mendatang 'Next week' bersama kata kerja bentuk dasar 'announce' memerlukan modal future 'will'.",
    grammarFocus: "10. Will & Would",
    difficulty: "Mudah",
    mnemonicTip: "Next week/tomorrow + V1 memerlukan modal future 'will'."
  },

  // ==========================================
  // TOPIK 11: PENGGUNAAN CAN DAN COULD (5 SOAL)
  // ==========================================
  {
    id: "ts-62",
    category: "toefl_structure",
    number: 62,
    question: "I cannot speak English fluently now, so I really wish I _____ speak it well.",
    options: ["can", "could", "will", "may"],
    answerIndex: 1,
    explanation: "Klausa setelah 'wish' yang mengungkapkan harapan berlawanan dengan fakta masa kini ('now') wajib memakai bentuk lampau (present subjunctive), yakni 'could'.",
    grammarFocus: "11. Can & Could",
    difficulty: "Mudah",
    mnemonicTip: "Setelah 'wish', 'can' selalu mundur satu kala menjadi 'could'."
  },
  {
    id: "ts-63",
    category: "toefl_structure",
    number: 63,
    question: "Identify the error: Although she [A: practiced] for months, she still [B: cannot] [C: to play] the complex piece [D: smoothly].",
    options: ["practiced", "cannot", "to play", "smoothly"],
    answerIndex: 2,
    explanation: "Modal 'can/cannot' wajib diikuti bare infinitive tanpa partikel 'to'. Bagian 'to play' salah dan harus diubah menjadi 'play'.",
    grammarFocus: "11. Can & Could",
    difficulty: "Mudah",
    mnemonicTip: "Can/cannot/could + V1 murni (tanpa 'to')."
  },
  {
    id: "ts-64",
    category: "toefl_structure",
    number: 64,
    question: "When he was younger, my grandfather _____ run ten kilometers without stopping.",
    options: ["can", "could", "is able to", "will be able to"],
    answerIndex: 1,
    explanation: "Klausa 'When he was younger' menetapkan kerangka waktu lampau, sehingga kemampuan umum di masa lalu dinyatakan dengan 'could'.",
    grammarFocus: "11. Can & Could",
    difficulty: "Mudah",
    mnemonicTip: "Kemampuan umum di masa lampau (when I was young) memakai 'could + V1'."
  },
  {
    id: "ts-65",
    category: "toefl_structure",
    number: 65,
    question: "Identify the error: I wish [A: Amin] [B: can] [C: attend] the important workshop [D: tomorrow].",
    options: ["Amin", "can", "attend", "tomorrow"],
    answerIndex: 1,
    explanation: "Setelah 'wish' untuk harapan masa depan (future subjunctive), modal 'can' harus diubah menjadi bentuk lampau 'could'.",
    grammarFocus: "11. Can & Could",
    difficulty: "Sedang",
    mnemonicTip: "Di belakang 'wish', jangan pernah memakai 'can' atau 'will' — gunakan 'could' atau 'would'."
  },
  {
    id: "ts-66",
    category: "toefl_structure",
    number: 66,
    question: "She _____ speak three foreign languages fluently, which helps her in international negotiations.",
    options: ["can", "cans", "is can", "can to"],
    answerIndex: 0,
    explanation: "Kata kerja modal 'can' tidak pernah mendapat akhiran '-s', tidak didahului 'is', dan tidak diikuti 'to'. Bentuk yang benar adalah 'can'.",
    grammarFocus: "11. Can & Could",
    difficulty: "Mudah",
    mnemonicTip: "Modal bersifat tetap untuk semua subjek (I/She/They + can + V1)."
  },

  // ==========================================
  // TOPIK 12: PENGGUNAAN HAVE DAN HAD (5 SOAL)
  // ==========================================
  {
    id: "ts-67",
    category: "toefl_structure",
    number: 67,
    question: "The committee _____ the proposal before the meeting started.",
    options: ["reviews", "has reviewed", "had reviewed", "is reviewing"],
    answerIndex: 2,
    explanation: "Terdapat dua peristiwa lampau yang berurutan: peninjauan proposal tuntas sebelum rapat dimulai ('started'). Peristiwa lebih dahulu memakai past perfect 'had reviewed'.",
    grammarFocus: "12. Have & Had",
    difficulty: "Mudah",
    mnemonicTip: "Aksi 1 (lebih dulu di masa lalu) = had + V3; Aksi 2 (menyusul) = V2."
  },
  {
    id: "ts-68",
    category: "toefl_structure",
    number: 68,
    question: "They had the whole house _____ before the guests arrived.",
    options: ["repaint", "repainting", "to repaint", "repainted"],
    answerIndex: 3,
    explanation: "Kalimat ini memakai pola causative 'have/had' pasif karena objeknya berupa benda ('the whole house') yang dikenai tindakan, sehingga wajib diikuti V3 ('repainted').",
    grammarFocus: "12. Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "Causative pasif: have/had + Benda + V3 (menyuruh benda dikerjakan)."
  },
  {
    id: "ts-69",
    category: "toefl_structure",
    number: 69,
    question: "The supervisor had the technician _____ the faulty server immediately.",
    options: ["inspect", "inspected", "to inspect", "inspecting"],
    answerIndex: 0,
    explanation: "Pola causative 'have/had' aktif memiliki objek berupa orang/pelaku ('the technician'), sehingga kata kerja berikutnya wajib berupa bare infinitive tanpa 'to' ('inspect').",
    grammarFocus: "12. Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "Causative aktif: have/had + Orang + V1 (tanpa 'to'); berbeda dengan get + Orang + to V1."
  },
  {
    id: "ts-70",
    category: "toefl_structure",
    number: 70,
    question: "Identify the error: The [A: Browns] [B: has] [C: been living] in this quiet town [D: since] 1950.",
    options: ["Browns", "has", "been living", "since"],
    answerIndex: 1,
    explanation: "Frasa 'The Browns' merujuk pada keluarga Brown secara jamak, sehingga kata kerja bantu yang tepat adalah 'have', bukan 'has'.",
    grammarFocus: "12. Have & Had",
    difficulty: "Mudah",
    mnemonicTip: "'The + Nama Keluarga + s' (The Browns, The Smiths) selalu jamak ➔ pakai 'have/are'."
  },
  {
    id: "ts-71",
    category: "toefl_structure",
    number: 71,
    question: "Identify the error: The [A: research] team [B: has] [C: already] [D: finish] the preliminary analysis.",
    options: ["research", "has", "already", "finish"],
    answerIndex: 3,
    explanation: "Setelah kata kerja bantu perfect 'has' (atau 'have/had'), kata kerja utama wajib berbentuk past participle (V3). Kata 'finish' harus diperbaiki menjadi 'finished'.",
    grammarFocus: "12. Have & Had",
    difficulty: "Mudah",
    mnemonicTip: "Selalu periksa bentuk V3 setelah auxiliary have/has/had."
  },

  // ==========================================
  // TOPIK 13: KALA DENGAN HAVE DAN HAD (5 SOAL)
  // ==========================================
  {
    id: "ts-72",
    category: "toefl_structure",
    number: 72,
    question: "Long before the exhibition opens tomorrow morning, the curators _____ the final lighting checks.",
    options: ["completed", "had completed", "will have completed", "are completing"],
    answerIndex: 2,
    explanation: "Klausa 'Long before the exhibition opens tomorrow morning' menetapkan titik waktu masa depan. Peristiwa yang sudah selesai mendahului titik waktu masa depan memakai future perfect: 'will have completed'.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "By the time / Long before + Simple Present (makna masa depan) ➔ Future Perfect (will have + V3)."
  },
  {
    id: "ts-73",
    category: "toefl_structure",
    number: 73,
    question: "Identify the error: Before the committee even [A: opened] the hearing, several delegates [B: have drafted] a joint response [C: to] the [D: annual] proposal.",
    options: ["opened", "have drafted", "to", "annual"],
    answerIndex: 1,
    explanation: "Verba 'opened' menetapkan kerangka waktu lampau, sehingga tindakan yang selesai sebelum itu wajib memakai past perfect 'had drafted', bukan present perfect 'have drafted'.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "Narasi utama Past (V2) berpasangan dengan Past Perfect (had + V3), bukan Present Perfect."
  },
  {
    id: "ts-74",
    category: "toefl_structure",
    number: 74,
    question: "Long before the ferry departed yesterday morning, the harbor inspectors _____ all safety barriers.",
    options: ["have verified", "had verified", "will have verified", "verify"],
    answerIndex: 1,
    explanation: "Klausa 'Long before the ferry departed yesterday morning' berada pada masa lampau, sehingga aksi yang tuntas sebelumnya menggunakan past perfect 'had verified'.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Mudah",
    mnemonicTip: "Long before + V2 (lampau) ➔ Past Perfect (had + V3)."
  },
  {
    id: "ts-75",
    category: "toefl_structure",
    number: 75,
    question: "By the time the courier reaches the reception desk tonight, the automated scanner _____ three alerts.",
    options: ["had already sent", "has already sent", "will have already sent", "already sent"],
    answerIndex: 2,
    explanation: "Keterangan 'By the time the courier reaches ... tonight' merujuk ke waktu mendatang, sehingga induk kalimatnya memakai future perfect 'will have already sent'.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "Bandingkan: 'By the time + V2' (had + V3) vs 'By the time + V1/s' (will have + V3)."
  },
  {
    id: "ts-76",
    category: "toefl_structure",
    number: 76,
    question: "Identify the error: By the time [A: the train] [B: arrived] at the station, he [C: has been waiting] for [D: two hours].",
    options: ["the train", "arrived", "has been waiting", "two hours"],
    answerIndex: 2,
    explanation: "Karena kereta tiba di masa lalu ('arrived'), durasi menunggu yang sudah berlangsung sebelum momen tersebut harus menggunakan past perfect continuous 'had been waiting'.",
    grammarFocus: "13. Kala dengan Have & Had",
    difficulty: "Sedang",
    mnemonicTip: "Durasi (for two hours) sebelum titik lampau (arrived) = had been + V-ing."
  },

  // ==========================================
  // TOPIK 14: PRESENT, FUTURE, PAST (5 SOAL)
  // ==========================================
  {
    id: "ts-77",
    category: "toefl_structure",
    number: 77,
    question: "The neighborhood residents admire the community greenhouse, which volunteers _____ during last winter's drive.",
    options: ["build", "built", "will build", "are building"],
    answerIndex: 1,
    explanation: "Induk kalimat memakai present ('admire') untuk keadaan saat ini, sedangkan klausa relatif merujuk pada pembangunan yang telah selesai pada 'last winter's drive', sehingga wajib memakai simple past 'built'.",
    grammarFocus: "14. Present, Future & Past",
    difficulty: "Mudah",
    mnemonicTip: "Pergeseran tense sah dan wajib dilakukan jika setiap klausa punya keterangan waktu berbeda."
  },
  {
    id: "ts-78",
    category: "toefl_structure",
    number: 78,
    question: "Identify the error: Technicians [A: are testing] backup generators [B: because] the medical equipment in tonight's seminar [C: required] [D: steady] power.",
    options: ["are testing", "because", "required", "steady"],
    answerIndex: 2,
    explanation: "Pengujian sedang dilakukan sekarang ('are testing') untuk seminar nanti malam ('tonight's seminar') yang belum berlangsung, sehingga verba lampau 'required' keliru dan harus menjadi 'will require'.",
    grammarFocus: "14. Present, Future & Past",
    difficulty: "Sedang",
    mnemonicTip: "Cocokkan tense dengan kerangka waktu logis setiap klausa ('tonight's seminar' ➔ future)."
  },
  {
    id: "ts-79",
    category: "toefl_structure",
    number: 79,
    question: "Yesterday she visited her parents in Bandung, and tomorrow she _____ her friends in Jakarta.",
    options: ["meets", "met", "will meet", "has met"],
    answerIndex: 2,
    explanation: "Klausa kedua diawali penanda waktu mendatang 'tomorrow', sehingga memerlukan bentuk simple future 'will meet'.",
    grammarFocus: "14. Present, Future & Past",
    difficulty: "Mudah",
    mnemonicTip: "Perhatikan perubahan time marker antar-klausa: yesterday (V2) vs tomorrow (will + V1)."
  },
  {
    id: "ts-80",
    category: "toefl_structure",
    number: 80,
    question: "Identify the error: Every morning, [A: Sarah] [B: wakes] up early, prepares breakfast, and [C: went] to the [D: local] hospital.",
    options: ["Sarah", "wakes", "went", "local"],
    answerIndex: 2,
    explanation: "Seluruh rangkaian kegiatan berada pada kebiasaan rutin harian ('Every morning', 'wakes', 'prepares'). Kata lampau 'went' merusak paralelisme kala dan harus diubah menjadi 'goes'.",
    grammarFocus: "14. Present, Future & Past",
    difficulty: "Mudah",
    mnemonicTip: "Daftar verba yang dihubungkan 'and' dalam waktu yang sama harus memakai tense paralel."
  },
  {
    id: "ts-81",
    category: "toefl_structure",
    number: 81,
    question: "An old man _____ on the steps when Tom opened the front door last night.",
    options: ["is standing", "was standing", "will be standing", "stands"],
    answerIndex: 1,
    explanation: "Aktivitas yang sedang berlangsung di masa lampau saat disela aksi singkat ('when Tom opened ... last night') menggunakan past continuous 'was standing'.",
    grammarFocus: "14. Present, Future & Past",
    difficulty: "Mudah",
    mnemonicTip: "Aksi sedang berlangsung (was/were + V-ing) + when + aksi menyela (V2)."
  },

  // ==========================================
  // TOPIK 15: PENANDA WAKTU (5 SOAL)
  // ==========================================
  {
    id: "ts-82",
    category: "toefl_structure",
    number: 82,
    question: "Identify the error: Field surveys [A: are] routinely conducted [B: while] harvest seasons [C: to measure] how regional yields [D: change].",
    options: ["are", "while", "to measure", "change"],
    answerIndex: 1,
    explanation: "Kata 'while' adalah konjungsi yang harus diikuti klausa (Subject + Verb), padahal 'harvest seasons' hanyalah frasa nomina. Gunakan preposisi 'during'.",
    grammarFocus: "15. Penanda Waktu",
    difficulty: "Mudah",
    mnemonicTip: "During + Noun Phrase; While + Subject + Verb (atau V-ing)."
  },
  {
    id: "ts-83",
    category: "toefl_structure",
    number: 83,
    question: "_____ the night guard checked the east gate, the motion alarm had already triggered twice.",
    options: ["Every morning", "Tomorrow", "By the time", "During"],
    answerIndex: 2,
    explanation: "Rumpang mendahului klausa 'the night guard checked the east gate' (S + V lampau) yang diikuti induk kalimat past perfect ('had already triggered'). Penanda waktu penghubung yang tepat adalah 'By the time'.",
    grammarFocus: "15. Penanda Waktu",
    difficulty: "Mudah",
    mnemonicTip: "'By the time' adalah pasangan khas klausa yang berpasangan dengan Past/Future Perfect."
  },
  {
    id: "ts-84",
    category: "toefl_structure",
    number: 84,
    question: "The research team has not published any new findings _____.",
    options: ["yesterday", "yet", "last year", "ago"],
    answerIndex: 1,
    explanation: "Kalimat negatif present perfect ('has not published') menggunakan penanda waktu 'yet' di akhir kalimat, sedangkan 'yesterday', 'last year', dan 'ago' khusus untuk simple past.",
    grammarFocus: "15. Penanda Waktu",
    difficulty: "Mudah",
    mnemonicTip: "Present Perfect negatif/tanya ➔ 'yet'; Simple Past ➔ 'yesterday/ago/last...'."
  },
  {
    id: "ts-85",
    category: "toefl_structure",
    number: 85,
    question: "Identify the error: He [A: arrived] at the [B: conference] hall [C: during] the keynote speaker [D: was presenting].",
    options: ["arrived", "conference", "during", "was presenting"],
    answerIndex: 2,
    explanation: "Bagian setelah 'during' adalah klausa lengkap 'the keynote speaker was presenting' (Subject + Verb), sehingga tidak boleh memakai preposisi 'during' dan harus diganti konjungsi 'while'.",
    grammarFocus: "15. Penanda Waktu",
    difficulty: "Mudah",
    mnemonicTip: "Cek setelahnya: kalau ada Subject + Verb, pakai 'while'; kalau hanya Noun, pakai 'during'."
  },
  {
    id: "ts-86",
    category: "toefl_structure",
    number: 86,
    question: "Our department meeting starts promptly _____ 10:00 AM every Monday.",
    options: ["on", "in", "at", "while"],
    answerIndex: 2,
    explanation: "Preposisi waktu untuk menunjukkan jam spesifik ('10:00 AM') adalah 'at', sedangkan 'on' untuk hari/tanggal dan 'in' untuk bulan/tahun.",
    grammarFocus: "15. Penanda Waktu",
    difficulty: "Mudah",
    mnemonicTip: "Segitiga waktu: IN (tahun/bulan) ➔ ON (hari/tanggal) ➔ AT (jam tepat)."
  },

  // ==========================================
  // TOPIK 16: CONJUNCTION (6 SOAL)
  // ==========================================
  {
    id: "ts-87",
    category: "toefl_structure",
    number: 87,
    question: "Identify the error: [A: Although] its rugged [B: exterior], the desert tortoise [C: is] remarkably gentle and harmless [D: to] hikers.",
    options: ["Although", "exterior", "is", "to"],
    answerIndex: 0,
    explanation: "Kata 'Although' merupakan konjungsi yang mewajibkan klausa lengkap (Subject + Verb), padahal 'its rugged exterior' hanya frasa nomina. Ganti dengan preposisi 'Despite' atau 'In spite of'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "Although/Even though + S + V; Despite/In spite of + Noun Phrase."
  },
  {
    id: "ts-88",
    category: "toefl_structure",
    number: 88,
    question: "Rescue attempts were temporarily halted _____ the bad weather.",
    options: ["because", "because of", "although", "so that"],
    answerIndex: 1,
    explanation: "Unsur setelah rumpang adalah frasa nomina 'the bad weather' tanpa kata kerja terkonjugasi, sehingga memerlukan preposisi sebab 'because of'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "Because + S + V; Because of / Due to + Noun Phrase."
  },
  {
    id: "ts-89",
    category: "toefl_structure",
    number: 89,
    question: "It was difficult to deliver the letter _____ the sender had written the wrong address.",
    options: ["because of", "due to", "because", "despite"],
    answerIndex: 2,
    explanation: "Setelah rumpang terdapat klausa lengkap 'the sender had written the wrong address' (Subject + Verb), sehingga penghubung sebab yang sah adalah konjungsi 'because'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "Hitung ada tidaknya Verb setelah rumpang: ada Verb ➔ pakai konjungsi (because/although)."
  },
  {
    id: "ts-90",
    category: "toefl_structure",
    number: 90,
    question: "Identify the error: She [A: studied] [B: diligently] [C: because of] she wanted [D: to pass] the bar exam.",
    options: ["studied", "diligently", "because of", "to pass"],
    answerIndex: 2,
    explanation: "Setelah rumpang terdapat klausa lengkap 'she wanted to pass...' (Subject + Verb), sehingga 'because of' salah dan harus diubah menjadi konjungsi 'because'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "'Because of' tidak boleh pernah diikuti Subject + Verb."
  },
  {
    id: "ts-91",
    category: "toefl_structure",
    number: 91,
    question: "_____ the heavy rain continued all afternoon, the outdoor ceremony proceeded as planned.",
    options: ["Despite", "In spite of", "Even though", "During"],
    answerIndex: 2,
    explanation: "Bagian pertama merupakan klausa lengkap ('the heavy rain continued...') yang bertentangan dengan induk kalimat, sehingga memerlukan konjungsi pertentangan 'Even though'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "Ada subjek 'the heavy rain' + verb 'continued' ➔ wajib pilih konjungsi (Even though)."
  },
  {
    id: "ts-92",
    category: "toefl_structure",
    number: 92,
    question: "They worked overtime _____ they could complete the audit before the deadline.",
    options: ["so that", "because of", "in spite of", "for"],
    answerIndex: 0,
    explanation: "Klausa 'they could complete...' menyatakan tujuan dengan pola lengkap Subject + Verb, sehingga konjungsi tujuan yang tepat adalah 'so that'.",
    grammarFocus: "16. Conjunction",
    difficulty: "Mudah",
    mnemonicTip: "'So that + S + can/could/will/would' digunakan untuk menyatakan tujuan."
  },

  // ==========================================
  // TOPIK 17: PREPOSITION (6 SOAL)
  // ==========================================
  {
    id: "ts-93",
    category: "toefl_structure",
    number: 93,
    question: "Identify the error: She [A: is] very [B: good] [C: on] playing [D: the piano].",
    options: ["is", "good", "on", "the piano"],
    answerIndex: 2,
    explanation: "Untuk menyatakan kecakapan atau keahlian dalam suatu aktivitas, adjektiva 'good' berpasangan baku dengan preposisi 'at' ('good at playing the piano'), bukan 'on'.",
    grammarFocus: "17. Preposition",
    difficulty: "Mudah",
    mnemonicTip: "Kolokasi keahlian: good AT / bad AT / skilled AT + Noun/Gerund."
  },
  {
    id: "ts-94",
    category: "toefl_structure",
    number: 94,
    question: "Identify the error: Sharon [A: is] [B: different] [C: of] other women [D: I know].",
    options: ["is", "different", "of", "I know"],
    answerIndex: 2,
    explanation: "Dalam bahasa Inggris tulis standar TOEFL, kata 'different' dipasangkan secara baku dengan preposisi 'from' ('different from'), bukan 'of'.",
    grammarFocus: "17. Preposition",
    difficulty: "Mudah",
    mnemonicTip: "Pasangan baku: different FROM, similar TO, the same AS."
  },
  {
    id: "ts-95",
    category: "toefl_structure",
    number: 95,
    question: "Success in the project depends heavily _____ effective communication among team members.",
    options: ["at", "on", "for", "with"],
    answerIndex: 1,
    explanation: "Kata kerja 'depend' berpasangan tetap dengan preposisi 'on' ('depend on' / 'rely on').",
    grammarFocus: "17. Preposition",
    difficulty: "Mudah",
    mnemonicTip: "Depend ON / rely ON / focus ON selalu memakai preposisi 'on'."
  },
  {
    id: "ts-96",
    category: "toefl_structure",
    number: 96,
    question: "He walked _____ the park to meet his friends after work.",
    options: ["on", "at", "to", "of"],
    answerIndex: 2,
    explanation: "Kata kerja pergerakan menuju tujuan ('walked') memerlukan preposisi arah 'to' ('walked to the park').",
    grammarFocus: "17. Preposition",
    difficulty: "Mudah",
    mnemonicTip: "Preposisi arah tujuan setelah go/walk/drive/travel adalah 'to'."
  },
  {
    id: "ts-97",
    category: "toefl_structure",
    number: 97,
    question: "Identify the error: We are [A: interested] [B: on] [C: applying] for the [D: research] position.",
    options: ["interested", "on", "applying", "research"],
    answerIndex: 1,
    explanation: "Adjektiva 'interested' berpasangan baku dengan preposisi 'in' ('interested in applying'), bukan 'on'.",
    grammarFocus: "17. Preposition",
    difficulty: "Mudah",
    mnemonicTip: "Interested IN + Noun/V-ing; jangan tertukar dengan keen ON."
  },
  {
    id: "ts-98",
    category: "toefl_structure",
    number: 98,
    question: "The committee is looking forward _____ the final report next week.",
    options: ["to receive", "receiving", "to receiving", "receive"],
    answerIndex: 2,
    explanation: "Pada frasa 'look forward to', kata 'to' adalah preposisi (bukan penanda infinitive) sehingga wajib diikuti gerund (V-ing): 'to receiving'.",
    grammarFocus: "17. Preposition",
    difficulty: "Sedang",
    mnemonicTip: "Frasa berakhiran preposisi 'to' (look forward to, be used to, object to) selalu diikuti V-ing."
  },

  // ==========================================
  // TOPIK 18: INTERJECTION (5 SOAL)
  // ==========================================
  {
    id: "ts-99",
    category: "toefl_structure",
    number: 99,
    question: "_____! That sharp corner of the table really hurt my foot.",
    options: ["Hooray", "Ouch", "Oops", "Bravo"],
    answerIndex: 1,
    explanation: "Interjeksi 'Ouch!' digunakan secara spesifik untuk mengekspresikan rasa sakit fisik yang tiba-tiba.",
    grammarFocus: "18. Interjection",
    difficulty: "Mudah",
    mnemonicTip: "Ouch (sakit), Oops (salah kecil), Hooray/Bravo (sorak gembira)."
  },
  {
    id: "ts-100",
    category: "toefl_structure",
    number: 100,
    question: "Identify the error: [A: Wow]! [B: that] sunset over the [C: mountains] was [D: amazing]!",
    options: ["Wow", "that", "mountains", "amazing"],
    answerIndex: 1,
    explanation: "Apabila interjeksi kuat diakhiri tanda seru ('Wow!'), kalimat yang menyusul di belakangnya merupakan kalimat baru sehingga kata pertama wajib diawali huruf kapital ('That').",
    grammarFocus: "18. Interjection",
    difficulty: "Mudah",
    mnemonicTip: "Setelah tanda seru (!), awal kalimat berikutnya harus huruf kapital; setelah koma (,), huruf kecil."
  },
  {
    id: "ts-101",
    category: "toefl_structure",
    number: 101,
    question: "_____, I think we need to come up with a new plan before tomorrow's meeting.",
    options: ["Um", "Ouch", "Yuck", "Alas"],
    answerIndex: 0,
    explanation: "Interjeksi 'Um' (diikuti koma) digunakan untuk menyatakan jeda berpikir atau keraguan ringan dalam percakapan sebelum menyampaikan pendapat.",
    grammarFocus: "18. Interjection",
    difficulty: "Mudah",
    mnemonicTip: "Um/Uh = jeda berpikir; Yuck = jijik; Alas = duka/penyesalan."
  },
  {
    id: "ts-102",
    category: "toefl_structure",
    number: 102,
    question: "_____! Our university debate team just won the national championship!",
    options: ["Alas", "Ouch", "Hooray", "Oops"],
    answerIndex: 2,
    explanation: "Interjeksi 'Hooray!' mengekspresikan kegembiraan, euforia, atau perayaan atas sebuah kemenangan.",
    grammarFocus: "18. Interjection",
    difficulty: "Mudah",
    mnemonicTip: "Cocokkan emosi kalimat dengan makna interjeksinya: menang/perayaan ➔ Hooray!"
  },
  {
    id: "ts-103",
    category: "toefl_structure",
    number: 103,
    question: "_____, I spilled my juice all over the table by mistake!",
    options: ["Hooray", "Oops", "Bravo", "Shh"],
    answerIndex: 1,
    explanation: "Interjeksi 'Oops' dipakai sebagai reaksi spontan saat menyadari kesalahan atau kecelakaan kecil yang tidak disengaja.",
    grammarFocus: "18. Interjection",
    difficulty: "Mudah",
    mnemonicTip: "Kesalahan kecil/tidak sengaja ➔ Oops; meminta diam ➔ Shh."
  }
];
