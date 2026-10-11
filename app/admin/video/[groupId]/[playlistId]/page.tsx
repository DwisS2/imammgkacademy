"use client";

import { useState, use } from "react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Image from "next/image";
import { formatVideoDuration } from "@/lib/video/monitoring";
import { SortableVideoList } from "@/components/video/SortableVideoList";

const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {children}
      {hint && <p className="mt-1 text-[10px] text-slate-400">{hint}</p>}
    </div>
  );
}

interface VideoForm {
  title: string;
  description: string;
  youtubeUrl: string;
  attachmentUrl: string;
  attachmentName: string;
  durationSeconds: string;
}

function emptyForm(): VideoForm {
  return { title: "", description: "", youtubeUrl: "", attachmentUrl: "", attachmentName: "", durationSeconds: "" };
}

type VideoModalState = { mode: "create" } | { mode: "edit"; id: string } | null;
type TabState = "videos" | "comments";

export default function AdminVideoPlaylistPage({ params }: { params: Promise<{ groupId: string; playlistId: string }> }) {
  const { groupId, playlistId } = use(params);
  const utils = trpc.useUtils();

  const { data, isLoading } = trpc.adminVideo.listVideos.useQuery({ playlistId });
  const [activeTab, setActiveTab] = useState<TabState>("videos");
  const [selectedVideoForComments, setSelectedVideoForComments] = useState<string | null>(null);
  const { data: comments = [] } = trpc.adminVideo.listComments.useQuery(
    { videoId: selectedVideoForComments! },
    { enabled: !!selectedVideoForComments }
  );

  const [videoModal, setVideoModal] = useState<VideoModalState>(null);
  const [deleteVideoId, setDeleteVideoId] = useState<string | null>(null);
  const [form, setForm] = useState<VideoForm>(emptyForm());
  const [replyId, setReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const reorderMutation = trpc.adminVideo.reorderVideos.useMutation({
    onSuccess: () => Promise.all([
      utils.video.getPlaylist.invalidate({ playlistId }),
      utils.video.getVideo.invalidate(),
    ]),
    onSettled: () => utils.adminVideo.listVideos.invalidate({ playlistId }),
  });

  async function reorderVideos(orderedIds: string[]) {
    await reorderMutation.mutateAsync({ playlistId, orderedIds });
  }

  const createMutation = trpc.adminVideo.createVideo.useMutation({
    onSuccess: () => { utils.adminVideo.listVideos.invalidate({ playlistId }); setVideoModal(null); },
  });
  const updateMutation = trpc.adminVideo.updateVideo.useMutation({
    onSuccess: () => { utils.adminVideo.listVideos.invalidate({ playlistId }); setVideoModal(null); },
  });
  const deleteMutation = trpc.adminVideo.deleteVideo.useMutation({
    onSuccess: () => { utils.adminVideo.listVideos.invalidate({ playlistId }); setDeleteVideoId(null); },
  });
  const replyMutation = trpc.adminVideo.replyComment.useMutation({
    onSuccess: () => {
      utils.adminVideo.listComments.invalidate({ videoId: selectedVideoForComments! });
      utils.adminVideo.listVideos.invalidate({ playlistId });
      utils.adminVideo.commentBadge.invalidate();
      setReplyId(null);
      setReplyText("");
    },
  });
  const markReadMutation = trpc.adminVideo.markCommentRead.useMutation({
    onSuccess: () => {
      utils.adminVideo.listComments.invalidate({ videoId: selectedVideoForComments! });
      utils.adminVideo.listVideos.invalidate({ playlistId });
      utils.adminVideo.commentBadge.invalidate();
    },
  });
  const deleteCommentMutation = trpc.adminVideo.deleteComment.useMutation({
    onSuccess: () => {
      utils.adminVideo.listComments.invalidate({ videoId: selectedVideoForComments! });
      utils.adminVideo.listVideos.invalidate({ playlistId });
      utils.adminVideo.commentBadge.invalidate();
    },
  });

  function openCreate() {
    setForm(emptyForm());
    setVideoModal({ mode: "create" });
  }

  function openEdit(v: NonNullable<typeof data>["videos"][number]) {
    setForm({
      title: v.title,
      description: v.description ?? "",
      youtubeUrl: v.youtubeUrl,
      attachmentUrl: v.attachmentUrl ?? "",
      attachmentName: v.attachmentName ?? "",
      durationSeconds: v.durationSeconds ? String(v.durationSeconds) : "",
    });
    setVideoModal({ mode: "edit", id: v.id });
  }

  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") { alert("Hanya file PDF yang diizinkan"); return; }
    if (file.size > 20 * 1024 * 1024) { alert("Ukuran file maksimal 20MB"); return; }

    setUploadingPdf(true);
    try {
      const presignRes = await fetch("/api/upload/presign-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size: file.size, folder: "admin/attachments" }),
      });
      const presignJson = await presignRes.json();
      if (!presignRes.ok) { alert(presignJson.error || "Gagal mendapatkan upload URL"); return; }

      const putRes = await fetch(presignJson.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: file,
      });
      if (!putRes.ok) { alert("Upload ke storage gagal"); return; }

      setForm((f) => ({ ...f, attachmentUrl: presignJson.publicUrl, attachmentName: file.name }));
    } finally {
      setUploadingPdf(false);
    }
  }

  function handleVideoSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      playlistId,
      title: form.title,
      description: form.description || undefined,
      youtubeUrl: form.youtubeUrl,
      attachmentUrl: form.attachmentUrl || undefined,
      attachmentName: form.attachmentName || undefined,
      durationSeconds: form.durationSeconds.trim() ? Number(form.durationSeconds) : null,
    };
    if (videoModal?.mode === "create") {
      createMutation.mutate(payload);
    } else if (videoModal?.mode === "edit") {
      updateMutation.mutate({ id: videoModal.id, ...payload });
    }
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const videoList = data?.videos ?? [];
  const playlist = data?.playlist;
  const playlistCommentCount = videoList.reduce((total, video) => total + (video.commentCount ?? 0), 0);
  const playlistUnansweredCount = videoList.reduce((total, video) => total + (video.unansweredCommentCount ?? 0), 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href={`/admin/video/${groupId}`} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </Link>
        <div className="flex-grow min-w-0">
          <h1 className="text-xl font-black text-slate-900 truncate">{playlist?.title ?? "Memuat..."}</h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">{videoList.length} video</p>
        </div>
        <button
          onClick={openCreate}
          disabled={reorderMutation.isPending}
          className="shrink-0 flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah Video
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        {(["videos", "comments"] as TabState[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${activeTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            {tab === "videos" ? "Video" : (
              <span className="inline-flex items-center gap-2">
                Komentar
                {playlistCommentCount > 0 ? (
                  <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[9px] text-orange-700">
                    {playlistUnansweredCount > 0 ? playlistUnansweredCount : playlistCommentCount}
                  </span>
                ) : null}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab: Videos */}
      {activeTab === "videos" && (
        isLoading ? (
          <div className="text-center py-16 text-slate-400 text-xs font-bold uppercase tracking-wider">Memuat...</div>
        ) : videoList.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
            <div className="text-4xl mb-3">📹</div>
            <p className="text-sm font-black text-slate-700">Belum ada video</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">Tambah video pertama ke playlist ini</p>
          </div>
        ) : (
          <SortableVideoList
            items={videoList}
            label="Urutan video"
            itemLabel={(v) => v.title}
            onReorder={reorderVideos}
            disabled={!!videoModal || !!deleteVideoId || isSaving || deleteMutation.isPending}
            renderItem={(v) => (
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3 sm:flex-nowrap">
                <Image
                  src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                  alt={v.title}
                  width={96}
                  height={56}
                  className="hidden h-14 w-24 object-cover rounded-lg shrink-0 sm:block"
                />
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-black text-slate-900 truncate">{v.title}</p>
                  {v.description && <p className="text-xs text-slate-500 font-semibold truncate">{v.description}</p>}
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {v.attachmentUrl && (
                      <span className="text-[9px] font-black uppercase tracking-wider bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">PDF</span>
                    )}
                    <span className="text-[9px] font-black uppercase tracking-wider bg-slate-50 text-slate-500 px-2 py-0.5 rounded-full">
                      {formatVideoDuration(v.durationSeconds)}
                    </span>
                    {v.durationSource && (
                      <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">
                        {v.durationSource === "manual" ? "Manual" : "Player"}
                      </span>
                    )}
                    <a href={v.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-[9px] font-black text-slate-400 hover:text-[#F97316] uppercase tracking-wider">YouTube ↗</a>
                  </div>
                </div>
                <div className="ml-auto flex w-full items-center justify-end gap-1 shrink-0 sm:w-auto">
                  <button
                    onClick={() => { setSelectedVideoForComments(v.id); setActiveTab("comments"); }}
                    className="relative p-2 rounded-xl text-slate-400 hover:text-blue-500 hover:bg-blue-50 transition-all cursor-pointer"
                    title="Lihat komentar"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    {v.unansweredCommentCount > 0 ? (
                      <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-orange-600 px-1 text-[9px] font-black text-white">
                        {v.unansweredCommentCount}
                      </span>
                    ) : null}
                  </button>
                  <button onClick={() => openEdit(v)} aria-label={`Edit ${v.title}`} disabled={reorderMutation.isPending} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button onClick={() => setDeleteVideoId(v.id)} aria-label={`Hapus ${v.title}`} disabled={reorderMutation.isPending} className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          />
        )
      )}

      {/* Tab: Comments */}
      {activeTab === "comments" && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1">
              <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Pilih Video</label>
              <select
                className={inputCls}
                value={selectedVideoForComments ?? ""}
                onChange={(e) => setSelectedVideoForComments(e.target.value || null)}
              >
                <option value="">-- pilih video --</option>
                {videoList.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title}{v.unansweredCommentCount > 0 ? ` (${v.unansweredCommentCount} perlu dibalas)` : ""}
                  </option>
                ))}
              </select>
            </div>
            <Link
              href={`/admin/video/komentar?playlistId=${playlistId}`}
              className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-orange-700 hover:bg-orange-100"
            >
              Buka Inbox Global
            </Link>
          </div>

          {!selectedVideoForComments ? (
            <div className="text-center py-12 text-slate-400 text-xs font-bold">Pilih video untuk melihat komentar</div>
          ) : comments.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs font-bold">Belum ada komentar untuk video ini</div>
          ) : (
            <div className="space-y-3">
              {comments.map((c) => (
                <div key={c.id} className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-black text-slate-800">{c.userName ?? "Murid"}</span>
                        <span className="text-[9px] font-bold text-slate-400">{new Date(c.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                        <span className={`rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${c.isRead ? "bg-slate-100 text-slate-500" : "bg-amber-50 text-amber-700"}`}>
                          {c.isRead ? "Sudah dibaca" : "Belum dibaca"}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${c.adminRepliedAt ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"}`}>
                          {c.adminRepliedAt ? "Sudah dibalas" : "Belum dibalas"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed">{c.content}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => markReadMutation.mutate({ commentId: c.id, isRead: !c.isRead })}
                        className="rounded-lg px-2 py-1.5 text-[9px] font-black uppercase tracking-wider text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      >
                        {c.isRead ? "Belum dibaca" : "Dibaca"}
                      </button>
                      <button
                        onClick={() => deleteCommentMutation.mutate({ id: c.id })}
                        className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {c.adminReply ? (
                    <div className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-2.5">
                      <p className="text-[9px] font-black uppercase tracking-wider text-[#F97316] mb-1">Balasan Admin</p>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed">{c.adminReply}</p>
                      <button onClick={() => { setReplyId(c.id); setReplyText(c.adminReply ?? ""); }} className="mt-1 text-[9px] font-black text-[#F97316] hover:underline cursor-pointer">Edit Balasan</button>
                    </div>
                  ) : replyId === c.id ? null : (
                    <button onClick={() => { setReplyId(c.id); setReplyText(""); }} className="text-xs font-black text-[#F97316] hover:underline cursor-pointer">
                      + Balas
                    </button>
                  )}

                  {replyId === c.id && (
                    <div className="space-y-2">
                      <textarea className={inputCls + " resize-none"} rows={3} value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Tulis balasan..." />
                      <div className="flex gap-2">
                        <button onClick={() => setReplyId(null)} className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-black text-slate-600 cursor-pointer">Batal</button>
                        <button
                          onClick={() => replyMutation.mutate({ commentId: c.id, reply: replyText })}
                          disabled={replyMutation.isPending || !replyText.trim()}
                          className="flex-1 py-2 rounded-xl bg-[#F97316] hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-black cursor-pointer"
                        >
                          {replyMutation.isPending ? "Menyimpan..." : "Kirim Balasan"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Video Modal */}
      {videoModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setVideoModal(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
          <form onSubmit={handleVideoSubmit} className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-base font-black text-slate-900">
              {videoModal.mode === "create" ? "Tambah Video" : "Edit Video"}
            </h2>

            <Field label="Judul Video">
              <input className={inputCls} value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Contoh: Pengenalan Partikel は" required />
            </Field>

            <Field label="Deskripsi (opsional)">
              <textarea className={inputCls + " resize-none"} rows={2} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Deskripsi singkat video..." />
            </Field>

            <Field label="URL YouTube" hint="Contoh: https://www.youtube.com/watch?v=xxxxx atau https://youtu.be/xxxxx">
              <input className={inputCls} value={form.youtubeUrl} onChange={(e) => setForm((f) => ({ ...f, youtubeUrl: e.target.value }))} placeholder="https://www.youtube.com/watch?v=..." required />
            </Field>

            <Field label="Durasi manual (detik)" hint="Opsional. Kosongkan agar durasi otomatis dari player dipakai saat tersedia.">
              <input
                type="number"
                className={inputCls}
                value={form.durationSeconds}
                onChange={(e) => setForm((f) => ({ ...f, durationSeconds: e.target.value }))}
                min={0}
                max={86400}
                inputMode="numeric"
                placeholder="Contoh: 420"
              />
            </Field>

            {form.youtubeUrl.includes("youtube") || form.youtubeUrl.includes("youtu.be") ? (
              <div className="rounded-xl overflow-hidden bg-slate-100 aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${form.youtubeUrl.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)?.[1] ?? ""}`}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            ) : null}

            <Field label="Materi PDF (opsional)">
              <div className="flex items-center gap-3">
                <label className="flex-1 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl py-3 cursor-pointer hover:border-orange-200 hover:bg-orange-50 transition-all">
                  <input type="file" accept="application/pdf" className="hidden" onChange={handlePdfUpload} disabled={uploadingPdf} />
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-slate-400">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span className="text-xs font-black text-slate-500">
                    {uploadingPdf ? "Mengupload..." : form.attachmentName ? form.attachmentName : "Upload PDF"}
                  </span>
                </label>
                {form.attachmentUrl && (
                  <button type="button" onClick={() => setForm((f) => ({ ...f, attachmentUrl: "", attachmentName: "" }))} className="p-2 text-slate-400 hover:text-red-500 cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
            </Field>


            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setVideoModal(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 cursor-pointer">Batal</button>
              <button type="submit" disabled={isSaving} className="flex-1 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-black cursor-pointer">
                {isSaving ? "Menyimpan..." : videoModal.mode === "create" ? "Tambah Video" : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Video Confirm */}
      {deleteVideoId && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setDeleteVideoId(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
          <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-6 shadow-xl space-y-4">
            <div className="h-11 w-11 rounded-2xl bg-red-50 flex items-center justify-center">
              <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">Hapus Video?</h3>
              <p className="text-xs text-slate-500 font-semibold mt-1">Video ini akan dihapus permanen beserta semua progress dan komentar murid.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDeleteVideoId(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 cursor-pointer">Batal</button>
              <button
                onClick={() => deleteMutation.mutate({ id: deleteVideoId })}
                disabled={deleteMutation.isPending}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white text-xs font-black cursor-pointer"
              >
                {deleteMutation.isPending ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
