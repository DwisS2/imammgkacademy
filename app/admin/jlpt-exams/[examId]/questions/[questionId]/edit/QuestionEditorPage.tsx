"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { inferRouterOutputs } from "@trpc/server";
import { ArrowLeftIcon, CheckCircleIcon, ExclamationTriangleIcon, EyeIcon } from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import type { AppRouter } from "@/lib/trpc/routers/_app";
import { JlptExplanationEditor } from "@/components/admin/JlptExplanationEditor";
import { toEditableHtml, validateExplanationContent } from "@/lib/jlpt/explanation-format";
import { questionIssues, sectionLabel } from "@/lib/jlpt/admin-exam-view";

const inputClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export function QuestionEditorPage({ examId, questionId }: { examId: string; questionId: string }) {
  const query = trpc.adminJlptMockExam.getExamQuestion.useQuery({ examId, questionId }, { retry: false });
  if (query.isLoading) return <EditorLoading />;
  if (query.isError) return <EditorError message={query.error.message} />;
  if (!query.data) return null;
  return <Editor key={`${examId}:${questionId}:${query.data.override?.updatedAt ?? "source"}`} data={query.data} />;
}

type EditorData = inferRouterOutputs<AppRouter>["adminJlptMockExam"]["getExamQuestion"];
function Editor({ data }: { data: EditorData }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const utils = trpc.useUtils();
  const { question, override, exam } = data;
  const [text, setText] = useState(override?.questionText ?? question.questionText);
  const [questionHtml, setQuestionHtml] = useState(override?.questionHtml ?? question.questionHtml ?? "");
  const [options, setOptions] = useState<string[]>(override?.options ?? question.options);
  const [optionsHtml, setOptionsHtml] = useState<string[]>(override?.optionsHtml ?? question.optionsHtml ?? question.options);
  const [answer, setAnswer] = useState(override?.correctAnswer ?? question.correctAnswer);
  const [explanation, setExplanation] = useState(() => toEditableHtml(override?.explanation ?? question.explanationId ?? question.explanation));
  const [passageHtml, setPassageHtml] = useState(override?.passageHtml ?? question.passageHtml ?? "");
  const [imageUrls, setImageUrls] = useState((override?.imageUrls ?? question.imageUrls ?? []).join("\n"));
  const [audioUrl, setAudioUrl] = useState(override?.audioUrl ?? question.audioUrl ?? "");
  const [sectionCode, setSectionCode] = useState(override?.sectionCode ?? question.sectionCode ?? "");
  const [subsectionName, setSubsectionName] = useState(override?.subsectionName ?? question.subsectionName ?? "");
  const [subsectionOrder, setSubsectionOrder] = useState(override?.subsectionOrder ?? question.subsectionOrder ?? 0);
  const [orderIndex, setOrderIndex] = useState(override?.orderIndex ?? question.orderIndex ?? 0);
  const [status, setStatus] = useState(override?.status ?? question.status);
  const [showPreview, setShowPreview] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [explanationError, setExplanationError] = useState<string | null>(null);

  const initial = useMemo(() => JSON.stringify({
    text: override?.questionText ?? question.questionText,
    questionHtml: override?.questionHtml ?? question.questionHtml ?? "",
    options: override?.options ?? question.options,
    optionsHtml: override?.optionsHtml ?? question.optionsHtml ?? question.options,
    answer: override?.correctAnswer ?? question.correctAnswer,
    explanation: toEditableHtml(override?.explanation ?? question.explanationId ?? question.explanation),
    passageHtml: override?.passageHtml ?? question.passageHtml ?? "",
    imageUrls: (override?.imageUrls ?? question.imageUrls ?? []).join("\n"),
    audioUrl: override?.audioUrl ?? question.audioUrl ?? "",
    sectionCode: override?.sectionCode ?? question.sectionCode ?? "",
    subsectionName: override?.subsectionName ?? question.subsectionName ?? "",
    subsectionOrder: override?.subsectionOrder ?? question.subsectionOrder ?? 0,
    orderIndex: override?.orderIndex ?? question.orderIndex ?? 0,
    status: override?.status ?? question.status,
  }), [override, question]);
  const current = JSON.stringify({ text, questionHtml, options, optionsHtml, answer, explanation, passageHtml, imageUrls, audioUrl, sectionCode, subsectionName, subsectionOrder, orderIndex, status });
  const dirty = current !== initial;
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const issues = questionIssues({ correctAnswer: answer, explanation, sectionCode, audioUrl, options });
  const save = trpc.adminJlptMockExam.saveOverride.useMutation({
    onSuccess: async () => {
      setMessage("Override soal berhasil disimpan.");
      await Promise.all([
        utils.adminJlptMockExam.getExamQuestion.invalidate({ examId: exam.id, questionId: question.id }),
        utils.adminJlptMockExam.listExamQuestions.invalidate({ examId: exam.id }),
        utils.adminJlptMockExam.getExamOverview.invalidate({ examId: exam.id }),
      ]);
      const returnQuery = searchParams.get("return");
      router.replace(`/admin/jlpt-exams/${encodeURIComponent(exam.id)}?${returnQuery || "tab=soal"}`);
    },
  });
  const backHref = `/admin/jlpt-exams/${encodeURIComponent(exam.id)}?${searchParams.get("return") || "tab=soal"}`;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    const validation = validateExplanationContent(explanation);
    if (validation) {
      setExplanationError(validation);
      return;
    }
    if (!/^[A-D]$/.test(answer)) {
      setMessage("Pilih kunci jawaban A, B, C, atau D.");
      return;
    }
    save.mutate({
      questionId: question.id,
      questionText: text || null,
      questionHtml: questionHtml || null,
      options,
      optionsHtml,
      correctAnswer: answer as "A" | "B" | "C" | "D",
      explanation: explanation || null,
      passageHtml: passageHtml || null,
      imageUrls: imageUrls.split(/\r?\n/).map((url) => url.trim()).filter(Boolean),
      audioUrl: audioUrl || null,
      status: status as "imported" | "reviewed" | "published" | "archived",
      sectionCode: sectionCode || null,
      subsectionName: subsectionName || null,
      subsectionOrder,
      orderIndex,
    });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <header>
        <Link href={backHref} onClick={(event) => { if (dirty && !window.confirm("Perubahan belum disimpan. Tinggalkan editor?")) event.preventDefault(); }} className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"><ArrowLeftIcon className="h-4 w-4" /> Kembali ke daftar soal</Link>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold text-blue-600">{exam.level} · {sectionLabel(sectionCode)} · {subsectionName || "Tanpa Mondai"}</p><h1 className="mt-1 text-3xl font-black tracking-[-0.035em] text-slate-950">Edit soal {question.questionNumber ?? (question.orderIndex ?? 0) + 1}</h1><p className="mt-1 text-sm font-medium text-slate-500">{exam.title}</p></div><button type="button" onClick={() => setShowPreview((value) => !value)} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 hover:border-blue-300"><EyeIcon className="h-5 w-5" /> {showPreview ? "Tutup preview" : "Preview soal"}</button></div>
      </header>

      <div className={`grid gap-5 ${showPreview ? "xl:grid-cols-[1fr_440px]" : ""}`}>
        <form onSubmit={submit} className="space-y-5">
          <EditorSection title="Informasi soal" description="Status editorial dan urutan tetap mengikuti source of truth kecuali Anda mengubahnya.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Field label="Section"><input value={sectionCode} onChange={(event) => setSectionCode(event.target.value)} className={inputClass} /></Field><Field label="Mondai / tipe"><input value={subsectionName} onChange={(event) => setSubsectionName(event.target.value)} className={inputClass} /></Field><Field label="Urutan Mondai"><input type="number" value={subsectionOrder} onChange={(event) => setSubsectionOrder(Number(event.target.value))} className={inputClass} /></Field><Field label="Urutan soal"><input type="number" value={orderIndex} onChange={(event) => setOrderIndex(Number(event.target.value))} className={inputClass} /></Field></div>
            <Field label="Status editorial"><select value={status} onChange={(event) => setStatus(event.target.value)} className={inputClass}><option value="imported">Diimpor</option><option value="reviewed">Ditinjau</option><option value="published">Diterbitkan</option><option value="archived">Diarsipkan</option></select></Field>
          </EditorSection>
          <EditorSection title="Teks soal" description="Teks biasa dipakai untuk pencarian; HTML mempertahankan format Jepang dan rich text.">
            <Field label="Teks soal"><textarea required value={text} onChange={(event) => setText(event.target.value)} rows={4} className={inputClass} /></Field>
            <Field label="HTML soal"><textarea value={questionHtml} onChange={(event) => setQuestionHtml(event.target.value)} rows={4} className={`${inputClass} font-mono text-xs`} /></Field>
          </EditorSection>
          <EditorSection title="Passage" description="Biarkan kosong jika soal tidak terkait bacaan bersama.">
            <Field label="HTML bacaan"><textarea value={passageHtml} onChange={(event) => setPassageHtml(event.target.value)} rows={6} className={`${inputClass} font-mono text-xs`} /></Field>
          </EditorSection>
          <EditorSection title="Pilihan dan kunci jawaban">
            <div className="space-y-3">{options.map((option, index) => <div key={index} className="grid gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-[40px_1fr_1fr]"><span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-black ring-1 ring-slate-200">{String.fromCharCode(65 + index)}</span><input aria-label={`Pilihan ${String.fromCharCode(65 + index)}`} value={option} onChange={(event) => setOptions((currentOptions) => currentOptions.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} className="rounded-xl border border-slate-200 px-3 text-sm font-semibold" /><input aria-label={`HTML pilihan ${String.fromCharCode(65 + index)}`} value={optionsHtml[index] ?? ""} onChange={(event) => setOptionsHtml((currentOptions) => currentOptions.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} className="rounded-xl border border-slate-200 px-3 font-mono text-xs" placeholder="HTML pilihan" /></div>)}</div>
            <Field label="Kunci jawaban"><select value={answer} onChange={(event) => setAnswer(event.target.value)} className={inputClass}>{["A", "B", "C", "D"].map((value) => <option key={value}>{value}</option>)}</select></Field>
          </EditorSection>
          <EditorSection title="Media" description="Gunakan referensi r2:// dari konfigurasi JLPT_R2_*. Resolver compatibility lama tetap dipakai saat ujian.">
            <Field label="URL gambar (satu per baris)"><textarea value={imageUrls} onChange={(event) => setImageUrls(event.target.value)} rows={3} className={`${inputClass} font-mono text-xs`} /></Field>
            <Field label="URL audio"><input value={audioUrl} onChange={(event) => setAudioUrl(event.target.value)} className={`${inputClass} font-mono text-xs`} /></Field>
          </EditorSection>
          <EditorSection title="Pembahasan" description="Konten disanitasi di server sebelum disimpan.">
            <JlptExplanationEditor value={explanation} onChange={(value) => { setExplanation(value); setExplanationError(null); }} error={explanationError} />
          </EditorSection>
          <section className={`rounded-2xl p-5 ring-1 ${issues.length ? "bg-amber-50 ring-amber-200" : "bg-emerald-50 ring-emerald-200"}`}>
            <h2 className={`flex items-center gap-2 font-extrabold ${issues.length ? "text-amber-900" : "text-emerald-900"}`}>{issues.length ? <ExclamationTriangleIcon className="h-5 w-5" /> : <CheckCircleIcon className="h-5 w-5" />}{issues.length ? `${issues.length} masalah validasi` : "Validasi dasar lengkap"}</h2>{issues.length ? <ul className="mt-2 space-y-1 text-sm font-medium text-amber-800">{issues.map((issue) => <li key={issue}>• {issue}</li>)}</ul> : null}
          </section>
          {save.error ? <p role="alert" className="text-sm font-bold text-rose-600">{save.error.message}</p> : null}
          {message ? <p role="alert" className="text-sm font-bold text-amber-700">{message}</p> : null}
          <div className="sticky bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-slate-950 p-4 text-white shadow-xl"><p className="text-xs font-semibold text-slate-300">{dirty ? "Ada perubahan yang belum disimpan." : "Belum ada perubahan."}</p><button disabled={!dirty || save.isPending} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40">{save.isPending ? "Menyimpan..." : "Simpan override"}</button></div>
        </form>
        {showPreview ? <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-slate-200/80 xl:sticky xl:top-4"><p className="text-xs font-bold text-blue-600">Preview siswa</p>{passageHtml ? <div className="prose prose-sm mt-4 max-w-none rounded-xl bg-slate-50 p-4" dangerouslySetInnerHTML={{ __html: passageHtml }} /> : null}{questionHtml ? <div className="mt-5 text-lg font-bold leading-8" dangerouslySetInnerHTML={{ __html: questionHtml }} /> : <div className="mt-5 text-lg font-bold leading-8">{text}</div>}<div className="mt-5 space-y-2">{options.map((option, index) => <div key={index} className="flex gap-3 rounded-xl border border-slate-200 p-3"><span className="font-black text-blue-600">{String.fromCharCode(65 + index)}</span><span className="text-sm font-semibold">{option}</span></div>)}</div></aside> : null}
      </div>
    </div>
  );
}

function EditorSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) { return <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><h2 className="text-lg font-extrabold text-slate-950">{title}</h2>{description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}<div className="mt-5 space-y-4">{children}</div></section>; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block text-sm font-bold text-slate-700">{label}{children}</label>; }
function EditorLoading() { return <div className="mx-auto max-w-6xl space-y-4">{[0, 1, 2].map((item) => <div key={item} className="h-40 animate-pulse rounded-2xl bg-white" />)}</div>; }
function EditorError({ message }: { message: string }) { return <div className="mx-auto grid min-h-80 max-w-3xl place-items-center rounded-2xl bg-white p-8 text-center ring-1 ring-rose-200"><div><ExclamationTriangleIcon className="mx-auto h-10 w-10 text-rose-500" /><h1 className="mt-3 text-xl font-black">Soal tidak dapat dibuka</h1><p className="mt-2 text-sm text-slate-500">{message}</p><Link href="/admin/jlpt-exams" className="mt-4 inline-block font-bold text-blue-600">Kembali ke daftar paket</Link></div></div>; }
