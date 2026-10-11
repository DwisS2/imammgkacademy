"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import { COLOR_OPTIONS, getColor } from "@/lib/colors";
import { SortableVideoList } from "@/components/video/SortableVideoList";

const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";

const DEFAULT_ICON = "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

type ModalState =
  | { mode: "create" }
  | { mode: "edit"; id: string }
  | null;

export default function AdminVideoPage() {
  const utils = trpc.useUtils();
  const { data: groups = [], isLoading } = trpc.adminVideo.listGroups.useQuery();
  const [modal, setModal] = useState<ModalState>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const reorderMutation = trpc.adminVideo.reorderGroups.useMutation({
    onSuccess: () => utils.video.listGroups.invalidate(),
    onSettled: () => utils.adminVideo.listGroups.invalidate(),
  });

  async function reorderGroups(orderedIds: string[]) {
    await reorderMutation.mutateAsync({ orderedIds });
  }

  const createMutation = trpc.adminVideo.createGroup.useMutation({
    onSuccess: () => { utils.adminVideo.listGroups.invalidate(); setModal(null); },
  });
  const updateMutation = trpc.adminVideo.updateGroup.useMutation({
    onSuccess: () => { utils.adminVideo.listGroups.invalidate(); setModal(null); },
  });
  const deleteMutation = trpc.adminVideo.deleteGroup.useMutation({
    onSuccess: () => { utils.adminVideo.listGroups.invalidate(); setDeleteId(null); },
  });

  const [form, setForm] = useState({ name: "", colorKey: "orange", iconPath: DEFAULT_ICON, status: "draft" as "draft" | "published" });

  function openCreate() {
    setForm({ name: "", colorKey: "orange", iconPath: DEFAULT_ICON, status: "draft" });
    setModal({ mode: "create" });
  }

  function openEdit(g: typeof groups[number]) {
    setForm({ name: g.name, colorKey: g.colorKey, iconPath: g.iconPath, status: g.status as "draft" | "published" });
    setModal({ mode: "edit", id: g.id });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (modal?.mode === "create") {
      createMutation.mutate(form);
    } else if (modal?.mode === "edit") {
      updateMutation.mutate({ id: modal.id, ...form });
    }
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900">Video Belajar</h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Kelola bidang (group) dan playlist video</p>
        </div>
        <button
          onClick={openCreate}
          disabled={reorderMutation.isPending}
          className="flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Buat Bidang
        </button>
      </div>

      {/* Group List */}
      {isLoading ? (
        <div className="text-center py-16 text-slate-400 text-xs font-bold uppercase tracking-wider">Memuat...</div>
      ) : groups.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <div className="text-4xl mb-3">🎬</div>
          <p className="text-sm font-black text-slate-700">Belum ada bidang</p>
          <p className="text-xs text-slate-400 font-semibold mt-1">Buat bidang pertama untuk mulai menambah playlist</p>
        </div>
      ) : (
        <SortableVideoList
          items={groups}
          label="Urutan bidang"
          itemLabel={(g) => g.name}
          onReorder={reorderGroups}
          disabled={!!modal || !!deleteId || isSaving || deleteMutation.isPending}
          renderItem={(g) => {
            const color = getColor(g.colorKey);
            return (
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3 sm:flex-nowrap">
                <div className={`hidden h-12 w-12 rounded-xl ${color.bg} sm:flex items-center justify-center shrink-0`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-6 w-6 ${color.text}`}>
                    <path d={g.iconPath} />
                  </svg>
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-black text-slate-900 truncate">{g.name}</h3>
                    <span className={`shrink-0 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${g.status === "published" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                      {g.status === "published" ? "Publik" : "Draft"}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">{g.playlistCount} playlist</p>
                </div>
                <div className="ml-auto flex w-full items-center justify-end gap-2 shrink-0 sm:w-auto">
                  <Link
                    href={`/admin/video/${g.id}`}
                    className="text-xs font-black text-[#F97316] hover:underline uppercase tracking-wider"
                  >
                    Kelola →
                  </Link>
                  <button
                    onClick={() => openEdit(g)}
                    aria-label={`Edit ${g.name}`}
                    disabled={reorderMutation.isPending}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setDeleteId(g.id)}
                    aria-label={`Hapus ${g.name}`}
                    disabled={reorderMutation.isPending}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          }}
        />
      )}

      {/* Create/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setModal(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
          <form
            onSubmit={handleSubmit}
            className="relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-6 shadow-xl space-y-4"
          >
            <h2 className="text-base font-black text-slate-900">
              {modal.mode === "create" ? "Buat Bidang Baru" : "Edit Bidang"}
            </h2>

            <Field label="Nama Bidang">
              <input className={inputCls} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Contoh: Kaigofukushi" required />
            </Field>

            <Field label="Warna">
              <select className={inputCls} value={form.colorKey} onChange={(e) => setForm((f) => ({ ...f, colorKey: e.target.value }))}>
                {COLOR_OPTIONS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
            </Field>

            <Field label="Icon Path (SVG d=)">
              <input className={inputCls} value={form.iconPath} onChange={(e) => setForm((f) => ({ ...f, iconPath: e.target.value }))} placeholder="M12 2L2 7l10 5 10-5..." required />
            </Field>

            <div className="flex gap-3">
              <div className="flex-1">
                <Field label="Status">
                  <select className={inputCls} value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as "draft" | "published" }))}>
                    <option value="draft">Draft</option>
                    <option value="published">Publik</option>
                  </select>
                </Field>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all cursor-pointer">
                Batal
              </button>
              <button type="submit" disabled={isSaving} className="flex-1 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-black transition-all cursor-pointer">
                {isSaving ? "Menyimpan..." : modal.mode === "create" ? "Buat Bidang" : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setDeleteId(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
          <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-6 shadow-xl space-y-4">
            <div className="h-11 w-11 rounded-2xl bg-red-50 flex items-center justify-center">
              <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">Hapus Bidang?</h3>
              <p className="text-xs text-slate-500 font-semibold mt-1">Playlist dalam bidang ini tidak akan dihapus, hanya groupId-nya yang di-set null.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-600 hover:bg-slate-50 cursor-pointer">Batal</button>
              <button
                onClick={() => deleteMutation.mutate({ id: deleteId })}
                disabled={deleteMutation.isPending}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white text-xs font-black cursor-pointer"
              >
                {deleteMutation.isPending ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
