"use client";

import dynamic from "next/dynamic";
import type React from "react";
import { useEffect } from "react";

const TiptapEditor = dynamic(() => import("@/components/admin/TiptapEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[200px] items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/50">
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Memuat Editor...</span>
    </div>
  ),
});

export type QuestionAuthoringTab = {
  id: string;
  label: string;
};

export type QuestionChoice = {
  id: string;
  label: string;
  html: string;
};

export type QuestionPreviewData = {
  id?: string;
  title: string;
  subtitle?: string;
  badges?: string[];
  promptHtml: string;
  choices: QuestionChoice[];
  correctChoiceId: string;
  explanationHtml?: string;
  explanationSections?: Array<{
    id: string;
    label: string;
    html: string;
    tone?: "orange" | "amber" | "blue" | "rose" | "slate" | "violet";
  }>;
  keywords?: string[];
  choiceExplanations?: Record<string, string>;
  emptyExplanationText?: string;
};

export const authoringInputClass = "w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-orange-200 outline-none disabled:opacity-50";

export function questionPlainText(html: string | null | undefined) {
  return (html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function questionHasContent(html: string | null | undefined) {
  return questionPlainText(html).length > 0;
}

export function validateQuestionChoices(
  choices: QuestionChoice[],
  correctChoiceId: string,
  options: { requireId?: boolean; requireLabel?: boolean } = {},
) {
  const errors: string[] = [];
  const normalized = choices.map((choice) => ({
    ...choice,
    id: choice.id.trim(),
    label: choice.label.trim(),
    text: questionPlainText(choice.html),
  }));

  if (normalized.length < 2) errors.push("Minimal harus ada 2 pilihan jawaban.");
  if (normalized.some((choice) => (options.requireId !== false && !choice.id) || (options.requireLabel !== false && !choice.label) || !choice.text)) {
    errors.push(options.requireId === false && options.requireLabel === false ? "Semua pilihan yang tersedia harus diisi." : "Semua pilihan harus memiliki label dan isi jawaban.");
  }
  if (options.requireId !== false && new Set(normalized.map((choice) => choice.id)).size !== normalized.length) errors.push("ID pilihan tidak boleh duplikat.");
  if (new Set(normalized.map((choice) => choice.text.toLowerCase())).size !== normalized.length) errors.push("Isi pilihan jawaban tidak boleh duplikat.");
  if (!normalized.some((choice) => choice.id === correctChoiceId)) errors.push("Pilih satu jawaban benar.");

  return errors;
}

export function useQuestionDirtyGuard(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [enabled]);
}

export function QuestionErrorSummary({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;
  return (
    <div className="mb-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3">
      <p className="text-[10px] font-black uppercase tracking-wider text-rose-600">Periksa lagi sebelum menyimpan</p>
      <ul className="mt-1 list-disc space-y-1 pl-4 text-xs font-semibold text-rose-700">
        {errors.map((error) => <li key={error}>{error}</li>)}
      </ul>
    </div>
  );
}

export function QuestionFieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[11px] font-bold text-rose-700">{message}</p>;
}

export function QuestionRichTextField({
  label,
  value,
  onChange,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</label>
      <TiptapEditor value={value} onChange={onChange} placeholder={placeholder} enableImageUpload />
      <QuestionFieldError message={error} />
    </div>
  );
}

export function QuestionTabBar({
  tabs,
  activeTab,
  onTabChange,
  mode,
  onModeChange,
}: {
  tabs: QuestionAuthoringTab[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  mode?: "edit" | "preview";
  onModeChange?: (mode: "edit" | "preview") => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-6 py-2">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`rounded-xl px-3 py-2 text-[10px] font-black uppercase tracking-wider transition ${activeTab === tab.id ? "bg-white text-[#F97316] shadow-sm ring-1 ring-slate-100/50" : "text-slate-500 hover:bg-white/60"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {mode && onModeChange ? (
        <div className="flex rounded-xl bg-white p-1">
          <button type="button" onClick={() => onModeChange("edit")} className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase ${mode === "edit" ? "bg-[#F97316] text-white" : "text-slate-500"}`}>Edit</button>
          <button type="button" onClick={() => onModeChange("preview")} className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase ${mode === "preview" ? "bg-[#F97316] text-white" : "text-slate-500"}`}>Preview</button>
        </div>
      ) : null}
    </div>
  );
}

export function QuestionActionBar({
  isSaving,
  isEditing,
  previewMode,
  onCancel,
  onPreview,
  onSave,
}: {
  isSaving: boolean;
  isEditing: boolean;
  previewMode?: boolean;
  onCancel: () => void;
  onPreview: () => void;
  onSave: () => void;
}) {
  return (
    <footer className="sticky bottom-0 flex justify-end gap-2 border-t border-slate-100 bg-white px-6 py-4">
      <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black uppercase text-slate-500 hover:bg-slate-50">Batal</button>
      <button type="button" onClick={onPreview} className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-black uppercase text-[#F97316] hover:bg-orange-100">{previewMode ? "Kembali Edit" : "Preview"}</button>
      <button type="button" disabled={isSaving} onClick={onSave} className="rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-black uppercase text-white shadow-sm hover:bg-[#EA580C] disabled:bg-slate-200">{isSaving ? "Menyimpan..." : isEditing ? "Simpan Perubahan" : "Simpan Soal"}</button>
    </footer>
  );
}

export function QuestionFormContainer({
  title,
  description,
  tabs,
  activeTab,
  mode,
  dirty,
  errors,
  submitError,
  isSaving,
  isEditing,
  preview,
  children,
  onTabChange,
  onModeChange,
  onPreview,
  onClose,
  onSave,
}: {
  title: string;
  description: string;
  tabs: QuestionAuthoringTab[];
  activeTab: string;
  mode?: "edit" | "preview";
  dirty: boolean;
  errors: string[];
  submitError?: string;
  isSaving: boolean;
  isEditing: boolean;
  preview?: React.ReactNode;
  children: React.ReactNode;
  onTabChange: (tab: string) => void;
  onModeChange?: (mode: "edit" | "preview") => void;
  onPreview?: () => void;
  onClose: () => void;
  onSave: () => void;
}) {
  useQuestionDirtyGuard(dirty);
  const isPreview = mode === "preview";
  const close = () => {
    if (dirty && !window.confirm("Perubahan belum disimpan. Tetap keluar?")) return;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={close} aria-label="Tutup form soal" />
      <section className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-base font-black text-slate-900">{title}</h2>
            <p className="mt-0.5 text-[10px] font-semibold text-slate-400">{description}</p>
          </div>
          <button onClick={close} aria-label="Tutup modal soal" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm font-black text-slate-500 hover:bg-slate-200">x</button>
        </header>
        <QuestionTabBar tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} mode={mode} onModeChange={onModeChange} />
        <div className="flex-1 overflow-y-auto p-6">
          <QuestionErrorSummary errors={errors} />
          {isPreview ? preview : children}
          {submitError ? <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">{submitError}</p> : null}
        </div>
        <QuestionActionBar isSaving={isSaving} isEditing={isEditing} previewMode={isPreview} onCancel={close} onPreview={() => onPreview ? onPreview() : onModeChange?.(isPreview ? "edit" : "preview")} onSave={onSave} />
      </section>
    </div>
  );
}

export function QuestionChoiceEditor({
  choices,
  correctChoiceId,
  errors,
  showId = true,
  showLabel = true,
  onChange,
  onCorrectChange,
  onAdd,
  onRemove,
}: {
  choices: QuestionChoice[];
  correctChoiceId: string;
  errors?: string;
  showId?: boolean;
  showLabel?: boolean;
  onChange: (index: number, patch: Partial<QuestionChoice>) => void;
  onCorrectChange: (choiceId: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4">
        <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Panduan pengisian</p>
        <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600">Isi pilihan jawaban satu per satu, lalu pilih satu radio sebagai jawaban benar. Sistem menolak pilihan kosong, duplikat, dan jawaban benar yang tidak tersedia.</p>
      </div>
      <QuestionFieldError message={errors} />
      <div className="space-y-3">
        {choices.map((choice, index) => {
          const isCorrect = correctChoiceId === choice.id;
          return (
            <div key={`${choice.id}-${index}`} className={`grid gap-3 rounded-2xl border p-3 sm:grid-cols-[44px_1fr_auto] ${isCorrect ? "border-orange-200 bg-[#fff8ef]" : "border-slate-100 bg-slate-50/30"}`}>
              <label className="flex items-center justify-center">
                <input type="radio" checked={isCorrect} onChange={() => onCorrectChange(choice.id)} className="h-5 w-5 text-[#F97316]" />
              </label>
              <div className={`grid gap-2 ${showId && showLabel ? "sm:grid-cols-[72px_72px_1fr]" : "sm:grid-cols-1"}`}>
                {showId ? (
                  <label className="block text-[8px] font-black uppercase text-slate-400">ID
                    <input aria-label={`ID Pilihan ${index + 1}`} value={choice.id} onChange={(event) => onChange(index, { id: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-orange-200" />
                  </label>
                ) : null}
                {showLabel ? (
                  <label className="block text-[8px] font-black uppercase text-slate-400">Label
                    <input aria-label={`Label Pilihan ${index + 1}`} value={choice.label} onChange={(event) => onChange(index, { label: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-orange-200" />
                  </label>
                ) : null}
                <label className="block text-[8px] font-black uppercase text-slate-400">Pilihan {choice.label || index + 1}
                  <input aria-label={`Pilihan ${choice.label || index + 1}`} value={choice.html} onChange={(event) => onChange(index, { html: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-orange-200" />
                </label>
              </div>
              <button type="button" onClick={() => onRemove(index)} disabled={choices.length <= 2} className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-black uppercase text-slate-500 disabled:opacity-40">Hapus</button>
            </div>
          );
        })}
      </div>
      <button type="button" onClick={onAdd} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-black uppercase text-slate-700">+ Tambah Pilihan</button>
    </div>
  );
}

export function QuestionPreviewCard({ question }: { question: QuestionPreviewData }) {
  const correctChoice = question.choices.find((choice) => choice.id === question.correctChoiceId);
  const sectionTone = {
    orange: "border-orange-100 bg-orange-50/60 text-orange-800",
    amber: "border-amber-100 bg-amber-50 text-amber-800",
    blue: "border-blue-100 bg-blue-50 text-blue-800",
    rose: "border-rose-100 bg-rose-50 text-rose-800",
    slate: "border-slate-100 bg-slate-50 text-slate-700",
    violet: "border-violet-100 bg-violet-50 text-violet-800",
  };
  return (
    <div className="rounded-2xl bg-[#fffaf5] p-4">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {(question.badges ?? []).map((badge) => (
            <span key={badge} className="rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-black uppercase text-white">{badge}</span>
          ))}
        </div>
        <div className="kaigo-rich-text prose prose-sm mt-4 max-w-none font-semibold text-slate-800 prose-p:my-2" dangerouslySetInnerHTML={{ __html: question.promptHtml || "<p>Belum ada isi pertanyaan.</p>" }} />
        <div className="mt-5 space-y-2">
          {question.choices.map((choice) => {
            const isCorrect = choice.id === question.correctChoiceId;
            return (
              <div key={choice.id} className={`grid grid-cols-[32px_1fr_auto] items-start gap-3 rounded-xl border px-3 py-3 ${isCorrect ? "border-emerald-200 bg-emerald-50/70" : "border-slate-100 bg-slate-50/60"}`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black ${isCorrect ? "bg-emerald-600 text-white" : "bg-white text-slate-500"}`}>{choice.label}</span>
                <div className="kaigo-rich-text prose prose-sm max-w-none text-xs font-semibold text-slate-700 prose-p:my-0" dangerouslySetInnerHTML={{ __html: choice.html || "<p>Belum diisi.</p>" }} />
                {questionHasContent(question.choiceExplanations?.[choice.id]) ? (
                  <div className="col-start-2 -mt-1 text-[10px] font-semibold leading-relaxed text-slate-500" dangerouslySetInnerHTML={{ __html: question.choiceExplanations?.[choice.id] ?? "" }} />
                ) : null}
                {isCorrect ? <span className="rounded-full bg-emerald-600 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-white">Benar</span> : null}
              </div>
            );
          })}
        </div>
        <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50/60 p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Kunci Admin</p>
          <p className="mt-1 text-xs font-bold text-slate-600">Jawaban benar: {correctChoice?.label ?? question.correctChoiceId}</p>
        </div>
        {questionHasContent(question.explanationHtml) ? (
          <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Pembahasan</p>
            <div className="kaigo-rich-text prose prose-sm mt-2 max-w-none text-slate-700" dangerouslySetInnerHTML={{ __html: question.explanationHtml ?? "" }} />
          </div>
        ) : null}
        {(question.explanationSections ?? []).filter((section) => questionHasContent(section.html)).map((section) => (
          <div key={section.id} className={`mt-4 rounded-2xl border p-4 ${sectionTone[section.tone ?? "slate"]}`}>
            <p className="text-[10px] font-black uppercase tracking-wider">{section.label}</p>
            <div className="kaigo-rich-text prose prose-sm mt-2 max-w-none" dangerouslySetInnerHTML={{ __html: section.html }} />
          </div>
        ))}
        {question.keywords?.length ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {question.keywords.map((keyword) => <span key={keyword} className="rounded-full bg-[#0c1827] px-2.5 py-1 text-[9px] font-black text-orange-300">{keyword}</span>)}
          </div>
        ) : null}
        {!questionHasContent(question.explanationHtml) && !(question.explanationSections ?? []).some((section) => questionHasContent(section.html)) ? (
          <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-700">{question.emptyExplanationText ?? "Pembahasan belum diisi."}</div>
        ) : null}
      </div>
    </div>
  );
}

export function QuestionPreviewModal({
  question,
  onClose,
}: {
  question: QuestionPreviewData;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <button onClick={onClose} className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" aria-label="Tutup preview soal" />
      <div className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Preview Soal Admin</p>
            <h3 className="mt-1 text-base font-black text-slate-900">{question.title}</h3>
            {question.subtitle ? <p className="mt-0.5 text-[11px] font-bold text-slate-400">{question.subtitle}</p> : null}
          </div>
          <button onClick={onClose} aria-label="Tutup modal preview" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm font-black text-slate-500 hover:bg-slate-200">x</button>
        </div>
        <div className="overflow-y-auto bg-[#fffaf5] p-5 sm:p-6">
          <QuestionPreviewCard question={question} />
        </div>
      </div>
    </div>
  );
}
