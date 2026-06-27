"use client";

import { useState } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { COLOR_OPTIONS, getColor } from "@/lib/colors";

type GroupStatus = "draft" | "published";

interface GroupFormState {
  name: string;
  description: string;
  colorKey: string;
  orderIndex: number;
  status: GroupStatus;
}

const DEFAULT_FORM: GroupFormState = {
  name: "",
  description: "",
  colorKey: "orange",
  orderIndex: 0,
  status: "draft",
};

function GroupModal({
  initial,
  onClose,
  onSave,
  isPending,
}: {
  initial?: GroupFormState & { id?: string };
  onClose: () => void;
  onSave: (data: GroupFormState) => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState<GroupFormState>(initial ?? DEFAULT_FORM);

  const c = getColor(form.colorKey);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-black text-slate-900">{initial?.id ? "Edit Grup" : "Buat Grup Baru"}</h2>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 transition">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Nama Grup *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Misal: N5 Dasar"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Deskripsi</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Deskripsi singkat..."
              rows={2}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 placeholder:text-slate-300 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Urutan</label>
            <input
              type="number"
              min={0}
              value={form.orderIndex}
              onChange={(e) => setForm((f) => ({ ...f, orderIndex: Number(e.target.value) }))}
              className="w-24 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-black text-slate-900 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Warna</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((opt) => {
                const cc = getColor(opt.key);
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, colorKey: opt.key }))}
                    title={opt.label}
                    className={`h-7 w-7 rounded-full transition ring-offset-2 ${cc.dot.replace("bg-", "bg-")} ${form.colorKey === opt.key ? "ring-2 ring-slate-600" : "hover:scale-110"}`}
                  />
                );
              })}
            </div>
            <div className={`mt-2 inline-flex items-center gap-2 rounded-xl px-3 py-1.5 ${c.bg}`}>
              <span className={`text-xs font-black ${c.text}`}>Preview: {form.name || "Nama Grup"}</span>
            </div>
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Status</label>
            <div className="flex gap-2">
              {(["draft", "published"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setForm((f) => ({ ...f, status: s }))}
                  className={`rounded-xl px-4 py-2 text-xs font-black transition ${form.status === s ? s === "published" ? "bg-[#08AFA2] text-white" : "bg-slate-800 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
                >
                  {s === "published" ? "✓ Published" : "Draft"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-2xl px-5 py-2.5 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition active:scale-95">Batal</button>
          <button
            onClick={() => onSave(form)}
            disabled={!form.name.trim() || isPending}
            className="flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-black text-white bg-[#F97316] hover:bg-orange-600 transition active:scale-95 disabled:opacity-40"
          >
            {isPending ? <><div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />Menyimpan...</> : initial?.id ? "Simpan" : "Buat Grup"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminFlashcardsPage() {
  const { data: groups, isLoading, refetch } = trpc.adminFlashcard.listGroups.useQuery();
  const createMut = trpc.adminFlashcard.createGroup.useMutation({ onSuccess: () => { void refetch(); setModal(null); } });
  const updateMut = trpc.adminFlashcard.updateGroup.useMutation({ onSuccess: () => { void refetch(); setModal(null); } });
  const deleteMut = trpc.adminFlashcard.deleteGroup.useMutation({ onSuccess: () => void refetch() });

  const [modal, setModal] = useState<null | "new" | { id: string; form: GroupFormState }>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  function openNew() { setModal("new"); }
  function openEdit(g: NonNullable<typeof groups>[0]) {
    setModal({
      id: g.id,
      form: { name: g.name, description: g.description ?? "", colorKey: g.colorKey, orderIndex: g.orderIndex, status: g.status as GroupStatus },
    });
  }

  function handleSave(form: GroupFormState) {
    if (modal === "new") {
      createMut.mutate(form);
    } else if (modal && typeof modal === "object") {
      updateMut.mutate({ id: modal.id, ...form });
    }
  }

  const isPending = createMut.isPending || updateMut.isPending;

  if (isLoading) {
    return (
      <div className="p-8 flex items-center gap-3 text-slate-400">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#F97316]" />
        <span className="text-sm font-semibold">Memuat...</span>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl">
      {modal && (
        <GroupModal
          initial={modal === "new" ? undefined : { id: modal.id, ...modal.form }}
          onClose={() => setModal(null)}
          onSave={handleSave}
          isPending={isPending}
        />
      )}

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-slate-900">フラッシュカード</h1>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">{groups?.length ?? 0} grup</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 rounded-2xl bg-[#F97316] px-5 py-2.5 text-xs font-black text-white shadow-sm hover:bg-orange-600 transition active:scale-95"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Buat Grup
        </button>
      </div>

      {!groups || groups.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 py-20 text-center">
          <p className="text-4xl mb-3">🗂️</p>
          <p className="text-sm font-black text-slate-400">Belum ada grup flashcard</p>
          <button onClick={openNew} className="mt-4 inline-block rounded-2xl bg-[#F97316] px-5 py-2.5 text-xs font-black text-white hover:bg-orange-600 transition">
            Buat Grup Pertama
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {groups.map((g) => {
            const c = getColor(g.colorKey);
            return (
              <div key={g.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 hover:border-slate-300 transition">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${c.bg}`}>
                  <span className={`text-sm font-black ${c.text}`}>{g.name.slice(0, 2)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link href={`/admin/flashcards/${g.id}`} className="text-sm font-black text-slate-900 hover:text-[#F97316] transition truncate">{g.name}</Link>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${g.status === "published" ? "bg-[#08AFA2]/10 text-[#08AFA2]" : "bg-slate-100 text-slate-500"}`}>
                      {g.status === "published" ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5">
                    {g.setCount} set{g.description && ` · ${g.description.slice(0, 60)}${g.description.length > 60 ? "…" : ""}`}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link href={`/admin/flashcards/${g.id}`} className="rounded-xl px-3.5 py-2 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition">
                    Set
                  </Link>
                  <button onClick={() => openEdit(g)} className="rounded-xl px-3.5 py-2 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition">
                    Edit
                  </button>
                  {confirmDelete === g.id ? (
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => { deleteMut.mutate({ id: g.id }); setConfirmDelete(null); }} className="rounded-xl px-3 py-2 text-xs font-black text-white bg-red-500 hover:bg-red-600 transition">Hapus</button>
                      <button onClick={() => setConfirmDelete(null)} className="rounded-xl px-3 py-2 text-xs font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition">Batal</button>
                    </div>
                  ) : (
                    <button onClick={() => setConfirmDelete(g.id)} className="rounded-xl p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 transition" title="Hapus grup">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
