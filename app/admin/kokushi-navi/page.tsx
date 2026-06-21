"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { COLOR_OPTIONS, COLOR_MAP, getColor, type ColorKey } from "@/lib/kokushi-navi/colors";

const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

type Subject = {
  id: string;
  name: string;
  nameId: string;
  description: string | null;
  colorKey: string;
  iconPath: string;
  orderIndex: number;
  status: string;
  pdfCount: number;
};

type FormState = {
  name: string;
  nameId: string;
  description: string;
  colorKey: ColorKey;
  iconPath: string;
  status: "draft" | "published";
};

type ModalState =
  | { mode: "create" }
  | { mode: "edit"; id: string }
  | null;

function SortableRow({
  subject,
  onEdit,
  onDelete,
}: {
  subject: Subject;
  onEdit: (s: Subject) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: subject.id });

  const color = getColor(subject.colorKey);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-3 transition-all ${
        isDragging ? "shadow-xl opacity-80 z-50" : "hover:border-orange-100"
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing touch-none p-1"
        aria-label="Drag to reorder"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
          <circle cx="9" cy="5" r="1" fill="currentColor" /><circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="9" cy="19" r="1" fill="currentColor" />
          <circle cx="15" cy="5" r="1" fill="currentColor" /><circle cx="15" cy="12" r="1" fill="currentColor" /><circle cx="15" cy="19" r="1" fill="currentColor" />
        </svg>
      </button>

      {/* Color icon */}
      <div className={`shrink-0 h-10 w-10 rounded-xl ${color.bg} flex items-center justify-center`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 ${color.text}`}>
          <path d={subject.iconPath} />
        </svg>
      </div>

      {/* Info */}
      <div className="flex-grow min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-black text-slate-900 truncate">{subject.name}</h3>
          <span className={`shrink-0 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
            subject.status === "published" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"
          }`}>
            {subject.status === "published" ? "Publik" : "Draft"}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 font-semibold mt-0.5">{subject.nameId}</p>
        <p className="text-[10px] text-slate-400 font-bold mt-0.5">{subject.pdfCount} dokumen</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <Link
          href={`/admin/kokushi-navi/${subject.id}`}
          className="text-[10px] font-black text-[#F97316] hover:underline uppercase tracking-wider px-2 py-1"
        >
          Kelola →
        </Link>
        <button
          onClick={() => onEdit(subject)}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(subject.id)}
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
}

const DEFAULT_FORM: FormState = {
  name: "",
  nameId: "",
  description: "",
  colorKey: "orange",
  iconPath: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  status: "draft",
};

export default function AdminKokushiPage() {
  const utils = trpc.useUtils();
  const { data: subjects = [], isLoading } = trpc.adminKokushi.listSubjects.useQuery();
  const [localSubjects, setLocalSubjects] = useState<Subject[] | null>(null);
  const displayed = localSubjects ?? subjects;

  const [modal, setModal] = useState<ModalState>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const createMutation = trpc.adminKokushi.createSubject.useMutation({
    onSuccess: () => { utils.adminKokushi.listSubjects.invalidate(); setModal(null); setLocalSubjects(null); },
  });
  const updateMutation = trpc.adminKokushi.updateSubject.useMutation({
    onSuccess: () => { utils.adminKokushi.listSubjects.invalidate(); setModal(null); setLocalSubjects(null); },
  });
  const deleteMutation = trpc.adminKokushi.deleteSubject.useMutation({
    onSuccess: () => { utils.adminKokushi.listSubjects.invalidate(); setDeleteId(null); setLocalSubjects(null); },
  });
  const reorderMutation = trpc.adminKokushi.reorderSubjects.useMutation();

  function openCreate() {
    setForm({ ...DEFAULT_FORM, status: "draft" });
    setModal({ mode: "create" });
  }

  function openEdit(s: Subject) {
    setForm({
      name: s.name,
      nameId: s.nameId,
      description: s.description ?? "",
      colorKey: s.colorKey as ColorKey,
      iconPath: s.iconPath,
      status: s.status as "draft" | "published",
    });
    setModal({ mode: "edit", id: s.id });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (modal?.mode === "create") {
      createMutation.mutate({ ...form, orderIndex: displayed.length });
    } else if (modal?.mode === "edit") {
      updateMutation.mutate({ id: modal.id, ...form });
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = displayed.findIndex((s) => s.id === active.id);
    const newIndex = displayed.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(displayed, oldIndex, newIndex);
    setLocalSubjects(reordered);

    reorderMutation.mutate(
      reordered.map((s, idx) => ({ id: s.id, orderIndex: idx }))
    );
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const selectedColor = getColor(form.colorKey);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900">国試ナビ</h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Kelola bidang ujian dan dokumen materi</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah Bidang
        </button>
      </div>

      {/* Hint */}
      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 bg-slate-50 rounded-xl px-3 py-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0">
          <circle cx="9" cy="5" r="1" fill="currentColor" /><circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="9" cy="19" r="1" fill="currentColor" />
          <circle cx="15" cy="5" r="1" fill="currentColor" /><circle cx="15" cy="12" r="1" fill="currentColor" /><circle cx="15" cy="19" r="1" fill="currentColor" />
        </svg>
        Drag baris untuk mengubah urutan tampilan
      </div>

      {/* List */}
      {isLoading ? (
        <div className="text-center py-16 text-slate-400 text-xs font-bold uppercase tracking-wider">Memuat...</div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="text-sm font-black text-slate-700">Belum ada bidang ujian</p>
          <p className="text-xs text-slate-400 font-semibold mt-1">Tambahkan bidang pertama untuk mulai</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={displayed.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2.5">
              {displayed.map((s) => (
                <SortableRow key={s.id} subject={s} onEdit={openEdit} onDelete={setDeleteId} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {/* Create/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setModal(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default" />
          <form
            onSubmit={handleSubmit}
            className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white border border-slate-100 p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-base font-black text-slate-900 sticky top-0 bg-white pb-2">
              {modal.mode === "create" ? "Tambah Bidang Ujian" : "Edit Bidang Ujian"}
            </h2>

            <Field label="Nama (Bahasa Jepang)">
              <input className={inputCls} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="例: 認知症の理解" required />
            </Field>

            <Field label="Nama (Bahasa Indonesia)">
              <input className={inputCls} value={form.nameId} onChange={(e) => setForm((f) => ({ ...f, nameId: e.target.value }))} placeholder="Contoh: Memahami Demensia" required />
            </Field>

            <Field label="Deskripsi (opsional)">
              <textarea className={inputCls + " resize-none"} rows={2} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Deskripsi singkat bidang ini..." />
            </Field>

            <Field label="Warna">
              <div className="flex flex-wrap gap-2 mt-1">
                {COLOR_OPTIONS.map((c) => {
                  const cls = COLOR_MAP[c.key];
                  const isActive = form.colorKey === c.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, colorKey: c.key }))}
                      className={`h-7 w-7 rounded-full ${cls.dot} transition-all ${isActive ? "ring-2 ring-offset-2 ring-slate-400 scale-110" : "opacity-60 hover:opacity-100"}`}
                      title={c.label}
                    />
                  );
                })}
              </div>
            </Field>

            <Field label="Icon SVG Path">
              <div className="flex gap-2 items-center">
                <div className={`shrink-0 h-9 w-9 rounded-xl ${selectedColor.bg} flex items-center justify-center`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 ${selectedColor.text}`}>
                    <path d={form.iconPath} />
                  </svg>
                </div>
                <input className={inputCls} value={form.iconPath} onChange={(e) => setForm((f) => ({ ...f, iconPath: e.target.value }))} placeholder="SVG path d attribute..." required />
              </div>
              <p className="text-[9px] text-slate-400 font-bold mt-1">Ambil path dari heroicons.com (24px outline)</p>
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
                {isSaving ? "Menyimpan..." : modal.mode === "create" ? "Tambah" : "Simpan"}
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
              <h3 className="text-base font-black text-slate-900">Hapus Bidang Ujian?</h3>
              <p className="text-xs text-slate-500 font-semibold mt-1">Semua dokumen PDF dalam bidang ini juga akan dihapus permanen.</p>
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
