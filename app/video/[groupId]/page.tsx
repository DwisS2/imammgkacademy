"use client";

import { use } from "react";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type VideoSessionUser = {
  allowedMenus?: string[];
  role?: string | null;
};

function PlaylistSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-6 space-y-4 animate-pulse border border-slate-100/50 shadow-sm">
      <div className="flex flex-col md:flex-row gap-5">
        <div className="h-24 w-40 bg-slate-100 rounded-2xl shrink-0" />
        <div className="flex-1 space-y-3 pt-1">
          <div className="h-5 bg-slate-100 rounded-lg w-1/2" />
          <div className="h-4 bg-slate-100 rounded-lg w-3/4" />
          <div className="h-3 bg-slate-100 rounded-md w-1/4 mt-2" />
        </div>
      </div>
    </div>
  );
}

export default function VideoGroupPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = use(params);
  const { data: session, status } = useSession();
  const isGuest = status === "unauthenticated";

  const sessionUser = session?.user as VideoSessionUser | undefined;
  const allowedMenus: string[] = sessionUser?.allowedMenus ?? [];
  const role = sessionUser?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("video-learning");

  const { data: authPlaylists = [], isLoading: isLoadingAuth } = trpc.video.listPlaylists.useQuery(
    { groupId },
    { enabled: status === "authenticated" && hasAccess }
  );

  const { data: guestPlaylists = [], isLoading: isLoadingGuest } = trpc.video.guestListPlaylists.useQuery(
    { groupId },
    { enabled: isGuest }
  );

  const playlists = isGuest ? guestPlaylists : authPlaylists;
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

  const totalCompleted = playlists.reduce((acc, p) => acc + p.completedVideos, 0);
  const totalVideos = playlists.reduce((acc, p) => acc + p.totalVideos, 0);

  const resumePlaylist = playlists.find((p) => p.completedVideos < p.totalVideos) || playlists[0];

  const colorThemes = [
    { bg: "bg-orange-50/80", text: "text-[#F97316]", fill: "bg-[#F97316]" },
    { bg: "bg-emerald-50/80", text: "text-emerald-500", fill: "bg-emerald-500" },
    { bg: "bg-blue-50/80", text: "text-blue-500", fill: "bg-blue-500" },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        {/* Header */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="space-y-5">
            <Link
              href="/video"
              className="inline-flex items-center gap-1.5 text-[10px] font-black text-slate-400 hover:text-[#F97316] transition-colors uppercase tracking-widest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Video Belajar
            </Link>

            {isLoading ? (
              <div className="h-8 w-48 bg-slate-200 rounded-xl animate-pulse" />
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{playlists.length} Playlist</span>
                    <span className="text-slate-200">·</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{totalVideos} Video</span>
                  </div>
                  {totalVideos > 0 && (
                    <div className="flex items-center gap-3 mt-2">
                      <div className="h-1.5 w-48 bg-orange-100/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#F97316] rounded-full transition-all duration-700"
                          style={{ width: `${totalVideos === 0 ? 0 : Math.round((totalCompleted / totalVideos) * 100)}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-slate-400">{totalCompleted}/{totalVideos} selesai</span>
                    </div>
                  )}
                </div>

                {resumePlaylist && (
                  <Link
                    href={`/video/${groupId}/${resumePlaylist.id}`}
                    className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-black py-2.5 px-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-200 text-xs shrink-0"
                  >
                    <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Lanjutkan Belajar
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Playlist List */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {isGuest && (
            <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-xs font-bold text-slate-700 leading-relaxed">
                <span className="font-black text-[#F97316]">Mode Percobaan</span> — Pilih playlist untuk mencoba 1 video gratis. <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk akses penuh.
              </p>
            </div>
          )}
          {isLoading ? (
            <>
              <PlaylistSkeleton />
              <PlaylistSkeleton />
              <PlaylistSkeleton />
            </>
          ) : playlists.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100/50 shadow-sm">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 mb-5 text-[#F97316]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9">
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
              </div>
              <p className="text-base font-black text-slate-800">Playlist segera hadir</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">Instruktur sedang menyiapkan materi. Pantau terus!</p>
            </div>
          ) : (
            playlists.map((p, idx) => {
              const pct = p.totalVideos === 0 ? 0 : Math.round((p.completedVideos / p.totalVideos) * 100);
              const theme = colorThemes[idx % colorThemes.length];

              return (
                <Link
                  key={p.id}
                  href={`/video/${groupId}/${p.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-white rounded-3xl p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300"
                >
                  <div className="flex flex-1 gap-4 items-start sm:items-center">
                    <div className={`shrink-0 h-20 w-32 sm:h-24 sm:w-40 rounded-2xl flex items-center justify-center ${theme.bg} transition-colors`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`h-8 w-8 ${theme.text}`}>
                        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                      </svg>
                    </div>

                    <div className="flex-grow min-w-0 space-y-1.5">
                      <div>
                        <h3 className="text-base font-black text-slate-900 group-hover:text-[#F97316] transition-colors leading-snug">
                          {p.title}
                        </h3>
                        {p.description && (
                          <p className="text-xs text-slate-500 font-semibold mt-0.5 line-clamp-2 leading-relaxed">
                            {p.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400">
                        <div className="flex items-center gap-1">
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                          </svg>
                          <span>{p.totalVideos} Video</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0 shrink-0">
                    <div className="flex flex-col items-end gap-1 min-w-[120px]">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${theme.fill} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className={`text-xs font-black ${theme.text}`}>{pct}%</span>
                      </div>
                      <span className="text-[10px] font-black text-slate-400">{p.completedVideos}/{p.totalVideos} selesai</span>
                    </div>

                    <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-[#F97316] transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
