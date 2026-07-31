"use client";

import { useState } from "react";
import type { inferRouterOutputs } from "@trpc/server";
import { trpc } from "@/lib/trpc/client";
import type { AppRouter } from "@/lib/trpc/routers/_app";
import { JlptExplanationEditor } from "@/components/admin/JlptExplanationEditor";
import { toEditableHtml, validateExplanationContent } from "@/lib/jlpt/explanation-format";

type Tab = "questions" | "attempts" | "reports";
type Question = { id: string; questionText: string; questionHtml: string | null; options: string[]; optionsHtml: string[] | null; correctAnswer: string; explanation: string | null; explanationId: string | null; passageHtml: string | null; imageUrls: string[] | null; audioUrl: string | null; status: string; sectionCode: string | null; subsectionName: string | null; subsectionOrder: number | null; orderIndex: number | null };
type Override = { questionText: string | null; questionHtml: string | null; options: string[] | null; optionsHtml: string[] | null; correctAnswer: string | null; explanation: string | null; passageHtml: string | null; imageUrls: string[] | null; audioUrl: string | null; status: string | null; sectionCode: string | null; subsectionName: string | null; subsectionOrder: number | null; orderIndex: number | null } | null;
type OverrideInput = { questionId: string; questionText: string | null; questionHtml: string | null; options: string[] | null; optionsHtml: string[] | null; correctAnswer: "A" | "B" | "C" | "D" | null; explanation: string | null; passageHtml: string | null; imageUrls: string[] | null; audioUrl: string | null; status: "imported" | "reviewed" | "published" | "archived" | null; sectionCode: string | null; subsectionName: string | null; subsectionOrder: number | null; orderIndex: number | null };
type AttemptDetail = inferRouterOutputs<AppRouter>["adminJlptMockExam"]["attemptDetail"];

export default function AdminJlptExamsPage() {
  const utils = trpc.useUtils();
  const [tab, setTab] = useState<Tab>("questions");
  const [examId, setExamId] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [auditAttemptId, setAuditAttemptId] = useState<string | null>(null);
  const exams = trpc.adminJlptMockExam.listExams.useQuery();
  const selectedExamId = examId || exams.data?.[0]?.id || "";
  const questions = trpc.adminJlptMockExam.listQuestions.useQuery({ examId: selectedExamId, search }, { enabled: Boolean(selectedExamId) });
  const attempts = trpc.adminJlptMockExam.listAttempts.useQuery(
    { examId: selectedExamId },
    { enabled: tab === "attempts" && Boolean(selectedExamId) },
  );
  const audit = trpc.adminJlptMockExam.attemptDetail.useQuery({ attemptId: auditAttemptId! }, { enabled: Boolean(auditAttemptId) });
  const reports = trpc.adminJlptMockExam.listReports.useQuery({ status: "open" }, { enabled: tab === "reports" });
  const saveOverride = trpc.adminJlptMockExam.saveOverride.useMutation({ onSuccess: () => { setEditingId(null); utils.adminJlptMockExam.listQuestions.invalidate(); } });
  const updateExam = trpc.adminJlptMockExam.updateExam.useMutation({ onSuccess: () => utils.adminJlptMockExam.listExams.invalidate() });
  const abandon = trpc.adminJlptMockExam.abandonAttempt.useMutation({ onSuccess: () => utils.adminJlptMockExam.listAttempts.invalidate() });
  const resolve = trpc.adminJlptMockExam.resolveReport.useMutation({ onSuccess: () => utils.adminJlptMockExam.listReports.invalidate() });

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-black text-slate-950">Ujian JLPT</h1><p className="mt-1 text-sm font-semibold text-slate-500">Kelola paket, koreksi soal, laporan, dan attempt user.</p></div>
      <div className="flex gap-2 border-b border-slate-200 pb-3">{(["questions", "attempts", "reports"] as Tab[]).map((value) => <button key={value} onClick={() => setTab(value)} className={`rounded-xl px-4 py-2 text-sm font-black capitalize ${tab === value ? "bg-[#F97316] text-white" : "bg-white text-slate-600"}`}>{value}</button>)}</div>

      {tab === "questions" && <>
        {exams.data?.find((exam) => exam.id === selectedExamId) && <ExamSettings key={selectedExamId} exam={exams.data.find((exam) => exam.id === selectedExamId)!} saving={updateExam.isPending} onSave={(value) => updateExam.mutate(value)} />}
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_300px]">
          <select value={selectedExamId} onChange={(event) => setExamId(event.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 font-bold">{exams.data?.map((exam) => <option key={exam.id} value={exam.id}>{exam.level} · {exam.title}</option>)}</select>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari teks soal" aria-label="Cari teks soal" className="rounded-xl border border-slate-200 px-4 py-3 font-semibold" />
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {questions.data?.map(({ question, override }) => {
            const editing = editingId === question.id;
            const effectiveOptions = override?.options ?? question.options;
            return <div key={question.id} className="border-b border-slate-100 p-5 last:border-0">
              <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-black uppercase text-[#F97316]">{question.sectionCode} · #{question.orderIndex}</p><p className="mt-2 font-bold leading-7">{override?.questionText ?? question.questionText}</p></div><button onClick={() => setEditingId(editing ? null : question.id)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-black">{editing ? "Tutup" : "Edit"}</button></div>
              {editing && <QuestionEditor question={question} override={override} options={effectiveOptions} onSave={(value) => saveOverride.mutate(value)} saving={saveOverride.isPending} />}
            </div>;
          })}
        </div>
      </>}

      {tab === "attempts" && <><div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-4">User</th><th>Paket</th><th>Mode</th><th>Status</th><th>Skor</th><th /></tr></thead><tbody>{attempts.data?.map(({ attempt, exam, userEmail }) => <tr key={attempt.id} className="border-t border-slate-100"><td className="p-4 font-bold">{userEmail}</td><td>{exam.title}</td><td>{attempt.mode}</td><td>{attempt.status}</td><td>{attempt.scorePercent}%</td><td className="pr-4 text-right"><div className="flex justify-end gap-3"><button onClick={() => setAuditAttemptId(attempt.id)} className="text-xs font-black text-[#F97316]">Audit</button>{attempt.status === "active" && <button onClick={() => abandon.mutate({ attemptId: attempt.id })} className="text-xs font-black text-red-600">Abandon</button>}</div></td></tr>)}</tbody></table></div>{auditAttemptId && <AttemptAudit data={audit.data} loading={audit.isLoading} onClose={() => setAuditAttemptId(null)} />}</>}

      {tab === "reports" && <div className="grid gap-3">{reports.data?.map(({ report, questionText, reporter }) => <article key={report.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex justify-between gap-4"><div><p className="text-xs font-black uppercase text-[#F97316]">{report.category} · {reporter}</p><p className="mt-2 font-bold">{questionText}</p><p className="mt-2 text-sm text-slate-500">{report.message || "Tanpa pesan"}</p></div><div className="flex gap-2"><button onClick={() => resolve.mutate({ reportId: report.id, status: "resolved" })} className="text-xs font-black text-emerald-600">Selesai</button><button onClick={() => resolve.mutate({ reportId: report.id, status: "dismissed" })} className="text-xs font-black text-slate-400">Tolak</button></div></div></article>)}</div>}
    </div>
  );
}

function AttemptAudit({ data, loading, onClose }: { data: AttemptDetail | undefined; loading: boolean; onClose: () => void }) {
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-4"><div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><h2 className="text-xl font-black">Audit Attempt</h2>{data && <p className="mt-1 text-sm font-semibold text-slate-500">{data.userEmail} · {data.exam.title} · {data.attempt.mode}</p>}</div><button onClick={onClose} className="rounded-lg border px-3 py-2 text-xs font-black">Tutup</button></div>{loading ? <p className="py-12 text-center font-bold text-slate-400">Memuat...</p> : data && <><div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">{[["Status", data.attempt.status], ["Skor", `${data.attempt.scorePercent}%`], ["Benar", data.attempt.correct], ["Dijawab", data.attempt.answered], ["Focus violation", data.attempt.focusViolations]].map(([label, value]) => <div key={String(label)} className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-black uppercase text-slate-400">{label}</p><p className="mt-1 font-black">{value}</p></div>)}</div><div className="mt-5 max-h-[60dvh] overflow-auto rounded-xl border"><table className="w-full text-left text-xs"><thead className="sticky top-0 bg-slate-100"><tr><th className="p-3">#</th><th>Bagian</th><th>Soal</th><th>Jawaban</th><th>Kunci</th><th>Hasil</th><th>Waktu</th></tr></thead><tbody>{data.questions.map(({ question, answer }) => <tr key={question.id} className="border-t"><td className="p-3 font-black">{question.questionNumber ?? question.orderIndex + 1}</td><td>{question.subsectionName || question.sectionName}</td><td className="max-w-sm truncate pr-3">{question.questionText}</td><td>{answer?.chosenAnswer || "–"}</td><td>{question.correctAnswer}</td><td className={answer?.isCorrect ? "font-black text-emerald-600" : "font-black text-red-600"}>{answer?.isCorrect ? "Benar" : answer?.chosenAnswer ? "Salah" : "Kosong"}</td><td>{answer?.timeSpentSeconds ?? 0}s</td></tr>)}</tbody></table></div></>}</div></div>;
}

function ExamSettings({ exam, saving, onSave }: { exam: { id: string; title: string; status: string; sectionDurations: Record<string, number> }; saving: boolean; onSave: (value: { id: string; title: string; status: "draft" | "published"; sectionDurations: Record<string, number> }) => void }) {
  const [title, setTitle] = useState(exam.title);
  const [status, setStatus] = useState<"draft" | "published">(exam.status === "published" ? "published" : "draft");
  const [durations, setDurations] = useState(exam.sectionDurations);
  return <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="grid gap-3 md:grid-cols-[1fr_180px_auto]"><input value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Judul paket" className="rounded-xl border border-slate-200 px-4 py-3 font-bold" /><select value={status} onChange={(event) => setStatus(event.target.value as "draft" | "published")} className="rounded-xl border border-slate-200 px-4 py-3 font-bold"><option value="published">Published</option><option value="draft">Draft</option></select><button disabled={saving} onClick={() => onSave({ id: exam.id, title, status, sectionDurations: durations })} className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white disabled:opacity-50">Simpan paket</button></div><div className="mt-3 flex flex-wrap gap-3">{Object.entries(durations).map(([section, seconds]) => <label key={section} className="text-xs font-black text-slate-600">{section.replaceAll("_", " ")} (menit)<input type="number" min={1} value={Math.round(seconds / 60)} onChange={(event) => setDurations((current) => ({ ...current, [section]: Number(event.target.value) * 60 }))} className="ml-2 w-20 rounded-lg border border-slate-200 p-2" /></label>)}</div></div>;
}

function QuestionEditor({ question, override, options, onSave, saving }: { question: Question; override: Override; options: string[]; onSave: (value: OverrideInput) => void; saving: boolean }) {
  const [text, setText] = useState(override?.questionText ?? question.questionText);
  const [values, setValues] = useState<string[]>(options);
  const [htmlValues, setHtmlValues] = useState<string[]>(override?.optionsHtml ?? question.optionsHtml ?? options);
  const [answer, setAnswer] = useState<"A" | "B" | "C" | "D">((override?.correctAnswer ?? question.correctAnswer) as "A" | "B" | "C" | "D");
  const [explanation, setExplanation] = useState(() => toEditableHtml(override?.explanation ?? question.explanationId ?? question.explanation));
  const [explanationError, setExplanationError] = useState<string | null>(null);
  const [questionHtml, setQuestionHtml] = useState(override?.questionHtml ?? question.questionHtml ?? "");
  const [passageHtml, setPassageHtml] = useState(override?.passageHtml ?? question.passageHtml ?? "");
  const [imageUrls, setImageUrls] = useState((override?.imageUrls ?? question.imageUrls ?? []).join("\n"));
  const [audioUrl, setAudioUrl] = useState(override?.audioUrl ?? question.audioUrl ?? "");
  const [sectionCode, setSectionCode] = useState(override?.sectionCode ?? question.sectionCode ?? "");
  const [subsectionName, setSubsectionName] = useState(override?.subsectionName ?? question.subsectionName ?? "");
  const [subsectionOrder, setSubsectionOrder] = useState(override?.subsectionOrder ?? question.subsectionOrder ?? 0);
  const [orderIndex, setOrderIndex] = useState(override?.orderIndex ?? question.orderIndex ?? 0);
  const [status, setStatus] = useState<"imported" | "reviewed" | "published" | "archived">((override?.status ?? question.status) as "imported" | "reviewed" | "published" | "archived");
  return <div className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4"><label className="grid gap-1 text-xs font-black">Teks soal<textarea value={text} onChange={(event) => setText(event.target.value)} className="min-h-24 rounded-lg border border-slate-200 p-3 text-sm font-semibold" /></label><label className="grid gap-1 text-xs font-black">HTML soal<textarea value={questionHtml} onChange={(event) => setQuestionHtml(event.target.value)} className="min-h-24 rounded-lg border border-slate-200 p-3 font-mono text-xs" /></label>{values.map((value, index) => <div key={index} className="grid grid-cols-[30px_1fr] gap-2 text-xs font-black"><span>{String.fromCharCode(65 + index)}</span><div className="grid gap-2"><input value={value} onChange={(event) => setValues((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} className="rounded-lg border border-slate-200 p-3 text-sm font-semibold" /><input value={htmlValues[index] ?? ""} onChange={(event) => setHtmlValues((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} placeholder="HTML opsi" className="rounded-lg border border-slate-200 p-3 font-mono text-xs" /></div></div>)}<div className="grid gap-3 md:grid-cols-2"><label className="grid gap-1 text-xs font-black">Kunci<select value={answer} onChange={(event) => setAnswer(event.target.value as "A" | "B" | "C" | "D")} className="rounded-lg border border-slate-200 p-3">{["A", "B", "C", "D"].map((item) => <option key={item}>{item}</option>)}</select></label><label className="grid gap-1 text-xs font-black">Status<select value={status} onChange={(event) => setStatus(event.target.value as "imported" | "reviewed" | "published" | "archived")} className="rounded-lg border border-slate-200 p-3">{["imported", "reviewed", "published", "archived"].map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="grid gap-3 md:grid-cols-4"><label className="grid gap-1 text-xs font-black">Section<input value={sectionCode} onChange={(event) => setSectionCode(event.target.value)} className="rounded-lg border p-2" /></label><label className="grid gap-1 text-xs font-black">Subsection<input value={subsectionName} onChange={(event) => setSubsectionName(event.target.value)} className="rounded-lg border p-2" /></label><label className="grid gap-1 text-xs font-black">Urutan subsection<input type="number" value={subsectionOrder} onChange={(event) => setSubsectionOrder(Number(event.target.value))} className="rounded-lg border p-2" /></label><label className="grid gap-1 text-xs font-black">Urutan soal<input type="number" value={orderIndex} onChange={(event) => setOrderIndex(Number(event.target.value))} className="rounded-lg border p-2" /></label></div><label className="grid gap-1 text-xs font-black">HTML bacaan<textarea value={passageHtml} onChange={(event) => setPassageHtml(event.target.value)} className="min-h-24 rounded-lg border p-3 font-mono text-xs" /></label><label className="grid gap-1 text-xs font-black">URL gambar (satu per baris)<textarea value={imageUrls} onChange={(event) => setImageUrls(event.target.value)} className="rounded-lg border p-3 text-xs" /></label><label className="grid gap-1 text-xs font-black">URL audio<input value={audioUrl} onChange={(event) => setAudioUrl(event.target.value)} className="rounded-lg border p-3 text-xs" /></label><label className="grid gap-1 text-xs font-black"><span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">{!override?.explanation && (question.explanationId ? "Sumber: hasil translasi ID" : "Sumber: Bahasa Inggris, belum diterjemahkan")}</span></label><JlptExplanationEditor value={explanation} onChange={(value) => { setExplanation(value); setExplanationError(null); }} error={explanationError} /><button disabled={saving} onClick={() => { const validation = validateExplanationContent(explanation); if (validation) { setExplanationError(validation); return; } onSave({ questionId: question.id, questionText: text, questionHtml: questionHtml || null, options: values, optionsHtml: htmlValues, correctAnswer: answer, explanation, passageHtml: passageHtml || null, imageUrls: imageUrls.split(/\r?\n/).map((url) => url.trim()).filter(Boolean), audioUrl: audioUrl || null, status, sectionCode: sectionCode || null, subsectionName: subsectionName || null, subsectionOrder, orderIndex }); }} className="rounded-xl bg-[#F97316] px-5 py-3 text-sm font-black text-white disabled:opacity-50">Simpan Override</button></div>;
}
