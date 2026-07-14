"use client";

import { trpc } from "@/lib/trpc/client";
import { BarList, EmptyState, MetricCard, formatDuration } from "@/components/admin/KaigoMonitoringShared";

export default function MogiDashboardPage() {
  const { data, isLoading, error } = trpc.adminMogi.dashboard.useQuery();

  if (isLoading) {
    return <div className="h-80 animate-pulse rounded-2xl bg-white" />;
  }

  if (error || !data) {
    return <EmptyState title="Dashboard MOGI belum bisa dimuat" description={error?.message ?? "Coba muat ulang halaman."} />;
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Dashboard MOGI</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Ringkasan operasional 模擬試験 berdasarkan data ujian, sesi, dan jawaban siswa.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="Total ujian" value={data.summary.totalExams} hint={`${data.summary.activeExams} aktif`} />
        <MetricCard label="Total soal" value={data.summary.totalQuestions} />
        <MetricCard label="Siswa pernah mengerjakan" value={data.summary.practicedStudents} hint={`${data.summary.notStartedStudents} belum mulai`} />
        <MetricCard label="Siswa aktif 7 hari" value={data.summary.active7d} />
        <MetricCard label="Total sesi" value={data.summary.totalSessions} />
        <MetricCard label="Total jawaban" value={data.summary.totalAnswers} />
        <MetricCard label="Rata-rata nilai" value={`${data.summary.avgScore}%`} />
        <MetricCard label="Rata-rata durasi" value={formatDuration(data.summary.avgDurationSeconds)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Aktivitas per hari</h2>
          <div className="mt-4">
            {data.dailyActivity.length ? <BarList items={data.dailyActivity} labelKey="date" valueKey="sessions" /> : <EmptyState title="Belum ada aktivitas" description="Sesi MOGI akan muncul setelah siswa mulai mengerjakan." />}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Siswa aktif per hari</h2>
          <div className="mt-4">
            {data.activeStudentsByDay.length ? <BarList items={data.activeStudentsByDay} labelKey="date" valueKey="students" /> : <EmptyState title="Belum ada siswa aktif" description="Aktivitas siswa MOGI 30 hari terakhir akan tampil di sini." />}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Distribusi status sesi</h2>
          <div className="mt-4">
            {data.statusDistribution.length ? <BarList items={data.statusDistribution} labelKey="status" valueKey="count" /> : <EmptyState title="Belum ada sesi" description="Status sesi akan tampil setelah ada attempt." />}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Nilai rata-rata per ujian</h2>
          <div className="mt-4">
            {data.scoreByExam.length ? <BarList items={data.scoreByExam} labelKey="round" valueKey="avg_score" /> : <EmptyState title="Belum ada nilai" description="Nilai rata-rata dihitung dari session score siswa." />}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="text-sm font-black text-slate-950">Soal paling sering salah</h2>
          <div className="mt-4">
            {data.mostWrongQuestions.length ? <BarList items={data.mostWrongQuestions} labelKey="number" valueKey="wrong_count" /> : <EmptyState title="Belum ada jawaban salah" description="Daftar ini dihitung dari jawaban aktual siswa." />}
          </div>
        </section>
      </div>
    </div>
  );
}
