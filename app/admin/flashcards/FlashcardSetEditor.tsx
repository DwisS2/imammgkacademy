"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CardDraft {
  _key: string; // local stable key (not DB id)
  id?: string;
  term: string;
  reading: string;
  definition: string;
  audioUrl: string;
}

type EditableCardField = "term" | "reading" | "definition" | "audioUrl";

interface FlashcardSetEditorProps {
  mode: "new" | "edit";
  initialId?: string;
  initialGroupId?: string;
  initialTitle?: string;
  initialDescription?: string;
  initialStatus?: "draft" | "published";
  initialCards?: CardDraft[];
  backHref?: string;
}

// ─── Import Modal ─────────────────────────────────────────────────────────────

function ImportModal({
  onImport,
  onClose,
}: {
  onImport: (cards: Omit<CardDraft, "_key" | "id">[]) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState("");
  const [termDefSep, setTermDefSep] = useState("tab");
  const [cardSep, setCardSep] = useState("newline");
  const [customTermDef, setCustomTermDef] = useState(",");
  const [error, setError] = useState("");

  function parseText(): Omit<CardDraft, "_key" | "id">[] | null {
    const rowSep = cardSep === "newline" ? "\n" : ";";
    const colSep =
      termDefSep === "tab" ? "\t" : termDefSep === "comma" ? "," : customTermDef;

    const rows = text
      .split(rowSep)
      .map((r) => r.trim())
      .filter(Boolean);

    if (rows.length === 0) return null;

    const cards: Omit<CardDraft, "_key" | "id">[] = [];
    for (const row of rows) {
      const parts = row.split(colSep);
      if (parts.length < 2) return null;
      cards.push({
        term: (parts[0] ?? "").trim(),
        reading: parts.length >= 3 ? (parts[1] ?? "").trim() : "",
        definition: (parts[parts.length >= 3 ? 2 : 1] ?? "").trim(),
        audioUrl: "",
      });
    }
    return cards;
  }

  function handleImport() {
    setError("");
    const rowSep = cardSep === "newline" ? "\n" : ";";
    const colSep =
      termDefSep === "tab" ? "\t" : termDefSep === "comma" ? "," : customTermDef;
    const rows = text.split(rowSep).map((r) => r.trim()).filter(Boolean);
    if (rows.length === 0) {
      setError("Teks kosong");
      return;
    }
    for (const row of rows) {
      if (row.split(colSep).length < 2) {
        setError(`Baris tidak valid: "${row.slice(0, 40)}..."`);
        return;
      }
    }
    const cards = parseText();
    if (!cards) return;
    onImport(cards);
    onClose();
  }

  const preview = (() => {
    try {
      const rows = parseText();
      return rows?.slice(0, 3);
    } catch {
      return null;
    }
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-modal-backdrop-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl mx-4 animate-modal-panel-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-black text-slate-900">Import Kartu</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-xs font-bold text-slate-500 mb-3">
          Paste teks dengan format: <code className="bg-slate-100 px-1 rounded">term [sep] reading [sep] definisi</code>
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"日本語\tにほんご\tBahasa Jepang\n食べる\tたべる\tMakan"}
          rows={8}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm font-mono text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 resize-none"
        />

        {/* Separators */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-2">
              Pemisah term/reading/definisi
            </p>
            <div className="flex gap-2">
              {(
                [
                  ["tab", "Tab"],
                  ["comma", "Koma"],
                  ["custom", "Lainnya"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setTermDefSep(val)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-black transition ${
                    termDefSep === val
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {termDefSep === "custom" && (
              <input
                value={customTermDef}
                onChange={(e) => setCustomTermDef(e.target.value)}
                className="mt-2 w-24 rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-mono focus:border-[#F97316] focus:outline-none"
                placeholder="|"
              />
            )}
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-2">
              Pemisah antar kartu
            </p>
            <div className="flex gap-2">
              {(
                [
                  ["newline", "Enter"],
                  ["semicolon", "Titik koma"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setCardSep(val)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-black transition ${
                    cardSep === val
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Preview */}
        {preview && preview.length > 0 && (
          <div className="mt-4">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-2">
              Preview ({preview.length} dari {parseText()?.length ?? 0} kartu)
            </p>
            <div className="space-y-1.5 rounded-2xl border border-slate-200 p-3 bg-slate-50">
              {preview.map((c, i) => (
                <div
                  key={i}
                  className="grid grid-cols-3 gap-2 rounded-xl bg-white px-3 py-2 text-xs"
                >
                  <span className="font-black text-slate-900 truncate">{c.term}</span>
                  <span className="font-bold text-[#08AFA2] truncate">{c.reading || "—"}</span>
                  <span className="font-bold text-slate-600 truncate">{c.definition}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-3 text-xs font-bold text-red-500">{error}</p>
        )}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-2xl px-5 py-2.5 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition active:scale-95"
          >
            Batal
          </button>
          <button
            onClick={handleImport}
            disabled={!text.trim()}
            className="rounded-2xl px-5 py-2.5 text-xs font-black text-white bg-[#F97316] hover:bg-orange-600 transition active:scale-95 disabled:opacity-40"
          >
            Import {parseText()?.length ?? 0} Kartu
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Card Row ─────────────────────────────────────────────────────────────────

function CardRow({
  card,
  index,
  total,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  onTabFromLast,
}: {
  card: CardDraft;
  index: number;
  total: number;
  onChange: (key: string, field: EditableCardField, value: string) => void;
  onDelete: (key: string) => void;
  onMoveUp: (key: string) => void;
  onMoveDown: (key: string) => void;
  onTabFromLast: () => void;
}) {
  const defRef = useRef<HTMLTextAreaElement>(null);

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    isLast: boolean
  ) {
    if (e.key === "Tab" && !e.shiftKey && isLast) {
      e.preventDefault();
      onTabFromLast();
    }
  }

  return (
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#F97316]/30 hover:shadow-sm">
      <div className="flex items-start gap-3">
        {/* Index + move */}
        <div className="flex flex-col items-center gap-1 pt-1 shrink-0">
          <span className="text-[11px] font-black text-slate-400 w-6 text-center">
            {index + 1}
          </span>
          <button
            type="button"
            onClick={() => onMoveUp(card._key)}
            disabled={index === 0}
            className="text-slate-300 hover:text-slate-600 disabled:opacity-20 transition p-0.5"
            title="Pindah ke atas"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onMoveDown(card._key)}
            disabled={index === total - 1}
            className="text-slate-300 hover:text-slate-600 disabled:opacity-20 transition p-0.5"
            title="Pindah ke bawah"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Fields */}
        <div className="flex-1 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
              Istilah (JP)
            </label>
            <textarea
              value={card.term}
              onChange={(e) => onChange(card._key, "term", e.target.value)}
              placeholder="日本語"
              rows={2}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
              Reading (Furigana)
            </label>
            <textarea
              value={card.reading}
              onChange={(e) => onChange(card._key, "reading", e.target.value)}
              placeholder="にほんご"
              rows={2}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-[#08AFA2] placeholder:text-slate-300 focus:border-[#08AFA2] focus:outline-none focus:ring-2 focus:ring-[#08AFA2]/10 transition"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
              Definisi (ID)
            </label>
            <textarea
              ref={defRef}
              value={card.definition}
              onChange={(e) => onChange(card._key, "definition", e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, index === total - 1)}
              placeholder="Bahasa Jepang"
              rows={2}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
        </div>

        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(card._key)}
          disabled={total <= 1}
          className="shrink-0 mt-1 flex h-7 w-7 items-center justify-center rounded-xl text-slate-300 hover:bg-red-50 hover:text-red-500 disabled:opacity-20 transition"
          title="Hapus kartu"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Audio URL (collapsed, expandable) */}
      <details className="mt-2 ml-9">
        <summary className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-300 hover:text-slate-500 cursor-pointer select-none">
          URL Audio (opsional)
        </summary>
        <input
          type="url"
          value={card.audioUrl}
          onChange={(e) => onChange(card._key, "audioUrl", e.target.value)}
          placeholder="https://..."
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-700 placeholder:text-slate-300 focus:border-[#08AFA2] focus:outline-none transition"
        />
      </details>
    </div>
  );
}

// ─── Editor ───────────────────────────────────────────────────────────────────

let _keyCounter = 0;
function newKey() {
  return `k_${++_keyCounter}_${Math.random().toString(36).slice(2, 6)}`;
}

function emptyCard(): CardDraft {
  return { _key: newKey(), term: "", reading: "", definition: "", audioUrl: "" };
}

export default function FlashcardSetEditor({
  mode,
  initialId,
  initialGroupId,
  initialTitle = "",
  initialDescription = "",
  initialStatus = "draft",
  initialCards,
  backHref = "/admin/flashcards",
}: FlashcardSetEditorProps) {
  const router = useRouter();
  const utils = trpc.useUtils();

  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [status, setStatus] = useState<"draft" | "published">(initialStatus);
  const [groupId, setGroupId] = useState<string>(initialGroupId ?? "");
  const [cards, setCards] = useState<CardDraft[]>(
    initialCards && initialCards.length > 0
      ? initialCards
      : [emptyCard(), emptyCard()]
  );
  const [showImport, setShowImport] = useState(false);
  const [saved, setSaved] = useState(false);

  const { data: groups } = trpc.adminFlashcard.listGroups.useQuery();

  const saveMut = trpc.adminFlashcard.saveSet.useMutation({
    onSuccess: (data) => {
      void utils.adminFlashcard.listSets.invalidate();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      if (mode === "new") {
        const editBase = groupId ? `/admin/flashcards/${groupId}/${data.id}/edit` : `/admin/flashcards/${data.id}/edit`;
        router.replace(editBase);
      }
    },
  });

  function handleCardChange(key: string, field: EditableCardField, value: string) {
    setCards((prev) =>
      prev.map((c) => (c._key === key ? { ...c, [field]: value } : c))
    );
  }

  function handleDeleteCard(key: string) {
    setCards((prev) => prev.filter((c) => c._key !== key));
  }

  function handleMoveUp(key: string) {
    setCards((prev) => {
      const idx = prev.findIndex((c) => c._key === key);
      if (idx <= 0) return prev;
      const next = [...prev];
      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
      return next;
    });
  }

  function handleMoveDown(key: string) {
    setCards((prev) => {
      const idx = prev.findIndex((c) => c._key === key);
      if (idx < 0 || idx >= prev.length - 1) return prev;
      const next = [...prev];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      return next;
    });
  }

  function handleAddCard() {
    setCards((prev) => [...prev, emptyCard()]);
  }

  const handleTabFromLast = useCallback(() => {
    setCards((prev) => [...prev, emptyCard()]);
    // Focus will happen via useEffect after render
  }, []);

  const bottomRef = useRef<HTMLDivElement>(null);
  const prevCardCount = useRef(cards.length);

  useEffect(() => {
    if (cards.length > prevCardCount.current) {
      // New card added — scroll to bottom
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevCardCount.current = cards.length;
  }, [cards.length]);

  function handleImport(imported: Omit<CardDraft, "_key" | "id">[]) {
    setCards((prev) => [
      ...prev.filter((c) => c.term || c.definition), // keep non-empty existing
      ...imported.map((c) => ({ ...c, _key: newKey() })),
    ]);
  }

  function handleSave() {
    if (!title.trim()) return;
    saveMut.mutate({
      id: initialId,
      groupId: groupId || null,
      title: title.trim(),
      description: description.trim() || undefined,
      status,
      cards: cards
        .filter((c) => c.term.trim() && c.definition.trim())
        .map((c) => ({
          id: c.id,
          term: c.term.trim(),
          reading: c.reading.trim() || undefined,
          definition: c.definition.trim(),
          audioUrl: c.audioUrl.trim() || undefined,
        })),
    });
  }

  const validCardCount = cards.filter(
    (c) => c.term.trim() && c.definition.trim()
  ).length;
  const canSave = title.trim().length > 0 && validCardCount > 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {showImport && (
        <ImportModal
          onImport={handleImport}
          onClose={() => setShowImport(false)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-slate-900">
            {mode === "new" ? "Buat Flashcard Set" : "Edit Flashcard Set"}
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            {validCardCount} kartu valid
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push(backHref)}
            className="rounded-xl px-4 py-2.5 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition active:scale-95"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave || saveMut.isPending}
            className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black text-white bg-[#F97316] hover:bg-orange-600 transition active:scale-95 disabled:opacity-40 shadow-sm"
          >
            {saveMut.isPending ? (
              <>
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Menyimpan...
              </>
            ) : saved ? (
              <>✓ Tersimpan</>
            ) : (
              <>
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {mode === "new" ? "Buat Set" : "Simpan"}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
            Judul Set *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Misal: Kata Kerja Dasar N5"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-900 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>
        <div>
          <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
            Deskripsi (opsional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Deskripsi singkat tentang set ini..."
            rows={2}
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>
        {groups && groups.length > 0 && (
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
              Grup
            </label>
            <select
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            >
              <option value="">— Tanpa Grup —</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
        )}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-500">Status:</span>
            {(["draft", "published"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  status === s
                    ? s === "published"
                      ? "bg-[#08AFA2] text-white"
                      : "bg-slate-800 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {s === "published" ? "✓ Published" : "Draft"}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowImport(true)}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black text-[#08AFA2] bg-[#08AFA2]/5 hover:bg-[#08AFA2]/10 border border-[#08AFA2]/20 transition active:scale-95"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Import
          </button>
        </div>
      </div>

      {/* Column headers */}
      <div className="hidden sm:grid grid-cols-3 gap-3 px-4 ml-12">
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
          Istilah (JP)
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
          Reading
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
          Definisi (ID)
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {cards.map((card, index) => (
          <CardRow
            key={card._key}
            card={card}
            index={index}
            total={cards.length}
            onChange={handleCardChange}
            onDelete={handleDeleteCard}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
            onTabFromLast={handleTabFromLast}
          />
        ))}
      </div>

      {/* Add card */}
      <button
        onClick={handleAddCard}
        className="w-full rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-black text-slate-400 hover:border-[#F97316]/40 hover:text-[#F97316] hover:bg-orange-50/30 transition active:scale-[0.99]"
      >
        + Tambah Kartu
      </button>

      <div ref={bottomRef} />

      {saveMut.isError && (
        <p className="text-xs font-bold text-red-500">
          Gagal menyimpan: {saveMut.error.message}
        </p>
      )}
    </div>
  );
}
