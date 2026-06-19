"use client";

import { use } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export default function PlaylistPage({ params }: { params: Promise<{ playlistId: string }> }) {
  const { playlistId } = use(params);
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const { data, isLoading } = trpc.video.getPlaylist.useQuery(
    { playlistId },
    { enabled: status === "authenticated" }
  );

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
      <Navbar transparentOnTop={true} />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        {/* Playlist header */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left side info */}
            <div className="md:col-span-8 lg:col-span-9 space-y-5">
              <Link
                href="/video"
                className="inline-flex items-center gap-1.5 text-[10px] font-black text-slate-400 hover:text-[#F97316] transition-colors uppercase tracking-widest"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="h-3 w-3"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Video Belajar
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
                  <div
                    className="h-full bg-[#F97316] rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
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
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="6"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - pct / 100)}`}
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xl font-black text-[#F97316]">
                    {pct}%
                  </span>
                </div>
                <span className="text-[10px] font-black text-slate-500 mt-2.5 text-center">
                  {totalCompleted}/{totalVideos} selesai
                </span>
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
              const mockDurations = ["10:15", "12:40", "09:30", "15:20", "08:45", "11:10"];
              const videoDuration = mockDurations[i % mockDurations.length];
              const displayTitle = v.title.match(/^\d+/)
                ? v.title
                : `${String(i + 1).padStart(2, "0")} - ${v.title}`;

              return (
                <Link
                  key={v.id}
                  href={`/video/${playlistId}/${v.id}`}
                  className="group flex items-center justify-between gap-4 rounded-3xl p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300 bg-white"
                >
                  <div className="flex flex-1 gap-4 items-center min-w-0">
                    {/* Padded Number */}
                    <div
                      className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 text-sm font-black transition-colors ${
                        v.isCompleted
                          ? "bg-[#F97316] text-white"
                          : "bg-slate-50 text-slate-700 group-hover:bg-orange-50 group-hover:text-[#F97316]"
                      }`}
                    >
                      {v.isCompleted ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          className="h-4 w-4"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </div>

                    {/* Thumbnail container with duration */}
                    <div className="relative shrink-0 h-16 w-28 sm:h-20 sm:w-36 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100/30">
                      <img
                        src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                        alt={v.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-1.5 right-1.5 bg-black/60 backdrop-blur-[2px] px-1.5 py-0.5 rounded-lg text-[9px] font-black text-white">
                        {videoDuration}
                      </div>
                    </div>

                    {/* Title and details */}
                    <div className="flex-grow min-w-0 space-y-1">
                      <h3
                        className={`text-sm sm:text-base font-black truncate transition-colors group-hover:text-[#F97316] ${
                          v.isCompleted ? "text-slate-600" : "text-slate-900"
                        }`}
                      >
                        {displayTitle}
                      </h3>
                      {v.description && (
                        <p className="text-xs text-slate-500 font-semibold line-clamp-1 leading-relaxed">
                          {v.description}
                        </p>
                      )}
                      {v.hasAttachment && (
                        <div className="pt-1">
                          <div className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-100 rounded px-2 py-0.5 shadow-sm">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              className="h-2.5 w-2.5"
                            >
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                              <polyline points="14 2 14 8 20 8" />
                            </svg>
                            PDF
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Chevron */}
                  <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-[#F97316] transition-all duration-300 shrink-0 self-center hidden sm:flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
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
