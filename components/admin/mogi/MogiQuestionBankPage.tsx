"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import type { MogiExplanation, MogiOption } from "@/db/schema/mogi_questions";
import { EmptyState, MetricCard, formatDateTime } from "@/components/admin/KaigoMonitoringShared";
import { MogiQuestionAuthoring, MogiQuestionPreview, type MogiQuestionForm } from "./MogiQuestionAuthoring";

type QuestionStatus = "active" | "archived" | "all";
type ExplanationFilter = "all" | "with" | "without";
type UsageFilter = "all" | "used" | "unused";
type QuestionSort = "number" | "updatedAt" | "usage" | "exam" | "section";
type SortDir = "asc" | "desc";

type QuestionRow = {
  id: string;
  examId: string;
  round: string;
  examTitle: string;
  sectionId: string;
  sectionLabel: string;
  number: number;
  part: number;
  theme: string;
  caseStudy: string | null;
  questionJa: string;
  questionTranslationId: string;
  options: MogiOption[];
  answer: number;
  explanation: MogiExplanation;
  isArchived: boolean;
  updatedAt: string | Date | null;
  createdAt: string | Date;
  optionCount: number;
  answerCount: number;
  attemptCount: number;
  hasExplanation: boolean;
};

const inputClass = "w-full rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-[#F97316]";

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function getParam(params: URLSearchParams, key: string, fallback: string) {
  return params.get(key) || fallback;
}

function emptyExplanation(): MogiExplanation {
  return { inti_soal: "", keyword_kokushi: [], jebakan_soal: "", cara_cepat: "", penjelasan_ja: "", penjelasan_id: "", materi_inti: "", hafalan_10detik: "" };
}

function emptyQuestion(examId: string, sectionId: string, nextNumber: number, examLabel?: string, sectionLabel?: string): MogiQuestionForm {
  return {
    examId,
    examLabel,
    sectionId,
    sectionLabel,
    number: nextNumber,
    part: 1,
    theme: "",
    caseStudy: "",
    questionJa: "",
    questionTranslationId: "",
    options: [1, 2, 3, 4, 5].map((no) => ({ no, text_ja: "", verdict: "", explanation_ja: "", explanation_id: "" })),
    answer: 1,
    explanation: emptyExplanation(),
  };
}

function useQueryState() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => new URLSearchParams(searchParams.toString()), [searchParams]);
  const setQuery = (patch: Record<string, string | number | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([key, value]) => {
      if (value === undefined || value === "") next.delete(key);
      else next.set(key, String(value));
    });
    router.replace(`?${next.toString()}`, { scroll: false });
  };
  return { params, setQuery };
}

function exportRows(rows: QuestionRow[]) {
  const quote = (value: unknown) => {
    const text = String(value ?? "");
    const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const header = ["exam", "section", "number", "theme", "question", "answer", "usage", "archived"];
  const lines = rows.map((row) => [row.round, row.sectionLabel, row.number, row.theme, stripHtml(row.questionJa), row.answer, row.answerCount, row.isArchived].map(quote).join(","));
  const blob = new Blob([`\uFEFF${[header.join(","), ...lines].join("\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mogi-bank-soal-selected-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function PreviewModal({ question, onClose }: { question: QuestionRow; onClose: () => void }) {
  const previewQuestion: MogiQuestionForm = {
    id: question.id,
    examId: question.examId,
    examLabel: question.round,
    sectionId: question.sectionId,
    sectionLabel: question.sectionLabel,
    number: question.number,
    part: question.part,
    theme: question.theme,
    caseStudy: question.caseStudy ?? "",
    questionJa: question.questionJa,
    questionTranslationId: question.questionTranslationId,
    options: question.options,
    answer: question.answer,
    explanation: question.explanation,
  };
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={onClose} />
      <article className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs font-black text-[#F97316]">{question.round} / No. {question.number}</p><h2 className="mt-1 text-base font-black text-slate-950">{question.theme || "Tanpa tema"}</h2></div>
          <button onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-500">Tutup</button>
        </div>
        <div className="mt-4"><MogiQuestionPreview question={previewQuestion} /></div>
      </article>
    </div>
  );
}

export function MogiQuestionBankPage() {
  const utils = trpc.useUtils();
  const { params, setQuery } = useQueryState();
  const [selected, setSelected] = useState<string[]>([]);
  const [preview, setPreview] = useState<QuestionRow | null>(null);
  const [editor, setEditor] = useState<MogiQuestionForm | null>(null);
  const page = Number(getParam(params, "page", "1"));
  const search = getParam(params, "search", "");
  const examId = getParam(params, "examId", "");
  const sectionId = getParam(params, "sectionId", "");
  const status = getParam(params, "status", "active") as QuestionStatus;
  const explanation = getParam(params, "explanation", "all") as ExplanationFilter;
  const usage = getParam(params, "usage", "all") as UsageFilter;
  const sortBy = getParam(params, "sortBy", "number") as QuestionSort;
  const sortDir = getParam(params, "sortDir", "asc") as SortDir;
  const { data: exams = [] } = trpc.adminMogi.listExams.useQuery();
  const { data: sections = [] } = trpc.adminMogi.getSections.useQuery({ examId }, { enabled: Boolean(examId) });
  const stats = trpc.adminMogi.questionBankStats.useQuery();
  const questions = trpc.adminMogi.listQuestionBank.useQuery({ page, limit: 20, search: search || undefined, examId: examId || undefined, sectionId: sectionId || undefined, status, explanation, usage, sortBy, sortDir });
  const createQuestion = trpc.adminMogi.createQuestion.useMutation({ onSuccess: () => onSaved() });
  const updateQuestion = trpc.adminMogi.updateQuestion.useMutation({ onSuccess: () => onSaved() });
  const deleteQuestion = trpc.adminMogi.deleteQuestion.useMutation({ onSuccess: () => { setSelected([]); utils.adminMogi.listQuestionBank.invalidate(); utils.adminMogi.questionBankStats.invalidate(); } });
  const bulkArchive = trpc.adminMogi.bulkArchiveQuestions.useMutation({ onSuccess: () => { setSelected([]); utils.adminMogi.listQuestionBank.invalidate(); utils.adminMogi.questionBankStats.invalidate(); } });

  const rows = (questions.data?.items ?? []) as QuestionRow[];
  const selectedRows = rows.filter((row) => selected.includes(row.id));
  const selectedExam = exams.find((exam) => exam.id === examId);
  const firstSectionId = sectionId || sections[0]?.id || "";
  const nextNumber = rows.length ? Math.max(...rows.map((row) => row.number)) + 1 : 1;

  const openCreate = () => {
    if (!examId || !firstSectionId) {
      window.alert("Pilih ujian dan pastikan section tersedia sebelum menambah soal.");
      return;
    }
    const section = sections.find((item) => item.id === firstSectionId);
    setEditor(emptyQuestion(examId, firstSectionId, nextNumber, selectedExam?.round, section?.label));
  };

  const openEdit = (question: QuestionRow) => setEditor({
    id: question.id,
    examId: question.examId,
    examLabel: question.round,
    sectionId: question.sectionId,
    sectionLabel: question.sectionLabel,
    number: question.number,
    part: question.part,
    theme: question.theme,
    caseStudy: question.caseStudy ?? "",
    questionJa: question.questionJa,
    questionTranslationId: question.questionTranslationId,
    options: question.options,
    answer: question.answer,
    explanation: question.explanation,
  });

  const onSaved = () => {
    setEditor(null);
    utils.adminMogi.listQuestionBank.invalidate();
    utils.adminMogi.questionBankStats.invalidate();
  };

  const saveQuestion = (form: MogiQuestionForm) => {
    const options = form.options.filter((option) => option.text_ja.trim());
    if (form.id) {
      updateQuestion.mutate({
        id: form.id,
        theme: form.theme,
        caseStudy: form.caseStudy || null,
        questionJa: form.questionJa,
        questionTranslationId: form.questionTranslationId,
        options,
        answer: form.answer,
        explanation: form.explanation,
      });
      return;
    }
    createQuestion.mutate({
      examId: form.examId,
      sectionId: form.sectionId,
      number: form.number,
      part: form.part,
      theme: form.theme,
      caseStudy: form.caseStudy || null,
      questionJa: form.questionJa,
      questionTranslationId: form.questionTranslationId,
      options,
      answer: form.answer,
      explanation: form.explanation,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Bank Soal MOGI</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Kelola pertanyaan, pilihan jawaban, pembahasan, dan keterkaitan soal dengan ujian MOGI.</p>
        </div>
        <button onClick={openCreate} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:bg-[#EA580C]">Tambah Soal</button>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <MetricCard label="Total soal" value={stats.data?.total ?? 0} />
        <MetricCard label="Soal aktif" value={stats.data?.active ?? 0} />
        <MetricCard label="Diarsipkan" value={stats.data?.archived ?? 0} />
        <MetricCard label="Dengan pembahasan" value={stats.data?.withExplanation ?? 0} />
        <MetricCard label="Pernah digunakan" value={stats.data?.used ?? 0} />
      </div>

      <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-8">
        <input value={search} onChange={(event) => setQuery({ search: event.target.value, page: 1 })} placeholder="Cari pertanyaan, tema, nomor" className={`${inputClass} md:col-span-2`} />
        <select value={examId} onChange={(event) => setQuery({ examId: event.target.value, sectionId: undefined, page: 1 })} className={`${inputClass} md:col-span-2`}>
          <option value="">Semua ujian</option>
          {exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.round} - {exam.title}</option>)}
        </select>
        <select value={sectionId} onChange={(event) => setQuery({ sectionId: event.target.value, page: 1 })} className={inputClass} disabled={!examId}>
          <option value="">Semua section</option>
          {sections.map((section) => <option key={section.id} value={section.id}>{section.label}</option>)}
        </select>
        <select value={status} onChange={(event) => setQuery({ status: event.target.value, page: 1 })} className={inputClass}>
          <option value="active">Aktif</option>
          <option value="archived">Archived</option>
          <option value="all">Semua status</option>
        </select>
        <select value={explanation} onChange={(event) => setQuery({ explanation: event.target.value, page: 1 })} className={inputClass}>
          <option value="all">Semua pembahasan</option>
          <option value="with">Ada pembahasan</option>
          <option value="without">Tanpa pembahasan</option>
        </select>
        <select value={usage} onChange={(event) => setQuery({ usage: event.target.value, page: 1 })} className={inputClass}>
          <option value="all">Semua penggunaan</option>
          <option value="used">Pernah digunakan</option>
          <option value="unused">Belum digunakan</option>
        </select>
        <select value={sortBy} onChange={(event) => setQuery({ sortBy: event.target.value })} className={inputClass}>
          <option value="number">Nomor</option>
          <option value="updatedAt">Terakhir update</option>
          <option value="usage">Penggunaan</option>
          <option value="exam">Ujian</option>
          <option value="section">Section</option>
        </select>
        <select value={sortDir} onChange={(event) => setQuery({ sortDir: event.target.value })} className={inputClass}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
      </div>

      {examId ? (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-orange-50 px-4 py-3 text-xs font-bold text-[#9A3412]">
          Filter ujian aktif: <span className="font-black">{selectedExam?.round ?? examId}</span>
          <button onClick={() => setQuery({ examId: undefined, sectionId: undefined, page: 1 })} className="rounded-lg bg-white px-2 py-1 text-[10px] font-black uppercase text-[#F97316]">Hapus filter</button>
        </div>
      ) : null}

      {selected.length ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold text-white">
          <span>{selected.length} soal dipilih</span>
          <div className="flex gap-2">
            <button onClick={() => exportRows(selectedRows)} className="rounded-xl bg-white/10 px-3 py-2 text-[10px] font-black uppercase tracking-wider">Export selected</button>
            <button onClick={() => window.confirm(`Arsipkan ${selected.length} soal terpilih?`) && bulkArchive.mutate({ ids: selected })} className="rounded-xl bg-rose-500 px-3 py-2 text-[10px] font-black uppercase tracking-wider">Bulk archive</button>
          </div>
        </div>
      ) : null}

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {questions.isLoading ? <div className="h-60 animate-pulse rounded-xl bg-slate-50" /> : questions.error ? (
          <EmptyState title="Bank soal gagal dimuat" description={questions.error.message} />
        ) : !rows.length ? (
          <EmptyState title="Tidak ada soal sesuai filter" description="Ubah filter atau tambahkan soal baru pada ujian yang dipilih." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3"><input type="checkbox" checked={selected.length === rows.length} onChange={(event) => setSelected(event.target.checked ? rows.map((row) => row.id) : [])} /></th><th className="px-4 py-3">Preview soal</th><th className="px-4 py-3">Ujian</th><th className="px-4 py-3">Section</th><th className="px-4 py-3 text-right">Pilihan</th><th className="px-4 py-3 text-right">Jawaban</th><th className="px-4 py-3">Pembahasan</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Usage</th><th className="px-4 py-3">Update</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((question) => (
                <tr key={question.id} className="hover:bg-orange-50/20">
                  <td className="px-4 py-4"><input type="checkbox" checked={selected.includes(question.id)} onChange={(event) => setSelected((current) => event.target.checked ? [...current, question.id] : current.filter((id) => id !== question.id))} /></td>
                  <td className="px-4 py-4"><p className="font-black text-slate-950">No. {question.number} {question.theme ? `- ${question.theme}` : ""}</p><p className="mt-1 line-clamp-2 max-w-lg text-[11px] font-semibold text-slate-500">{stripHtml(question.questionJa || question.questionTranslationId)}</p></td>
                  <td className="px-4 py-4"><p className="font-black text-slate-800">{question.round}</p><p className="mt-0.5 max-w-40 truncate text-[11px] font-semibold text-slate-500">{question.examTitle}</p></td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{question.sectionLabel}</td>
                  <td className="px-4 py-4 text-right font-black">{question.optionCount}</td>
                  <td className="px-4 py-4 text-right font-black text-emerald-700">{question.answer}</td>
                  <td className="px-4 py-4 font-black">{question.hasExplanation ? "Ada" : "Belum"}</td>
                  <td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${question.isArchived ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-700"}`}>{question.isArchived ? "Archive" : "Aktif"}</span></td>
                  <td className="px-4 py-4 text-right font-black">{question.answerCount} jawaban / {question.attemptCount} sesi</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(question.updatedAt ?? question.createdAt)}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1.5">
                      <button onClick={() => setPreview(question)} className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-600">Preview</button>
                      <button onClick={() => openEdit(question)} className="rounded-xl bg-orange-50 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#F97316]">Edit</button>
                      <button onClick={() => window.confirm(question.answerCount > 0 ? "Soal sudah digunakan. Soal akan diarsipkan agar riwayat tetap aman. Lanjutkan?" : "Soal belum digunakan. Hapus permanen?") && deleteQuestion.mutate({ id: question.id })} className="rounded-xl bg-rose-50 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-rose-700">{question.answerCount > 0 ? "Archive" : "Delete"}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {questions.data && questions.data.totalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <button disabled={page <= 1} onClick={() => setQuery({ page: page - 1 })} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Prev</button>
          <span className="text-xs font-black text-slate-500">{page} / {questions.data.totalPages}</span>
          <button disabled={page >= questions.data.totalPages} onClick={() => setQuery({ page: page + 1 })} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Next</button>
        </div>
      ) : null}

      {preview ? <PreviewModal question={preview} onClose={() => setPreview(null)} /> : null}
      {editor ? (
        <MogiQuestionAuthoring
          initial={editor}
          isSaving={createQuestion.isPending || updateQuestion.isPending}
          submitError={createQuestion.error?.message || updateQuestion.error?.message}
          onClose={() => setEditor(null)}
          onSave={saveQuestion}
        />
      ) : null}
    </div>
  );
}
