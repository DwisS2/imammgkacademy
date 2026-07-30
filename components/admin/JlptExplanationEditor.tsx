"use client";

import { useState } from "react";
import TiptapEditor from "./TiptapEditor";
import { JlptExplanation } from "@/components/jlpt/JlptExplanation";
import { EXPLANATION_TEMPLATE_HTML, LISTENING_EXPLANATION_TEMPLATE_HTML } from "@/lib/jlpt/explanation-format";

type Mode = "edit" | "preview";

/**
 * Rich-text editor for a JLPT question's pembahasan (explanation), built on
 * top of the project's existing TiptapEditor. Adds a "Gunakan Template"
 * button that seeds a properly structured doc (real heading/list nodes, not
 * bold-as-heading text), plus an Edit/Preview toggle where Preview renders
 * through the exact same <JlptExplanation> component participants see, so
 * admin and participant views never drift apart.
 */
export function JlptExplanationEditor({
  value,
  onChange,
  error,
  isListening = false,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  isListening?: boolean;
}) {
  const [mode, setMode] = useState<Mode>("edit");
  const listeningMode = isListening || /transkrip audio|tips review listening/i.test(value);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-black text-slate-700">Pembahasan</label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(listeningMode ? LISTENING_EXPLANATION_TEMPLATE_HTML : EXPLANATION_TEMPLATE_HTML)}
            className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-[#F97316] transition hover:bg-orange-100"
          >
            Gunakan Template Pembahasan
          </button>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode("edit")}
              className={`rounded-md px-3 py-1 text-[10px] font-black uppercase tracking-wider transition ${mode === "edit" ? "bg-white text-[#F97316] shadow-sm" : "text-slate-500"}`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMode("preview")}
              className={`rounded-md px-3 py-1 text-[10px] font-black uppercase tracking-wider transition ${mode === "preview" ? "bg-white text-[#F97316] shadow-sm" : "text-slate-500"}`}
            >
              Preview
            </button>
          </div>
        </div>
      </div>

      {mode === "edit" ? (
        <div className="jlpt-explanation-editor">
          <TiptapEditor value={value} onChange={onChange} placeholder="Tulis pembahasan di sini, atau klik “Gunakan Template Pembahasan”..." />
        </div>
      ) : (
        <div className="min-h-[360px] rounded-2xl border border-orange-200 bg-orange-50/50 p-5">
          {value.trim() ? (
            <JlptExplanation content={value} />
          ) : (
            <p className="text-sm font-semibold text-slate-400">Belum ada isi untuk ditampilkan pada preview.</p>
          )}
        </div>
      )}

      {error ? <p className="mt-2 text-xs font-bold text-red-600">{error}</p> : null}
    </div>
  );
}
