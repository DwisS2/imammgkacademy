"use client";

import { useMemo, useState } from "react";
import type { MogiExplanation, MogiOption } from "@/db/schema/mogi_questions";
import {
  QuestionChoiceEditor,
  QuestionFieldError,
  QuestionFormContainer,
  QuestionPreviewCard,
  QuestionRichTextField,
  authoringInputClass,
  questionHasContent,
  questionPlainText,
  validateQuestionChoices,
  type QuestionChoice,
  type QuestionPreviewData,
} from "@/components/admin/question-authoring/QuestionAuthoring";

export type MogiQuestionForm = {
  id?: string;
  examId: string;
  examLabel?: string;
  sectionId: string;
  sectionLabel?: string;
  number: number;
  part: number;
  theme: string;
  caseStudy: string;
  questionJa: string;
  questionTranslationId: string;
  options: MogiOption[];
  answer: number;
  explanation: MogiExplanation;
};

type ValidationErrors = Partial<Record<"questionJa" | "options" | "answer" | "explanation" | "japanese", string>>;

const tabs = [
  { id: "general", label: "1. Informasi & Soal" },
  { id: "choices", label: "2. Pilihan" },
  { id: "explanations", label: "3. Pembahasan" },
];

function hasJapanese(value: string) {
  return /[\u3040-\u30ff\u3400-\u9fff]/.test(value);
}

function toSharedChoices(options: MogiOption[]): QuestionChoice[] {
  return options.map((option) => ({ id: String(option.no), label: String(option.no), html: option.text_ja }));
}

function toPreviewQuestion(question: MogiQuestionForm): QuestionPreviewData {
  const promptParts = [
    question.caseStudy ? `<div class="rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-700">${question.caseStudy}</div>` : "",
    question.questionJa || "<p>Belum ada pertanyaan.</p>",
    question.questionTranslationId ? `<div class="mt-2 text-xs font-semibold leading-6 text-slate-500">${question.questionTranslationId}</div>` : "",
  ].filter(Boolean);

  return {
    id: question.id,
    title: question.theme || question.id || "Soal baru",
    subtitle: `${question.examLabel ?? question.examId} / No. ${question.number} / ${question.sectionLabel ?? question.sectionId}`,
    badges: [question.examLabel ?? question.examId, `No. ${question.number}`, question.sectionLabel ?? question.sectionId],
    promptHtml: promptParts.join(""),
    choices: toSharedChoices(question.options),
    correctChoiceId: String(question.answer),
    explanationHtml: question.explanation.penjelasan_id || question.explanation.penjelasan_ja,
    explanationSections: [
      { id: "cara_cepat", label: "Cara Cepat", html: question.explanation.cara_cepat, tone: "amber" },
      { id: "inti_soal", label: "Inti Soal", html: question.explanation.inti_soal, tone: "blue" },
      { id: "materi_inti", label: "Jawaban Soal", html: question.explanation.materi_inti, tone: "rose" },
      { id: "jebakan_soal", label: "Penjelasan Hasil", html: question.explanation.jebakan_soal, tone: "slate" },
      { id: "hafalan_10detik", label: "Hafalan Logis", html: question.explanation.hafalan_10detik, tone: "violet" },
      { id: "penjelasan_ja", label: "Penjelasan Jepang", html: question.explanation.penjelasan_ja, tone: "slate" },
    ],
    keywords: question.explanation.keyword_kokushi,
    choiceExplanations: Object.fromEntries(question.options.map((option) => [String(option.no), option.explanation_id || option.explanation_ja])),
    emptyExplanationText: "Pembahasan belum tersedia.",
  };
}

function validateQuestion(form: MogiQuestionForm): ValidationErrors {
  const errors: ValidationErrors = {};
  const questionText = questionPlainText(form.questionJa);
  const choiceErrors = validateQuestionChoices(toSharedChoices(form.options), String(form.answer), { requireId: false, requireLabel: false });

  if (!questionText) errors.questionJa = "Pertanyaan wajib diisi.";
  const optionError = choiceErrors.find((error) => error !== "Pilih satu jawaban benar.");
  if (optionError) errors.options = optionError;
  if (choiceErrors.includes("Pilih satu jawaban benar.")) errors.answer = "Pilih satu jawaban benar.";
  if (!questionHasContent(form.explanation.penjelasan_id) && !questionHasContent(form.explanation.penjelasan_ja)) errors.explanation = "Pembahasan belum diisi.";
  const invalidKeywords = form.explanation.keyword_kokushi.some((keyword) => /<[^>]+>/.test(keyword));
  if (invalidKeywords) errors.explanation = "Kata kunci tidak boleh berisi HTML.";
  if (!hasJapanese(`${questionText} ${form.options.map((option) => option.text_ja).join(" ")}`)) errors.japanese = "Pertanyaan atau pilihan sebaiknya memuat karakter Jepang.";

  return errors;
}

export function MogiQuestionPreview({ question }: { question: MogiQuestionForm }) {
  return <QuestionPreviewCard question={toPreviewQuestion(question)} />;
}

export function MogiQuestionAuthoring({
  initial,
  isSaving,
  submitError,
  onClose,
  onSave,
}: {
  initial: MogiQuestionForm;
  isSaving: boolean;
  submitError?: string;
  onClose: () => void;
  onSave: (form: MogiQuestionForm) => void;
}) {
  const [form, setForm] = useState(initial);
  const [tab, setTab] = useState("general");
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [dirty, setDirty] = useState(false);
  const errors = useMemo(() => validateQuestion(form), [form]);
  const errorList = hasSubmitted ? Object.values(errors) : [];

  const update = (updater: (current: MogiQuestionForm) => MogiQuestionForm) => {
    setDirty(true);
    setForm(updater);
  };

  const save = () => {
    setHasSubmitted(true);
    const currentErrors = Object.values(validateQuestion(form));
    if (currentErrors.length > 0) {
      setMode("edit");
      return;
    }
    onSave(form);
  };

  const sharedChoices = toSharedChoices(form.options);
  const choiceError = hasSubmitted ? errors.options || errors.answer : undefined;

  return (
    <QuestionFormContainer
      title={initial.id ? `Edit Soal: ${initial.number}` : "Tambah Soal Baru"}
      description="Workflow sama seperti Bank Soal Kaigo: isi data, preview, lalu simpan."
      tabs={tabs.map((item) => item.id === "choices" ? { ...item, label: `2. Pilihan (${form.options.length})` } : item)}
      activeTab={tab}
      mode={mode}
      dirty={dirty}
      errors={errorList}
      submitError={submitError}
      isSaving={isSaving}
      isEditing={Boolean(initial.id)}
      preview={<MogiQuestionPreview question={form} />}
      onTabChange={setTab}
      onModeChange={setMode}
      onClose={onClose}
      onSave={save}
    >
      <form className="space-y-6" noValidate>
        {tab === "general" ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-4">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Nomor<input type="number" value={form.number} disabled={Boolean(form.id)} onChange={(event) => update((current) => ({ ...current, number: Number(event.target.value) }))} className={`${authoringInputClass} mt-1`} /></label>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Part<input type="number" value={form.part} onChange={(event) => update((current) => ({ ...current, part: Number(event.target.value) }))} className={`${authoringInputClass} mt-1`} /></label>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 sm:col-span-2">Tema<input value={form.theme} onChange={(event) => update((current) => ({ ...current, theme: event.target.value }))} className={`${authoringInputClass} mt-1`} /></label>
            </div>
            <QuestionRichTextField label="Studi kasus" value={form.caseStudy} onChange={(value) => update((current) => ({ ...current, caseStudy: value }))} placeholder="Opsional" />
            <QuestionRichTextField label="Soal" value={form.questionJa} onChange={(value) => update((current) => ({ ...current, questionJa: value }))} placeholder="Tulis pertanyaan..." error={hasSubmitted ? errors.questionJa || errors.japanese : undefined} />
            <QuestionRichTextField label="Terjemahan / catatan admin" value={form.questionTranslationId} onChange={(value) => update((current) => ({ ...current, questionTranslationId: value }))} placeholder="Opsional" />
          </div>
        ) : null}

        {tab === "choices" ? (
          <>
            <QuestionChoiceEditor
              choices={sharedChoices}
              correctChoiceId={String(form.answer)}
              errors={choiceError}
              showId={false}
              showLabel={false}
              onCorrectChange={(choiceId) => update((current) => ({ ...current, answer: Number(choiceId) }))}
              onChange={(index, patch) => update((current) => {
                const options = [...current.options];
                options[index] = { ...options[index], text_ja: patch.html ?? options[index].text_ja };
                return { ...current, options };
              })}
              onAdd={() => update((current) => {
                const nextNo = Math.max(...current.options.map((option) => option.no)) + 1;
                return { ...current, options: [...current.options, { no: nextNo, text_ja: "", verdict: "", explanation_ja: "", explanation_id: "" }] };
              })}
              onRemove={(index) => update((current) => ({ ...current, options: current.options.filter((_, itemIndex) => itemIndex !== index) }))}
            />
          <div className="space-y-3">
            {form.options.map((option, index) => (
              <div key={option.no} className="rounded-2xl border border-slate-100 bg-white p-4">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Pembahasan Pilihan {option.no}</p>
                <p className="mt-1 text-[11px] font-medium text-slate-500">Jelaskan mengapa pilihan ini benar atau salah.</p>
                <div className="mt-3 grid gap-4 lg:grid-cols-2">
                  <QuestionRichTextField label="Pembahasan Indonesia" value={option.explanation_id} onChange={(value) => update((current) => {
                    const options = [...current.options];
                    options[index] = { ...options[index], explanation_id: value };
                    return { ...current, options };
                  })} />
                  <QuestionRichTextField label="Pembahasan Jepang" value={option.explanation_ja} onChange={(value) => update((current) => {
                    const options = [...current.options];
                    options[index] = { ...options[index], explanation_ja: value };
                    return { ...current, options };
                  })} />
                </div>
              </div>
            ))}
          </div>
          </>
        ) : null}

        {tab === "explanations" ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-orange-100 bg-[#fff8ef] p-4">
              <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Pembahasan lengkap</p>
              <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600">Struktur ini mengikuti data MOGI lama. Setiap bagian disimpan ke field JSON yang sama, bukan digabung ke satu editor besar.</p>
            </div>
            <QuestionRichTextField label="Pembahasan Utama" value={form.explanation.penjelasan_id} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, penjelasan_id: value } }))} />
            <QuestionRichTextField label="Cara Cepat" value={form.explanation.cara_cepat} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, cara_cepat: value } }))} />
            <p className="-mt-2 text-[11px] font-medium text-slate-500">Berikan pola singkat atau trik agar siswa lebih cepat menentukan jawaban.</p>
            <QuestionRichTextField label="Inti Soal" value={form.explanation.inti_soal} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, inti_soal: value } }))} />
            <p className="-mt-2 text-[11px] font-medium text-slate-500">Tuliskan konsep utama yang sedang diuji pada soal ini.</p>
            <QuestionRichTextField label="Jawaban Soal" value={form.explanation.materi_inti} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, materi_inti: value } }))} />
            <p className="-mt-2 text-[11px] font-medium text-slate-500">Jelaskan secara langsung mengapa jawaban yang dipilih adalah jawaban yang benar.</p>
            <QuestionRichTextField label="Penjelasan Hasil" value={form.explanation.jebakan_soal} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, jebakan_soal: value } }))} />
            <p className="-mt-2 text-[11px] font-medium text-slate-500">Berikan kesimpulan atau makna akhir dari pembahasan.</p>
            <QuestionRichTextField label="Hafalan Logis" value={form.explanation.hafalan_10detik} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, hafalan_10detik: value } }))} />
            <p className="-mt-2 text-[11px] font-medium text-slate-500">Berikan cara mengingat konsep dengan bahasa sederhana.</p>
            <QuestionRichTextField label="Penjelasan Jepang" value={form.explanation.penjelasan_ja} onChange={(value) => update((current) => ({ ...current, explanation: { ...current.explanation, penjelasan_ja: value } }))} />
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Kata Kunci</label>
              <input
                value={form.explanation.keyword_kokushi.join(", ")}
                onChange={(event) => update((current) => ({
                  ...current,
                  explanation: {
                    ...current.explanation,
                    keyword_kokushi: event.target.value.split(",").map((keyword) => keyword.trim()).filter(Boolean),
                  },
                }))}
                placeholder="Contoh: 介護, 認知症, 自立支援"
                className={`${authoringInputClass} mt-1`}
              />
              <p className="mt-1 text-[11px] font-medium text-slate-500">Pisahkan beberapa tag dengan koma. HTML tidak diperbolehkan.</p>
            </div>
            <QuestionFieldError message={hasSubmitted ? errors.explanation : undefined} />
          </div>
        ) : null}
      </form>
    </QuestionFormContainer>
  );
}
