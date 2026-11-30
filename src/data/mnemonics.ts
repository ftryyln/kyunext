import { MnemonicCard } from '@/types/mnemonic';

export const mnemonicCards: MnemonicCard[] = [
  {
    id: 'rumus-ana',
    title: 'Rune ANA: The Conduit Shield',
    subtitle: 'Kapan Wajib Memasang To Be?',
    badge: 'PASSIVE PERK 01',
    category: 'auxiliary',
    analogy: 'Bahasa Indonesia bisa langsung bilang "Saya senang" atau "Dia dokter". Tapi Bahasa Inggris TIDAK BISA! Kalimat harus punya "mesin" (kata kerja). Jika tidak ada kata kerja gerak, Anda WAJIB pasang "To Be" sebagai jembatan ke ANA (Adjective, Noun, Adverb).',
    rule: 'Subject + To Be (am/is/are/was/were/been) + A.N.A (Adjective / Noun / Adverb)',
    wrongExample: 'She doctor in this hospital. / I very happy today.',
    rightExample: 'She IS a doctor in this hospital. / I AM very happy today.',
    whyWrong: 'Kata "doctor" adalah Noun (kata benda) dan "happy" adalah Adjective (kata sifat). Tanpa to be, kalimatnya tidak memiliki predikat (mati).',
    quickCheck: 'Tanyakan: Apakah kata setelah subjek adalah aksi fisik? Jika BUKAN aksi (seperti sifat, profesi, tempat), WAJIB gunakan to be!'
  },
  {
    id: 'hukum-v1-murni',
    title: 'Hukum V1 Murni: The Stripping Command',
    subtitle: 'Modal & Did Melucuti Semua Imbuhan!',
    badge: 'PASSIVE PERK 02',
    category: 'formula',
    analogy: 'Bayangkan kata kerja seperti prajurit yang memakai armor (-s, -es, -ed, -ing). Begitu ada Komandan "Modal" (will, would, can, must) atau "DID/DOES", prajurit itu WAJIB melepaskan semua armor kembali ke wujud aslinya (V1 murni tanpa embel-embel)!',
    rule: 'Modal (will, would, shall, should, must, can, could, may, might) + V1 MURNI. Begitu pula dengan DO / DOES / DID + V1 MURNI.',
    wrongExample: 'He didn\'t went to office. / She will travels abroad tomorrow.',
    rightExample: 'He didn\'t GO to office. / She will TRAVEL abroad tomorrow.',
    whyWrong: 'Kesalahan paling sering terjadi karena pembicara merasa lampau maka harus "went". Padahal lampaunya sudah diserap habis oleh "DID".',
    quickCheck: 'Kapanpun Anda melihat kata "did", "didn\'t", "will", "must", pastikan kata kerja setelahnya adalah V1 polos tanpa huruf tambahan apapun!'
  },
  {
    id: 'keluarga-perfect-v3',
    title: 'Bloodline Perfect: The V3 Heritage',
    subtitle: 'Have / Has / Had Wajib Berjodoh dengan V3',
    badge: 'PASSIVE PERK 03',
    category: 'formula',
    analogy: 'Semua anggota clan bermarga "Perfect" (Present Perfect, Past Perfect, Future Perfect) memiliki DNA yang sama: kata kerjanya WAJIB berbentuk V3 (Past Participle). Jangan pernah jodohkan HAVE/HAS/HAD dengan V1 atau V2!',
    rule: 'Have / Has / Had + Verb 3 (atau "been" jika nominal ANA)',
    wrongExample: 'I have finish my work. / She has wrote three letters.',
    rightExample: 'I have FINISHED my work. / She has WRITTEN three letters.',
    whyWrong: '"Finish" adalah V1, "wrote" adalah V2. Pasangan baku untuk have/has adalah V3 (finished, written).',
    quickCheck: 'Lihat kata have/has/had? Cek langsung kata berikutnya: apakah itu V3 atau been? Jika bukan, segera perbaiki!'
  },
  {
    id: 'continuous-kawin-tobe',
    title: 'Continuous Bond: Soulmates of To Be & -ING',
    subtitle: '-ING Tidak Boleh Menjomblo!',
    badge: 'PASSIVE PERK 04',
    category: 'formula',
    analogy: 'Bentuk -ing itu seperti layang-layang tempur, tidak bisa terbang sendirian tanpa tali kekang "To Be". Jangan pernah melepas kata -ing sendirian tanpa to be di depannya (am/is/are/was/were/be/been).',
    rule: 'Continuous = [To Be yang sesuai waktu] + [Verb-ing]',
    wrongExample: 'I cooking dinner right now. / She watching TV when I called.',
    rightExample: 'I AM cooking dinner right now. / She WAS watching TV when I called.',
    whyWrong: 'Bentuk -ing sendirian adalah participle atau gerund, bukan kata kerja predikat yang sah.',
    quickCheck: 'Setiap kali mau bilang "sedang...", cek dulu: sudahkah Anda memasang to be sebelum akhiran -ing?'
  },
  {
    id: 'stative-verbs-anti-ing',
    title: 'Mind Shield: Stative Verbs Anti-ING',
    subtitle: 'Kebal Terhadap Efek Progresif!',
    badge: 'PASSIVE PERK 05',
    category: 'trap',
    analogy: 'Pikiran dan perasaan bukanlah aksi fisik yang bisa dilihat mata. Kata seperti "tahu", "mengerti", "percaya", dan "suka" beroperasi di alam batin, sehingga secara alami TIDAK BOLEH dibuat continuous (-ing)!',
    rule: 'Kata kerja statif (know, believe, understand, love, hate, want, need, remember, prefer) HARUS selalu memakai Simple Tense, BUKAN Continuous.',
    wrongExample: 'I am knowing the answer. / She is understanding the lecture now.',
    rightExample: 'I KNOW the answer. / She UNDERSTANDS the lecture now.',
    whyWrong: 'Dalam tata bahasa baku Inggris, proses kognitif dan status mental tidak memiliki progresif temporal bersinambung.',
    quickCheck: 'Apakah kata kerja tersebut berupa aksi fisik (lari, makan, ketik) atau aktivitas batin (tahu, percaya)? Jika batin, hindari -ing!'
  },
  {
    id: 'subject-verb-agreement-s-es',
    title: 'Singular Instinct: Craving The S-Blade',
    subtitle: 'He, She, It Selalu Butuh Huruf -S',
    badge: 'PASSIVE PERK 06',
    category: 'spelling',
    analogy: 'He, She, It (orang ketiga tunggal) adalah karakter solo yang bertarung sendirian. Karena itu mereka selalu membawa buff pedang "S" (s/es, is, has, does, was). Sebaliknya, I, You, They, We sudah membentuk party ramai sehingga tidak butuh buff -s!',
    rule: 'Subjek Tunggal (He, She, It, John) -> V1+s/es, is, has, does, was. Subjek Jamak (They, We, Books) -> V1, are, have, do, were.',
    wrongExample: 'The director speak very clearly. / Every employee have an ID.',
    rightExample: 'The director SPEAKS very clearly. / Every employee HAS an ID.',
    whyWrong: '"The director" dan "Every employee" adalah subjek tunggal yang mewajibkan kata kerja dengan akhiran -s atau "has".',
    quickCheck: 'Ganti subjek dengan kata ganti: apakah bisa diganti "He", "She", atau "It"? Jika ya, pasang akhiran -s!'
  }
];
