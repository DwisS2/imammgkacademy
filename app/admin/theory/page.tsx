"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { trpc } from "@/lib/trpc/client";

const TiptapEditor = dynamic(() => import("@/components/admin/TiptapEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100 animate-pulse">
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
        Memuat Editor...
      </span>
    </div>
  ),
});

// ── Constants ──────────────────────────────────────────────────────────────

const LEVELS = [
  { id: "n5" as const, label: "N5", levelNumber: 5 },
  { id: "n4" as const, label: "N4", levelNumber: 4 },
  { id: "n3" as const, label: "N3", levelNumber: 3 },
  { id: "n2" as const, label: "N2", levelNumber: 2 },
  { id: "n1" as const, label: "N1", levelNumber: 1 },
];

const TYPES = [
  { id: "kanji" as const, label: "Kanji" },
  { id: "javi" as const, label: "Kosakata" },
  { id: "grammar" as const, label: "Tata Bahasa" },
];

type Level = "n1" | "n2" | "n3" | "n4" | "n5";
type TheoryType = "kanji" | "javi" | "grammar";

// ── Shared UI ──────────────────────────────────────────────────────────────

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";
const textareaCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all resize-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-100 pt-4 mt-4">
      <p className="text-[9px] font-black uppercase tracking-widest text-[#F97316] mb-3">{children}</p>
    </div>
  );
}

// ── Form State ─────────────────────────────────────────────────────────────

type ExampleRow = { text: string; reading: string; meaning: string; audioUrl: string };
type MeaningRow = { kind: string; meaning: string };
type KanjiDetailRow = { kanji: string; meaning: string; onyomi: string; kunyomi: string };
type RelatedWordRow = { word: string; reading: string; meaning: string };
type SynonymRow = { baseForm: string; partOfSpeech: string; synonyms: string };

type FormState = {
  level: Level;
  type: TheoryType;
  unit: string;
  title: string;
  reading: string;
  meaning: string;
  audioUrl: string;
  // kanji
  kanji: string;
  onyomi: string;
  kunyomi: string;
  strokeCount: string;
  strokeSvg: string;
  // javi
  word: string;
  han: string;
  // grammar
  titleHtml: string;
  structureHtml: string;
  aboutHtml: string;
  // shared arrays
  examples: ExampleRow[];
  // javi arrays
  meanings: MeaningRow[];
  kanjiDetails: KanjiDetailRow[];
  relatedWords: RelatedWordRow[];
  // grammar arrays
  synonyms: SynonymRow[];
  funFact: string;
  caution: string;
};

function defaultForm(level: Level, type: TheoryType): FormState {
  return {
    level,
    type,
    unit: "1",
    title: "",
    reading: "",
    meaning: "",
    audioUrl: "",
    kanji: "",
    onyomi: "",
    kunyomi: "",
    strokeCount: "",
    strokeSvg: "",
    word: "",
    han: "",
    titleHtml: "",
    structureHtml: "",
    aboutHtml: "",
    examples: [],
    meanings: [],
    kanjiDetails: [],
    relatedWords: [],
    synonyms: [],
    funFact: "",
    caution: "",
  };
}

function itemToForm(item: Record<string, unknown>, level: Level, type: TheoryType): FormState {
  const data = (item.data as Record<string, unknown>) ?? {};
  return {
    level,
    type,
    unit: String(item.unit ?? "1"),
    title: String(item.title ?? ""),
    reading: String(item.reading ?? ""),
    meaning: String(item.meaning ?? ""),
    audioUrl: String(item.audioUrl ?? ""),
    kanji: String(data.kanji ?? ""),
    onyomi: String(data.onyomi ?? item.onyomi ?? ""),
    kunyomi: String(data.kunyomi ?? item.kunyomi ?? ""),
    strokeCount: String(data.strokeCount ?? ""),
    strokeSvg: String(data.strokeSvg ?? ""),
    word: String(data.word ?? ""),
    han: String(data.han ?? ""),
    titleHtml: String(data.titleHtml ?? ""),
    structureHtml: String(data.structureHtml ?? ""),
    aboutHtml: String(data.aboutHtml ?? ""),
    examples: Array.isArray(data.examples)
      ? (data.examples as ExampleRow[]).map((e: any) => ({
          text: e.text ?? "",
          reading: e.reading ?? "",
          meaning: e.meaning ?? "",
          audioUrl: e.audioUrl ?? "",
        }))
      : [],
    meanings: Array.isArray(data.meanings)
      ? (data.meanings as MeaningRow[]).map((m: any) => ({ kind: m.kind ?? "", meaning: m.meaning ?? "" }))
      : [],
    kanjiDetails: Array.isArray(data.kanjiDetails)
      ? (data.kanjiDetails as KanjiDetailRow[]).map((k: any) => ({
          kanji: k.kanji ?? "",
          meaning: k.meaning ?? "",
          onyomi: k.onyomi ?? "",
          kunyomi: k.kunyomi ?? "",
        }))
      : [],
    relatedWords: Array.isArray(data.relatedWords)
      ? (data.relatedWords as RelatedWordRow[]).map((r: any) => ({
          word: r.word ?? "",
          reading: r.reading ?? "",
          meaning: r.meaning ?? "",
        }))
      : [],
    synonyms: Array.isArray(data.synonyms)
      ? (data.synonyms as SynonymRow[]).map((s: any) => ({
          baseForm: s.baseForm ?? "",
          partOfSpeech: s.partOfSpeech ?? "",
          synonyms: Array.isArray(s.synonyms) ? s.synonyms.join(", ") : String(s.synonyms ?? ""),
        }))
      : [],
    funFact: Array.isArray(data.funFact) ? JSON.stringify(data.funFact) : String(data.funFact ?? ""),
    caution: Array.isArray(data.caution) ? JSON.stringify(data.caution) : String(data.caution ?? ""),
  };
}

function formToData(f: FormState): Record<string, unknown> {
  const examples = f.examples.filter((e) => e.text);
  if (f.type === "kanji") {
    return {
      kanji: f.kanji || undefined,
      onyomi: f.onyomi || undefined,
      kunyomi: f.kunyomi || undefined,
      strokeCount: f.strokeCount ? Number(f.strokeCount) : undefined,
      strokeSvg: f.strokeSvg || undefined,
      examples: examples.length ? examples : undefined,
    };
  }
  if (f.type === "javi") {
    return {
      word: f.word || undefined,
      han: f.han || undefined,
      meanings: f.meanings.filter((m) => m.meaning).length ? f.meanings.filter((m) => m.meaning) : undefined,
      kanjiDetails: f.kanjiDetails.filter((k) => k.kanji).length
        ? f.kanjiDetails.filter((k) => k.kanji)
        : undefined,
      relatedWords: f.relatedWords.filter((r) => r.word).length
        ? f.relatedWords.filter((r) => r.word)
        : undefined,
      examples: examples.length ? examples : undefined,
    };
  }
  // grammar
  let funFact: unknown = undefined;
  let caution: unknown = undefined;
  try { funFact = f.funFact ? JSON.parse(f.funFact) : undefined; } catch { funFact = f.funFact || undefined; }
  try { caution = f.caution ? JSON.parse(f.caution) : undefined; } catch { caution = f.caution || undefined; }

  return {
    titleHtml: f.titleHtml || undefined,
    structureHtml: f.structureHtml || undefined,
    aboutHtml: f.aboutHtml || undefined,
    examples: examples.length ? examples : undefined,
    synonyms: f.synonyms.filter((s) => s.baseForm).length
      ? f.synonyms.filter((s) => s.baseForm).map((s) => ({
          baseForm: s.baseForm,
          partOfSpeech: s.partOfSpeech || undefined,
          synonyms: s.synonyms ? s.synonyms.split(",").map((x) => x.trim()).filter(Boolean) : [],
        }))
      : undefined,
    funFact,
    caution,
  };
}

// ── Dynamic Array Helpers ──────────────────────────────────────────────────

function ArraySection<T>({
  label,
  items,
  emptyItem,
  onChange,
  renderRow,
}: {
  label: string;
  items: T[];
  emptyItem: T;
  onChange: (items: T[]) => void;
  renderRow: (item: T, idx: number, update: (patch: Partial<T>) => void) => React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">{label}</label>
        <button
          type="button"
          onClick={() => onChange([...items, { ...emptyItem }])}
          className="text-[10px] font-black text-[#F97316] hover:underline"
        >
          + Tambah
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="relative rounded-xl border border-slate-100 bg-slate-50/60 p-3">
            {renderRow(item, idx, (patch) => {
              const next = [...items];
              next[idx] = { ...item, ...patch };
              onChange(next);
            })}
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="absolute right-2 top-2 text-[10px] font-black text-slate-400 hover:text-rose-500"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Form Sections per Type ─────────────────────────────────────────────────

function KanjiFormSection({
  form,
  setForm,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));
  return (
    <>
      <SectionTitle>Data Kanji</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Karakter Kanji">
          <input className={inputCls} value={form.kanji} onChange={(e) => set({ kanji: e.target.value })} placeholder="例: 日" />
        </Field>
        <Field label="Jumlah Goresan">
          <input className={inputCls} type="number" min={1} value={form.strokeCount} onChange={(e) => set({ strokeCount: e.target.value })} placeholder="4" />
        </Field>
        <Field label="On-yomi">
          <input className={inputCls} value={form.onyomi} onChange={(e) => set({ onyomi: e.target.value })} placeholder="ニチ、ジツ" />
        </Field>
        <Field label="Kun-yomi">
          <input className={inputCls} value={form.kunyomi} onChange={(e) => set({ kunyomi: e.target.value })} placeholder="ひ、か" />
        </Field>
      </div>
      <Field label="Stroke SVG (opsional)">
        <textarea className={textareaCls} rows={4} value={form.strokeSvg} onChange={(e) => set({ strokeSvg: e.target.value })} placeholder="<svg>...</svg>" />
      </Field>
      <SectionTitle>Contoh Kalimat</SectionTitle>
      <ArraySection
        label="Contoh"
        items={form.examples}
        emptyItem={{ text: "", reading: "", meaning: "", audioUrl: "" }}
        onChange={(examples) => set({ examples })}
        renderRow={(ex, _idx, update) => (
          <div className="grid grid-cols-2 gap-2 pr-6">
            <input className={inputCls} placeholder="Kalimat" value={ex.text} onChange={(e) => update({ text: e.target.value })} />
            <input className={inputCls} placeholder="Furigana" value={ex.reading} onChange={(e) => update({ reading: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={ex.meaning} onChange={(e) => update({ meaning: e.target.value })} />
            <input className={inputCls} placeholder="URL Audio" value={ex.audioUrl} onChange={(e) => update({ audioUrl: e.target.value })} />
          </div>
        )}
      />
    </>
  );
}

function JaviFormSection({
  form,
  setForm,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));
  return (
    <>
      <SectionTitle>Data Kosakata</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Kata (Jepang)">
          <input className={inputCls} value={form.word} onChange={(e) => set({ word: e.target.value })} placeholder="例: 学校" />
        </Field>
        <Field label="Han (Hanzi/Kanji)">
          <input className={inputCls} value={form.han} onChange={(e) => set({ han: e.target.value })} placeholder="学校" />
        </Field>
      </div>
      <SectionTitle>Makna-makna</SectionTitle>
      <ArraySection
        label="Makna"
        items={form.meanings}
        emptyItem={{ kind: "", meaning: "" }}
        onChange={(meanings) => set({ meanings })}
        renderRow={(m, _idx, update) => (
          <div className="grid grid-cols-2 gap-2 pr-6">
            <input className={inputCls} placeholder="Jenis (noun, verb...)" value={m.kind} onChange={(e) => update({ kind: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={m.meaning} onChange={(e) => update({ meaning: e.target.value })} />
          </div>
        )}
      />
      <SectionTitle>Detail Kanji dalam Kata</SectionTitle>
      <ArraySection
        label="Kanji Detail"
        items={form.kanjiDetails}
        emptyItem={{ kanji: "", meaning: "", onyomi: "", kunyomi: "" }}
        onChange={(kanjiDetails) => set({ kanjiDetails })}
        renderRow={(k, _idx, update) => (
          <div className="grid grid-cols-2 gap-2 pr-6">
            <input className={inputCls} placeholder="Kanji" value={k.kanji} onChange={(e) => update({ kanji: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={k.meaning} onChange={(e) => update({ meaning: e.target.value })} />
            <input className={inputCls} placeholder="On-yomi" value={k.onyomi} onChange={(e) => update({ onyomi: e.target.value })} />
            <input className={inputCls} placeholder="Kun-yomi" value={k.kunyomi} onChange={(e) => update({ kunyomi: e.target.value })} />
          </div>
        )}
      />
      <SectionTitle>Kata Terkait</SectionTitle>
      <ArraySection
        label="Kata Terkait"
        items={form.relatedWords}
        emptyItem={{ word: "", reading: "", meaning: "" }}
        onChange={(relatedWords) => set({ relatedWords })}
        renderRow={(r, _idx, update) => (
          <div className="grid grid-cols-3 gap-2 pr-6">
            <input className={inputCls} placeholder="Kata" value={r.word} onChange={(e) => update({ word: e.target.value })} />
            <input className={inputCls} placeholder="Bacaan" value={r.reading} onChange={(e) => update({ reading: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={r.meaning} onChange={(e) => update({ meaning: e.target.value })} />
          </div>
        )}
      />
      <SectionTitle>Contoh Kalimat</SectionTitle>
      <ArraySection
        label="Contoh"
        items={form.examples}
        emptyItem={{ text: "", reading: "", meaning: "", audioUrl: "" }}
        onChange={(examples) => set({ examples })}
        renderRow={(ex, _idx, update) => (
          <div className="grid grid-cols-2 gap-2 pr-6">
            <input className={inputCls} placeholder="Kalimat" value={ex.text} onChange={(e) => update({ text: e.target.value })} />
            <input className={inputCls} placeholder="Furigana" value={ex.reading} onChange={(e) => update({ reading: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={ex.meaning} onChange={(e) => update({ meaning: e.target.value })} />
            <input className={inputCls} placeholder="URL Audio" value={ex.audioUrl} onChange={(e) => update({ audioUrl: e.target.value })} />
          </div>
        )}
      />
    </>
  );
}

function GrammarFormSection({
  form,
  setForm,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));
  return (
    <>
      <SectionTitle>Data Tata Bahasa</SectionTitle>
      <Field label="Title HTML (pola)">
        <TiptapEditor value={form.titleHtml} onChange={(val) => set({ titleHtml: val })} enableImageUpload={false} placeholder="〜ている" />
      </Field>
      <Field label="Struktur HTML">
        <TiptapEditor value={form.structureHtml} onChange={(val) => set({ structureHtml: val })} enableImageUpload={false} placeholder="<p>V-て + いる</p>" />
      </Field>
      <Field label="Keterangan (About HTML)">
        <TiptapEditor value={form.aboutHtml} onChange={(val) => set({ aboutHtml: val })} enableImageUpload={false} placeholder="<p>Digunakan untuk...</p>" />
      </Field>
      <SectionTitle>Contoh Kalimat</SectionTitle>
      <ArraySection
        label="Contoh"
        items={form.examples}
        emptyItem={{ text: "", reading: "", meaning: "", audioUrl: "" }}
        onChange={(examples) => set({ examples })}
        renderRow={(ex, _idx, update) => (
          <div className="grid grid-cols-2 gap-2 pr-6">
            <input className={inputCls} placeholder="Kalimat" value={ex.text} onChange={(e) => update({ text: e.target.value })} />
            <input className={inputCls} placeholder="Furigana" value={ex.reading} onChange={(e) => update({ reading: e.target.value })} />
            <input className={inputCls} placeholder="Arti" value={ex.meaning} onChange={(e) => update({ meaning: e.target.value })} />
            <input className={inputCls} placeholder="URL Audio" value={ex.audioUrl} onChange={(e) => update({ audioUrl: e.target.value })} />
          </div>
        )}
      />
      <SectionTitle>Field Lanjutan</SectionTitle>
      <ArraySection
        label="Sinonim"
        items={form.synonyms}
        emptyItem={{ baseForm: "", partOfSpeech: "", synonyms: "" }}
        onChange={(synonyms) => set({ synonyms })}
        renderRow={(s, _idx, update) => (
          <div className="grid grid-cols-3 gap-2 pr-6">
            <input className={inputCls} placeholder="Base form" value={s.baseForm} onChange={(e) => update({ baseForm: e.target.value })} />
            <input className={inputCls} placeholder="Part of speech" value={s.partOfSpeech} onChange={(e) => update({ partOfSpeech: e.target.value })} />
            <input className={inputCls} placeholder="Sinonim (koma)" value={s.synonyms} onChange={(e) => update({ synonyms: e.target.value })} />
          </div>
        )}
      />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Fun Fact (JSON array)">
          <textarea className={textareaCls} rows={3} value={form.funFact} onChange={(e) => set({ funFact: e.target.value })} placeholder='["..."]' />
        </Field>
        <Field label="Caution (JSON array)">
          <textarea className={textareaCls} rows={3} value={form.caution} onChange={(e) => set({ caution: e.target.value })} placeholder='["..."]' />
        </Field>
      </div>
    </>
  );
}

// ── Item Form Modal ────────────────────────────────────────────────────────

type ModalMode = { mode: "create"; level: Level; type: TheoryType } | { mode: "edit"; itemId: string; level: Level; type: TheoryType };

function ItemFormModal({
  modalMode,
  onClose,
  onSaved,
}: {
  modalMode: ModalMode;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = modalMode.mode === "edit";
  const itemId = isEdit ? (modalMode as any).itemId as string : null;

  const { data: existingItem, isLoading: loadingItem } = trpc.adminTheory.getItem.useQuery(
    { id: itemId! },
    { enabled: isEdit && !!itemId }
  );

  const [form, setForm] = useState<FormState>(() =>
    defaultForm(modalMode.level, modalMode.type)
  );
  const [initialized, setInitialized] = useState(!isEdit);

  useEffect(() => {
    setForm(defaultForm(modalMode.level, modalMode.type));
    setInitialized(!isEdit);
  }, [itemId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (isEdit && existingItem && !initialized) {
    setForm(itemToForm(existingItem, modalMode.level, modalMode.type));
    setInitialized(true);
  }

  const utils = trpc.useUtils();

  const createMutation = trpc.adminTheory.createItem.useMutation({
    onSuccess: () => { void utils.adminTheory.listItems.invalidate(); onSaved(); },
  });
  const updateMutation = trpc.adminTheory.updateItem.useMutation({
    onSuccess: () => { void utils.adminTheory.listItems.invalidate(); onSaved(); },
  });

  const isLoading = isEdit && loadingItem;
  const isSaving = createMutation.isPending || updateMutation.isPending;
  const error = createMutation.error?.message || updateMutation.error?.message;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = formToData(form);
    if (isEdit && itemId) {
      updateMutation.mutate({
        id: itemId,
        unit: Number(form.unit) || 1,
        title: form.title,
        reading: form.reading || undefined,
        meaning: form.meaning || undefined,
        audioUrl: form.audioUrl || undefined,
        data,
      });
    } else {
      createMutation.mutate({
        level: form.level,
        type: form.type,
        unit: Number(form.unit) || 1,
        title: form.title,
        reading: form.reading || undefined,
        meaning: form.meaning || undefined,
        audioUrl: form.audioUrl || undefined,
        data,
      });
    }
  }

  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm overflow-y-auto py-8 px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl border-b border-slate-100 bg-white px-6 py-4">
          <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-[#F97316]">
              {isEdit ? "Edit Item" : "Tambah Item"}
            </p>
            <h2 className="text-sm font-black text-slate-900">
              {isEdit ? itemId : `Item ${TYPES.find((t) => t.id === form.type)?.label} Baru`}
            </h2>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all cursor-pointer">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {isLoading ? (
          <div className="flex h-40 items-center justify-center text-xs font-bold text-slate-400">Memuat data item...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {/* Header fields */}
            <div className="grid grid-cols-3 gap-3">
              <Field label="Level">
                <select
                  className={inputCls}
                  value={form.level}
                  onChange={(e) => set({ level: e.target.value as Level })}
                  disabled={isEdit}
                >
                  {LEVELS.map((l) => (
                    <option key={l.id} value={l.id}>{l.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Tipe">
                <select
                  className={inputCls}
                  value={form.type}
                  onChange={(e) => set({ type: e.target.value as TheoryType })}
                  disabled={isEdit}
                >
                  {TYPES.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Unit">
                <input
                  className={inputCls}
                  type="number"
                  min={1}
                  value={form.unit}
                  onChange={(e) => set({ unit: e.target.value })}
                  required
                />
              </Field>
            </div>

            <Field label="Title / Pola *">
              <input
                className={inputCls}
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder={form.type === "grammar" ? "〜てしまう" : form.type === "kanji" ? "日" : "学校"}
                required
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Bacaan (Furigana)">
                <input className={inputCls} value={form.reading} onChange={(e) => set({ reading: e.target.value })} placeholder="がっこう" />
              </Field>
              <Field label="Arti / Makna Utama">
                <input className={inputCls} value={form.meaning} onChange={(e) => set({ meaning: e.target.value })} placeholder="sekolah" />
              </Field>
            </div>

            <Field label="URL Audio (opsional)">
              <input className={inputCls} value={form.audioUrl} onChange={(e) => set({ audioUrl: e.target.value })} placeholder="https://..." />
            </Field>

            {/* Per-type sections */}
            {form.type === "kanji" && <KanjiFormSection form={form} setForm={setForm} />}
            {form.type === "javi" && <JaviFormSection form={form} setForm={setForm} />}
            {form.type === "grammar" && <GrammarFormSection form={form} setForm={setForm} />}

            {error && (
              <div className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-bold text-rose-600">{error}</div>
            )}

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-black text-white hover:bg-[#EA580C] transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSaving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Item"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ── Delete Confirm Modal ───────────────────────────────────────────────────

function DeleteModal({
  itemId,
  itemTitle,
  onClose,
  onDeleted,
}: {
  itemId: string;
  itemTitle: string;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const utils = trpc.useUtils();
  const { data: affected } = trpc.adminTheory.getAffectedCount.useQuery({ id: itemId });
  const deleteMutation = trpc.adminTheory.deleteItem.useMutation({
    onSuccess: () => { void utils.adminTheory.listItems.invalidate(); onDeleted(); },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-black text-slate-900">Hapus Item</h3>
            <p className="mt-1 text-xs font-semibold text-slate-500 break-words">
              Item <span className="font-black text-slate-800">"{itemTitle}"</span> akan dihapus permanen.
            </p>
            {affected && affected.bookmarks > 0 && (
              <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2.5 text-xs font-bold text-amber-700">
                ⚠️ {affected.bookmarks} user sudah mem-bookmark item ini. Bookmark mereka akan ikut terhapus.
              </div>
            )}
          </div>
        </div>
        {deleteMutation.error && (
          <div className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
            {deleteMutation.error.message}
          </div>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            onClick={() => deleteMutation.mutate({ id: itemId })}
            disabled={deleteMutation.isPending}
            className="rounded-xl bg-rose-500 px-5 py-2.5 text-xs font-black text-white hover:bg-rose-600 transition-all disabled:opacity-50 cursor-pointer"
          >
            {deleteMutation.isPending ? "Menghapus..." : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Type Badge ─────────────────────────────────────────────────────────────

function TypeBadge({ type }: { type: string }) {
  const config: Record<string, { label: string; cls: string }> = {
    kanji: { label: "Kanji", cls: "bg-violet-50 text-violet-700" },
    javi: { label: "Kosakata", cls: "bg-emerald-50 text-emerald-700" },
    grammar: { label: "Tata Bahasa", cls: "bg-blue-50 text-blue-700" },
  };
  const c = config[type] ?? { label: type, cls: "bg-slate-100 text-slate-600" };
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${c.cls}`}>{c.label}</span>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────

export default function AdminTheoryPage() {
  const [filterLevel, setFilterLevel] = useState<Level>("n5");
  const [filterType, setFilterType] = useState<TheoryType>("kanji");
  const [filterUnit, setFilterUnit] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: units = [] } = trpc.adminTheory.listUnits.useQuery({
    level: filterLevel,
    type: filterType,
  });

  const { data: items = [], isLoading } = trpc.adminTheory.listItems.useQuery({
    level: filterLevel,
    type: filterType,
    unit: filterUnit,
    search: debouncedSearch || undefined,
  });

  function handleSearchChange(val: string) {
    setSearch(val);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => setDebouncedSearch(val), 350);
  }

  function handleLevelChange(level: Level) {
    setFilterLevel(level);
    setFilterUnit(undefined);
  }

  function handleTypeChange(type: TheoryType) {
    setFilterType(type);
    setFilterUnit(undefined);
  }

  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#F97316]">Admin</p>
          <h1 className="text-xl font-black text-slate-900">Materi Teori JLPT</h1>
          <p className="mt-1 text-xs font-semibold text-slate-400">
            Kelola item kanji, kosakata, dan tata bahasa.
          </p>
        </div>
        <button
          onClick={() => setModalMode({ mode: "create", level: filterLevel, type: filterType })}
          className="flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black text-white hover:bg-[#EA580C] transition-all shadow-md cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Item
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-3">
          {/* Level */}
          <div className="flex-1 min-w-[120px]">
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Level</label>
            <div className="flex gap-1.5 flex-wrap">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => handleLevelChange(l.id)}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-black transition-all cursor-pointer ${
                    filterLevel === l.id
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-orange-50 hover:text-[#F97316]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Tipe</label>
            <div className="flex gap-1.5 flex-wrap">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTypeChange(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-black transition-all cursor-pointer ${
                    filterType === t.id
                      ? "bg-slate-950 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unit */}
          <div className="w-36">
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Unit</label>
            <select
              className={inputCls}
              value={filterUnit ?? ""}
              onChange={(e) => setFilterUnit(e.target.value ? Number(e.target.value) : undefined)}
            >
              <option value="">Semua unit</option>
              {units.map((u: number) => (
                <option key={u} value={u}>Unit {u}</option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Cari</label>
            <input
              className={inputCls}
              placeholder="Title, bacaan, arti..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
          <p className="text-xs font-black text-slate-500">
            {isLoading ? "Memuat..." : `${items.length} item`}
            {items.length === 200 && <span className="ml-1 text-amber-600">(limit 200 — gunakan filter unit)</span>}
          </p>
        </div>

        {isLoading ? (
          <div className="flex h-40 items-center justify-center text-xs font-bold text-slate-400">Memuat data...</div>
        ) : items.length === 0 ? (
          <div className="flex h-40 flex-col items-center justify-center gap-2 text-xs font-bold text-slate-400">
            <p>Tidak ada item ditemukan.</p>
            <button
              onClick={() => setModalMode({ mode: "create", level: filterLevel, type: filterType })}
              className="text-[#F97316] hover:underline"
            >
              Tambah item baru →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-5 py-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Title</th>
                  <th className="px-3 py-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Bacaan</th>
                  <th className="px-3 py-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Arti</th>
                  <th className="px-3 py-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Unit</th>
                  <th className="px-3 py-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Tipe</th>
                  <th className="px-3 py-3 text-right text-[9px] font-black uppercase tracking-widest text-slate-400">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {items.map((item: any) => (
                  <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-5 py-3 font-black text-slate-900 max-w-[200px] truncate">
                      {item.title}
                    </td>
                    <td className="px-3 py-3 text-slate-500 font-semibold max-w-[140px] truncate">
                      {item.reading || "—"}
                    </td>
                    <td className="px-3 py-3 text-slate-500 font-semibold max-w-[180px] truncate">
                      {item.meaning || "—"}
                    </td>
                    <td className="px-3 py-3 font-black text-slate-700">
                      {item.unit}
                    </td>
                    <td className="px-3 py-3">
                      <TypeBadge type={item.type} />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() =>
                            setModalMode({
                              mode: "edit",
                              itemId: item.id,
                              level: item.level as Level,
                              type: item.type as TheoryType,
                            })
                          }
                          className="rounded-lg px-3 py-1.5 text-[10px] font-black text-[#F97316] hover:bg-orange-50 transition-all cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget({ id: item.id, title: item.title })}
                          className="rounded-lg px-3 py-1.5 text-[10px] font-black text-rose-500 hover:bg-rose-50 transition-all cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {modalMode && (
        <ItemFormModal
          modalMode={modalMode}
          onClose={() => setModalMode(null)}
          onSaved={() => setModalMode(null)}
        />
      )}

      {deleteTarget && (
        <DeleteModal
          itemId={deleteTarget.id}
          itemTitle={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
          onDeleted={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
