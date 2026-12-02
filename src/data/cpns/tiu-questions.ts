// 35 Soal TIU (Tes Intelegensia Umum) 100% Unik & Orisinal
// Mengacu pada kisi-kisi KepmenPANRB No. 321 Tahun 2024:
// A. Kemampuan Verbal (13 soal): Analogi (4), Silogisme (5), Penalaran Analitis (4)
// B. Kemampuan Numerik (18 soal): Berhitung Cepat (4), Deret Angka (5), Perbandingan Kuantitatif (4), Soal Cerita & Kecukupan Data (5)
// C. Penalaran Logis/Induktif & Spasial Konseptual (4 soal)

export type RawTIUItem = [
  topic: string,
  question: string,
  options: [string, string, string, string, string],
  key: 'A' | 'B' | 'C' | 'D' | 'E',
  explanation: string,
  referenceSource: string,
  referenceUrl: string
];

export const TIU_UNIQUE_QUESTIONS: RawTIUItem[] = [
  // =========================================================================
  // A. KEMAMPUAN VERBAL — ANALOGI (4 SOAL: #31 - #34)
  // =========================================================================
  [
    "Verbal — Analogi (Hubungan Fungsi Alat)",
    "BAROMETER : TEKANAN UDARA = ANEMOMETER : ...",
    [
      "Kelembapan udara.",
      "Kecepatan angin.",
      "Curah hujan.",
      "Suhu permukaan laut.",
      "Intensitas gempa."
    ],
    "B",
    "Barometer adalah alat pengukur tekanan udara; Anemometer adalah alat pengukur kecepatan angin. (Higrometer = kelembapan, Seismograf = gempa).",
    "Kisi-Kisi TIU Verbal (Analogi) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Analogi (Hubungan Profesi & Karya)",
    "ARSITEK : DENAH BANGUNAN = KOREOGRAFER : ...",
    [
      "Naskah drama.",
      "Notasi lagu.",
      "Rangkaian gerak tari.",
      "Tata pencahayaan panggung.",
      "Kostum pertunjukan."
    ],
    "C",
    "Arsitek merancang denah bangunan, sebagaimana koreografer merancang rangkaian gerak tari.",
    "Kisi-Kisi TIU Verbal (Analogi) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Analogi (Kalimat Setara)",
    "Hubungan kalimat 'Petani memanen padi di sawah' setara dengan kalimat...",
    [
      "Dokter membeli obat di apotek.",
      "Nelayan menjaring ikan di laut.",
      "Guru membaca koran di ruang tamu.",
      "Montir mengendarai mobil di jalan tol.",
      "Koki memesan sayur di pasar swalayan."
    ],
    "B",
    "Pola analogi kalimat: [Profesi produsen primer] + [aktivitas mengambil hasil alam] + [komoditas] + [lokasi kerja utama]. Petani–memanen–padi–sawah setara dengan Nelayan–menjaring–ikan–laut.",
    "Kisi-Kisi TIU Verbal (Analogi Kalimat) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Analogi (Sebab-Akibat)",
    "DEHIDRASI : CAIRAN = ANEMIA : ...",
    [
      "Kalsium.",
      "Vitamin C.",
      "Hemoglobin / Sel darah merah.",
      "Glukosa darah.",
      "Kolesterol."
    ],
    "C",
    "Dehidrasi adalah kondisi kekurangan cairan tubuh; anemia adalah kondisi kekurangan hemoglobin atau sel darah merah yang sehat.",
    "Kisi-Kisi TIU Verbal (Analogi) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],

  // =========================================================================
  // A. KEMAMPUAN VERBAL — SILOGISME (5 SOAL: #35 - #39)
  // =========================================================================
  [
    "Verbal — Silogisme Hipotetik & Ekuivalensi",
    "Jika udara bersih, maka rumah bebas dari lalat. Jika rumah bebas dari lalat, maka ibu makan dengan tenang. Kesimpulan logis yang paling tepat adalah...",
    [
      "Udara kotor atau rumah bebas lalat.",
      "Udara kotor atau ibu makan dengan tenang.",
      "Udara bersih dan ibu makan dengan tenang.",
      "Jika ibu makan dengan tenang, maka udara pasti bersih.",
      "Udara kotor dan ibu tidak makan dengan tenang."
    ],
    "B",
    "Dari p → q dan q → r diperoleh p → r ('Jika udara bersih, maka ibu makan tenang'). Secara logika proposisional, p → r ≡ ~p ∨ r ('Udara kotor ATAU ibu makan dengan tenang').",
    "Introduction to Logic (Irving M. Copi) & Kisi-Kisi TIU BKN",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Silogisme Universal & Partikular",
    "Premis 1: Semua pegawai berkinerja unggul menerima tunjangan apresiasi. Premis 2: Sebagian staf perizinan tidak menerima tunjangan apresiasi. Kesimpulan yang sah adalah...",
    [
      "Semua staf perizinan bukan pegawai berkinerja unggul.",
      "Sebagian staf perizinan bukan pegawai berkinerja unggul.",
      "Semua pegawai berkinerja unggul adalah staf perizinan.",
      "Sebagian staf perizinan pasti pegawai berkinerja unggul.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "B",
    "Universal positif (Semua A adalah B) + Partikular negatif (Sebagian C bukan B) menghasilkan kesimpulan Partikular negatif: Sebagian C bukan A (Sebagian staf perizinan bukan pegawai berkinerja unggul).",
    "Introduction to Logic (Irving M. Copi) & Kisi-Kisi TIU BKN",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Silogisme Modus Tollens",
    "Jika sistem keamanan jaringan diperbarui secara berkala, maka data layanan tidak mudah diretas. Ternyata bulan lalu data layanan mudah diretas. Kesimpulan yang valid adalah...",
    [
      "Sistem keamanan jaringan diperbarui secara berkala.",
      "Sistem keamanan jaringan tidak diperbarui secara berkala.",
      "Sebagian pegawai tidak memahami keamanan jaringan.",
      "Peretasan hanya terjadi pada akhir pekan.",
      "Jika data tidak diretas, sistem pasti sudah diperbarui."
    ],
    "B",
    "Modus Tollens: (p → q) dan (~q), maka kesimpulan sah adalah ~p. Karena q = 'tidak mudah diretas', maka ~q = 'mudah diretas', sehingga ~p = 'Sistem keamanan jaringan tidak diperbarui secara berkala'.",
    "Discrete Mathematics (Kenneth Rosen) & Kisi-Kisi TIU BKN",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Negasi Kuantor",
    "Ingkaran (negasi) yang tepat dari pernyataan 'Semua peserta pelatihan membawa laptop dan memiliki akun resmi' adalah...",
    [
      "Semua peserta pelatihan tidak membawa laptop dan tidak memiliki akun resmi.",
      "Ada peserta pelatihan yang tidak membawa laptop atau tidak memiliki akun resmi.",
      "Tidak ada peserta pelatihan yang membawa laptop.",
      "Ada peserta pelatihan yang membawa laptop tetapi tidak mengikuti ujian.",
      "Semua peserta pelatihan membawa laptop atau tidak memiliki akun resmi."
    ],
    "B",
    "Hukum De Morgan & Negasi Kuantor: ~(∀x, P(x) ∧ Q(x)) ≡ ∃x, (~P(x) ∨ ~Q(x)). Jadi: 'Ada (beberapa) peserta pelatihan yang tidak membawa laptop ATAU tidak memiliki akun resmi'.",
    "Discrete Mathematics (Kenneth Rosen) & Kisi-Kisi TIU BKN",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Silogisme Disjungtif",
    "Setiap hari Jumat, rapat koordinasi dipimpin oleh Kepala Dinas atau Sekretaris Dinas. Pada hari Jumat ini, Kepala Dinas sedang melakukan kunjungan kerja di luar provinsi sehingga tidak dapat memimpin rapat. Kesimpulan yang pasti benar adalah...",
    [
      "Rapat koordinasi hari Jumat dibatalkan.",
      "Rapat koordinasi hari Jumat dipimpin oleh Sekretaris Dinas.",
      "Sekretaris Dinas juga ikut kunjungan kerja.",
      "Rapat koordinasi dipindahkan ke hari Senin.",
      "Kepala Bagian Umum wajib menggantikan Kepala Dinas."
    ],
    "B",
    "Silogisme Disjungtif: (p ∨ q) dan (~p) menghasilkan q. Karena Kepala Dinas tidak memimpin, maka Sekretaris Dinas yang memimpin rapat koordinasi hari Jumat.",
    "Introduction to Logic (Irving M. Copi) & Kisi-Kisi TIU BKN",
    "https://bkn.go.id"
  ],

  // =========================================================================
  // A. KEMAMPUAN VERBAL — PENALARAN ANALITIS (4 SOAL: #40 - #43)
  // =========================================================================
  [
    "Verbal — Penalaran Analitis (Urutan Antrean)",
    "Lima peserta (A, B, C, D, E) mengikuti wawancara secara berurutan dari urutan ke-1 hingga ke-5. D berada pada urutan terakhir. B diwawancara tepat sebelum D. C diwawancara tepat sebelum B, dan A diwawancara tepat sebelum C. Siapakah yang mendapat giliran wawancara PERTAMA?",
    [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "E",
    "Susun dari belakang: posisi 5 = D; tepat sebelum D adalah B (posisi 4); tepat sebelum B adalah C (posisi 3); tepat sebelum C adalah A (posisi 2). Maka posisi ke-1 pasti ditempati E (urutan lengkap: E–A–C–B–D).",
    "Kisi-Kisi TIU Verbal (Penalaran Analitis) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Penalaran Analitis (Posisi Meja Bundar)",
    "Enam staf (P, Q, R, S, T, U) duduk melingkar di meja bundar berjarak sama. P duduk tepat berhadapan dengan S. Q duduk tepat di sebelah kanan P. T duduk tepat di sebelah kiri S. Jika R duduk di antara Q dan S, maka siapakah yang duduk tepat di antara P dan T?",
    [
      "Q",
      "R",
      "S",
      "U",
      "P"
    ],
    "D",
    "Urutan melingkar berlawanan arah jarum jam dari P (arah kanan P): P → Q → R → S → T → U → kembali ke P. (Cek: P berhadapan S; kanan P = Q; R di antara Q & S; kiri S = T; sisa 1 kursi antara T dan P pasti ditempati U).",
    "Kisi-Kisi TIU Verbal (Penalaran Analitis) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Penalaran Analitis (Pemeringkatan Skor)",
    "Hasil nilai tryout lima pelamar: Nilai Nadia lebih tinggi daripada Fajar, tetapi lebih rendah daripada Raka. Nilai Bima lebih tinggi daripada Raka. Nilai Sari lebih rendah daripada Fajar. Urutan pelamar dari nilai TERTINGGI ke TERENDAH adalah...",
    [
      "Bima, Raka, Nadia, Fajar, Sari.",
      "Raka, Bima, Nadia, Fajar, Sari.",
      "Bima, Nadia, Raka, Fajar, Sari.",
      "Bima, Raka, Fajar, Nadia, Sari.",
      "Raka, Nadia, Bima, Sari, Fajar."
    ],
    "A",
    "Dari premis: Bima > Raka > Nadia > Fajar > Sari. Jadi urutan tertinggi ke terendah adalah Bima, Raka, Nadia, Fajar, Sari.",
    "Kisi-Kisi TIU Verbal (Penalaran Analitis) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Verbal — Penalaran Analitis (Jadwal Pelatihan)",
    "Pelatihan 4 modul (K, L, M, N) digelar Senin hingga Kamis, tepat 1 modul per hari. Modul N digelar pada hari Selasa. Modul M wajib digelar tepat satu hari sebelum K (berdampingan). Jadwal dari Senin sampai Kamis yang PASTI BENAR adalah...",
    [
      "L, N, M, K",
      "M, N, L, K",
      "L, M, N, K",
      "M, L, N, K",
      "K, N, M, L"
    ],
    "A",
    "Hari Selasa sudah diisi N. Agar M dan K berdampingan (M tepat sebelum K), satu-satunya pasangan hari berurutan yang tersisa adalah Rabu (M) dan Kamis (K). Dengan demikian Senin pasti diisi L → jadwal tunggal: L, N, M, K.",
    "Kisi-Kisi TIU Verbal (Penalaran Analitis) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],

  // =========================================================================
  // B. KEMAMPUAN NUMERIK — BERHITUNG CEPAT (4 SOAL: #44 - #47)
  // =========================================================================
  [
    "Numerik — Berhitung Cepat (Selisih Kuadrat)",
    "Tentukan hasil dari 2027² − 2026² tanpa melakukan perkalian bersusun!",
    ["4.051", "4.053", "4.055", "4.057", "4.060"],
    "B",
    "Gunakan identitas selisih kuadrat: a² − b² = (a − b)(a + b) = (2027 − 2026)(2027 + 2026) = 1 × 4.053 = 4.053.",
    "Aljabar Elementer & Trik Hitung Cepat — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Berhitung Cepat (Perkalian Aljabar)",
    "Tentukan hasil cepat dari 9.999 × 10.001!",
    ["99.989.999", "99.999.999", "99.999.001", "100.000.001", "99.990.000"],
    "B",
    "Ubah ke bentuk (a − b)(a + b) = a² − b²: (10.000 − 1)(10.000 + 1) = 100.000.000 − 1 = 99.999.999.",
    "Aljabar Elementer & Trik Hitung Cepat — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Berhitung Cepat (Pecahan & Persentase)",
    "Berapakah hasil dari 37,5% × 640 + (5/8) × 160?",
    ["320", "330", "340", "350", "360"],
    "C",
    "Konversi pecahan istimewa: 37,5% = 3/8. Maka (3/8 × 640) + (5/8 × 160) = (3 × 80) + (5 × 20) = 240 + 100 = 340.",
    "Aritmetika & Pecahan Istimewa TIU — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Berhitung Cepat (Faktorisasi Distribusi)",
    "Hitunglah nilai dari (73 × 48 + 73 × 52) ÷ 25!",
    ["284", "288", "292", "296", "304"],
    "C",
    "Keluarkan faktor 73: 73 × (48 + 52) ÷ 25 = (73 × 100) ÷ 25 = 73 × 4 = 292.",
    "Sifat Distributif Aljabar — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],

  // =========================================================================
  // B. KEMAMPUAN NUMERIK — DERET ANGKA (5 SOAL: #48 - #52)
  // =========================================================================
  [
    "Numerik — Deret Angka (Selisih Bertingkat)",
    "Bilangan yang tepat untuk melanjutkan barisan −5, −3, 1, 7, ... adalah...",
    ["11", "13", "15", "17", "19"],
    "C",
    "Pola selisih bertambah 2 secara teratur: +2, +4, +6, maka berikutnya +8 → 7 + 8 = 15.",
    "Barisan & Deret Matematika Terapan — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Deret Angka (Pola Penambahan Kuadrat)",
    "Tentukan dua bilangan berikutnya pada barisan: 15, 16, 20, 29, ..., ...!",
    ["45 dan 70", "40 dan 65", "42 dan 68", "45 dan 75", "38 dan 60"],
    "A",
    "Selisihnya adalah bilangan kuadrat: +1² (+1), +2² (+4), +3² (+9), lalu +4² (+16 → 29 + 16 = 45), dan +5² (+25 → 45 + 25 = 70).",
    "Barisan & Deret Matematika Terapan — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Deret Angka (Larik Ganda / Selang-Seling)",
    "Tentukan dua bilangan berikutnya pada barisan: 4, 80, 9, 75, 14, 70, ..., ...!",
    ["19 dan 65", "18 dan 65", "19 dan 60", "20 dan 65", "17 dan 62"],
    "A",
    "Terdapat dua larik selang-seling: Larik ganjil (4, 9, 14, ...) bertambah +5 → 14 + 5 = 19. Larik genap (80, 75, 70, ...) berkurang −5 → 70 − 5 = 65.",
    "Barisan & Deret TIU BKN — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Deret Angka (Pola Fibonacci Modifikasi)",
    "Angka yang tepat untuk melengkapi barisan: 2, 3, 5, 8, 13, 21, ... adalah...",
    ["30", "32", "34", "35", "36"],
    "C",
    "Deret Fibonacci: setiap suku adalah jumlah dua suku sebelumnya (2+3=5, 3+5=8, 5+8=13, 8+13=21, maka 13+21=34).",
    "Barisan & Deret TIU BKN — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Deret Angka (Operasi Bergantian ×2 dan −3)",
    "Tentukan bilangan berikutnya pada deret: 5, 10, 7, 14, 11, 22, 19, ...!",
    ["35", "36", "38", "40", "42"],
    "C",
    "Pola bergantian ×2 lalu −3: 5×2=10, 10−3=7, 7×2=14, 14−3=11, 11×2=22, 22−3=19, maka berikutnya 19×2 = 38.",
    "Barisan & Deret TIU BKN — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],

  // =========================================================================
  // B. KEMAMPUAN NUMERIK — PERBANDINGAN KUANTITATIF (4 SOAL: #53 - #56)
  // =========================================================================
  [
    "Numerik — Perbandingan 3 Data Kuantitatif",
    "Diketahui P = 35% dari 240, Q = (7/9) dari 108, dan R = (11/13) × 104. Hubungan perbandingan yang benar adalah...",
    ["P < Q < R", "P = Q < R", "P > Q > R", "P = Q = R", "P < R < Q"],
    "B",
    "Hitung satu per satu: P = 0,35 × 240 = 84; Q = 7 × (108/9) = 7 × 12 = 84; R = 11 × (104/13) = 11 × 8 = 88. Jadi P = Q < R.",
    "Kisi-Kisi TIU Numerik (Perbandingan Kuantitatif) — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Perbandingan Berbalik Nilai (Pekerja)",
    "Suatu proyek digitalisasi arsip direncanakan selesai oleh 6 orang dalam 12 hari. Jika pimpinan meminta pekerjaan tuntas dalam 8 hari dengan kecepatan kerja yang sama, berapa jumlah TAMBAHAN pekerja yang diperlukan?",
    ["2 orang", "3 orang", "4 orang", "6 orang", "9 orang"],
    "B",
    "Perbandingan berbalik nilai: 6 × 12 = P₂ × 8 → 72 = 8P₂ → P₂ = 9 orang total. Karena yang ditanyakan adalah TAMBAHAN pekerja: 9 − 6 = 3 orang!",
    "Aritmetika Sosial & Perbandingan — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Perbandingan Senilai (Skala & Konsumsi)",
    "Sebuah mesin fotokopi mampu mencetak 450 lembar formulir dalam waktu 6 menit. Berapa lembar formulir yang dapat dicetak oleh 2 mesin identik dalam waktu 10 menit?",
    ["1.200 lembar", "1.350 lembar", "1.500 lembar", "1.650 lembar", "1.800 lembar"],
    "C",
    "Kecepatan 1 mesin = 450 ÷ 6 = 75 lembar/menit. Maka 2 mesin dalam 10 menit mencetak: 2 × 75 × 10 = 1.500 lembar.",
    "Perbandingan Senilai TIU — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Perbandingan Kuantitatif Aljabar (X vs Y)",
    "Jika x adalah bilangan real dengan ketentuan 0 < x < 1, manakah hubungan yang PASTI BENAR antara X = x² dan Y = x³?",
    [
      "X < Y",
      "X > Y",
      "X = Y",
      "X = 2Y",
      "Hubungan X dan Y tidak dapat ditentukan."
    ],
    "B",
    "Untuk bilangan pecahan positif antara 0 dan 1 (misal x = 1/2), semakin tinggi pangkatnya semakin kecil nilainya: X = (1/2)² = 1/4 = 0,25, sedangkan Y = (1/2)³ = 1/8 = 0,125. Jadi X > Y.",
    "Aljabar Pertidaksamaan TIU — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],

  // =========================================================================
  // B. KEMAMPUAN NUMERIK — SOAL CERITA & KECUKUPAN DATA (5 SOAL: #57 - #61)
  // =========================================================================
  [
    "Numerik — Aritmetika Sosial (Diskon Berjenjang)",
    "Harga sebuah printer kantor adalah Rp2.000.000. Toko memberikan diskon 20% dan tambahan diskon 10% dari harga setelah diskon pertama. Berapakah harga akhir yang harus dibayar?",
    ["Rp1.400.000", "Rp1.440.000", "Rp1.460.000", "Rp1.500.000", "Rp1.540.000"],
    "B",
    "Diskon pertama 20%: 80% × Rp2.000.000 = Rp1.600.000. Diskon kedua 10% dari Rp1.600.000: 90% × Rp1.600.000 = Rp1.440.000. (Ingat: diskon 20% + 10% bukan 30%, melainkan 28% total).",
    "Aritmetika Sosial TIU — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Kecepatan & Waktu Berpapasan",
    "Kota A dan Kota B berjarak 270 km. Pada pukul 08.00, mobil X berangkat dari Kota A menuju B dengan kecepatan 50 km/jam, dan pada saat yang sama mobil Y berangkat dari Kota B menuju A dengan kecepatan 40 km/jam. Pada pukul berapakah kedua mobil berpapasan?",
    ["Pukul 10.30", "Pukul 11.00", "Pukul 11.15", "Pukul 11.30", "Pukul 12.00"],
    "B",
    "Waktu berpapasan (berangkat bersamaan) = Jarak ÷ (V₁ + V₂) = 270 ÷ (50 + 40) = 270 ÷ 90 = 3 jam. Jadi 08.00 + 3 jam = Pukul 11.00.",
    "Kinematika Gerak Lurus — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Rata-Rata Gabungan",
    "Rata-rata nilai TIU 12 peserta kelas A adalah 110. Jika 3 peserta tambahan bergabung sehingga rata-rata keseluruhan 15 peserta menjadi 114, berapakah rata-rata nilai dari 3 peserta tambahan tersebut?",
    ["124", "126", "128", "130", "132"],
    "D",
    "Total nilai 12 peserta = 12 × 110 = 1.320. Total nilai 15 peserta = 15 × 114 = 1.710. Selisih untuk 3 peserta tambahan = 1.710 − 1.320 = 390. Rata-rata 3 peserta = 390 ÷ 3 = 130.",
    "Statistika Dasar TIU — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik — Peluang & Kombinatorika",
    "Dari 6 kandidat pegawai teladan, akan dipilih 2 orang untuk membentuk tim delegasi (tanpa pembedaan jabatan). Berapa banyak susunan tim delegasi berbeda yang dapat dibentuk?",
    ["12 susunan", "15 susunan", "18 susunan", "30 susunan", "36 susunan"],
    "B",
    "Karena urutan tidak diperhatikan (tanpa jabatan berbeda), gunakan Kombinasi C(6,2) = 6! / (2! × 4!) = (6 × 5) / 2 = 15 susunan.",
    "Peluang & Kombinatorika — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ],
  [
    "Numerik — Kecukupan Data (Data Sufficiency)",
    "Berapa umur Pak Harun sekarang? (1) Tiga tahun lalu, umur Pak Harun 4 kali umur Dimas. (2) Umur Pak Harun sekarang 9 tahun kurang dari 4 kali umur Dimas sekarang. Tentukan kecukupan data!",
    [
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan.",
      "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan.",
      "KEDUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.",
      "Pernyataan (1) dan (2) TIDAK CUKUP untuk menjawab pertanyaan.",
      "Masing-masing pernyataan SAJA sudah cukup."
    ],
    "D",
    "Persamaan (1): H − 3 = 4(D − 3) → H = 4D − 9. Persamaan (2): H = 4D − 9. Kedua persamaan identik sehingga ada 2 variabel dengan hanya 1 persamaan independen—umur tunggal Pak Harun tidak dapat ditentukan.",
    "Kisi-Kisi TIU Numerik (Kecukupan Data) — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],

  // =========================================================================
  // C. PENALARAN INDUKTIF, LOGIKA KUANTITATIF & SPASIAL (4 SOAL: #62 - #65)
  // =========================================================================
  [
    "Penalaran Induktif — Generalisasi Ilmiah",
    "Di empat kantor pelayanan berbeda, tagihan listrik bulanan turun rata-rata 22% setelah seluruh lampu neon diganti menjadi lampu LED. Kesimpulan induktif yang paling tepat dan tidak berlebihan adalah...",
    [
      "Penggantian lampu ke LED berpotensi membantu menurunkan konsumsi listrik kantor.",
      "Tagihan listrik kantor pasti turun menjadi nol setelah memakai LED.",
      "Seluruh kantor di Indonesia memiliki biaya listrik yang sama besar.",
      "Lampu adalah satu-satunya perangkat yang menyedot listrik di kantor.",
      "Penggantian LED terbukti tidak memengaruhi pengeluaran operasional."
    ],
    "A",
    "Penalaran induktif bertolak dari sampel terbatas (4 kantor) sehingga kesimpulan yang sah harus menggunakan kata probabilistik/hati-hati ('berpotensi membantu'), bukan klaim mutlak ('pasti', 'satu-satunya').",
    "Kisi-Kisi TIU Penalaran Induktif — KepmenPANRB No. 321/2024",
    "https://bkn.go.id"
  ],
  [
    "Figural & Spasial — Rotasi Jaring Kubus",
    "Sebuah dadu standar memiliki ketentuan jumlah titik pada dua sisi yang saling berhadapan selalu 7. Jika sisi atas menunjukkan angka 2 dan sisi depan menunjukkan angka 3, berapakah jumlah titik pada sisi BAWAH dan sisi BELAKANG secara berturut-turut?",
    [
      "5 dan 4",
      "4 dan 5",
      "5 dan 6",
      "6 dan 4",
      "4 dan 6"
    ],
    "A",
    "Karena jumlah sisi berhadapan = 7: lawan sisi atas (2) adalah sisi bawah = 7 − 2 = 5; lawan sisi depan (3) adalah sisi belakang = 7 − 3 = 4. Jadi berturut-turut 5 dan 4.",
    "Penalaran Spasial & Figural TIU — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Figural & Spasial — Pencerminan Jam Dinding",
    "Sebuah jam dinding analog tanpa angka diletakkan menghadap cermin datar. Jika bayangan di cermin menunjukkan pukul 09.20, pukul berapakah waktu yang sebenarnya?",
    [
      "Pukul 02.40",
      "Pukul 02.20",
      "Pukul 03.40",
      "Pukul 03.20",
      "Pukul 08.40"
    ],
    "A",
    "Trik pencerminan jam analog: kurangkan dari 11.60 (setara 12.00). Jadi 11.60 − 09.20 = 02.40.",
    "Penalaran Spasial & Simetri — BKN RI",
    "https://bkn.go.id"
  ],
  [
    "Numerik & Spasial — Geometri Bangun Datar",
    "Sebuah aula berbentuk persegi panjang berukuran panjang 18 meter dan lebar 12 meter akan dipasangi ubin persegi berukuran 60 cm × 60 cm. Berapakah jumlah ubin minimal yang dibutuhkan untuk menutupi seluruh lantai aula?",
    [
      "400 ubin",
      "500 ubin",
      "600 ubin",
      "720 ubin",
      "800 ubin"
    ],
    "C",
    "Ubah ke cm: Panjang = 1.800 cm ÷ 60 cm = 30 baris; Lebar = 1.200 cm ÷ 60 cm = 20 kolom. Total ubin = 30 × 20 = 600 ubin.",
    "Geometri Terapan TIU — Kemdikbudristek",
    "https://kemdikbud.go.id"
  ]
];
