"use client";

import { use } from "react";
import { trpc } from "@/lib/trpc/client";
import StudySession from "./StudySession";
import Link from "next/link";

export default function FlashcardSetPage({
  params,
}: {
  params: Promise<{ setId: string }>;
}) {
  const { setId } = use(params);
  const { data, isLoading, error } = trpc.flashcard.getSet.useQuery({ id: setId });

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
        <Link href="/flashcards" className="text-xs font-black text-[#F97316] hover:underline">
          ← Kembali ke Flashcard
        </Link>
      </div>
    );
  }

  if (data.cards.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffaf5]">
        <p className="text-4xl">🗃️</p>
        <p className="text-sm font-bold text-slate-500">Set ini belum memiliki kartu.</p>
        <Link href="/flashcards" className="text-xs font-black text-[#F97316] hover:underline">
          ← Kembali ke Flashcard
        </Link>
      </div>
    );
  }

  return (
    <StudySession
      setId={data.id}
      setTitle={data.title}
      cards={data.cards}
    />
  );
}
