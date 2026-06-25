"use client";

import { useState } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";

export default function AdminFlashcardsPage() {
  const { data: sets, isLoading, refetch } = trpc.adminFlashcard.listSets.useQuery();
  const deleteMut = trpc.adminFlashcard.deleteSet.useMutation({
    onSuccess: () => void refetch(),
  });
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="p-8 flex items-center gap-3 text-slate-400">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#08AFA2]" />
        <span className="text-sm font-semibold">Memuat...</span>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-slate-900">フラッシュカード</h1>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            {sets?.length ?? 0} set
          </p>
        </div>
        <Link
          href="/admin/flashcards/new"
          className="flex items-center gap-2 rounded-2xl bg-[#F97316] px-5 py-2.5 text-xs font-black text-white shadow-sm hover:bg-orange-600 transition active:scale-95"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Buat Set Baru
        </Link>
      </div>

      {!sets || sets.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 py-20 text-center">
          <p className="text-4xl mb-3">🗂️</p>
          <p className="text-sm font-black text-slate-400">Belum ada flashcard set</p>
          <Link
            href="/admin/flashcards/new"
            className="mt-4 inline-block rounded-2xl bg-[#F97316] px-5 py-2.5 text-xs font-black text-white hover:bg-orange-600 transition"
          >
            Buat Set Pertama
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {sets.map((set) => (
            <div
              key={set.id}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 hover:border-slate-300 transition"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-black text-slate-900 truncate">
                    {set.title}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                      set.status === "published"
                        ? "bg-[#08AFA2]/10 text-[#08AFA2]"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {set.status === "published" ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-400 mt-0.5">
                  {set.cardCount} kartu
                  {set.description && ` · ${set.description.slice(0, 60)}${set.description.length > 60 ? "…" : ""}`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/flashcards/${set.id}/edit`}
                  className="rounded-xl px-3.5 py-2 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
                >
                  Edit
                </Link>
                {confirmDelete === set.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        deleteMut.mutate({ id: set.id });
                        setConfirmDelete(null);
                      }}
                      className="rounded-xl px-3 py-2 text-xs font-black text-white bg-red-500 hover:bg-red-600 transition"
                    >
                      Hapus
                    </button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      className="rounded-xl px-3 py-2 text-xs font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(set.id)}
                    className="rounded-xl p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 transition"
                    title="Hapus set"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
