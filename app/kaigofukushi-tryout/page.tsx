"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { kaigoQuestions, kaigoSubjects, kaigoYears } from "@/lib/kaigofukushi/questions";
import {
  KAIGO_CONFIG_STORAGE_KEY,
  KAIGO_HISTORY_STORAGE_KEY,
  stripHtml,
} from "@/lib/kaigofukushi/helpers";
import type { KaigoHistoryEntry, KaigoTryoutConfig } from "@/lib/kaigofukushi/types";

type CatalogMode = "year" | "subject";

export default function KaigofukushiTryoutPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mode, setMode] = useState<CatalogMode>("year");
  const [history, setHistory] = useState<KaigoHistoryEntry[]>([]);
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [selectionTitle, setSelectionTitle] = useState("");
  const [selectionQuestions, setSelectionQuestions] = useState<typeof kaigoQuestions>([]);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);

  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") !== "true") {
      router.push("/login");
      return;
    }

    setIsAuthenticated(true);
    const savedHistory = localStorage.getItem(KAIGO_HISTORY_STORAGE_KEY);
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, [router]);

  const yearStats = useMemo(
    () =>
      kaigoYears.map((item) => ({
        ...item,
        count: kaigoQuestions.filter((question) => question.year === item.year).length,
        subjects: new Set(
          kaigoQuestions.filter((question) => question.year === item.year).map((question) => question.subjectId)
        ).size,
      })),
    []
  );

  const subjectStats = useMemo(
    () =>
      kaigoSubjects.map((item) => {
        const questions = kaigoQuestions.filter((question) => question.subjectId === item.id);
        return {
          ...item,
          count: questions.length,
          years: new Set(questions.map((question) => question.year)).size,
        };
      }),
    []
  );

  const totalYears = new Set(kaigoQuestions.map((question) => question.year)).size;
  const totalSubjects = new Set(kaigoQuestions.map((question) => question.subjectId)).size;

  const startTryout = (config: KaigoTryoutConfig) => {
    localStorage.setItem(KAIGO_CONFIG_STORAGE_KEY, JSON.stringify(config));
    router.push("/kaigofukushi-tryout/quiz");
  };

  const openSelection = (title: string, questions: typeof kaigoQuestions) => {
    setSelectionTitle(title);
    setSelectionQuestions(questions);
    setSelectedQuestionIds(questions.map((question) => question.id));
    setSelectionOpen(true);
  };

  const startSelectedQuestions = () => {
    if (selectedQuestionIds.length === 0) return;

    startTryout({
      mode: "selection",
      title: selectionTitle,
      questionIds: selectedQuestionIds,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f5f7f8] flex items-center justify-center">
        <span className="text-xs font-black uppercase tracking-widest text-slate-400">
          Memeriksa autentikasi...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7f8] flex flex-col font-sans text-slate-900">
      <Navbar />

      <main className="flex-grow w-full max-w-7xl mx-auto px-3 sm:px-6 pt-20 sm:pt-24 pb-10 sm:pb-14">
        <section className="relative overflow-hidden rounded-[28px] border border-orange-100 bg-[#fff8ef] shadow-sm">
          <div className="absolute inset-x-0 top-0 h-1 bg-[#F97316]" />
          <div className="grid grid-cols-1 gap-4 px-4 py-5 sm:px-7 sm:py-7 lg:grid-cols-[1fr_330px] lg:items-end">
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316] shadow-sm ring-1 ring-orange-100">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Kaigofukushishi Tryout
              </div>
              <h1 className="mt-4 text-[1.85rem] leading-[1.05] sm:text-5xl sm:leading-[1.02] font-black tracking-tight text-slate-950">
                Latihan ujian kaigo yang lebih ringan dibuka setiap hari.
              </h1>
              <p className="mt-3 max-w-2xl text-[13px] sm:text-[15px] font-bold leading-6 sm:leading-7 text-slate-600">
                Pilih paket tahun penuh atau fokus per bidang. Alur latihan tetap cepat:
                satu soal, cek jawaban, baca pembahasan, lanjut.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:max-w-xl">
                <Metric label="Soal" value={kaigoQuestions.length.toLocaleString("id-ID")} />
                <Metric label="Tahun" value={String(totalYears)} />
                <Metric label="Bidang" value={String(totalSubjects)} />
              </div>
            </div>

            <div className="relative min-h-[170px] overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-orange-100 sm:min-h-[230px] lg:min-h-[280px]">
              <div className="absolute left-4 top-4 z-10 rounded-2xl bg-slate-950 px-3 py-2 text-white shadow-sm">
                <p className="text-[9px] font-black uppercase tracking-widest text-orange-200">Mode belajar</p>
                <p className="mt-1 text-xs font-black">Furigana ON/OFF</p>
              </div>
              <img
                src="/images/kaigo/kaigo-study-mascot.png"
                alt="Maskot belajar kaigofukushishi"
                className="absolute bottom-[-18px] right-[-10px] h-[210px] w-auto object-contain sm:h-[285px] lg:h-[330px]"
              />
              <div className="absolute bottom-4 left-4 max-w-[160px] rounded-2xl bg-orange-50 px-3 py-2 ring-1 ring-orange-100">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Target</p>
                <p className="mt-0.5 text-xs font-black leading-4 text-slate-800">Kerjakan soal rutin, bukan sekali maraton.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 sm:mt-7 grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4 sm:gap-6 items-start">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Pilih jalur latihan</p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                  {mode === "year" ? "Paket ujian per tahun" : "Latihan fokus per bidang"}
                </h2>
              </div>
              <div className="inline-flex w-full sm:w-fit rounded-xl bg-white border border-slate-200 p-1 shadow-sm">
                <button
                  onClick={() => setMode("year")}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    mode === "year"
                      ? "bg-slate-950 text-white"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Tahun
                </button>
                <button
                  onClick={() => setMode("subject")}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    mode === "subject"
                      ? "bg-slate-950 text-white"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Bidang
                </button>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {mode === "year"
                  ? yearStats.map((item) => {
                      const questions = kaigoQuestions.filter((question) => question.year === item.year);
                      return (
                        <CatalogRow
                          key={item.year}
                          title={`${item.examRound} (${item.year})`}
                          description="Paket soal penuh sesuai tahun ujian."
                          count={item.count}
                          secondaryCount={item.subjects}
                          secondaryLabel="bidang"
                          disabled={item.count === 0}
                          onStart={() =>
                            startTryout({
                              mode: "year",
                              title: `${item.examRound} (${item.year})`,
                              year: item.year,
                            })
                          }
                          onSelect={() => openSelection(`${item.examRound} (${item.year})`, questions)}
                        />
                      );
                    })
                  : subjectStats.map((item) => {
                      const questions = kaigoQuestions.filter((question) => question.subjectId === item.id);
                      return (
                        <CatalogRow
                          key={item.id}
                          title={item.name}
                          description={`Bidang ${item.id} dalam struktur ujian kaigofukushishi.`}
                          count={item.count}
                          secondaryCount={item.years}
                          secondaryLabel="tahun"
                          disabled={item.count === 0}
                          onStart={() =>
                            startTryout({
                              mode: "subject",
                              title: item.name,
                              subjectId: item.id,
                            })
                          }
                          onSelect={() => openSelection(item.name, questions)}
                        />
                      );
                    })}
            </div>
          </div>

          <aside className="space-y-3 sm:space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
              <div className="relative z-10 max-w-[62%]">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Saran latihan</p>
                <h2 className="mt-2 text-lg font-black leading-6 text-slate-950">Mulai dari 10 soal pendek.</h2>
                <p className="mt-2 text-xs font-bold leading-5 text-slate-500">
                  Lebih mudah konsisten kalau sesi pertama tidak terlalu panjang.
                </p>
              </div>
              <img
                src="/images/kaigo/kaigo-study-mascot.png"
                alt=""
                className="absolute bottom-[-18px] right-[-28px] h-[170px] w-auto object-contain"
              />
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h2 className="text-sm font-black text-slate-900">Riwayat Terakhir</h2>
              </div>

              {history.length === 0 ? (
                <div className="py-6 sm:py-8 text-left">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-lg font-black text-[#F97316]">
                    0
                  </div>
                  <p className="mt-3 text-sm font-black text-slate-700">Belum ada percobaan.</p>
                  <p className="mt-1 text-xs font-semibold leading-6 text-slate-400">
                    Skor dan jumlah jawaban akan muncul setelah paket selesai.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {history.slice(0, 5).map((entry) => (
                    <div key={entry.id} className="rounded-xl border border-slate-100 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xs font-black leading-5 text-slate-800">{entry.title}</h3>
                        <span className="text-lg font-black text-[#F97316]">{entry.scorePercent}%</span>
                      </div>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {entry.correctAnswers}/{entry.totalQuestions} benar
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-950 p-4 sm:p-5 text-white shadow-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300">
                Workflow
              </p>
              <ol className="mt-3 sm:mt-4 grid grid-cols-1 gap-2 text-xs font-bold leading-5 sm:leading-6 text-slate-300">
                <li className="rounded-xl bg-white/5 p-3">1. Pilih tahun atau bidang.</li>
                <li className="rounded-xl bg-white/5 p-3">2. Kerjakan satu soal per layar.</li>
                <li className="rounded-xl bg-white/5 p-3">3. Cek jawaban dan pembahasan langsung.</li>
                <li className="rounded-xl bg-white/5 p-3">4. Simpan hasil ke riwayat.</li>
              </ol>
            </div>
          </aside>
        </section>
      </main>

      {selectionOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <button
            aria-label="Tutup pilihan soal"
            onClick={() => setSelectionOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
          />
          <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[84vh] sm:rounded-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3 sm:px-5 sm:py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                  Pilih Soal
                </p>
                <h3 className="mt-1 text-sm sm:text-base font-black text-slate-900">{selectionTitle}</h3>
              </div>
              <button
                onClick={() => setSelectionOpen(false)}
                className="h-9 w-9 rounded-lg bg-slate-100 text-lg font-black text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                x
              </button>
            </div>

            <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-black text-slate-600">
                {selectedQuestionIds.length} dari {selectionQuestions.length} soal dipilih
              </span>
              <button
                onClick={() => setSelectedQuestionIds(selectionQuestions.map((question) => question.id))}
                className="text-xs font-black uppercase tracking-wider text-[#F97316] cursor-pointer"
              >
                Pilih semua
              </button>
            </div>

            <div className="overflow-y-auto p-2 sm:p-3">
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                {selectionQuestions.map((question) => {
                  const selected = selectedQuestionIds.includes(question.id);
                  return (
                    <button
                      key={question.id}
                      onClick={() =>
                        setSelectedQuestionIds((current) =>
                          selected ? current.filter((id) => id !== question.id) : [...current, question.id]
                        )
                      }
                      className="w-full px-3 py-3 sm:px-4 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      <div className="grid grid-cols-[28px_1fr] gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded border text-[10px] font-black ${
                            selected ? "border-[#F97316] bg-[#F97316] text-white" : "border-slate-300 text-transparent"
                          }`}
                        >
                          ✓
                        </span>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            No. {question.number} / {question.subjectName}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-slate-700">
                            {stripHtml(question.promptHtml)}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-white px-4 py-3 sm:flex sm:justify-end sm:gap-3 sm:px-5 sm:py-4">
              <button
                onClick={() => setSelectionOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-500 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={startSelectedQuestions}
                disabled={selectedQuestionIds.length === 0}
                className="rounded-xl bg-[#F97316] px-4 sm:px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-sm disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
              >
                Mulai {selectedQuestionIds.length} Soal
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg sm:rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-sm">
      <span className="block text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
      <span className="mt-0.5 sm:mt-1 block text-xl sm:text-2xl font-black text-slate-950">{value}</span>
    </div>
  );
}

function CatalogRow({
  title,
  description,
  count,
  secondaryCount,
  secondaryLabel,
  disabled,
  onStart,
  onSelect,
}: {
  title: string;
  description: string;
  count: number;
  secondaryCount: number;
  secondaryLabel: string;
  disabled: boolean;
  onStart: () => void;
  onSelect: () => void;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md ${
        disabled ? "opacity-45 hover:translate-y-0 hover:border-slate-200 hover:shadow-sm" : ""
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] via-[#FBBF24] to-slate-900" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-black leading-6 text-slate-950">{title}</h3>
          <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">{description}</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-sm font-black text-[#F97316] ring-1 ring-orange-100">
          {count}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-slate-50 p-3">
          <span className="block text-[9px] font-black uppercase tracking-widest text-slate-400">Total</span>
          <span className="mt-1 block text-lg font-black text-slate-950">{count}</span>
          <span className="text-[10px] font-bold uppercase text-slate-400">soal</span>
        </div>
        <div className="rounded-xl bg-orange-50 p-3">
          <span className="block text-[9px] font-black uppercase tracking-widest text-orange-400">Cakupan</span>
          <span className="mt-1 block text-lg font-black text-slate-950">{secondaryCount}</span>
          <span className="text-[10px] font-bold uppercase text-orange-400">{secondaryLabel}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={onSelect}
          disabled={disabled}
          className="rounded-xl border border-slate-200 px-3 py-3 text-[10px] font-black uppercase tracking-wider text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Pilih
        </button>
        <button
          onClick={onStart}
          disabled={disabled}
          className="rounded-xl bg-[#F97316] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
        >
          Mulai
        </button>
      </div>
    </div>
  );
}
