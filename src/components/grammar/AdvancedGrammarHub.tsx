"use client";

import React, { useState } from 'react';
import { 
  RiExchangeLine, 
  RiGitBranchLine, 
  RiFlashlightLine, 
  RiCheckDoubleLine, 
  RiLinksLine, 
  RiChatQuoteLine,
  RiLightbulbFlashLine,
  RiArrowRightLine,
  RiLayoutGridLine,
  RiNodeTree,
  RiScales3Line,
  RiBookmark3Line
} from 'react-icons/ri';
import { AudioSpeakerButton } from '@/components/common/AudioSpeakerButton';
import { ExtendedGrammarTabs, ExtendedGrammarTab } from '@/components/grammar/ExtendedGrammarTabs';
import { playClickSound } from '@/lib/sound';

type GrammarTab =
  | 'passive'
  | 'conditionals'
  | 'modals'
  | 'gerund'
  | 'connectors'
  | 'reported'
  | ExtendedGrammarTab;

interface GrammarNavTab {
  id: GrammarTab;
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const TABS: GrammarNavTab[] = [
  {
    id: 'passive',
    title: 'Passive Voice',
    badge: 'Kalimat Pasif (Be + V3)',
    icon: RiExchangeLine,
    color: 'bg-yellow-300'
  },
  {
    id: 'conditionals',
    title: 'Conditionals',
    badge: 'Tipe 0, 1, 2, 3 & Inversi',
    icon: RiGitBranchLine,
    color: 'bg-sky-200'
  },
  {
    id: 'modals',
    title: 'Modal & Causative',
    badge: 'Will/Would, Can/Could, Have',
    icon: RiFlashlightLine,
    color: 'bg-emerald-300'
  },
  {
    id: 'gerund',
    title: 'Gerund vs Infinitive',
    badge: 'V-ing vs To + V1',
    icon: RiCheckDoubleLine,
    color: 'bg-pink-300'
  },
  {
    id: 'connectors',
    title: 'Konektor & Klausa',
    badge: 'Despite vs Although',
    icon: RiLinksLine,
    color: 'bg-purple-300'
  },
  {
    id: 'reported',
    title: 'Reported Speech',
    badge: 'Pergeseran Tenses',
    icon: RiChatQuoteLine,
    color: 'bg-amber-300'
  },
  {
    id: 'sentence_core',
    title: 'Pola Kalimat & S-V',
    badge: 'S-V-O-C, Transitif, Anti-Redundan',
    icon: RiLayoutGridLine,
    color: 'bg-indigo-200'
  },
  {
    id: 'clauses_adv',
    title: '3 Klausa & Reduksi',
    badge: 'Noun, Adjective, Adverbial',
    icon: RiNodeTree,
    color: 'bg-fuchsia-200'
  },
  {
    id: 'subjunctive_comp',
    title: 'Subjunctive & Banding',
    badge: 'Wish, Like/As, Superlative',
    icon: RiScales3Line,
    color: 'bg-rose-200'
  },
  {
    id: 'nouns_idioms',
    title: 'Pronoun, Other & Idiom',
    badge: 'Countable, Either, Make/Do',
    icon: RiBookmark3Line,
    color: 'bg-teal-200'
  }
];

export function AdvancedGrammarHub() {
  const [activeTab, setActiveTab] = useState<GrammarTab>('passive');

  const handleTabChange = (tab: GrammarTab) => {
    playClickSound();
    setActiveTab(tab);
  };

  return (
    <section id="advanced-grammar" className="scroll-mt-24 space-y-6">
      
      {/* Header Modul */}
      <div className="space-y-1">
        <div className="inline-block bg-sky-200 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] px-3 py-0.5 rounded-xl text-xs font-black text-slate-900 uppercase tracking-wider mb-1">
          Tata Bahasa Lanjutan — Lengkap 37 Topik Grammar
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Konsep Esensial Bahasa Inggris (Ringkas &amp; Mudah Diingat)
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm font-bold mt-1 max-w-3xl leading-relaxed">
          Seluruh materi penyokong 37 topik soal TOEFL, CPNS, BUMN, &amp; IELTS disajikan dalam kartu perbandingan singkat (Benar vs Salah), jembatan keledai, dan contoh audio: Pasif, Kondisional, Modal, Gerund, Konektor, 3 Klausa, Subjunctive/Wish, Perbandingan, Agreement, hingga Make vs Do.
        </p>
      </div>

      {/* Tabs Pilihan Materi (10 Tab 2x5) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`p-3.5 rounded-2xl border-[3px] border-slate-900 text-left transition-all flex flex-col justify-between cursor-pointer ${
                isActive
                  ? `${tab.color} shadow-[4px_4px_0px_0px_#26324b] translate-x-[1px] translate-y-[1px]`
                  : 'bg-white hover:bg-slate-50 shadow-[2px_2px_0px_0px_#26324b]'
              }`}
            >
              <div>
                <div className="w-8 h-8 rounded-xl border-2 border-slate-900 bg-white shadow-[1px_1px_0px_0px_#26324b] flex items-center justify-center mb-2 shrink-0">
                  <Icon className="w-4 h-4 text-slate-900" />
                </div>
                <h3 className="font-black text-xs sm:text-sm text-slate-900 leading-tight">
                  {tab.title}
                </h3>
              </div>
              <span className="text-[10px] font-bold text-slate-700 mt-2 block truncate">
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card Konten Materi Aktif */}
      <div className="card-pop p-6 sm:p-8 bg-white space-y-6">
        
        {/* ============================================================== */}
        {/* TAB 1: PASSIVE VOICE                                           */}
        {/* ============================================================== */}
        {activeTab === 'passive' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Konsep Dasar
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Passive Voice (Kalimat Pasif: Objek Dikenai Pekerjaan)
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-yellow-300 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Rumus Mutlak: Subject + Be + Verb 3
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Kalimat pasif digunakan ketika <strong>fokus utama adalah tindakan atau benda yang dikenai aksi</strong>, bukan siapa pelakunya. Di setiap tenses, bentuk kata kerja intinya selalu <strong>Verb 3 (Past Participle)</strong>, sedangkan kata kerja bantu <strong>&ldquo;to be&rdquo;</strong> berubah mengikuti waktu tenses.
            </p>

            {/* Tabel Rumus Pasif per Tenses */}
            <div className="overflow-x-auto rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-slate-900 text-white font-black text-xs uppercase tracking-wider">
                    <th className="p-3.5 border-b-2 border-slate-900">Tenses</th>
                    <th className="p-3.5 border-b-2 border-slate-900">Bentuk Be + V3</th>
                    <th className="p-3.5 border-b-2 border-slate-900">Contoh Kalimat Riil</th>
                    <th className="p-3.5 border-b-2 border-slate-900 text-center">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200 font-medium text-slate-800">
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Simple Present</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">am / is / are + V3</td>
                    <td className="p-3.5">&ldquo;The official report <strong>is submitted</strong> every Monday.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="The official report is submitted every Monday." size="sm" /></td>
                  </tr>
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Present Continuous</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">am / is / are + being + V3</td>
                    <td className="p-3.5">&ldquo;The bridge <strong>is being repaired</strong> right now.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="The bridge is being repaired right now." size="sm" /></td>
                  </tr>
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Simple Past</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">was / were + V3</td>
                    <td className="p-3.5">&ldquo;The agreement <strong>was signed</strong> yesterday.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="The agreement was signed yesterday." size="sm" /></td>
                  </tr>
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Present Perfect</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">have / has + been + V3</td>
                    <td className="p-3.5">&ldquo;All regulations <strong>have been updated</strong>.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="All regulations have been updated." size="sm" /></td>
                  </tr>
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Simple Future</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">will + be + V3</td>
                    <td className="p-3.5">&ldquo;The national test <strong>will be held</strong> next month.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="The national test will be held next month." size="sm" /></td>
                  </tr>
                  <tr className="hover:bg-yellow-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Modal Auxiliaries</td>
                    <td className="p-3.5 font-mono font-bold text-amber-800">modal (must/can/should) + be + V3</td>
                    <td className="p-3.5">&ldquo;Safety rules <strong>must be strictly followed</strong>.&rdquo;</td>
                    <td className="p-3.5 text-center"><AudioSpeakerButton text="Safety rules must be strictly followed." size="sm" /></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Tips Jebakan Ujian */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-100 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-1.5">
              <div className="flex items-center gap-2 font-black text-slate-950 text-sm">
                <RiLightbulbFlashLine className="w-5 h-5 text-amber-700" />
                <span>Tips Jebakan Soal Ujian (Intransitive Verbs):</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Kata kerja intransitif (kata kerja tanpa objek langsung, seperti: <em>happen, occur, arrive, die, remain, exist</em>) <strong>DILARANG DIJADIKAN PASIF</strong>! Jika ada pilihan <em>&ldquo;was happened&rdquo;</em> atau <em>&ldquo;was arrived&rdquo;</em>, pilihan itu 100% salah.
              </p>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: CONDITIONAL SENTENCES                                   */}
        {/* ============================================================== */}
        {activeTab === 'conditionals' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Logika Pengandaian
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Conditional Sentences (Tipe 0, 1, 2, 3 & Pola Inversi)
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-sky-200 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Klausa If ➔ Hasil (Result)
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Kalimat pengandaian menyatakan hubungan sebab-akibat berdasarkan realitas waktu: fakta umum (Tipe 0), kemungkinan nyata (Tipe 1), khayalan berlawanan dengan fakta kini (Tipe 2), dan penyesalan masa lalu (Tipe 3).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Type 0 */}
              <div className="p-5 rounded-2xl bg-slate-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-slate-200 text-slate-900 border border-slate-900">
                    Type 0: Fakta Ilmiah / Kebenaran Mutlak
                  </span>
                </div>
                <div className="text-xs font-mono font-black text-indigo-700">
                  If + Simple Present (V1) , Simple Present (V1)
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  &ldquo;If you heat ice, it <strong>melts</strong>.&rdquo;
                </p>
                <div className="flex justify-end pt-1">
                  <AudioSpeakerButton text="If you heat ice, it melts." size="sm" />
                </div>
              </div>

              {/* Type 1 */}
              <div className="p-5 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-emerald-300 text-emerald-950 border border-slate-900">
                    Type 1: Kemungkinan Nyata di Masa Depan
                  </span>
                </div>
                <div className="text-xs font-mono font-black text-emerald-800">
                  If + Simple Present (V1) , will + V1
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  &ldquo;If it rains tomorrow, we <strong>will stay</strong> at home.&rdquo;
                </p>
                <div className="flex justify-end pt-1">
                  <AudioSpeakerButton text="If it rains tomorrow, we will stay at home." size="sm" />
                </div>
              </div>

              {/* Type 2 */}
              <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-sky-300 text-sky-950 border border-slate-900">
                    Type 2: Khayalan Masa Kini (Bertentangan Fakta)
                  </span>
                </div>
                <div className="text-xs font-mono font-black text-sky-800">
                  If + Simple Past (V2 / were) , would + V1
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  &ldquo;If I <strong>were</strong> you, I <strong>would accept</strong> the job offer.&rdquo;
                </p>
                <div className="flex justify-end pt-1">
                  <AudioSpeakerButton text="If I were you, I would accept the job offer." size="sm" />
                </div>
              </div>

              {/* Type 3 */}
              <div className="p-5 rounded-2xl bg-purple-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-purple-300 text-purple-950 border border-slate-900">
                    Type 3: Penyesalan Masa Lampau (Mustahil Diubah)
                  </span>
                </div>
                <div className="text-xs font-mono font-black text-purple-800">
                  If + Past Perfect (had + V3) , would have + V3
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  &ldquo;If she <strong>had studied</strong> harder, she <strong>would have passed</strong>.&rdquo;
                </p>
                <div className="flex justify-end pt-1">
                  <AudioSpeakerButton text="If she had studied harder, she would have passed." size="sm" />
                </div>
              </div>
            </div>

            {/* Inversi Conditional (Tanpa "If") */}
            <div className="p-5 rounded-2xl bg-yellow-100 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
              <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-yellow-300 text-slate-900 border border-slate-900 inline-block">
                ⚡ Trik Kilat TOEFL: Inversi Conditional (Menghilangkan kata &ldquo;If&rdquo;)
              </span>
              <ul className="text-xs sm:text-sm text-slate-800 space-y-1 font-medium list-disc pl-5">
                <li><strong>Type 1:</strong> <em>&ldquo;Should you need assistance, please call the front desk.&rdquo;</em> (Menggantikan If you need)</li>
                <li><strong>Type 2:</strong> <em>&ldquo;Were he to attend, he would lead the discussion.&rdquo;</em> (Menggantikan If he attended)</li>
                <li><strong>Type 3:</strong> <em>&ldquo;Had we known the risk, we would have postponed the launch.&rdquo;</em> (Menggantikan If we had known)</li>
              </ul>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: MODAL PERFECT                                           */}
        {/* ============================================================== */}
        {activeTab === 'modals' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Deduksi & Penyesalan
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Modal Auxiliaries & Modal in the Past (Modal + have + V3)
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-emerald-300 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Bentuk Lampau: Modal + have + V3
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Modal biasa (*can, must, should, may*) diikuti oleh <strong>Verb 1</strong> untuk situasi kini atau depan. Namun saat membicarakan <strong>spekulasi, kepastian, atau penyesalan di masa lalu</strong>, wajib menggunakan pola <strong>Modal + have + V3</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-rose-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-rose-800 text-sm block">1. Should have + V3 (Penyesalan)</span>
                <p className="text-xs text-slate-700">Artinya: <strong>Seharusnya dilakukan di masa lampau, namun tidak dilakukan.</strong></p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs font-mono font-bold text-slate-900 flex items-center justify-between">
                  <span>&ldquo;You should have called me earlier.&rdquo;</span>
                  <AudioSpeakerButton text="You should have called me earlier." size="sm" />
                </div>
                <p className="text-[11px] text-slate-500 italic">Faktanya: Kamu tidak menelepon saya lebih awal.</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-emerald-800 text-sm block">2. Must have + V3 (Deduksi Pasti)</span>
                <p className="text-xs text-slate-700">Artinya: <strong>Pasti telah terjadi berdasarkan bukti kuat di masa lalu.</strong></p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs font-mono font-bold text-slate-900 flex items-center justify-between">
                  <span>&ldquo;The streets are wet; it must have rained.&rdquo;</span>
                  <AudioSpeakerButton text="The streets are wet, it must have rained." size="sm" />
                </div>
                <p className="text-[11px] text-slate-500 italic">Bukti: Jalanan basah kuyup sekarang.</p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-sky-800 text-sm block">3. Could have + V3 (Kemampuan Terlewat)</span>
                <p className="text-xs text-slate-700">Artinya: <strong>Sebenarnya mampu melakukan di masa lalu, tapi memilih tidak.</strong></p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs font-mono font-bold text-slate-900 flex items-center justify-between">
                  <span>&ldquo;He could have won, but he gave up.&rdquo;</span>
                  <AudioSpeakerButton text="He could have won, but he gave up." size="sm" />
                </div>
                <p className="text-[11px] text-slate-500 italic">Faktanya: Dia tidak menang karena menyerah.</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-amber-800 text-sm block">4. Might / May have + V3 (Kemungkinan Samar)</span>
                <p className="text-xs text-slate-700">Artinya: <strong>Mungkin sudah terjadi, tetapi penutur tidak memiliki bukti mutlak.</strong></p>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs font-mono font-bold text-slate-900 flex items-center justify-between">
                  <span>&ldquo;She might have forgotten the schedule.&rdquo;</span>
                  <AudioSpeakerButton text="She might have forgotten the schedule." size="sm" />
                </div>
                <p className="text-[11px] text-slate-500 italic">Faktanya: Belum tentu lupa, hanya kemungkinan.</p>
              </div>
            </div>

            {/* Tambahan Khusus Topik 10, 11 & 12: Will/Would, Can/Could & Causative Have */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-yellow-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2.5">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-yellow-300 border border-slate-900 inline-block">
                  Will vs. Would &amp; Can vs. Could (Topik 10 &amp; 11)
                </span>
                <ul className="space-y-1.5 text-xs text-slate-800 font-medium leading-relaxed">
                  <li>• <strong>Will / Can + V1</strong> (tanpa <em>to</em>): rencana masa depan / kemampuan sekarang.</li>
                  <li>• <strong>Would + V1</strong>: kebiasaan masa lalu (<em>As children, we would play...</em>), narasi lampau (<em>knew it would rain</em>), &amp; keluhan setelah <em>wish</em>.</li>
                  <li>• <strong>Could + V1</strong>: kemampuan umum masa lalu (<em>When he was young, he could run...</em>) &amp; harapan setelah <em>wish</em>.</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2.5">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-indigo-200 border border-slate-900 inline-block">
                  Causative Have / Had — Menyuruh Orang Lain (Topik 12)
                </span>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 text-xs space-y-1.5 font-bold text-slate-800">
                  <p>• <strong>Aktif (Orang)</strong>: <code>have/had + Orang + V1</code><br /><em>&ldquo;The supervisor had the technician <strong>inspect</strong> the server.&rdquo;</em></p>
                  <p>• <strong>Pasif (Benda)</strong>: <code>have/had + Benda + V3</code><br /><em>&ldquo;They had the whole house <strong>repainted</strong>.&rdquo;</em></p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: GERUND VS TO-INFINITIVE                                 */}
        {/* ============================================================== */}
        {activeTab === 'gerund' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-pink-700 bg-pink-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Bentuk Kata Kerja Lanjutan
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Gerund (V-ing) vs To-Infinitive (to + V1)
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-pink-300 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Objek Kata Kerja Tertentu
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Sebagian kata kerja bahasa Inggris <strong>hanya boleh diikuti oleh Gerund (V-ing)</strong>, sebagian <strong>hanya boleh diikuti To-Infinitive</strong>, dan sebagian lainnya dapat diikuti keduanya namun maknanya berubah total.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Gerund Box */}
              <div className="p-5 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
                <span className="font-black text-sm text-amber-900 px-3 py-1 bg-amber-200 rounded-lg border border-slate-900 inline-block">
                  Wajib Gerund (V-ing)
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Kata kerja berikut <strong>HARUS</strong> diikuti oleh <em>V-ing</em>:
                </p>
                <div className="p-3 bg-white rounded-xl border-2 border-slate-900 font-mono text-xs font-bold text-slate-900">
                  enjoy, avoid, admit, mind, postpone, consider, suggest, finish, look forward to.
                </div>
                <div className="text-xs space-y-1">
                  <p>• <em>&ldquo;She <strong>enjoys reading</strong> historical novels.&rdquo;</em></p>
                  <p>• <em>&ldquo;I <strong>look forward to hearing</strong> from you soon.&rdquo;</em></p>
                </div>
              </div>

              {/* To-Infinitive Box */}
              <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
                <span className="font-black text-sm text-sky-900 px-3 py-1 bg-sky-200 rounded-lg border border-slate-900 inline-block">
                  Wajib To-Infinitive (To + V1)
                </span>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Kata kerja berikut <strong>HARUS</strong> diikuti oleh <em>to + V1</em>:
                </p>
                <div className="p-3 bg-white rounded-xl border-2 border-slate-900 font-mono text-xs font-bold text-slate-900">
                  decide, hope, plan, refuse, promise, agree, afford, manage, offer.
                </div>
                <div className="text-xs space-y-1">
                  <p>• <em>&ldquo;They <strong>decided to postpone</strong> the meeting.&rdquo;</em></p>
                  <p>• <em>&ldquo;He <strong>refused to sign</strong> the contract.&rdquo;</em></p>
                </div>
              </div>
            </div>

            {/* Perubahan Makna Signifikan */}
            <div className="p-5 rounded-2xl bg-yellow-100 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
              <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-yellow-300 text-slate-900 border border-slate-900 inline-block">
                ⚠️ Hati-Hati: Kata Kerja dengan Makna Berubah Total!
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 space-y-1">
                  <strong className="text-slate-950 font-black block">Stop:</strong>
                  <p>• <em>He stopped smoking.</em> (Berhenti merokok selamanya)</p>
                  <p>• <em>He stopped to smoke.</em> (Berhenti jalan demi menyalakan rokok)</p>
                </div>
                <div className="bg-white p-3 rounded-xl border-2 border-slate-900 space-y-1">
                  <strong className="text-slate-950 font-black block">Remember:</strong>
                  <p>• <em>I remember locking the door.</em> (Ingat pernah mengunci di masa lalu)</p>
                  <p>• <em>Remember to lock the door!</em> (Ingat untuk mengunci nanti)</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 5: CONJUNCTIONS & CONNECTORS                               */}
        {/* ============================================================== */}
        {activeTab === 'connectors' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Penghubung Kalimat
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Conjunctions, Prepositions & Relative Clauses
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-purple-300 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Klausa vs Frasa Benda
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Jebakan paling sering dalam ujian TOEFL dan CPNS adalah membedakan <strong>Konjungsi</strong> (diikuti klausa lengkap: <em>Subject + Verb</em>) dengan <strong>Preposisi</strong> (hanya diikuti <em>Noun / Noun Phrase</em>).
            </p>

            <div className="overflow-x-auto rounded-2xl border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#26324b]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-slate-900 text-white font-black text-xs uppercase tracking-wider">
                    <th className="p-3.5 border-b-2 border-slate-900">Makna Hubungan</th>
                    <th className="p-3.5 border-b-2 border-slate-900">Konjungsi (+ S + V)</th>
                    <th className="p-3.5 border-b-2 border-slate-900">Preposisi (+ Noun Phrase)</th>
                    <th className="p-3.5 border-b-2 border-slate-900">Contoh Perbandingan</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-200 font-medium text-slate-800">
                  <tr className="hover:bg-purple-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Pertentangan / Meskipun</td>
                    <td className="p-3.5 font-mono font-bold text-purple-800">Although, Even though, Though</td>
                    <td className="p-3.5 font-mono font-bold text-rose-800">Despite, In spite of</td>
                    <td className="p-3.5 leading-relaxed">
                      <em>Although <strong>it rained</strong>...</em> vs <em>Despite <strong>the heavy rain</strong>...</em>
                    </td>
                  </tr>
                  <tr className="hover:bg-purple-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Sebab / Alasan</td>
                    <td className="p-3.5 font-mono font-bold text-purple-800">Because, Since, As</td>
                    <td className="p-3.5 font-mono font-bold text-rose-800">Because of, Due to, Owing to</td>
                    <td className="p-3.5 leading-relaxed">
                      <em>Because <strong>he was sick</strong>...</em> vs <em>Because of <strong>his illness</strong>...</em>
                    </td>
                  </tr>
                  <tr className="hover:bg-purple-50/60 transition">
                    <td className="p-3.5 font-black text-slate-900">Waktu bersamaan</td>
                    <td className="p-3.5 font-mono font-bold text-purple-800">While, As (+ S + V)</td>
                    <td className="p-3.5 font-mono font-bold text-rose-800">During (+ Noun)</td>
                    <td className="p-3.5 leading-relaxed">
                      <em>While <strong>we were sleeping</strong>...</em> vs <em>During <strong>the lecture</strong>...</em>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Relative Pronouns Quick Reference */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-900 text-center space-y-1">
                <span className="font-mono font-black text-indigo-700 block text-sm">Who</span>
                <span className="text-[11px] text-slate-600 block">Subjek Orang</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-900 text-center space-y-1">
                <span className="font-mono font-black text-indigo-700 block text-sm">Whom</span>
                <span className="text-[11px] text-slate-600 block">Objek Orang</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-900 text-center space-y-1">
                <span className="font-mono font-black text-indigo-700 block text-sm">Whose</span>
                <span className="text-[11px] text-slate-600 block">Kepemilikan</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-900 text-center space-y-1">
                <span className="font-mono font-black text-indigo-700 block text-sm">Which</span>
                <span className="text-[11px] text-slate-600 block">Benda / Hewan</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border-2 border-slate-900 text-center space-y-1 col-span-2 sm:col-span-1">
                <span className="font-mono font-black text-indigo-700 block text-sm">That</span>
                <span className="text-[11px] text-slate-600 block">Orang / Benda</span>
              </div>
            </div>

            {/* Kolokasi Preposition Wajib Hafal (Topik 15 & 17) */}
            <div className="p-5 rounded-2xl bg-sky-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black px-2.5 py-0.5 rounded-lg bg-sky-200 border border-slate-900 inline-block">
                  Kolokasi Preposisi Wajib Hafal (Topik 15 &amp; 17)
                </span>
                <span className="text-[11px] font-black text-slate-700">
                  Waktu: IN (tahun/bulan) ➔ ON (hari/tanggal) ➔ AT (jam tepat)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold text-slate-900">
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">good / bad <strong>AT</strong> (bukan <s>on</s>)</div>
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">different <strong>FROM</strong> (bukan <s>of</s>)</div>
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">depend / rely <strong>ON</strong></div>
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">interested <strong>IN</strong> (bukan <s>on</s>)</div>
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">listen <strong>TO</strong> (bukan <s>on</s>)</div>
                <div className="bg-white px-3 py-2 rounded-xl border-2 border-slate-900">look forward <strong>TO + V-ing</strong></div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 6: REPORTED SPEECH                                         */}
        {/* ============================================================== */}
        {activeTab === 'reported' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 border border-slate-900 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-[1px_1px_0px_0px_#26324b]">
                  Kalimat Berita
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  Direct & Indirect / Reported Speech
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-amber-300 border-2 border-slate-900 text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#26324b]">
                Aturan Backshift Tenses
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Saat melaporkan kembali ucapan seseorang menggunakan kata pengantar lampau (*he said that, she told me that*), tenses kalimat kutipan wajib <strong>dimundurkan satu tingkat ke masa lampau (backshift)</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-slate-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-slate-900 block text-xs uppercase tracking-wider">
                  Pergeseran Tenses (Backshift Rule)
                </span>
                <ul className="space-y-1 text-slate-700 font-mono text-xs">
                  <li>• Simple Present (V1) ➔ <strong>Simple Past (V2)</strong></li>
                  <li>• Present Continuous (is/am/are) ➔ <strong>Past Continuous (was/were)</strong></li>
                  <li>• Simple Past (V2) ➔ <strong>Past Perfect (had + V3)</strong></li>
                  <li>• Present Perfect (have/has) ➔ <strong>Past Perfect (had + V3)</strong></li>
                  <li>• Will ➔ <strong>Would</strong> | Can ➔ <strong>Could</strong> | May ➔ <strong>Might</strong></li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-2">
                <span className="font-black text-slate-900 block text-xs uppercase tracking-wider">
                  Pergeseran Keterangan Waktu & Tempat
                </span>
                <ul className="space-y-1 text-slate-700 font-mono text-xs">
                  <li>• Now ➔ <strong>Then</strong></li>
                  <li>• Today ➔ <strong>That day</strong></li>
                  <li>• Yesterday ➔ <strong>The day before / The previous day</strong></li>
                  <li>• Tomorrow ➔ <strong>The next day / The following day</strong></li>
                  <li>• Here ➔ <strong>There</strong> | This ➔ <strong>That</strong></li>
                </ul>
              </div>
            </div>

            {/* Contoh Riil Perubahan */}
            <div className="p-5 rounded-2xl bg-white border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#26324b] space-y-3">
              <span className="text-xs font-black uppercase text-slate-500 block">Contoh Riil Transformasi:</span>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch md:items-center gap-3 text-xs sm:text-sm">
                <div className="p-3.5 bg-slate-50 rounded-xl border-2 border-slate-200 h-full flex flex-col justify-center">
                  <span className="font-bold text-slate-600 block text-xs mb-0.5">Direct Speech:</span>
                  <span className="font-mono font-bold text-slate-900">&ldquo;I <span className="text-rose-600 underline">am preparing</span> the presentation now,&rdquo; John said.</span>
                </div>
                <div className="flex items-center justify-center">
                  <RiArrowRightLine className="w-5 h-5 text-slate-500 rotate-90 md:rotate-0" />
                </div>
                <div className="p-3.5 bg-yellow-50 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#26324b] h-full flex flex-col justify-center">
                  <span className="font-bold text-slate-600 block text-xs mb-0.5">Indirect / Reported Speech:</span>
                  <span className="font-mono font-bold text-slate-900">John said that he <span className="text-emerald-700 underline">was preparing</span> the presentation <span className="text-emerald-700 underline">then</span>.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7–10: MATERI LENGKAP 37 TOPIK (POLA KALIMAT, 3 KLAUSA, SUBJUNCTIVE/BANDING, PRONOUN/IDIOM) */}
        {(activeTab === 'sentence_core' ||
          activeTab === 'clauses_adv' ||
          activeTab === 'subjunctive_comp' ||
          activeTab === 'nouns_idioms') && (
          <ExtendedGrammarTabs activeTab={activeTab} />
        )}

      </div>
    </section>
  );
}
