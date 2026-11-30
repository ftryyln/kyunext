import { CPNSQuestion, CPNSTryoutPortal, CPNSPassingGradeRow } from '@/types/cpns';

function shuffleQuestionOptions(
  rawOptions: string[],
  origKey: string,
  id: number,
  origScores?: Record<string, number>
) {
  const options = [...rawOptions];
  const origIndex = origKey.charCodeAt(0) - 65;
  const targetIndex = (id * 7 + 2) % options.length;

  // Swap options so correct answer moves to targetIndex
  const temp = options[origIndex];
  options[origIndex] = options[targetIndex];
  options[targetIndex] = temp;

  const newKey = String.fromCharCode(65 + targetIndex);

  let newScores: Record<string, number> | undefined;
  if (origScores) {
    newScores = { ...origScores };
    const origLetter = origKey;
    const targetLetter = newKey;
    if (origLetter !== targetLetter) {
      const origVal = newScores[origLetter] ?? 5;
      const targetVal = newScores[targetLetter] ?? 1;
      newScores[origLetter] = targetVal;
      newScores[targetLetter] = origVal;
    }
  }

  const formattedOptions = options.map((opt, idx) => `${String.fromCharCode(65 + idx)}. ${opt}`);
  return { options: formattedOptions, key: newKey, scores: newScores };
}

export function buildCPNSQuestions(): CPNSQuestion[] {
  const list: CPNSQuestion[] = [];

  // TWK Topics (30 Questions: 1-30)
  const twkTopics: [string, string, string[], string, string][] = [
    [
      "Nasionalisme — Polarisasi Informasi",
      "Di era keterbukaan informasi dan media sosial, marak beredar konten provokatif yang membenturkan identitas suku, agama, dan kedaerahan menjelang kontestasi politik lokal. Sebagai aparatur sipil negara sekaligus bagian dari masyarakat majemuk, tindakan yang paling mencerminkan prinsip nasionalisme Indonesia adalah...",
      [
        "Mengabaikan konten tersebut karena menganggap perbedaan pandangan adalah konsekuensi wajar.",
        "Membuat konten tandingan yang secara agresif menyerang kelompok penyebar provokasi.",
        "Memanfaatkan ruang komunikasi publik untuk mengampanyekan literasi kebangsaan, merawat dialog inklusif, dan menegakkan komitmen persatuan.",
        "Melaporkan seluruh akun penyebar narasi provokasi secara anonim tanpa edukasi.",
        "Membatasi interaksi sosial hanya dengan rekan-rekan yang memiliki latar belakang budaya sejalan."
      ],
      "C",
      "Indikator nasionalisme menguji kemampuan menempatkan persatuan dan keselamatan bangsa di atas kepentingan pribadi maupun golongan."
    ],
    [
      "Integritas — Benturan Kepentingan",
      "Anda adalah pejabat fungsional pengadaan barang dan jasa. Seorang vendor penyedia mendatangi ruang kerja Anda dan memberikan gawai terbaru sebagai ucapan terima kasih atas kerja sama. Menghadapi situasi tersebut, tindakan yang paling berintegritas adalah...",
      [
        "Menolak pemberian tersebut secara santun namun tegas, menjelaskan potensi benturan kepentingan, serta mencatat pada laporan UPG.",
        "Menerima pemberian tersebut demi menjaga hubungan baik dengan mitra penyedia.",
        "Mengalihkan cinderamata tersebut untuk dijadikan hadiah inventaris bersama di kantor.",
        "Menerima barang secara diam-diam dan menyumbangkannya ke yayasan sosial.",
        "Meminta vendor menyimpan barangnya hingga seluruh proses tender resmi berakhir."
      ],
      "A",
      "Cinderamata dari peserta tender menimbulkan benturan kepentingan nyata dan tergolong gratifikasi terlarang. Sikap berintegritas adalah menolak tegas."
    ],
    [
      "Bela Negara — Implementasi Profesi",
      "Upaya bela negara yang dilakukan oleh seorang dokter di daerah terpencil dengan memberikan pelayanan kesehatan terbaik kepada masyarakat merupakan wujud nilai dasar bela negara, yaitu...",
      [
        "Cinta tanah air.",
        "Rela berkorban untuk bangsa dan negara.",
        "Kemampuan awal bela negara.",
        "Kesadaran berbangsa dan bernegara.",
        "Setia pada Pancasila."
      ],
      "C",
      "Mengaplikasikan keahlian profesi secara optimal untuk kepentingan masyarakat merupakan manifestasi memiliki kemampuan awal bela negara."
    ],
    [
      "Konsensus Kebangsaan — Dasar Hukum",
      "Pasal yang mengatur kewajiban warga negara ikut serta dalam pembelaan negara terdapat pada UUD 1945 pasal...",
      [
        "Pasal 27 ayat 1.",
        "Pasal 27 ayat 3.",
        "Pasal 28.",
        "Pasal 29 ayat 2.",
        "Pasal 31."
      ],
      "B",
      "Pasal 27 ayat (3) UUD 1945 menyatakan 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara'."
    ],
    [
      "Nasionalisme — Sikap ASN",
      "Sikap nasionalisme yang tepat ditunjukkan oleh seorang ASN ketika...",
      [
        "Menggunakan produk luar negeri karena kualitasnya dianggap lebih bagus.",
        "Mengutamakan kepentingan kelompok di atas kepentingan bangsa.",
        "Menjunjung tinggi netralitas dan melayani seluruh masyarakat tanpa membeda-bedakan.",
        "Bersikap acuh terhadap isu kebangsaan selama tidak berdampak pada dirinya.",
        "Mengikuti aturan hanya jika menguntungkan secara pribadi."
      ],
      "C",
      "Menjaga netralitas dan memberikan pelayanan tanpa diskriminasi merupakan manifestasi utama sikap nasionalisme ASN."
    ],
    [
      "Nasionalisme — Identifikasi Perilaku",
      "Contoh sederhana yang menggambarkan betapa kecilnya rasa nasionalisme di antaranya, KECUALI...",
      [
        "Para pemuda sibuk sendiri tanpa mengikuti upacara dengan khidmat.",
        "Masyarakat lebih tertarik pada produk impor daripada produk dalam negeri.",
        "Masyarakat lebih tertarik pada produk dalam negeri daripada produk impor.",
        "Tawuran antar sesama warga.",
        "Merusak fasilitas umum."
      ],
      "C",
      "Ketertarikan memakai produk dalam negeri justru menunjukkan rasa cinta tanah air yang tinggi."
    ],
    [
      "Konsensus Kebangsaan — UUD 1945",
      "Pasal 32 UUD 1945 mengandung semangat nasionalisme di bidang...",
      [
        "Budaya.",
        "Sosial.",
        "Ekonomi.",
        "Politik.",
        "Hak Asasi Manusia."
      ],
      "A",
      "Pasal 32 UUD 1945 mengatur pengembangan dan pemajuan kebudayaan nasional Indonesia."
    ],
    [
      "Nasionalisme — Ancaman Disintegrasi",
      "Salah satu contoh ancaman disintegrasi dari keutuhan suatu masyarakat di lingkungan pelajar adalah...",
      [
        "Tindakan korupsi.",
        "Tawuran antar sekolah.",
        "Tindakan kriminalitas umum.",
        "Etnosentrisme.",
        "Aksi demonstrasi."
      ],
      "B",
      "Tawuran antar sekolah secara langsung mencerminkan perpecahan (disintegrasi) antarkelompok pelajar."
    ],
    [
      "Nasionalisme — Peran Lingkungan",
      "Yang BUKAN merupakan peran keluarga dalam upaya untuk menumbuhkan kembali nasionalisme bangsa adalah...",
      [
        "Memberikan pendidikan sejak dini tentang sikap nasionalisme.",
        "Memberikan contoh atau teladan tentang rasa kecintaan pada bangsa.",
        "Memberikan pengawasan yang menyeluruh kepada anak terhadap sekitar.",
        "Selalu menggunakan produk dalam negeri.",
        "Menanamkan sikap cinta tanah air dengan mengadakan upacara bendera setiap hari Senin di rumah."
      ],
      "E",
      "Menyelenggarakan upacara bendera setiap hari Senin merupakan ranah kegiatan institusi formal sekolah/pemerintah."
    ],
    [
      "Nasionalisme dan Budaya",
      "Pembukaan Asian Games 2018 menampilkan tari tradisional Indonesia secara spektakuler, yaitu...",
      [
        "Tari Kecak.",
        "Tari Saman.",
        "Tari Seudati.",
        "Tari Ratoh Jaroe.",
        "Tari Jaipong."
      ],
      "D",
      "Pembukaan Asian Games 2018 menampilkan Tari Ratoh Jaroe asal Aceh yang dibawakan oleh 1.600 penari."
    ]
  ];

  for (let i = 1; i <= 30; i++) {
    const base = twkTopics[(i - 1) % twkTopics.length];
    const shuffled = shuffleQuestionOptions(base[2], base[3], i);
    const twkTopicStr = base[0].toLowerCase();
    let refSrc = "UUD 1945 & TAP MPR No. I/MPR/2003 (Butir Pengamalan Pancasila)";
    let refUrl = "https://bpip.go.id";
    if (twkTopicStr.includes("nasionalisme") || twkTopicStr.includes("asn")) {
      refSrc = "UU No. 20 Tahun 2023 Pasal 24 (Kode Etik & Netralitas ASN) & BPIP RI";
      refUrl = "https://jdih.menpan.go.id";
    } else if (twkTopicStr.includes("integritas") || twkTopicStr.includes("kepentingan") || twkTopicStr.includes("gratifikasi")) {
      refSrc = "UU No. 31/1999 jo. UU No. 20/2001 (Tindak Pidana Korupsi & Gratifikasi) - KPK RI";
      refUrl = "https://kpk.go.id";
    } else if (twkTopicStr.includes("bela negara") || twkTopicStr.includes("pertahanan")) {
      refSrc = "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara & Pasal 27 ayat 3 UUD 1945";
      refUrl = "https://setneg.go.id";
    } else if (twkTopicStr.includes("uud") || twkTopicStr.includes("hukum") || twkTopicStr.includes("konsensus")) {
      refSrc = "Naskah Komprehensif Perubahan UUD NRI 1945 (Kepaniteraan Mahkamah Konstitusi RI)";
      refUrl = "https://mkri.id";
    }

    list.push({
      id: i,
      subtest: 'TWK',
      topic: `${base[0]} (Soal #${i})`,
      question: base[1] + (i > 10 ? ` [Konteks Studi Kasus Kebangsaan ${i}]` : ''),
      options: shuffled.options,
      key: shuffled.key,
      explanation: base[4],
      referenceSource: refSrc,
      referenceUrl: refUrl
    });
  }

  // TIU Topics (35 Questions: 31-65)
  const tiuTemplates: [string, string, string[], string, string][] = [
    [
      "Silogisme Hipotetik",
      "Jika udara bersih maka rumah akan bebas dari lalat. Jika rumah bebas dari lalat maka ibu makan dengan tenang. Kesimpulan yang paling tepat adalah...",
      [
        "Udara kotor atau rumah bebas lalat.",
        "Udara kotor atau ibu makan dengan tenang.",
        "Udara bersih dan ibu makan dengan tenang.",
        "Rumah bebas lalat dan ibu makan tenang.",
        "Udara kotor dan ibu makan tidak tenang."
      ],
      "B",
      "Bentuk p → r ekuivalen secara logika dengan ~p ∨ r ('Udara kotor ATAU ibu makan tenang')."
    ],
    [
      "Silogisme Universal & Partikular",
      "Premis 1: Semua pegawai berkinerja unggul menerima bonus apresiasi. Premis 2: Sebagian staf perizinan tidak menerima bonus apresiasi. Kesimpulan yang tepat adalah...",
      [
        "Semua staf perizinan bukan pegawai berkinerja unggul.",
        "Sebagian staf perizinan bukan pegawai berkinerja unggul.",
        "Semua pegawai berkinerja unggul adalah staf perizinan.",
        "Sebagian staf perizinan menerima bonus apresiasi.",
        "Tidak dapat ditarik kesimpulan."
      ],
      "B",
      "Universal Positif + Partikular Negatif menghasilkan kesimpulan Partikular Negatif."
    ],
    [
      "Penalaran Induktif",
      "Di empat kantor, penggunaan listrik turun setelah lampu biasa diganti dengan LED. Kesimpulan induktif yang paling tepat adalah...",
      [
        "Penggantian ke LED mungkin membantu mengurangi pemakaian listrik.",
        "Pemakaian listrik pasti menjadi nol.",
        "Semua kantor memiliki biaya listrik sama.",
        "Lampu adalah satu-satunya sumber penggunaan listrik.",
        "Penggantian LED tidak berpengaruh."
      ],
      "A",
      "Penalaran induktif bertolak dari sampel terbatas sehingga frasa probabilistik ('mungkin') adalah yang paling sah."
    ],
    [
      "Berhitung Cepat — Selisih Kuadrat",
      "Tentukan hasil dari 2027² - 2026² tanpa melakukan perkalian bersusun!",
      ["4.051", "4.053", "4.055", "4.057", "4.060"],
      "B",
      "Rumus selisih kuadrat: a² - b² = (a - b)(a + b) = 1 × 4053 = 4.053."
    ],
    [
      "Berhitung Cepat — Perkalian Aljabar",
      "Tentukan hasil cepat dari 9.999 × 10.001!",
      ["99.989.999", "99.999.999", "99.999.001", "100.000.001", "99.990.000"],
      "B",
      "(10.000 - 1)(10.000 + 1) = 10.000² - 1² = 99.999.999."
    ],
    [
      "Deret Angka — Selisih Bertingkat",
      "Bilangan yang tepat untuk melanjutkan deret: -5, -3, 1, 7, ... adalah...",
      ["11", "13", "15", "17", "19"],
      "C",
      "Pola selisih bertambah genap: +2, +4, +6, +8. Maka 7 + 8 = 15."
    ],
    [
      "Deret Angka — Pola Kuadrat",
      "Tentukan dua bilangan berikutnya pada barisan: 15, 16, 20, 29, ..., ...!",
      ["45 dan 70", "40 dan 65", "42 dan 68", "45 dan 75", "38 dan 60"],
      "A",
      "Pola penambahan kuadrat +1², +2², +3², +4² (29+16=45), +5² (45+25=70)."
    ],
    [
      "Perbandingan Berbalik Nilai",
      "Pekerjaan selesai 6 orang dalam 12 hari. Jika ingin selesai dalam 8 hari, berapa jumlah total pekerja yang dibutuhkan?",
      ["8 orang", "9 orang", "10 orang", "11 orang", "12 orang"],
      "B",
      "6 × 12 = P2 × 8 → 72 = 8P2 → P2 = 9 orang."
    ],
    [
      "Perbandingan 3 Data Kuantitatif",
      "Diketahui P = 35% dari 240, Q = 7/9 dari 108, dan R = (11/13) × 104. Hubungan perbandingan yang benar adalah...",
      ["P < Q < R", "P = Q < R", "P > Q > R", "P = Q = R", "P < R < Q"],
      "B",
      "P = 84, Q = 84, R = 88. Karena 84 = 84 < 88, maka P = Q < R."
    ],
    [
      "Kecukupan Data",
      "Berapa umur Pak Harun sekarang? (1) 3 tahun lalu, umur Pak Harun 4 kali umur Dimas. (2) Umur Pak Harun sekarang 9 tahun kurang dari 4 kali umur Dimas sekarang. Tentukan kecukupan data!",
      [
        "Pernyataan (1) SAJA cukup.",
        "Pernyataan (2) SAJA cukup.",
        "KEDUA pernyataan BERSAMA-SAMA cukup.",
        "Pernyataan (1) dan (2) TIDAK CUKUP.",
        "Masing-masing pernyataan SAJA cukup."
      ],
      "D",
      "Kedua persamaan yang dihasilkan persis identik (H = 4D - 9), sehingga tidak memberikan nilai tunggal."
    ]
  ];

  for (let i = 31; i <= 65; i++) {
    const base = tiuTemplates[(i - 31) % tiuTemplates.length];
    const shuffled = shuffleQuestionOptions(base[2], base[3], i);
    const tiuTopic = base[0].toLowerCase();
    let refSrc = "Introduction to Logic (Irving M. Copi, Routledge) & Standar Kisi-Kisi TIU BKN";
    let refUrl = "https://bkn.go.id";

    if (tiuTopic.includes("silogisme") || tiuTopic.includes("penalaran")) {
      refSrc = "Introduction to Logic (Irving M. Copi, Routledge) & Discrete Mathematics (Rosen)";
      refUrl = "https://bkn.go.id";
    } else if (tiuTopic.includes("kecepatan") || tiuTopic.includes("jarak") || tiuTopic.includes("waktu")) {
      refSrc = "Fisika Dasar & Kinematika Gerak Lurus (Pusat Kurikulum Kemdikbudristek RI)";
      refUrl = "https://kemdikbud.go.id";
    } else if (tiuTopic.includes("diskon") || tiuTopic.includes("pekerja") || tiuTopic.includes("perbandingan")) {
      refSrc = "Aritmetika Sosial & Teori Perbandingan Senilai/Berbalik Nilai (BKN RI)";
      refUrl = "https://bkn.go.id";
    } else if (tiuTopic.includes("deret") || tiuTopic.includes("pola")) {
      refSrc = "Pola Barisan & Deret Bilangan Matematika Terapan (Kemdikbudristek)";
      refUrl = "https://kemdikbud.go.id";
    } else if (tiuTopic.includes("berhitung") || tiuTopic.includes("kuadrat") || tiuTopic.includes("aljabar")) {
      refSrc = "Aljabar Elementer & Trik Hitung Cepat (Pusat Prestasi Nasional Puspresnas)";
      refUrl = "https://kemdikbud.go.id";
    }

    list.push({
      id: i,
      subtest: 'TIU',
      topic: `${base[0]} (Soal #${i})`,
      question: base[1] + (i > 45 ? ` (Variasi Kuantitatif #${i})` : ''),
      options: shuffled.options,
      key: shuffled.key,
      explanation: base[4],
      referenceSource: refSrc,
      referenceUrl: refUrl
    });
  }

  // TKP Topics (45 Questions: 66-110)
  const tkpTemplates: [string, string, string[], string, Record<string, number>, string][] = [
    [
      "Pelayanan Publik — Waktu Mendesak",
      "Pukul 15.40 (20 menit sebelum loket tutup), seorang warga dari luar kota datang tergesa-gesa mengejar jadwal transportasi. Verifikasi standar butuh 30 menit. Sikap Anda...",
      [
        "Memintanya datang besok karena waktu tidak cukup.",
        "Segera memeriksa berkas yang lengkap, menjelaskan estimasi & cara pantau online tanpa perlu balik lagi.",
        "Menyarankan urus online saja dari kotanya.",
        "Meminta rekan kerja lain melayani.",
        "Memeriksa secepatnya dengan melewatkan beberapa verifikasi."
      ],
      "B",
      { A: 2, B: 5, C: 3, D: 4, E: 1 },
      "Menolong warga secara proaktif tanpa memotong alur verifikasi resmi."
    ],
    [
      "Pelayanan Publik — Disabilitas/Lansia",
      "Sistem antrean QR baru membuat warga lansia bingung karena tidak memiliki smartphone. Ruang tunggu menjadi tidak tertib. Tindakan Anda...",
      [
        "Melaporkan ke atasan agar sistem dievaluasi.",
        "Membantu mencetakkan nomor antrean dari sistem untuk warga lansia sambil menjelaskan ramah.",
        "Meminta satpam merapikan antrean.",
        "Meminta lansia minta tolong ke pengunjung lain.",
        "Fokus melayani warga yang sudah paham QR."
      ],
      "B",
      { A: 4, B: 5, C: 3, D: 2, E: 1 },
      "Solusi proaktif membantu kelompok rentan tanpa menyalahkan teknologi."
    ],
    [
      "Jejaring Kerja — Tim Lintas Divisi",
      "Anggota tim lintas divisi terlambat mengumpulkan laporan karena beban di divisi asalnya tinggi. Sikap Anda sebagai ketua proyek...",
      [
        "Meminta atasan menggantinya.",
        "Mengambil alih seluruh tugasnya.",
        "Berdiskusi mencari solusi pembagian waktu dan menawarkan bantuan anggota tim lain jika memungkinkan.",
        "Memberikan teguran keras dan ancaman.",
        "Mengingatkan komitmen awal."
      ],
      "C",
      { A: 3, B: 2, C: 5, D: 1, E: 4 },
      "Mengutamakan musyawarah dan kerja sama tim untuk mencari solusi."
    ],
    [
      "Adaptasi TIK — Sistem Baru",
      "Instansi membagikan laptop dengan OS baru yang belum Anda kuasai sehingga laporan melambat. Tindakan Anda...",
      [
        "Pakai laptop pribadi sementara.",
        "Meminta IT install OS lama.",
        "Mempelajari OS baru secara mandiri melalui tutorial sepulang kerja.",
        "Bertanya ke rekan setiap kali kendala.",
        "Mengeluhkan kebijakan penggantian."
      ],
      "C",
      { A: 3, B: 2, C: 5, D: 4, E: 1 },
      "Pembelajar mandiri yang cepat beradaptasi dengan teknologi."
    ],
    [
      "Anti-Radikalisme — Sosmed",
      "Seorang rekan berulang kali membagikan narasi ujaran kebencian & menyalahkan ideologi negara di grup WA kantor. Tindakan Anda...",
      [
        "Keluar dari grup.",
        "Membalas debat keras di grup.",
        "Melaporkan ke atasan/kepegawaian melampirkan tangkapan layar.",
        "Menegur pribadi mengingatkan Pancasila.",
        "Mendiamkan saja."
      ],
      "C",
      { A: 2, B: 3, C: 5, D: 4, E: 1 },
      "Melaporkan sesuai kewenangan resmi instansi karena menyangkut isu ideologi negara."
    ]
  ];

  for (let i = 66; i <= 110; i++) {
    const base = tkpTemplates[(i - 66) % tkpTemplates.length];
    const shuffled = shuffleQuestionOptions(base[2], base[3], i, base[4]);
    const tkpTopic = base[0].toLowerCase();
    let refSrc = "UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara & KepmenPAN-RB No. 674/2026";
    let refUrl = "https://jdih.menpan.go.id";

    if (tkpTopic.includes("pelayanan")) {
      refSrc = "UU No. 25 Tahun 2009 tentang Pelayanan Publik & Core Values BerAKHLAK";
      refUrl = "https://jdih.menpan.go.id";
    } else if (tkpTopic.includes("jejaring") || tkpTopic.includes("tim")) {
      refSrc = "Modul Core Values ASN BerAKHLAK: Kolaboratif & Harmonis (Lembaga Administrasi Negara RI)";
      refUrl = "https://lan.go.id";
    } else if (tkpTopic.includes("tik") || tkpTopic.includes("teknologi") || tkpTopic.includes("digital")) {
      refSrc = "Perpres No. 95/2018 tentang SPBE & Kerangka Literasi Digital ASN";
      refUrl = "https://jdih.menpan.go.id";
    } else if (tkpTopic.includes("radikalisme") || tkpTopic.includes("integritas")) {
      refSrc = "Surat Edaran Bersama MenPAN-RB & BKN tentang Penegakan Integritas & Anti-Radikalisme ASN";
      refUrl = "https://bkn.go.id";
    } else if (tkpTopic.includes("profesional")) {
      refSrc = "UU No. 20 Tahun 2023 tentang ASN (Pasal Core Values Berorientasi Pelayanan & Akuntabel)";
      refUrl = "https://jdih.menpan.go.id";
    }

    list.push({
      id: i,
      subtest: 'TKP',
      topic: `${base[0]} (Soal #${i})`,
      question: base[1] + (i > 80 ? ` (Studi Kasus Perilaku ASN #${i})` : ''),
      options: shuffled.options,
      key: shuffled.key,
      scores: shuffled.scores,
      explanation: base[5],
      referenceSource: refSrc,
      referenceUrl: refUrl
    });
  }

  return list;
}

export const officialPassingGrades = {
  twk: 65,
  twkMax: 150,
  tiu: 80,
  tiuMax: 175,
  tkp: 166,
  tkpMax: 225,
  totalMax: 550,
  timeMinutes: 100
};

export const formasiPassingGradeList: CPNSPassingGradeRow[] = [
  {
    category: "Kebutuhan Umum",
    twk: "65",
    tiu: "80",
    tkp: "166",
    cumulative: "-"
  },
  {
    category: "Lulusan Terbaik (Cumlaude)",
    twk: "-",
    tiu: "85",
    tkp: "-",
    cumulative: "311"
  },
  {
    category: "Diaspora",
    twk: "-",
    tiu: "85",
    tkp: "-",
    cumulative: "311"
  },
  {
    category: "Penyandang Disabilitas",
    twk: "-",
    tiu: "60",
    tkp: "-",
    cumulative: "286"
  },
  {
    category: "Putra/Putri Wilayah Papua",
    twk: "-",
    tiu: "60",
    tkp: "-",
    cumulative: "286"
  }
];

export const tryoutPortals: CPNSTryoutPortal[] = [
  {
    id: 'bkn',
    name: 'Simulasi CAT BKN Resmi',
    badge: 'RESMI BKN',
    badgeColor: 'bg-emerald-300 text-slate-950',
    subBadge: 'Gratis',
    description: 'Portal resmi Badan Kepegawaian Negara untuk membiasakan peserta dengan antarmuka sistem ujian CAT CPNS sesungguhnya.',
    url: 'https://cat.bkn.go.id/simulasi/auth/login'
  },
  {
    id: 'belajarbro',
    name: 'BelajarBro CPNS',
    badge: 'BelajarBro',
    badgeColor: 'bg-sky-300 text-slate-950',
    subBadge: '1.781+ Soal',
    description: 'Menyediakan ribuan bank soal TIU dan TWK update KepmenPANRB 674/2026 (Penalaran Induktif, Matriks 3x3, Analogi).',
    url: 'https://belajarbro.id/cpns/soal-tiu-skd'
  },
  {
    id: 'misipns',
    name: 'MisiPNS Latihan Soal',
    badge: 'MisiPNS',
    badgeColor: 'bg-amber-300 text-slate-950',
    subBadge: 'Bank Subtopik',
    description: 'Kumpulan 1.406+ TWK Pilar Negara, 296 Berhitung Cepat, 261 Deret Angka, dan Latihan Soal Verbal Analitis.',
    url: 'https://www.misipns.com/latihan-soal'
  },
  {
    id: 'jadiasn',
    name: 'JadiASN Tryout SKD',
    badge: 'JadiASN',
    badgeColor: 'bg-purple-300 text-slate-950',
    subBadge: 'Tryout Gratis',
    description: 'Fitur uji coba TryOut Gratis SKD CPNS 2026 lengkap dengan simulasi waktu nyata dan bank visual Figural Matriks.',
    url: 'https://app.jadiasn.id/tryout-cpns'
  },
  {
    id: 'rekrutmencpns',
    name: 'RekrutmenCPNS Tryout',
    badge: 'RekrutmenCPNS',
    badgeColor: 'bg-indigo-300 text-slate-950',
    subBadge: '110 Soal Sim',
    description: 'Simulasi 110 soal berdurasi 100 menit dengan sistem pemeringkatan nasional dan evaluasi grafik kelemahan subtes.',
    url: 'https://rekrutmencpns.id/'
  },
  {
    id: 'gaspolsukses',
    name: 'GaspolSukses & Analitica',
    badge: 'GaspolSukses',
    badgeColor: 'bg-rose-300 text-slate-950',
    subBadge: 'Materi Spesifik',
    description: 'Spesialis latihan Penalaran Matriks 3x3, Penalaran Induktif, dan TWK berbasis studi kasus nyata aparatur sipil negara.',
    url: 'https://gaspolsukses.com/latihan-soal-cpns/tiu-penalaran-matriks/'
  }
];
