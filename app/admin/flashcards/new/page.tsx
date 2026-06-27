import FlashcardSetEditor from "../FlashcardSetEditor";

export default function NewFlashcardSetPage() {
  return (
    <div className="p-6">
      <FlashcardSetEditor mode="new" backHref="/admin/flashcards" />
    </div>
  );
}
