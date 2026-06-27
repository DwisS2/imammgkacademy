"use client";

import { use } from "react";
import FlashcardSetEditor from "../../FlashcardSetEditor";

export default function NewFlashcardSetInGroupPage({
  params,
}: {
  params: Promise<{ setId: string }>;
}) {
  const { setId: groupId } = use(params);
  return (
    <div className="p-6">
      <FlashcardSetEditor
        mode="new"
        initialGroupId={groupId}
        backHref={`/admin/flashcards/${groupId}`}
      />
    </div>
  );
}
