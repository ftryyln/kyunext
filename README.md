# KYUNEXT // MULTI-LANGUAGE GAMIFIED PLATFORM & STANDARDIZED EXAM RAIDS

Platform pembelajaran bahasa terpadu (dimulai dari Bahasa Inggris, dengan arsitektur yang siap menampung ekspansi Bahasa Jepang JLPT, Bahasa Korea TOPIK, Jerman, dll.) dan bank 200 soal latihan ujian resmi (**Rekrutmen Bersama BUMN, Seleksi CPNS SKD/SKB, TOEFL ITP, IELTS Academic, dan 16 Tenses Matrix**) berbasis **Next.js 16 (App Router)**, **TypeScript**, dan **Tailwind CSS v4** dengan tema **Gamer RPG / Cyberpunk Tactical HUD**, 8-bit audio synthesizer, dan **Clean Architecture**.

Siap dijalankan secara lokal, melalui **Docker Container (Node 22 LTS)**, maupun langsung di-deploy ke **Vercel**.

---

## ARSITEKTUR MULTI-BAHASA & UJIAN RESMI TERSTANDARISASI

1. **Language Realm System (`src/types/language.ts` & `src/data/languages.ts`):**
   - **Realm 01: English (Active):** 16 Tenses Matrix, BUMN, CPNS, TOEFL ITP, IELTS Academic.
   - **Realm 02: Japanese (Roadmap):** JLPT (N5 - N1), Bunpou, Partikel, SSW Tokutei Ginou.
   - **Realm 03: Korean (Roadmap):** TOPIK I & II, Hangeul, EPS-TOPIK Ujian Kerja HRD Korea.
   - **Realm 04: German (Roadmap):** 4 Kasus Matrix, Goethe-Zertifikat A1-B2 & TestDaF.
   - *Switcher interaktif di Player HUD memudahkan pergantian realm tanpa mengubah inti engine ujian.*

2. **Standardized Exam Raid Portal (`src/components/exam/ExamPortalSection.tsx`):**
   - **Dungeon 01 - BUMN Recruitment English Raid (30 Quests):** Error Recognition, Business Grammar, Corporate Communication, dan Vocabulary Contextual.
   - **Dungeon 02 - CPNS SKD TIU & SKB Imperial Trials (50 Quests):** Regulasi resmi kedinasan BKN, Passive Voice, Reported Speech, dan Complex Conjunctions.
   - **Dungeon 03 - TOEFL ITP / PBT Structure Raids (50 Quests):** Negative Inversion, Subjunctive Mood, Causative Verbs, dan Parallelism.
   - **Dungeon 04 - IELTS Academic Grammar & Lexical Arena (20 Quests):** Grammatical Range & Accuracy (GRA), Cleft Sentences, Nominalisation, dan Academic Collocations.
   - **Dungeon 05 - 16 Tenses Genesis Matrix (50 Quests):** Logika 4 Waktu x 4 Peristiwa, Time Signals, dan eliminasi jebakan stative verbs.
   - **Total Soal:** **200 Soal Drill Interaktif** dengan tactical intel dan pembahasan tata bahasa mendalam.

---

## CLEAN ARCHITECTURE STRUKTUR DIREKTORI

```text
kyunext/
├── Dockerfile                  # Multi-stage production build (Node 20 Alpine)
├── docker-compose.yml          # One-command container orchestration
├── .dockerignore
├── src/
│   ├── app/
│   │   ├── globals.css         # Dark cyberpunk HUD styling & scanline utility
│   │   ├── layout.tsx          # Metadata & Viewport config
│   │   ├── not-found.tsx       # Custom 404 Zone Not Found screen
│   │   └── page.tsx            # Main RPG campaign canvas hub
│   ├── types/                  # Domain Models (tense.ts, quiz.ts, mnemonic.ts)
│   ├── data/                   # 16 Tenses, Mnemonics, Flashcards, 150 Soal Quizzes
│   ├── lib/
│   │   ├── sound.ts            # Web Audio API 8-bit arcade retro sound synthesizer
│   │   ├── speech.ts           # Web Speech API native English pronunciation
│   │   ├── storage.ts          # LocalStorage persistence (XP, Level, Bookmarks)
│   │   └── utils.ts
│   └── components/
│       ├── common/AudioSpeakerButton.tsx # Cast audio spell player (react-icons)
│       ├── layout/ (Header.tsx, Footer.tsx)
│       ├── tenses/ (TenseMatrixBuilder.tsx, TimelineComparison.tsx, MasterTenseTable.tsx, TenseDetailModal.tsx)
│       ├── rules/ (VerbalVsNominalHub.tsx, MnemonicCards.tsx)
│       ├── flashcards/QuickFlashcards.tsx
│       ├── analytics/ErrorAnalyticsSection.tsx
│       └── quiz/QuizArena.tsx
├── package.json
└── README.md
```

---

## MENJALANKAN DENGAN DOCKER

### Opsi A: Menggunakan Docker Compose (Direkomendasikan)
```bash
docker compose up -d
```
Aplikasi akan langsung berjalan di: [http://localhost:3000](http://localhost:3000)

Untuk menghentikan:
```bash
docker compose down
```

### Opsi B: Build Docker Image Manual
```bash
# 1. Build image
docker build -t kyunext-app .

# 2. Run container
docker run -d -p 3000:3000 --name kyunext-chronohub kyunext-app
```

---

## MENJALANKAN SECARA LOKAL (TANPA DOCKER)

```bash
# Install dependencies
pnpm install

# Jalankan development server
pnpm run dev

# Build produksi
pnpm run build
pnpm run start
```

---

## DEPLOY LANGSUNG KE VERCEL

1. Push repository ke GitHub:
   ```bash
   git add .
   git commit -m "feat: complete kyunext 16 tenses rpg & 150 raid quests"
   git branch -M main
   git remote add origin https://github.com/<username>/kyunext.git
   git push -u origin main
   ```
2. Buka dashboard [https://vercel.com](https://vercel.com), klik **"Add New Project"**, lalu pilih repository `kyunext`.
3. Klik **"Deploy"**. Vercel akan otomatis mengenali konfigurasi Next.js 16 dan selesai dalam hitungan detik.
