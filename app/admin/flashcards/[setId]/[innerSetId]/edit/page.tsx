"use client";

import { use } from "react";
import { trpc } from "@/lib/trpc/client";
import FlashcardSetEditor, { CardDraft } from "../../../FlashcardSetEditor";

let _keyCounter = 0;
function newKey() {
  return `k_${++_keyCounter}_${Math.random().toString(36).slice(2, 6)}`;
}

export default function EditFlashcardSetInGroupPage({
  params,
}: {
  params: Promise<{ setId: string; innerSetId: string }>;
}) {
  const { setId: groupId, innerSetId } = use(params);
  const { data, isLoading, error } = trpc.adminFlashcard.getSet.useQuery({ id: innerSetId });

  if (isLoading) {
    return (
      <div className="p-8 flex items-center gap-3 text-slate-400">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#08AFA2]" />
        <span className="text-sm font-semibold">Memuat set...</span>
      </div>
    );
  }

  if (error || !data) {
    return <div className="p-8 text-sm font-bold text-red-500">Set tidak ditemukan.</div>;
  }

  const initialCards: CardDraft[] = data.cards.map((c) => ({
    _key: newKey(),
    id: c.id,
    term: c.term,
    reading: c.reading ?? "",
    definition: c.definition,
    audioUrl: c.audioUrl ?? "",
  }));

  return (
    <div className="p-6">
      <FlashcardSetEditor
        mode="edit"
        initialId={data.id}
        initialGroupId={groupId}
        initialTitle={data.title}
        initialDescription={data.description ?? ""}
        initialStatus={data.status as "draft" | "published"}
        initialCards={initialCards}
        backHref={`/admin/flashcards/${groupId}`}
      />
    </div>
  );
}
