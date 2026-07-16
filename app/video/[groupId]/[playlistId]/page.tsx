"use client";

import { use } from "react";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuestBlurOverlay from "@/components/GuestBlurOverlay";
import { formatVideoDuration } from "@/lib/video/monitoring";
import { resolveStudentVideoCtaState, type StudentVideoProgressSnapshot } from "@/lib/video/student-ui";

type Batch2VideoRow = {
  isLocked?: boolean;
  progress?: StudentVideoProgressSnapshot | null;
  hasUnreadReply?: boolean;
};

function VideoItemSkeleton() {
  return (
    <div className="flex items-center gap-4 bg-white rounded-2xl border border-slate-100 p-4 animate-pulse">
      <div className="h-8 w-8 bg-slate-100 rounded-full shrink-0" />
      <div className="h-14 w-24 bg-slate-100 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-slate-100 rounded w-3/4" />
        <div className="h-3 bg-slate-100 rounded w-1/2" />
      </div>
    </div>
  );
}

export default function PlaylistPage({ params }: { params: Promise<{ groupId: string; playlistId: string }> }) {
  const { groupId, playlistId } = use(params);
  const { status } = useSession();
  const isGuest = status === "unauthenticated";

  const { data: authData, isLoading: isLoadingAuth } = trpc.video.getPlaylist.useQuery(
    { playlistId },
    { enabled: status === "authenticated" }
  );

  const { data: guestData, isLoading: isLoadingGuest } = trpc.video.guestGetPlaylist.useQuery(
    { playlistId },
    { enabled: isGuest }
  );

  const data = isGuest ? guestData : authData;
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

  const totalCompleted = data?.videos.filter((v) => v.isCompleted).length ?? 0;
  const totalVideos = data?.videos.length ?? 0;
  const pct = totalVideos === 0 ? 0 : Math.round((totalCompleted / totalVideos) * 100);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        {/* Playlist header */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

            {/* Left side info */}
            <div className="md:col-span-8 lg:col-span-9 space-y-5">
              <Link
                href={`/video/${groupId}`}
                className="inline-flex items-center gap-1.5 text-[10px] font-black text-slate-400 hover:text-[#F97316] transition-colors uppercase tracking-widest"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                {data?.group?.name ?? "Video Belajar"}
              </Link>

              <h1 className="text-3xl font-black text-slate-900 leading-snug tracking-tight">
                {isLoading ? (
                  <span className="inline-block h-7 w-64 bg-slate-200 rounded animate-pulse" />
                ) : (
                  data?.title
                )}
              </h1>

              {data?.description && (
                <p className="text-sm sm:text-base text-slate-500 font-semibold max-w-xl leading-relaxed">
                  {data.description}
                </p>
              )}

              {!isLoading && totalVideos > 0 && (
                <div className="h-1.5 w-full bg-orange-100/50 rounded-full overflow-hidden mt-6">
                  <div className="h-full bg-[#F97316] rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                </div>
              )}
            </div>

            {/* Right side circular progress */}
            {!isLoading && totalVideos > 0 && (
              <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center justify-center shrink-0">
                <div className="relative h-24 w-24 shrink-0">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#FFF2E6" strokeWidth="6" />
                    <circle
                      cx="50" cy="50" r="40" fill="none" stroke="#F97316" strokeWidth="6"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - pct / 100)}`}
                      strokeLinecap="round" className="transition-all duration-700"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xl font-black text-[#F97316]">{pct}%</span>
                </div>
                <span className="text-[10px] font-black text-slate-500 mt-2.5 text-center">{totalCompleted}/{totalVideos} selesai</span>
              </div>
            )}
          </div>
        </div>

        {/* Video Items List */}
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          {isLoading ? (
            <>
              <VideoItemSkeleton />
              <VideoItemSkeleton />
              <VideoItemSkeleton />
            </>
          ) : !data || data.videos.length === 0 ? (
            <div className="text-center py-16 text-slate-400 text-sm font-bold bg-white rounded-3xl border border-slate-100/50">
              Belum ada video dalam playlist ini.
            </div>
          ) : (
            data.videos.map((v, i) => {
              const videoState = v as typeof v & Batch2VideoRow;
              const displayTitle = v.title.match(/^\d+/) ? v.title : `${String(i + 1).padStart(2, "0")} - ${v.title}`;
              const isLocked = isGuest && videoState.isLocked === true;
              const ctaState = resolveStudentVideoCtaState(videoState.progress ?? {
                isCompleted: v.isCompleted,
                progressPercent: v.isCompleted ? 100 : 0,
              });
              const hasUnreadReply = Boolean(videoState.hasUnreadReply);

              const videoCard = (
                <Link
                  key={v.id}
                  href={isLocked ? "#" : `/video/${groupId}/${playlistId}/${v.id}`}
                  onClick={isLocked ? (e) => e.preventDefault() : undefined}
                  className="group flex flex-col gap-4 rounded-3xl p-4 sm:p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-200 sm:flex-row sm:items-center sm:justify-between"
                  aria-label={`${ctaState.label}: ${v.title}`}
                >
                  <div className="flex flex-1 gap-4 items-center min-w-0">
                    <div className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 text-sm font-black transition-colors ${v.isCompleted ? "bg-[#F97316] text-white" : "bg-slate-50 text-slate-700 group-hover:bg-orange-50 group-hover:text-[#F97316]"}`}>
                      {v.isCompleted ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" className="h-4 w-4">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (i + 1)}
                    </div>

                    <div className="relative shrink-0 h-16 w-28 sm:h-20 sm:w-36 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100/30">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    </div>

                    <div className="flex-grow min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className={`text-sm sm:text-base font-black truncate transition-colors group-hover:text-[#F97316] ${v.isCompleted ? "text-slate-600" : "text-slate-900"}`}>
                        {displayTitle}
                        </h3>
                        {hasUnreadReply && (
                          <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[9px] font-black text-[#F97316] ring-1 ring-orange-100" aria-label="Balasan baru dari instruktur">
                            Balasan baru
                          </span>
                        )}
                      </div>
                      {v.description && <p className="text-xs text-slate-500 font-semibold line-clamp-1 leading-relaxed">{v.description}</p>}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="rounded-full bg-slate-50 px-2 py-0.5 text-[10px] font-black text-slate-500">{ctaState.status}</span>
                        {v.hasAttachment && (
                          <div className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-100 rounded px-2 py-0.5 shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-2.5 w-2.5">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                            </svg>
                            PDF
                          </div>
                        )}
                        <span className="rounded-full bg-slate-50 px-2 py-0.5 text-[10px] font-black text-slate-500">
                          {formatVideoDuration(v.durationSeconds)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between gap-3 border-t border-slate-50 pt-3 sm:w-auto sm:min-w-[180px] sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                    <div className="w-full sm:w-36">
                      <div className="mb-1 flex items-center justify-between text-[10px] font-black text-slate-400">
                        <span>Progress</span>
                        <span>{ctaState.progressPercent}%</span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-label={`Progress ${ctaState.progressPercent}%`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={ctaState.progressPercent}
                        aria-valuetext={`${ctaState.progressPercent}% ditonton`}
                      >
                        <div className="h-full rounded-full bg-[#F97316] transition-[width] duration-300" style={{ width: `${ctaState.progressPercent}%` }} />
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 px-3 py-2 text-[10px] font-black text-[#F97316] transition-colors group-hover:bg-[#F97316] group-hover:text-white">
                      {ctaState.label}
                    </span>
                  </div>
                </Link>
              );

              return (
                <GuestBlurOverlay key={v.id} isLocked={isLocked} featureName="1 video gratis">
                  {videoCard}
                </GuestBlurOverlay>
              );
            })
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
