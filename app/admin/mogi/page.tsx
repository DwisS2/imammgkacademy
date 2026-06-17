"use client";

import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import type { MogiOption, MogiExplanation } from "@/db/schema/mogi_questions";
import TiptapEditor from "@/components/admin/TiptapEditor";

interface DbQuestion {
  id: string;
  number: number;
  theme: string;
  caseStudy: string | null;
  questionJa: string;
  questionTranslationId: string;
  answer: number;
  sectionId: string;
  options: MogiOption[];
  explanation: MogiExplanation;
}

type Tab = "exams" | "questions";

interface ExamFormData {
  id: string; round: string; title: string; source: string;
  totalQuestions: number; passingScore: number; isActive: boolean;
}
type ExamModalState = { mode: "create" } | { mode: "edit"; id: string; data: ExamFormData } | null;

interface OptionFormData { no: number; text_ja: string; verdict: string; explanation_ja: string; explanation_id: string; }
interface QuestionFormData {
  id: string; number: number; theme: string; caseStudy: string;
  questionJa: string; questionTranslationId: string; answer: number;
  options: OptionFormData[];
  explanation: {
    inti_soal: string; keyword_kokushi: string; jebakan_soal: string;
    cara_cepat: string; penjelasan_ja: string; penjelasan_id: string;
    materi_inti: string; hafalan_10detik: string;
  };
}

function emptyExamForm(): ExamFormData {
  return { id: "", round: "", title: "", source: "中央法規", totalQuestions: 125, passingScore: 75, isActive: false };
}

// ─── UI Primitives ────────────────────────────────────────────────────────────

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {children}
      {hint && <p className="mt-1 text-[10px] text-slate-400">{hint}</p>}
    </div>
  );
}

const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";
const textareaCls = `${inputCls} resize-none`;

// ─── Delete Confirm Modal ─────────────────────────────────────────────────────

function DeleteModal({ label, warning, onConfirm, onClose, isPending }: {
  label: string; warning?: string; onConfirm: () => void; onClose: () => void; isPending: boolean;
}) {
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <button onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
      <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-5 sm:p-6 shadow-[0_-8px_40px_rgba(0,0,0,0.12)] sm:shadow-[0_24px_60px_rgba(0,0,0,0.15)]">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 border border-red-100 mb-4">
          <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="text-base font-black text-slate-900">Hapus Soal?</h3>
        <p className="mt-1.5 text-[12px] font-semibold text-slate-500 leading-relaxed">
          Soal <span className="font-black text-slate-700">{label}</span> akan dihapus permanen dan tidak bisa dikembalikan.
        </p>
        {warning && (
          <p className="mt-2.5 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5 leading-relaxed">
            ⚠ {warning}
          </p>
        )}
        <div className="mt-5 flex flex-col gap-2">
          <button onClick={onConfirm} disabled={isPending}
            className="w-full rounded-xl bg-red-500 py-3 text-xs font-black text-white hover:bg-red-600 active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer">
            {isPending ? "Menghapus..." : "Ya, Hapus"}
          </button>
          <button onClick={onClose}
            className="w-full rounded-xl border border-slate-200 py-3 text-xs font-black text-slate-500 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer">
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Exam Modal ───────────────────────────────────────────────────────────────

function ExamModal({ state, onClose, onSuccess }: { state: ExamModalState; onClose: () => void; onSuccess: () => void; }) {
  const isCreate = state?.mode === "create";
  const [form, setForm] = useState<ExamFormData>(state?.mode === "edit" ? state.data : emptyExamForm());
  const createExam = trpc.adminMogi.createExam.useMutation({ onSuccess });
  const updateExam = trpc.adminMogi.updateExam.useMutation({ onSuccess });

  const set = (k: keyof ExamFormData, v: ExamFormData[typeof k]) => setForm((p) => ({ ...p, [k]: v }));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreate) { createExam.mutate(form); }
    else if (state?.mode === "edit") { const { id: _id, ...rest } = form; updateExam.mutate({ id: state.id, ...rest }); }
  };
  const isPending = createExam.isPending || updateExam.isPending;
  const error = createExam.error?.message || updateExam.error?.message;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-default" />
      <div className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.15)] p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 border border-orange-100 shrink-0">
            <svg className="h-5 w-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isCreate ? "M12 4v16m8-8H4" : "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"} />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-base font-black text-slate-900">{isCreate ? "Tambah Ujian Baru" : "Edit Ujian"}</h2>
            {!isCreate && state?.mode === "edit" && <p className="text-[10px] font-bold text-slate-400 mt-0.5">{state.id}</p>}
          </div>
          <button onClick={onClose} className="h-8 w-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-all cursor-pointer">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="ID Ujian (slug)" hint={isCreate ? "Tidak bisa diubah setelah dibuat" : undefined}>
              <input className={inputCls} value={form.id} onChange={(e) => set("id", e.target.value)} placeholder="kaigo-40" disabled={!isCreate} required />
            </Field>
            <Field label="Ronde">
              <input className={inputCls} value={form.round} onChange={(e) => set("round", e.target.value)} placeholder="第40回" required />
            </Field>
          </div>
          <Field label="Judul Ujian">
            <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="介護福祉士国家試験 模擬試験" required />
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Sumber">
              <input className={inputCls} value={form.source} onChange={(e) => set("source", e.target.value)} placeholder="中央法規" required />
            </Field>
            <Field label="Total Soal">
              <input type="number" className={inputCls} value={form.totalQuestions} onChange={(e) => set("totalQuestions", Number(e.target.value))} min={1} required />
            </Field>
            <Field label="Min. Lulus">
              <input type="number" className={inputCls} value={form.passingScore} onChange={(e) => set("passingScore", Number(e.target.value))} min={1} required />
            </Field>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3">Visibilitas</p>
            <label className="flex items-center gap-3 cursor-pointer">
              <div onClick={() => set("isActive", !form.isActive)}
                className={`relative h-6 w-11 rounded-full transition-colors duration-200 cursor-pointer shrink-0 ${form.isActive ? "bg-emerald-500" : "bg-slate-200"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${form.isActive ? "translate-x-5" : "translate-x-1"}`} />
              </div>
              <div>
                <p className={`text-xs font-black ${form.isActive ? "text-emerald-600" : "text-slate-500"}`}>
                  {form.isActive ? "Aktif — tampil di katalog siswa" : "Nonaktif — tersembunyi dari siswa"}
                </p>
              </div>
            </label>
          </div>

          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 flex items-start gap-2">
              <svg className="h-4 w-4 text-red-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <p className="text-[11px] font-semibold text-red-600">{error}</p>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-black text-slate-500 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer">
              Batal
            </button>
            <button type="submit" disabled={isPending}
              className="flex-1 rounded-xl bg-[#F97316] py-3 text-xs font-black text-white hover:bg-[#EA580C] active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer">
              {isPending ? "Menyimpan..." : isCreate ? "Tambah Ujian" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Question Preview ─────────────────────────────────────────────────────────

function QuestionPreview({ form }: { form: QuestionFormData }) {
  const keywords = form.explanation.keyword_kokushi
    .split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="space-y-4">
      {/* Quiz view */}
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Tampilan Saat Mengerjakan</p>
        <div className="rounded-2xl bg-[#0c1827] p-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316] text-sm font-black text-white shadow-[0_4px_14px_rgba(249,115,22,0.45)]">
              {form.number}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-white/25">問題</span>
            {form.theme && (
              <span className="text-[9px] font-black uppercase tracking-wider text-white/30 bg-white/5 rounded px-1.5 py-0.5">{form.theme}</span>
            )}
          </div>

          {form.caseStudy && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <p className="text-[9px] font-black uppercase tracking-widest text-[#F97316] mb-1.5">事例</p>
              <div className="kaigo-rich-text text-sm font-semibold leading-relaxed text-white/80"
                dangerouslySetInnerHTML={{ __html: form.caseStudy }} />
            </div>
          )}

          <div className="kaigo-rich-text text-sm font-bold leading-relaxed text-white"
            dangerouslySetInnerHTML={{ __html: form.questionJa }} />

          {form.questionTranslationId && (
            <div className="kaigo-rich-text text-xs font-semibold leading-relaxed text-white/40"
              dangerouslySetInnerHTML={{ __html: form.questionTranslationId }} />
          )}

          <div className="space-y-2">
            {form.options.map((opt) => (
              <div key={opt.no} className="w-full flex items-start gap-3 rounded-xl border border-white/8 bg-white/4 px-3.5 py-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-[11px] font-black text-white/60">
                  {opt.no}
                </div>
                <p className="text-sm font-semibold leading-relaxed text-white/80 pt-0.5">{opt.text_ja}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results view */}
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Tampilan Setelah Selesai (Pembahasan)</p>
        <div className="rounded-2xl border border-slate-100 bg-white divide-y divide-slate-50 overflow-hidden">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-black bg-slate-100 text-slate-500">
                {form.number}
              </div>
              <div className="flex-1 min-w-0">
                {form.theme && <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{form.theme}</p>}

                {form.caseStudy && (
                  <div className="mt-2 rounded-xl bg-slate-50 border border-slate-100 p-3">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#F97316] block mb-1">事例</span>
                    <div className="kaigo-rich-text text-[11px] font-semibold leading-relaxed text-slate-600"
                      dangerouslySetInnerHTML={{ __html: form.caseStudy }} />
                  </div>
                )}

                <div className="kaigo-rich-text mt-1.5 text-xs font-bold leading-relaxed text-slate-800"
                  dangerouslySetInnerHTML={{ __html: form.questionJa }} />

                {form.questionTranslationId && (
                  <div className="kaigo-rich-text mt-0.5 text-[11px] font-semibold text-slate-500 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: form.questionTranslationId }} />
                )}
              </div>
            </div>

            <div className="mt-3 space-y-1.5 pl-10">
              {form.options.map((opt) => {
                const isCorrect = opt.no === form.answer;
                return (
                  <div key={opt.no} className={`rounded-xl px-3 py-2.5 flex items-start gap-2.5 ${
                    isCorrect ? "bg-emerald-50 border border-emerald-200/60" : "bg-slate-50 border border-slate-100"
                  }`}>
                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-black ${
                      isCorrect ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"
                    }`}>{opt.no}</div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-[11px] font-semibold leading-relaxed ${isCorrect ? "text-emerald-800 font-bold" : "text-slate-600"}`}>
                        {opt.text_ja}
                      </p>
                      {isCorrect && opt.explanation_id && (
                        <div className="kaigo-rich-text mt-1 text-[10px] font-semibold text-slate-500 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: `→ ${opt.explanation_id}` }} />
                      )}
                    </div>
                    {isCorrect && (
                      <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black text-emerald-700 uppercase tracking-wider whitespace-nowrap">BENAR</span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 ml-10 rounded-xl bg-[#fffaf5] border border-orange-100/40 p-3 space-y-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Pembahasan</p>
              <div className="kaigo-rich-text text-[11px] font-semibold leading-relaxed text-slate-600"
                dangerouslySetInnerHTML={{ __html: form.explanation.penjelasan_id || "<em class='text-slate-300'>Belum ada penjelasan</em>" }} />
              {form.explanation.cara_cepat && (
                <div className="rounded-lg bg-amber-50 border border-amber-100/60 px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-amber-600">Cara Cepat</span>
                  <div className="kaigo-rich-text mt-0.5 text-[10px] font-semibold text-amber-800"
                    dangerouslySetInnerHTML={{ __html: form.explanation.cara_cepat }} />
                </div>
              )}
              {form.explanation.inti_soal && (
                <div className="rounded-lg bg-blue-50 border border-blue-100/60 px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">Inti Soal</span>
                  <div className="kaigo-rich-text mt-0.5 text-[10px] font-semibold text-blue-800"
                    dangerouslySetInnerHTML={{ __html: form.explanation.inti_soal }} />
                </div>
              )}
              {form.explanation.jebakan_soal && (
                <div className="rounded-lg bg-red-50 border border-red-100/60 px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-red-500">Jebakan Soal</span>
                  <div className="kaigo-rich-text mt-0.5 text-[10px] font-semibold text-red-700"
                    dangerouslySetInnerHTML={{ __html: form.explanation.jebakan_soal }} />
                </div>
              )}
              {form.explanation.penjelasan_ja && (
                <div className="rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Penjelasan 日本語</span>
                  <div className="kaigo-rich-text mt-0.5 text-[10px] font-semibold text-slate-700"
                    dangerouslySetInnerHTML={{ __html: form.explanation.penjelasan_ja }} />
                </div>
              )}
              {form.explanation.hafalan_10detik && (
                <div className="rounded-lg bg-violet-50 border border-violet-100/60 px-2.5 py-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-violet-600">Hafalan 10 Detik</span>
                  <div className="kaigo-rich-text mt-0.5 text-[10px] font-semibold text-violet-800"
                    dangerouslySetInnerHTML={{ __html: form.explanation.hafalan_10detik }} />
                </div>
              )}
              {keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {keywords.map((kw) => (
                    <span key={kw} className="rounded-full bg-[#0c1827] px-2 py-0.5 text-[9px] font-black text-orange-300">{kw}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Question Edit Modal ───────────────────────────────────────────────────────

function QuestionModal({ question, sectionLabel, onClose, onSuccess }: {
  question: QuestionFormData; sectionLabel: string; onClose: () => void; onSuccess: () => void;
}) {
  const [form, setForm] = useState<QuestionFormData>(question);
  const [explOpen, setExplOpen] = useState(false);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const updateQuestion = trpc.adminMogi.updateQuestion.useMutation({ onSuccess });

  const setField = <K extends keyof QuestionFormData>(k: K, v: QuestionFormData[K]) => setForm((p) => ({ ...p, [k]: v }));
  const setOption = (idx: number, k: keyof OptionFormData, v: string) =>
    setForm((p) => { const opts = [...p.options]; opts[idx] = { ...opts[idx], [k]: v }; return { ...p, options: opts }; });
  const setExpl = (k: keyof QuestionFormData["explanation"], v: string) =>
    setForm((p) => ({ ...p, explanation: { ...p.explanation, [k]: v } }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuestion.mutate({
      id: form.id, theme: form.theme, caseStudy: form.caseStudy || null,
      questionJa: form.questionJa, questionTranslationId: form.questionTranslationId,
      answer: form.answer, options: form.options,
      explanation: { ...form.explanation, keyword_kokushi: form.explanation.keyword_kokushi.split(",").map((s) => s.trim()).filter(Boolean) },
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-default" />
      <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.15)] flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="shrink-0 border-b border-slate-100">
          <div className="flex items-center gap-3 px-5 pt-5 pb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0c1827] shrink-0">
              <span className="text-sm font-black text-[#F97316]">{form.number}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-black text-slate-900">Edit Soal</h2>
              <p className="text-[10px] font-bold text-slate-400 truncate">{sectionLabel}</p>
            </div>
            <button onClick={onClose} className="h-8 w-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-all cursor-pointer shrink-0">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex px-5 gap-0">
            {(["edit", "preview"] as const).map((v) => (
              <button key={v} type="button" onClick={() => setView(v)}
                className={`relative px-4 py-2 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  view === v ? "text-[#F97316]" : "text-slate-400 hover:text-slate-600"
                }`}>
                {v === "edit" ? "Edit" : "Preview"}
                {view === v && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F97316] rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 p-5">
          {view === "preview" && <QuestionPreview form={form} />}
          <form id="q-form" onSubmit={handleSubmit} className={`space-y-5 ${view === "preview" ? "hidden" : ""}`}>
            {/* Theme + Answer */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Field label="Tema / Topik">
                  <input className={inputCls} value={form.theme} onChange={(e) => setField("theme", e.target.value)} placeholder="認知症" />
                </Field>
              </div>
              <Field label="Jawaban Benar">
                <select className={inputCls} value={form.answer} onChange={(e) => setField("answer", Number(e.target.value))}>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Pilihan {n}</option>)}
                </select>
              </Field>
            </div>

            <Field label="Studi Kasus 事例 — kosongkan jika tidak ada">
              <TiptapEditor value={form.caseStudy} onChange={(v) => setField("caseStudy", v)} placeholder="（任意）" enableImageUpload />
            </Field>

            <Field label="Teks Soal 日本語">
              <TiptapEditor value={form.questionJa} onChange={(v) => setField("questionJa", v)} enableImageUpload />
            </Field>

            <Field label="Terjemahan Indonesia">
              <TiptapEditor value={form.questionTranslationId} onChange={(v) => setField("questionTranslationId", v)} enableImageUpload />
            </Field>

            {/* Options */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2.5">Pilihan Jawaban</p>
              <div className="space-y-2">
                {form.options.map((opt, i) => {
                  const isCorrect = opt.no === form.answer;
                  return (
                    <div key={opt.no} className={`rounded-2xl border p-3.5 transition-colors ${isCorrect ? "border-emerald-200 bg-emerald-50/50" : "border-slate-100 bg-slate-50/30"}`}>
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${isCorrect ? "bg-emerald-500 text-white" : "bg-white border border-slate-200 text-slate-500"}`}>
                          {opt.no}
                        </span>
                        {isCorrect && (
                          <span className="text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-100 rounded-full px-2 py-0.5">
                            Jawaban Benar
                          </span>
                        )}
                      </div>
                      <div className="space-y-2">
                        <input className={inputCls} value={opt.text_ja} onChange={(e) => setOption(i, "text_ja", e.target.value)} placeholder="Teks pilihan (日本語)" required />
                        <TiptapEditor value={opt.explanation_id} onChange={(v) => setOption(i, "explanation_id", v)} placeholder="Penjelasan singkat (Indonesia)" enableImageUpload />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanation accordion */}
            <div className="rounded-2xl border border-orange-100 overflow-hidden">
              <button type="button" onClick={() => setExplOpen(!explOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-orange-50/60 hover:bg-orange-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Pembahasan & Analisis</span>
                </div>
                <svg className={`h-4 w-4 text-orange-400 transition-transform ${explOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {explOpen && (
                <div className="p-4 space-y-3 bg-white">
                  <Field label="Penjelasan Indonesia">
                    <TiptapEditor value={form.explanation.penjelasan_id} onChange={(v) => setExpl("penjelasan_id", v)} enableImageUpload />
                  </Field>
                  <Field label="Cara Cepat">
                    <TiptapEditor value={form.explanation.cara_cepat} onChange={(v) => setExpl("cara_cepat", v)} enableImageUpload />
                  </Field>
                  <Field label="Keyword 国家試験 (pisah koma)">
                    <input className={inputCls} value={form.explanation.keyword_kokushi} onChange={(e) => setExpl("keyword_kokushi", e.target.value)} placeholder="介護, 認知症, 自立" />
                  </Field>
                  <Field label="Inti Soal">
                    <TiptapEditor value={form.explanation.inti_soal} onChange={(v) => setExpl("inti_soal", v)} enableImageUpload />
                  </Field>
                  <Field label="Jebakan Soal">
                    <TiptapEditor value={form.explanation.jebakan_soal} onChange={(v) => setExpl("jebakan_soal", v)} enableImageUpload />
                  </Field>
                  <Field label="Penjelasan 日本語">
                    <TiptapEditor value={form.explanation.penjelasan_ja} onChange={(v) => setExpl("penjelasan_ja", v)} enableImageUpload />
                  </Field>
                  <Field label="Hafalan 10 Detik">
                    <TiptapEditor value={form.explanation.hafalan_10detik} onChange={(v) => setExpl("hafalan_10detik", v)} enableImageUpload />
                  </Field>
                </div>
              )}
            </div>

            {updateQuestion.error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 flex items-start gap-2">
                <svg className="h-4 w-4 text-red-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-[11px] font-semibold text-red-600">{updateQuestion.error.message}</p>
              </div>
            )}
          </form>
        </div>

        {/* Sticky footer */}
        <div className="flex gap-2 p-5 border-t border-slate-100 shrink-0">
          <button type="button" onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-black text-slate-500 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer">
            Batal
          </button>
          {view === "preview" ? (
            <button type="button" onClick={() => setView("edit")}
              className="flex-1 rounded-xl bg-slate-800 py-3 text-xs font-black text-white hover:bg-slate-700 active:scale-[0.98] transition-all cursor-pointer">
              Kembali Edit
            </button>
          ) : (
            <button form="q-form" type="submit" disabled={updateQuestion.isPending}
              className="flex-1 rounded-xl bg-[#F97316] py-3 text-xs font-black text-white hover:bg-[#EA580C] active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer">
              {updateQuestion.isPending ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, color = "slate" }: { label: string; value: string | number; sub?: string; color?: "orange" | "emerald" | "slate" | "blue" }) {
  const colors = {
    orange: "bg-orange-50 border-orange-100 text-[#F97316]",
    emerald: "bg-emerald-50 border-emerald-100 text-emerald-600",
    slate: "bg-white border-slate-100 text-slate-700",
    blue: "bg-blue-50 border-blue-100 text-blue-600",
  };
  return (
    <div className={`rounded-2xl border p-4 ${colors[color]}`}>
      <p className="text-[9px] font-black uppercase tracking-widest opacity-60">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
      {sub && <p className="mt-0.5 text-[10px] font-semibold opacity-50">{sub}</p>}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminMogiPage() {
  const [tab, setTab] = useState<Tab>("exams");
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [selectedSectionId, setSelectedSectionId] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [examModal, setExamModal] = useState<ExamModalState>(null);
  const [questionModal, setQuestionModal] = useState<{ data: QuestionFormData; sectionLabel: string } | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ id: string; label: string } | null>(null);

  const utils = trpc.useUtils();

  // Debounce search — resets page to 1 after 300ms idle
  useEffect(() => {
    const t = setTimeout(() => { setDebouncedSearch(search); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const { data: exams = [], isLoading: examsLoading } = trpc.adminMogi.listExams.useQuery();
  const { data: sections = [] } = trpc.adminMogi.getSections.useQuery({ examId: selectedExamId! }, { enabled: !!selectedExamId });
  const { data: questionsData, isLoading: questionsLoading } = trpc.adminMogi.listQuestions.useQuery(
    { examId: selectedExamId!, page, pageSize: 25, sectionId: selectedSectionId, search: debouncedSearch || undefined },
    { enabled: !!selectedExamId && tab === "questions" }
  );

  const updateExam = trpc.adminMogi.updateExam.useMutation({ onSuccess: () => utils.adminMogi.listExams.invalidate() });
  const deleteQuestion = trpc.adminMogi.deleteQuestion.useMutation({
    onSuccess: () => { utils.adminMogi.listQuestions.invalidate(); setDeleteModal(null); },
  });

  const toggleActive = (id: string, current: boolean) => updateExam.mutate({ id, isActive: !current });

  const openEditExam = (exam: typeof exams[number]) =>
    setExamModal({ mode: "edit", id: exam.id, data: { id: exam.id, round: exam.round, title: exam.title, source: exam.source, totalQuestions: exam.totalQuestions, passingScore: exam.passingScore, isActive: exam.isActive } });

  const openEditQuestion = (q: DbQuestion) => {
    const opts = q.options as OptionFormData[];
    const expl = q.explanation as unknown as QuestionFormData["explanation"] & { keyword_kokushi: string[] | string };
    const sec = sections.find((s) => s.id === q.sectionId);
    setQuestionModal({
      sectionLabel: sec?.label ?? "",
      data: { id: q.id, number: q.number, theme: q.theme, caseStudy: q.caseStudy ?? "", questionJa: q.questionJa, questionTranslationId: q.questionTranslationId, answer: q.answer, options: opts,
        explanation: { ...expl, keyword_kokushi: Array.isArray(expl.keyword_kokushi) ? expl.keyword_kokushi.join(", ") : (expl.keyword_kokushi as string) ?? "" } },
    });
  };

  const onExamModalSuccess = () => { utils.adminMogi.listExams.invalidate(); setExamModal(null); };
  const onQuestionModalSuccess = () => { utils.adminMogi.listQuestions.invalidate(); setQuestionModal(null); };

  // Derived
  const totalQuestions = exams.reduce((s, e) => s + (e.questionCount ?? 0), 0);
  const totalSessions = exams.reduce((s, e) => s + (e.sessionCount ?? 0), 0);
  const activeExams = exams.filter((e) => e.isActive).length;

  // Search is now server-side — no client-side filter needed
  const filteredQuestions = questionsData?.questions ?? [];

  const switchToQuestions = (examId: string) => {
    setSelectedExamId(examId);
    setTab("questions");
    setPage(1);
    setSelectedSectionId(undefined);
    setSearch("");
    setDebouncedSearch("");
  };

  return (
    <div className="max-w-6xl space-y-6">
      {/* ── Header ────────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Admin Panel · 模擬試験</p>
          <h1 className="mt-0.5 text-2xl font-black tracking-tight text-slate-950">模擬試験 — Bank Soal</h1>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">Kelola ujian simulasi nasional dan bank soal tryout kaigofukushishi</p>
        </div>
        <button
          onClick={() => setExamModal({ mode: "create" })}
          className="flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
          Ujian Baru
        </button>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────────────────── */}
      {!examsLoading && exams.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard label="Total Ujian" value={exams.length} sub={`${activeExams} aktif`} color="slate" />
          <StatCard label="Bank Soal" value={totalQuestions.toLocaleString()} sub="pertanyaan" color="orange" />
          <StatCard label="Aktif" value={activeExams} sub="tampil di katalog" color="emerald" />
          <StatCard label="Total Sesi" value={totalSessions.toLocaleString()} sub="percobaan siswa" color="blue" />
        </div>
      )}

      {/* ── Tabs ──────────────────────────────────────────────────────────────── */}
      <div className="border-b border-slate-100">
        <div className="flex gap-0">
          {([
            { key: "exams", label: "Daftar Ujian", count: exams.length },
            { key: "questions", label: "Bank Soal", count: questionsData?.total },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative flex items-center gap-2 px-5 py-3 text-xs font-black transition-all cursor-pointer ${
                tab === t.key ? "text-[#F97316]" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {t.label}
              {t.count !== undefined && (
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-black ${tab === t.key ? "bg-orange-100 text-[#F97316]" : "bg-slate-100 text-slate-400"}`}>
                  {t.count}
                </span>
              )}
              {tab === t.key && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F97316] rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* ══ EXAMS TAB ══════════════════════════════════════════════════════════ */}
      {tab === "exams" && (
        <div className="space-y-4">
          {examsLoading ? (
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div key={i} className="h-16 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : exams.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 mx-auto mb-3">
                <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <p className="text-sm font-black text-slate-500">Belum ada ujian</p>
              <p className="mt-1 text-[11px] text-slate-400">Klik "Ujian Baru" atau jalankan seed script</p>
            </div>
          ) : (
            <div className="space-y-2">
              {exams.map((exam) => {
                const fillPct = exam.totalQuestions > 0 ? Math.round(((exam.questionCount ?? 0) / exam.totalQuestions) * 100) : 0;
                return (
                  <div key={exam.id} className="group rounded-2xl border border-slate-100 bg-white p-4 hover:border-orange-100 hover:shadow-[0_2px_12px_rgba(249,115,22,0.06)] transition-all">
                    <div className="flex items-start gap-4">
                      {/* Status dot */}
                      <div className={`mt-1 h-2.5 w-2.5 rounded-full shrink-0 ${exam.isActive ? "bg-emerald-400" : "bg-slate-200"}`} />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-black text-slate-900">{exam.round}</span>
                          <span className="font-mono text-[9px] text-slate-400 bg-slate-100 rounded px-1.5 py-0.5">{exam.id}</span>
                          {exam.isActive
                            ? <span className="text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">Aktif</span>
                            : <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5">Nonaktif</span>
                          }
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-500 truncate">{exam.title}</p>

                        {/* Progress bar */}
                        <div className="mt-2.5 flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div className={`h-full rounded-full transition-all ${fillPct >= 100 ? "bg-emerald-400" : "bg-[#F97316]"}`} style={{ width: `${Math.min(fillPct, 100)}%` }} />
                          </div>
                          <span className="text-[9px] font-black text-slate-500 shrink-0">{exam.questionCount ?? 0}/{exam.totalQuestions} soal</span>
                          <span className="text-[9px] text-slate-400 shrink-0">· {exam.sessionCount ?? 0} sesi · min {exam.passingScore}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => toggleActive(exam.id, exam.isActive)}
                          disabled={updateExam.isPending}
                          title={exam.isActive ? "Nonaktifkan" : "Aktifkan"}
                          className={`h-8 w-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                            exam.isActive ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-100" : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                          }`}
                        >
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5.636 18.364a9 9 0 010-12.728M7.05 16.95a7 7 0 010-9.9M18.364 5.636a9 9 0 010 12.728M16.95 7.05a7 7 0 010 9.9M12 12h.01" />
                          </svg>
                        </button>
                        <button
                          onClick={() => openEditExam(exam)}
                          className="h-8 px-3 rounded-xl border border-slate-200 text-[10px] font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => switchToQuestions(exam.id)}
                          className="h-8 px-3 rounded-xl bg-orange-50 border border-orange-100 text-[10px] font-black text-[#F97316] hover:bg-orange-100 transition-all cursor-pointer"
                        >
                          Soal →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ══ QUESTIONS TAB ══════════════════════════════════════════════════════ */}
      {tab === "questions" && (
        <div className="space-y-4">
          {/* Filters row */}
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-[180px]">
              <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Ujian</label>
              <select
                value={selectedExamId ?? ""}
                onChange={(e) => { setSelectedExamId(e.target.value || null); setPage(1); setSelectedSectionId(undefined); setSearch(""); setDebouncedSearch(""); }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 cursor-pointer transition-all"
              >
                <option value="">— Pilih Ujian —</option>
                {exams.map((e) => <option key={e.id} value={e.id}>{e.round} · {e.title}</option>)}
              </select>
            </div>

            {selectedExamId && (
              <div className="flex-1 min-w-[200px]">
                <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Cari Soal</label>
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all"
                    placeholder="Cari teks soal, tema, atau nomor..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 cursor-pointer">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  )}
                </div>
              </div>
            )}

            {questionsData && (
              <p className="text-[10px] font-bold text-slate-400 self-end pb-2.5">
                <span className="text-slate-700 font-black">{questionsData.total}</span> {debouncedSearch ? "hasil" : "soal"}
              </p>
            )}
          </div>

          {/* Section pills */}
          {selectedExamId && sections.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => { setSelectedSectionId(undefined); setPage(1); }}
                className={`rounded-full px-3 py-1.5 text-[10px] font-black transition-all cursor-pointer ${
                  !selectedSectionId ? "bg-[#0c1827] text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                Semua
              </button>
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedSectionId(s.id); setPage(1); }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black transition-all cursor-pointer ${
                    selectedSectionId === s.id ? "bg-[#F97316] text-white" : "bg-slate-100 text-slate-500 hover:bg-orange-50 hover:text-[#F97316]"
                  }`}
                >
                  {s.label}
                  <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-black ${selectedSectionId === s.id ? "bg-white/25 text-white" : "bg-white text-slate-400"}`}>
                    {s.questionCount}
                  </span>
                </button>
              ))}
            </div>
          )}

          {!selectedExamId ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 mx-auto mb-3">
                <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              </div>
              <p className="text-sm font-black text-slate-500">Pilih ujian dulu</p>
              <p className="mt-1 text-[11px] text-slate-400">Gunakan dropdown di atas atau klik "Soal →" dari tab Daftar Ujian</p>
            </div>
          ) : questionsLoading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-14 rounded-2xl bg-slate-100 animate-pulse" style={{ opacity: 1 - i * 0.15 }} />
              ))}
            </div>
          ) : filteredQuestions.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 py-12 text-center">
              <p className="text-sm font-black text-slate-500">{search ? "Soal tidak ditemukan" : "Belum ada soal"}</p>
              {search && <button onClick={() => setSearch("")} className="mt-2 text-[11px] text-[#F97316] hover:underline cursor-pointer">Hapus filter pencarian</button>}
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="divide-y divide-slate-50">
                  {filteredQuestions.map((q) => {
                    const sec = sections.find((s) => s.id === q.sectionId);
                    return (
                      <div key={q.id} className="flex items-start gap-3 px-4 py-3 hover:bg-orange-50/20 transition-colors group">
                        {/* Number */}
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[11px] font-black text-[#F97316] mt-0.5">
                          {q.number}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            {q.theme && (
                              <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 rounded px-1.5 py-0.5 shrink-0">
                                {q.theme}
                              </span>
                            )}
                            {sec && (
                              <span className="text-[9px] font-semibold text-slate-400 shrink-0 hidden sm:inline">{sec.label}</span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-slate-800 line-clamp-1">{q.questionJa}</p>
                          {q.questionTranslationId && (
                            <p className="text-[10px] text-slate-400 line-clamp-1">{q.questionTranslationId}</p>
                          )}
                        </div>

                        {/* Answer badge */}
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-black text-emerald-700 mt-0.5" title={`Jawaban: ${q.answer}`}>
                          {q.answer}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => openEditQuestion(q as unknown as DbQuestion)}
                            className="h-8 w-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer"
                            title="Edit soal"
                          >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                          </button>
                          <button
                            onClick={() => setDeleteModal({ id: q.id, label: `No. ${q.number}` })}
                            className="h-8 w-8 rounded-xl border border-red-100 bg-red-50 flex items-center justify-center text-red-400 hover:bg-red-100 hover:text-red-600 transition-all cursor-pointer"
                            title="Hapus soal"
                          >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pagination */}
              {questionsData && questionsData.totalPages > 1 && !search && (
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-slate-400">
                    Hal. <span className="text-slate-700 font-black">{page}</span> / {questionsData.totalPages}
                  </p>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setPage(1)} disabled={page === 1}
                      className="h-8 w-8 rounded-xl border border-slate-200 bg-white text-[10px] font-black text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all">
                      «
                    </button>
                    <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                      className="h-8 px-3 rounded-xl border border-slate-200 bg-white text-xs font-black text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all">
                      ‹ Prev
                    </button>
                    <span className="h-8 px-3 flex items-center text-[10px] font-black text-[#F97316] bg-orange-50 border border-orange-100 rounded-xl">
                      {page}
                    </span>
                    <button onClick={() => setPage((p) => Math.min(questionsData.totalPages, p + 1))} disabled={page >= questionsData.totalPages}
                      className="h-8 px-3 rounded-xl border border-slate-200 bg-white text-xs font-black text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all">
                      Next ›
                    </button>
                    <button onClick={() => setPage(questionsData.totalPages)} disabled={page >= questionsData.totalPages}
                      className="h-8 w-8 rounded-xl border border-slate-200 bg-white text-[10px] font-black text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all">
                      »
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ── Modals ─────────────────────────────────────────────────────────────── */}
      {examModal && <ExamModal state={examModal} onClose={() => setExamModal(null)} onSuccess={onExamModalSuccess} />}
      {questionModal && <QuestionModal question={questionModal.data} sectionLabel={questionModal.sectionLabel} onClose={() => setQuestionModal(null)} onSuccess={onQuestionModalSuccess} />}
      {deleteModal && (
        <DeleteModal
          label={deleteModal.label}
          warning="Jika ada siswa yang sedang mengerjakan ujian ini, jawaban mereka untuk soal ini akan ikut terhapus."
          isPending={deleteQuestion.isPending}
          onConfirm={() => deleteQuestion.mutate({ id: deleteModal.id })}
          onClose={() => setDeleteModal(null)}
        />
      )}
    </div>
  );
}
