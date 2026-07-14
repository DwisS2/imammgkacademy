"use client";

import Link from "next/link";
import { use, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, BarList, EmptyState, MetricCard, StatusBadge, formatDateTime, formatDuration } from "@/components/admin/KaigoMonitoringShared";

type Tab = "overview" | "participants" | "questions" | "analytics" | "settings";
type ParticipantFilter = "all" | "not_started" | "in_progress" | "completed" | "active_7d" | "inactive_7d" | "low_score";
type ParticipantSort = "name" | "lastActivityAt" | "attemptCount" | "scorePercent" | "answered" | "durationSeconds";
type SortDirection = "asc" | "desc";

type ExamSettingsForm = {
  round: string;
  title: string;
  source: string;
  totalQuestions: number;
  passingScore: number;
  isActive: boolean;
};

type QuestionStat = {
  questionId: string;
  number: number;
  theme: string | null;
  correct: number;
  wrong: number;
  skipped: number;
  wrongRate: number;
};

function downloadCsv(file: { filename: string; content: string }) {
  const blob = new Blob([file.content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.filename;
  link.click();
  URL.revokeObjectURL(url);
}

function percent(value: number, total: number) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

const inputClass = "w-full rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-[#F97316]";

export default function MogiExamDetailPage(props: { params: Promise<{ examId: string }> }) {
  const { examId } = use(props.params);
  const utils = trpc.useUtils();
  const [tab, setTab] = useState<Tab>("overview");
  const [participantPage, setParticipantPage] = useState(1);
  const [participantSearch, setParticipantSearch] = useState("");
  const [participantActivity, setParticipantActivity] = useState<ParticipantFilter>("all");
  const [participantSort, setParticipantSort] = useState<ParticipantSort>("lastActivityAt");
  const [participantSortDir, setParticipantSortDir] = useState<SortDirection>("desc");
  const [questionPage, setQuestionPage] = useState(1);
  const [questionSearch, setQuestionSearch] = useState("");
  const [settings, setSettings] = useState<ExamSettingsForm | null>(null);
  const [duplicateId, setDuplicateId] = useState(`${examId}-copy`);

  const detail = trpc.adminMogi.examDetail.useQuery({ examId });
  const participants = trpc.adminMogi.examParticipants.useQuery({
    examId,
    page: participantPage,
    limit: 20,
    search: participantSearch || undefined,
    activity: participantActivity,
    sortBy: participantSort,
    sortDir: participantSortDir,
  });
  const questions = trpc.adminMogi.listQuestions.useQuery({ examId, page: questionPage, pageSize: 20, search: questionSearch || undefined });
  const analytics = trpc.adminMogi.examAnalytics.useQuery({ examId }, { enabled: tab === "analytics" || tab === "overview" });

  const updateExam = trpc.adminMogi.updateExam.useMutation({
    onSuccess: () => {
      utils.adminMogi.examDetail.invalidate({ examId });
      utils.adminMogi.listExams.invalidate();
    },
  });
  const archiveExam = trpc.adminMogi.archiveExam.useMutation({
    onSuccess: () => {
      utils.adminMogi.examDetail.invalidate({ examId });
      utils.adminMogi.listExams.invalidate();
    },
  });
  const duplicateExam = trpc.adminMogi.duplicateExam.useMutation({
    onSuccess: (result) => {
      utils.adminMogi.listExams.invalidate();
      setDuplicateId(`${result.examId}-copy`);
    },
  });
  const deleteQuestion = trpc.adminMogi.deleteQuestion.useMutation({
    onSuccess: () => {
      utils.adminMogi.listQuestions.invalidate({ examId });
      utils.adminMogi.examDetail.invalidate({ examId });
      utils.adminMogi.examAnalytics.invalidate({ examId });
    },
  });
  const exportParticipants = trpc.adminMogi.exportExamParticipantsCsv.useMutation({ onSuccess: downloadCsv });
  const exportAnalytics = trpc.adminMogi.exportExamAnalyticsCsv.useMutation({ onSuccess: downloadCsv });

  if (detail.isLoading) return <div className="h-80 animate-pulse rounded-2xl bg-white" />;
  if (detail.error || !detail.data) return <EmptyState title="Ujian MOGI tidak ditemukan" description={detail.error?.message ?? "Periksa kembali ID ujian."} />;

  const { exam, overview } = detail.data;
  const currentSettings = settings ?? {
    round: exam.round,
    title: exam.title,
    source: exam.source,
    totalQuestions: exam.totalQuestions,
    passingScore: exam.passingScore,
    isActive: exam.isActive,
  };
  const tabs: { key: Tab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "participants", label: "Peserta" },
    { key: "questions", label: "Bank Soal" },
    { key: "analytics", label: "Analitik" },
    { key: "settings", label: "Pengaturan" },
  ];

  const saveSettings = (event: React.FormEvent) => {
    event.preventDefault();
    updateExam.mutate({ id: examId, ...currentSettings });
  };

  const runDuplicate = () => {
    if (!duplicateId.trim()) return;
    duplicateExam.mutate({
      sourceExamId: examId,
      id: duplicateId.trim(),
      round: `${currentSettings.round} Copy`,
      title: currentSettings.title,
      source: currentSettings.source,
      passingScore: currentSettings.passingScore,
      isActive: false,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout / Detail Ujian</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{exam.round}</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{exam.title}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/kaigofukushi/mogi/daftar-ujian" className="rounded-xl bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm">Daftar Ujian</Link>
          <AdminLinkButton href={`/admin/kaigofukushi/mogi/riwayat-pengerjaan?examId=${examId}`}>Riwayat</AdminLinkButton>
        </div>
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-600">{exam.id}</span>
          <StatusBadge status={exam.isArchived ? "Diarsipkan" : exam.isActive ? "Aktif" : "Tidak aktif"} />
          <span className="text-xs font-bold text-slate-500">Sumber: {exam.source}</span>
          <span className="text-xs font-bold text-slate-500">Passing: {exam.passingScore}%</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {tabs.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`rounded-xl px-3 py-2 text-[11px] font-black transition ${tab === item.key ? "bg-[#0c1827] text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {tab === "overview" && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-4">
            <MetricCard label="Total soal" value={overview.totalQuestions} />
            <MetricCard label="Peserta pernah mencoba" value={overview.participantCount} />
            <MetricCard label="Belum mulai" value={overview.notStartedStudents} />
            <MetricCard label="Sedang mengerjakan" value={overview.inProgressStudents} />
            <MetricCard label="Selesai" value={overview.completedStudents} />
            <MetricCard label="Rata-rata nilai" value={`${overview.avgScore}%`} />
            <MetricCard label="Nilai tinggi/rendah" value={`${overview.highScore}% / ${overview.lowScore}%`} />
            <MetricCard label="Durasi rata-rata" value={formatDuration(overview.avgDurationSeconds)} />
          </div>
          <section className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
              <h2 className="text-sm font-black text-slate-950">Aktivitas terbaru</h2>
              <div className="mt-4">
                <BarList items={(analytics.data?.activityByDay ?? []).slice(-10)} valueKey="attempts" labelKey="date" />
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="text-sm font-black text-slate-950">Status peserta</h2>
              <div className="mt-4 space-y-3">
                {[
                  ["Belum mulai", overview.notStartedStudents],
                  ["Sedang mengerjakan", overview.inProgressStudents],
                  ["Selesai", overview.completedStudents],
                ].map(([label, value]) => (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between text-xs font-black text-slate-600"><span>{label}</span><span>{value}</span></div>
                    <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-[#F97316]" style={{ width: `${percent(Number(value), overview.notStartedStudents + overview.participantCount)}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {tab === "participants" && (
        <div className="space-y-4">
          <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-6">
            <input value={participantSearch} onChange={(event) => { setParticipantSearch(event.target.value); setParticipantPage(1); }} placeholder="Cari nama/email" className={`${inputClass} md:col-span-2`} />
            <select value={participantActivity} onChange={(event) => { setParticipantActivity(event.target.value as ParticipantFilter); setParticipantPage(1); }} className={inputClass}>
              <option value="all">Semua status</option>
              <option value="not_started">Belum mulai</option>
              <option value="in_progress">Sedang mengerjakan</option>
              <option value="completed">Selesai</option>
              <option value="active_7d">Aktif 7 hari</option>
              <option value="inactive_7d">Tidak aktif</option>
              <option value="low_score">Nilai rendah</option>
            </select>
            <select value={participantSort} onChange={(event) => setParticipantSort(event.target.value as ParticipantSort)} className={inputClass}>
              <option value="lastActivityAt">Terakhir aktif</option>
              <option value="name">Nama</option>
              <option value="attemptCount">Attempt</option>
              <option value="scorePercent">Nilai</option>
              <option value="answered">Progres</option>
              <option value="durationSeconds">Durasi</option>
            </select>
            <select value={participantSortDir} onChange={(event) => setParticipantSortDir(event.target.value as SortDirection)} className={inputClass}>
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
            <button onClick={() => exportParticipants.mutate({ examId, search: participantSearch || undefined, activity: participantActivity, sortBy: participantSort, sortDir: participantSortDir, limit: 5000 })} className="rounded-xl bg-[#F97316] px-3 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300" disabled={exportParticipants.isPending}>
              Export
            </button>
          </div>
          <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
            {participants.isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !participants.data?.items.length ? (
              <EmptyState title="Tidak ada peserta sesuai filter" description="Ubah filter atau tunggu siswa mulai MOGI Tryout ini." />
            ) : (
              <table className="w-full text-left text-xs">
                <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Siswa</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Progres</th><th className="px-4 py-3 text-right">Nilai</th><th className="px-4 py-3 text-right">Benar/Salah/Skip</th><th className="px-4 py-3">Durasi</th><th className="px-4 py-3">Terakhir aktif</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {participants.data.items.map((item) => (
                    <tr key={item.id} className="hover:bg-orange-50/20">
                      <td className="px-4 py-4"><p className="font-black text-slate-900">{item.name || "Tanpa nama"}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-500">{item.email}</p></td>
                      <td className="px-4 py-4"><div className="flex flex-col gap-1"><StatusBadge status={item.activityStatus} /><StatusBadge status={item.performanceStatus} /></div></td>
                      <td className="px-4 py-4 text-right font-black">{item.latestAnswered}/{item.latestTotalQuestions || overview.totalQuestions}</td>
                      <td className="px-4 py-4 text-right font-black">{item.latestScore}%</td>
                      <td className="px-4 py-4 text-right font-black">{item.latestCorrect}/{item.latestWrong}/{item.latestSkipped}</td>
                      <td className="px-4 py-4 font-semibold">{formatDuration(item.totalDurationSeconds)}</td>
                      <td className="px-4 py-4 font-semibold">{formatDateTime(item.lastActivityAt)}</td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <AdminLinkButton href={`/admin/kaigofukushi/mogi/monitoring-siswa/${item.id}`}>Detail</AdminLinkButton>
                          {item.latestAttemptId ? <AdminLinkButton href={`/admin/kaigofukushi/mogi/riwayat-pengerjaan/${item.latestAttemptId}`}>Attempt</AdminLinkButton> : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {participants.data && participants.data.totalPages > 1 && (
            <div className="flex items-center justify-end gap-2">
              <button disabled={participantPage <= 1} onClick={() => setParticipantPage((current) => current - 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Prev</button>
              <span className="text-xs font-black text-slate-500">{participantPage} / {participants.data.totalPages}</span>
              <button disabled={participantPage >= participants.data.totalPages} onClick={() => setParticipantPage((current) => current + 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Next</button>
            </div>
          )}
        </div>
      )}

      {tab === "questions" && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <input value={questionSearch} onChange={(event) => { setQuestionSearch(event.target.value); setQuestionPage(1); }} placeholder="Cari nomor, tema, atau pertanyaan" className={`${inputClass} md:max-w-md`} />
            <div className="flex gap-2">
              <AdminLinkButton href={`/admin/kaigofukushi/mogi/bank-soal?examId=${examId}`}>Tambah / Edit Soal</AdminLinkButton>
              <button onClick={() => exportAnalytics.mutate({ examId })} className="rounded-xl bg-[#F97316] px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-white">Export Analitik Soal</button>
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
            {questions.isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !questions.data?.questions.length ? (
              <EmptyState title="Belum ada soal" description="Tambahkan soal dari bank soal MOGI untuk ujian ini." />
            ) : (
              <table className="w-full text-left text-xs">
                <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">No</th><th className="px-4 py-3">Tema & Pertanyaan</th><th className="px-4 py-3 text-right">Riwayat</th><th className="px-4 py-3 text-right">Jawaban</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {questions.data.questions.map((question) => (
                    <tr key={question.id}>
                      <td className="px-4 py-4 font-black">{question.number}</td>
                      <td className="px-4 py-4"><p className="font-black text-slate-900">{question.theme || "Tanpa tema"}</p><p className="mt-1 line-clamp-2 max-w-2xl text-[11px] font-semibold text-slate-500">{question.questionTranslationId || question.questionJa.replace(/<[^>]+>/g, "")}</p></td>
                      <td className="px-4 py-4 text-right font-black">{question.answerCount ?? 0} jawaban / {question.attemptCount ?? 0} sesi</td>
                      <td className="px-4 py-4 text-right font-black">{question.answer}</td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => {
                            const used = (question.answerCount ?? 0) > 0;
                            const ok = window.confirm(used ? "Soal sudah pernah digunakan. Soal akan diarsipkan dan riwayat siswa tetap utuh. Lanjutkan?" : "Soal belum digunakan. Hapus permanen?");
                            if (ok) deleteQuestion.mutate({ id: question.id });
                          }}
                          className="rounded-xl bg-rose-50 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-rose-700"
                          disabled={deleteQuestion.isPending}
                        >
                          {(question.answerCount ?? 0) > 0 ? "Arsipkan" : "Hapus"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {tab === "analytics" && (
        <div className="space-y-4">
          {analytics.isLoading ? <div className="h-64 animate-pulse rounded-2xl bg-white" /> : !analytics.data ? (
            <EmptyState title="Analitik belum tersedia" description="Data analitik akan muncul setelah siswa mulai mengerjakan ujian." />
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-4">
                <MetricCard label="Peserta" value={analytics.data.summary.participants} />
                <MetricCard label="Median nilai" value={`${analytics.data.summary.medianScore}%`} />
                <MetricCard label="Passing rate" value={`${analytics.data.summary.passingRate}%`} />
                <MetricCard label="Durasi rata-rata" value={formatDuration(analytics.data.summary.avgDurationSeconds)} />
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <section className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between"><h2 className="text-sm font-black text-slate-950">Distribusi nilai</h2><button onClick={() => exportAnalytics.mutate({ examId })} className="text-[10px] font-black uppercase text-[#F97316]">Export</button></div>
                  <div className="mt-4"><BarList items={analytics.data.scoreDistribution} valueKey="count" labelKey="bucket" /></div>
                </section>
                <section className="rounded-2xl bg-white p-5 shadow-sm">
                  <h2 className="text-sm font-black text-slate-950">Distribusi durasi</h2>
                  <div className="mt-4"><BarList items={analytics.data.durationDistribution} valueKey="count" labelKey="bucket" /></div>
                </section>
                <section className="rounded-2xl bg-white p-5 shadow-sm">
                  <h2 className="text-sm font-black text-slate-950">Aktivitas harian</h2>
                  <div className="mt-4"><BarList items={analytics.data.activityByDay.slice(-10)} valueKey="attempts" labelKey="date" /></div>
                </section>
              </div>
              <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
                <h2 className="px-2 py-2 text-sm font-black text-slate-950">Soal perlu perhatian</h2>
                <table className="w-full text-left text-xs">
                  <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">No</th><th className="px-4 py-3">Tema</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Skipped</th><th className="rounded-r-xl px-4 py-3 text-right">% Salah</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {(analytics.data.questionStats as QuestionStat[]).map((question) => (
                      <tr key={question.questionId}>
                        <td className="px-4 py-4 font-black">{question.number}</td>
                        <td className="px-4 py-4 font-semibold">{question.theme || "-"}</td>
                        <td className="px-4 py-4 text-right font-black">{question.correct}</td>
                        <td className="px-4 py-4 text-right font-black">{question.wrong}</td>
                        <td className="px-4 py-4 text-right font-black">{question.skipped}</td>
                        <td className="px-4 py-4 text-right font-black text-rose-600">{question.wrongRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </>
          )}
        </div>
      )}

      {tab === "settings" && (
        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <form onSubmit={saveSettings} className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-black text-slate-950">Pengaturan ujian</h2>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Ronde"><input className={inputClass} value={currentSettings.round} onChange={(event) => setSettings({ ...currentSettings, round: event.target.value })} required /></Field>
              <Field label="Sumber"><input className={inputClass} value={currentSettings.source} onChange={(event) => setSettings({ ...currentSettings, source: event.target.value })} required /></Field>
              <Field label="Judul"><input className={`${inputClass} md:col-span-2`} value={currentSettings.title} onChange={(event) => setSettings({ ...currentSettings, title: event.target.value })} required /></Field>
              <Field label="Total soal"><input type="number" className={inputClass} value={currentSettings.totalQuestions} onChange={(event) => setSettings({ ...currentSettings, totalQuestions: Number(event.target.value) })} min={1} required /></Field>
              <Field label="Passing score"><input type="number" className={inputClass} value={currentSettings.passingScore} onChange={(event) => setSettings({ ...currentSettings, passingScore: Number(event.target.value) })} min={1} max={100} required /></Field>
            </div>
            <label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 text-xs font-black text-slate-700">
              <input type="checkbox" checked={currentSettings.isActive} onChange={(event) => setSettings({ ...currentSettings, isActive: event.target.checked })} />
              Aktifkan ujian untuk siswa
            </label>
            <button type="submit" disabled={updateExam.isPending} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300">Simpan Pengaturan</button>
          </form>

          <aside className="space-y-4">
            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <h2 className="text-sm font-black text-slate-950">Duplicate ujian</h2>
              <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">Menyalin section dan soal aktif saja. Sesi, attempt, jawaban, dan riwayat siswa tidak disalin.</p>
              <input className={`${inputClass} mt-4`} value={duplicateId} onChange={(event) => setDuplicateId(event.target.value)} placeholder="exam-id-baru" />
              <button onClick={runDuplicate} disabled={duplicateExam.isPending} className="mt-3 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300">Duplicate sebagai draft</button>
              {duplicateExam.data ? <p className="mt-2 text-xs font-bold text-emerald-700">Tersalin: {duplicateExam.data.questionsCopied} soal.</p> : null}
              {duplicateExam.error ? <p className="mt-2 text-xs font-bold text-rose-700">{duplicateExam.error.message}</p> : null}
            </section>
            <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-black text-rose-700">Archive guard</h2>
              <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">Jika ujian sudah punya sesi, sistem akan mengarsipkan dan menonaktifkan ujian. Riwayat attempt tetap dapat dibuka.</p>
              <button
                onClick={() => {
                  const message = overview.attemptCount > 0 ? `Ujian memiliki ${overview.attemptCount} sesi. Ujian akan diarsipkan, bukan dihapus permanen. Lanjutkan?` : "Ujian belum pernah dikerjakan. Ujian dapat dihapus permanen. Lanjutkan?";
                  if (window.confirm(message)) archiveExam.mutate({ id: examId });
                }}
                disabled={archiveExam.isPending || exam.isArchived}
                className="mt-3 w-full rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-rose-700 disabled:opacity-50"
              >
                {exam.isArchived ? "Sudah diarsipkan" : overview.attemptCount > 0 ? "Arsipkan Ujian" : "Hapus Ujian"}
              </button>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
