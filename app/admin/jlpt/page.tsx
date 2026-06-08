"use client";

import React, { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { trpc } from "@/lib/trpc/client";
import Alert, { AlertVariant } from "@/components/ui/Alert";
import ConfirmModal from "@/components/ui/ConfirmModal";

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

// ─── Constants ────────────────────────────────────────────────────────────────

const JLPT_LEVELS = ["JLPT N5", "JLPT N4", "JLPT N3", "JLPT N2", "JLPT N1"] as const;
type JlptLevel = (typeof JLPT_LEVELS)[number];

const LEVEL_SHORT: Record<JlptLevel, string> = {
  "JLPT N5": "N5",
  "JLPT N4": "N4",
  "JLPT N3": "N3",
  "JLPT N2": "N2",
  "JLPT N1": "N1",
};

const LEVEL_COLORS: Record<JlptLevel, { bg: string; text: string; border: string; ring: string; dot: string }> = {
  "JLPT N5": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", ring: "ring-emerald-500", dot: "bg-emerald-500" },
  "JLPT N4": { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", ring: "ring-teal-500", dot: "bg-teal-500" },
  "JLPT N3": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", ring: "ring-blue-500", dot: "bg-blue-500" },
  "JLPT N2": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", ring: "ring-violet-500", dot: "bg-violet-500" },
  "JLPT N1": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", ring: "ring-rose-500", dot: "bg-rose-500" },
};

const SECTION_META: Record<string, { icon: string; color: string; label: string }> = {
  "Kosakata":              { icon: "📖", color: "bg-amber-100 text-amber-800", label: "Kosakata" },
  "Huruf":                 { icon: "文", color: "bg-purple-100 text-purple-800", label: "Huruf" },
  "Tata bahasa":           { icon: "✏️", color: "bg-blue-100 text-blue-800", label: "Tata Bahasa" },
  "Tantangan":             { icon: "⚡", color: "bg-orange-100 text-orange-800", label: "Tantangan" },
  "Pemahaman Mendengar":   { icon: "🎧", color: "bg-green-100 text-green-800", label: "Mendengar" },
  "Pemahaman Membaca":     { icon: "📄", color: "bg-pink-100 text-pink-800", label: "Membaca" },
};

const ALL_SECTIONS = Object.keys(SECTION_META);

const STATUS_META: Record<string, { label: string; color: string }> = {
  published: { label: "Published", color: "bg-green-100 text-green-700" },
  draft:     { label: "Draft",     color: "bg-yellow-100 text-yellow-700" },
  archived:  { label: "Arsip",     color: "bg-slate-100 text-slate-500" },
};

// ─── Types ─────────────────────────────────────────────────────────────────────

type JlptQuestion = {
  id: string;
  level: string;
  section: string;
  status: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  course?: string | null;
  sourceUrl?: string | null;
  audioUrl?: string | null;
  imageUrls?: string[] | null;
  dataSource: string;
  createdAt: string | Date;
  updatedAt?: string | Date | null;
};

type QuestionForm = {
  id: string;
  level: JlptLevel;
  section: string;
  status: "published" | "draft" | "archived";
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  course: string;
  sourceUrl: string;
  audioUrl: string;
  dataSource: string;
};

type ImportItem = {
  id: string;
  level: string;
  section: string;
  text?: string;
  questionText?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  course?: string;
  sourceUrl?: string;
  audioUrl?: string;
  imageUrls?: string[];
  source?: string;
  dataSource?: string;
  status?: string;
};

const defaultForm: QuestionForm = {
  id: "",
  level: "JLPT N5",
  section: "Kosakata",
  status: "published",
  questionText: "",
  options: ["", "", "", ""],
  correctAnswer: "",
  explanation: "",
  course: "",
  sourceUrl: "",
  audioUrl: "",
  dataSource: "manual",
};

// ─── Helper ────────────────────────────────────────────────────────────────────

function truncate(str: string, n: number) {
  return str.length > n ? str.slice(0, n) + "…" : str;
}

function genId(level: JlptLevel) {
  const short = LEVEL_SHORT[level].toLowerCase().replace(" ", "");
  return `${short}-${Date.now().toString(36)}`;
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function SectionBadge({ section }: { section: string }) {
  const meta = SECTION_META[section];
  if (!meta) return <span className="text-[10px] font-bold text-slate-400">{section}</span>;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${meta.color}`}>
      <span>{meta.icon}</span>
      {meta.label}
    </span>
  );
}

function LevelBadge({ level }: { level: string }) {
  const colors = LEVEL_COLORS[level as JlptLevel] ?? { bg: "bg-slate-100", text: "text-slate-600", border: "border-slate-200", ring: "", dot: "bg-slate-400" };
  const short = LEVEL_SHORT[level as JlptLevel] ?? level;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black border ${colors.bg} ${colors.text} ${colors.border}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
      {short}
    </span>
  );
}

// ─── Preview Panel ─────────────────────────────────────────────────────────────

function QuestionPreviewPanel({
  question,
  onEdit,
  onDelete,
  onClose,
}: {
  question: JlptQuestion;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const letters = ["A", "B", "C", "D", "E"];

  return (
    <div className="flex flex-col h-full">
      <style>{`
        .tiptap-preview p { margin-bottom: 0.4rem; }
        .tiptap-preview p:last-child { margin-bottom: 0; }
        .tiptap-preview h2 { font-size: 0.9rem; font-weight: 800; color: #0f172a; margin: 0.75rem 0 0.3rem; }
        .tiptap-preview h3 { font-size: 0.8rem; font-weight: 800; color: #0f172a; margin: 0.5rem 0 0.25rem; }
        .tiptap-preview ul { list-style-type: disc; padding-left: 1.1rem; margin-bottom: 0.4rem; }
        .tiptap-preview ol { list-style-type: decimal; padding-left: 1.1rem; margin-bottom: 0.4rem; }
        .tiptap-preview li { margin-bottom: 0.2rem; }
        .tiptap-preview blockquote { border-left: 3px solid #f97316; padding-left: 0.6rem; color: #64748b; font-style: italic; margin: 0.5rem 0; }
        .tiptap-preview strong { font-weight: 700; }
        .tiptap-preview em { font-style: italic; }
        .tiptap-preview u { text-decoration: underline; }
        .tiptap-preview a { color: #f97316; text-decoration: underline; }
        .tiptap-preview table { border-collapse: collapse; width: 100%; margin: 0.5rem 0; font-size: 0.7rem; }
        .tiptap-preview th, .tiptap-preview td { border: 1px solid #cbd5e1; padding: 0.3rem 0.5rem; }
        .tiptap-preview th { background: #f8fafc; font-weight: 700; }
      `}</style>
      {/* Header */}
      <div className="flex items-start justify-between p-5 border-b border-slate-100">
        <div className="flex items-center gap-2 flex-wrap">
          <LevelBadge level={question.level} />
          <SectionBadge section={question.section} />
          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${STATUS_META[question.status]?.color ?? "bg-slate-100 text-slate-500"}`}>
            {STATUS_META[question.status]?.label ?? question.status}
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-all cursor-pointer shrink-0 ml-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Body - scrollable */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* ID */}
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">ID Soal</p>
          <p className="text-xs font-mono text-slate-500">{question.id}</p>
        </div>

        {/* Question text */}
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Soal</p>
          <div
            className="tiptap-preview text-sm text-slate-800 leading-relaxed bg-slate-50 rounded-xl p-4 border border-slate-100 font-medium"
            dangerouslySetInnerHTML={{ __html: question.questionText }}
          />
        </div>

        {/* Options */}
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Pilihan Jawaban</p>
          <div className="space-y-2">
            {question.options.map((opt, i) => {
              const isCorrect = opt === question.correctAnswer;
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 px-3 py-2.5 rounded-xl text-sm border transition-all ${
                    isCorrect
                      ? "bg-green-50 border-green-200 text-green-800"
                      : "bg-white border-slate-100 text-slate-700"
                  }`}
                >
                  <span className={`shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-black ${isCorrect ? "bg-green-500 text-white" : "bg-slate-100 text-slate-500"}`}>
                    {letters[i]}
                  </span>
                  <span className="font-medium">{opt}</span>
                  {isCorrect && (
                    <span className="ml-auto shrink-0 text-[9px] font-black uppercase text-green-600">✓ Benar</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Explanation */}
        {question.explanation && (
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Penjelasan</p>
            <div
              className="tiptap-preview text-xs text-slate-600 leading-relaxed bg-amber-50 rounded-xl p-4 border border-amber-100"
              dangerouslySetInnerHTML={{ __html: question.explanation }}
            />
          </div>
        )}

      </div>

      {/* Actions */}
      <div className="p-4 border-t border-slate-100 flex gap-2">
        <button
          onClick={onEdit}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-black uppercase tracking-wider hover:bg-orange-600 transition-all cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
          </svg>
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-black uppercase tracking-wider hover:bg-rose-100 transition-all cursor-pointer border border-rose-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
          Hapus
        </button>
      </div>
    </div>
  );
}

// ─── Question Form Modal ───────────────────────────────────────────────────────

type FormTab = "info" | "options" | "explanation";

function QuestionFormModal({
  form,
  isEdit,
  onClose,
  onSave,
  isSaving,
}: {
  form: QuestionForm;
  isEdit: boolean;
  onClose: () => void;
  onSave: (data: QuestionForm) => void;
  isSaving: boolean;
}) {
  const [data, setData] = useState<QuestionForm>(form);
  const [tab, setTab] = useState<FormTab>("info");
  const letters = ["A", "B", "C", "D", "E"];

  const handleOptionChange = (i: number, val: string) => {
    const next = [...data.options];
    const wasCorrect = data.options[i] === data.correctAnswer;
    next[i] = val;
    setData({ ...data, options: next, correctAnswer: wasCorrect ? val : data.correctAnswer });
  };

  const addOption = () => {
    if (data.options.length < 5) setData({ ...data, options: [...data.options, ""] });
  };

  const removeOption = (i: number) => {
    if (data.options.length <= 2) return;
    const next = data.options.filter((_, idx) => idx !== i);
    setData({ ...data, options: next, correctAnswer: data.correctAnswer === data.options[i] ? "" : data.correctAnswer });
  };

  const isTiptapEmpty = (html: string) => !html || html === "<p></p>";
  const isValid = data.id.trim() && !isTiptapEmpty(data.questionText) && data.options.every(o => o.trim()) && !!data.correctAnswer;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex flex-col max-h-[90vh]">

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              {isEdit ? "Edit Soal JLPT" : "Tambah Soal JLPT"}
            </h2>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">
              {isEdit ? `Mengubah soal: ${form.id}` : "Buat soal baru"}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-all cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 shrink-0">
          {(["info", "options", "explanation"] as FormTab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                tab === t
                  ? "bg-[#F97316] text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {t === "info" ? "1. Info" : t === "options" ? "2. Pilihan" : "3. Penjelasan"}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">

          {/* Tab: Info */}
          {tab === "info" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">ID Soal *</label>
                  <div className="flex gap-1.5">
                    <input
                      value={data.id}
                      onChange={(e) => setData({ ...data, id: e.target.value })}
                      placeholder="misal: n5-ltw-001"
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setData({ ...data, id: genId(data.level) })}
                      title="Generate ID"
                      className="px-2 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 text-[10px] font-black transition-all cursor-pointer shrink-0"
                    >
                      Auto
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Status *</label>
                  <select
                    value={data.status}
                    onChange={(e) => setData({ ...data, status: e.target.value as QuestionForm["status"] })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Arsip</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Level JLPT *</label>
                  <select
                    value={data.level}
                    onChange={(e) => setData({ ...data, level: e.target.value as JlptLevel })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
                  >
                    {JLPT_LEVELS.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Seksi *</label>
                  <select
                    value={data.section}
                    onChange={(e) => setData({ ...data, section: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
                  >
                    {ALL_SECTIONS.map((s) => (
                      <option key={s} value={s}>{SECTION_META[s]?.icon} {s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Teks Soal *</label>
                <TiptapEditor
                  value={data.questionText}
                  onChange={(val) => setData({ ...data, questionText: val })}
                  placeholder="Tulis soal di sini..."
                />
              </div>

            </>
          )}

          {/* Tab: Options */}
          {tab === "options" && (
            <>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Pilih jawaban yang benar dengan klik radio di kiri
              </p>
              <div className="space-y-2.5">
                {data.options.map((opt, i) => {
                  const isCorrect = opt !== "" && opt === data.correctAnswer;
                  return (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${isCorrect ? "border-green-300 bg-green-50" : "border-slate-200 bg-slate-50"}`}>
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={isCorrect}
                        onChange={() => setData({ ...data, correctAnswer: opt })}
                        className="accent-green-500 w-4 h-4 shrink-0 cursor-pointer"
                      />
                      <span className={`shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-black ${isCorrect ? "bg-green-500 text-white" : "bg-slate-200 text-slate-500"}`}>
                        {letters[i]}
                      </span>
                      <input
                        value={opt}
                        onChange={(e) => handleOptionChange(i, e.target.value)}
                        placeholder={`Pilihan ${letters[i]}`}
                        className="flex-1 min-w-0 bg-transparent text-sm font-medium focus:outline-none text-slate-800 placeholder:text-slate-300"
                      />
                      {data.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeOption(i)}
                          className="text-slate-300 hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {data.options.length < 5 && (
                <button
                  type="button"
                  onClick={addOption}
                  className="w-full py-2 rounded-xl border border-dashed border-slate-300 text-[11px] font-black uppercase tracking-wider text-slate-400 hover:border-[#F97316] hover:text-[#F97316] transition-all cursor-pointer"
                >
                  + Tambah Pilihan
                </button>
              )}
              {!data.correctAnswer && (
                <p className="text-[10px] text-amber-600 font-bold">⚠ Belum ada jawaban yang dipilih sebagai benar</p>
              )}
            </>
          )}

          {/* Tab: Explanation */}
          {tab === "explanation" && (
            <>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Penjelasan ditampilkan kepada siswa setelah menjawab
              </p>
              <TiptapEditor
                value={data.explanation}
                onChange={(val) => setData({ ...data, explanation: val })}
                placeholder="Tulis penjelasan jawaban di sini..."
              />
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-slate-100 shrink-0">
          <div className="flex gap-2">
            {tab !== "info" && (
              <button
                onClick={() => setTab(tab === "explanation" ? "options" : "info")}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-wider hover:bg-slate-200 transition-all cursor-pointer"
              >
                ← Kembali
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-wider hover:bg-slate-200 transition-all cursor-pointer"
            >
              Batal
            </button>
            {tab !== "explanation" ? (
              <button
                onClick={() => setTab(tab === "info" ? "options" : "explanation")}
                className="px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-black uppercase tracking-wider hover:bg-orange-600 transition-all cursor-pointer"
              >
                Lanjut →
              </button>
            ) : (
              <button
                onClick={() => onSave(data)}
                disabled={!isValid || isSaving}
                className="px-6 py-2 rounded-xl bg-[#F97316] text-white text-xs font-black uppercase tracking-wider hover:bg-orange-600 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSaving && (
                  <svg className="animate-spin h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                )}
                {isEdit ? "Simpan Perubahan" : "Tambah Soal"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AdminJlptPage() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [activeLevel, setActiveLevel] = useState<JlptLevel>("JLPT N5");
  const [activeSection, setActiveSection] = useState<string>("semua");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [page, setPage] = useState(1);
  const [selectedQuestion, setSelectedQuestion] = useState<JlptQuestion | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<QuestionForm | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<{ id: string; variant: AlertVariant; title: string; description: string }[]>([]);
  const [importState, setImportState] = useState<"idle" | "preview" | "importing">("idle");
  const [importData, setImportData] = useState<ImportItem[]>([]);
  const [importError, setImportError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);

  const utils = trpc.useUtils();

  useEffect(() => () => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
  }, []);

  // ── Queries ────────────────────────────────────────────────────────────────
  const { data: stats } = trpc.admin.jlptStats.useQuery();

  const { data: listData, isFetching: isListFetching } = trpc.admin.jlptListQuestions.useQuery({
    page,
    limit: 15,
    level: activeLevel,
    section: activeSection === "semua" ? undefined : activeSection,
    search: debouncedSearch || undefined,
    status: statusFilter || undefined,
  });

  // ── Mutations ──────────────────────────────────────────────────────────────
  const invalidateAll = () => {
    utils.admin.jlptListQuestions.invalidate();
    utils.admin.jlptStats.invalidate();
  };

  const createMutation = trpc.admin.jlptCreateQuestion.useMutation({
    onSuccess: () => {
      showToast("success", "Soal berhasil ditambahkan");
      setShowModal(false);
      invalidateAll();
    },
    onError: (e) => showToast("error", "Gagal menyimpan soal", e.message),
  });

  const updateMutation = trpc.admin.jlptUpdateQuestion.useMutation({
    onSuccess: () => {
      showToast("success", "Soal berhasil diperbarui");
      setShowModal(false);
      setSelectedQuestion(null);
      utils.admin.jlptListQuestions.invalidate();
    },
    onError: (e) => showToast("error", "Gagal memperbarui soal", e.message),
  });

  const deleteMutation = trpc.admin.jlptDeleteQuestion.useMutation({
    onSuccess: () => {
      showToast("success", "Soal berhasil dihapus");
      setDeleteConfirmId(null);
      if (selectedQuestion?.id === deleteConfirmId) setSelectedQuestion(null);
      invalidateAll();
    },
    onError: (e) => showToast("error", "Gagal menghapus soal", e.message),
  });

  const importMutation = trpc.admin.jlptImportQuestions.useMutation({
    onSuccess: (res) => {
      showToast("success", `${res.count} soal berhasil diimpor`);
      setImportState("idle");
      setImportData([]);
      invalidateAll();
    },
    onError: (e) => {
      showToast("error", "Gagal mengimpor soal", e.message);
      setImportState("preview");
    },
  });

  // ── Helpers ────────────────────────────────────────────────────────────────
  const showToast = (variant: AlertVariant, title: string, description: string = "") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, variant, title, description }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      setDebouncedSearch(val);
      setPage(1);
    }, 350);
  };

  const handleLevelChange = (level: JlptLevel) => {
    setActiveLevel(level);
    setActiveSection("semua");
    setPage(1);
    setSelectedQuestion(null);
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setPage(1);
  };

  const openAddModal = () => {
    setEditingQuestion({ ...defaultForm, level: activeLevel, section: activeSection !== "semua" ? activeSection : "Kosakata" });
    setIsEditMode(false);
    setShowModal(true);
  };

  const openEditModal = (q: JlptQuestion) => {
    setEditingQuestion({
      id: q.id,
      level: q.level as JlptLevel,
      section: q.section,
      status: q.status as QuestionForm["status"],
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      course: q.course ?? "",
      sourceUrl: q.sourceUrl ?? "",
      audioUrl: q.audioUrl ?? "",
      dataSource: q.dataSource,
    });
    setIsEditMode(true);
    setShowModal(true);
  };

  const handleSave = (data: QuestionForm) => {
    const payload = {
      id: data.id.trim(),
      level: data.level,
      section: data.section,
      status: data.status,
      questionText: data.questionText.trim(),
      options: data.options.map((o) => o.trim()),
      correctAnswer: data.correctAnswer.trim(),
      explanation: data.explanation.trim(),
      course: data.course.trim() || null,
      sourceUrl: data.sourceUrl.trim() || null,
      audioUrl: data.audioUrl.trim() || null,
      imageUrls: null,
      dataSource: data.dataSource.trim() || "manual",
    };

    if (isEditMode && editingQuestion) {
      updateMutation.mutate({ targetId: editingQuestion.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        if (!Array.isArray(parsed)) throw new Error("File harus berupa array JSON");

        const invalid = parsed.filter(
          (item: ImportItem) =>
            !item.id ||
            !item.level ||
            !item.section ||
            !(item.questionText || item.text) ||
            !Array.isArray(item.options) ||
            item.options.length < 2 ||
            !item.correctAnswer
        );

        if (invalid.length > 0) {
          setImportError(
            `${invalid.length} item tidak valid (missing id/level/section/questionText/options/correctAnswer). Contoh ID bermasalah: ${invalid.slice(0, 3).map((i: ImportItem) => i.id || "?").join(", ")}`
          );
        }

        setImportData(parsed);
        setImportState("preview");
      } catch (err) {
        setImportError(`Format tidak valid: ${(err as Error).message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleImportConfirm = () => {
    setImportState("importing");
    const mapped = importData.map((item) => ({
      id: item.id,
      level: item.level,
      section: item.section,
      status: (item.status as "published" | "draft" | "archived") ?? "published",
      questionText: item.questionText ?? item.text ?? "",
      options: item.options ?? [],
      correctAnswer: item.correctAnswer ?? "",
      explanation: item.explanation ?? "",
      course: item.course ?? null,
      sourceUrl: item.sourceUrl ?? null,
      audioUrl: item.audioUrl ?? null,
      imageUrls: item.imageUrls ?? null,
      dataSource: item.dataSource ?? item.source ?? "learntowork",
    }));
    importMutation.mutate(mapped);
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  const items = listData?.items ?? [];
  const total = listData?.total ?? 0;
  const totalPages = listData?.totalPages ?? 1;
  const isSaving = createMutation.isPending || updateMutation.isPending;

  const levelCountMap = Object.fromEntries((stats?.byLevel ?? []).map(b => [b.level, Number(b.count)]));

  return (
    <div className="min-h-full">

      {/* ── Toast Notifications ── */}
      <div className="fixed top-4 right-4 z-[100] space-y-2 w-80">
        {toasts.map((t) => (
          <Alert
            key={t.id}
            variant={t.variant}
            styleType="accent-left"
            title={t.title}
            description={t.description}
            showIcon
            onClose={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
          />
        ))}
      </div>

      {/* ── Delete Confirm Modal ── */}
      <ConfirmModal
        isOpen={deleteConfirmId !== null}
        variant="danger"
        title="Hapus Soal?"
        description={`Soal dengan ID "${deleteConfirmId}" akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isLoading={deleteMutation.isPending}
        onConfirm={() => deleteConfirmId && deleteMutation.mutate({ id: deleteConfirmId })}
        onClose={() => setDeleteConfirmId(null)}
      />

      {/* ── Form Modal ── */}
      {showModal && editingQuestion && (
        <QuestionFormModal
          form={editingQuestion}
          isEdit={isEditMode}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
          isSaving={isSaving}
        />
      )}

      {/* ── Page Header ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 mb-6 p-6">
        {/* Decorative kanji */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[120px] font-black text-white/[0.04] select-none leading-none pointer-events-none" aria-hidden>
          問
        </div>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 text-[80px] font-black text-white/[0.025] select-none leading-none pointer-events-none" aria-hidden>
          語
        </div>

        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F97316]">Admin Panel</span>
              <span className="text-white/20">·</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">日本語能力試験</span>
            </div>
            <h1 className="text-xl font-black text-white tracking-tight">Bank Soal JLPT</h1>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              {stats ? `${Number(stats.total).toLocaleString()} soal · ${Number(stats.published).toLocaleString()} published` : "Memuat data..."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { setImportState("idle"); setImportData([]); fileInputRef.current?.click(); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              Import JSON
            </button>
            <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleFileImport} />
            <button
              onClick={openAddModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-orange-900/30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Tambah Soal
            </button>
          </div>
        </div>

        {/* Level stats mini bar */}
        {stats && (
          <div className="relative mt-5 flex items-center gap-3 flex-wrap">
            {JLPT_LEVELS.map((level) => {
              const cnt = levelCountMap[level] ?? 0;
              const pct = stats.total > 0 ? Math.round((cnt / Number(stats.total)) * 100) : 0;
              const c = LEVEL_COLORS[level];
              return (
                <div key={level} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${c.dot}`} />
                  <span className="text-[10px] font-black text-white/60">{LEVEL_SHORT[level]}</span>
                  <span className="text-[10px] font-bold text-white/40">{cnt.toLocaleString()}</span>
                  <span className="text-[10px] text-white/20">({pct}%)</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Import Preview Banner ── */}
      {importState !== "idle" && (
        <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black text-blue-900 mb-0.5">
                {importState === "importing" ? "Mengimpor soal..." : `Preview Import: ${importData.length} soal ditemukan`}
              </p>
              <p className="text-xs text-blue-600">
                {importState === "importing"
                  ? "Mohon tunggu, jangan tutup halaman ini."
                  : `Level: ${[...new Set(importData.map(d => d.level))].join(", ")} · Pastikan data sudah benar sebelum mengimpor.`}
              </p>
              {importError && <p className="text-xs text-rose-600 mt-1 font-bold">{importError}</p>}
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => { setImportState("idle"); setImportData([]); setImportError(""); }}
                disabled={importState === "importing"}
                className="px-4 py-2 rounded-xl bg-white border border-blue-200 text-blue-700 text-xs font-black uppercase tracking-wider hover:bg-blue-100 transition-all cursor-pointer disabled:opacity-50"
              >
                Batal
              </button>
              {importState === "preview" && (
                <button
                  onClick={handleImportConfirm}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-black uppercase tracking-wider hover:bg-blue-700 transition-all cursor-pointer"
                >
                  Impor Sekarang
                </button>
              )}
              {importState === "importing" && (
                <div className="flex items-center gap-2 px-4 py-2 text-xs font-black text-blue-700">
                  <svg className="animate-spin h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Mengimpor...
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Level Tabs ── */}
      <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-1">
        {JLPT_LEVELS.map((level) => {
          const isActive = activeLevel === level;
          const c = LEVEL_COLORS[level];
          const cnt = levelCountMap[level] ?? 0;
          return (
            <button
              key={level}
              onClick={() => handleLevelChange(level)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shrink-0 border ${
                isActive
                  ? `${c.bg} ${c.text} ${c.border} shadow-sm`
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isActive ? c.dot : "bg-slate-300"}`} />
              {LEVEL_SHORT[level]}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${isActive ? `${c.dot} text-white` : "bg-slate-100 text-slate-400"}`}>
                {cnt.toLocaleString()}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Section Chips ── */}
      <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-1">
        <button
          onClick={() => handleSectionChange("semua")}
          className={`px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
            activeSection === "semua"
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300"
          }`}
        >
          Semua
        </button>
        {ALL_SECTIONS.map((section) => {
          const meta = SECTION_META[section];
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              onClick={() => handleSectionChange(section)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                isActive
                  ? `${meta.color} ring-2 ring-offset-1`
                  : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300"
              }`}
            >
              <span>{meta.icon}</span>
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* ── Filter Bar ── */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Cari teks soal..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent cursor-pointer"
        >
          <option value="">Semua Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Arsip</option>
        </select>
        <div className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
          {total.toLocaleString()} soal
        </div>
      </div>

      {/* ── Main Content: Split View ── */}
      <div className={`flex gap-4 ${selectedQuestion ? "lg:flex-row" : ""}`}>

        {/* Question List */}
        <div className={`flex-1 min-w-0 ${selectedQuestion ? "lg:max-w-[55%]" : ""}`}>
          {isListFetching && items.length === 0 ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-20 bg-white rounded-2xl border border-slate-100 animate-pulse" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
              <div className="text-5xl mb-3 opacity-30">問</div>
              <p className="text-sm font-black text-slate-400 uppercase tracking-wider">Tidak ada soal ditemukan</p>
              <p className="text-xs text-slate-300 mt-1">Coba ubah filter atau tambah soal baru</p>
              <button
                onClick={openAddModal}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-black uppercase tracking-wider hover:bg-orange-600 transition-all cursor-pointer"
              >
                + Tambah Soal
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((q) => {
                const c = LEVEL_COLORS[q.level as JlptLevel] ?? { dot: "bg-slate-400", border: "border-slate-200" };
                const sectionMeta = SECTION_META[q.section];
                const isSelected = selectedQuestion?.id === q.id;
                return (
                  <div
                    key={q.id}
                    onClick={() => setSelectedQuestion(isSelected ? null : q as unknown as JlptQuestion)}
                    className={`group relative flex items-start gap-4 p-4 bg-white rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#F97316] ring-2 ring-[#F97316]/20 shadow-sm"
                        : "border-slate-100 hover:border-slate-200 hover:shadow-sm"
                    }`}
                  >
                    {/* Section color accent */}
                    <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-full ${c.dot} opacity-60`} />

                    <div className="flex-1 min-w-0 pl-3">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <LevelBadge level={q.level} />
                        <SectionBadge section={q.section} />
                        <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider ${STATUS_META[q.status]?.color ?? "bg-slate-100 text-slate-400"}`}>
                          {STATUS_META[q.status]?.label ?? q.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed line-clamp-2">
                        {truncate(q.questionText, 120)}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[9px] font-mono text-slate-300">{q.id}</span>
                        {q.options.length > 0 && (
                          <span className="text-[9px] text-slate-300">{q.options.length} pilihan</span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <button
                        onClick={(e) => { e.stopPropagation(); openEditModal(q as unknown as JlptQuestion); }}
                        title="Edit"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#F97316] hover:bg-orange-50 transition-all cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(q.id); }}
                        title="Hapus"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4">
              <p className="text-[10px] font-bold text-slate-400">
                Hal {page} dari {totalPages} · {total.toLocaleString()} soal
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page <= 1}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ←
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let p: number;
                  if (totalPages <= 5) p = i + 1;
                  else if (page <= 3) p = i + 1;
                  else if (page >= totalPages - 2) p = totalPages - 4 + i;
                  else p = page - 2 + i;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 rounded-xl text-[11px] font-black transition-all cursor-pointer ${
                        p === page
                          ? "bg-[#F97316] text-white shadow-sm"
                          : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page >= totalPages}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        {selectedQuestion && (
          <div className="hidden lg:flex lg:w-[45%] shrink-0">
            <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm sticky top-4 max-h-[calc(100vh-6rem)] overflow-hidden flex flex-col">
              <QuestionPreviewPanel
                question={selectedQuestion}
                onEdit={() => openEditModal(selectedQuestion)}
                onDelete={() => setDeleteConfirmId(selectedQuestion.id)}
                onClose={() => setSelectedQuestion(null)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Preview Drawer */}
      {selectedQuestion && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white rounded-t-2xl shadow-2xl border-t border-slate-200 max-h-[70vh] overflow-hidden flex flex-col">
          <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-1 shrink-0" />
          <QuestionPreviewPanel
            question={selectedQuestion}
            onEdit={() => { openEditModal(selectedQuestion); }}
            onDelete={() => setDeleteConfirmId(selectedQuestion.id)}
            onClose={() => setSelectedQuestion(null)}
          />
        </div>
      )}
    </div>
  );
}
