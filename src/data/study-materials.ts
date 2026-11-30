export interface StudyLiterature {
  title: string;
  authorOrPublisher: string;
  type: 'Buku Rujukan' | 'Regulasi Negara' | 'Riset & Jurnal' | 'Portal Resmi';
  relevantTopic: string;
  url?: string;
}

export interface StudyArticle {
  id: string;
  category: 'twk' | 'tiu' | 'tkp' | 'english_reading' | 'english_vocab';
  categoryLabel: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  badge: string;
  badgeColor: string; // Tailwind class
  summary: string;
  sections: {
    heading: string;
    content: string; // Markdown / formatted text
    bulletPoints?: string[];
    tipsOrTraps?: string;
  }[];
  keyTakeaways: string[];
  literatures: StudyLiterature[];
}

export const STUDY_MATERIAL_CATEGORIES = [
  { id: 'all', label: 'Semua Materi' },
  { id: 'twk', label: 'TWK (Wawasan Kebangsaan)' },
  { id: 'tiu', label: 'TIU (Logika & Hitung Cepat)' },
  { id: 'tkp', label: 'TKP (Pola Pikir ASN)' },
  { id: 'english_reading', label: 'TOEFL Reading & Strategi' },
  { id: 'english_vocab', label: 'Kosakata Akademik (AWL)' },
] as const;

export const STUDY_ARTICLES: StudyArticle[] = [
  // =========================================================================
  // TWK 1: PANCASILA
  // =========================================================================
  {
    id: 'twk-pancasila-lengkap',
    category: 'twk',
    categoryLabel: 'TWK (Wawasan Kebangsaan)',
    title: 'Pancasila: Sejarah Perumusan, 3 Dimensi & Butir Pengamalan',
    subtitle: 'Bedah filosofi dasar negara, kronologi BPUPKI/PPKI, dan implementasi nilai instrumental & praksis',
    readTimeMinutes: 7,
    badge: 'Materi Wajib TWK',
    badgeColor: 'bg-yellow-300',
    summary: 'Pancasila bukan sekadar hafalan lima sila, melainkan filsafat hidup bangsa Indonesia yang mencakup nilai dasar, instrumental, dan praksis dalam menghadapi persoalan bernegara.',
    sections: [
      {
        heading: '1. Kronologi Sejarah Perumusan Pancasila',
        content: 'Perumusan dasar negara berawal dari Sidang Pertama BPUPKI (29 Mei – 1 Juni 1945). Tiga tokoh utama menyampaikan gagasan dasar negara:\n\n• Mohammad Yamin (29 Mei 1945): Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat.\n• Mr. Soepomo (31 Mei 1945): Teori Negara Integralistik/Persatuan, Kekeluargaan, Keseimbangan Lahir Batin, Musyawarah, Keadilan Rakyat.\n• Ir. Soekarno (1 Juni 1945): Kebangsaan Indonesia, Internasionalisme/Peri Kemanusiaan, Mufakat/Demokrasi, Kesejahteraan Sosial, Ketuhanan yang Berkebudayaan. Kelima sila diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, Ketuhanan), dan diperas lagi menjadi Ekasila (Gotong Royong). Tanggal 1 Juni ditetapkan sebagai Hari Lahir Pancasila.\n\nPada 22 Juni 1945, Panitia Sembilan merumuskan Piagam Jakarta (Jakarta Charter). Perubahan penting terjadi pada 18 Agustus 1945 oleh PPKI, di mana frasa "dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya" diubah menjadi "Ketuhanan Yang Maha Esa" demi menjaga keutuhan Republik Indonesia.',
        bulletPoints: [
          'Sidang BPUPKI I: 29 Mei – 1 Juni 1945 (Perumusan Konsep)',
          'Piagam Jakarta: 22 Juni 1945 (Panitia Sembilan)',
          'Pengesahan Resmi: 18 Agustus 1945 oleh PPKI bersama UUD 1945',
          'Dekrit Presiden 5 Juli 1959: Menetapkan kembali ke UUD 1945 dan mengakui Piagam Jakarta menjiwai UUD 1945'
        ]
      },
      {
        heading: '2. Tiga Tingkatan Nilai dalam Pancasila',
        content: 'Dalam tata hukum dan etika bernegara, nilai-nilai Pancasila terbagi menjadi tiga hierarki:\n\n1. Nilai Dasar: Hakikat dari kelima sila yang bersifat mutlak, universal, abadi, dan tidak berubah sepanjang masa (Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan).\n2. Nilai Instrumental: Penjabaran lebih lanjut dari nilai dasar dalam bentuk norma hukum dan kelembagaan negara, seperti UUD 1945, UU, Peraturan Pemerintah, dan ketetapan perundang-undangan.\n3. Nilai Praksis: Realisasi nilai instrumental dalam interaksi kehidupan nyata sehari-hari masyarakat dan aparat birokrasi.',
        tipsOrTraps: 'Jebakan Soal: Jika ditanya "Undang-Undang Nomor 20 Tahun 2003 tentang Sisdiknas merupakan wujud nilai apa?", jawabannya adalah Nilai Instrumental. Namun jika ditanya "Perilaku guru yang mendidik dengan adil tanpa diskriminasi", jawabannya adalah Nilai Praksis.'
      },
      {
        heading: '3. Intisari Butir Pengamalan Sila 1 s.d. Sila 5',
        content: 'Bedah butir pengamalan TAP MPR No. I/MPR/2003 yang sering keluar pada studi kasus penalaran:\n\n• Sila 1 (Ketuhanan): Menghormati kebebasan beribadah, tidak memaksakan agama kepada orang lain, toleransi antarumat beragama.\n• Sila 2 (Kemanusiaan): Mengakui persamaan derajat, hak, dan kewajiban tanpa membedakan suku/ras/agama, gemar melakukan kegiatan kemanusiaan, berani membela kebenaran dan keadilan.\n• Sila 3 (Persatuan): Menempatkan persatuan, kesatuan, kepentingan bangsa di atas kepentingan pribadi/golongan, bangga sebagai bangsa Indonesia, cinta tanah air.\n• Sila 4 (Kerakyatan): Mengutamakan musyawarah untuk mufakat, tidak memaksakan kehendak kepada orang lain, menghormati hasil musyawarah bersama.\n• Sila 5 (Keadilan Sosial): Menjaga keseimbangan antara hak dan kewajiban, tidak bersifat boros dan bergaya hidup mewah, suka bekerja keras, menghargai hasil karya orang lain, suka memberi pertolongan.',
        bulletPoints: [
          'Memakai produk dalam negeri = Pengamalan Sila ke-3',
          'Membantu korban bencana alam = Pengamalan Sila ke-2',
          'Tidak memaksakan pendapat dalam rapat = Pengamalan Sila ke-4',
          'Menghargai hak cipta / karya orang lain = Pengamalan Sila ke-5'
        ]
      }
    ],
    keyTakeaways: [
      'Pancasila lahir melalui pemikiran kompromis negarawan demi keutuhan wilayah nusantara.',
      'Bedakan dengan tegas Nilai Dasar (prinsip), Nilai Instrumental (regulasi hukum), dan Nilai Praksis (aksi nyata).',
      'Soal TWK model sekarang berbentuk studi kasus implementasi, bukan sekadar menyebut nomor butir.'
    ],
    literatures: [
      {
        title: 'Risalah Sidang BPUPKI & PPKI 29 Mei – 19 Agustus 1945',
        authorOrPublisher: 'Sekretariat Negara Republik Indonesia (1995)',
        type: 'Buku Rujukan',
        relevantTopic: 'Transkrip pidato asli M. Yamin, Soepomo, Soekarno, dan Piagam Jakarta',
        url: 'https://setneg.go.id'
      },
      {
        title: 'Pancasila Secara Ilmiah Populer',
        authorOrPublisher: 'Prof. Drs. Notonagoro, S.H. (Penerbit Bumi Aksara)',
        type: 'Buku Rujukan',
        relevantTopic: 'Kajian ontologis, epistemologis, dan tingkatan nilai (dasar, instrumental, praksis)'
      },
      {
        title: 'Ketetapan MPR RI Nomor I/MPR/2003',
        authorOrPublisher: 'Majelis Permusyawaratan Rakyat RI',
        type: 'Regulasi Negara',
        relevantTopic: 'Penetapan 45 butir-butir pengamalan Pancasila modern'
      },
      {
        title: 'Pusat Edukasi & Penguatan Ideologi Pancasila',
        authorOrPublisher: 'Badan Pembinaan Ideologi Pancasila (BPIP RI)',
        type: 'Portal Resmi',
        relevantTopic: 'Kajian aktualisasi nilai Pancasila dalam kebijakan birokrasi',
        url: 'https://bpip.go.id'
      }
    ]
  },

  // =========================================================================
  // TWK 2: UUD 1945
  // =========================================================================
  {
    id: 'twk-uud1945-amandemen',
    category: 'twk',
    categoryLabel: 'TWK (Wawasan Kebangsaan)',
    title: 'UUD 1945 & Sejarah 4 Kali Amandemen (1999–2002)',
    subtitle: 'Rangkuman pasal krusial, pemisahan kekuasaan trias politica, dan wewenang lembaga negara',
    readTimeMinutes: 8,
    badge: 'Konstitusi Negara',
    badgeColor: 'bg-emerald-300',
    summary: 'Undang-Undang Dasar 1945 telah mengalami empat tahapan amandemen pasca-reformasi. Memahami perubahan pasal kekuasaan presiden, lembaga peradilan, dan jaminan HAM adalah kunci skor tinggi TWK.',
    sections: [
      {
        heading: '1. Mengapa Pembukaan UUD 1945 Tidak Boleh Diubah?',
        content: 'Kesepakatan dasar Panitia Ad Hoc MPR saat melakukan amandemen:\n1. Tidak mengubah Pembukaan UUD 1945.\n2. Tetap mempertahankan Negara Kesatuan Republik Indonesia (NKRI).\n3. Mempertegas sistem pemerintahan presidensial.\n4. Penjelasan UUD 1945 ditiadakan, hal-hal normatif dimasukkan ke dalam pasal-pasal.\n5. Perubahan dilakukan secara adendum (menyambung tanpa menghilangkan teks lama).\n\nPembukaan UUD 1945 tidak boleh diubah karena memuat staatsfundamentalnorm (pokok kaidah negara yang fundamental), cita-cita kemerdekaan, dasar filsafat Pancasila, dan tujuan berdirinya Negara Kesatuan Republik Indonesia. Mengubah Pembukaan sama artinya dengan membubarkan negara proklamasi 17 Agustus 1945.',
        bulletPoints: [
          'Alinea I: Hak kemerdekaan segala bangsa & anti penjajahan',
          'Alinea II: Perjuangan pergerakan kemerdekaan menuju negara merdeka, bersatu, berdaulat, adil, dan makmur',
          'Alinea III: Kemerdekaan atas berkat rahmat Allah Yang Maha Kuasa (spiritual)',
          'Alinea IV: 4 Tujuan negara, pembentukan UUD, bentuk republik, dan sila-sila Pancasila'
        ]
      },
      {
        heading: '2. Peta 4 Tahap Amandemen UUD 1945 (1999–2002)',
        content: 'Rincian fokus tiap tahun amandemen:\n\n• Amandemen I (19–10–1999): Membatasi kekuasaan Presiden. Pasal 7 diubah: Presiden dan Wapres memegang jabatan selama 5 tahun dan dapat dipilih kembali hanya untuk 1 kali masa jabatan (maksimal 2 periode).\n• Amandemen II (18–08–2000): Fokus pada Otonomi Daerah (Pasal 18), Hak Asasi Manusia (Pasal 28A–28J), Pertahanan Keamanan (TNI & POLRI, Pasal 30), dan Lambang Negara.\n• Amandemen III (09–11–2001): Kedaulatan di tangan rakyat dilaksanakan menurut UUD (Pasal 1 ayat 2), Indonesia adalah negara hukum (Pasal 1 ayat 3), Pemilihan Presiden & Wapres secara langsung, pembentukan lembaga baru: Mahkamah Konstitusi (MK), Dewan Perwakilan Daerah (DPD), dan Komisi Yudisial (KY).\n• Amandemen IV (10–08–2002): Menghapus DPA (Dewan Pertimbangan Agung), ketentuan Bank Sentral (Pasal 23D), anggaran pendidikan minimal 20% dari APBN/APBD (Pasal 31 ayat 4), serta tata cara perubahan pasal UUD (Pasal 37).',
        tipsOrTraps: 'Trik Mengingat Cepat:\n• 1999 (I): Presiden (pembatasan periode)\n• 2000 (II): Daerah & HAM\n• 2001 (III): Pemilu Langsung, MK, DPD, KY\n• 2002 (IV): Pendidikan 20%, Bank Sentral, Hapus DPA'
      },
      {
        heading: '3. Wewenang Lembaga Peradilan (MA vs MK vs KY)',
        content: 'Perbedaan tugas yang paling sering diuji dalam tes CPNS:\n\n• Mahkamah Agung (MA): Mengadili pada tingkat kasasi, menguji peraturan perundang-undangan di bawah Undang-Undang terhadap Undang-Undang (contoh: Perpres atau Perda terhadap UU), serta memberikan pertimbangan grasi dan rehabilitasi kepada Presiden.\n• Mahkamah Konstitusi (MK): Memiliki 4 wewenang dan 1 kewajiban:\n  1. Menguji Undang-Undang terhadap UUD 1945 (Judicial Review UU).\n  2. Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD.\n  3. Memutus pembubaran partai politik.\n  4. Memutus perselisihan hasil pemilihan umum (PHPU).\n  5. Kewajiban: Memutus pendapat DPR mengenai dugaan pelanggaran hukum oleh Presiden/Wapres (proses impeachment).\n• Komisi Yudisial (KY): Lembaga mandiri yang berwenang mengusulkan pengangkatan hakim agung dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.',
        bulletPoints: [
          'Uji UU terhadap UUD 1945 = Mahkamah Konstitusi (MK)',
          'Uji Perda/Perpres terhadap UU = Mahkamah Agung (MA)',
          'Pemberian Amnesti & Abolisi oleh Presiden = Memerlukan pertimbangan DPR',
          'Pemberian Grasi & Rehabilitasi oleh Presiden = Memerlukan pertimbangan MA'
        ]
      }
    ],
    keyTakeaways: [
      'Amandemen dilakukan sebanyak 4 kali berturut-turut pada Sidang Tahunan MPR 1999, 2000, 2001, dan 2002.',
      'Presiden tidak lagi bertanggung jawab kepada MPR, melainkan kepada rakyat melalui konstitusi.',
      'Pasal 37 mensyaratkan usul perubahan pasal diajukan sekurang-kurangnya 1/3 anggota MPR, dihadiri 2/3 anggota MPR, dan disetujui 50% + 1 anggota.'
    ],
    literatures: [
      {
        title: 'Naskah Komprehensif Perubahan UUD NRI 1945: Buku I s.d. X',
        authorOrPublisher: 'Sekretariat Jenderal dan Kepaniteraan Mahkamah Konstitusi RI (2010)',
        type: 'Dokumen Negara' as any,
        relevantTopic: 'Risalah otentik rapat Panitia Ad Hoc I & II MPR dalam merumuskan Pasal 1 s.d. 37',
        url: 'https://mkri.id'
      },
      {
        title: 'Konstitusi dan Konstitusionalisme Indonesia',
        authorOrPublisher: 'Prof. Dr. Jimly Asshiddiqie, S.H. (Penerbit Sinar Grafika)',
        type: 'Buku Rujukan',
        relevantTopic: 'Teori pemisahan kekuasaan (Checks and Balances), fungsi MK, dan jaminan hak konstitusional'
      },
      {
        title: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
        authorOrPublisher: 'Majelis Permusyawaratan Rakyat RI',
        type: 'Regulasi Negara',
        relevantTopic: 'Teks resmi konstitusi pasca 4 tahapan amandemen (1999–2002)'
      }
    ]
  },

  // =========================================================================
  // TWK 3: BELA NEGARA & SEJARAH PERJUANGAN
  // =========================================================================
  {
    id: 'twk-bela-negara-sejarah',
    category: 'twk',
    categoryLabel: 'TWK (Wawasan Kebangsaan)',
    title: 'Bela Negara, Geopolitik Nusantara & Diplomasi Kemerdekaan',
    subtitle: '5 Nilai dasar bela negara, Deklarasi Djuanda, dan kronologi perjanjian Linggarjati hingga KMB',
    readTimeMinutes: 7,
    badge: 'Integritas & NKRI',
    badgeColor: 'bg-rose-300',
    summary: 'Bela negara bukan hanya tugas militer bersenjata, melainkan tekad, sikap, dan perilaku setiap warga negara dalam menjaga kedaulatan NKRI sesuai profesi masing-masing.',
    sections: [
      {
        heading: '1. Lima Nilai Dasar Bela Negara (UU No. 23 Tahun 2019)',
        content: 'Berdasarkan regulasi resmi pertahanan negara, setiap warga negara wajib mengimplementasikan 5 nilai dasar bela negara:\n\n1. Cinta Tanah Air: Mengenal dan mencintai wilayah nusantara, menjaga nama baik bangsa, bangga menggunakan produk anak bangsa, menjaga kelestarian lingkungan hidup.\n2. Kesadaran Berbangsa dan Bernegara: Menjalankan hak dan kewajiban sesuai peraturan yang berlaku, menghargai keragaman suku dan budaya, berpartisipasi aktif dalam organisasi masyarakat/profesi.\n3. Setia pada Pancasila sebagai Ideologi Negara: Mengamalkan nilai-nilai Pancasila dalam keseharian, menjadikan Pancasila sebagai pemersatu bangsa dan benteng dari radikalisme.\n4. Rela Berkorban untuk Bangsa dan Negara: Bersedia mengorbankan waktu, tenaga, dan pikiran untuk kemajuan masyarakat, mendahulukan kepentingan umum di atas kepentingan pribadi.\n5. Memiliki Kemampuan Awal Bela Negara: Secara psikis memiliki integritas, disiplin, kearifan lokal; secara fisik senantiasa menjaga kebugaran kesehatan dan ketangkasan diri.',
        tipsOrTraps: 'Contoh Soal Nyata: Seorang programmer ASN yang lembur membuat sistem pelayanan publik transparan agar tidak terjadi pungli adalah perwujudan nilai: "Rela Berkorban untuk Bangsa dan Negara" serta "Kemampuan Awal Bela Negara".'
      },
      {
        heading: '2. Wawasan Nusantara & Deklarasi Djuanda 1957',
        content: 'Sebelum tahun 1957, wilayah laut Indonesia mengacu pada ordonansi kolonial Belanda (Territoriale Zee en Maritieme Kringen Ordonnantie 1939) di mana laut teritorial hanya berjarak 3 mil dari garis pantai surut. Akibatnya, laut di antara pulau-pulau Jawa, Sumatra, dan Kalimantan dianggap sebagai laut bebas/internasional yang bebas dilayari kapal perang asing!\n\nPada 13 Desember 1957, Perdana Menteri Djuanda Kartawidjaja mencetuskan Deklarasi Djuanda yang menyatakan bahwa semua perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia adalah bagian integral dari wilayah kedaulatan NKRI. Perjuangan diplomasi ini akhirnya diakui dunia internasional dalam UNCLOS 1982 (Konvensi Hukum Laut PBB) yang menetapkan Indonesia sebagai Negara Kepulauan (Archipelagic State).',
        bulletPoints: [
          'Laut Teritorial: 12 mil laut ditarik dari garis pangkal kepulauan',
          'Zona Tambahan: 24 mil laut dari garis pangkal',
          'Zona Ekonomi Eksklusif (ZEE): 200 mil laut (hak eksklusif mengelola sumber daya alam laut)',
          'Landas Kontinen: Dasar laut hingga kedalaman 200 meter atau kelanjutan alamiah daratan'
        ]
      },
      {
        heading: '3. Empat Perjanjian Diplomasi Mempertahankan Kemerdekaan',
        content: 'Menghadapi agresi militer Belanda pasca-proklamasi, Indonesia menggabungkan perjuangan senjata dan diplomasi meja perundingan:\n\n1. Perjanjian Linggarjati (15 November 1946 / ditandatangani 25 Maret 1947): Delegasi RI dipimpin Sutan Sjahrir. Belanda mengakui de facto wilayah RI hanya atas Jawa, Madura, dan Sumatra. Belanda melanggar dengan Agresi Militer Belanda I (Juli 1947).\n2. Perjanjian Renville (8 Desember 1947 – 17 Januari 1948): Digelar di atas kapal perang AS, USS Renville. Delegasi RI dipimpin Amir Sjarifuddin. Menghasilkan Garis Demarkasi Van Mook yang merugikan RI karena mempersempit wilayah. Belanda melanggar kembali melalui Agresi Militer Belanda II (Desember 1948).\n3. Perjanjian Roem-Royen (7 Mei 1949): Mohammad Roem (RI) dan Herman van Roijen (Belanda). Menyetujui kembalinya pemerintah RI ke Yogyakarta dan rencana penyelenggaraan Konferensi Meja Bundar.\n4. Konferensi Meja Bundar / KMB (23 Agustus – 2 November 1949 di Den Haag): Delegasi RI dipimpin Drs. Mohammad Hatta. Menghasilkan pengakuan kedaulatan Republik Indonesia Serikat (RIS) tanpa syarat pada 27 Desember 1949, dengan penundaan penyelesaian masalah Irian Barat selama 1 tahun.',
        bulletPoints: [
          'Linggarjati (1946): De facto Jawa, Madura, Sumatra (Sutan Sjahrir)',
          'Renville (1947): Garis Van Mook yang merugikan (Amir Sjarifuddin)',
          'Roem-Royen (1949): Kembalinya ibu kota ke Yogyakarta (Mohammad Roem)',
          'KMB Den Haag (1949): Pengakuan kedaulatan penuh oleh Belanda (Mohammad Hatta)'
        ]
      }
    ],
    keyTakeaways: [
      'Bela negara profesi di masa damai berfokus pada profesionalitas, ketaatan hukum, dan integritas bebas korupsi.',
      'Deklarasi Djuanda 1957 mengubah konsep Indonesia dari negara terpecah-pecah oleh laut bebas menjadi negara kepulauan yang menyatu.',
      'Hafalkan urutan kronologis diplomasi: Linggarjati ➔ Renville ➔ Roem-Royen ➔ KMB.'
    ],
    literatures: [
      {
        title: 'Undang-Undang Nomor 23 Tahun 2019',
        authorOrPublisher: 'Pemerintah Republik Indonesia',
        type: 'Regulasi Negara',
        relevantTopic: 'Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara & 5 Nilai Dasar Bela Negara'
      },
      {
        title: 'Wawasan Nusantara & Geopolitik Ketahanan Nasional',
        authorOrPublisher: 'Lembaga Ketahanan Nasional (Lemhannas RI)',
        type: 'Buku Rujukan',
        relevantTopic: 'Konsep kesatuan wilayah kepulauan dan implementasi Deklarasi Djuanda'
      },
      {
        title: 'Sejarah Nasional Indonesia Jilid VI: Zaman Perang Kemerdekaan',
        authorOrPublisher: 'Marwati Djoened Poesponegoro & Nugroho Notosusanto (Balai Pustaka)',
        type: 'Buku Rujukan',
        relevantTopic: 'Kronologi perundingan Linggarjati, Renville, Roem-Royen, dan KMB 1949'
      },
      {
        title: 'United Nations Convention on the Law of the Sea (UNCLOS 1982)',
        authorOrPublisher: 'Perserikatan Bangsa-Bangsa (PBB)',
        type: 'Riset & Jurnal',
        relevantTopic: 'Hukum laut internasional: Batas 12 mil teritorial dan 200 mil Zona Ekonomi Eksklusif (ZEE)',
        url: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf'
      }
    ]
  },

  // =========================================================================
  // TIU: LOGIKA & HITUNG CEPAT
  // =========================================================================
  {
    id: 'tiu-silogisme-aljabar',
    category: 'tiu',
    categoryLabel: 'TIU (Logika & Hitung Cepat)',
    title: 'Logika Silogisme, Analogi Kata & Trik Aljabar Cepat TIU',
    subtitle: 'Kaidah modus ponens/tollens, hukum kuantor semua/sebagian, dan rumus efisiensi waktu hitung',
    readTimeMinutes: 8,
    badge: 'Trik Cepat TIU',
    badgeColor: 'bg-sky-200',
    summary: 'TIU menguji efisiensi berpikir logis dan matematis. Mengetahui pola penarikan kesimpulan silogisme dan rumus instan aritmetika sosial memangkas waktu pengerjaan dari 3 menit menjadi 40 detik per soal.',
    sections: [
      {
        heading: '1. Hukum Penarikan Kesimpulan Silogisme Resmi',
        content: 'Dalam logika matematika formal, ada 3 kaidah penarikan kesimpulan yang sah:\n\n1. Modus Ponens:\n   Premis 1: p ➔ q\n   Premis 2: p\n   Kesimpulan: q\n\n2. Modus Tollens:\n   Premis 1: p ➔ q\n   Premis 2: ~q (bukan q)\n   Kesimpulan: ~p (bukan p)\n\n3. Silogisme Hipotetis:\n   Premis 1: p ➔ q\n   Premis 2: q ➔ r\n   Kesimpulan: p ➔ r\n\n4. Aturan Kuantor (Semua vs Sebagian):\n• Jika satu premis bernilai Partikular ("Sebagian / Beberapa / Sementara / Ada"), maka kesimpulan WAJIB bernilai Partikular.\n• Jika satu premis bernilai Negatif ("Tidak / Bukan"), maka kesimpulan WAJIB bernilai Negatif.\n• Premis yang mengandung kata "Semua" + "Sebagian" ➔ Kesimpulannya SELALU diawali kata "Sebagian / Sementara". Jangan pernah memilih opsi yang diawali kata "Semua"!',
        tipsOrTraps: 'Contoh Klasik:\nPremis 1: Semua pegawai berdisiplin tinggi.\nPremis 2: Sebagian atlet adalah pegawai.\n➔ Kesimpulan SAH: "Sebagian atlet berdisiplin tinggi." (Pilihan yang menulis "Semua atlet..." langsung coret!).'
      },
      {
        heading: '2. Pola Hubungan Analogi Kata',
        content: 'Kunci menjawab analogi kata adalah membuat kalimat perantara yang presisi dan searah:\n\n• Hubungan Fungsi: MIKROSKOP : BAKTERI = TELESKOP : BINTANG (Alat untuk melihat objek kecil / jauh).\n• Hubungan Bagian ke Seluruh (Part to Whole): KELOPAK : BUNGA = KAMAR : RUMAH.\n• Hubungan Sebab - Akibat: HUJAN : BANJIR = KEMARAU : KEKERINGAN.\n• Hubungan Derajat Intensitas: HANGAT : PANAS = RINAI : BADAI (Tingkatan dari sedang ke ekstrem).\n• Hubungan Karakteristik Mutlak: EMAS : LOGAM = MAWAR : BUNGA (Klasifikasi taksonomi).',
        bulletPoints: [
          'Selalu buat kalimat penghubung dari kiri ke kanan yang konsisten.',
          'Jika kata pertama kata benda, pasangannya harus kata benda.',
          'Waspadai analogi terbalik (misal: Bintang : Teleskop adalah jebakan susunan).'
        ]
      },
      {
        heading: '3. Rumus Instan Aritmetika Sosial & Perbandingan',
        content: 'Rumus cepat yang sering keluar tanpa perlu menghitung persamaan panjang:\n\n1. Diskon Bertingkat (Contoh: Diskon 50% + 20%):\n   Rumus: Total Diskon = d1 + d2 - (d1 × d2 / 100)\n   Hitung: 50 + 20 - (50 × 20 / 100) = 70 - 10 = 60% (Bukan 70%!).\n\n2. Perbandingan Berbalik Nilai (Pekerja & Waktu Selesai):\n   Rumus: A1 × B1 = A2 × B2\n   Jika pekerjaan terhenti k hari:\n   Tambahan Pekerja = (Hari Berhenti × Pekerja Awal) / Sisa Hari Kerja.\n\n3. Waktu Berpapasan Dua Kendaraan:\n• Berlawanan arah (mendekat): t = Jarak Total / (Kecepatan 1 + Kecepatan 2)\n• Searah (menyusul): t = Selisih Jarak Awal / (Kecepatan Cepat - Kecepatan Lambat).',
        tipsOrTraps: 'Trik Pecahan Cepat: 1/6 = 16.67%, 1/8 = 12.5%, 3/8 = 37.5%, 5/8 = 62.5%, 1/3 = 33.33%, 2/3 = 66.67%. Mengingat angka ini menghemat 1 menit saat menyederhanakan desimal!'
      }
    ],
    keyTakeaways: [
      'Pada silogisme: Campuran "Semua" + "Sebagian" selalu menghasilkan "Sebagian".',
      'Pada diskon ganda: Total potongan selalu lebih kecil dari penjumlahan nominalnya.',
      'Kuasai rumus cepat pekerjaan terhenti untuk menjawab soal renovasi proyek CPNS dalam hitungan detik.'
    ],
    literatures: [
      {
        title: 'Introduction to Logic (14th Edition)',
        authorOrPublisher: 'Irving M. Copi, Carl Cohen, Kenneth McMahon (Routledge)',
        type: 'Buku Rujukan',
        relevantTopic: 'Hukum silogisme kategoris, Modus Ponens, Modus Tollens, dan fallacy logika'
      },
      {
        title: 'Discrete Mathematics and Its Applications (8th Edition)',
        authorOrPublisher: 'Kenneth H. Rosen (McGraw-Hill Education)',
        type: 'Buku Rujukan',
        relevantTopic: 'Kuantor universal, kuantor eksistensial, dan tabel kebenaran implikasi'
      },
      {
        title: 'Pedoman Resmi Penyusunan Butir Soal Tes Inteligensi Umum',
        authorOrPublisher: 'Badan Kepegawaian Negara & Kementerian PAN-RB RI',
        type: 'Regulasi Negara',
        relevantTopic: 'Kisi-kisi soal kemampuan verbal, numerik, dan figural SKD CPNS 2026'
      }
    ]
  },

  // =========================================================================
  // TKP: FORMULA SKOR 5
  // =========================================================================
  {
    id: 'tkp-strategi-skor-maksimal',
    category: 'tkp',
    categoryLabel: 'TKP (Pola Pikir ASN)',
    title: 'Formula Mindset Pilihan Jawaban Nilai 5 TKP CPNS',
    subtitle: 'Analisis 6 pilar penilaian dan cara mendeteksi opsi solutif tanpa emosional',
    readTimeMinutes: 6,
    badge: 'Tembus Passing Grade TKP',
    badgeColor: 'bg-pink-300',
    summary: 'TKP tidak memiliki jawaban salah bernilai 0 (skala nilai 1 sampai 5). Target peserta adalah konsisten mendeteksi opsi bernilai 5 dengan mengadopsi sudut pandang ASN profesional yang berintegritas tinggi.',
    sections: [
      {
        heading: '1. Karakteristik Jawaban Bernilai 5 pada Tiap Aspek',
        content: 'Dalam KepmenPANRB, butir soal TKP dirancang menguji 6 dimensi kompetensi kepribadian:\n\n1. Pelayanan Publik: Ciri opsi poin 5 adalah mendahulukan kepentingan masyarakat dengan ramah, cepat, dan sesuai SOP. Jangan memilih opsi yang menolak melayani karena jam kerja sudah hampir habis, dan jangan melanggar aturan hanya demi memuaskan komplain ilegal.\n2. Jejaring Kerja (Networking): Ciri opsi poin 5 adalah terbuka berkomunikasi, aktif berbagi informasi, dan mampu menyatukan perbedaan visi anggota tim demi mencapai target instansi.\n3. Sosial Budaya: Ciri opsi poin 5 adalah menghargai adat kebiasaan warga setempat, beradaptasi fleksibel saat dipindahtugaskan ke pelosok, dan tidak memicu prasangka primordial.\n4. Teknologi Informasi dan Komunikasi (TIK): Ciri opsi poin 5 adalah bersemangat mempelajari sistem digital baru, mendorong rekan kerja memanfaatkan aplikasi, dan tidak gagap teknologi.\n5. Profesionalisme: Ciri opsi poin 5 adalah menuntaskan pekerjaan secara berkualitas dan tepat waktu, tidak mencampuradukkan masalah keluarga ke dalam kantor, dan berani bertanggung jawab atas kesalahan pribadi.\n6. Anti Radikalisme: Ciri opsi poin 5 adalah setia pada Pancasila dan NKRI, peka terhadap indikasi ujaran kebencian di lingkungan kantor, serta berani melaporkan potensi radikalisme secara prosedural.',
        tipsOrTraps: 'Rumus Cepat: Jawaban bernilai 5 SELALU berupa tindakan nyata (Action-oriented), solutif, proaktif, dan tidak melimpahkan kesalahan kepada atasan, bawahan, atau sistem.'
      },
      {
        heading: '2. Cara Menghindari Jebakan Nilai 1 dan 2',
        content: 'Opsi yang pasti mendapat skor rendah (1 atau 2) memiliki ciri-ciri psikologis berikut:\n• Pasif / Menunggu arahan: Menunggu sampai atasan menegur baru bergerak.\n• Reaktif / Emosional: Marah-marah di media sosial saat mendapat perlakuan tidak menyenangkan dari pimpinan atau warga.\n• Lempar Tanggung Jawab: Menyalahkan rekan tim atau komputer yang lambat.\n• Individualistis: Menyelesaikan tugas sendiri lalu pulang tanpa peduli rekan satu divisi yang sedang kewalahan menyelesaikan deadline nasional.',
        bulletPoints: [
          'Hindari opsi yang hanya sekadar "memikirkan" tanpa ada langkah tindakan.',
          'Hindari opsi yang melanggar SOP meskipun tujuannya terkesan baik.',
          'Pilihlah jawaban yang menjadi jembatan solusi dan membawa ketenangan tim.'
        ]
      }
    ],
    keyTakeaways: [
      'Ambang batas TKP tahun 2026 adalah 166 poin dari maksimal 225 poin.',
      'Jawaban bernilai 5 memancarkan aura kedewasaan emosi, inisiatif, dan loyalitas pada negara.',
      'Jangan tinggalkan satu pun soal TKP kosong karena semua opsi memiliki poin (1–5).'
    ],
    literatures: [
      {
        title: 'Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara',
        authorOrPublisher: 'Presiden Republik Indonesia',
        type: 'Regulasi Negara',
        relevantTopic: 'Nilai Dasar ASN BerAKHLAK dan kode etik perilaku birokrasi',
        url: 'https://jdih.menpan.go.id'
      },
      {
        title: 'Keputusan Menteri PAN-RB RI Nomor 674 Tahun 2026',
        authorOrPublisher: 'Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi',
        type: 'Regulasi Negara',
        relevantTopic: 'Penetapan Nilai Ambang Batas SKD CPNS & Pembobotan Skor TKP 1 s.d. 5'
      },
      {
        title: 'Modul Core Values ASN BerAKHLAK',
        authorOrPublisher: 'Lembaga Administrasi Negara (LAN RI, 2021)',
        type: 'Buku Rujukan',
        relevantTopic: 'Panduan perilaku: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif'
      }
    ]
  },

  // =========================================================================
  // BAHASA INGGRIS: READING COMPREHENSION
  // =========================================================================
  {
    id: 'english-reading-mastery',
    category: 'english_reading',
    categoryLabel: 'TOEFL Reading & Strategi',
    title: 'Strategi Menaklukkan Reading Comprehension TOEFL & IELTS',
    subtitle: 'Teknik Skimming-Scanning, deteksi Main Idea, Context Clues, dan Inference Questions',
    readTimeMinutes: 7,
    badge: 'Reading Strategy',
    badgeColor: 'bg-emerald-300',
    summary: 'Bagian Reading Comprehension menguji kemampuan mengekstraksi informasi cepat dari bacaan akademik panjang tanpa harus menerjemahkan kata demi kata.',
    sections: [
      {
        heading: '1. Perbedaan Skimming vs Scanning',
        content: 'Banyak peserta kehabisan waktu karena membaca teks kata demi kata seperti membaca novel. Terapkan dua teknik navigasi visual:\n\n• Skimming (Membaca Sekilas untuk Gambaran Umum):\n  Tujuan: Menemukan ide pokok (Main Idea) dan alur argumen penulis.\n  Caranya: Baca paragraf pembuka secara utuh, lalu baca HANYA kalimat pertama (topic sentence) dan kalimat terakhir tiap paragraf pendukung, lalu baca paragraf penutup. Selesai dalam waktu 45 detik!\n\n• Scanning (Memindai Kata Kunci Spesifik):\n  Tujuan: Menjawab soal fakta detail (tahun, nama ilmuwan, istilah teknis, lokasi).\n  Caranya: Sorot kata kunci di pertanyaan (misal: "carbon dating" atau "1859"), gerakkan mata secara cepat seperti radar di teks hingga kata kunci tersebut terlihat, lalu baca 1 kalimat sebelum dan sesudah kata kunci.',
        tipsOrTraps: 'Urutan Mengerjakan: Jangan baca teks lengkap terlebih dahulu! Lakukan Skimming cepat 45 detik ➔ langsung baca soal nomor 1 ➔ gunakan Scanning untuk menemukan baris pembahasannya.'
      },
      {
        heading: '2. Cara Menjawab 4 Tipe Soal Reading Terpopuler',
        content: 'Pola strategi per tipe soal:\n\n1. Main Idea / Topic / Primary Purpose:\n• Pertanyaan: "What is the main idea of the passage?" atau "Which title best reflects the text?"\n• Trik: Gabungkan ide kalimat pertama paragraf 1 dan paragraf terakhir. Pilihan jawaban yang terlalu sempit (hanya membahas 1 paragraf) atau terlalu luas pasti SALAH.\n\n2. Stated Detail Questions (Fakta Langsung):\n• Pertanyaan: "According to the passage, why did...?"\n• Trik: Jawabannya SELALU merupakan parafrase (sinonim) dari kalimat di teks, bukan kalimat yang sama persis.\n\n3. Unstated / EXCEPT Questions:\n• Pertanyaan: "Which of the following is NOT mentioned in the passage?"\n• Trik: Tiga pilihan ada di teks, satu pilihan tidak disebutkan atau berlawanan fakta.\n\n4. Inference Questions (Penarikan Simpulan Tak Tertulis):\n• Pertanyaan: "It can be inferred from paragraph 2 that..." atau "The author implies that..."\n• Trik: Fakta tidak dituliskan secara eksplisit, tetapi merupakan kesimpulan logis 100% dari premis teks. Jangan berspekulasi di luar informasi teks!',
        bulletPoints: [
          'Main Idea = Cari di awal & akhir paragraf.',
          'Vocabulary in Context = Gantikan kata tersebut dengan opsi A/B/C/D, cek mana yang paling masuk akal.',
          'Pronoun Referent = Kata ganti (it, they, this) biasanya merujuk pada kata benda tepat sebelumnya.'
        ]
      }
    ],
    keyTakeaways: [
      'Jangan pernah terjebak membaca keseluruhan teks akademik sebelum melihat pertanyaan.',
      'Jawaban yang benar hampir selalu menggunakan sinonim / parafrase, bukan salinan kata mentah.',
      'Waspadai kata ekstrem dalam pilihan ganda (always, never, impossible, only) karena sering kali salah.'
    ],
    literatures: [
      {
        title: 'The Official Guide to the TOEFL iBT Test (6th Edition)',
        authorOrPublisher: 'Educational Testing Service (ETS / McGraw-Hill)',
        type: 'Buku Rujukan',
        relevantTopic: 'Format resmi pertanyaan Reading, skor skala 0–30, dan panduan identifikasi Inference'
      },
      {
        title: 'Longman Complete Course for the TOEFL Test: Preparation for the Computer and Paper Tests',
        authorOrPublisher: 'Deborah Phillips (Pearson Longman)',
        type: 'Buku Rujukan',
        relevantTopic: 'Kunci strategi Skills 1–14 Reading Comprehension dan teknik Skimming/Scanning'
      },
      {
        title: 'Reading Comprehension Success in 20 Minutes a Day',
        authorOrPublisher: 'Elizabeth Chesla (LearningExpress, New York)',
        type: 'Buku Rujukan',
        relevantTopic: 'Metode analisis Context Clues, struktur paragraf, dan pendeteksian nada penulis'
      }
    ]
  },

  // =========================================================================
  // BAHASA INGGRIS: KOSAKATA AKADEMIK (AWL)
  // =========================================================================
  {
    id: 'english-awl-vocabulary',
    category: 'english_vocab',
    categoryLabel: 'Kosakata Akademik (AWL)',
    title: '50 Kosakata Akademik (AWL) & Jebakan Struktur TOEFL',
    subtitle: 'Daftar kata frekuensi tinggi dalam riset ilmiah beserta kolokasi dan jebakan tata bahasa',
    readTimeMinutes: 8,
    badge: 'Academic Word List',
    badgeColor: 'bg-purple-300',
    summary: 'Academic Word List (AWL) adalah daftar kata ilmiah yang paling sering muncul dalam teks ujian TOEFL, IELTS, dan artikel jurnal internasional.',
    sections: [
      {
        heading: '1. Daftar 20 Kata Akademik Esensial Beserta Maknanya',
        content: 'Kuasai kata-kata berbobot tinggi ini untuk mendongkrak skor Structure dan Reading:\n\n1. Subsequent (adj) = Berikutnya / Terjadi setelahnya (Contoh: "Subsequent studies confirmed the hypothesis.")\n2. Coherent (adj) = Runtut / Masuk akal / Padu (Contoh: "A coherent argument.")\n3. Feasible (adj) = Layak / Memungkinkan untuk dieksekusi (Sinonim: viable, practicable)\n4. Diminish (v) = Berkurang / Menyusut (Sinonim: decrease, decline)\n5. Emphasize (v) = Menegaskan / Menitikberatkan (Sinonim: highlight, stress)\n6. Ambiguous (adj) = Bermakna ganda / Tidak jelas (Sinonim: unclear, vague)\n7. Inherent (adj) = Melekat secara alami (Contoh: "Inherent risks in investment.")\n8. Arbitrary (adj) = Sewenang-wenang / Acak tanpa pola logis (Sinonim: random)\n9. Scrutinize (v) = Memeriksa dengan sangat teliti (Sinonim: examine closely)\n10. Facilitate (v) = Mempermudah / Memfasilitasi (Contoh: "Technology facilitates learning.")\n11. Comprehensive (adj) = Menyeluruh / Lengkap (Bukan "komprehensif" sempit)\n12. Pragmatic (adj) = Praktis berorientasi hasil nyata (Sinonim: practical)\n13. Disparity (n) = Kesenjangan / Ketimpangan (Contoh: "Economic disparity.")\n14. Prevalent (adj) = Umum dijumpai / Marak (Sinonim: widespread)\n15. Elucidate (v) = Menjelaskan secara gamblang (Sinonim: clarify)\n16. Concur (v) = Setuju / Sepakat (Sinonim: agree)\n17. Substantiate (v) = Membuktikan kebenaran dengan bukti kuat (Sinonim: verify)\n18. Fluctuate (v) = Berfluktuasi / Naik turun tidak tetap\n19. Plausible (adj) = Masuk akal dan meyakinkan (Sinonim: believable)\n20. Advocate (v/n) = Mendukung / Membela (Sinonim: support)',
        tipsOrTraps: 'Peringatan False Friends: Kata "Comprehensive" artinya LENGKAP/MENYELURUH (bukan berarti dapat dimengerti/understandable). Kata "Subsequent" artinya BERIKUTNYA (bukan konsekuensi/consequence).'
      },
      {
        heading: '2. Lima Jebakan Struktur Kalimat Paling Mematikan di TOEFL',
        content: 'Ketahui rumus jebakan soal Structure TOEFL:\n\n1. Subject-Verb Agreement dengan Kata Jamak Semu:\n   Kata-kata seperti: Everyone, Someone, Nobody, Each, Either, Neither, Every SELALU dianggap TUNGGAL (Singular Verb).\n   Contoh Benar: "Each of the candidates **is** required to submit credentials." (Bukan "are").\n\n2. Parallel Structure (Keparalelan Bentuk):\n   Unsur yang dihubungkan kata hubung koordinatif (and, but, or) wajib memiliki bentuk gramatika setara.\n   Contoh Salah: "She enjoys reading, swimming, and **to dance**."\n   Contoh Benar: "She enjoys reading, swimming, and **dancing**."\n\n3. Inversi setelah Negative Adverb di Awal Kalimat:\n   Jika kalimat diawali kata negatif (Never, Rarely, Seldom, Scarcely, Hardly, Not only), posisi Subjek dan Verb WAJIB DIBALIK (seperti kalimat tanya).\n   Contoh Benar: "**Never have I seen** such a magnificent performance." (Bukan "Never I have seen").\n\n4. Dangling Modifier (Klausa Tanpa Subjek Jelas):\n   Contoh Salah: "Having finished the report, the computer was turned off." (Siapa yang menyelesaikan laporan? Bukan komputernya!).\n   Contoh Benar: "Having finished the report, **the analyst** turned off the computer."\n\n5. Penggunaan Double Comparative yang Salah:\n   Dilarang menggabungkan "more" dengan akhiran "-er" (contoh salah: "more easier", "more faster"). Cukup gunakan "easier" atau "more complex".',
        bulletPoints: [
          'Each / Every / Neither of + Noun Jamak = Tetap Verb Tunggal (is / was / has / V1+s)',
          'Never / Rarely / Seldom di awal = Inversi (Auxiliary + Subject + Verb)',
          'Parallelism = Noun dengan Noun, V-ing dengan V-ing, Adjective dengan Adjective'
        ]
      }
    ],
    keyTakeaways: [
      'Menghafal 50 kata AWL menjamin pemahaman teks jurnal dan esai TOEFL/IELTS melonjak hingga 40%.',
      'Kuasai hukum keparalelan (Parallel Structure) dan inversi negatif karena muncul minimal 4 butir di section Structure.',
      'Perhatikan Subject-Verb Agreement ketika subjek dipisahkan oleh frasa preposisi panjang.'
    ],
    literatures: [
      {
        title: 'A New Academic Word List',
        authorOrPublisher: 'Averil Coxhead (Victoria University of Wellington / TESOL Quarterly Vol. 34)',
        type: 'Riset & Jurnal',
        relevantTopic: 'Daftar 570 keluarga kata akademik terstandarisasi untuk teks perguruan tinggi',
        url: 'https://www.wgtn.ac.nz/lals/resources/academic-word-list'
      },
      {
        title: 'Understanding and Using English Grammar (5th Edition)',
        authorOrPublisher: 'Betty S. Azar & Stacy A. Hagen (Pearson Education)',
        type: 'Buku Rujukan',
        relevantTopic: 'Kaidah Subject-Verb Agreement, Parallel Structure, dan Inversi Adverbial'
      },
      {
        title: 'Cambridge English Grammar in Use (5th Edition)',
        authorOrPublisher: 'Raymond Murphy (Cambridge University Press)',
        type: 'Buku Rujukan',
        relevantTopic: 'Perbedaan makna modalitas, gerund/infinitive, dan perbandingan komparatif'
      }
    ]
  }
];
