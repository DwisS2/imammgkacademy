"use client";

import { use } from "react";
import { useSearchParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import StudySession from "./StudySession";
import Link from "next/link";

type StudyFilter = "semua" | "belum_dipelajari" | "masih_dipelajari" | "dikuasai" | "berbintang";

const VALID_FILTERS: StudyFilter[] = ["semua", "belum_dipelajari", "masih_dipelajari", "dikuasai", "berbintang"];

export default function FlashcardStudyPage({
  params,
}: {
  params: Promise<{ setId: string; studyId: string }>;
}) {
  const { setId: groupId, studyId } = use(params);
  const searchParams = useSearchParams();
  const rawFilter = searchParams.get("filter") ?? "semua";
  const filter: StudyFilter = VALID_FILTERS.includes(rawFilter as StudyFilter)
    ? (rawFilter as StudyFilter)
    : "semua";

  const { data, isLoading, error } = trpc.flashcard.getSetDetail.useQuery({ id: studyId });
  const backHref = `/flashcards/${groupId}/${studyId}`;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">
        <div className="flex items-center gap-3 text-slate-400">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-[#F97316]" />
          <span className="text-sm font-semibold">Memuat flashcard...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffaf5]">
        <p className="text-sm font-bold text-slate-500">Set tidak ditemukan.</p>
        <Link href={backHref} className="text-xs font-black text-[#F97316] hover:underline">← Kembali</Link>
      </div>
    );
  }

  const filteredCards = filter === "semua"
    ? data.cards
    : filter === "berbintang"
    ? data.cards.filter((c) => c.isBookmarked)
    : data.cards.filter((c) => c.status === filter);
  const mode =
    filter === "belum_dipelajari" ? "unseen" :
    filter === "masih_dipelajari" ? "learning" :
    filter === "dikuasai" ? "mastered" :
    filter === "berbintang" ? "favorites" :
    "all_cards";

  if (filteredCards.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffaf5]">
        <p className="text-4xl">🗃️</p>
        <p className="text-sm font-bold text-slate-500">
          Tidak ada kartu di kategori ini.
        </p>
        <Link href={backHref} className="text-xs font-black text-[#F97316] hover:underline">← Kembali</Link>
      </div>
    );
  }

  return (
    <StudySession
      setId={data.id}
      setTitle={data.title}
      cards={filteredCards}
      backHref={backHref}
      mode={mode}
    />
  );
}
