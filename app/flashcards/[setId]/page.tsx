"use client";

import { use } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const colorThemes = [
  { bg: "bg-orange-50/80", text: "text-[#F97316]" },
  { bg: "bg-emerald-50/80", text: "text-emerald-500" },
  { bg: "bg-blue-50/80", text: "text-blue-500" },
];

function SetSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100/50 animate-pulse">
      <div className="flex gap-4 items-center">
        <div className="h-16 w-24 bg-slate-100 rounded-2xl shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-slate-100 rounded w-1/2" />
          <div className="h-3 bg-slate-100 rounded w-3/4" />
        </div>
      </div>
    </div>
  );
}

export default function FlashcardGroupPage({
  params,
}: {
  params: Promise<{ setId: string }>;
}) {
  // folder is [setId] but at this depth it's the groupId
  const { setId: groupId } = use(params);
  const { status } = useSession();
  const isGuest = status === "unauthenticated";

  const { data: authSets, isLoading: isLoadingAuth } = trpc.flashcard.listSets.useQuery(
    { groupId },
    { enabled: status === "authenticated" }
  );
  const { data: guestSets, isLoading: isLoadingGuest } = trpc.flashcard.guestListSets.useQuery(
    { groupId },
    { enabled: isGuest }
  );

  const sets = isGuest ? guestSets : authSets;
  const isLoading = isGuest ? isLoadingGuest : isLoadingAuth;

  return (
    <>
      <Navbar transparentOnTop={true} />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link
            href="/flashcards"
            className="inline-flex items-center gap-1.5 text-[10px] font-black text-slate-400 hover:text-[#F97316] transition-colors uppercase tracking-widest mb-8"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Flashcard
          </Link>

          {/* Sets */}
          <div className="space-y-4">
            {isGuest && (
              <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">
                  <span className="font-black text-[#F97316]">Mode Percobaan</span> — Pilih set untuk mencoba 5 kartu gratis. <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk akses penuh.
                </p>
              </div>
            )}
            {isLoading ? (
              <><SetSkeleton /><SetSkeleton /></>
            ) : !sets || sets.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-3xl border border-slate-100/50">
                <p className="text-base font-black text-slate-800">Belum ada set tersedia</p>
              </div>
            ) : (
              sets.map((set, idx) => {
                const theme = colorThemes[idx % colorThemes.length]!;
                return (
                  <Link
                    key={set.id}
                    href={`/flashcards/${groupId}/${set.id}`}
                    className="group flex items-center justify-between gap-5 bg-white rounded-3xl p-5 border border-slate-100/50 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)] transition-all duration-300"
                  >
                    <div className="flex flex-1 gap-4 items-center min-w-0">
                      <div className={`shrink-0 h-16 w-24 rounded-2xl flex items-center justify-center ${theme.bg}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`h-7 w-7 ${theme.text}`}>
                          <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />
                        </svg>
                      </div>
                      <div className="flex-grow min-w-0 space-y-1">
                        <h3 className="text-base font-black text-slate-900 group-hover:text-[#F97316] transition-colors truncate">{set.title}</h3>
                        {set.description && (
                          <p className="text-xs text-slate-500 font-semibold line-clamp-1">{set.description}</p>
                        )}
                        {set.cardCount > 0 && (
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                            <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                            </svg>
                            {set.cardCount} Kartu
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-[#F97316] transition-all shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
