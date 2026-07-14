"use client";

import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { BarList, EmptyState, formatDuration, MetricCard } from "@/components/admin/KaigoMonitoringShared";

export default function KaigoMonitoringDashboardPage() {
  const { data, isLoading } = trpc.adminKaigoMonitoring.dashboard.useQuery();
  const { data: questionStats } = trpc.adminKaigoMonitoring.questionStats.useQuery();

  if (isLoading) return <div className="h-96 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Dashboard belum tersedia" description="Data monitoring akan tampil setelah ada aktivitas latihan." />;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Dashboard Monitoring</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Ringkasan aktivitas belajar aktual dari attempt dan jawaban siswa.</p>
        </div>
        <Link href="/admin/kaigofukushi/monitoring-siswa" className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white">Lihat Siswa</Link>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Total siswa" value={data.summary.totalStudents} />
        <MetricCard label="Aktif 7 hari" value={data.summary.active7d} />
        <MetricCard label="Aktif 30 hari" value={data.summary.active30d} />
        <MetricCard label="Pernah latihan" value={data.summary.practicedStudents} />
        <MetricCard label="Belum mulai" value={data.summary.notStartedStudents} />
        <MetricCard label="Tidak aktif > 7 hari" value={data.summary.inactive7d} />
        <MetricCard label="Total sesi" value={data.summary.totalSessions} />
        <MetricCard label="Soal dijawab" value={data.summary.totalAnswers} />
        <MetricCard label="Rata-rata akurasi" value={`${data.summary.avgAccuracy}%`} />
        <MetricCard label="Rata-rata durasi" value={formatDuration(data.summary.avgDurationSeconds)} />
        <MetricCard label="Soal pernah dikerjakan" value={questionStats?.summary.answeredQuestions ?? 0} />
        <MetricCard label="Jawaban salah" value={`${questionStats?.summary.wrongPercentage ?? 0}%`} />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel title="Aktivitas 30 Hari">
          {data.dailyActivity.length ? <BarList items={data.dailyActivity} labelKey="date" valueKey="sessions" /> : <p className="text-xs font-semibold text-slate-500">Belum ada aktivitas.</p>}
        </Panel>
        <Panel title="Siswa Aktif per Hari">
          {data.activeStudentsByDay.length ? <BarList items={data.activeStudentsByDay} labelKey="date" valueKey="students" /> : <p className="text-xs font-semibold text-slate-500">Belum ada aktivitas.</p>}
        </Panel>
        <Panel title="Rata-rata Akurasi per Bidang">
          {data.accuracyBySubject.length ? <BarList items={data.accuracyBySubject} labelKey="subjectName" valueKey="accuracy" /> : <p className="text-xs font-semibold text-slate-500">Belum ada jawaban.</p>}
        </Panel>
        <Panel title="Distribusi Status">
          <BarList items={data.statusDistribution} labelKey="status" valueKey="count" />
        </Panel>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel title="Soal Paling Sering Salah">
          <div className="space-y-2">
            {questionStats?.mostWrong.length ? questionStats.mostWrong.map((item) => (
              <div key={item.questionId} className="flex items-center justify-between rounded-xl bg-rose-50/50 px-3 py-2 text-xs">
                <span className="font-bold text-slate-700">{item.year} No. {item.number} · {item.subjectName}</span>
                <span className="font-black text-rose-700">{item.wrong}/{item.total}</span>
              </div>
            )) : <p className="text-xs font-semibold text-slate-500">Belum ada statistik soal.</p>}
          </div>
        </Panel>
        <Panel title="Bidang Akurasi Terendah">
          {questionStats?.lowestSubjects.length ? <BarList items={questionStats.lowestSubjects} labelKey="subjectName" valueKey="accuracy" /> : <p className="text-xs font-semibold text-slate-500">Belum ada statistik bidang.</p>}
        </Panel>
      </section>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-black text-slate-950">{title}</h2>
      {children}
    </div>
  );
}
