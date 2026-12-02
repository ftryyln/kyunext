// 45 Soal TKP (Tes Karakteristik Pribadi) 100% Unik & Orisinal
// Mengacu pada 6 Aspek Resmi KepmenPANRB No. 321 Tahun 2024:
// 1. Pelayanan Publik (8 soal: #66 - #73)
// 2. Jejaring Kerja (7 soal: #74 - #80)
// 3. Sosial Budaya (7 soal: #81 - #87)
// 4. Teknologi Informasi & Komunikasi / TIK (8 soal: #88 - #95)
// 5. Profesionalisme (8 soal: #96 - #103)
// 6. Anti-Radikalisme (7 soal: #104 - #110)
// Setiap item memiliki bobot skor 1-5 yang terkalibrasi (key selalu bernilai 5).

export type RawTKPItem = [
  topic: string,
  question: string,
  options: [string, string, string, string, string],
  key: 'A' | 'B' | 'C' | 'D' | 'E',
  scores: { A: number; B: number; C: number; D: number; E: number },
  explanation: string,
  referenceSource: string,
  referenceUrl: string
];

export const TKP_UNIQUE_QUESTIONS: RawTKPItem[] = [
  // =========================================================================
  // 1. PELAYANAN PUBLIK (8 SOAL: #66 - #73)
  // =========================================================================
  [
    "Pelayanan Publik — Waktu Mendesak Menjelang Tutup",
    "Pukul 15.40 (20 menit sebelum loket tutup), seorang warga dari luar kota datang tergesa-gesa mengejar jadwal kereta pulang. Verifikasi dokumen standar membutuhkan waktu 30 menit. Sikap Anda sebagai petugas loket adalah...",
    [
      "Memintanya datang kembali besok pagi karena jam layanan hampir berakhir.",
      "Segera memverifikasi kelengkapan berkas yang ada, memproses semaksimal mungkin sesuai prosedur, dan menjelaskan cara memantau status secara daring tanpa harus kembali.",
      "Menyarankannya mengurus sendiri lewat aplikasi daring dari kota asalnya.",
      "Meminta rekan loket sebelah yang sedang luang untuk mengambil alih seluruh berkasnya.",
      "Meloloskan berkas tanpa verifikasi lengkap agar warga cepat selesai."
    ],
    "B",
    { A: 2, B: 5, C: 3, D: 4, E: 1 },
    "Pelayanan publik prima (Berorientasi Pelayanan) mengutamakan solusi proaktif, ramah, dan tuntas tanpa melanggar prosedur verifikasi resmi.",
    "UU No. 25 Tahun 2009 tentang Pelayanan Publik & Core Values BerAKHLAK",
    "https://jdih.menpan.go.id"
  ],
  [
    "Pelayanan Publik — Kelompok Rentan & Lansia",
    "Instansi Anda baru menerapkan sistem antrean berbasis pemindaian QR. Seorang warga lansia tampak kebingungan karena tidak memiliki ponsel pintar sehingga antrean sedikit tersendat. Tindakan Anda adalah...",
    [
      "Mencatat keluhan warga lalu melaporkannya pada rapat evaluasi bulan depan.",
      "Segera menghampiri dengan ramah, membantu mencetakkan nomor antrean prioritas, dan mengarahkannya ke ruang tunggu khusus lansia.",
      "Meminta petugas keamanan membantu warga lansia tersebut keluar dari barisan.",
      "Meminta pengunjung di belakangnya untuk meminjamkan ponsel pintar.",
      "Tetap fokus melayani warga yang sudah memindai QR agar target antrean tercapai."
    ],
    "B",
    { A: 4, B: 5, C: 3, D: 2, E: 1 },
    "Pasal 29 UU Pelayanan Publik mewajibkan perlakuan khusus dan aksesibilitas ramah bagi kelompok rentan (lansia, disabilitas, ibu hamil) secara cepat dan empatik.",
    "UU No. 25 Tahun 2009 Pasal 29 tentang Pelayanan Kelompok Rentan",
    "https://jdih.menpan.go.id"
  ],
  [
    "Pelayanan Publik — Menangani Warga yang Emosional",
    "Seorang pemohon izin usaha marah dengan suara keras di ruang pelayanan karena berkasnya dikembalikan untuk kedua kalinya akibat kekurangan lampiran teknis. Sikap paling tepat bagi Anda adalah...",
    [
      "Membalas dengan nada tegas agar ia menghormati petugas yang sedang bekerja.",
      "Mendengarkan keluhannya dengan tenang, menenangkannya di ruang konsultasi, lalu menjelaskan secara rinci daftar lampiran yang kurang beserta contoh formatnya.",
      "Meminta petugas keamanan memintanya keluar sampai emosinya reda.",
      "Membiarkannya meluapkan emosi sambil tetap diam tidak menanggapi.",
      "Menyerahkan buku panduan peraturan setebal 50 halaman untuk ia baca sendiri."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 2, E: 4 },
    "Empati, pengendalian diri, dan pemberian panduan solusi konkret meredakan ketegangan sekaligus menjaga citra pelayanan publik yang profesional.",
    "Modul Core Values ASN BerAKHLAK — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Pelayanan Publik — Permintaan Jalur Cepat dari Kenalan",
    "Sahabat lama Anda datang ke kantor pelayanan untuk mengurus dokumen kependudukan dan berbisik meminta berkasnya didahulukan dari antrean panjang yang sudah menunggu sejak pagi. Sikap Anda adalah...",
    [
      "Mendahulukannya secara diam-diam di loket belakang agar tidak terlihat warga lain.",
      "Menolak dengan santun, menjelaskan komitmen keadilan antrean bagi seluruh warga, namun tetap membantunya memastikan persyaratan berkas lengkap agar tidak bolak-balik.",
      "Menyuruhnya pulang dan menitipkan berkasnya kepada Anda di luar jam kerja.",
      "Mengabaikannya dan berpura-pura tidak mengenalnya sama sekali.",
      "Meminta rekan lain memproses berkas sahabat Anda lebih dulu."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 4, E: 3 },
    "Pelayanan publik menjunjung tinggi asas keadilan dan non-diskriminasi tanpa memutus sikap ramah dan informatif.",
    "UU No. 25 Tahun 2009 tentang Asas Pelayanan Publik",
    "https://jdih.menpan.go.id"
  ],
  [
    "Pelayanan Publik — Gangguan Sistem Saat Antrean Padat",
    "Di tengah jam pelayanan padat, jaringan server pusat mengalami gangguan selama sekitar 30 menit sehingga pencetakan surat tertunda. Langkah pertama yang paling tepat Anda lakukan adalah...",
    [
      "Menutup tirai loket dan menunggu teknisi selesai memperbaiki tanpa pengumuman.",
      "Menginformasikan kendala secara transparan dan sopan kepada warga, menyediakan estimasi waktu, serta memanfaatkan jeda untuk memeriksa kelengkapan berkas secara manual agar langsung siap saat sistem pulih.",
      "Meminta seluruh warga pulang dan kembali lagi minggu depan.",
      "Menyalahkan bagian IT di hadapan para pemohon layanan.",
      "Tetap duduk di meja loket menunggu warga bertanya sendiri."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Komunikasi transparan dan inisiatif pra-verifikasi manual meminimalkan waktu tunggu warga saat terjadi gangguan teknis.",
    "Standar Pelayanan Publik — KemenPANRB RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Pelayanan Publik — Bahasa Isyarat & Disabilitas Rungu",
    "Seorang warga penyandang tuli datang mengurus layanan administrasi tanpa pendamping, sementara Anda belum fasih berbahasa isyarat. Cara pelayanan terbaik adalah...",
    [
      "Memintanya pulang dan membawa anggota keluarga yang bisa berbicara.",
      "Menyambut dengan gestur ramah, berkomunikasi jelas melalui tulisan singkat/layar tablet atau aplikasi teks-suara, dan memastikan ia memahami setiap tahap layanan.",
      "Berbicara dengan suara jauh lebih keras sambil menunjuk formulir.",
      "Menyerahkan formulir kosong dan membiarkannya mengisi sebisanya.",
      "Meminta pengunjung lain di ruang tunggu untuk menerjemahkan."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Adaptasi media komunikasi tertulis/visual yang inklusif memastikan hak pelayanan setara bagi penyandang disabilitas sensorik.",
    "UU No. 8 Tahun 2016 tentang Penyandang Disabilitas & UU Pelayanan Publik",
    "https://jdih.setneg.go.id"
  ],
  [
    "Pelayanan Publik — Umpan Balik Negatif di Kotak Saran",
    "Hasil Survei Kepuasan Masyarakat (SKM) menunjukkan banyak warga mengeluhkan alur informasi loket yang membingungkan. Sebagai staf pelayanan, tindakan proaktif Anda adalah...",
    [
      "Menganggap keluhan tersebut wajar karena warga jarang membaca pengumuman.",
      "Merancang usulan infografis alur layanan yang sederhana dan mudah dibaca, lalu mengajukannya ke pimpinan untuk dipasang di lobi dan kanal digital instansi.",
      "Menunggu instruksi tertulis dari kepala dinas sebelum melakukan perubahan apa pun.",
      "Menghapus kotak saran fisik agar keluhan tidak menumpuk.",
      "Menyampaikan secara lisan saja kepada warga yang kebetulan bertanya."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 1, E: 3 },
    "Respons konstruktif terhadap hasil SKM dengan usulan perbaikan berkelanjutan mencerminkan orientasi pelayanan yang inovatif.",
    "PermenPANRB No. 14 Tahun 2017 tentang Pedoman Penyusunan SKM",
    "https://jdih.menpan.go.id"
  ],
  [
    "Pelayanan Publik — Kesalahan Input Data Petugas",
    "Anda baru menyadari terdapat salah ketik nama pada surat keterangan yang sudah terlanjur diserahkan kepada seorang warga satu jam lalu. Tindakan Anda adalah...",
    [
      "Menunggu sampai warga tersebut menyadari sendiri dan datang kembali melapor.",
      "Segera menghubungi warga melalui nomor kontak pada formulir, meminta maaf dengan tulus, dan menyiapkan dokumen perbaikan prioritas tanpa memintanya mengantre ulang.",
      "Menyimpan catatan kesalahan itu agar tidak diketahui pimpinan.",
      "Meminta warga datang lagi minggu depan untuk mengurus revisi dari awal.",
      "Menyalahkan tulisan tangan warga yang kurang rapi di formulir pendaftaran."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Mengakui kesalahan secara bertanggung jawab dan langsung memperbaikinya tanpa membebani warga mencerminkan akuntabilitas dan kualitas pelayanan tinggi.",
    "Core Values ASN BerAKHLAK (Berorientasi Pelayanan & Akuntabel)",
    "https://lan.go.id"
  ],

  // =========================================================================
  // 2. JEJARING KERJA (7 SOAL: #74 - #80)
  // =========================================================================
  [
    "Jejaring Kerja — Anggota Tim Lintas Divisi Kewalahan",
    "Anda memimpin proyek lintas bidang. Salah satu anggota dari bidang lain terlambat menyerahkan bagian analisisnya karena di unit asalnya sedang ada audit mendadak. Sikap Anda sebagai ketua tim adalah...",
    [
      "Langsung melaporkan keterlambatannya kepada kepala dinas agar ia diganti.",
      "Mengambil alih seluruh pekerjaannya sendirian tanpa berdiskusi.",
      "Berdiskusi mencari tahu kendalanya, menyusun ulang prioritas tenggat, dan mengoordinasikan dukungan antaranggota tim agar target proyek tetap tercapai.",
      "Memberikan teguran keras di grup kerja agar menjadi pelajaran bagi anggota lain.",
      "Menunda seluruh proyek tanpa batas waktu hingga audit selesai."
    ],
    "C",
    { A: 2, B: 3, C: 5, D: 1, E: 4 },
    "Kolaborasi efektif dibangun melalui komunikasi empatik, pembagian beban kerja yang adaptif, dan pemecahan masalah bersama.",
    "Modul Core Values ASN BerAKHLAK: Kolaboratif — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Jejaring Kerja — Perbedaan Pendapat Antarbidang",
    "Dalam rapat penyusunan program bersama dua instansi mitra, terjadi perbedaan tajam antara tim teknis dan tim anggaran mengenai skema pelaksanaan. Peran Anda untuk menjaga sinergi adalah...",
    [
      "Membela pendapat unit kerja sendiri sampai rapat berakhir buntu.",
      "Memfasilitasi pemetaan tujuan bersama, merangkum keunggulan dan risiko tiap usulan secara objektif, lalu mendorong opsi kompromi berbasis data.",
      "Memilih diam saja agar tidak menyinggung pihak mana pun.",
      "Mengusulkan agar masing-masing instansi berjalan sendiri-sendiri.",
      "Meminta pimpinan membatalkan kerja sama lintas instansi tersebut."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 3, E: 1 },
    "Membangun jejaring kerja membutuhkan kemampuan mediasi berbasis tujuan bersama (win-win solution) dan objektivitas data.",
    "Modul Core Values ASN BerAKHLAK: Kolaboratif & Harmonis",
    "https://lan.go.id"
  ],
  [
    "Jejaring Kerja — Berbagi Pengetahuan dengan Pegawai Baru",
    "Seorang CPNS baru ditempatkan di unit Anda dan terlihat kesulitan memahami alur koordinasi antarbidang. Padahal jadwal pekerjaan Anda sendiri cukup padat. Sikap Anda adalah...",
    [
      "Membiarkannya belajar sendiri dari kesalahan agar cepat mandiri.",
      "Menyediakan waktu singkat yang terstruktur untuk mengenalkannya pada alur kerja, membagikan dokumen panduan ringkas, dan memperkenalkannya kepada narahubung bidang lain.",
      "Menyuruhnya bertanya hanya kepada kepala bagian saja.",
      "Mengerjakan seluruh tugasnya agar laporan cepat beres.",
      "Menghindarinya saat jam kerja agar konsentrasi Anda tidak terganggu."
    ],
    "B",
    { A: 2, B: 5, C: 3, D: 4, E: 1 },
    "Pendampingan (mentoring) terstruktur mempercepat adaptasi rekan baru dan memperkuat kapasitas jejaring tim jangka panjang.",
    "UU No. 20 Tahun 2023 tentang ASN & Budaya Kerja Kolaboratif",
    "https://jdih.menpan.go.id"
  ],
  [
    "Jejaring Kerja — Membangun Kemitraan Eksternal",
    "Instansi Anda berencana menyelenggarakan pekan literasi keuangan bagi pelaku UMKM daerah, namun anggaran sosialisasi terbatas. Gagasan kolaboratif terbaik adalah...",
    [
      "Membatalkan kegiatan sampai tahun anggaran berikutnya.",
      "Menjalin kemitraan resmi dengan perguruan tinggi lokal, asosiasi UMKM, dan perbankan daerah untuk berbagi sumber daya narasumber serta publikasi sesuai aturan.",
      "Melaksanakan acara seadanya hanya untuk kalangan pegawai internal kantor.",
      "Memungut biaya pendaftaran tinggi dari pelaku UMKM peserta.",
      "Menyerahkan seluruh acara kepada pihak swasta tanpa pengawasan instansi."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 1, E: 3 },
    "Sinergi pentahelix (pemerintah, akademisi, dunia usaha, komunitas, media) memperluas dampak program publik secara efisien dan akuntabel.",
    "Core Values BerAKHLAK: Kolaboratif — KemenPANRB RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Jejaring Kerja — Menerima Kritik Konstruktif Rekan",
    "Dalam diskusi evaluasi proyek, seorang rekan yang lebih junior mengkritik metode pelaporan yang Anda susun karena dinilai kurang ringkas bagi pimpinan. Respons Anda adalah...",
    [
      "Tersinggung dan mengingatkan bahwa Anda jauh lebih berpengalaman.",
      "Mendengarkan masukannya secara terbuka, mengkaji contoh format yang diusulkan, dan mengadopsi perbaikan yang memang lebih efektif.",
      "Menerima di depan rapat tetapi tetap memakai format lama Anda.",
      "Menyalahkan rekan tersebut karena tidak memberi masukan sejak awal.",
      "Mengalihkan topik rapat agar diskusi tidak berfokus pada laporan Anda."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Keterbukaan terhadap kritik lintas senioritas menciptakan iklim kolaborasi sehat dan meningkatkan kualitas hasil kerja tim.",
    "Modul Core Values ASN BerAKHLAK — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Jejaring Kerja — Konflik Personal Antarrekan Tim",
    "Dua rekan dalam tim Anda sedang berselisih paham soal pembagian tugas hingga enggan saling berkomunikasi langsung, padahal tenggat laporan tinggal tiga hari. Sikap Anda adalah...",
    [
      "Memihak salah satu rekan yang paling dekat dengan Anda.",
      "Menjadi penengah netral dengan mengajak keduanya berdiskusi singkat guna meluruskan kesalahpahaman dan menyepakati pembagian tugas tertulis yang jelas.",
      "Membicarakan perselisihan mereka dengan rekan dari divisi lain.",
      "Membiarkan saja karena itu urusan pribadi mereka berdua.",
      "Melaporkan keduanya langsung ke bagian SDM tanpa mencari tahu penyebabnya."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Menjadi fasilitator yang netral dan solutif menjaga kekompakan tim serta menyelamatkan target organisasi.",
    "Core Values BerAKHLAK: Harmonis & Kolaboratif",
    "https://lan.go.id"
  ],
  [
    "Jejaring Kerja — Menjaga Relasi Pasca Mutasi Unit",
    "Anda baru saja dimutasi ke bidang perencanaan setelah tiga tahun bertugas di bidang operasional. Suatu hari, staf pengganti Anda di bidang lama menghubungi untuk menanyakan arsip proyek terdahulu. Tindakan Anda adalah...",
    [
      "Menolak membantu karena itu bukan lagi tanggung jawab jabatan Anda.",
      "Membantu menjelaskan lokasi arsip dan alur histori proyek secara ramah di sela waktu yang tepat tanpa mengganggu tugas baru Anda.",
      "Memintanya mencari sendiri di gudang arsip agar terbiasa.",
      "Berjanji akan membantu tetapi sengaja menunda-nunda terus.",
      "Meminta izin cuti agar bisa mengerjakan seluruh tugas unit lama."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 2, E: 4 },
    "Menjaga kontinuitas informasi dan jejaring kerja lintas unit mencerminkan semangat kolaborasi organisasi yang matang.",
    "Modul Core Values ASN BerAKHLAK — LAN RI",
    "https://lan.go.id"
  ],

  // =========================================================================
  // 3. SOSIAL BUDAYA (7 SOAL: #81 - #87)
  // =========================================================================
  [
    "Sosial Budaya — Penempatan di Daerah Baru",
    "Anda ditugaskan ke kantor cabang di provinsi yang memiliki bahasa daerah, gaya komunikasi, dan adat istiadat berbeda jauh dari daerah asal Anda. Langkah adaptasi terbaik di bulan pertama adalah...",
    [
      "Hanya berinteraksi dengan sesama pegawai perantau dari daerah asal.",
      "Mempelajari tata krama lokal, menghormati adat setempat, dan aktif berbaur secara santun dengan rekan kerja maupun masyarakat sekitar.",
      "Meminta rekan lokal selalu menyesuaikan cara komunikasi mereka dengan budaya asal Anda.",
      "Mengajukan surat permohonan mutasi kembali ke kampung halaman secepatnya.",
      "Membatasi interaksi hanya sebatas urusan kantor yang wajib saja."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Kepekaan sosial budaya dan kemampuan beradaptasi dalam keberagaman adalah kompetensi kunci ASN sebagai perekat bangsa.",
    "PermenPANRB No. 38 Tahun 2017 tentang Standar Kompetensi Jabatan ASN (Perekat Bangsa)",
    "https://jdih.menpan.go.id"
  ],
  [
    "Sosial Budaya — Candaan Berbau Stereotip Suku",
    "Saat makan siang di kantin kantor, seorang rekan melontarkan candaan yang menyinggung stereotip suku tertentu sehingga rekan lain tampak tidak nyaman. Sikap Anda adalah...",
    [
      "Ikut tertawa agar suasana makan siang tetap cair.",
      "Mengalihkan percakapan secara halus lalu mengingatkan rekan tersebut secara pribadi dan santun agar menghindari candaan berbasis SARA.",
      "Memarahi rekan tersebut dengan keras di depan seluruh pengunjung kantin.",
      "Diam saja sambil berpura-pura sibuk dengan ponsel.",
      "Merekam pembicaraan itu diam-diam untuk disebarkan di grup kantor."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 4, E: 2 },
    "Menjaga lingkungan kerja harmonis dilakukan dengan menolak stereotip SARA secara tegas namun tetap bijak dan menjaga martabat semua pihak.",
    "Core Values BerAKHLAK: Harmonis — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Sosial Budaya — Menghormati Ibadah & Hari Besar Rekan",
    "Tim Anda merencanakan rapat penting yang bertepatan dengan jadwal ibadah keagamaan beberapa anggota tim yang berbeda keyakinan. Sebagai koordinator rapat, tindakan Anda adalah...",
    [
      "Tetap menjadwalkan rapat tanpa perubahan karena mayoritas anggota bisa hadir.",
      "Menyesuaikan jam rapat atau memberi jeda waktu yang menghormati pelaksanaan ibadah seluruh anggota tim.",
      "Meminta anggota yang beribadah tidak usah ikut rapat dan terima keputusan akhir saja.",
      "Membatalkan rapat hingga bulan depan tanpa solusi alternatif.",
      "Mengadakan rapat secara diam-diam tanpa mengundang mereka."
    ],
    "B",
    { A: 2, B: 5, C: 3, D: 4, E: 1 },
    "Toleransi aktif dalam manajemen waktu kerja memastikan inklusivitas dan rasa saling menghargai antarumat beragama di lingkungan kerja.",
    "UUD NRI 1945 Pasal 29 & Core Values Harmonis ASN",
    "https://bpip.go.id"
  ],
  [
    "Sosial Budaya — Sosialisasi Program di Masyarakat Adat",
    "Instansi Anda akan melaksanakan program imunisasi kesehatan di desa adat yang sebagian warganya masih ragu terhadap layanan medis modern. Pendekatan sosial budaya yang paling efektif adalah...",
    [
      "Mendatangi desa bersama aparat keamanan agar warga merasa wajib ikut.",
      "Berdialog lebih dulu dengan tokoh adat dan pemuka masyarakat setempat untuk menjelaskan manfaat program secara santun dengan menghargai kearifan lokal.",
      "Langsung membagikan brosur bahasa teknis kedokteran tanpa penjelasan lisan.",
      "Mengeluarkan desa tersebut dari daftar penerima layanan kesehatan.",
      "Menyalahkan kepercayaan lokal warga secara terbuka di balai desa."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 3, E: 1 },
    "Pelibatan tokoh adat dan pendekatan persuasif berbasis empati budaya jauh lebih efektif serta menghormati martabat masyarakat lokal.",
    "Kompetensi Sosial Kultural ASN — KemenPANRB RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Sosial Budaya — Perbedaan Gaya Kerja Lintas Generasi",
    "Di unit Anda, pegawai senior terbiasa berkoordinasi lewat pertemuan tatap muka, sedangkan pegawai muda lebih menyukai aplikasi pesan instan. Perbedaan ini mulai memicu miskomunikasi. Sikap Anda adalah...",
    [
      "Memaksa seluruh pegawai senior segera meninggalkan rapat tatap muka.",
      "Mengusulkan kesepakatan komunikasi hibrida: diskusi strategis tetap tatap muka singkat, sementara ringkasan tindak lanjut dibagikan rapi di kanal digital bersama.",
      "Memihak kelompok generasi Anda sendiri.",
      "Membiarkan masing-masing generasi bekerja dengan caranya tanpa koordinasi.",
      "Mengeluhkan lambatnya adaptasi pegawai senior di depan staf muda."
    ],
    "B",
    { A: 2, B: 5, C: 3, D: 4, E: 1 },
    "Menjembatani keragaman gaya kerja lintas generasi dengan kesepakatan bersama menciptakan budaya kerja yang inklusif dan produktif.",
    "Core Values BerAKHLAK: Harmonis & Adaptif — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Sosial Budaya — Menghadapi Perbedaan Selera & Tradisi di Acara Kantor",
    "Panitia acara kebersamaan kantor bingung menentukan menu konsumsi karena peserta berasal dari latar belakang agama dan pantangan makanan yang beragam. Usulan Anda sebagai panitia adalah...",
    [
      "Menentukan satu menu favorit mayoritas saja agar lebih murah.",
      "Menyediakan menu yang inklusif, tersertifikasi halal, serta mencantumkan label bahan makanan yang jelas termasuk opsi vegetarian agar semua merasa aman dan dihargai.",
      "Meminta peserta yang memiliki pantangan membawa bekal sendiri tanpa diberi tahu sebelumnya.",
      "Menghapus sesi makan bersama dari rangkaian acara.",
      "Memesan menu acak tanpa menanyakan preferensi atau pantangan peserta."
    ],
    "B",
    { A: 3, B: 5, C: 2, D: 4, E: 1 },
    "Kepekaan terhadap detail kebutuhan sosial-religius menumbuhkan rasa kebersamaan dan penghargaan terhadap keberagaman.",
    "Core Values BerAKHLAK: Harmonis — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Sosial Budaya — Ketimpangan Akses Informasi Desa Terpencil",
    "Saat survei lapangan ke wilayah kepulauan, Anda mendapati warga belum mengetahui adanya program bantuan beasiswa pendidikan karena minimnya informasi. Tindakan sosial yang tepat adalah...",
    [
      "Mengabaikannya karena tugas utama Anda hanya mencatat data survei.",
      "Menyampaikan informasi resmi program secara akurat kepada perangkat desa dan warga, serta meneruskan laporan kebutuhan sosialisasi ke unit terkait di instansi.",
      "Menjanjikan pasti lolos beasiswa kepada seluruh warga desa.",
      "Menyalahkan warga karena kurang aktif mencari berita di internet.",
      "Menyimpan informasi tersebut hanya untuk kerabat perangkat desa."
    ],
    "B",
    { A: 3, B: 5, C: 2, D: 1, E: 4 },
    "Kepedulian sosial yang dibarengi penyampaian informasi akurat dan koordinasi kelembagaan membantu pemerataan manfaat program publik.",
    "UU No. 20 Tahun 2023 tentang Fungsi ASN sebagai Pelayan & Perekat Bangsa",
    "https://jdih.menpan.go.id"
  ],

  // =========================================================================
  // 4. TEKNOLOGI INFORMASI & KOMUNIKASI / TIK (8 SOAL: #88 - #95)
  // =========================================================================
  [
    "TIK — Adaptasi Sistem Operasi & Aplikasi Baru",
    "Instansi membagikan perangkat komputer dengan sistem aplikasi e-office baru yang belum Anda kuasai sehingga penyelesaian laporan melambat di minggu pertama. Sikap Anda adalah...",
    [
      "Kembali menggunakan laptop pribadi dengan format lama secara diam-diam.",
      "Meminta bagian IT mengembalikan aplikasi ke versi lama saja.",
      "Mempelajari panduan penggunaan secara mandiri, mengikuti klinik singkat IT, dan berlatih konsisten hingga mahir.",
      "Menyerahkan pekerjaan input sistem kepada rekan muda setiap hari.",
      "Mengeluhkan kebijakan digitalisasi karena dianggap menyulitkan pegawai."
    ],
    "C",
    { A: 2, B: 3, C: 5, D: 4, E: 1 },
    "Pembelajar mandiri yang adaptif terhadap transformasi SPBE (Sistem Pemerintahan Berbasis Elektronik) menjadi indikator utama aspek TIK.",
    "Perpres No. 95 Tahun 2018 tentang SPBE & Core Values Adaptif",
    "https://jdih.menpan.go.id"
  ],
  [
    "TIK — Pencegahan Phishing & Keamanan Siber",
    "Anda menerima email mencurigakan mengatasnamakan 'Admin Kepegawaian' yang meminta Anda segera mengklik tautan eksternal dan memasukkan kata sandi akun ASN dalam waktu 2 jam agar akun tidak diblokir. Tindakan Anda adalah...",
    [
      "Segera mengklik tautan dan mengisi kata sandi agar akun tetap aman.",
      "Tidak mengklik tautan, memverifikasi keaslian alamat pengirim ke unit IT/CSIRT resmi, serta melaporkan email tersebut sebagai indikasi phishing agar rekan lain waspada.",
      "Meneruskan email tersebut ke grup WhatsApp kantor untuk menanyakan pendapat teman.",
      "Menghapus email tanpa memberi tahu siapa pun meski rekan lain berisiko tertipu.",
      "Membalas email tersebut dengan menanyakan identitas pengirim."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 4, E: 3 },
    "Kewaspadaan terhadap rekayasa sosial (phishing) dan pelaporan segera ke tim keamanan siber melindungi data pribadi sekaligus infrastruktur digital instansi.",
    "Pedoman Keamanan Informasi SPBE — BSSN RI",
    "https://bssn.go.id"
  ],
  [
    "TIK — Etika Bermedia Sosial bagi ASN",
    "Di ruang kerja, Anda memotret tumpukan berkas pemohon layanan yang memuat NIK dan nomor telepon warga untuk dijadikan latar foto unggahan media sosial pribadi agar terlihat sedang giat bekerja. Penilaian paling tepat atas tindakan tersebut adalah...",
    [
      "Boleh dilakukan selama tujuan unggahan bersifat positif.",
      "Tidak boleh dilakukan karena melanggar perlindungan data pribadi warga; dokumentasi publikasi resmi wajib menyamarkan seluruh data sensitif dan mengikuti etika komunikasi publik.",
      "Boleh dilakukan asalkan akun media sosial dikunci (private).",
      "Boleh dilakukan jika foto buram sedikit sehingga agak sulit dibaca.",
      "Hanya dilarang apabila ada warga yang melapor keberatan."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 2, E: 4 },
    "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan kode etik digital ASN mewajibkan kerahasiaan data warga dalam setiap publikasi.",
    "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi",
    "https://jdih.kominfo.go.id"
  ],
  [
    "TIK — Otomatisasi Rekap Data Harian",
    "Setiap akhir bulan, unit Anda menghabiskan 3 hari penuh untuk menyalin data layanan dari berbagai lembar kerja secara manual sehingga rawan salah hitung. Anda melihat hal ini dapat diringkas memakai rumus/dasbor otomatis. Sikap Anda adalah...",
    [
      "Tetap mengerjakannya secara manual karena sudah menjadi kebiasaan bertahun-tahun.",
      "Merancang purwarupa templat otomatis yang mudah digunakan, mengujinya pada data sampel, lalu memaparkan manfaatnya kepada atasan dan tim agar menghemat waktu kerja.",
      "Membuat rumus rumit untuk dipakai sendiri tanpa mengajarkannya kepada tim.",
      "Meminta anggaran pengadaan perangkat lunak mahal tanpa mengevaluasi fitur yang sudah ada.",
      "Mengeluhkan beban kerja manual di grup obrolan tanpa memberi solusi."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 3, E: 1 },
    "Inovasi pemanfaatan teknologi yang terukur, mudah direplikasi tim, dan berdampak pada efisiensi kerja mencerminkan literasi TIK unggul.",
    "Core Values BerAKHLAK: Adaptif & Kompeten — LAN RI",
    "https://lan.go.id"
  ],
  [
    "TIK — Verifikasi Informasi Hoaks di Grup Kerja",
    "Sebuah pesan berantai berisi kabar perubahan jadwal libur nasional dan tunjangan pegawai beredar cepat di grup komunikasi kantor tanpa tautan sumber resmi. Langkah Anda adalah...",
    [
      "Langsung meneruskannya ke grup keluarga agar mereka tahu lebih awal.",
      "Memeriksa kebenaran informasi pada portal resmi pemerintah (setneg/menpanrb/bkn) terlebih dahulu, lalu membagikan klarifikasi beserta tautan resmi jika ternyata hoaks.",
      "Mengomentari dengan nada panik agar pimpinan segera memberi kepastian.",
      "Menyimpan informasi itu sebagai kebenaran karena dikirim oleh rekan senior.",
      "Mengabaikannya meski banyak rekan mulai salah paham."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Literasi digital menuntut prinsip 'saring sebelum sharing' serta verifikasi lintas kanal resmi untuk memutus rantai disinformasi.",
    "Kerangka Literasi Digital Nasional — Komdigi RI",
    "https://literasidigital.id"
  ],
  [
    "TIK — Pengelolaan Arsip Digital & Backup",
    "Dokumen perencanaan strategis unit Anda selama ini hanya disimpan di satu komputer staf tanpa cadangan (backup). Suatu pagi komputer tersebut mendadak rusak. Untuk mencegah kejadian serupa terulang, inisiatif TIK terbaik adalah...",
    [
      "Mencetak seluruh file ke kertas setiap sore lalu menumpuknya di lemari.",
      "Menerapkan penyimpanan terpusat berbasis cloud resmi instansi dengan pengaturan hak akses, penamaan folder terstandar, dan pencadangan berkala.",
      "Menyimpan seluruh file rahasia kantor ke flashdisk pribadi masing-masing staf.",
      "Menunggu komputer baru datang tanpa mengubah kebiasaan penyimpanan.",
      "Menyalahkan staf pemegang komputer tersebut di hadapan tim."
    ],
    "B",
    { A: 3, B: 5, C: 2, D: 4, E: 1 },
    "Tata kelola arsip elektronik yang terstandar, aman, dan memiliki backup berkala menjamin keberlangsungan operasional SPBE.",
    "Perpres No. 95 Tahun 2018 tentang SPBE & ANRI",
    "https://anri.go.id"
  ],
  [
    "TIK — Pemanfaatan Rapat Daring yang Efektif",
    "Rapat koordinasi dengan 15 kantor cabang luar pulau kerap memakan biaya perjalanan dinas besar. Sebagai panitia koordinasi, pemanfaatan TIK paling tepat adalah...",
    [
      "Tetap mewajibkan kehadiran fisik seluruh peserta setiap bulan demi formalitas.",
      "Mengoptimalkan rapat koordinasi berkala via konferensi video dengan agenda terstruktur, materi dibagikan sebelumnya, dan notulensi kolaboratif secara daring.",
      "Mengganti seluruh rapat dengan pesan teks singkat tanpa diskusi.",
      "Membatalkan rapat koordinasi cabang sepenuhnya agar hemat anggaran.",
      "Mengadakan rapat daring mendadak tanpa pemberitahuan agenda sebelumnya."
    ],
    "B",
    { A: 3, B: 5, C: 2, D: 1, E: 4 },
    "Pemanfaatan teknologi konferensi video yang terencana meningkatkan efisiensi anggaran negara tanpa menurunkan kualitas koordinasi.",
    "Inpres Efisiensi Belanja & Transformasi Digital ASN",
    "https://jdih.menpan.go.id"
  ],
  [
    "TIK — Menggunakan AI Generatif Secara Bijak di Kantor",
    "Anda memanfaatkan asisten kecerdasan buatan (AI) untuk membantu merapikan struktur draf surat edaran. Praktik paling aman dan bertanggung jawab dalam menggunakan teknologi AI di lingkungan kerja adalah...",
    [
      "Memasukkan seluruh data rahasia kependudukan dan nomor rekening ke layanan AI publik agar analisisnya cepat.",
      "Menyalin mentah hasil AI lalu langsung mengirimkannya tanpa dibaca ulang.",
      "Menggunakan AI hanya untuk ide/penyuntingan teks non-rahasia tanpa mengunggah data sensitif, serta tetap memverifikasi fakta, dasar hukum, dan bahasa baku secara menyeluruh.",
      "Melarang diri sendiri mempelajari perkembangan teknologi AI sama sekali.",
      "Mengakui seluruh analisis statistik buatan AI sebagai data resmi tanpa pengecekan sumber."
    ],
    "C",
    { A: 1, B: 2, C: 5, D: 4, E: 3 },
    "Pemanfaatan AI yang bertanggung jawab menjaga kerahasiaan data negara/pribadi serta mempertahankan akuntabilitas manusia atas akurasi hukum dan fakta.",
    "Surat Edaran Menkominfo tentang Etika Kecerdasan Artifisial & UU PDP",
    "https://jdih.kominfo.go.id"
  ],

  // =========================================================================
  // 5. PROFESIONALISME (8 SOAL: #96 - #103)
  // =========================================================================
  [
    "Profesionalisme — Tenggat Waktu Mendadak Bersamaan",
    "Pada pukul 13.00, atasan memberikan tugas penyusunan bahan paparan mendesak untuk pukul 16.00, padahal Anda juga sedang menyelesaikan laporan rutin yang jatuh tempo pukul 17.00. Tindakan paling profesional adalah...",
    [
      "Mengerjakan keduanya terburu-buru meski banyak data yang tidak dicek.",
      "Membuat skala prioritas secara cepat, berkomunikasi dengan atasan mengenai estimasi waktu penyelesaian kedua tugas, lalu menuntaskan bahan paparan lebih dulu dengan akurat sebelum menyelesaikan laporan rutin.",
      "Menolak tugas mendadak tersebut karena tidak ada dalam rencana harian Anda.",
      "Menyerahkan seluruh laporan rutin kepada rekan lain tanpa izin atasan.",
      "Menunda bahan paparan sampai laporan rutin selesai lebih dulu."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Manajemen prioritas, komunikasi ekspektasi yang jelas, dan ketelitian hasil kerja adalah ciri utama profesionalisme di bawah tekanan.",
    "Core Values BerAKHLAK: Akuntabel & Kompeten — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Profesionalisme — Memisahkan Urusan Pribadi & Pekerjaan",
    "Anda sedang mengalami masalah keluarga yang cukup menguras pikiran, sementara hari ini Anda dijadwalkan mempresentasikan hasil evaluasi anggaran di hadapan pimpinan dan auditor. Sikap Anda adalah...",
    [
      "Tidak masuk kerja tanpa pemberitahuan dan mematikan ponsel.",
      "Mengelola emosi dengan tenang, tetap fokus menuntaskan presentasi secara optimal sesuai tanggung jawab, lalu mengurus masalah keluarga setelah tugas selesai atau mengajukan izin resmi jika darurat.",
      "Menceritakan masalah keluarga di tengah sesi presentasi agar dimaklumi jika kurang siap.",
      "Menyampaikan presentasi asal-asalan agar cepat selesai.",
      "Melampiaskan kekesalan saat auditor mengajukan pertanyaan kritis."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 2, E: 4 },
    "Kematangan emosi dan komitmen menuntaskan amanah jabatan di tengah situasi pribadi menunjukkan tingkat profesionalisme tinggi.",
    "UU No. 20 Tahun 2023 tentang Kode Etik & Perilaku ASN",
    "https://jdih.menpan.go.id"
  ],
  [
    "Profesionalisme — Pengembangan Kompetensi Berkelanjutan",
    "Terdapat perubahan regulasi terbaru di bidang tugas Anda, namun instansi belum menjadwalkan bimbingan teknis dalam waktu dekat. Sikap profesional Anda adalah...",
    [
      "Tetap memakai aturan lama sampai ada surat edaran pelatihan resmi.",
      "Mengunduh naskah regulasi terbaru dari JDIH resmi, mempelajarinya secara mandiri, dan mendiskusikan poin perubahan bersama rekan kerja serta atasan agar penerapan tepat.",
      "Menunggu rekan kerja lain mempelajarinya lebih dulu lalu ikut saja.",
      "Mengeluh karena peraturan dianggap terlalu sering berubah.",
      "Menghindari penugasan yang berkaitan dengan aturan baru tersebut."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 1, E: 3 },
    "Inisiatif belajar berkelanjutan (continuous learning) selaras dengan nilai Kompeten ASN dalam UU No. 20 Tahun 2023.",
    "UU No. 20 Tahun 2023 Pasal 49 tentang Pengembangan Kompetensi ASN",
    "https://jdih.menpan.go.id"
  ],
  [
    "Profesionalisme — Ketelitian Sebelum Penandatanganan",
    "Lima menit sebelum berkas kontrak diserahkan ke pimpinan untuk ditandatangani, Anda menemukan kekeliruan kecil pada salah satu angka rincian lampiran yang disusun oleh tim Anda. Tindakan Anda adalah...",
    [
      "Membiarkannya karena selisihnya kecil dan pimpinan kemungkinan tidak menyadari.",
      "Segera menahan berkas, memperbaiki kekeliruan angka beserta perhitungan turunannya secara teliti, lalu menjelaskan revisi singkat kepada pimpinan sebelum ditandatangani.",
      "Menyuruh staf termuda bertanggung jawab apabila nanti ditemukan auditor.",
      "Menutup angka yang salah dengan tipe-x tanpa mencetak ulang.",
      "Menyerahkan saja dulu dan berencana merevisi setelah ditandatangani."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Akurasi dokumen resmi negara tidak mengenal kompromi; pencegahan kesalahan sebelum pengesahan mencerminkan akuntabilitas dan kualitas kerja tinggi.",
    "Core Values BerAKHLAK: Akuntabel — KemenPANRB RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Profesionalisme — Menyikapi Promosi Rekan Kerja",
    "Rekan kerja yang masa kerjanya lebih singkat dari Anda baru saja terpilih menduduki jabatan koordinator tim berdasarkan hasil asesmen kompetensi. Sikap profesional Anda adalah...",
    [
      "Menunjukkan sikap dingin dan kurang kooperatif saat ia memimpin rapat.",
      "Memberikan ucapan selamat secara tulus, mendukung program kerja tim di bawah kepemimpinannya, dan menjadikan hal ini motivasi untuk meningkatkan kompetensi diri.",
      "Menyebarkan isu bahwa proses seleksi jabatan tersebut tidak adil tanpa bukti.",
      "Mengurangi semangat kerja karena merasa senioritas tidak dihargai.",
      "Tetap bekerja sendiri tanpa berkoordinasi dengan koordinator baru."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Sistem merit ASN menilai kompetensi dan kinerja, bukan semata senioritas. Sikap sportif dan fokus pada perbaikan diri mencerminkan profesionalisme sejati.",
    "Sistem Merit ASN — UU No. 20 Tahun 2023",
    "https://jdih.menpan.go.id"
  ],
  [
    "Profesionalisme — Penugasan di Luar Zona Nyaman",
    "Pimpinan menunjuk Anda menjadi penanggung jawab kegiatan pameran inovasi daerah yang sebelumnya belum pernah Anda tangani. Respons Anda adalah...",
    [
      "Menolak dengan alasan tidak sesuai dengan latar belakang pendidikan Anda.",
      "Menerima kepercayaan tersebut dengan penuh tanggung jawab, segera mempelajari dokumentasi kegiatan tahun sebelumnya, dan berkoordinasi dengan tim berpengalaman.",
      "Menerima tetapi meminta rekan lain mengerjakan hampir seluruh persiapannya.",
      "Menerima dengan syarat diberikan kompensasi tambahan di luar aturan.",
      "Menjalankannya seadanya yang penting acara terlaksana."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 2, E: 4 },
    "Kesiapan menerima tantangan baru dengan persiapan sistematis menunjukkan sikap profesional, adaptif, dan siap berkembang.",
    "Core Values BerAKHLAK: Kompeten & Adaptif — LAN RI",
    "https://lan.go.id"
  ],
  [
    "Profesionalisme — Efisiensi Penggunaan Fasilitas Kantor",
    "Anda melihat beberapa rekan terbiasa membiarkan pendingin ruangan dan komputer kantor menyala semalaman setelah pulang kerja serta menggunakan kertas dinas untuk keperluan pribadi. Sikap Anda adalah...",
    [
      "Ikut melakukannya karena listrik dan kertas dibayar oleh anggaran negara.",
      "Memberi teladan dengan selalu mematikan perangkat kerja dan berhemat kertas, serta mengajak rekan secara santun atau mengusulkan pengingat hemat energi di ruang kerja.",
      "Memarahi rekan-rekan tersebut di grup kantor setiap sore.",
      "Membiarkan saja karena penghematan bukan tugas pokok Anda.",
      "Menyembunyikan stok kertas kantor agar tidak dipakai siapa pun."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 4, E: 2 },
    "Menggunakan barang milik negara secara bertanggung jawab, efektif, dan efisien adalah indikator langsung nilai Akuntabel dalam BerAKHLAK.",
    "Core Values ASN BerAKHLAK: Akuntabel — KemenPANRB RI",
    "https://jdih.menpan.go.id"
  ],
  [
    "Profesionalisme — Konsistensi Kualitas Meski Tanpa Pengawasan",
    "Pada hari kerja terjepit (antara hari libur dan akhir pekan), atasan sedang dinas luar kota dan suasana kantor cukup sepi. Sikap Anda dalam bekerja adalah...",
    [
      "Pulang lebih awal sebelum jam kerja berakhir karena atasan tidak ada.",
      "Tetap hadir tepat waktu, menyelesaikan seluruh target pekerjaan harian dengan kualitas sama baiknya, dan melaporkan progres melalui kanal resmi.",
      "Datang ke kantor hanya untuk mengisi daftar hadir lalu bersantai sepanjang hari.",
      "Menunda seluruh pekerjaan sampai atasan kembali minggu depan.",
      "Hanya mengerjakan tugas yang paling ringan saja."
    ],
    "B",
    { A: 1, B: 5, C: 2, D: 3, E: 4 },
    "Disiplin kerja dan integritas profesional diukur dari konsistensi kinerja ketika ada maupun tidak ada pengawasan langsung.",
    "PP No. 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil",
    "https://jdih.setneg.go.id"
  ],

  // =========================================================================
  // 6. ANTI-RADIKALISME (7 SOAL: #104 - #110)
  // =========================================================================
  [
    "Anti-Radikalisme — Ujaran Kebencian di Grup Kantor",
    "Seorang rekan berulang kali membagikan narasi ujaran kebencian, intoleransi, serta ajakan menolak Pancasila sebagai dasar negara di grup WhatsApp resmi unit kerja. Tindakan paling tepat adalah...",
    [
      "Langsung keluar dari grup kerja agar tidak ikut terlibat.",
      "Membalas dengan perdebatan sengit dan kata-kata kasar di dalam grup.",
      "Mengingatkan secara santun akan etika ASN, mendokumentasikan bukti tangkapan layar, dan melaporkannya kepada atasan/unit kepegawaian sesuai prosedur penanganan radikalisme ASN.",
      "Menyimpan saja bukti tersebut tanpa tindak lanjut apa pun.",
      "Ikut menyebarkan pesan tersebut ke grup lain untuk menanyakan kebenarannya."
    ],
    "C",
    { A: 2, B: 3, C: 5, D: 4, E: 1 },
    "SKB 11 Menteri/Lembaga tentang Penanganan Radikalisme ASN mengatur mekanisme pelaporan berjenjang dan terukur berbasis bukti terhadap penyebaran paham anti-Pancasila dan ujaran kebencian.",
    "SKB 11 Menteri/Kepala Lembaga tentang Penanganan Radikalisme ASN",
    "https://jdih.menpan.go.id"
  ],
  [
    "Anti-Radikalisme — Ajakan Kajian Tertutup Berpaham Ekstrem",
    "Seorang kenalan baru mengajak Anda mengikuti pertemuan rutin tertutup di luar kantor yang materinya mengajarkan bahwa hukum dan konstitusi negara tidak perlu ditaati. Sikap tegas Anda adalah...",
    [
      "Ikut datang sekali-kali karena penasaran dengan materinya.",
      "Menolak secara tegas dengan menyatakan komitmen pada Pancasila dan UUD 1945, serta meningkatkan kewaspadaan agar rekan sekitar tidak terpapar paham ekstrem.",
      "Menghadiri pertemuan tetapi berjanji tidak akan terpengaruh.",
      "Menerima ajakan tersebut demi menjaga perasaan kenalan Anda.",
      "Merekomendasikan rekan lain yang sedang banyak masalah agar ikut pertemuan itu."
    ],
    "B",
    { A: 3, B: 5, C: 2, D: 4, E: 1 },
    "Ketegasan ideologis sejak dini menolak infiltrasi paham ekstrem yang menentang konstitusi NKRI merupakan bentuk nyata kesiapsiagaan anti-radikalisme.",
    "UU No. 20 Tahun 2023 tentang Setia kepada Pancasila & UUD 1945 — BNPT RI",
    "https://bnpt.go.id"
  ],
  [
    "Anti-Radikalisme — Konten Propaganda Intoleran di Media Sosial",
    "Anda mendapati sebuah akun media sosial menyebarkan video pendek yang memelintir fakta sejarah dan menghasut kekerasan terhadap kelompok masyarakat berbeda keyakinan. Tindakan yang tepat sebagai warga negara digital adalah...",
    [
      "Membagikan ulang video tersebut dengan komentar marah sehingga jangkauannya makin luas.",
      "Tidak ikut menyebarkan, melaporkan (report) akun/konten tersebut melalui fitur platform maupun kanal aduan konten negatif resmi (Aduankonten Komdigi), serta turut menyebarkan narasi damai.",
      "Menulis komentar balasan yang menyerang balik kelompok tertentu.",
      "Menyukai unggahan tersebut agar mudah dicari lagi nanti.",
      "Mengunduh dan mengirimkannya ke grup obrolan warga sekitar."
    ],
    "B",
    { A: 2, B: 5, C: 3, D: 1, E: 4 },
    "Memutus rantai amplifikasi algoritma kebencian dengan tidak membagikan ulang dan melaporkannya melalui kanal resmi mencegah meluasnya radikalisasi digital.",
    "Kanal Aduan Konten Negatif Komdigi & Strategi Kontranarasi BNPT RI",
    "https://bnpt.go.id"
  ],
  [
    "Anti-Radikalisme — Penolakan Menghormati Simbol Negara",
    "Saat upacara peringatan Hari Kemerdekaan di kantor, seorang staf secara sengaja enggan menghormat Bendera Merah Putih dan mengajak rekan di sebelahnya melakukan hal yang sama dengan alasan paham tertentu. Sikap Anda adalah...",
    [
      "Mengikuti ajakannya agar tidak menimbulkan perdebatan.",
      "Tetap melaksanakan upacara dengan khidmat penuh, lalu setelah upacara melaporkannya secara objektif kepada atasan/pembina kepegawaian agar dilakukan pembinaan ideologi Pancasila.",
      "Menegurnya dengan suara keras di tengah barisan sehingga mengacaukan kekhidmatan upacara.",
      "Membicarakannya di belakang tanpa melaporkan kepada pihak berwenang.",
      "Menganggapnya hal sepele dan tidak perlu ditindaklanjuti."
    ],
    "B",
    { A: 1, B: 5, C: 3, D: 4, E: 2 },
    "Menjaga kekhidmatan upacara sekaligus melaporkan pelanggaran komitmen kebangsaan melalui jalur pembinaan resmi mencerminkan ketegasan yang tertib dan prosedural.",
    "UU No. 24 Tahun 2009 & SKB Penanganan Radikalisme ASN",
    "https://bkn.go.id"
  ],
  [
    "Anti-Radikalisme — Penggalangan Dana Tidak Jelas Legalitasnya",
    "Seseorang mendatangi lingkungan tempat tinggal Anda untuk menggalang sumbangan kemanusiaan atas nama lembaga yang tidak terdaftar resmi dan memiliki rekam jejak terafiliasi jaringan ekstrem. Langkah paling bijak adalah...",
    [
      "Langsung menyumbang uang tunai tanpa bertanya karena berniat beramal.",
      "Menolak secara santun, menyalurkan donasi kemanusiaan hanya melalui lembaga resmi berizin dan diaudit negara, serta mengingatkan pengurus lingkungan agar memverifikasi legalitas penggalang dana.",
      "Ikut membantu menyebarkan nomor rekening penggalang dana tersebut.",
      "Mengusirnya secara kasar dengan ancaman kekerasan.",
      "Membiarkannya berkeliling ke rumah warga lansia tanpa peringatan."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Pencegahan pendanaan ekstremisme/terorisme (TPPT) dimulai dari kebiasaan menyalurkan donasi hanya melalui lembaga resmi berizin dan transparan.",
    "UU No. 9 Tahun 2013 tentang Pencegahan & Pemberantasan Tindak Pidana Pendanaan Terorisme — PPATK/BNPT",
    "https://bnpt.go.id"
  ],
  [
    "Anti-Radikalisme — Memperkuat Moderasi di Lingkungan Kerja",
    "Sebagai ketua panitia kegiatan pembinaan mental dan karakter pegawai di instansi Anda, langkah preventif paling efektif untuk membentengi pegawai dari paham intoleran dan radikal adalah...",
    [
      "Menghapus seluruh kegiatan keagamaan maupun kebangsaan di kantor.",
      "Menghadirkan narasumber kredibel yang menanamkan wawasan kebangsaan, moderasi beragama, literasi digital, serta dialog lintas latar belakang yang inklusif.",
      "Mengundang penceramah tanpa menelusuri rekam jejak gagasan kebangsaannya.",
      "Membuat kegiatan terpisah secara ketat tanpa ruang interaksi lintas kelompok.",
      "Membatasi peserta kegiatan hanya untuk pegawai tertentu saja."
    ],
    "B",
    { A: 2, B: 5, C: 1, D: 3, E: 4 },
    "Moderasi beragama, penguatan wawasan kebangsaan, dan seleksi narasumber yang berkomitmen pada empat pilar kebangsaan adalah benteng pencegahan radikalisme paling kokoh.",
    "Perpres No. 7 Tahun 2021 tentang RAN PE (Rencana Aksi Nasional Pencegahan Ekstremisme)",
    "https://bnpt.go.id"
  ],
  [
    "Anti-Radikalisme — Sikap Saat Rekan Mulai Bersikap Eksklusif",
    "Anda memperhatikan seorang rekan kerja yang dulunya ramah perlahan menjadi sangat tertutup, menolak bergaul dengan rekan berbeda keyakinan, dan kerap menyalahkan pemerintah secara ekstrem. Pendekatan paling tepat adalah...",
    [
      "Langsung mengucilkannya bersama seluruh staf lain agar ia pindah kerja.",
      "Tetap merangkulnya melalui komunikasi empatik yang hangat sambil berkoordinasi secara bijak dengan atasan/konselor kepegawaian agar mendapatkan pendampingan wawasan kebangsaan sebelum semakin jauh terpapar.",
      "Membiarkannya sepenuhnya menyendiri agar tidak mengganggu pekerjaan Anda.",
      "Menyebutnya ekstremis di depan umum tanpa pembuktian.",
      "Menyetujui seluruh keluhan ekstremnya agar ia kembali akrab dengan Anda."
    ],
    "B",
    { A: 2, B: 5, C: 4, D: 3, E: 1 },
    "Deteksi dini yang dibarengi pendekatan humanis (tidak mengucilkan yang justru mempercepat radikalisasi) serta koordinasi pembinaan resmi merupakan strategi pencegahan paling tepat.",
    "Pedoman Deteksi Dini & Pembinaan ASN — BPIP & BNPT RI",
    "https://bpip.go.id"
  ]
];
