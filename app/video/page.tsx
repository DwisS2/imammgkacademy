"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function BigProgressRing({ value, total }: { value: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100);
  const r = 40;
  const strokeWidth = 5;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        {/* Background track ring */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#FFF2E6"
          strokeWidth={strokeWidth}
        />
        {/* Progress ring */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#F97316"
          strokeWidth={strokeWidth}
          strokeDasharray={circ}
          strokeDashoffset={circ - dash}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-black text-[#F97316]">
          {pct}%
        </span>
      </div>
    </div>
  );
}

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

export default function VideoPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const allowedMenus: string[] = (session?.user as any)?.allowedMenus ?? [];
  const role = (session?.user as any)?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("video-learning");

  const { data: playlists = [], isLoading } = trpc.video.listPlaylists.useQuery(undefined, {
    enabled: status === "authenticated" && hasAccess,
  });

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
          <div className="loading-progress h-full rounded-full bg-[#F97316]" />
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <>
        <Navbar transparentOnTop={true} />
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

  const getPlaylistDuration = (title: string, totalVideos: number) => {
    const t = title.toLowerCase();
    if (t.includes("starter") || t.includes("hiragana")) return 35;
    if (t.includes("grammar")) return 40;
    if (t.includes("kaigofukushi") || t.includes("kosakata")) return 25;
    return totalVideos * 12; // default fallback
  };

  const totalCompleted = playlists.reduce((acc, p) => acc + p.completedVideos, 0);
  const totalVideos = playlists.reduce((acc, p) => acc + p.totalVideos, 0);
  const totalDurationMinutes = playlists.reduce((acc, p) => acc + getPlaylistDuration(p.title, p.totalVideos), 0);

  // Calculate total hours
  const totalDurationHours = Math.round(totalDurationMinutes / 60) || 1;

  // Find first unfinished playlist or default to first
  const resumePlaylist = playlists.find(p => p.completedVideos < p.totalVideos) || playlists[0];
  const resumePlaylistId = resumePlaylist?.id;

  const colorThemes = [
    {
      bg: "bg-orange-50/80",
      text: "text-[#F97316]",
      fill: "bg-[#F97316]",
      lightFill: "bg-orange-50",
      accentText: "text-orange-600",
    },
    {
      bg: "bg-emerald-50/80",
      text: "text-emerald-500",
      fill: "bg-emerald-500",
      lightFill: "bg-emerald-50",
      accentText: "text-emerald-600",
    },
    {
      bg: "bg-blue-50/80",
      text: "text-blue-500",
      fill: "bg-blue-500",
      lightFill: "bg-blue-50",
      accentText: "text-blue-600",
    },
  ];

  return (
    <>
      <Navbar transparentOnTop={true} />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        {/* Hero header */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left side text and mini stats */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#F97316] bg-orange-50 border border-orange-100 rounded-full px-3 py-1.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                Video Belajar
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                Belajar dari<br />
                <span className="text-[#F97316]">Instruktur Langsung</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-500 font-semibold max-w-md leading-relaxed">
                Tonton video penjelasan, buat catatan, dan tanyakan langsung ke instruktur.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-4 pt-2">
                {/* Stat 1: Video */}
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.02)] border border-orange-100/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] shrink-0">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{totalVideos}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">Video</div>
                  </div>
                </div>

                {/* Stat 2: Modul */}
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.02)] border border-orange-100/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] shrink-0">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{playlists.length}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">Modul</div>
                  </div>
                </div>

                {/* Stat 3: Waktu Belajar */}
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.02)] border border-orange-100/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] shrink-0">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{totalDurationHours} Jam</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">Total Belajar</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side progress box */}
            {totalVideos > 0 && (
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="bg-white rounded-3xl p-6 shadow-[0_12px_40px_rgba(249,115,22,0.04)] border border-orange-100/30 max-w-sm w-full flex flex-col items-center text-center">
                  <h3 className="text-base font-black text-slate-900 mb-4">Progress Belajar</h3>

                  <BigProgressRing value={totalCompleted} total={totalVideos} />

                  <span className="text-[11px] font-black text-slate-500 mt-3 mb-6">
                    {totalCompleted} dari {totalVideos} selesai
                  </span>

                  <div className="w-full border-t border-slate-100/80 pt-5 space-y-3.5 mb-6 text-left">
                    {/* Modul row */}
                    <div className="flex items-center gap-3.5 px-1">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500 shrink-0">
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                        </svg>
                      </div>
                      <span className="text-xs font-black text-slate-700">{playlists.length} Modul</span>
                    </div>

                    {/* Video row */}
                    <div className="flex items-center gap-3.5 px-1">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-[#10b981] shrink-0">
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                        </svg>
                      </div>
                      <span className="text-xs font-black text-slate-700">{totalVideos} Video</span>
                    </div>

                    {/* Jam row */}
                    <div className="flex items-center gap-3.5 px-1">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500 shrink-0">
                        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </div>
                      <span className="text-xs font-black text-slate-700">{totalDurationHours} Jam Belajar</span>
                    </div>
                  </div>

                  {resumePlaylistId && (
                    <Link
                      href={`/video/${resumePlaylistId}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-black py-3 px-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-200 text-xs"
                    >
                      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      Lanjutkan Belajar
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Playlist List */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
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
              <p className="text-base font-black text-slate-800">Video segera hadir</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">Instruktur sedang menyiapkan materi. Pantau terus!</p>
            </div>
          ) : (
            playlists.map((p, idx) => {
              const playlistDuration = getPlaylistDuration(p.title, p.totalVideos);
              const playlistCompletedPct = p.totalVideos === 0 ? 0 : Math.round((p.completedVideos / p.totalVideos) * 100);
              const theme = colorThemes[idx % colorThemes.length];

              return (
                <Link
                  key={p.id}
                  href={`/video/${p.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-white rounded-3xl p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300"
                >
                  <div className="flex flex-1 gap-4 items-start sm:items-center">

                    {/* Playlist icon block */}
                    <div className={`shrink-0 h-20 w-32 sm:h-24 sm:w-40 rounded-2xl flex items-center justify-center ${theme.bg} transition-colors`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`h-8 w-8 ${theme.text}`}>
                        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                      </svg>
                    </div>

                    {/* Metadata */}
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
                          <svg className="h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                          </svg>
                          <span>{p.totalVideos} Video</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <svg className="h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          <span>{playlistDuration} Menit</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar and arrow */}
                  <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0 shrink-0">
                    <div className="flex flex-col items-end gap-1 min-w-[120px]">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${theme.fill} rounded-full transition-all duration-700`}
                            style={{ width: `${playlistCompletedPct}%` }}
                          />
                        </div>
                        <span className={`text-xs font-black ${theme.text}`}>
                          {playlistCompletedPct}%
                        </span>
                      </div>
                      <span className="text-[10px] font-black text-slate-400">
                        {p.completedVideos}/{p.totalVideos} selesai
                      </span>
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
