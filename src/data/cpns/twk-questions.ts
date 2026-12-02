// 30 Soal TWK (Tes Wawasan Kebangsaan) 100% Unik & Orisinal
// Mengacu pada kisi-kisi KepmenPANRB No. 321 Tahun 2024:
// 1. Nasionalisme (6 soal)
// 2. Integritas (6 soal)
// 3. Bela Negara (6 soal)
// 4. Pilar Negara: Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika (6 soal)
// 5. Bahasa Negara: EYD V, Kalimat Efektif, Gagasan Utama (6 soal)

export type RawTWKItem = [
  topic: string,
  question: string,
  options: [string, string, string, string, string],
  key: 'A' | 'B' | 'C' | 'D' | 'E',
  explanation: string,
  referenceSource: string,
  referenceUrl: string
];

export const TWK_UNIQUE_QUESTIONS: RawTWKItem[] = [
  // =========================================================================
  // 1. NASIONALISME (6 SOAL: #1 - #6)
  // =========================================================================
  [
    "Nasionalisme — Polarisasi Informasi",
    "Menjelang pemilihan kepala daerah, beredar narasi provokatif di media sosial yang membenturkan warga pendatang dan warga lokal di wilayah kerja Anda. Sebagai aparatur sipil negara, langkah yang paling mencerminkan sikap nasionalisme adalah...",
    [
      "Membiarkan perdebatan berlangsung karena kebebasan berpendapat dilindungi undang-undang.",
      "Membalas unggahan provokatif dengan komentar keras agar penyebarnya jera.",
      "Menjaga netralitas, mengedukasi masyarakat tentang literasi digital, dan mendorong dialog lintas kelompok demi persatuan.",
      "Menghapus seluruh grup komunikasi warga agar tidak ada lagi diskusi politik.",
      "Hanya bergaul dengan rekan kerja yang memiliki latar belakang daerah sama."
    ],
    "C",
    "Nasionalisme ASN menuntut sikap netral sekaligus peran aktif sebagai perekat dan pemersatu bangsa (UU No. 20 Tahun 2023 tentang ASN) dengan mengedepankan dialog inklusif dan literasi kebangsaan.",
    "UU No. 20 Tahun 2023 tentang ASN & BPIP RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Nasionalisme — Netralitas ASN",
    "Seorang pejabat eselon di instansi daerah mengajak bawahannya menghadiri deklarasi salah satu bakal calon kepala daerah dengan mengenakan seragam dinas di akhir pekan. Sikap nasionalisme yang tepat bagi pegawai tersebut adalah...",
    [
      "Menolak secara santun dengan merujuk pada asas netralitas ASN dalam UU ASN.",
      "Ikut hadir namun melepas atribut seragam agar tidak dikenali warga.",
      "Menghadiri acara demi menjaga loyalitas penuh kepada pimpinan langsung.",
      "Mengirimkan perwakilan staf honorer saja untuk menghindari sanksi.",
      "Hadir di awal acara lalu pulang sebelum sesi foto bersama dimulai."
    ],
    "A",
    "Netralitas ASN adalah wujud kesetiaan pada kepentingan bangsa dan negara di atas kepentingan golongan atau politik praktis. Menolak secara santun berdasar regulasi menunjukkan komitmen kebangsaan.",
    "UU No. 20 Tahun 2023 Pasal 2 & Pasal 9 tentang Asas Netralitas ASN",
    "https://jdih.menpan.go.id"
  ],
  [
    "Nasionalisme — Kemandirian Ekonomi Lokal",
    "Dalam pengadaan seragam dan konsumsi rapat tahunan instansi, tersedia pilihan produk impor yang sedikit lebih murah dan produk UMKM lokal bersertifikat SNI/TKDN yang memenuhi standar mutu. Keputusan yang paling mencerminkan nasionalisme ekonomi adalah...",
    [
      "Memilih produk impor semata-mata karena selisih harga sedikit lebih rendah.",
      "Memprioritaskan produk UMKM lokal berstandar TKDN sesuai kebijakan peningkatan penggunaan produk dalam negeri (P3DN).",
      "Membagi anggaran tanpa verifikasi kualitas asal terlihat mendukung produk lokal.",
      "Menunda pengadaan sampai produk impor memberikan diskon tambahan.",
      "Menyerahkan pilihan sepenuhnya kepada panitia tanpa memperhatikan ketentuan TKDN."
    ],
    "B",
    "Mengutamakan produk dalam negeri yang memenuhi standar mutu dan TKDN mendorong kemandirian ekonomi nasional serta pemberdayaan UMKM sesuai semangat nasionalisme di bidang ekonomi.",
    "Inpres No. 2 Tahun 2022 tentang Percepatan Peningkatan Penggunaan Produk Dalam Negeri",
    "https://jdih.setneg.go.id"
  ],
  [
    "Nasionalisme — Persatuan dalam Kebijakan Publik",
    "Pembangunan jalan tol trans-wilayah memerlukan pembebasan lahan di daerah yang sebagian penduduknya khawatir kehilangan identitas ruang budaya setempat. Pendekatan yang paling mencerminkan nasionalisme inklusif adalah...",
    [
      "Memaksakan eksekusi proyek secepatnya tanpa dialog karena merupakan proyek strategis nasional.",
      "Menghentikan seluruh pembangunan infrastruktur di daerah tersebut secara permanen.",
      "Melakukan musyawarah terbuka, memberi ganti untung yang adil, serta merancang ruang pelestarian budaya lokal di sekitar jalur proyek.",
      "Memindahkan seluruh warga tanpa melibatkan tokoh adat setempat.",
      "Menyerahkan sengketa lahan sepenuhnya kepada pihak kontraktor swasta."
    ],
    "C",
    "Nasionalisme Indonesia berlandaskan Pancasila yang memadukan kepentingan pembangunan nasional dengan penghormatan terhadap martabat, hak warga, dan kearifan lokal melalui musyawarah.",
    "TAP MPR No. I/MPR/2003 & BPIP RI",
    "https://bpip.go.id"
  ],
  [
    "Nasionalisme — Semangat Sumpah Pemuda",
    "Makna historis paling mendasar dari ikrar Sumpah Pemuda 28 Oktober 1928 bagi pembentukan karakter kebangsaan Indonesia modern adalah...",
    [
      "Penghapusan seluruh bahasa daerah agar hanya satu bahasa yang boleh dituturkan di rumah.",
      "Kesadaran kolektif lintas suku dan daerah untuk meleburkan perjuangan kedaerahan menjadi satu identitas bangsa Indonesia.",
      "Penyeragaman seluruh adat istiadat nusantara ke dalam satu bentuk budaya tunggal.",
      "Kesepakatan pemuda untuk membentuk angkatan bersenjata resmi sebelum proklamasi.",
      "Pemisahan tegas antara peran pemuda terpelajar dan masyarakat pedesaan."
    ],
    "B",
    "Sumpah Pemuda menandai pergeseran perjuangan dari bersifat kedaerahan menjadi persatuan nasional (satu tanah air, satu bangsa, menjunjung bahasa persatuan) tanpa meniadakan kekayaan budaya daerah.",
    "Arsip Nasional RI & Sejarah Nasional Indonesia",
    "https://anri.go.id"
  ],
  [
    "Nasionalisme — Pelayanan Tanpa Diskriminasi",
    "Di sebuah kantor pelayanan terpadu di wilayah perbatasan, seorang warga dari daerah terpencil datang dengan pakaian sangat sederhana dan kurang fasih berbahasa Indonesia. Wujud nasionalisme petugas pelayanan yang paling tepat adalah...",
    [
      "Meminta warga tersebut kembali lagi besok bersama penerjemah pribadi.",
      "Mendahulukan warga lain yang lebih cepat berkomunikasi agar antrean lancar.",
      "Melayani dengan sabar, ramah, setara, serta membantu memahami prosedur menggunakan bahasa yang mudah dimengerti.",
      "Menyuruh warga tersebut membaca papan pengumuman sendiri di sudut ruangan.",
      "Mengalihkan berkasnya ke antrean terakhir karena memerlukan waktu lebih lama."
    ],
    "C",
    "Kesetaraan di hadapan hukum dan pelayanan publik tanpa membedakan status sosial, suku, maupun kefasihan bahasa adalah manifestasi nyata sila kedua dan ketiga Pancasila.",
    "UU No. 25 Tahun 2009 tentang Pelayanan Publik",
    "https://jdih.menpan.go.id"
  ],

  // =========================================================================
  // 2. INTEGRITAS (6 SOAL: #7 - #12)
  // =========================================================================
  [
    "Integritas — Penolakan Gratifikasi",
    "Anda adalah pejabat pembuat komitmen dalam pengadaan perangkat jaringan kantor. Setelah kontrak ditandatangani, perwakilan vendor menitipkan jam tangan mewah di meja kerja Anda sebagai 'bingkisan terima kasih'. Tindakan paling berintegritas adalah...",
    [
      "Menolak secara tegas dan santun, mengembalikan barang, serta melaporkan kejadian tersebut ke Unit Pengendalian Gratifikasi (UPG)/KPK.",
      "Menyimpan jam tangan tersebut di laci kantor sebagai inventaris bersama staf.",
      "Menerimanya secara diam-diam lalu menyumbangkannya ke panti asuhan.",
      "Menerimanya karena proses tender sudah selesai sehingga tidak lagi memengaruhi keputusan.",
      "Meminta vendor menukarnya dengan voucer makan untuk seluruh pegawai."
    ],
    "A",
    "Pemberian yang berkaitan dengan jabatan dan berlawanan dengan kewajiban termasuk gratifikasi terlarang (Pasal 12B UU Tipikor). Wajib ditolak dan dilaporkan maksimal 30 hari kerja ke KPK/UPG.",
    "UU No. 31/1999 jo. UU No. 20/2001 Pasal 12B — KPK RI",
    "https://kpk.go.id"
  ],
  [
    "Integritas — Benturan Kepentingan",
    "Anda ditunjuk menjadi ketua panitia seleksi penerimaan tenaga kontrak di instansi Anda. Saat verifikasi berkas, Anda mengetahui bahwa keponakan kandung Anda ikut mendaftar dan memenuhi syarat administrasi. Langkah berintegritas yang harus diambil adalah...",
    [
      "Tetap menjadi ketua panitia sambil berjanji dalam hati akan menilai secara objektif.",
      "Langsung menggugurkan berkas keponakan agar tidak dituduh nepotisme.",
      "Melaporkan potensi benturan kepentingan (conflict of interest) secara tertulis kepada atasan dan mengundurkan diri dari tim penilai.",
      "Meminta anggota panitia lain memberi nilai sedikit lebih tinggi sebagai bentuk solidaritas.",
      "Menyembunyikan hubungan kekeluargaan tersebut dari seluruh anggota panitia."
    ],
    "C",
    "Deklarasi benturan kepentingan (conflict of interest) dan menarik diri dari proses penilaian menjamin objektivitas seleksi sekaligus tetap menghormati hak peserta untuk berkompetisi secara adil.",
    "PermenPANRB No. 37 Tahun 2012 tentang Pedoman Umum Penanganan Benturan Kepentingan",
    "https://jdih.menpan.go.id"
  ],
  [
    "Integritas — Kejujuran Laporan Keuangan",
    "Dalam perjalanan dinas luar kota selama 3 hari, agenda selesai lebih cepat pada hari kedua sore sehingga biaya penginapan hari ketiga tidak terpakai. Rekan satu tim menyarankan agar kuitansi tetap diklaim penuh 3 hari karena sudah tercantum dalam surat tugas. Sikap Anda adalah...",
    [
      "Menyetujui usulan rekan agar selisih uang bisa dipakai membeli oleh-oleh kantor.",
      "Melaporkan realisasi biaya sesuai pengeluaran nyata (at cost) dan mengembalikan sisa anggaran perjalanan dinas ke kas negara.",
      "Tetap menginap satu malam tambahan untuk berwisata agar kuitansi sah.",
      "Meminta hotel membuatkan kuitansi 3 malam agar laporan administrasi tidak rumit.",
      "Membiarkan rekan mengklaim penuh sementara Anda pura-pura tidak tahu."
    ],
    "B",
    "Prinsip akuntabilitas dan integritas pengelolaan keuangan negara mensyaratkan pertanggungjawaban sesuai biaya riil (at cost). Mengklaim biaya fiktif melanggar hukum dan merugikan keuangan negara.",
    "PMK tentang Standar Biaya Masukan & UU No. 1 Tahun 2004 tentang Perbendaharaan Negara",
    "https://jdih.kemenkeu.go.id"
  ],
  [
    "Integritas — Kerahasiaan Data Publik",
    "Seorang kenalan lama yang bekerja di perusahaan konsultan meminta salinan data mentah survei kependudukan yang belum resmi dirilis instansi Anda dengan imbalan kerja sama riset pribadi. Tindakan yang tepat adalah...",
    [
      "Memberikan sebagian data tanpa mencantumkan nama instansi.",
      "Menolak permintaan tersebut dengan tegas karena data yang belum dirilis bersifat rahasia dan wajib menunggu publikasi resmi.",
      "Mengirimkan data melalui email pribadi agar tidak tercatat di server kantor.",
      "Meminta kenalan tersebut menandatangani surat perjanjian pribadi lalu menyerahkan datanya.",
      "Memberikan data hanya jika atasan sedang tidak berada di kantor."
    ],
    "B",
    "Menjaga kerahasiaan informasi jabatan dan data negara yang belum berstatus terbuka merupakan kewajiban integritas ASN berdasarkan UU ASN dan UU Keterbukaan Informasi Publik.",
    "UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik & UU No. 20 Tahun 2023",
    "https://jdih.menpan.go.id"
  ],
  [
    "Integritas — Keberanian Melaporkan Pelanggaran",
    "Anda menemukan bukti kuat bahwa sistem pencatatan retribusi di unit kerja sengaja dimanipulasi oleh oknum senior untuk mengurangi setoran resmi. Sebagai pegawai baru yang berintegritas, langkah paling tepat adalah...",
    [
      "Diam saja karena khawatir dimusuhi oleh pegawai senior.",
      "Mengunggah dokumen bukti secara bebas ke media sosial pribadi.",
      "Mendokumentasikan bukti secara objektif dan melaporkannya melalui saluran resmi whistleblowing system (WBS) atau Inspektorat.",
      "Menegur oknum tersebut sambil meminta bagian agar Anda tetap diam.",
      "Mengajukan pindah unit kerja tanpa melaporkan temuan tersebut."
    ],
    "C",
    "Saluran Whistleblowing System (WBS) atau Aparat Pengawasan Intern Pemerintah (Inspektorat) adalah mekanisme hukum yang sah, terukur, dan melindungi pelapor untuk memberantas penyimpangan.",
    "PP No. 43 Tahun 2018 & Sistem Pengaduan Pelanggaran (WBS) KPK RI",
    "https://kpk.go.id"
  ],
  [
    "Integritas — Keteladanan Kedisiplinan",
    "Di antara pernyataan berikut, manakah yang paling tepat menggambarkan perbedaan esensial antara 'kejujuran' dan 'integritas' dalam praktik kerja aparatur negara?",
    [
      "Kejujuran hanya berkaitan dengan ucapan, sedangkan integritas adalah keselarasan konsisten antara pikiran, ucapan, dan tindakan sesuai nilai etika meski tanpa pengawasan.",
      "Integritas hanya berlaku bagi pejabat struktural, sedangkan kejujuran berlaku bagi staf pelaksana.",
      "Kejujuran berarti selalu menaati atasan, sedangkan integritas berarti berani melanggar aturan demi target.",
      "Integritas bersifat situasional tergantung budaya kantor, sedangkan kejujuran bersifat permanen.",
      "Tidak ada perbedaan; keduanya hanya merujuk pada ketepatan waktu kehadiran di kantor."
    ],
    "A",
    "Integritas mencakup keutuhan karakter: konsistensi antara nilai moral, ucapan, dan perbuatan nyata secara terus-menerus, termasuk ketika tidak ada pihak yang mengawasi.",
    "Modul Integritas & Nilai-Nilai Antikorupsi — ACLC KPK RI",
    "https://aclc.kpk.go.id"
  ],

  // =========================================================================
  // 3. BELA NEGARA (6 SOAL: #13 - #18)
  // =========================================================================
  [
    "Bela Negara — Landasan Konstitusional",
    "Hak sekaligus kewajiban setiap warga negara untuk ikut serta dalam upaya pembelaan negara secara eksplisit tercantum dalam UUD NRI Tahun 1945 pada...",
    [
      "Pasal 27 ayat (1).",
      "Pasal 27 ayat (3).",
      "Pasal 28A.",
      "Pasal 29 ayat (2).",
      "Pasal 31 ayat (1)."
    ],
    "B",
    "Pasal 27 ayat (3) UUD NRI 1945 menegaskan: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.' (Sedangkan Pasal 30 ayat (1) mengatur pertahanan dan keamanan negara).",
    "UUD NRI Tahun 1945 Pasal 27 ayat (3) — MKRI",
    "https://mkri.id"
  ],
  [
    "Bela Negara — Lima Nilai Dasar",
    "Seorang tenaga kesehatan sukarela bertugas di pulau terluar Indonesia selama dua tahun guna memastikan layanan imunisasi dan kesehatan ibu-anak terpenuhi. Pengabdian profesi tersebut paling mencerminkan nilai dasar bela negara berupa...",
    [
      "Rela berkorban untuk bangsa dan negara serta kemampuan awal bela negara sesuai profesi.",
      "Kewajiban mengikuti wajib militer bagi seluruh tenaga medis.",
      "Upaya memperoleh tunjangan khusus daerah terpencil.",
      "Penyerahan tugas pertahanan sipil sepenuhnya kepada warga lokal.",
      "Penghapusan peran pemerintah daerah dalam bidang kesehatan."
    ],
    "A",
    "UU No. 23 Tahun 2019 tentang PSDN menyebutkan 5 nilai dasar bela negara, termasuk rela berkorban dan kemampuan awal bela negara yang diwujudkan melalui pengabdian sesuai profesi masing-masing.",
    "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara",
    "https://jdih.setneg.go.id"
  ],
  [
    "Bela Negara — Ancaman Nirmiliter (Siber)",
    "Serangan ransomware yang melumpuhkan pusat data layanan publik nasional dan mencuri data kependudukan merupakan contoh nyata ancaman terhadap kedaulatan negara yang tergolong dalam kategori...",
    [
      "Ancaman militer konvensional.",
      "Ancaman nirmiliter berdimensi teknologi informasi dan keamanan siber.",
      "Ancaman agresi fisik lintas batas darat.",
      "Konflik komunal antardaerah.",
      "Pelanggaran tata tertib lalu lintas digital biasa."
    ],
    "B",
    "Buku Putih Pertahanan Indonesia dan UU No. 23/2019 mengklasifikasikan serangan siber terhadap infrastruktur vital negara sebagai ancaman nirmiliter/hibrida yang membutuhkan ketahanan siber nasional.",
    "UU No. 23 Tahun 2019 & Badan Siber dan Sandi Negara (BSSN)",
    "https://bssn.go.id"
  ],
  [
    "Bela Negara — Sishankamrata",
    "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) sebagaimana diatur dalam Pasal 30 ayat (2) UUD NRI 1945, kedudukan TNI dan Polri adalah sebagai..., sedangkan rakyat berkedudukan sebagai...",
    [
      "Kekuatan pendukung; kekuatan cadangan.",
      "Kekuatan utama; kekuatan pendukung.",
      "Kekuatan cadangan; kekuatan utama.",
      "Komponen khusus; komponen teritorial.",
      "Kekuatan sipil; kekuatan militer."
    ],
    "B",
    "Pasal 30 ayat (2) UUD NRI 1945 menyatakan bahwa usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Polri sebagai KEKUATAN UTAMA, dan rakyat sebagai KEKUATAN PENDUKUNG.",
    "UUD NRI Tahun 1945 Pasal 30 ayat (2)",
    "https://mkri.id"
  ],
  [
    "Bela Negara — Pelestarian Lingkungan & Ketahanan Pangan",
    "Kelompok petani muda mengembangkan sistem irigasi hemat air dan benih padi lokal tahan kekeringan untuk menjaga stok pangan nasional di tengah perubahan iklim. Kegiatan tersebut termasuk wujud bela negara karena...",
    [
      "Hanya kegiatan bersenjata di perbatasan yang dihitung sebagai bela negara.",
      "Ketahanan pangan merupakan bagian vital dari ketahanan nasional dan kemandirian bangsa.",
      "Petani muda menggantikan peran TNI dalam menjaga wilayah agraria.",
      "Upaya tersebut hanya bertujuan meningkatkan keuntungan ekspor swasta.",
      "Program pertanian tidak berkaitan dengan stabilitas kedaulatan negara."
    ],
    "B",
    "Bela negara nonfisik mencakup penguatan ketahanan pangan, energi, ekonomi, dan lingkungan karena kerentanan pangan dapat mengganggu stabilitas dan kedaulatan nasional.",
    "UU No. 23 Tahun 2019 tentang PSDN & Lemhannas RI",
    "https://lemhannas.go.id"
  ],
  [
    "Bela Negara — Komponen Cadangan (Komcad)",
    "Pernyataan yang PALING TEPAT mengenai sifat keikutsertaan warga negara dalam Komponen Cadangan (Komcad) menurut UU No. 23 Tahun 2019 adalah...",
    [
      "Bersifat wajib bagi seluruh lulusan perguruan tinggi negeri.",
      "Bersifat sukarela melalui seleksi dan pelatihan dasar kemiliteran, serta hanya dimobilisasi oleh Presiden dengan persetujuan DPR saat negara dalam keadaan darurat/perang.",
      "Membuat peserta otomatis berstatus prajurit TNI aktif seumur hidup.",
      "Dapat dimobilisasi sewaktu-waktu oleh pemerintah daerah untuk mengamankan unjuk rasa.",
      "Hanya terbuka bagi aparatur sipil negara yang bekerja di kementerian pertahanan."
    ],
    "B",
    "Menurut UU No. 23 Tahun 2019, pendaftaran Komcad bersifat SUKARELA, masa aktif hanya saat pelatihan dan mobilisasi, dan mobilisasi hanya dilakukan oleh Presiden dengan persetujuan DPR.",
    "UU No. 23 Tahun 2019 tentang PSDN Pasal 28 & Pasal 41",
    "https://jdih.setneg.go.id"
  ],

  // =========================================================================
  // 4. PILAR NEGARA: PANCASILA, UUD 1945, NKRI, BHINNEKA TUNGGAL IKA (6 SOAL: #19 - #24)
  // =========================================================================
  [
    "Pilar Negara — Dimensi Pancasila sebagai Ideologi Terbuka",
    "Pancasila disebut sebagai ideologi terbuka yang memiliki tiga dimensi utama menurut Alfian, yaitu dimensi idealitas, normatif, dan realitas. Makna 'dimensi realitas' adalah...",
    [
      "Nilai-nilai dasar Pancasila bersumber dari budaya dan pengalaman hidup nyata masyarakat Indonesia, bukan dipaksakan dari luar.",
      "Nilai Pancasila dijabarkan secara rinci dalam peraturan perundang-undangan tertulis.",
      "Pancasila memberikan harapan dan cita-cita masa depan yang lebih baik.",
      "Pancasila dapat diubah sila-silanya mengikuti perkembangan ideologi global.",
      "Pancasila hanya berlaku bagi warga negara yang tinggal di ibu kota."
    ],
    "A",
    "Tiga dimensi ideologi terbuka: Realitas (berakar dari nilai nyata masyarakat Indonesia), Idealitas (mengandung cita-cita luhur), dan Fleksibilitas/Normatif (mampu dijabarkan dalam norma hukum dan menyesuaikan zaman tanpa mengubah nilai dasar).",
    "Modul Pembinaan Ideologi Pancasila — BPIP RI",
    "https://bpip.go.id"
  ],
  [
    "Pilar Negara — Kedudukan Pembukaan UUD NRI 1945",
    "Dalam sistem ketatanegaraan Indonesia, Pembukaan UUD NRI Tahun 1945 tidak dapat diubah oleh lembaga mana pun termasuk MPR, karena...",
    [
      "Pembukaan UUD 1945 terlalu panjang untuk dibahas ulang dalam sidang paripurna.",
      "Mengubah Pembukaan berarti membubarkan negara proklamasi 17 Agustus 1945 karena di dalamnya termuat dasar negara Pancasila dan tujuan berdirinya NKRI.",
      "Pembukaan UUD 1945 hanya bersifat lampiran sejarah yang tidak memiliki kekuatan hukum.",
      "Perubahan Pembukaan hanya boleh dilakukan melalui referendum internasional.",
      "Pasal 37 UUD 1945 melarang perubahan terhadap seluruh pasal batang tubuh."
    ],
    "B",
    "Pembukaan UUD NRI 1945 merupakan Staatsfundamentalnorm (pokok kaidah negara yang fundamental) yang memuat Pancasila dan cita-cita proklamasi. Pasal 37 ayat (5) juga menegaskan bentuk NKRI tidak dapat diubah.",
    "Naskah Komprehensif Perubahan UUD NRI 1945 — MKRI",
    "https://mkri.id"
  ],
  [
    "Pilar Negara — Hubungan Kewenangan Lembaga Negara (UUD 1945)",
    "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945 pascaamandemen, kewenangan menguji undang-undang terhadap Undang-Undang Dasar (judicial review) dan memutus perselisihan hasil pemilu berada pada...",
    [
      "Mahkamah Agung (MA).",
      "Mahkamah Konstitusi (MK).",
      "Komisi Yudisial (KY).",
      "Majelis Permusyawaratan Rakyat (MPR).",
      "Dewan Perwakilan Daerah (DPD)."
    ],
    "B",
    "Pasal 24C ayat (1) UUD NRI 1945 menetapkan 4 kewenangan MK: menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu. (Pengujian peraturan di bawah UU terhadap UU adalah wewenang MA).",
    "UUD NRI Tahun 1945 Pasal 24C ayat (1) — MKRI",
    "https://mkri.id"
  ],
  [
    "Pilar Negara — Pasal 33 UUD 1945 & Demokrasi Ekonomi",
    "Cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. Ketentuan ini diatur dalam UUD NRI 1945 pasal...",
    [
      "Pasal 31 ayat (2) dan (3).",
      "Pasal 32 ayat (1) dan (2).",
      "Pasal 33 ayat (2) dan (3).",
      "Pasal 34 ayat (1) dan (2).",
      "Pasal 23 ayat (1)."
    ],
    "C",
    "Pasal 33 ayat (2) mengatur penguasaan cabang produksi penting oleh negara, dan ayat (3) mengatur bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai negara untuk sebesar-besar kemakmuran rakyat.",
    "UUD NRI Tahun 1945 Pasal 33 — MKRI",
    "https://mkri.id"
  ],
  [
    "Pilar Negara — Otonomi Daerah dalam Bingkai NKRI",
    "Dalam penyelenggaraan pemerintahan daerah di NKRI berdasarkan UU No. 23 Tahun 2014, terdapat enam urusan pemerintahan absolut yang SEPENUHNYA menjadi kewenangan Pemerintah Pusat, yaitu...",
    [
      "Pendidikan, kesehatan, pekerjaan umum, perumahan rakyat, sosial, dan pariwisata.",
      "Politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, serta agama.",
      "Pertanian, kelautan, perdagangan daerah, koperasi, pertanahan, dan lingkungan hidup.",
      "Transportasi lokal, tata ruang kota, pasar tradisional, kebudayaan, pemuda, dan olahraga.",
      "Pertahanan, kesehatan, pendidikan dasar, fiskal daerah, pariwisata, dan kehutanan."
    ],
    "B",
    "Pasal 10 ayat (1) UU No. 23 Tahun 2014 tentang Pemerintahan Daerah menetapkan 6 urusan absolut Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, dan agama.",
    "UU No. 23 Tahun 2014 tentang Pemerintahan Daerah Pasal 10",
    "https://jdih.setneg.go.id"
  ],
  [
    "Pilar Negara — Bhinneka Tunggal Ika & Moderasi Beragama",
    "Semboyan 'Bhinneka Tunggal Ika' berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit. Dalam konteks masyarakat multikultural Indonesia saat ini, implementasi yang paling tepat adalah...",
    [
      "Mewajibkan seluruh daerah mengadopsi satu tradisi budaya mayoritas agar tercipta keseragaman.",
      "Memisahkan permukiman penduduk berdasarkan latar belakang etnis dan keyakinan.",
      "Menghormati keberagaman suku, agama, dan budaya sebagai kekayaan bersama sambil menjunjung tinggi persatuan hukum dan konstitusi nasional.",
      "Menolak seluruh pengaruh ilmu pengetahuan global demi menjaga tradisi lokal.",
      "Mengutamakan kepentingan kelompok adat di atas peraturan perundang-undangan nasional."
    ],
    "C",
    "Bhinneka Tunggal Ika bermakna berbeda-beda tetapi tetap satu jua: menghargai pluralitas (bukan asimilasi paksa maupun segregasi) dalam bingkai persatuan dan konstitusi NKRI.",
    "Empat Pilar MPR RI — Sekretariat Jenderal MPR RI",
    "https://mpr.go.id"
  ],

  // =========================================================================
  // 5. BAHASA NEGARA: EYD V, KALIMAT EFEKTIF, GAGASAN UTAMA (6 SOAL: #25 - #30)
  // =========================================================================
  [
    "Bahasa Negara — Ejaan Baku (EYD V & KBBI)",
    "Manakah deretan kata berikut yang SELURUHNYA merupakan bentuk baku sesuai KBBI dan EYD Edisi V?",
    [
      "analisa, aktifitas, apotik, praktek, resiko",
      "analisis, aktivitas, apotek, praktik, risiko",
      "analisis, aktifitas, apotek, praktek, risiko",
      "analisa, aktivitas, apotek, praktik, resiko",
      "analisis, aktivitas, apotik, praktik, risiko"
    ],
    "B",
    "Bentuk baku KBBI yang tepat adalah: analisis (bukan analisa), aktivitas (bukan aktifitas), apotek (bukan apotik), praktik (bukan praktek), dan risiko (bukan resiko).",
    "Kamus Besar Bahasa Indonesia (KBBI VI) & EYD V — Badan Bahasa Kemendikbudristek",
    "https://ejaan.kemdikbud.go.id"
  ],
  [
    "Bahasa Negara — Penulisan Awalan 'di-' vs Kata Depan 'di'",
    "Penggunaan 'di' sebagai kata depan dan sebagai imbuhan yang PALING TEPAT terdapat pada kalimat...",
    [
      "Berkas permohonan harus di serahkan di loket dua sebelum pukul empat sore.",
      "Rapat evaluasi akan dilaksanakan di aula utama setelah laporan disahkan pimpinan.",
      "Surat keputusan itu telah diarsipkan di dalam lemari dan tidak boleh di bawa pulang.",
      "Peserta ujian diminta duduk ditempat yang telah di tentukan panitia.",
      "Pengumuman resmi di tempelkan di papan informasi depan gedung."
    ],
    "B",
    "Kata depan 'di' (penunjuk tempat) ditulis terpisah ('di aula utama'), sedangkan awalan pasif 'di-' ditulis serangkai dengan kata kerjanya ('dilaksanakan', 'disahkan').",
    "EYD Edisi V — Pedoman Kata Depan & Imbuhan (Badan Bahasa)",
    "https://ejaan.kemdikbud.go.id"
  ],
  [
    "Bahasa Negara — Kalimat Efektif (Kehematan & Kelogisan)",
    "Perhatikan kalimat tidak efektif berikut: 'Bagi para seluruh peserta seleksi yang mana telah lulus administrasi diharapkan agar supaya segera mengunggah dokumen.' Perbaikan kalimat efektif yang paling tepat adalah...",
    [
      "Bagi seluruh peserta seleksi yang telah lulus administrasi diharapkan segera mengunggah dokumen.",
      "Seluruh peserta seleksi yang lulus administrasi diharapkan segera mengunggah dokumen.",
      "Para seluruh peserta seleksi yang telah lulus administrasi diharapkan agar mengunggah dokumen.",
      "Untuk semua peserta seleksi yang mana lulus administrasi agar segera mengunggah dokumen.",
      "Kepada peserta seleksi yang lulus administrasi supaya segera mengunggah dokumennya."
    ],
    "B",
    "Kalimat efektif menghindari kata depan di depan subjek ('Bagi/Kepada/Untuk'), pleonasme ('para seluruh', 'agar supaya'), dan konjungsi tidak baku ('yang mana'). Opsi B ringkas, jelas subjek-predikatnya, dan baku.",
    "Tata Bahasa Baku Bahasa Indonesia — Badan Bahasa",
    "https://badanbahasa.kemdikbud.go.id"
  ],
  [
    "Bahasa Negara — Penulisan Gelar & Huruf Kapital (EYD V)",
    "Penulisan nama disertai gelar akademik dan tanda baca yang BENAR sesuai kaidah EYD Edisi V adalah...",
    [
      "Prof. Dr. Rahmat Hidayat S.H., M.H.",
      "Prof. Dr. Rahmat Hidayat, S.H., M.H.",
      "Prof, Dr, Rahmat Hidayat, SH., MH.",
      "Prof. Dr Rahmat Hidayat, S.H, M.H",
      "Prof. Dr. Rahmat Hidayat, S.H. M.H."
    ],
    "B",
    "Menurut EYD V, setiap singkatan gelar diakhiri titik ('Prof.', 'Dr.', 'S.H.', 'M.H.'), dipisahkan koma dari nama ('Hidayat, S.H.'), dan antargelar di belakang nama dipisahkan koma ('S.H., M.H.').",
    "EYD Edisi V — Penulisan Singkatan & Tanda Koma (Badan Bahasa)",
    "https://ejaan.kemdikbud.go.id"
  ],
  [
    "Bahasa Negara — Gagasan Utama Paragraf",
    "Bacalah paragraf berikut: 'Transformasi digital layanan publik di Indonesia tidak cukup diukur dari banyaknya aplikasi baru yang diluncurkan oleh tiap instansi. Tanpa integrasi data antarkementerian, masyarakat justru terbebani karena harus berulang kali mengunggah dokumen identitas yang sama pada portal berbeda. Oleh sebab itu, penyatuan arsitektur data nasional melalui portal layanan terpadu menjadi kunci utama efisiensi birokrasi modern.' Gagasan utama paragraf tersebut adalah...",
    [
      "Masyarakat Indonesia tidak menyukai penggunaan aplikasi digital pemerintah.",
      "Setiap instansi pemerintah dilarang membuat aplikasi pelayanan baru.",
      "Penyatuan arsitektur data melalui layanan terpadu merupakan kunci utama keberhasilan transformasi digital birokrasi.",
      "Pengunggahan dokumen identitas secara daring sangat membahayakan keamanan data.",
      "Banyaknya aplikasi baru menjamin peningkatan kepuasan layanan publik."
    ],
    "C",
    "Paragraf berpola induktif: kalimat 1–2 memaparkan masalah fragmentasi aplikasi, dan kalimat terakhir ('Oleh sebab itu...') merumuskan ide pokok bahwa integrasi/penyatuan arsitektur data terpadu adalah kunci efisiensi birokrasi.",
    "Kisi-Kisi Bahasa Negara TWK — KepmenPANRB No. 321 Tahun 2024",
    "https://jdih.menpan.go.id"
  ],
  [
    "Bahasa Negara — Kedudukan Bahasa Indonesia (UUD 1945)",
    "Kedudukan Bahasa Indonesia sebagai bahasa negara secara konstitusional ditetapkan dalam UUD NRI Tahun 1945 Pasal 36 dan dijabarkan lebih lanjut dalam UU No. 24 Tahun 2009. Manakah fungsi Bahasa Indonesia dalam kedudukannya sebagai BAHASA NEGARA (bukan sekadar bahasa nasional)?",
    [
      "Sebagai bahasa resmi kenegaraan, bahasa pengantar pendidikan, bahasa komunikasi tingkat nasional, serta bahasa pengembangan kebudayaan, ilmu pengetahuan, dan teknologi.",
      "Sebagai lambang kebanggaan kebangsaan dan identitas daerah semata.",
      "Sebagai pengganti seluruh bahasa daerah dalam upacara adat setempat.",
      "Sebagai bahasa tidak resmi dalam percakapan antarsuku di pasar tradisional.",
      "Sebagai satu-satunya bahasa yang boleh digunakan dalam hubungan diplomasi di luar negeri."
    ],
    "A",
    "Sebagai BAHASA NEGARA (Pasal 36 UUD 1945 & UU No. 24/2009), Bahasa Indonesia berfungsi sebagai bahasa resmi kenegaraan, bahasa pengantar pendidikan, bahasa komunikasi tingkat nasional, dan bahasa pengembangan iptek/kebudayaan.",
    "UUD NRI 1945 Pasal 36 & UU No. 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara",
    "https://jdih.setneg.go.id"
  ]
];
