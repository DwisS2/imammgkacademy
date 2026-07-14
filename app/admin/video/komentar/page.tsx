"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

type ReadStatus = "all" | "unread" | "read";
type ReplyStatus = "all" | "unanswered" | "answered";
type SortBy = "priority" | "newest" | "oldest";

const PAGE_SIZE = 20;
const ONE_HOUR_MS = 60 * 60 * 1000;
const ONE_DAY_MS = 24 * ONE_HOUR_MS;

function formatDate(value: unknown) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value as string | Date));
}

function formatRelativeAge(value: unknown) {
  if (!value) return "-";
  const diff = Math.max(0, Date.now() - new Date(value as string | Date).getTime());
  if (diff < ONE_HOUR_MS) return `${Math.max(1, Math.floor(diff / 60_000))} menit lalu`;
  if (diff < ONE_DAY_MS) return `${Math.floor(diff / ONE_HOUR_MS)} jam lalu`;
  return `${Math.floor(diff / ONE_DAY_MS)} hari lalu`;
}

function unresolvedAgeLabel(value: unknown) {
  if (!value) return { tone: "slate" as const, label: "Umur tidak diketahui" };
  const diff = Math.max(0, Date.now() - new Date(value as string | Date).getTime());
  if (diff >= 3 * ONE_DAY_MS) return { tone: "amber" as const, label: `${formatRelativeAge(value)} belum dibalas - terlambat` };
  if (diff >= ONE_DAY_MS) return { tone: "amber" as const, label: `${formatRelativeAge(value)} belum dibalas - perlu perhatian` };
  return { tone: "slate" as const, label: `${formatRelativeAge(value)} belum dibalas - baru` };
}

function StatusPill({ tone, children }: { tone: "amber" | "emerald" | "slate"; children: React.ReactNode }) {
  const className = {
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    slate: "bg-slate-50 text-slate-600 ring-slate-100",
  }[tone];

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] ring-1 ${className}`}>
      {children}
    </span>
  );
}

export default function AdminVideoCommentsInboxPage() {
  const utils = trpc.useUtils();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reply, setReply] = useState("");

  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const search = searchParams.get("search") ?? "";
  const readStatusParam = searchParams.get("readStatus");
  const readStatus: ReadStatus = readStatusParam === "read" || readStatusParam === "unread" ? readStatusParam : "all";
  const replyStatusParam = searchParams.get("replyStatus");
  const replyStatus: ReplyStatus = replyStatusParam === "all" || replyStatusParam === "answered" || replyStatusParam === "unanswered" ? replyStatusParam : "unanswered";
  const playlistId = searchParams.get("playlistId") ?? "";
  const videoId = searchParams.get("videoId") ?? "";
  const dateFrom = searchParams.get("dateFrom") ?? "";
  const dateTo = searchParams.get("dateTo") ?? "";
  const sortByParam = searchParams.get("sortBy");
  const sortBy: SortBy = sortByParam === "newest" || sortByParam === "oldest" ? sortByParam : "priority";

  function updateQuery(updates: Record<string, string | number | null>) {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "" || (key === "page" && value === 1)) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    router.replace(`${pathname}${next.toString() ? `?${next.toString()}` : ""}`, { scroll: false });
  }

  const inboxInput = {
    page,
    limit: PAGE_SIZE,
    search: search || undefined,
    readStatus,
    replyStatus,
    playlistId: playlistId || undefined,
    videoId: videoId || undefined,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    sortBy,
  };

  const inboxQuery = trpc.adminVideo.commentInbox.useQuery(inboxInput, {
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
  const optionsQuery = trpc.adminVideo.commentOptions.useQuery();

  const selectedComment = inboxQuery.data?.items.find((item) => item.id === selectedId) ?? null;

  const filteredVideos = useMemo(() => {
    const videos = optionsQuery.data?.videos ?? [];
    return playlistId ? videos.filter((video) => video.playlistId === playlistId) : videos;
  }, [optionsQuery.data?.videos, playlistId]);

  const invalidateComments = async () => {
    await Promise.all([
      utils.adminVideo.commentInbox.invalidate(),
      utils.adminVideo.commentBadge.invalidate(),
      utils.adminVideo.monitoringDashboard.invalidate(),
      utils.adminVideo.listVideos.invalidate(),
    ]);
  };

  const markReadMutation = trpc.adminVideo.markCommentRead.useMutation({
    onSuccess: invalidateComments,
  });
  const replyMutation = trpc.adminVideo.replyComment.useMutation({
    onSuccess: invalidateComments,
  });

  useEffect(() => {
    if (!selectedComment) {
      return;
    }
    if (!selectedComment.isRead && !markReadMutation.isPending) {
      markReadMutation.mutate({ commentId: selectedComment.id as string, isRead: true });
    }
    // Deliberately keyed by id/read state so opening inbox alone never marks rows read.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedComment?.id, selectedComment?.isRead]);

  const stats = inboxQuery.data?.stats;
  const totalPages = inboxQuery.data?.totalPages ?? 1;
  const hasActiveFilter = Boolean(search || readStatus !== "all" || replyStatus !== "unanswered" || playlistId || videoId || dateFrom || dateTo || sortBy !== "priority");
  const emptyMessage = replyStatus === "unanswered" && !hasActiveFilter
    ? "Semua komentar sudah ditangani."
    : hasActiveFilter
      ? "Tidak ada komentar yang sesuai filter."
      : "Belum ada komentar dari siswa.";

  function resetFilters() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-6 text-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Video Belajar</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight">Inbox Komentar</h1>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-500">
              Komentar siswa yang perlu dibaca dan dibalas. Status dibaca berubah hanya saat komentar dipilih atau tombol status digunakan.
            </p>
          </div>
          <Link
            href="/admin/video/dashboard"
            className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-xs font-black text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100"
          >
            Dashboard Video
          </Link>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold text-slate-500">Total komentar</p>
            <p className="mt-2 text-2xl font-black">{stats?.total ?? 0}</p>
          </div>
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold text-slate-500">Belum dibaca</p>
            <p className="mt-2 text-2xl font-black text-amber-600">{stats?.unread ?? 0}</p>
          </div>
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold text-slate-500">Perlu dibalas</p>
            <p className="mt-2 text-2xl font-black text-orange-600">{stats?.unanswered ?? 0}</p>
          </div>
          <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-xs font-bold text-slate-500">Sudah dibalas</p>
            <p className="mt-2 text-2xl font-black text-emerald-600">{stats?.answered ?? 0}</p>
          </div>
        </section>

        <section className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Cari</span>
              <input
                value={search}
                onChange={(event) => updateQuery({ search: event.target.value.trimStart(), page: 1 })}
                placeholder="Nama, email, video, isi komentar"
                className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold outline-none focus:border-orange-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Status baca</span>
              <select value={readStatus} onChange={(event) => updateQuery({ readStatus: event.target.value === "all" ? "" : event.target.value, page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <option value="all">Semua</option>
                <option value="unread">Belum dibaca</option>
                <option value="read">Sudah dibaca</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Status balasan</span>
              <select value={replyStatus} onChange={(event) => updateQuery({ replyStatus: event.target.value === "unanswered" ? "" : event.target.value, page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <option value="all">Semua</option>
                <option value="unanswered">Belum dibalas</option>
                <option value="answered">Sudah dibalas</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Urutan</span>
              <select value={sortBy} onChange={(event) => updateQuery({ sortBy: event.target.value === "priority" ? "" : event.target.value, page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <option value="priority">Prioritas</option>
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Playlist</span>
              <select value={playlistId} onChange={(event) => updateQuery({ playlistId: event.target.value, videoId: "", page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <option value="">Semua playlist</option>
                {optionsQuery.data?.playlists.map((playlist) => (
                  <option key={playlist.id} value={playlist.id}>{playlist.title}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Video</span>
              <select value={videoId} onChange={(event) => updateQuery({ videoId: event.target.value, page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold">
                <option value="">Semua video</option>
                {filteredVideos.map((video) => (
                  <option key={video.id} value={video.id}>{video.title}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Dari</span>
              <input type="date" value={dateFrom} onChange={(event) => updateQuery({ dateFrom: event.target.value, page: 1 })} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-semibold" />
            </label>
            <label className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Sampai</span>
              <div className="flex gap-2">
                <input type="date" value={dateTo} onChange={(event) => updateQuery({ dateTo: event.target.value, page: 1 })} className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm font-semibold" />
                <button type="button" onClick={resetFilters} className="h-10 rounded-lg px-3 text-xs font-black text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50">Reset</button>
              </div>
            </label>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
            {inboxQuery.isLoading ? (
              <div className="p-8 text-center text-sm font-bold text-slate-500">Memuat komentar...</div>
            ) : inboxQuery.isError ? (
              <div className="p-8 text-center text-sm font-bold text-rose-600">Terdapat masalah saat memuat komentar.</div>
            ) : inboxQuery.data?.items.length === 0 ? (
              <div className="p-8 text-center text-sm font-bold text-slate-500">{emptyMessage}</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {inboxQuery.data?.items.map((comment) => {
                  const age = !comment.adminRepliedAt ? unresolvedAgeLabel(comment.createdAt) : null;
                  return (
                    <button
                      key={comment.id as string}
                      type="button"
                      onClick={() => {
                        setSelectedId(comment.id as string);
                        setReply((comment.adminReply as string | null) ?? "");
                      }}
                      className={`block w-full px-4 py-4 text-left transition hover:bg-slate-50 ${selectedId === (comment.id as string) ? "bg-orange-50/60" : "bg-white"}`}
                    >
                      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-black text-slate-950">{String(comment.userName || comment.userEmail || "Siswa")}</p>
                          <p className="mt-1 truncate text-xs font-bold text-slate-500">{String(comment.videoTitle)} / {String(comment.playlistTitle)}</p>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-2">
                          <StatusPill tone={comment.isRead ? "slate" : "amber"}>{comment.isRead ? "Sudah dibaca" : "Belum dibaca"}</StatusPill>
                          <StatusPill tone={comment.adminRepliedAt ? "emerald" : "amber"}>{comment.adminRepliedAt ? "Sudah dibalas" : "Belum dibalas"}</StatusPill>
                          {age ? <StatusPill tone={age.tone}>{age.label}</StatusPill> : null}
                        </div>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm font-medium leading-6 text-slate-700">{comment.content as string}</p>
                      <p className="mt-2 text-xs font-bold text-slate-400">{formatDate(comment.createdAt)} ({formatRelativeAge(comment.createdAt)})</p>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
              <p className="text-xs font-bold text-slate-500">
                Halaman {page} dari {Math.max(1, totalPages)}
              </p>
              <div className="flex gap-2">
                <button disabled={page <= 1} onClick={() => updateQuery({ page: Math.max(1, page - 1) })} className="rounded-lg px-3 py-2 text-xs font-black ring-1 ring-slate-200 disabled:cursor-not-allowed disabled:opacity-40">Sebelumnya</button>
                <button disabled={page >= totalPages} onClick={() => updateQuery({ page: page + 1 })} className="rounded-lg px-3 py-2 text-xs font-black ring-1 ring-slate-200 disabled:cursor-not-allowed disabled:opacity-40">Berikutnya</button>
              </div>
            </div>
          </div>

          <aside className="rounded-xl bg-white p-4 ring-1 ring-slate-200 xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto">
            {!selectedComment ? (
              <div className="flex min-h-64 items-center justify-center text-center text-sm font-bold leading-6 text-slate-500">
                Pilih komentar untuk membaca detail, menandai status, atau membalas.
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-black">{String(selectedComment.userName || selectedComment.userEmail || "Siswa")}</h2>
                    <p className="mt-1 text-xs font-bold text-slate-500">{formatDate(selectedComment.createdAt)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(null);
                      setReply("");
                    }}
                    className="rounded-lg px-2 py-1 text-xs font-black text-slate-500 ring-1 ring-slate-200"
                  >
                    Tutup
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <StatusPill tone={selectedComment.isRead ? "slate" : "amber"}>{selectedComment.isRead ? "Sudah dibaca" : "Belum dibaca"}</StatusPill>
                  <StatusPill tone={selectedComment.adminRepliedAt ? "emerald" : "amber"}>{selectedComment.adminRepliedAt ? "Sudah dibalas" : "Belum dibalas"}</StatusPill>
                  {!selectedComment.adminRepliedAt ? (
                    <StatusPill tone={unresolvedAgeLabel(selectedComment.createdAt).tone}>
                      {unresolvedAgeLabel(selectedComment.createdAt).label}
                    </StatusPill>
                  ) : null}
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Komentar siswa</p>
                  <p className="mt-3 whitespace-pre-wrap text-sm font-semibold leading-6 text-slate-800">{selectedComment.content as string}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <p className="font-black">{selectedComment.videoTitle as string}</p>
                  <p className="text-xs font-bold text-slate-500">{selectedComment.playlistTitle as string}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedComment.groupId && selectedComment.playlistId ? (
                      <Link href={`/admin/video/${selectedComment.groupId}/${selectedComment.playlistId}`} className="rounded-lg px-3 py-2 text-xs font-black text-orange-700 ring-1 ring-orange-200 hover:bg-orange-50">
                        Buka konteks video
                      </Link>
                    ) : null}
                    <Link href={`/admin/video/monitoring-siswa/${selectedComment.userId}`} className="rounded-lg px-3 py-2 text-xs font-black text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50">
                      Detail siswa
                    </Link>
                  </div>
                </div>

                <label className="block space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Balasan admin</span>
                  <textarea
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    rows={6}
                    className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm font-semibold leading-6 outline-none focus:border-orange-300"
                    placeholder="Tulis jawaban yang akan terlihat oleh siswa..."
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!reply.trim() || replyMutation.isPending}
                    onClick={() => replyMutation.mutate({ commentId: selectedComment.id as string, reply: reply.trim() })}
                    className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-black text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {selectedComment.adminRepliedAt ? "Simpan balasan" : "Balas komentar"}
                  </button>
                  <button
                    type="button"
                    disabled={markReadMutation.isPending}
                    onClick={() => markReadMutation.mutate({ commentId: selectedComment.id as string, isRead: !selectedComment.isRead })}
                    className="rounded-xl px-4 py-2 text-xs font-black text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {selectedComment.isRead ? "Tandai belum dibaca" : "Tandai dibaca"}
                  </button>
                </div>

                {selectedComment.adminReply ? (
                  <div className="rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-900 ring-1 ring-emerald-100">
                    <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-700">Balasan terlihat oleh siswa</p>
                    <p className="whitespace-pre-wrap">{selectedComment.adminReply as string}</p>
                    <p className="mt-3 text-xs font-bold text-emerald-700">
                      Dijawab oleh {String(selectedComment.repliedByName || "Admin")} pada {formatDate(selectedComment.adminRepliedAt)}
                    </p>
                    {selectedComment.replyUpdatedAt ? (
                      <p className="mt-1 text-xs font-bold text-emerald-700">
                        Terakhir diedit oleh {String(selectedComment.replyUpdatedByName || "Admin")} pada {formatDate(selectedComment.replyUpdatedAt)}
                      </p>
                    ) : null}
                    <p className="mt-1 text-xs font-bold text-emerald-700">
                      Read: {selectedComment.readAt ? `${formatDate(selectedComment.readAt)} oleh ${String(selectedComment.readByName || "Admin")}` : "Belum dibaca"}
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}
