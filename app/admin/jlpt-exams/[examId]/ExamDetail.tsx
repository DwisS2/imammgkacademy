"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { inferRouterOutputs } from "@trpc/server";
import {
  ArrowLeftIcon,
  ArrowPathIcon,
  BookOpenIcon,
  CheckCircleIcon,
  DocumentMagnifyingGlassIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  MusicalNoteIcon,
  PencilSquareIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import type { AppRouter } from "@/lib/trpc/routers/_app";
import {
  EXAM_TABS,
  type ExamTab,
  clampPage,
  completenessLabel,
  extractExamPeriod,
  formatDuration,
  questionIssues,
  sectionLabel,
  statusLabel,
  totalDuration,
} from "@/lib/jlpt/admin-exam-view";

const inputClass = "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-400";

export function ExamDetail({ examId }: { examId: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const tabParam = params.get("tab");
  const tab: ExamTab = EXAM_TABS.includes(tabParam as ExamTab) ? tabParam as ExamTab : "ringkasan";
  const overview = trpc.adminJlptMockExam.getExamOverview.useQuery({ examId }, { retry: false });

  function updateUrl(next: Record<string, string | number | boolean | undefined>, resetPage = false) {
    const search = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (value == null || value === "" || value === false) search.delete(key);
      else search.set(key, String(value));
    });
    if (resetPage) search.delete("page");
    router.replace(`${pathname}?${search.toString()}`, { scroll: false });
  }

  if (overview.isLoading) return <DetailLoading />;
  if (overview.isError) return <ErrorState message={overview.error.message} retry={() => overview.refetch()} />;
  if (!overview.data) return null;
  const { exam } = overview.data;
  const period = extractExamPeriod(exam.title);

  return (
    <div className="mx-auto max-w-[1500px] space-y-5">
      <header>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/admin/jlpt-exams" className="text-blue-600 hover:underline">Paket Ujian JLPT</Link><span>/</span><span aria-current="page" className="truncate">{exam.title}</span>
        </nav>
        <Link href="/admin/jlpt-exams" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"><ArrowLeftIcon className="h-4 w-4" /> Kembali ke paket</Link>
        <div className="mt-3 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">{exam.title}</h1>
              <span className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-black text-white">{exam.level}</span>
              <StatusBadge status={exam.status} />
            </div>
            <p className="mt-2 text-sm font-medium text-slate-500">{period.label} · {formatDuration(totalDuration(exam.sectionDurations))} total durasi</p>
          </div>
          <Link target="_blank" href="/jlpt-exam" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"><EyeIcon className="h-5 w-5" /> Lihat portal siswa</Link>
        </div>
        <nav aria-label="Bagian paket" className="mt-5 flex gap-1 overflow-x-auto border-b border-slate-200">
          {EXAM_TABS.map((value) => <button key={value} type="button" onClick={() => updateUrl({ tab: value === "ringkasan" ? undefined : value })} aria-current={tab === value ? "page" : undefined} className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold capitalize outline-none transition focus-visible:bg-blue-50 ${tab === value ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-900"}`}>{value}</button>)}
        </nav>
      </header>

      {tab === "ringkasan" && <OverviewTab data={overview.data} />}
      {tab === "soal" && <QuestionsTab examId={examId} params={params} updateUrl={updateUrl} />}
      {tab === "attempts" && <AttemptsTab examId={examId} params={params} updateUrl={updateUrl} />}
      {tab === "laporan" && <ReportsTab examId={examId} params={params} updateUrl={updateUrl} />}
      {tab === "pengaturan" && <SettingsTab data={overview.data} />}
    </div>
  );
}

type RouterOutputs = inferRouterOutputs<AppRouter>;
type OverviewData = RouterOutputs["adminJlptMockExam"]["getExamOverview"];

function OverviewTab({ data }: { data: OverviewData }) {
  const { counts, exam } = data;
  const total = counts.totalQuestions;
  const missingExplanations = Math.max(0, total - counts.explanations);
  const missingAnswers = Math.max(0, total - counts.answers);
  const missingMedia = Math.max(0, counts.listening - counts.listeningWithAudio);
  const readiness = completenessLabel({ totalQuestions: total, missingAnswers, missingExplanations, missingMedia });
  const issues = [
    missingAnswers ? `${missingAnswers} soal belum memiliki kunci jawaban valid` : null,
    missingExplanations ? `${missingExplanations} soal belum memiliki pembahasan` : null,
    missingMedia ? `${missingMedia} soal mendengarkan belum memiliki audio` : null,
    counts.openReports ? `${counts.openReports} laporan soal masih terbuka` : null,
  ].filter(Boolean) as string[];
  return (
    <>
      <section aria-label="Metrik paket" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={BookOpenIcon} label="Total soal" value={total} hint={`${counts.publishedQuestions} berstatus diterbitkan`} tone="blue" />
        <SummaryCard icon={CheckCircleIcon} label="Pembahasan lengkap" value={`${counts.explanations}/${total}`} hint={missingExplanations ? `${missingExplanations} perlu dilengkapi` : "Semua tersedia"} tone="emerald" />
        <SummaryCard icon={MusicalNoteIcon} label="Audio listening" value={`${counts.listeningWithAudio}/${counts.listening}`} hint={missingMedia ? `${missingMedia} audio belum tersedia` : "Media siap"} tone="violet" />
        <SummaryCard icon={UserGroupIcon} label="Attempt" value={counts.attempts} hint={`${counts.completedAttempts} selesai`} tone="amber" />
      </section>
      <div className="grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-extrabold text-slate-950">Kesiapan paket</h2><p className="mt-1 text-sm text-slate-500">Validasi dihitung dari konten efektif sumber dan override.</p></div><span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${issues.length ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"}`}>{readiness}</span></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Progress label="Kunci jawaban" value={counts.answers} total={total} />
            <Progress label="Pembahasan" value={counts.explanations} total={total} />
            <Progress label="Audio listening" value={counts.listeningWithAudio} total={counts.listening} />
          </div>
          {issues.length ? <div className="mt-5 rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200"><h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-900"><ExclamationTriangleIcon className="h-5 w-5" /> Perlu diperiksa</h3><ul className="mt-2 space-y-1 text-sm font-medium text-amber-800">{issues.map((issue) => <li key={issue}>• {issue}</li>)}</ul></div> : <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200">Semua pemeriksaan konten dasar terpenuhi.</div>}
        </section>
        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80">
          <h2 className="text-lg font-extrabold text-slate-950">Pembagian section</h2>
          <div className="mt-4 space-y-3">{data.sections.map((section) => <div key={section.sectionCode} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="font-bold text-slate-700">{sectionLabel(section.sectionCode)}</span><span className="tabular-nums text-sm font-black text-slate-950">{section.count} soal</span></div>)}</div>
          <dl className="mt-5 border-t border-slate-100 pt-4 text-sm"><div className="flex justify-between gap-4"><dt className="text-slate-500">Aktivitas terakhir</dt><dd className="font-bold text-slate-800">{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(data.latestActivityAt))}</dd></div><div className="mt-3 flex justify-between gap-4"><dt className="text-slate-500">Status paket</dt><dd className="font-bold">{statusLabel(exam.status)}</dd></div></dl>
        </section>
      </div>
    </>
  );
}

function QuestionsTab({ examId, params, updateUrl }: { examId: string; params: URLSearchParams; updateUrl: (next: Record<string, string | number | boolean | undefined>, reset?: boolean) => void }) {
  const query = {
    examId, search: params.get("q") ?? "", section: params.get("section") || undefined, subsection: params.get("mondai") || undefined,
    explanation: (params.get("explanation") || undefined) as "complete" | "missing" | undefined,
    answer: (params.get("answer") || undefined) as "complete" | "missing" | undefined,
    media: (params.get("media") || undefined) as "available" | "missing" | undefined,
    issuesOnly: params.get("issues") === "true", sort: (params.get("sort") || "source") as "source" | "updated_desc",
    page: clampPage(params.get("page")), pageSize: 25,
  };
  const [search, setSearch] = useState(query.search);
  const questions = trpc.adminJlptMockExam.listExamQuestions.useQuery(query, { placeholderData: (previous) => previous });
  const sections = Array.from(new Set(questions.data?.facets.map((item) => item.sectionCode).filter(Boolean) ?? []));
  const subsections = Array.from(new Set(questions.data?.facets.filter((item) => !query.section || item.sectionCode === query.section).map((item) => item.subsectionName).filter(Boolean) ?? []));
  const grouped = useMemo(() => {
    const result = new Map<string, QuestionItem[]>();
    for (const question of questions.data?.items ?? []) {
      const key = `${question.adminSection ?? "unmapped"}::${question.subsectionName ?? "Tanpa Mondai"}`;
      result.set(key, [...(result.get(key) ?? []), question]);
    }
    return result;
  }, [questions.data?.items]);
  const totalPages = Math.max(1, Math.ceil((questions.data?.total ?? 0) / query.pageSize));
  return (
    <section className="space-y-4">
      <form onSubmit={(event) => { event.preventDefault(); updateUrl({ q: search }, true); }} className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 lg:grid-cols-[minmax(220px,1.4fr)_repeat(6,minmax(130px,.7fr))_auto]">
        <label className="relative"><span className="sr-only">Cari teks soal</span><MagnifyingGlassIcon className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><input className={`${inputClass} pl-9`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari teks soal..." /></label>
        <Select label="Section" value={query.section ?? ""} onChange={(value) => updateUrl({ section: value, mondai: undefined }, true)}><option value="">Semua section</option>{sections.map((section) => <option value={section} key={section}>{sectionLabel(section)}</option>)}</Select>
        <Select label="Mondai" value={query.subsection ?? ""} onChange={(value) => updateUrl({ mondai: value }, true)}><option value="">Semua Mondai</option>{subsections.map((item) => <option key={item}>{item}</option>)}</Select>
        <Select label="Pembahasan" value={query.explanation ?? ""} onChange={(value) => updateUrl({ explanation: value }, true)}><option value="">Semua pembahasan</option><option value="complete">Lengkap</option><option value="missing">Belum tersedia</option></Select>
        <Select label="Kunci jawaban" value={query.answer ?? ""} onChange={(value) => updateUrl({ answer: value }, true)}><option value="">Semua kunci</option><option value="complete">Tersedia</option><option value="missing">Belum tersedia</option></Select>
        <Select label="Media" value={query.media ?? ""} onChange={(value) => updateUrl({ media: value }, true)}><option value="">Semua media</option><option value="available">Tersedia</option><option value="missing">Tidak tersedia</option></Select>
        <Select label="Urutkan" value={query.sort} onChange={(value) => updateUrl({ sort: value }, true)}><option value="source">Urutan sumber</option><option value="updated_desc">Terakhir diperbarui</option></Select>
        <label className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-700"><input type="checkbox" checked={query.issuesOnly} onChange={(event) => updateUrl({ issues: event.target.checked }, true)} className="h-4 w-4 accent-blue-600" /> Bermasalah</label>
        <button type="button" onClick={() => { setSearch(""); updateUrl({ q: undefined, section: undefined, mondai: undefined, explanation: undefined, answer: undefined, media: undefined, issues: undefined, sort: undefined, page: undefined }); }} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-blue-600 hover:bg-blue-50"><ArrowPathIcon className="h-4 w-4" /> Reset</button>
      </form>
      {questions.isLoading ? <RowsLoading /> : questions.isError ? <ErrorState message={questions.error.message} retry={() => questions.refetch()} /> : !questions.data?.items.length ? <EmptyState title="Soal tidak ditemukan" description="Tidak ada soal yang cocok dengan filter saat ini." /> : (
        <div className="space-y-4">{Array.from(grouped.entries()).map(([key, items]) => {
          const [section, subsection] = key.split("::");
          return <article key={key} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80"><header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3"><div><p className="text-xs font-bold text-blue-600">{sectionLabel(section)}</p><h2 className="font-extrabold text-slate-950">{subsection}</h2></div><span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-200">{items.length} soal di halaman ini</span></header><div className="overflow-x-auto"><table className="w-full min-w-[1050px] text-left text-sm"><thead className="text-xs text-slate-500"><tr><th className="px-5 py-3">No.</th><th>Soal</th><th>Kunci</th><th>Pembahasan</th><th>Media</th><th>Diperbarui</th><th className="pr-5 text-right">Tindakan</th></tr></thead><tbody>{items.map((question) => <QuestionRow key={question.id} examId={examId} question={question} returnQuery={params.toString()} />)}</tbody></table></div></article>;
        })}</div>
      )}
      {questions.data?.total ? <Pagination page={query.page} totalPages={totalPages} total={questions.data.total} noun="soal" onPage={(page) => updateUrl({ page })} /> : null}
    </section>
  );
}

type QuestionItem = RouterOutputs["adminJlptMockExam"]["listExamQuestions"]["items"][number];
function QuestionRow({ examId, question, returnQuery }: { examId: string; question: QuestionItem; returnQuery: string }) {
  const issues = questionIssues(question);
  const media = Boolean(question.audioUrl || question.imageUrls?.length);
  return <tr className={`border-t border-slate-100 align-top ${issues.length ? "bg-amber-50/25" : ""}`}><td className="px-5 py-4 font-black tabular-nums text-slate-700">{question.questionNumber ?? (question.orderIndex != null ? question.orderIndex + 1 : "—")}</td><td className="max-w-lg py-4 pr-5"><p className="line-clamp-2 font-semibold leading-6 text-slate-900">{question.questionText || "Teks soal kosong"}</p><div className="mt-1.5 flex flex-wrap gap-1.5">{question.passageHtml ? <Tag tone="slate">Ada bacaan</Tag> : null}{question.hasOverride ? <Tag tone="blue">Override admin</Tag> : null}{issues.map((issue) => <Tag key={issue} tone="amber">{issue}</Tag>)}</div></td><td className="py-4"><Tag tone={question.correctAnswer && /^[A-D]$/.test(question.correctAnswer) ? "emerald" : "amber"}>{question.correctAnswer && /^[A-D]$/.test(question.correctAnswer) ? `Pilihan ${question.correctAnswer}` : "Belum tersedia"}</Tag></td><td className="py-4"><Tag tone={question.explanation?.trim() ? "emerald" : "amber"}>{question.explanation?.trim() ? "Lengkap" : "Belum tersedia"}</Tag></td><td className="py-4"><Tag tone={media ? "violet" : question.sectionCode === "listening" ? "rose" : "slate"}>{question.audioUrl ? "Audio tersedia" : question.imageUrls?.length ? `${question.imageUrls.length} gambar` : "Tanpa media"}</Tag></td><td className="py-4 pr-4 text-xs font-medium text-slate-500">{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(question.updatedAt))}</td><td className="py-4 pr-5 text-right"><Link href={`/admin/jlpt-exams/${encodeURIComponent(examId)}/questions/${encodeURIComponent(question.id)}/edit?return=${encodeURIComponent(returnQuery)}`} className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50"><PencilSquareIcon className="h-4 w-4" /> Edit</Link></td></tr>;
}

function AttemptsTab({ examId, params, updateUrl }: { examId: string; params: URLSearchParams; updateUrl: (next: Record<string, string | number | boolean | undefined>) => void }) {
  const query = { examId, search: params.get("attemptQ") ?? "", status: (params.get("attemptStatus") || undefined) as "active" | "completed" | "abandoned" | undefined, page: clampPage(params.get("attemptPage")), pageSize: 20 };
  const [search, setSearch] = useState(query.search);
  const attempts = trpc.adminJlptMockExam.listExamAttempts.useQuery(query, { placeholderData: (previous) => previous });
  const totalPages = Math.max(1, Math.ceil((attempts.data?.total ?? 0) / query.pageSize));
  return <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80"><form onSubmit={(event) => { event.preventDefault(); updateUrl({ attemptQ: search, attemptPage: undefined }); }} className="grid gap-3 border-b border-slate-100 p-4 md:grid-cols-[1fr_240px_auto]"><input className={inputClass} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama atau email siswa..." aria-label="Cari attempt" /><Select label="Status attempt" value={query.status ?? ""} onChange={(value) => updateUrl({ attemptStatus: value, attemptPage: undefined })}><option value="">Semua status</option><option value="active">Sedang dikerjakan</option><option value="completed">Selesai</option><option value="abandoned">Ditinggalkan</option></Select><button type="button" onClick={() => { setSearch(""); updateUrl({ attemptQ: undefined, attemptStatus: undefined, attemptPage: undefined }); }} className="px-3 text-sm font-bold text-blue-600">Reset</button></form>{attempts.isLoading ? <RowsLoading /> : attempts.isError ? <ErrorState message={attempts.error.message} retry={() => attempts.refetch()} /> : !attempts.data?.items.length ? <EmptyState title="Belum ada attempt" description="Attempt untuk paket ini akan tampil di sini." /> : <><div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50/70 text-xs text-slate-500"><tr><th className="px-5 py-3">Siswa</th><th>Mode</th><th>Status</th><th>Progress</th><th>Skor</th><th>Mulai</th><th className="pr-5 text-right">Detail</th></tr></thead><tbody>{attempts.data.items.map(({ attempt, userName, userEmail }) => <tr key={attempt.id} className="border-t border-slate-100"><td className="px-5 py-4"><p className="font-bold text-slate-900">{userName || "Tanpa nama"}</p><p className="text-xs text-slate-500">{userEmail}</p></td><td className="capitalize">{attempt.mode === "exam" ? "Ujian" : "Latihan"}</td><td><Tag tone={attempt.status === "completed" ? "emerald" : attempt.status === "active" ? "blue" : "slate"}>{statusLabel(attempt.status)}</Tag></td><td className="tabular-nums">{attempt.answered}/{attempt.totalQuestions}</td><td className="font-black tabular-nums">{attempt.status === "completed" ? `${attempt.scorePercent}%` : "—"}</td><td className="text-xs text-slate-500">{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(attempt.startedAt))}</td><td className="pr-5 text-right"><Link className="font-bold text-blue-600 hover:underline" href={`/admin/jlpt/riwayat-pengerjaan/${attempt.id}`}>Buka riwayat</Link></td></tr>)}</tbody></table></div><Pagination page={query.page} totalPages={totalPages} total={attempts.data.total} noun="attempt" onPage={(page) => updateUrl({ attemptPage: page })} /></>}</section>;
}

function ReportsTab({ examId, params, updateUrl }: { examId: string; params: URLSearchParams; updateUrl: (next: Record<string, string | number | boolean | undefined>) => void }) {
  const utils = trpc.useUtils();
  const query = { examId, status: (params.get("reportStatus") || undefined) as "open" | "resolved" | "dismissed" | undefined, page: clampPage(params.get("reportPage")), pageSize: 20 };
  const reports = trpc.adminJlptMockExam.listExamReports.useQuery(query, { placeholderData: (previous) => previous });
  const resolve = trpc.adminJlptMockExam.resolveReport.useMutation({ onSuccess: () => { utils.adminJlptMockExam.listExamReports.invalidate({ examId }); utils.adminJlptMockExam.getExamOverview.invalidate({ examId }); } });
  const totalPages = Math.max(1, Math.ceil((reports.data?.total ?? 0) / query.pageSize));
  return <section className="space-y-4"><div className="flex justify-end"><Select label="Status laporan" value={query.status ?? ""} onChange={(value) => updateUrl({ reportStatus: value, reportPage: undefined })}><option value="">Semua status</option><option value="open">Perlu ditinjau</option><option value="resolved">Selesai</option><option value="dismissed">Ditolak</option></Select></div>{reports.isLoading ? <RowsLoading /> : reports.isError ? <ErrorState message={reports.error.message} retry={() => reports.refetch()} /> : !reports.data?.items.length ? <EmptyState title="Tidak ada laporan" description="Tidak ada laporan soal untuk filter ini." /> : reports.data.items.map(({ report, questionText, questionNumber, reporter }) => <article key={report.id} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap gap-2"><Tag tone={report.status === "open" ? "amber" : "slate"}>{statusLabel(report.status)}</Tag><Tag tone="blue">{report.category.replaceAll("_", " ")}</Tag></div><h2 className="mt-3 font-bold text-slate-950">Soal {questionNumber ?? "—"} · {questionText}</h2><p className="mt-2 text-sm text-slate-600">{report.message || "Tanpa pesan tambahan"}</p><p className="mt-3 text-xs text-slate-400">Dilaporkan oleh {reporter} · {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(report.createdAt))}</p></div>{report.status === "open" ? <div className="flex shrink-0 gap-2"><button disabled={resolve.isPending} onClick={() => resolve.mutate({ reportId: report.id, status: "resolved" })} className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">Tandai selesai</button><button disabled={resolve.isPending} onClick={() => resolve.mutate({ reportId: report.id, status: "dismissed" })} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">Tolak</button></div> : null}</div></article>)}{reports.data?.total ? <Pagination page={query.page} totalPages={totalPages} total={reports.data.total} noun="laporan" onPage={(page) => updateUrl({ reportPage: page })} /> : null}</section>;
}

function SettingsTab({ data }: { data: OverviewData }) {
  const utils = trpc.useUtils();
  const [title, setTitle] = useState(data.exam.title);
  const [durations, setDurations] = useState(data.exam.sectionDurations);
  const [message, setMessage] = useState<string | null>(null);
  const dirty = title !== data.exam.title || JSON.stringify(durations) !== JSON.stringify(data.exam.sectionDurations);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const save = trpc.adminJlptMockExam.updateExamSettings.useMutation({ onSuccess: () => { setMessage("Perubahan pengaturan tersimpan."); utils.adminJlptMockExam.getExamOverview.invalidate({ examId: data.exam.id }); } });
  const status = trpc.adminJlptMockExam.setExamStatus.useMutation({ onSuccess: () => { setMessage("Status publikasi diperbarui."); utils.adminJlptMockExam.getExamOverview.invalidate({ examId: data.exam.id }); } });
  function changeStatus() {
    const next = data.exam.status === "published" ? "draft" : "published";
    const impact = next === "published" ? "Paket akan tersedia di portal ujian siswa." : "Paket tidak lagi dapat dipilih untuk attempt baru.";
    if (window.confirm(`${impact}\n\nLanjutkan?`)) status.mutate({ id: data.exam.id, status: next });
  }
  return <div className="grid gap-5 xl:grid-cols-[1fr_380px]"><form onSubmit={(event) => { event.preventDefault(); setMessage(null); save.mutate({ id: data.exam.id, title, sectionDurations: durations }); }} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><h2 className="text-lg font-extrabold">Identitas dan durasi</h2><p className="mt-1 text-sm text-slate-500">Status publikasi tidak berubah saat bagian ini disimpan.</p><label className="mt-5 block text-sm font-bold text-slate-700">Nama paket<input required maxLength={240} value={title} onChange={(event) => setTitle(event.target.value)} className={`${inputClass} mt-2`} /></label><div className="mt-5 grid gap-4 sm:grid-cols-2">{Object.entries(durations).map(([section, seconds]) => <label key={section} className="text-sm font-bold text-slate-700">{sectionLabel(section)}<span className="mt-1 block text-xs font-medium text-slate-400">Durasi dalam menit</span><input type="number" min={1} max={240} required value={Math.round(seconds / 60)} onChange={(event) => setDurations((current) => ({ ...current, [section]: Number(event.target.value) * 60 }))} className={`${inputClass} mt-2`} /></label>)}</div>{save.error ? <p role="alert" className="mt-4 text-sm font-bold text-rose-600">{save.error.message}</p> : null}{message ? <p role="status" className="mt-4 text-sm font-bold text-emerald-700">{message}</p> : null}<div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4"><p className="text-xs font-semibold text-slate-500">{dirty ? "Ada perubahan yang belum disimpan." : "Semua perubahan tersimpan."}</p><button disabled={!dirty || save.isPending} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45">{save.isPending ? "Menyimpan..." : "Simpan pengaturan"}</button></div></form><aside className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><h2 className="text-lg font-extrabold">Publikasi</h2><div className="mt-4"><StatusBadge status={data.exam.status} /></div><p className="mt-4 text-sm leading-6 text-slate-600">{data.exam.status === "published" ? "Paket dapat dipilih siswa untuk memulai attempt baru. Mengubahnya menjadi draft tidak menghapus attempt atau snapshot lama." : "Paket draft tidak tersedia untuk attempt baru. Publikasikan setelah seluruh validasi konten terpenuhi."}</p><button disabled={status.isPending} onClick={changeStatus} className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-bold ${data.exam.status === "published" ? "border border-amber-300 text-amber-700 hover:bg-amber-50" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}>{status.isPending ? "Memperbarui..." : data.exam.status === "published" ? "Jadikan draft" : "Publikasikan paket"}</button>{status.error ? <p role="alert" className="mt-3 text-sm font-bold text-rose-600">{status.error.message}</p> : null}</aside></div>;
}

function SummaryCard({ icon: Icon, label, value, hint, tone }: { icon: typeof BookOpenIcon; label: string; value: string | number; hint: string; tone: "blue" | "emerald" | "violet" | "amber" }) {
  const colors = { blue: "bg-blue-50 text-blue-600", emerald: "bg-emerald-50 text-emerald-600", violet: "bg-violet-50 text-violet-600", amber: "bg-amber-50 text-amber-600" };
  return <article className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${colors[tone]}`}><Icon className="h-6 w-6" /></span><div><p className="text-2xl font-black tabular-nums text-slate-950">{value}</p><p className="text-sm font-bold text-slate-600">{label}</p><p className="mt-0.5 text-xs text-slate-400">{hint}</p></div></article>;
}
function Progress({ label, value, total }: { label: string; value: number; total: number }) { const percentage = total ? Math.round((value / total) * 100) : 0; return <div className="rounded-xl bg-slate-50 p-4"><div className="flex justify-between gap-3 text-xs font-bold"><span className="text-slate-600">{label}</span><span className="tabular-nums text-slate-900">{value}/{total}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><span className="block h-full rounded-full bg-blue-600" style={{ width: `${percentage}%` }} /></div><p className="mt-2 text-xs font-semibold text-slate-400">{percentage}% lengkap</p></div>; }
function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: React.ReactNode }) { return <label className="min-w-0"><span className="sr-only">{label}</span><select aria-label={label} className={inputClass} value={value} onChange={(event) => onChange(event.target.value)}>{children}</select></label>; }
function Tag({ children, tone }: { children: React.ReactNode; tone: "blue" | "emerald" | "amber" | "violet" | "rose" | "slate" }) { const tones = { blue: "bg-blue-50 text-blue-700 ring-blue-200", emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200", amber: "bg-amber-50 text-amber-800 ring-amber-200", violet: "bg-violet-50 text-violet-700 ring-violet-200", rose: "bg-rose-50 text-rose-700 ring-rose-200", slate: "bg-slate-50 text-slate-600 ring-slate-200" }; return <span className={`inline-flex rounded-md px-2 py-1 text-[11px] font-bold ring-1 ${tones[tone]}`}>{children}</span>; }
function StatusBadge({ status }: { status: string }) { return <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${status === "published" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{statusLabel(status)}</span>; }
function Pagination({ page, totalPages, total, noun, onPage }: { page: number; totalPages: number; total: number; noun: string; onPage: (page: number) => void }) { return <footer className="flex flex-col gap-3 rounded-2xl bg-white px-5 py-4 text-sm ring-1 ring-slate-200/80 sm:flex-row sm:items-center sm:justify-between"><p className="font-medium text-slate-500">{total} {noun}</p><div className="flex items-center gap-2"><button disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-lg border px-3 py-2 font-bold disabled:opacity-40">Sebelumnya</button><span className="px-2 font-bold tabular-nums">{page} / {totalPages}</span><button disabled={page >= totalPages} onClick={() => onPage(page + 1)} className="rounded-lg border px-3 py-2 font-bold disabled:opacity-40">Berikutnya</button></div></footer>; }
function EmptyState({ title, description }: { title: string; description: string }) { return <div className="grid min-h-64 place-items-center rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200/80"><div><DocumentMagnifyingGlassIcon className="mx-auto h-10 w-10 text-slate-300" /><h2 className="mt-3 font-extrabold">{title}</h2><p className="mt-1 text-sm text-slate-500">{description}</p></div></div>; }
function ErrorState({ message, retry }: { message: string; retry: () => void }) { return <div className="grid min-h-64 place-items-center rounded-2xl bg-white p-8 text-center ring-1 ring-rose-200"><div><ExclamationTriangleIcon className="mx-auto h-10 w-10 text-rose-400" /><h2 className="mt-3 font-extrabold">Data tidak dapat dimuat</h2><p className="mt-1 text-sm text-slate-500">{message}</p><button onClick={retry} className="mt-4 font-bold text-blue-600">Coba lagi</button></div></div>; }
function RowsLoading() { return <div className="space-y-2 p-4">{[0, 1, 2, 3, 4].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100" />)}</div>; }
function DetailLoading() { return <div className="space-y-5">{[0, 1, 2].map((item) => <div key={item} className="h-32 animate-pulse rounded-2xl bg-white" />)}</div>; }
