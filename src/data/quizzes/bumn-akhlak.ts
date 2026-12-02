import { QuizQuestion } from '@/types/quiz';
import { balanceQuizOptions } from '@/lib/balance-options';

export interface AkhlakPillarGuide {
  letter: string;
  name: string;
  tagline: string;
  behaviors: string[];
  color: string;
}

export const AKHLAK_PILLARS: AkhlakPillarGuide[] = [
  {
    letter: 'A',
    name: 'Amanah',
    tagline: 'Memegang teguh kepercayaan yang diberikan',
    behaviors: ['Memenuhi janji & komitmen', 'Bertanggung jawab atas tugas & keputusan', 'Berpegang teguh pada nilai moral & etika (anti gratifikasi)'],
    color: 'bg-yellow-200'
  },
  {
    letter: 'K',
    name: 'Kompeten',
    tagline: 'Terus belajar dan mengembangkan kapabilitas',
    behaviors: ['Meningkatkan kompetensi diri hadapi tantangan baru', 'Membantu orang lain belajar', 'Menyelesaikan tugas dengan kualitas terbaik'],
    color: 'bg-sky-200'
  },
  {
    letter: 'H',
    name: 'Harmonis',
    tagline: 'Saling peduli dan menghargai perbedaan',
    behaviors: ['Menghargai setiap orang apa pun latar belakangnya', 'Suka menolong orang lain', 'Membangun lingkungan kerja yang kondusif'],
    color: 'bg-emerald-200'
  },
  {
    letter: 'L',
    name: 'Loyal',
    tagline: 'Berdedikasi dan mengutamakan kepentingan Bangsa & Negara',
    behaviors: ['Menjaga nama baik sesama karyawan, pimpinan, BUMN, & Negara', 'Rela berkorban untuk mencapai tujuan lebih besar', 'Patuh kepada pimpinan sepanjang tidak bertentangan dengan hukum & etika'],
    color: 'bg-pink-200'
  },
  {
    letter: 'A',
    name: 'Adaptif',
    tagline: 'Terus berinovasi dan antusias menghadapi perubahan',
    behaviors: ['Cepat menyesuaikan diri menjadi lebih baik', 'Terus menerus melakukan perbaikan mengikuti teknologi', 'Bertindak proaktif'],
    color: 'bg-purple-200'
  },
  {
    letter: 'K',
    name: 'Kolaboratif',
    tagline: 'Membangun kerja sama yang sinergis',
    behaviors: ['Memberi kesempatan berbagai pihak berkontribusi', 'Terbuka bekerja sama menghasilkan nilai tambah', 'Menggerakkan pemanfaatan sumber daya untuk tujuan bersama'],
    color: 'bg-amber-200'
  }
];

const rawBumnAkhlakQuestions: QuizQuestion[] = [
  // ==========================================
  // 1. AMANAH (5 SOAL)
  // ==========================================
  {
    id: "ba-1",
    category: "bumn",
    number: 1,
    question: "Seorang vendor pengadaan barang mengirimkan bingkisan mewah ke rumah Anda setelah perusahaannya memenangkan tender di unit kerja Anda. Sikap yang paling mencerminkan nilai AMANAH adalah...",
    options: [
      "Menerimanya secara diam-diam karena proses tender sudah selesai secara objektif",
      "Menolak secara sopan dan melaporkan upaya pemberian tersebut kepada unit pengendalian gratifikasi perusahaan",
      "Menerimanya lalu membagikannya kepada seluruh rekan satu divisi agar tidak dinikmati sendiri",
      "Menyimpannya di kantor tanpa membuka bungkusnya sampai masa proyek berakhir"
    ],
    answerIndex: 1,
    explanation: "Nilai Amanah menuntut integritas penuh dan kepatuhan pada etika anti-gratifikasi. Menolak secara sopan dan melaporkannya ke unit gratifikasi menjaga independensi serta kepercayaan publik terhadap BUMN.",
    grammarFocus: "AKHLAK: Amanah",
    difficulty: "Mudah",
    mnemonicTip: "Amanah = Integritas mutlak. Segala bentuk gratifikasi wajib ditolak secara profesional dan dilaporkan."
  },
  {
    id: "ba-2",
    category: "bumn",
    number: 2,
    question: "Anda menyadari telah melakukan kesalahan perhitungan pada draf laporan keuangan internal yang baru saja dikirim ke atasan, namun atasan belum menyadarinya. Tindakan terbaik Anda adalah...",
    options: [
      "Menunggu apakah atasan menemukan kesalahan tersebut saat rapat besok",
      "Langsung mengakui kesalahan secara transparan kepada atasan disertai revisi perhitungan yang sudah diperbaiki",
      "Meminta rekan lain yang menyampaikan koreksi agar citra Anda tetap baik",
      "Mengubah file di server bersama secara diam-diam tanpa memberi tahu siapa pun"
    ],
    answerIndex: 1,
    explanation: "Bertanggung jawab atas tugas, keputusan, dan tindakan yang dilakukan merupakan panduan perilaku utama Amanah. Mengakui kesalahan sekaligus membawa solusi revisi menunjukkan profesionalisme tinggi.",
    grammarFocus: "AKHLAK: Amanah",
    difficulty: "Mudah",
    mnemonicTip: "Jangan sembunyikan kesalahan—akui segera + bawa solusi perbaikan."
  },
  {
    id: "ba-3",
    category: "bumn",
    number: 3,
    question: "Rekan dekat Anda meminta akses data pelanggan rahasia perusahaan untuk bahan riset tesis pribadinya dengan janji tidak akan menyebarkannya. Respon Anda adalah...",
    options: [
      "Memberikan data tersebut setelah menghapus nama lengkap pelanggan tanpa izin resmi",
      "Menolak dengan santun karena kerahasiaan data merupakan amanah perusahaan, dan menyarankan pengajuan izin riset melalui prosedur resmi",
      "Meminjamkan akun login Anda sebentar agar ia melihat datanya langsung",
      "Menyerahkan keputusan kepada rekan tersebut sambil mengingatkannya untuk berhati-hati"
    ],
    answerIndex: 1,
    explanation: "Menjaga kerahasiaan data dan mematuhi SOP adalah perwujudan memegang teguh kepercayaan (Amanah). Penolakan disertai arahan jalur resmi tetap menjaga hubungan profesional.",
    grammarFocus: "AKHLAK: Amanah",
    difficulty: "Mudah",
    mnemonicTip: "Data rahasia perusahaan tidak boleh dibagikan di luar prosedur resmi, meski kepada teman dekat."
  },
  {
    id: "ba-4",
    category: "bumn",
    number: 4,
    question: "Anda berjanji menyelesaikan review dokumen kerja sama pada pukul 15.00, namun pada pukul 13.30 muncul gangguan sistem mendadak yang membuat proses melambat. Langkah paling amanah adalah...",
    options: [
      "Membiarkan tenggat lewat lalu menjelaskan alasannya keesokan pagi",
      "Menyerahkan hasil review seadanya tanpa memeriksa detail penting agar tepat waktu",
      "Segera menginformasikan kendala secara jujur sebelum pukul 15.00, menyampaikan estimasi waktu baru, dan memprioritaskan penyelesaiannya",
      "Menyalahkan tim IT di grup perusahaan agar rekan lain memaklumi keterlambatan"
    ],
    answerIndex: 2,
    explanation: "Memenuhi janji dan komitmen mencakup komunikasi transparan sejak dini bila ada kendala objektif, tanpa mengorbankan kualitas atau menyalahkan pihak lain.",
    grammarFocus: "AKHLAK: Amanah",
    difficulty: "Sedang",
    mnemonicTip: "Komitmen = komunikasikan kendala lebih awal + tawarkan estimasi realistis."
  },
  {
    id: "ba-5",
    category: "bumn",
    number: 5,
    question: "Saat mengelola anggaran perjalanan dinas, terdapat sisa dana operasional yang secara aturan wajib dikembalikan ke kas perusahaan. Sikap yang tepat adalah...",
    options: [
      "Menggunakan sisanya untuk makan malam tim agar anggaran terserap 100%",
      "Membuat laporan pertanggungjawaban sesuai bukti riil dan mengembalikan seluruh sisa dana ke kas perusahaan",
      "Menyimpan sisa dana untuk cadangan perjalanan dinas bulan depan tanpa pelaporan",
      "Membeli perlengkapan kantor pribadi dengan nota gabungan"
    ],
    answerIndex: 1,
    explanation: "Pengelolaan anggaran secara akuntabel sesuai bukti riil dan mengembalikan sisa dana sesuai regulasi adalah wujud konkret integritas Amanah.",
    grammarFocus: "AKHLAK: Amanah",
    difficulty: "Mudah",
    mnemonicTip: "Transparansi keuangan: laporkan sesuai realisasi riil dan kembalikan sisa anggaran sesuai aturan."
  },

  // ==========================================
  // 2. KOMPETEN (5 SOAL)
  // ==========================================
  {
    id: "ba-6",
    category: "bumn",
    number: 6,
    question: "Perusahaan mulai menerapkan analitik data berbasis dashboard baru yang belum pernah Anda gunakan sebelumnya. Sikap yang mencerminkan nilai KOMPETEN adalah...",
    options: [
      "Menunggu sampai perusahaan mewajibkan pelatihan formal di akhir tahun",
      "Proaktif mempelajari dokumentasi, mengikuti kursus mandiri, dan mempraktikkannya pada laporan rutin tim",
      "Meminta anggota tim yang lebih muda mengerjakan seluruh bagian dashboard tersebut",
      "Tetap memakai spreadsheet lama karena hasilnya masih bisa dibaca atasan"
    ],
    answerIndex: 1,
    explanation: "Panduan perilaku Kompeten yang pertama adalah terus meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah secara proaktif.",
    grammarFocus: "AKHLAK: Kompeten",
    difficulty: "Mudah",
    mnemonicTip: "Kompeten = proaktif belajar hal baru + menjaga standar kualitas terbaik."
  },
  {
    id: "ba-7",
    category: "bumn",
    number: 7,
    question: "Seorang pegawai baru di divisi Anda kesulitan menyusun laporan operasional standar sehingga pekerjaannya melambat. Tindakan paling mencerminkan nilai KOMPETEN adalah...",
    options: [
      "Mengambil alih pekerjaannya agar cepat selesai tanpa menjelaskan caranya",
      "Meluangkan waktu membimbing langkah demi langkah dan membagikan template panduan agar ia segera mandiri",
      "Melaporkannya kepada manajer bahwa pegawai baru tersebut belum siap bekerja",
      "Membiarkannya mencari tahu sendiri supaya lebih cepat tangguh"
    ],
    answerIndex: 1,
    explanation: "Salah satu panduan perilaku resmi Kompeten adalah 'membantu orang lain belajar'. Membimbing hingga mandiri meningkatkan kapasitas kolektif tim.",
    grammarFocus: "AKHLAK: Kompeten",
    difficulty: "Mudah",
    mnemonicTip: "Jangan lupa poin ke-2 Kompeten: 'Membantu orang lain belajar' (coaching/sharing ilmu)."
  },
  {
    id: "ba-8",
    category: "bumn",
    number: 8,
    question: "Anda diminta menyelesaikan analisis kelayakan proyek dalam 3 hari. Setelah selesai di hari ke-2, langkah terbaik sebelum menyerahkannya adalah...",
    options: [
      "Langsung mengirimkannya tanpa pengecekan ulang agar terlihat paling cepat",
      "Melakukan validasi ulang data, memeriksa asumsi risiko, dan merapikan ringkasan eksekutif agar kualitasnya optimal",
      "Menahannya sampai menit terakhir hari ke-3 tanpa perbaikan apa pun",
      "Menyerahkan draf mentah lalu meminta atasan yang merapikan kesimpulannya"
    ],
    answerIndex: 1,
    explanation: "Kompeten menekankan 'menyelesaikan tugas dengan kualitas terbaik', bukan sekadar cepat selesai atau sekadar menggugurkan kewajiban.",
    grammarFocus: "AKHLAK: Kompeten",
    difficulty: "Mudah",
    mnemonicTip: "Cepat itu baik, tetapi kualitas terverifikasi (zero error) adalah inti Kompeten."
  },
  {
    id: "ba-9",
    category: "bumn",
    number: 9,
    question: "Setelah mengikuti seminar nasional mengenai transisi energi yang dibiayai perusahaan, tindakan paling bernilai tambah adalah...",
    options: [
      "Menyimpan sertifikat untuk keperluan promosi pribadi saja",
      "Menyusun ringkasan wawasan utama dan mengadakan sesi berbagi pengetahuan singkat untuk rekan satu unit",
      "Menunggu sampai atasan menanyakan isi seminar tersebut",
      "Hanya membagikan foto kegiatan seminar di grup percakapan"
    ],
    answerIndex: 1,
    explanation: "Berbagi ilmu hasil pelatihan kepada rekan kerja mewujudkan dua dimensi Kompeten sekaligus: pengembangan diri dan membantu orang lain belajar.",
    grammarFocus: "AKHLAK: Kompeten",
    difficulty: "Mudah",
    mnemonicTip: "Knowledge sharing setelah pelatihan selalu bernilai tertinggi pada dimensi Kompeten."
  },
  {
    id: "ba-10",
    category: "bumn",
    number: 10,
    question: "Anda menerima umpan balik kritis dari atasan bahwa presentasi bisnis Anda terlalu teknis dan sulit dipahami direksi. Respon yang menunjukkan pola pikir KOMPETEN adalah...",
    options: [
      "Merasa tersinggung karena Anda sudah bekerja lembur menyiapkan data",
      "Menerima masukan secara terbuka, mempelajari teknik storytelling data, dan menyederhanakan alur presentasi berikutnya",
      "Tetap mempertahankan gaya lama karena data teknis lebih akurat",
      "Menghindari menjadi presenter pada rapat direksi selanjutnya"
    ],
    answerIndex: 1,
    explanation: "Pegawai kompeten memandang kritik konstruktif sebagai bahan bakar peningkatan kapabilitas dan langsung menerapkannya pada perbaikan nyata.",
    grammarFocus: "AKHLAK: Kompeten",
    difficulty: "Sedang",
    mnemonicTip: "Growth mindset: terima kritik konstruktif ➔ belajar ➔ perbaiki output."
  },

  // ==========================================
  // 3. HARMONIS (5 SOAL)
  // ==========================================
  {
    id: "ba-11",
    category: "bumn",
    number: 11,
    question: "Di dalam tim proyek Anda terdapat rekan lintas generasi dan latar belakang budaya yang berbeda gaya komunikasinya sehingga sempat terjadi salah paham. Sikap paling mencerminkan nilai HARMONIS adalah...",
    options: [
      "Mengelompokkan tugas hanya dengan rekan yang sebaya agar komunikasi lancar",
      "Memfasilitasi dialog terbuka yang saling menghargai dan menyepakati cara komunikasi kerja bersama",
      "Menyuruh anggota yang lebih muda selalu mengalah pada senior",
      "Membiarkan suasana canggung selama target proyek tetap tercapai"
    ],
    answerIndex: 1,
    explanation: "Harmonis berarti menghargai setiap orang apa pun latar belakangnya dan aktif membangun lingkungan kerja yang kondusif melalui komunikasi inklusif.",
    grammarFocus: "AKHLAK: Harmonis",
    difficulty: "Mudah",
    mnemonicTip: "Harmonis = inklusif, menghargai keberagaman, dan menjaga suasana kerja kondusif."
  },
  {
    id: "ba-12",
    category: "bumn",
    number: 12,
    question: "Rekan satu unit Anda sedang mengalami musibah keluarga di hari yang sama dengan batas akhir penyusunan dokumen operasionalnya. Sementara itu, tugas utama Anda hari ini sudah hampir rampung. Sikap terbaik adalah...",
    options: [
      "Menyampaikan simpati lalu pulang tepat waktu karena itu bukan tanggung jawab Anda",
      "Menawarkan bantuan nyata untuk mengambil alih sebagian dokumennya setelah berkoordinasi dengan atasan agar operasional tetap berjalan",
      "Meminta rekan tersebut tetap menyelesaikan tugasnya dari rumah sakit",
      "Mengeluh kepada rekan lain karena beban kerja berpotensi bertambah"
    ],
    answerIndex: 1,
    explanation: "Suka menolong orang lain dan berempati secara nyata (dengan koordinasi atasan) adalah inti perilaku Harmonis.",
    grammarFocus: "AKHLAK: Harmonis",
    difficulty: "Mudah",
    mnemonicTip: "Harmonis menekankan empati + aksi menolong nyata tanpa mengabaikan koordinasi."
  },
  {
    id: "ba-13",
    category: "bumn",
    number: 13,
    question: "Saat makan siang di kantin kantor, beberapa rekan mulai menyebarkan gosip negatif tentang seorang manajer dari divisi lain. Tindakan yang tepat sesuai nilai HARMONIS adalah...",
    options: [
      "Ikut menimpali sekadar untuk menjaga keakraban dengan rekan satu meja",
      "Tidak ikut menyebarkan gosip dan secara halus mengalihkan pembicaraan ke topik yang positif dan konstruktif",
      "Merekam pembicaraan mereka secara diam-diam untuk dilaporkan",
      "Langsung memarahi mereka dengan suara keras di depan umum"
    ],
    answerIndex: 1,
    explanation: "Menjaga lingkungan kerja tetap kondusif dilakukan dengan tidak ikut menyuburkan konflik/gosip sekaligus meredamnya secara elegan dan dewasa.",
    grammarFocus: "AKHLAK: Harmonis",
    difficulty: "Mudah",
    mnemonicTip: "Hindari gosip dan konflik terbuka; arahkan suasana kembali positif secara bijak."
  },
  {
    id: "ba-14",
    category: "bumn",
    number: 14,
    question: "Dua anggota tim Anda berdebat sengit mengenai metode pelayanan pelanggan sehingga rapat menjadi tegang. Sebagai rekan kerja, langkah paling konstruktif adalah...",
    options: [
      "Memihak rekan yang lebih dekat secara personal",
      "Menenangkan diskusi, merangkum poin baik dari kedua usulan, dan mengajak fokus pada dampak terbaik bagi pelanggan",
      "Keluar dari ruang rapat sampai mereka selesai berdebat",
      "Meminta rapat dibatalkan tanpa keputusan"
    ],
    answerIndex: 1,
    explanation: "Menjadi penengah objektif yang menghargai semua pendapat dan menyatukan tim pada tujuan bersama mencerminkan kematangan nilai Harmonis.",
    grammarFocus: "AKHLAK: Harmonis",
    difficulty: "Sedang",
    mnemonicTip: "Konflik pendapat ➔ fokus pada gagasan/solusi terbaik, bukan menyerang pribadi."
  },
  {
    id: "ba-15",
    category: "bumn",
    number: 15,
    question: "Seorang rekan kerja yang baru dipindahkan dari kantor cabang daerah tampak canggung dan sering makan sendirian di minggu pertamanya. Tindakan Anda adalah...",
    options: [
      "Menunggu ia menyapa lebih dulu karena ia adalah pegawai pindahan",
      "Menyapa dengan ramah, mengajaknya berkenalan dengan tim, dan membantunya beradaptasi dengan kebiasaan kantor",
      "Berinteraksi seperlunya hanya saat ada urusan surat dinas",
      "Menyarankannya membaca buku panduan pegawai sendiri"
    ],
    answerIndex: 1,
    explanation: "Sikap hangat, inklusif, dan proaktif merangkul rekan baru memperkuat rasa saling peduli dan lingkungan kerja yang kondusif (Harmonis).",
    grammarFocus: "AKHLAK: Harmonis",
    difficulty: "Mudah",
    mnemonicTip: "Inisiatif menyapa dan merangkul rekan baru = kunci suasana kerja Harmonis."
  },

  // ==========================================
  // 4. LOYAL (5 SOAL)
  // ==========================================
  {
    id: "ba-16",
    category: "bumn",
    number: 16,
    question: "Anda melihat sebuah unggahan di media sosial yang menyebarkan informasi keliru mengenai layanan BUMN tempat Anda bekerja. Sikap paling tepat sesuai nilai LOYAL adalah...",
    options: [
      "Berdebat emosional di kolom komentar menggunakan akun pribadi dengan bahasa kasar",
      "Melaporkan temuan tersebut kepada tim komunikasi/humas perusahaan agar ditanggapi secara resmi dan akurat",
      "Ikut menyebarkan ulang unggahan tersebut ke grup keluarga agar mereka tahu",
      "Mengabaikannya sama sekali walaupun informasi tersebut merugikan masyarakat luas"
    ],
    answerIndex: 1,
    explanation: "Loyal mencakup menjaga nama baik BUMN dan Negara secara profesional melalui saluran resmi, bukan reaksi emosional di media sosial.",
    grammarFocus: "AKHLAK: Loyal",
    difficulty: "Mudah",
    mnemonicTip: "Menjaga nama baik perusahaan di era digital = eskalasi ke humas/saluran resmi, hindari debat emosional."
  },
  {
    id: "ba-17",
    category: "bumn",
    number: 17,
    question: "Perusahaan menugaskan Anda untuk membantu operasional layanan darurat di daerah terdampak bencana selama akhir pekan saat agenda pribadi Anda sebenarnya bisa dijadwalkan ulang. Sikap Anda adalah...",
    options: [
      "Menolak tegas karena akhir pekan adalah hak penuh pribadi",
      "Menerima penugasan dengan penuh dedikasi demi kepentingan masyarakat dan misi pelayanan BUMN",
      "Menerima tugas dengan syarat mendapat kompensasi di luar ketentuan resmi",
      "Meminta rekan lain yang belum berkeluarga menggantikan posisi Anda"
    ],
    answerIndex: 1,
    explanation: "Loyal berarti berdedikasi, mengutamakan kepentingan Bangsa dan Negara, serta rela berkorban untuk tujuan yang lebih besar.",
    grammarFocus: "AKHLAK: Loyal",
    difficulty: "Mudah",
    mnemonicTip: "Loyal = rela berkorban dan mendahulukan kepentingan publik/negara saat situasi darurat."
  },
  {
    id: "ba-18",
    category: "bumn",
    number: 18,
    question: "Pimpinan langsung Anda meminta Anda mempercepat pencairan proyek dengan melewati tahapan verifikasi keselamatan kerja yang diwajibkan undang-undang. Sikap paling mencerminkan nilai LOYAL yang benar adalah...",
    options: [
      "Langsung mematuhi perintah pimpinan tanpa bertanya demi menunjukkan kesetiaan",
      "Menolak secara santun dan menjelaskan risiko hukum serta keselamatan, karena kepatuhan kepada pimpinan tetap dibatasi oleh hukum dan etika",
      "Melaksanakan perintah sambil meminta surat pernyataan tertulis bahwa Anda tidak bersalah",
      "Membiarkan proyek berjalan tanpa mencatat nama Anda di dokumen"
    ],
    answerIndex: 1,
    explanation: "Panduan perilaku resmi Loyal secara tegas menyatakan: 'Patuh kepada pimpinan sepanjang tidak bertentangan dengan hukum dan etika'. Menjaga keselamatan dan hukum justru melindungi perusahaan.",
    grammarFocus: "AKHLAK: Loyal",
    difficulty: "Sedang",
    mnemonicTip: "Jebakan klasik AKHLAK: Loyal BUKAN patuh buta! Batas mutlaknya adalah HUKUM dan ETIKA."
  },
  {
    id: "ba-19",
    category: "bumn",
    number: 19,
    question: "Saat menghadiri forum alumni universitas, beberapa peserta meremehkan kinerja BUMN secara umum. Sikap dewasa dan loyal yang sebaiknya Anda tunjukkan adalah...",
    options: [
      "Ikut menjelek-jelekkan instansi sendiri agar dianggap kritis dan objektif",
      "Menyampaikan secara santun capaian positif dan transformasi nyata yang dilakukan BUMN sekaligus menerima masukan konstruktif",
      "Meninggalkan acara karena merasa tidak dihargai",
      "Menantang mereka berdebat tentang hal-hal internal perusahaan yang rahasia"
    ],
    answerIndex: 1,
    explanation: "Menjaga nama baik instansi secara elegan, faktual, tanpa membocorkan rahasia internal dan tetap terbuka pada masukan konstruktif adalah wujud Loyal yang matang.",
    grammarFocus: "AKHLAK: Loyal",
    difficulty: "Mudah",
    mnemonicTip: "Bela reputasi perusahaan secara objektif & santun—jangan pernah ikut menjelekkan instansi sendiri."
  },
  {
    id: "ba-20",
    category: "bumn",
    number: 20,
    question: "Perusahaan mengeluarkan kebijakan efisiensi operasional baru yang membuat beberapa fasilitas kerja disesuaikan. Sikap terbaik Anda sebagai pegawai BUMN adalah...",
    options: [
      "Mengeluhkan kebijakan tersebut terus-menerus di ruang kerja bersama",
      "Mendukung penuh pelaksanaan kebijakan efisiensi dan menyesuaikan pola kerja agar tetap produktif demi keberlanjutan perusahaan",
      "Menurunkan semangat kerja sebanding dengan penyesuaian fasilitas",
      "Mengabaikan aturan efisiensi selama belum ada teguran tertulis"
    ],
    answerIndex: 1,
    explanation: "Dedikasi dan dukungan penuh terhadap kebijakan strategis yang sah demi kesehatan jangka panjang perusahaan mencerminkan nilai Loyal.",
    grammarFocus: "AKHLAK: Loyal",
    difficulty: "Mudah",
    mnemonicTip: "Dukung kebijakan strategis sah perusahaan demi keberlanjutan organisasi."
  },

  // ==========================================
  // 5. ADAPTIF (4 SOAL)
  // ==========================================
  {
    id: "ba-21",
    category: "bumn",
    number: 21,
    question: "Perusahaan mengumumkan transformasi digital penuh yang menggantikan sistem persuratan manual dengan aplikasi baru dalam waktu dua minggu. Sikap paling mencerminkan nilai ADAPTIF adalah...",
    options: [
      "Meminta pengecualian agar unit Anda tetap menggunakan kertas selama enam bulan ke depan",
      "Segera mencoba fitur aplikasi, mencatat potensi kendala operasional, dan mengusulkan perbaikan alur kerja yang lebih ringkas",
      "Menunggu rekan lain mahir terlebih dahulu baru ikut menggunakan aplikasi",
      "Menggunakan aplikasi hanya untuk tugas yang diawasi pimpinan"
    ],
    answerIndex: 1,
    explanation: "Adaptif berarti antusias dalam menggerakkan maupun menghadapi perubahan, cepat menyesuaikan diri, serta bertindak proaktif memanfaatkan teknologi.",
    grammarFocus: "AKHLAK: Adaptif",
    difficulty: "Mudah",
    mnemonicTip: "Adaptif = cepat beradaptasi + antusias terhadap teknologi + proaktif mencari perbaikan."
  },
  {
    id: "ba-22",
    category: "bumn",
    number: 22,
    question: "Anda melihat proses verifikasi keluhan pelanggan di unit Anda masih membutuhkan waktu 5 hari karena terlalu banyak langkah berulang. Tindakan paling ADAPTIF adalah...",
    options: [
      "Tetap menjalankan SOP lama karena sudah berlangsung bertahun-tahun",
      "Merancang usulan penyederhanaan alur berbasis otomatisasi form dan mempresentasikannya kepada pimpinan sebagai inovasi layanan",
      "Memotong langkah verifikasi secara sepihak tanpa persetujuan manajemen",
      "Mengeluhkan lambatnya proses tersebut tanpa mengajukan alternatif"
    ],
    answerIndex: 1,
    explanation: "Terus-menerus melakukan perbaikan dan berinovasi mengikuti perkembangan teknologi (melalui mekanisme yang tepat) adalah inti dari Adaptif.",
    grammarFocus: "AKHLAK: Adaptif",
    difficulty: "Mudah",
    mnemonicTip: "Inovasi terukur + diajukan secara resmi = ciri jawaban nilai tertinggi Adaptif."
  },
  {
    id: "ba-23",
    category: "bumn",
    number: 23,
    question: "Secara mendadak regulasi industri berubah sehingga strategi pemasaran yang sudah disiapkan tim selama sebulan tidak lagi relevan. Respon Anda adalah...",
    options: [
      "Tetap menjalankan rencana lama agar kerja keras sebelumnya tidak sia-sia",
      "Segera memetakan poin perubahan regulasi dan mengajak tim menyusun ulang strategi yang sesuai dengan kondisi terbaru",
      "Menunda seluruh kegiatan pemasaran tanpa batas waktu yang jelas",
      "Menyalahkan tim regulasi karena tidak memberi tahu sejak awal"
    ],
    answerIndex: 1,
    explanation: "Kelincahan merespons perubahan eksternal secara cepat dan solutif mencerminkan perilaku Adaptif yang dibutuhkan BUMN modern.",
    grammarFocus: "AKHLAK: Adaptif",
    difficulty: "Mudah",
    mnemonicTip: "Saat rencana berubah mendadak ➔ evaluasi cepat + susun ulang strategi (pivot)."
  },
  {
    id: "ba-24",
    category: "bumn",
    number: 24,
    question: "Anda dimutasi ke bidang bisnis baru yang sebelumnya bukan spesialisasi utama Anda. Sikap yang paling tepat adalah...",
    options: [
      "Mengajukan penolakan mutasi dengan alasan tidak sesuai latar belakang pendidikan",
      "Menjadikan mutasi sebagai peluang belajar lintas bidang dan segera memetakan proses bisnis unit baru tersebut",
      "Bekerja minimalis sambil mencari peluang pindah kembali ke unit lama",
      "Menunggu instruksi rinci untuk setiap tugas kecil sebelum bergerak"
    ],
    answerIndex: 1,
    explanation: "Adaptif ditandai oleh kesiapan menyesuaikan diri di lingkungan baru secara proaktif untuk menjadi lebih baik.",
    grammarFocus: "AKHLAK: Adaptif",
    difficulty: "Mudah",
    mnemonicTip: "Mutasi/penugasan baru = peluang bertumbuh, bukan hambatan."
  },

  // ==========================================
  // 6. KOLABORATIF (3 SOAL)
  // ==========================================
  {
    id: "ba-25",
    category: "bumn",
    number: 25,
    question: "Proyek strategis perusahaan membutuhkan data dari divisi keuangan, operasional, dan TI, namun sering terjadi ego sektoral antar-unit. Sikap paling mencerminkan nilai KOLABORATIF adalah...",
    options: [
      "Mengerjakan proyek hanya dengan data yang tersedia di divisi sendiri",
      "Menginisiasi pertemuan lintas divisi untuk menyelaraskan tujuan bersama, berbagi sumber daya, dan menyepakati pembagian peran yang jelas",
      "Meminta direksi memaksa divisi lain menyerahkan seluruh data mereka",
      "Menyerahkan seluruh tanggung jawab proyek kepada divisi TI"
    ],
    answerIndex: 1,
    explanation: "Kolaboratif berarti terbuka bekerja sama untuk menghasilkan nilai tambah dan menggerakkan pemanfaatan berbagai sumber daya demi tujuan bersama.",
    grammarFocus: "AKHLAK: Kolaboratif",
    difficulty: "Mudah",
    mnemonicTip: "Kolaboratif = hapus ego sektoral, bangun sinergi lintas unit untuk tujuan bersama."
  },
  {
    id: "ba-26",
    category: "bumn",
    number: 26,
    question: "Dalam rapat penyusunan program CSR, seorang staf junior mengajukan ide yang sangat segar namun berbeda dari pola tahun sebelumnya. Sebagai ketua tim, sikap KOLABORATIF Anda adalah...",
    options: [
      "Mengabaikannya karena belum berpengalaman",
      "Memberi ruang baginya memaparkan gagasannya, mengapresiasi kontribusinya, dan mengembangkannya bersama seluruh anggota tim",
      "Mengambil idenya lalu menyampaikannya sebagai gagasan pribadi Anda ke manajemen",
      "Menunda idenya tanpa pembahasan agar rapat cepat selesai"
    ],
    answerIndex: 1,
    explanation: "Memberikan kesempatan kepada berbagai pihak untuk berkontribusi secara setara adalah panduan perilaku pertama dari Kolaboratif.",
    grammarFocus: "AKHLAK: Kolaboratif",
    difficulty: "Mudah",
    mnemonicTip: "Beri panggung pada ide semua anggota (termasuk junior) dan hargai kontribusinya."
  },
  {
    id: "ba-27",
    category: "bumn",
    number: 27,
    question: "Dua BUMN berbeda sektor memiliki peluang bersinergi membangun layanan terintegrasi bagi masyarakat. Prinsip KOLABORATIF yang paling tepat diterapkan adalah...",
    options: [
      "Hanya mau bekerja sama jika perusahaan sendiri mendapat porsi keuntungan paling besar",
      "Membangun kemitraan strategis yang saling menguatkan sumber daya demi menciptakan nilai tambah optimal bagi masyarakat",
      "Menolak kerja sama karena khawatir rahasia operasional tersaingi",
      "Menjalankan proyek serupa secara terpisah agar mudah diklaim sendiri"
    ],
    answerIndex: 1,
    explanation: "Sinergi antar-BUMN menggerakkan pemanfaatan sumber daya bersama untuk menciptakan nilai tambah yang lebih besar bagi publik.",
    grammarFocus: "AKHLAK: Kolaboratif",
    difficulty: "Mudah",
    mnemonicTip: "Sinergi = 1 + 1 > 2, fokus pada nilai tambah bersama."
  },

  // ==========================================
  // 7. LEARNING AGILITY BUMN (3 SOAL)
  // ==========================================
  {
    id: "ba-28",
    category: "bumn",
    number: 28,
    question: "(Learning Agility — Change Agility) Sebuah proyek inovasi yang Anda pimpin mengalami kegagalan pada uji coba pertama di lapangan. Langkah paling mencerminkan Learning Agility tinggi adalah...",
    options: [
      "Menghentikan seluruh inisiatif inovasi agar tidak mengambil risiko lagi",
      "Melakukan evaluasi menyeluruh atas akar penyebab kegagalan, mengambil pelajaran kunci, dan merancang iterasi perbaikan untuk uji coba berikutnya",
      "Menutupi hasil uji coba tersebut dari laporan evaluasi proyek",
      "Mengulangi metode yang sama persis sambil berharap hasilnya berbeda"
    ],
    answerIndex: 1,
    explanation: "Learning Agility mengukur kemampuan belajar cepat dari pengalaman (termasuk kegagalan) dan menerapkannya pada situasi baru melalui perbaikan berulang.",
    grammarFocus: "BUMN: Learning Agility",
    difficulty: "Sedang",
    mnemonicTip: "Learning Agility = Fail fast, learn faster, iterate better (evaluasi akar masalah ➔ iterasi)."
  },
  {
    id: "ba-29",
    category: "bumn",
    number: 29,
    question: "(Learning Agility — Mental Agility) Anda menghadapi masalah operasional baru yang belum ada presedennya di buku pedoman perusahaan. Pendekatan terbaik adalah...",
    options: [
      "Diam menunggu sampai buku pedoman edisi baru diterbitkan tahun depan",
      "Mengumpulkan data dari berbagai sudut pandang, menghubungkan pola dari kasus serupa, dan merumuskan beberapa alternatif solusi terukur",
      "Mengambil keputusan cepat berdasarkan firasat tanpa data",
      "Melimpahkan masalah tersebut sepenuhnya ke unit lain"
    ],
    answerIndex: 1,
    explanation: "Mental Agility berarti nyaman menghadapi ambiguitas, berpikir kritis dari berbagai sudut pandang, dan mampu merumuskan solusi baru berbasis analisis.",
    grammarFocus: "BUMN: Learning Agility",
    difficulty: "Sedang",
    mnemonicTip: "Mental Agility = tenang dalam situasi ambigu + analisis lintas sudut pandang."
  },
  {
    id: "ba-30",
    category: "bumn",
    number: 30,
    question: "(Learning Agility — Self-Awareness) Setelah menyelesaikan proyek besar, rekan-rekan memberi penilaian bahwa eksekusi teknis Anda sangat kuat, namun pendelegasian tugas masih kurang. Sikap paling matang adalah...",
    options: [
      "Membantah penilaian tersebut karena semua target proyek berhasil tercapai",
      "Berefleksi secara jujur atas kekuatan dan area pengembangan diri, lalu mulai melatih teknik pendelegasian pada proyek selanjutnya",
      "Meminta penilaian hanya dari rekan yang selalu memuji Anda",
      "Menyerahkan seluruh pekerjaan proyek berikutnya kepada bawahan tanpa pengawasan"
    ],
    answerIndex: 1,
    explanation: "Self-Awareness dalam Learning Agility ditandai oleh kesadaran jujur terhadap kekuatan serta kelemahan diri dan komitmen nyata untuk memperbaikinya.",
    grammarFocus: "BUMN: Learning Agility",
    difficulty: "Mudah",
    mnemonicTip: "Self-Awareness = sadar kekuatan & kelemahan diri secara objektif + aksi pengembangan."
  }
];

export const bumnAkhlakQuestions: QuizQuestion[] = balanceQuizOptions(rawBumnAkhlakQuestions);
