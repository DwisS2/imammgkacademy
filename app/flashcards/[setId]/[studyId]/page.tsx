"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuestLimitModal from "@/components/GuestLimitModal";

type StudyFilter = "semua" | "belum_dipelajari" | "masih_dipelajari" | "dikuasai" | "berbintang";

function RingGauge({ count, total, color }: { count: number; total: number; color: string }) {
  const r = 28;
  const circumference = 2 * Math.PI * r;
  const fraction = total > 0 ? count / total : 0;
  // ring is 270deg of a circle (3/4), starting from bottom-left
  const arcLength = circumference * 0.75;
  const filled = arcLength * fraction;
  const rotation = 135; // start angle offset

  return (
    <svg width="64" height="64" viewBox="0 0 64 64">
      {/* background arc */}
      <circle
        cx="32" cy="32" r={r}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="5"
        strokeDasharray={`${arcLength} ${circumference}`}
        strokeLinecap="round"
        transform={`rotate(${rotation} 32 32)`}
      />
      {/* filled arc */}
      <circle
        cx="32" cy="32" r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray={`${filled} ${circumference}`}
        strokeLinecap="round"
        transform={`rotate(${rotation} 32 32)`}
        style={{ transition: "stroke-dasharray 0.4s ease" }}
      />
      <text x="32" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e293b">
        {count}
      </text>
    </svg>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse">
      <div className="flex gap-3 items-center">
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-100 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
        </div>
        <div className="h-7 w-7 rounded-lg bg-slate-100" />
        <div className="h-7 w-7 rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function AudioIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  );
}

const STATUS_COLORS = {
  belum_dipelajari: "#3b82f6",
  masih_dipelajari: "#f59e0b",
  dikuasai: "#10b981",
} as const;

const FILTER_LABELS: Record<StudyFilter, string> = {
  semua: "Semua",
  belum_dipelajari: "Belum Dipelajari",
  masih_dipelajari: "Masih Dipelajari",
  dikuasai: "Dikuasai",
  berbintang: "Berbintang",
};

function playAudio(url: string) {
  try { new Audio(url).play().catch(() => null); } catch { /* noop */ }
}

export default function FlashcardSetDetailPage({
  params,
}: {
  params: Promise<{ setId: string; studyId: string }>;
}) {
  const { setId: groupId, studyId } = use(params);
  const [listFilter, setListFilter] = useState<StudyFilter>("semua");
  const [showGuestModal, setShowGuestModal] = useState(false);
  const { status } = useSession();
  const isGuest = status === "unauthenticated";

  const { data: authData, isLoading: isLoadingAuth, error: authError } = trpc.flashcard.getSetDetail.useQuery(
    { id: studyId },
    { enabled: status === "authenticated" }
  );
  const { data: guestData, isLoading: isLoadingGuest, error: guestError } = trpc.flashcard.guestGetSet.useQuery(
    { id: studyId },
    { enabled: isGuest }
  );

  const data = isGuest
    ? guestData ? { ...guestData, cards: guestData.cards.map((c) => ({ ...c, status: "belum_dipelajari" as const, isBookmarked: false })), counts: { total: guestData.cards.length, belum: guestData.cards.length, masih: 0, dikuasai: 0 } } : undefined
    : authData;
  const isLoading = isGuest ? isLoadingGuest : isLoadingAuth;
  const error = isGuest ? guestError : authError;

  const utils = trpc.useUtils();

  const toggleBookmark = trpc.flashcard.toggleBookmark.useMutation({
    onMutate: async ({ cardId }) => {
      await utils.flashcard.getSetDetail.cancel({ id: studyId });
      const prev = utils.flashcard.getSetDetail.getData({ id: studyId });
      utils.flashcard.getSetDetail.setData({ id: studyId }, (old) => {
        if (!old) return old;
        return {
          ...old,
          cards: old.cards.map((c) =>
            c.id === cardId ? { ...c, isBookmarked: !c.isBookmarked } : c
          ),
        };
      });
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) utils.flashcard.getSetDetail.setData({ id: studyId }, ctx.prev);
    },
  });

  const backHref = `/flashcards/${groupId}`;

  if (isLoading) {
    return (
      <>
        <Navbar transparentOnTop={true} />
        <div className="min-h-screen bg-[#fffaf5] pt-[84px] pb-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-4 mt-8">
            <CardSkeleton /><CardSkeleton /><CardSkeleton />
          </div>
        </div>
      </>
    );
  }

  if (error || !data) {
    return (
      <>
        <Navbar transparentOnTop={true} />
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffaf5]">
          <p className="text-sm font-bold text-slate-500">Set tidak ditemukan.</p>
          <Link href={backHref} className="text-xs font-black text-[#F97316] hover:underline">← Kembali</Link>
        </div>
      </>
    );
  }

  const { counts, cards } = data;

  const filteredCards = listFilter === "semua"
    ? cards
    : listFilter === "berbintang"
    ? cards.filter((c) => c.isBookmarked)
    : cards.filter((c) => c.status === listFilter);

  function studyHref(filter: StudyFilter) {
    return `/flashcards/${groupId}/${studyId}/study?filter=${filter}`;
  }

  return (
    <>
      <Navbar transparentOnTop={true} />
      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">

          {/* Back */}
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-[10px] font-black text-slate-400 hover:text-[#F97316] transition-colors uppercase tracking-widest mt-8 mb-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Flashcard
          </Link>

          {/* Title */}
          <h1 className="text-xl font-black text-slate-900 mb-6">{data.title}</h1>

          {/* Category rows */}
          <div className="space-y-3 mb-8">
            {!isGuest && (
              [
                { filter: "belum_dipelajari" as const, label: "Belum Dipelajari", count: counts.belum, color: STATUS_COLORS.belum_dipelajari },
                { filter: "masih_dipelajari" as const, label: "Masih Dipelajari", count: counts.masih, color: STATUS_COLORS.masih_dipelajari },
                { filter: "dikuasai" as const, label: "Dikuasai", count: counts.dikuasai, color: STATUS_COLORS.dikuasai },
              ].map(({ filter, label, count, color }) => (
                <Link
                  key={filter}
                  href={studyHref(filter)}
                  className="group flex items-center gap-4 bg-white rounded-2xl px-5 py-4 border border-slate-100/60 hover:border-slate-200 hover:shadow-sm transition-all"
                >
                  <RingGauge count={count} total={counts.total} color={color} />
                  <span className="flex-1 text-sm font-black text-slate-700 group-hover:text-slate-900 transition-colors">{label}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              ))
            )}

            {isGuest ? (
              <>
                <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <p className="text-xs font-bold text-slate-700">
                    <span className="font-black text-[#F97316]">Mode Percobaan</span> — Menampilkan {counts.total} kartu pertama.
                  </p>
                </div>
                <button
                  onClick={() => setShowGuestModal(true)}
                  className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#F97316] py-3.5 text-sm font-black text-white hover:bg-[#EA580C] transition active:scale-[0.98]"
                >
                  Daftar untuk Akses Penuh →
                </button>
              </>
            ) : (
              <Link
                href={studyHref("semua")}
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#F97316] py-3.5 text-sm font-black text-white hover:bg-[#EA580C] transition active:scale-[0.98]"
              >
                Mulai Belajar Semua
              </Link>
            )}
          </div>
          <GuestLimitModal isOpen={showGuestModal} onClose={() => setShowGuestModal(false)} featureName="5 kartu percobaan" />

          {/* Card list header */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-black text-slate-900">Istilah</h2>
            <div className="flex items-center gap-1">
              {(["semua", "belum_dipelajari", "masih_dipelajari", "dikuasai", "berbintang"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setListFilter(f)}
                  className={`rounded-xl px-2.5 py-1 text-[10px] font-black transition ${listFilter === f ? "bg-[#F97316] text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
                >
                  {f === "semua" ? "Asli" : f === "belum_dipelajari" ? "Belum" : f === "masih_dipelajari" ? "Belajar" : f === "dikuasai" ? "Kuasai" : "★"}
                </button>
              ))}
            </div>
          </div>

          {/* Card list */}
          <div className="space-y-2">
            {filteredCards.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100/60">
                <p className="text-sm font-bold text-slate-400">Tidak ada kartu di kategori ini</p>
              </div>
            ) : (
              filteredCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white rounded-2xl px-4 py-4 border border-slate-100/60"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-base font-black text-slate-900 leading-snug">{card.term}</p>
                      {card.reading && (
                        <p className="text-xs font-semibold text-slate-400">{card.reading}</p>
                      )}
                      <p className="text-sm font-semibold text-slate-600">{card.definition}</p>
                      {card.status !== "belum_dipelajari" && (
                        <span
                          className="inline-block mt-1 rounded-lg px-2 py-0.5 text-[10px] font-black"
                          style={{
                            backgroundColor: card.status === "dikuasai" ? "#d1fae5" : "#fef3c7",
                            color: card.status === "dikuasai" ? "#059669" : "#d97706",
                          }}
                        >
                          {card.status === "dikuasai" ? "Dikuasai" : "Masih Dipelajari"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      {card.audioUrl && (
                        <button
                          onClick={() => playAudio(card.audioUrl!)}
                          className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-300 hover:text-[#F97316] hover:bg-orange-50 transition"
                        >
                          <AudioIcon />
                        </button>
                      )}
                      {!isGuest && (
                        <button
                          onClick={() => toggleBookmark.mutate({ cardId: card.id })}
                          className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${card.isBookmarked ? "text-amber-400 bg-amber-50" : "text-slate-300 hover:text-amber-400 hover:bg-amber-50"}`}
                        >
                          <StarIcon filled={card.isBookmarked} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
