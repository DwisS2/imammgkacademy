"use client";

import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getColor } from "@/lib/colors";
import { formatContinuePosition } from "@/lib/video/student-ui";

type VideoSessionUser = {
  allowedMenus?: string[];
  role?: string | null;
};

function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100 animate-pulse space-y-4">
      <div className="h-12 w-12 rounded-2xl bg-slate-100" />
      <div className="space-y-2">
        <div className="h-4 bg-slate-100 rounded-lg w-3/4" />
        <div className="h-3 bg-slate-100 rounded-md w-full" />
      </div>
      <div className="h-3 bg-slate-100 rounded-md w-1/3" />
    </div>
  );
}

export default function VideoPage() {
  const { data: session, status } = useSession();

  const sessionUser = session?.user as VideoSessionUser | undefined;
  const allowedMenus: string[] = sessionUser?.allowedMenus ?? [];
  const role = sessionUser?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("video-learning");
  const isGuest = status === "unauthenticated";
  const isLoggedInWithAccess = status === "authenticated" && hasAccess;

  const { data: authGroups = [], isLoading: isLoadingAuth } = trpc.video.listGroups.useQuery(undefined, {
    enabled: isLoggedInWithAccess,
    staleTime: 5 * 60 * 1000,
  });

  const { data: guestGroups = [], isLoading: isLoadingGuest } = trpc.video.guestListGroups.useQuery(undefined, {
    enabled: isGuest,
    staleTime: 5 * 60 * 1000,
  });

  const { data: continueVideo } = trpc.video.getContinueWatching.useQuery(undefined, {
    enabled: isLoggedInWithAccess,
    staleTime: 30 * 1000,
  });

  const groups = isGuest ? guestGroups : authGroups;
  const isLoading = isGuest ? isLoadingGuest : isLoadingAuth;

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
          <div className="loading-progress h-full rounded-full bg-[#F97316]" />
        </div>
      </div>
    );
  }

  if (status === "authenticated" && !hasAccess) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-5 px-4 text-center">
          <div className="h-20 w-20 rounded-3xl bg-slate-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9 text-slate-400">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-slate-900">Akses belum diaktifkan</h2>
            <p className="text-sm text-slate-500 font-semibold max-w-xs leading-relaxed">
              Fitur Video Belajar belum tersedia untuk akun Anda. Hubungi instruktur untuk mengaktifkan akses.
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const totalVideos = groups.reduce((acc, g) => acc + g.totalVideos, 0);
  const totalCompleted = groups.reduce((acc, g) => acc + g.completedVideos, 0);

  const trialBanner = isGuest ? (
    <div className="mb-6 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p className="text-xs font-bold text-slate-700 leading-relaxed">
        <span className="font-black text-[#F97316]">Mode Percobaan</span> — Anda dapat melihat 1 video per playlist. <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk akses penuh.
      </p>
    </div>
  ) : null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-20">

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">

            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#F97316] bg-orange-50 border border-orange-100 rounded-full px-3 py-1.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                Video Belajar
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                  Belajar dari<br />
                  <span className="text-[#F97316]">Instruktur Langsung</span>
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-500 font-semibold max-w-md leading-relaxed">
                  Tonton video penjelasan, buat catatan, dan tanyakan langsung ke instruktur.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-orange-100/30 shadow-sm">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{totalVideos}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-0.5">Total Video</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-orange-100/30 shadow-sm">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{groups.length}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-0.5">Bidang</div>
                  </div>
                </div>

                {totalVideos > 0 && (
                  <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-orange-100/30 shadow-sm">
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                      <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-base font-black text-slate-900 leading-none">{totalCompleted}/{totalVideos}</div>
                      <div className="text-[10px] text-slate-400 font-bold mt-0.5">Selesai</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:shrink-0 bg-white rounded-3xl p-5 border border-orange-100/30 shadow-[0_12px_40px_rgba(249,115,22,0.04)] max-w-xs w-full">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-blue-500">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-800">Cara Belajar</p>
                  <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-relaxed">
                    Pilih bidang → pilih playlist → tonton video. Tandai selesai untuk melacak progress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Group Grid ───────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {trialBanner}
          {continueVideo && continueVideo.groupId && (
            <section className="mb-8 rounded-3xl border border-orange-100 bg-white p-4 shadow-[0_12px_40px_rgba(249,115,22,0.04)]" aria-labelledby="continue-video-heading">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 gap-4">
                  <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://img.youtube.com/vi/${continueVideo.youtubeId}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 rounded-lg bg-black/65 px-2 py-0.5 text-[10px] font-black text-white">{continueVideo.progressPercent}%</span>
                  </div>
                  <div className="min-w-0 py-1">
                    <h2 id="continue-video-heading" className="text-sm font-black text-slate-900">Lanjutkan Belajar</h2>
                    <p className="mt-1 truncate text-sm font-black text-slate-800">{continueVideo.title}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-500 line-clamp-1">{continueVideo.playlistTitle}</p>
                    <p className="mt-2 text-[11px] font-bold text-slate-400">Terakhir ditonton di {formatContinuePosition(continueVideo.lastPositionSeconds)}</p>
                    <div
                      className="mt-2 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`Progress ${continueVideo.progressPercent}%`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={continueVideo.progressPercent}
                      aria-valuetext={`${continueVideo.progressPercent}% ditonton`}
                    >
                      <div className="h-full rounded-full bg-[#F97316] transition-[width] duration-300" style={{ width: `${continueVideo.progressPercent}%` }} />
                    </div>
                  </div>
                </div>
                <Link
                  href={`/video/${continueVideo.groupId}/${continueVideo.playlistId}/${continueVideo.videoId}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-[#EA580C] focus:outline-none focus:ring-2 focus:ring-orange-200"
                >
                  Lanjutkan
                </Link>
              </div>
            </section>
          )}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-base font-black text-slate-700">Pilih Bidang</h2>
            {!isLoading && <span className="text-[11px] font-bold text-slate-400">{groups.length} bidang</span>}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : groups.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100/50">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 mb-5 text-[#F97316]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9">
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
              </div>
              <p className="text-base font-black text-slate-800">Video segera hadir</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">Instruktur sedang menyiapkan materi. Pantau terus!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {groups.map((group, idx) => {
                const color = getColor(group.colorKey);
                const pct = group.totalVideos === 0 ? 0 : Math.round((group.completedVideos / group.totalVideos) * 100);
                return (
                  <Link
                    key={group.id}
                    href={`/video/${group.id}`}
                    className="group relative bg-white rounded-3xl p-5 border border-slate-100/70 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.06)] transition-all duration-300 flex flex-col gap-4 overflow-hidden"
                  >
                    <div className="absolute top-4 right-4 text-[10px] font-black text-slate-300 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    <div className={`h-12 w-12 rounded-2xl ${color.bg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-6 w-6 ${color.text}`}>
                        <path d={group.iconPath} />
                      </svg>
                    </div>

                    <div className="flex-grow space-y-1.5 pr-6">
                      <h3 className={`text-sm font-black text-slate-900 group-hover:${color.text} transition-colors leading-snug`}>
                        {group.name}
                      </h3>
                      <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                        <span>{group.playlistCount} playlist</span>
                        <span>·</span>
                        <span>{group.totalVideos} video</span>
                      </div>
                    </div>

                    {group.totalVideos > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-50">
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400">
                          <span>{group.completedVideos}/{group.totalVideos} selesai</span>
                          <span className={color.text}>{pct}%</span>
                        </div>
                        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${color.dot} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    )}

                    <div className={`absolute bottom-5 right-5 h-6 w-6 rounded-full ${color.bg} flex items-center justify-center ${color.text} opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
