"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc/client";

const levels = ["N5", "N4", "N3", "N2", "N1"] as const;
const weekdayOptions = [
  { value: 1, label: "Sen" }, { value: 2, label: "Sel" }, { value: 3, label: "Rab" },
  { value: 4, label: "Kam" }, { value: 5, label: "Jum" }, { value: 6, label: "Sab" }, { value: 0, label: "Min" },
];

type GeneratedExercise = {
  id: string;
  label: string;
  title: string;
  sourceCitations: Array<{ chunkId: string; sourceTitle: string; sourceHref: string | null; page: number | null; timestampSeconds: number | null }>;
  questions: Array<{ id: number; prompt: string; options: string[]; citations: Array<{ chunkId: string; sourceTitle: string; sourceHref: string | null; page: number | null; timestampSeconds: number | null }> }>;
};

type GeneratedResult = { score: number; officialScore: boolean; results: Array<{ orderIndex: number; correct: boolean; correctAnswer: string; explanation: string }> };

function mutationMessage(error: { data?: { code?: string } | null; message: string } | null) {
  if (!error) return null;
  if (error.data?.code === "TOO_MANY_REQUESTS" && /token/i.test(error.message)) return "Batas token harian tercapai. Coba lagi setelah kuota diperbarui.";
  if (error.data?.code === "TOO_MANY_REQUESTS") return "Batas permintaan atau concurrency tercapai. Tunggu sebentar lalu coba lagi.";
  if (error.data?.code === "GATEWAY_TIMEOUT" || error.data?.code === "TIMEOUT") return "Provider melewati batas waktu 20 detik. Coba lagi.";
  if (error.data?.code === "SERVICE_UNAVAILABLE") return "Provider AI sedang tidak tersedia.";
  if (error.data?.code === "BAD_GATEWAY") return "Output AI gagal divalidasi dan tidak ditampilkan. Coba lagi.";
  if (error.data?.code === "PRECONDITION_FAILED") return error.message;
  if (error.data?.code === "FORBIDDEN" && /ujian aktif/i.test(error.message)) return "AI tidak tersedia selama ujian aktif.";
  if (error.data?.code === "FORBIDDEN") return "Fitur belum aktif untuk paket Anda atau sedang dinonaktifkan admin.";
  return `Permintaan gagal: ${error.message}`;
}

function scheduleSessions(value: unknown) {
  if (!value || typeof value !== "object" || !("sessions" in value) || !Array.isArray(value.sessions)) return [];
  return value.sessions.filter((item): item is { date: string; title: string; minutes: number } => Boolean(item && typeof item === "object" && "date" in item && typeof item.date === "string" && "title" in item && typeof item.title === "string" && "minutes" in item && typeof item.minutes === "number"));
}

function evidenceWindow(value: { from: string | Date; to: string | Date } | null) {
  if (!value) return "window tidak tersedia";
  return `${new Date(value.from).toLocaleDateString("id-ID")}–${new Date(value.to).toLocaleDateString("id-ID")}`;
}

export function AiLearningDashboard() {
  const utils = trpc.useUtils();
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const capabilities = trpc.ai.getCapabilities.useQuery();
  const profile = trpc.ai.getLearningProfile.useQuery();
  const recommendations = trpc.ai.listRecommendations.useQuery();
  const conversations = trpc.ai.listConversations.useQuery();
  const [level, setLevel] = useState<(typeof levels)[number]>("N3");
  const [targetDate, setTargetDate] = useState(() => new Date(Date.now() + 90 * 86_400_000).toISOString().slice(0, 10));
  const [weekdays, setWeekdays] = useState([1, 3, 6]);
  const [minutes, setMinutes] = useState(30);
  const [topic, setTopic] = useState("");
  const [exercise, setExercise] = useState<GeneratedExercise | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [generatedResult, setGeneratedResult] = useState<GeneratedResult | null>(null);

  const capability = (feature: string) => capabilities.data?.features.find((item) => item.feature === feature);
  const adaptive = trpc.ai.generateAdaptiveSession.useMutation();
  const planner = trpc.ai.generateStudyPlan.useMutation();
  const generate = trpc.ai.generateSupplementaryExercise.useMutation({ onSuccess: (data) => { setExercise(data); setAnswers({}); setGeneratedResult(null); } });
  const submitGenerated = trpc.ai.submitGeneratedAttempt.useMutation({ onSuccess: setGeneratedResult });
  const deleteConversation = trpc.ai.deleteConversation.useMutation({ onSuccess: () => utils.ai.listConversations.invalidate() });
  const weaknessCategories = useMemo(() => profile.data?.weaknesses.map((item) => item.category) ?? [], [profile.data]);
  const sessions = scheduleSessions(planner.data?.schedule);

  return <div className="space-y-8">
    {capabilities.isLoading ? <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">Memuat status fitur AI…</div> : capabilities.error ? <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">Status fitur AI gagal dimuat. <button type="button" className="font-black underline" onClick={() => capabilities.refetch()}>Coba lagi</button></div> : null}
    <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <article className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-400">Profil belajar deterministik</p>
        {profile.isLoading ? <p className="mt-5 text-sm text-slate-300">Menghitung evidence belajar…</p> : profile.error ? <div className="mt-5 text-sm text-rose-300">Profil gagal dimuat. <button className="underline" onClick={() => profile.refetch()}>Coba lagi</button></div> : profile.data?.confidence === "insufficient_data" ? <div className="mt-5"><p className="text-2xl font-black">Data belum cukup</p><p className="mt-2 text-sm leading-6 text-slate-300">Tersedia {profile.data.sampleSize} evidence. Selesaikan sedikitnya 5 jawaban agar sistem tidak membuat personalisasi palsu.</p></div> : <div className="mt-5"><div className="flex items-end gap-3"><strong className="text-5xl font-black">{profile.data?.accuracy}%</strong><span className="pb-1 text-sm text-slate-300">akurasi · confidence {profile.data?.confidence}</span></div><p className="mt-3 text-xs text-slate-400">{profile.data?.sampleSize} evidence · label: calculation</p></div>}
      </article>
      <article className="rounded-3xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Weakness & rekomendasi</p>
        {recommendations.isLoading ? <p className="mt-5 text-sm text-slate-500">Menyusun ranking dari evidence…</p> : recommendations.error ? <div className="mt-5 text-sm text-rose-700">Rekomendasi gagal dimuat. <button className="underline" onClick={() => recommendations.refetch()}>Coba lagi</button></div> : !recommendations.data?.length ? <p className="mt-5 text-sm leading-6 text-slate-500">Belum ada rekomendasi faktual. Ini normal bila evidence tipis atau belum ada source berizin yang dipublikasikan.</p> : <div className="mt-4 space-y-3">{recommendations.data.slice(0, 4).map((item) => <div key={item.id} className="rounded-2xl bg-orange-50 p-4"><div className="flex items-center justify-between gap-3"><strong className="text-slate-950">#{item.rank} {item.title}</strong><span className="rounded-full bg-white px-2 py-1 text-[10px] font-black uppercase text-orange-700">{item.module}</span></div><p className="mt-2 text-sm text-slate-600">{item.reason}</p><p className="mt-1 text-xs text-slate-400">Weakness: {item.weakness} · evidence {evidenceWindow(item.evidenceWindow)}</p>{item.href ? <Link href={item.href} className="mt-2 inline-block text-xs font-black text-orange-700 underline">Buka materi →</Link> : null}</div>)}</div>}
      </article>
    </section>

    <section className="grid gap-5 lg:grid-cols-2">
      <article className="rounded-3xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Latihan adaptif resmi</p><h2 className="mt-2 text-2xl font-black text-slate-950">Buat sesi dari weakness aktual</h2><p className="mt-2 text-sm leading-6 text-slate-500">Memakai soal resmi verified, tidak mengulang soal 14 hari terakhir, dan dapat direproduksi dari input yang sama.</p>
        <label className="mt-5 block text-xs font-black uppercase text-slate-500">Level<select value={level} onChange={(event) => setLevel(event.target.value as (typeof levels)[number])} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900">{levels.map((item) => <option key={item}>{item}</option>)}</select></label>
        <button type="button" disabled={!capability("generated_practice")?.enabled || adaptive.isPending || profile.data?.confidence === "insufficient_data" || !weaknessCategories.some((category) => category.startsWith("jlpt:"))} onClick={() => adaptive.mutate({ level, limit: 10 })} className="mt-4 w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-black text-white disabled:opacity-40">{adaptive.isPending ? "Menyeleksi soal…" : "Buat Sesi Adaptif"}</button>
        {adaptive.data ? <Link href={adaptive.data.href} className="mt-4 block rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-black text-emerald-800">Sesi siap · {adaptive.data.questionCount} soal — Mulai sekarang →</Link> : null}
        {mutationMessage(adaptive.error) ? <p className="mt-3 text-sm text-rose-700">{mutationMessage(adaptive.error)}</p> : null}
        {!capability("generated_practice")?.enabled && !capabilities.isLoading ? <p className="mt-3 text-sm text-amber-700">Latihan adaptif dinonaktifkan untuk paket ini.</p> : null}
      </article>

      <article className="rounded-3xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600">Planner deterministik</p><h2 className="mt-2 text-2xl font-black text-slate-950">Jadwal menuju target ujian</h2>
        <div className="mt-5 grid grid-cols-2 gap-3"><label className="text-xs font-black uppercase text-slate-500">Target level<select value={level} onChange={(event) => setLevel(event.target.value as (typeof levels)[number])} className="mt-2 block w-full rounded-xl border border-slate-200 p-3 text-sm">{levels.map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-black uppercase text-slate-500">Tanggal target<input type="date" min={today} value={targetDate} onChange={(event) => setTargetDate(event.target.value)} className="mt-2 block w-full rounded-xl border border-slate-200 p-3 text-sm" /></label></div>
        <div className="mt-4 flex flex-wrap gap-2">{weekdayOptions.map((day) => <button type="button" key={day.value} onClick={() => setWeekdays((current) => current.includes(day.value) ? current.filter((value) => value !== day.value) : [...current, day.value])} className={`rounded-full px-3 py-2 text-xs font-black ${weekdays.includes(day.value) ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"}`}>{day.label}</button>)}</div>
        <label className="mt-4 block text-xs font-black uppercase text-slate-500">Menit per sesi<input type="number" min={10} max={240} value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} className="mt-2 block w-full rounded-xl border border-slate-200 p-3 text-sm" /></label>
        <button type="button" disabled={!capability("planner")?.enabled || planner.isPending || !weekdays.length || targetDate < today} onClick={() => planner.mutate({ targetLevel: level, targetDate, startDate: today, availableWeekdays: weekdays, minutesPerSession: minutes })} className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-black text-white disabled:opacity-40">{planner.isPending ? "Menyusun jadwal…" : "Buat Study Plan"}</button>
        {mutationMessage(planner.error) ? <p className="mt-3 text-sm text-rose-700">{mutationMessage(planner.error)}</p> : null}
        {planner.data && !sessions.length ? <p className="mt-3 text-sm text-amber-700">Tidak ada sesi yang cocok pada rentang tanggal dan availability ini.</p> : null}
        {sessions.length ? <div className="mt-4 max-h-64 space-y-2 overflow-auto">{sessions.slice(0, 20).map((session) => <div key={`${session.date}-${session.title}`} className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 p-3 text-sm"><span><strong>{session.date}</strong> · {session.title}</span><span className="text-xs font-bold text-emerald-700">{session.minutes} menit</span></div>)}</div> : null}
      </article>
    </section>

    <section className="rounded-3xl border border-slate-200 bg-white p-6">
      <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Latihan suplementer</p><h2 className="mt-2 text-2xl font-black text-slate-950">Latihan berlabel “Dibuat AI”</h2><p className="mt-2 text-sm leading-6 text-slate-500">Hanya dibuat dari source dengan izin derivative. Skornya disimpan terpisah dan tidak pernah masuk nilai atau readiness resmi.</p></div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row"><input value={topic} onChange={(event) => setTopic(event.target.value)} maxLength={200} placeholder="Topik, misalnya pola ～ながら" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm" /><button type="button" disabled={!capability("generated_practice")?.enabled || generate.isPending || !topic.trim()} onClick={() => generate.mutate({ topic, level, count: 5 })} className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-black text-white disabled:opacity-40">{generate.isPending ? "Memvalidasi latihan…" : "Buat 5 Soal"}</button></div>
      {mutationMessage(generate.error) ? <p className="mt-3 text-sm text-rose-700">{mutationMessage(generate.error)}</p> : null}
      {exercise ? <div className="mt-6 border-t border-slate-100 pt-6"><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-orange-800">{exercise.label}</span><h3 className="text-lg font-black">{exercise.title}</h3></div><div className="mt-5 space-y-5">{exercise.questions.map((question) => <fieldset key={question.id} className="rounded-2xl bg-slate-50 p-4"><legend className="px-1 text-sm font-black">{question.id + 1}. {question.prompt}</legend><div className="mt-3 grid gap-2">{question.options.map((option) => <label key={option} className="flex cursor-pointer gap-3 rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200"><input type="radio" name={`generated-${question.id}`} checked={answers[String(question.id)] === option} onChange={() => setAnswers((current) => ({ ...current, [String(question.id)]: option }))} />{option}</label>)}</div><div className="mt-3 flex flex-wrap gap-2 text-[10px] text-slate-500">{question.citations.map((citation) => citation.sourceHref ? <a key={citation.chunkId} href={citation.sourceHref} className="font-black text-orange-700 underline">Buka {citation.sourceTitle}</a> : <span key={citation.chunkId}>{citation.sourceTitle}</span>)}</div></fieldset>)}</div><button type="button" disabled={submitGenerated.isPending || Object.keys(answers).length !== exercise.questions.length} onClick={() => submitGenerated.mutate({ exerciseId: exercise.id, answers })} className="mt-5 rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white disabled:opacity-40">Periksa Latihan AI</button></div> : null}
      {mutationMessage(submitGenerated.error) ? <p role="alert" className="mt-3 text-sm text-rose-700">{mutationMessage(submitGenerated.error)} <button type="button" disabled={submitGenerated.isPending || !exercise} onClick={() => exercise && submitGenerated.mutate({ exerciseId: exercise.id, answers })} className="font-black underline">Coba lagi</button></p> : null}
      {generatedResult ? <div className="mt-5 rounded-2xl border border-violet-200 bg-violet-50 p-5"><p className="text-xl font-black text-violet-950">Skor latihan AI: {generatedResult.score}%</p><p className="mt-1 text-xs font-bold text-violet-700">Bukan skor resmi · tidak memengaruhi readiness</p><div className="mt-4 space-y-3">{generatedResult.results.map((result) => <div key={result.orderIndex} className="text-sm"><strong>{result.correct ? "Benar" : `Jawaban benar: ${result.correctAnswer}`}</strong><p className="mt-1 text-slate-600">{result.explanation}</p></div>)}</div></div> : null}
    </section>

    <section className="rounded-3xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-black text-slate-950">Riwayat percakapan</h2><p className="mt-1 text-sm text-slate-500">Percakapan terhapus otomatis maksimal 30 hari. Anda dapat menghapusnya lebih awal kapan saja.</p>{conversations.isLoading ? <p className="mt-4 text-sm text-slate-500">Memuat riwayat…</p> : conversations.error ? <p className="mt-4 text-sm text-rose-700">Riwayat gagal dimuat. <button className="underline" onClick={() => conversations.refetch()}>Coba lagi</button></p> : conversations.data?.length ? <div className="mt-4 divide-y divide-slate-100">{conversations.data.map((conversation) => <div key={conversation.id} className="flex items-center justify-between gap-4 py-3"><div className="min-w-0"><p className="truncate text-sm font-black">{conversation.title || "Percakapan tanpa judul"}</p><p className="text-xs text-slate-400">{conversation.feature} · {new Date(conversation.updatedAt).toLocaleString("id-ID")}</p></div><button type="button" disabled={deleteConversation.isPending} onClick={() => deleteConversation.mutate({ conversationId: conversation.id })} className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-black text-rose-700 disabled:opacity-40">Hapus</button></div>)}</div> : <p className="mt-4 text-sm text-slate-500">Belum ada percakapan tersimpan.</p>}{deleteConversation.error ? <p role="alert" className="mt-3 text-sm text-rose-700">Riwayat gagal dihapus: {deleteConversation.error.message}. Silakan coba lagi.</p> : null}</section>
  </div>;
}
