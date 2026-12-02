"use client";

import React from 'react';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { RiLightbulbFlashLine, RiCheckFill, RiCloseFill } from 'react-icons/ri';

export type ExtendedGrammarTab =
  | 'sentence_core'
  | 'clauses_adv'
  | 'subjunctive_comp'
  | 'nouns_idioms';

interface ExtendedGrammarTabsProps {
  activeTab: ExtendedGrammarTab;
}

export function ExtendedGrammarTabs({ activeTab }: ExtendedGrammarTabsProps) {
  return (
    <>
      {/* ============================================================== */}
      {/* TAB 7: POLA KALIMAT, AGREEMENT & ANTI-REDUNDANCY               */}
      {/* ============================================================== */}
      {activeTab === 'sentence_core' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-indigo-800 bg-indigo-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                Topik 1–7, 30 &amp; 36
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                Pola Kalimat (S-V-O-C), Agreement &amp; Anti-Redundancy
              </h3>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-indigo-200 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
              Trik Inti: Cari Subjek + Verb Dulu!
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            Lebih dari 40% soal Structure TOEFL bisa diselesaikan dalam hitungan detik bila kita hafal <strong>4 aturan kerangka kalimat</strong> berikut tanpa perlu menerjemahkan kata per kata.
          </p>

          {/* 6 Kartu Aturan Mudah Diingat (Topik 1-7, 30, 36) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Kartu 0A: Subject & Verb TOEFL */}
            <div className="p-5 rounded-2xl bg-yellow-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">1. Subject &amp; Verb Inti</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-yellow-200 border border-slate-900">Topik 1 &amp; 2</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Setiap klausa wajib punya <strong>1 Subject + 1 Verb terkonjugasi</strong>. Subjek bisa berupa <strong>Gerund (V-ing)</strong> atau <strong>Cleft &ldquo;It was ... who&rdquo;</strong>. Setelah <code>didn&apos;t</code> &amp; <code>modal</code>, verb selalu kembali ke <strong>V1 murni</strong>.
              </p>
              <div className="space-y-1 text-xs bg-white p-3 rounded-xl border-2 border-slate-900 font-bold">
                <p className="text-emerald-800">✅ <strong>Asking questions</strong> is essential. / <strong>It</strong> was Tom who broke it.</p>
                <p className="text-emerald-800">✅ He didn&apos;t <strong>come</strong>. / Students must <strong>submit</strong>.</p>
                <p className="text-rose-700">❌ He didn&apos;t <s>came</s>. / Students must <s>to submit</s>.</p>
              </div>
            </div>

            {/* Kartu 0B: Adjective vs Adverb */}
            <div className="p-5 rounded-2xl bg-purple-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">2. Adjective vs. Adverb</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-purple-200 border border-slate-900">Topik 5 &amp; 6</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                <strong>Adjective</strong> menerangkan <em>Noun</em> dan selalu berada <strong>di depan benda</strong> (kebalikan bahasa Indonesia). <strong>Adverb (-ly)</strong> menerangkan <em>Verb aksi</em>, <em>Adjective</em>, atau <em>Adverb</em> lain.
              </p>
              <div className="space-y-1 text-xs bg-white p-3 rounded-xl border-2 border-slate-900 font-bold">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-emerald-800">✅ a <strong>big red car</strong> / an <strong>interesting</strong> lecture</span>
                  <AudioSpeakerButton text="She bought a big red car." size="sm" />
                </div>
                <p className="text-emerald-800">✅ runs <strong>quickly</strong> / calibrated <strong>extremely carefully</strong></p>
                <p className="text-rose-700">❌ a <s>car big red</s> / speak <s>confident</s></p>
              </div>
            </div>

            {/* Kartu 1: Object vs Complement */}
            <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">3. Object vs. Complement</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-sky-200 border border-slate-900">Topik 3 &amp; 4</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                <strong>Linking verb</strong> (<em>feel, look, seem, sound, become, remain</em>) menjelaskan sifat subjek ➔ wajib diikuti <strong>Adjective</strong>, BUKAN Adverb (-ly). Untuk 2 objek (<em>give/send</em>): <strong>Orang dulu</strong> tanpa <em>to</em>, atau <strong>Benda dulu + to + Orang</strong>.
              </p>
              <div className="space-y-1.5 text-xs bg-white p-3 rounded-xl border-2 border-slate-900">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-emerald-800 font-bold flex items-center gap-1">
                    <RiCheckFill className="w-4 h-4 shrink-0" /> She felt really <strong>tired</strong>.
                  </span>
                  <AudioSpeakerButton text="She felt really tired." size="sm" />
                </div>
                <span className="text-rose-700 font-bold flex items-center gap-1">
                  <RiCloseFill className="w-4 h-4 shrink-0" /> She felt really <s>tiredly</s>.
                </span>
                <div className="pt-1 border-t border-slate-200 text-slate-800 font-bold">
                  • She gave <strong>her brother an MP3 player</strong> (IO + DO)<br />
                  • She gave <strong>an MP3 player to her brother</strong> (DO + to + IO)
                </div>
              </div>
            </div>

            {/* Kartu 2: Transitif vs Intransitif */}
            <div className="p-5 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">4. Transitif vs. Intransitif</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-200 border border-slate-900">Topik 30</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                <strong>Transitif</strong> (<em>open, discuss, enter, reach</em>) langsung bertemu objek tanpa preposisi. <strong>Intransitif</strong> (<em>happen, occur, appear, arrive, die</em>) <strong>tidak punya objek</strong> dan <strong>tidak pernah bisa dipasifkan</strong>!
              </p>
              <div className="space-y-1.5 text-xs bg-white p-3 rounded-xl border-2 border-slate-900">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-emerald-800 font-bold flex items-center gap-1">
                    <RiCheckFill className="w-4 h-4 shrink-0" /> He opened <strong>the door</strong>. / What <strong>happened</strong>?
                  </span>
                  <AudioSpeakerButton text="He opened the door. What happened?" size="sm" />
                </div>
                <span className="text-rose-700 font-bold flex items-center gap-1">
                  <RiCloseFill className="w-4 h-4 shrink-0" /> He opened <s>to the door</s>. / What <s>was happened</s>?
                </span>
                <p className="pt-1 border-t border-slate-200 text-[11px] font-bold text-slate-700">
                  Hafalkan: <em>ask me a question</em> ✅, tapi <em>explain <strong>to</strong> me</em> ✅ (bukan <s>explain me</s> ❌).
                </p>
              </div>
            </div>

            {/* Kartu 3: Subject-Verb Agreement */}
            <div className="p-5 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">5. Jebakan Subject-Verb Agreement</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-200 border border-slate-900">Topik 7</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                <li>• <strong>Abaikan frasa preposisi &amp; penyerta:</strong> <em>The <u>list</u> (of documents) <strong>is</strong>...</em> / <em>The <u>boy</u>, (along with his friends), <strong>is</strong>...</em></li>
                <li>• <strong>A number of</strong> = Jamak (<em>have/are</em>) vs. <strong>The number of</strong> = Tunggal (<em>has/is</em>).</li>
                <li>• <strong>Ilmu berakhiran -s &amp; nominal uang/jarak:</strong> <em>Physics <strong>is</strong></em>, <em>Two billion dollars <strong>is</strong></em> (satu kesatuan ➔ tunggal).</li>
              </ul>
            </div>

            {/* Kartu 4: Anti-Redundancy */}
            <div className="p-5 rounded-2xl bg-rose-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-black text-sm text-slate-900">6. Anti-Redundancy (Pemborosan)</h4>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-rose-200 border border-slate-900">Topik 36</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Bahasa Inggris akademik melarang pengulangan unsur yang sudah terwakili. Waspadai 4 pola dobel:
              </p>
              <div className="space-y-1 text-xs bg-white p-3 rounded-xl border-2 border-slate-900 font-bold text-slate-800">
                <p>• Dobel Subjek: <em>The professor <s>she</s> is...</em> ❌</p>
                <p>• Dobel Objek: <em>The novel which she reads <s>it</s>...</em> ❌</p>
                <p>• Dobel Verb: <em>The novel which she reads <s>is</s> belongs...</em> ❌</p>
                <p>• Sinonim Dobel: <em>notices <s>and pays attention</s></em> / <em><s>most</s> highest</em> ❌</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 8: 3 JENIS KLAUSA & REDUKSI                                */}
      {/* ============================================================== */}
      {activeTab === 'clauses_adv' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-fuchsia-800 bg-fuchsia-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                Topik 19, 20 &amp; 21
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                3 Jenis Klausa Majemuk &amp; Teknik Reduksi
              </h3>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-fuchsia-200 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
              1 Konektor = 2 Klausa (S+V)
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            Ingat jembatan keledai <strong>N-A-A</strong>: <strong>N</strong>oun Clause (mengisi posisi Benda/Objek/Subjek), <strong>A</strong>djective Clause (menjelaskan Benda), dan <strong>A</strong>dverbial Clause (menjelaskan Waktu/Sebab/Syarat/Tujuan).
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Noun Clause */}
            <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-sky-300 border border-slate-900 inline-block">
                  1. Noun Clause (Topik 19)
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Diawali <em>what, how, who, whether, that</em>. Aturan emas: di dalam Noun Clause, susunan <strong>WAJIB lurus (S + V)</strong>, jangan dibalik seperti pertanyaan!
                </p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-emerald-800 font-bold">✅ Can you remember <strong>what they told us</strong>?</span>
                    <AudioSpeakerButton text="Can you remember what they told us?" size="sm" />
                  </div>
                  <p className="text-rose-700 font-bold">❌ Can you remember <s>what did they tell us</s>?</p>
                  <p className="text-emerald-800 font-bold">✅ I didn&apos;t realize <strong>who it was</strong>.</p>
                </div>
              </div>
              <p className="text-[11px] font-black text-sky-900 bg-sky-200/70 px-3 py-2 rounded-xl border border-slate-900">
                Trik: Setelah <em>know / wonder / remember / explain</em>, buang <em>do/does/did</em>!
              </p>
            </div>

            {/* Adjective Clause */}
            <div className="p-5 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-amber-300 border border-slate-900 inline-block">
                  2. Adjective Clause (Topik 20)
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Menjelaskan benda tepat di depannya memakai <em>who, whom, whose, which, that</em>. Setelah koma (,), <strong>dilarang pakai &ldquo;that&rdquo;</strong>.
                </p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-emerald-800 font-bold">✅ The student <strong>whose paper</strong> won...</span>
                    <AudioSpeakerButton text="The student whose research paper won first prize will present." size="sm" />
                  </div>
                  <p className="text-emerald-800 font-bold">✅ My suitcases, <strong>which are</strong> at the airport...</p>
                  <p className="text-rose-700 font-bold">❌ My suitcases, <s>which they are</s>...</p>
                </div>
              </div>
              <p className="text-[11px] font-black text-amber-950 bg-amber-200/70 px-3 py-2 rounded-xl border border-slate-900">
                Trik: <em>which/who</em> sudah jadi subjek ➔ jangan tambah <em>they/it</em> lagi, dan wajib ada verb!
              </p>
            </div>

            {/* Adverbial Clause */}
            <div className="p-5 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-emerald-300 border border-slate-900 inline-block">
                  3. Adverbial &amp; Reduksi (Topik 21)
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Menghubungkan sebab/tujuan/syarat (<em>because, although, so that, unless</em>). Bisa diringkas di awal kalimat menjadi <strong>V-ing / Having V3</strong> (aktif) atau <strong>V3</strong> (pasif).
                </p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-emerald-800 font-bold">✅ <strong>Founded</strong> in 1950, the museum...</span>
                    <AudioSpeakerButton text="Founded in 1950, the museum houses ancient pottery." size="sm" />
                  </div>
                  <p className="text-emerald-800 font-bold">✅ <strong>Having reached</strong> land, Columbus...</p>
                  <p className="text-rose-700 font-bold">❌ <s>Because</s> it rained, <s>so</s> we stayed.</p>
                </div>
              </div>
              <p className="text-[11px] font-black text-emerald-950 bg-emerald-200/70 px-3 py-2 rounded-xl border border-slate-900">
                Trik: <em>Unless</em> = &ldquo;jika tidak&rdquo; ➔ jangan pernah digabung <em>don&apos;t/doesn&apos;t</em>!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 9: SUBJUNCTIVE, WISH & PERBANDINGAN                        */}
      {/* ============================================================== */}
      {activeTab === 'subjunctive_comp' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-rose-800 bg-rose-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                Topik 23–26, 33 &amp; 34
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                Subjunctive, Wish &amp; Segala Bentuk Perbandingan
              </h3>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-rose-200 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
              Favorit Skor 550+ TOEFL
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Subjunctive */}
            <div className="p-5 rounded-2xl bg-yellow-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-yellow-300 border border-slate-900 inline-block">
                1. Subjunctive Tuntutan &amp; Saran (Topik 25)
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                Setelah kata tuntutan/saran (<strong>suggest, demand, insist, recommend, it is essential/vital + that</strong>), kata kerja di belakang subjek <strong>KEBAL</strong> dari akhiran <code>-s</code>, <code>-ed</code>, atau <code>is/are</code> ➔ selalu <strong>V1 murni / be</strong>!
              </p>
              <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-emerald-800 font-bold">✅ The lecturer suggested that he <strong>apply</strong> now.</span>
                  <AudioSpeakerButton text="The lecturer suggested that he apply now." size="sm" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-emerald-800 font-bold">✅ The board demanded that it <strong>be</strong> released.</span>
                  <AudioSpeakerButton text="The board demanded that it be released." size="sm" />
                </div>
              </div>
            </div>

            {/* Wish & As If */}
            <div className="p-5 rounded-2xl bg-purple-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-purple-300 border border-slate-900 inline-block">
                2. Rumus Mundur 1 Kala: Wish &amp; As If (Topik 26)
              </span>
              <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5 font-medium text-slate-800">
                <p>• <strong>Fakta Sekarang (Now)</strong> ➔ pakai <strong>V2 / were / could</strong>:<br /><em>&ldquo;I wish I <strong>were</strong> a doctor now.&rdquo;</em> / <em>&ldquo;as if he <strong>were</strong> the owner.&rdquo;</em></p>
                <p>• <strong>Penyesalan Masa Lalu</strong> ➔ pakai <strong>had + V3</strong>:<br /><em>&ldquo;I wish I <strong>hadn&apos;t seen</strong> that movie yesterday.&rdquo;</em></p>
                <p>• <strong>Harapan Nyata Masa Depan</strong> ➔ pakai <strong>HOPE</strong> (bukan wish):<br /><em>&ldquo;We <strong>hope</strong> the weather is fine tomorrow.&rdquo;</em></p>
              </div>
            </div>

            {/* Comparison & Superlative */}
            <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-sky-300 border border-slate-900 inline-block">
                3. Comparison &amp; Superlative (Topik 23 &amp; 24)
              </span>
              <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                <li>• <strong>2 Benda</strong> = <code>-er / more ... than</code> | <strong>3+ Benda</strong> = <code>the -est / the most</code>.</li>
                <li>• <strong>Haram Dobel</strong>: <s>more taller</s> ❌ ➔ <strong>taller</strong> ✅ | <s>most highest</s> ❌ ➔ <strong>highest</strong> ✅.</li>
                <li>• <strong>Bandingkan Sejajar</strong>: Gaji vs Gaji (tunggal) pakai <strong>that of</strong>; Jalan vs Jalan (jamak) pakai <strong>those of</strong>.<br /><em>&ldquo;The streets of Mumbai are more crowded than <strong>those of</strong> Pune.&rdquo;</em></li>
              </ul>
            </div>

            {/* Like/Unlike & As...as/The same */}
            <div className="p-5 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-emerald-300 border border-slate-900 inline-block">
                4. Like / Alike &amp; As…as / The Same (Topik 33 &amp; 34)
              </span>
              <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5 font-medium text-slate-800">
                <p>• <strong>Like / Unlike</strong> + Noun (<em>Like birds, mammals...</em>)</p>
                <p>• <strong>Alike</strong> hanya di akhir setelah to be (<em>A and B are <strong>alike</strong></em>)</p>
                <p>• <strong>As / Just as</strong> untuk jabatan (<em>serves <strong>as</strong></em>) &amp; klausa S+V</p>
                <p>• <strong>The same ... AS</strong> (bukan <s>like</s>) &amp; <strong>twice as much/many as</strong> (bukan <s>twice more than</s>)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 10: PRONOUN, QUANTIFIER, OTHER/EITHER, MAKE/DO & INTERJ.   */}
      {/* ============================================================== */}
      {activeTab === 'nouns_idioms' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-teal-800 bg-teal-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                Topik 18, 28, 29, 32, 35 &amp; 37
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                Pronoun, Countable, Other/Either, Make vs Do &amp; Interjection
              </h3>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-teal-200 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
              Kartu Saku Anti-Ketukar
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Countable vs Uncountable + Pronoun */}
            <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-sky-300 border border-slate-900 inline-block">
                1. Countable vs. Uncountable &amp; Pronoun (Topik 28–29)
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-sky-900 block mb-1">Bisa Dihitung (Jamak)</strong>
                  <p className="font-mono text-[11px]">many, few, a few, number of</p>
                  <p className="text-[11px] text-slate-600 mt-1">tickets, children (bukan <s>childs</s>)</p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-rose-800 block mb-1">Tak Terhitung (Tunggal)</strong>
                  <p className="font-mono text-[11px]">much, little, a little, amount of</p>
                  <p className="text-[11px] text-slate-600 mt-1">money, news, advice, furniture</p>
                </div>
              </div>
              <p className="text-xs font-bold text-slate-800 bg-white px-3 py-2 rounded-xl border border-slate-900">
                Pronoun: setelah preposisi (<em>with, between</em>) pakai objek ➔ <em>between you and <strong>me</strong></em> ✅ (bukan <s>I</s> ❌). Berdiri sendiri tanpa benda ➔ <strong>hers / mine</strong>.
              </p>
            </div>

            {/* Other / Another / Others */}
            <div className="p-5 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-amber-300 border border-slate-900 inline-block">
                2. Peta 4 Kotak: Other / Another / Others (Topik 32)
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-amber-900 block">Another (+ Tunggal)</strong>
                  <span className="text-[11px] text-slate-700">&ldquo;Satu lagi (acak)&rdquo; ➔ <em>another movie</em></span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-amber-900 block">Other (+ Jamak)</strong>
                  <span className="text-[11px] text-slate-700">Wajib diikuti benda ➔ <em>other colors</em></span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-amber-900 block">Others (Tanpa Benda)</strong>
                  <span className="text-[11px] text-slate-700">Jamak umum ➔ <em>while others enjoy...</em></span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-amber-900 block">The other / The others</strong>
                  <span className="text-[11px] text-slate-700">Sisa pasti: 1 = <em>the other</em>, &gt;1 = <em>the others</em></span>
                </div>
              </div>
            </div>

            {/* Either / Neither / Both */}
            <div className="p-5 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-emerald-300 border border-slate-900 inline-block">
                3. Pasangan Wajib: Both / Either / Neither (Topik 35)
              </span>
              <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                <li>• <strong>Both A and B</strong> ➔ Selalu <strong>Jamak</strong> (<em>Both Jill and Lydia <strong>are</strong>...</em>).</li>
                <li>• <strong>Either A or B</strong> / <strong>Neither A nor B</strong> ➔ Verb ikut <strong>subjek terdekat (B)</strong>!</li>
                <li>• <strong>Anti Negatif Ganda</strong>: <em>I don&apos;t like <strong>either</strong></em> ✅ (bukan <s>don&apos;t like neither</s> ❌).</li>
              </ul>
              <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border-2 border-slate-900 text-xs font-bold text-emerald-900">
                <span>&ldquo;Neither my brothers nor my sister <strong>wants</strong> it.&rdquo;</span>
                <AudioSpeakerButton text="Neither my brothers nor my sister wants it." size="sm" />
              </div>
            </div>

            {/* Make vs Do & Interjection */}
            <div className="p-5 rounded-2xl bg-pink-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-pink-300 border border-slate-900 inline-block">
                4. Make vs. Do &amp; Interjection (Topik 18 &amp; 37)
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-pink-900 block mb-1">MAKE (Mencipta/Hasil)</strong>
                  <p className="text-[11px] text-slate-700">make a decision, make a fortune, make money, <strong>make the bed</strong></p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border-2 border-slate-900">
                  <strong className="text-indigo-900 block mb-1">DO (Tugas/Aktivitas)</strong>
                  <p className="text-[11px] text-slate-700">do research, do a favor, do an apprenticeship, do homework</p>
                </div>
              </div>
              <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900 text-[11px] font-bold text-slate-800 space-y-0.5">
                <span className="text-slate-950 block">Interjection (Kata Seru):</span>
                <p><strong>Ouch!</strong> (sakit) • <strong>Oops,</strong> (salah kecil) • <strong>Hooray!</strong> (menang) • <strong>Um,</strong> (jeda). Setelah tanda seru (<code>!</code>), huruf berikutnya wajib <strong>Kapital</strong>.</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-yellow-100 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] flex items-start gap-2.5 text-xs font-bold text-slate-900">
            <RiLightbulbFlashLine className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Siap Uji Pemahaman?</strong> Seluruh 10 tab materi di atas kini terhubung langsung dengan <strong>209 soal latihan 37 topik</strong> di tab <em>TOEFL Structure</em> pada bagian Bank Soal di bawah!
            </span>
          </div>
        </div>
      )}
    </>
  );
}
