"use client";

import { useRef, useState } from "react";
import { trpc } from "@/lib/trpc/client";

export function ExamAudio({ src, strict, attemptId, questionId, consumed }: { src: string; strict: boolean; attemptId: string; questionId: string; consumed: boolean }) {
  const [token, setToken] = useState<string | null>(null);
  const [playbackStarted, setPlaybackStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const claim = trpc.jlptMockExam.claimAudioPlayback.useMutation();
  const accessUrl = `${src}?attemptId=${encodeURIComponent(attemptId)}&attemptQuestionId=${encodeURIComponent(questionId)}${token ? `&token=${encodeURIComponent(token)}` : ""}`;
  if (!strict) return <audio aria-label="Audio soal" className="mt-5 w-full" src={accessUrl} controls />;
  if (consumed && !token) return <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-500">Audio sudah diputar. Replay dinonaktifkan pada Mode Ujian.</div>;
  const play = async () => {
    const element = audioRef.current;
    if (!element) return;
    try { element.src = accessUrl; await element.play(); setPlaybackStarted(true); } catch { element.pause(); element.removeAttribute("src"); element.load(); }
  };
  const prepare = async () => { const result = await claim.mutateAsync({ attemptId, attemptQuestionId: questionId }); if (result.token) setToken(result.token); };
  return <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4"><p className="text-xs font-bold text-slate-600">Audio diputar satu kali tanpa pause, seek, atau replay.</p>{token ? <audio ref={audioRef} aria-label="Audio ujian sekali putar" preload="none" controls={false} className="hidden" /> : null}{!token ? <button disabled={claim.isPending} onClick={() => void prepare()} className="mt-3 rounded-lg bg-slate-950 px-4 py-2 text-xs font-black text-white disabled:opacity-50">{claim.isPending ? "Menyiapkan..." : "Siapkan Audio"}</button> : !playbackStarted ? <button onClick={() => void play()} className="mt-3 rounded-lg bg-[#F97316] px-4 py-2 text-xs font-black text-white">Putar Audio Sekali</button> : <p aria-live="polite" className="mt-3 text-xs font-black text-[#EA580C]">Audio sedang diputar…</p>}{claim.error ? <p className="mt-2 text-xs font-bold text-red-600">{claim.error.message}</p> : null}</div>;
}

export function QuestionTools({ attemptId, questionId, initialNote, bookmarked }: { attemptId: string; questionId: string; initialNote: string; bookmarked: boolean }) {
  const [note, setNote] = useState(initialNote);
  const [message, setMessage] = useState("");
  const utils = trpc.useUtils();
  const toggleBookmark = trpc.jlptMockExam.toggleBookmark.useMutation({
    onSuccess: ({ bookmarked: nextBookmarked }) => {
      utils.jlptMockExam.getAttempt.setData({ attemptId }, (previous) => previous ? {
        ...previous,
        bookmarks: nextBookmarked
          ? [...new Set([...previous.bookmarks, questionId])]
          : previous.bookmarks.filter((id) => id !== questionId),
      } : previous);
    },
  });
  const saveNote = trpc.jlptMockExam.saveNote.useMutation();
  const reportQuestion = trpc.jlptMockExam.reportQuestion.useMutation();
  return <div className="mt-6 rounded-xl border border-slate-200 p-4"><div className="flex flex-wrap gap-2"><button disabled={toggleBookmark.isPending} onClick={() => toggleBookmark.mutate({ questionId })} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-black">{bookmarked ? "Hapus bookmark" : "Bookmark"}</button><button onClick={() => { const detail = window.prompt("Jelaskan masalah pada soal ini (opsional)") ?? undefined; if (detail !== undefined) reportQuestion.mutate({ questionId, category: "other", message: detail }, { onSuccess: () => setMessage("Laporan terkirim") }); }} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-black text-red-700">Laporkan soal</button></div><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Catatan pribadi..." className="mt-3 min-h-24 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-[#F97316]" /><button disabled={saveNote.isPending} onClick={() => saveNote.mutate({ questionId, content: note }, { onSuccess: () => setMessage("Catatan tersimpan") })} className="mt-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-black text-white disabled:opacity-50">Simpan catatan</button>{message ? <p className="mt-2 text-xs font-bold text-emerald-600">{message}</p> : null}{(saveNote.error || reportQuestion.error) ? <p className="mt-2 text-xs font-bold text-red-600">{saveNote.error?.message || reportQuestion.error?.message}</p> : null}</div>;
}
