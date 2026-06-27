"use client";

import React, { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

const TiptapEditor = dynamic(() => import("@/components/admin/TiptapEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100 animate-pulse">
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Memuat Editor...</span>
    </div>
  ),
});

type Choice = { id: string; label: string; html: string };

type StructuredData = {
  intiPembahasan: string;
  choiceExplanations: Record<string, string>;
  kesimpulan: string;
};

type Props = {
  value: string;
  onChange: (html: string) => void;
  choices: Choice[];
  correctChoiceId: string;
};

function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br>");
}

function buildPembahasanHtml(
  data: StructuredData,
  choices: Choice[],
  correctChoiceId: string,
): string {
  const intiSection = data.intiPembahasan.trim()
    ? `<section class="kaigo-id-card">
    <h4>Inti Pembahasan</h4>
    <p>${escapeHtml(data.intiPembahasan.trim())}</p>
  </section>`
    : "";

  const choiceSections = choices
    .map((choice) => {
      const isCorrect = String(choice.id) === String(correctChoiceId);
      const status = isCorrect ? "is-correct" : "is-wrong";
      const heading = `Pilihan ${choice.label}. ${stripHtmlTags(choice.html)}`;
      const explanation = (data.choiceExplanations[choice.id] ?? "").trim();
      return `<section class="kaigo-id-choice ${status}">
    <h4>${escapeHtml(heading)}</h4>
    <p>${escapeHtml(explanation)}</p>
  </section>`;
    })
    .join("\n  ");

  const kesimpulanSection = data.kesimpulan.trim()
    ? `<section class="kaigo-id-card kaigo-id-point">
    <h4>Kesimpulan</h4>
    <p>${escapeHtml(data.kesimpulan.trim())}</p>
  </section>`
    : "";

  const sections = [intiSection, choiceSections, kesimpulanSection]
    .filter(Boolean)
    .join("\n  ");

  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${sections}
</div>`;
}

function parsePembahasanHtml(html: string, choices: Choice[]): StructuredData | null {
  if (!html.includes("kaigo-id-manual")) return null;

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const wrapper = doc.querySelector(".kaigo-id-explanation.kaigo-id-manual");
    if (!wrapper) return null;

    let intiPembahasan = "";
    const choiceExplanations: Record<string, string> = {};
    let kesimpulan = "";

    const sections = wrapper.querySelectorAll("section");
    sections.forEach((section) => {
      const classList = Array.from(section.classList);
      const h4 = section.querySelector("h4");
      const heading = h4?.textContent?.trim() ?? "";

      // Remove the h4 to get only paragraph text
      const clone = section.cloneNode(true) as Element;
      clone.querySelector("h4")?.remove();
      clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
      const text = clone.textContent?.trim() ?? "";

      if (classList.includes("kaigo-id-point")) {
        kesimpulan = text;
      } else if (classList.includes("kaigo-id-choice")) {
        // Match by choice label: "Pilihan 1. ..." or "Pilihan A. ..."
        const labelMatch = heading.match(/^Pilihan\s+(\S+)\./i);
        if (labelMatch) {
          const label = labelMatch[1];
          const matched = choices.find((c) => c.label === label || c.id === label);
          if (matched) {
            choiceExplanations[matched.id] = text;
          }
        }
      } else if (classList.includes("kaigo-id-card")) {
        intiPembahasan = text;
      }
    });

    return { intiPembahasan, choiceExplanations, kesimpulan };
  } catch {
    return null;
  }
}

export default function PembahasanEditor({ value, onChange, choices, correctChoiceId }: Props) {
  const [mode, setMode] = useState<"structured" | "html">("structured");
  const [structured, setStructured] = useState<StructuredData>({
    intiPembahasan: "",
    choiceExplanations: {},
    kesimpulan: "",
  });

  // Parse HTML into structured form on first load
  useEffect(() => {
    const parsed = parsePembahasanHtml(value, choices);
    if (parsed) {
      setStructured(parsed);
      setMode("structured");
    } else {
      setMode(value.trim() ? "html" : "structured");
    }
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStructured = useCallback(
    (next: StructuredData) => {
      setStructured(next);
      onChange(buildPembahasanHtml(next, choices, correctChoiceId));
    },
    [choices, correctChoiceId, onChange],
  );

  const switchToHtml = () => {
    setMode("html");
  };

  const switchToStructured = () => {
    const parsed = parsePembahasanHtml(value, choices);
    if (parsed) {
      setStructured(parsed);
    }
    setMode("structured");
  };

  if (mode === "html") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-amber-600">
            Mode HTML Lanjutan — tampilan kotak per pilihan mungkin tidak terjaga
          </p>
          <button
            type="button"
            onClick={switchToStructured}
            className="text-[10px] font-black uppercase tracking-wider text-[#F97316] hover:underline cursor-pointer"
          >
            ← Kembali ke Editor Terstruktur
          </button>
        </div>
        <TiptapEditor
          value={value}
          onChange={onChange}
          placeholder="Masukkan pembahasan bilingual..."
          enableImageUpload
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={switchToHtml}
          className="text-[10px] font-black uppercase tracking-wider text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
        >
          Mode HTML Lanjutan →
        </button>
      </div>

      {/* Inti Pembahasan */}
      <div className="space-y-1.5">
        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
          Inti Pembahasan
        </label>
        <textarea
          value={structured.intiPembahasan}
          onChange={(e) =>
            updateStructured({ ...structured, intiPembahasan: e.target.value })
          }
          rows={4}
          placeholder="Tulis penjelasan utama soal di sini..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 focus:outline-none resize-y"
        />
      </div>

      {/* Per-choice explanations */}
      <div className="space-y-2">
        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
          Pembahasan Per Pilihan
        </label>
        <div className="space-y-3">
          {choices.map((choice) => {
            const isCorrect = String(choice.id) === String(correctChoiceId);
            return (
              <div
                key={choice.id}
                className={`rounded-xl border p-3.5 space-y-2 ${
                  isCorrect
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                      isCorrect
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isCorrect ? "BENAR" : "SALAH"}
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    Pilihan {choice.label}.{" "}
                    <span className="font-medium text-slate-500">
                      {stripHtmlTags(choice.html).slice(0, 60)}
                      {stripHtmlTags(choice.html).length > 60 ? "…" : ""}
                    </span>
                  </span>
                </div>
                <textarea
                  value={structured.choiceExplanations[choice.id] ?? ""}
                  onChange={(e) =>
                    updateStructured({
                      ...structured,
                      choiceExplanations: {
                        ...structured.choiceExplanations,
                        [choice.id]: e.target.value,
                      },
                    })
                  }
                  rows={2}
                  placeholder={`Mengapa pilihan ${choice.label} ${isCorrect ? "benar" : "salah"}...`}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 focus:outline-none resize-y"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Kesimpulan */}
      <div className="space-y-1.5">
        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
          Kesimpulan <span className="text-slate-300 normal-case font-medium">(opsional)</span>
        </label>
        <textarea
          value={structured.kesimpulan}
          onChange={(e) =>
            updateStructured({ ...structured, kesimpulan: e.target.value })
          }
          rows={2}
          placeholder="Poin kunci atau ringkasan akhir..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 focus:outline-none resize-y"
        />
      </div>
    </div>
  );
}
