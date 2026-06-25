"use client";

import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const colorThemes = [
  { bg: "bg-orange-50/80", text: "text-[#F97316]", fill: "bg-[#F97316]" },
  { bg: "bg-emerald-50/80", text: "text-emerald-500", fill: "bg-emerald-500" },
  { bg: "bg-blue-50/80", text: "text-blue-500", fill: "bg-blue-500" },
];

function SetSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100/50 shadow-sm animate-pulse">
      <div className="flex gap-4 items-start">
        <div className="h-20 w-28 bg-slate-100 rounded-2xl shrink-0" />
        <div className="flex-1 space-y-3 pt-1">
          <div className="h-5 bg-slate-100 rounded-lg w-1/2" />
          <div className="h-4 bg-slate-100 rounded-lg w-3/4" />
          <div className="h-3 bg-slate-100 rounded-md w-1/4 mt-2" />
        </div>
      </div>
    </div>
  );
}

export default function FlashcardsPage() {
  const { data: sets, isLoading } = trpc.flashcard.listSets.useQuery();

  const totalCards = sets?.reduce((acc, s) => acc + s.cardCount, 0) ?? 0;

  return (
    <>
      <Navbar transparentOnTop={true} />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        {/* Hero header */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left side text and stats */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#F97316] bg-orange-50 border border-orange-100 rounded-full px-3 py-1.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
                Flashcard
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                Kuasai Kosakata<br />
                <span className="text-[#F97316]">Bahasa Jepang</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-500 font-semibold max-w-md leading-relaxed">
                Hafal kosakata dengan metode flashcard yang terbukti efektif. Pilih set dan mulai belajar sekarang.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.02)] border border-orange-100/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] shrink-0">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">
                      {isLoading ? "—" : (sets?.length ?? 0)}
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">Set</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(249,115,22,0.02)] border border-orange-100/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] shrink-0">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">
                      {isLoading ? "—" : totalCards}
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold mt-1">Kartu</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side summary card */}
            {!isLoading && sets && sets.length > 0 && (
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="bg-white rounded-3xl p-6 shadow-[0_12px_40px_rgba(249,115,22,0.04)] border border-orange-100/30 max-w-sm w-full">
                  <h3 className="text-base font-black text-slate-900 mb-4">Set Tersedia</h3>

                  <div className="space-y-3 mb-6">
                    {sets.slice(0, 3).map((set, idx) => {
                      const theme = colorThemes[idx % colorThemes.length];
                      return (
                        <div key={set.id} className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${theme.bg} ${theme.text} shrink-0`}>
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <rect x="2" y="5" width="20" height="14" rx="2" />
                              <path d="M2 10h20" />
                            </svg>
                          </div>
                          <span className="text-xs font-black text-slate-700 truncate flex-1">{set.title}</span>
                          {set.cardCount > 0 && (
                            <span className={`text-[10px] font-bold ${theme.text} shrink-0`}>
                              {set.cardCount} kartu
                            </span>
                          )}
                        </div>
                      );
                    })}
                    {sets.length > 3 && (
                      <p className="text-[10px] font-bold text-slate-400 pl-11">
                        +{sets.length - 3} set lainnya
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/flashcards/${sets[0].id}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-black py-3 px-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-200 text-xs"
                  >
                    <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Mulai Belajar
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sets List */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {isLoading ? (
            <>
              <SetSkeleton />
              <SetSkeleton />
              <SetSkeleton />
            </>
          ) : !sets || sets.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100/50 shadow-sm">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 mb-5 text-[#F97316]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </div>
              <p className="text-base font-black text-slate-800">Belum ada flashcard tersedia</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">
                Instruktur sedang menyiapkan materi. Pantau terus!
              </p>
            </div>
          ) : (
            sets.map((set, idx) => {
              const theme = colorThemes[idx % colorThemes.length];
              return (
                <Link
                  key={set.id}
                  href={`/flashcards/${set.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-white rounded-3xl p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300"
                >
                  <div className="flex flex-1 gap-4 items-start sm:items-center">
                    {/* Icon block */}
                    <div className={`shrink-0 h-20 w-28 sm:h-24 sm:w-36 rounded-2xl flex items-center justify-center ${theme.bg} transition-colors`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`h-8 w-8 ${theme.text}`}>
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <path d="M2 10h20" />
                      </svg>
                    </div>

                    {/* Metadata */}
                    <div className="flex-grow min-w-0 space-y-1.5">
                      <div>
                        <h3 className="text-base font-black text-slate-900 group-hover:text-[#F97316] transition-colors leading-snug">
                          {set.title}
                        </h3>
                        {set.description && (
                          <p className="text-xs text-slate-500 font-semibold mt-0.5 line-clamp-2 leading-relaxed">
                            {set.description}
                          </p>
                        )}
                      </div>
                      {set.cardCount > 0 && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                          </svg>
                          <span>{set.cardCount} Kartu</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center justify-end shrink-0 border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0">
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
