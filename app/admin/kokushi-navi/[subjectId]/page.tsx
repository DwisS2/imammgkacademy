"use client";

import { use, useState, useRef } from "react";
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
import { getColor } from "@/lib/kokushi-navi/colors";

const inputCls = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-orange-100 placeholder:text-slate-300 transition-all";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

type Pdf = {
  id: string;
  subjectId: string;
  title: string;
  titleId: string;
  description: string | null;
  fileUrl: string;
  fileName: string;
  pageCount: number | null;
  pageCountSource: string;
  pageCountVerifiedAt: Date | string | null;
  pageCountMismatch: boolean;
  previousPageCount: number | null;
  orderIndex: number;
  status: string;
};

type FormState = {
  title: string;
  titleId: string;
  description: string;
  fileUrl: string;
  fileName: string;
  pageCount: string;
  status: "draft" | "published";
};

type ModalState = { mode: "create" } | { mode: "edit"; id: string } | null;

const DEFAULT_FORM: FormState = {
  title: "",
  titleId: "",
  description: "",
  fileUrl: "",
  fileName: "",
  pageCount: "",
  status: "draft",
};

function SortablePdfRow({
  pdf,
  color,
  onEdit,
  onDelete,
}: {
  pdf: Pdf;
  color: ReturnType<typeof getColor>;
  onEdit: (p: Pdf) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: pdf.id });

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

      {/* PDF icon */}
      <div className={`shrink-0 h-10 w-10 rounded-xl ${color.bg} flex items-center justify-center`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-5 w-5 ${color.text}`}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        </svg>
      </div>

      {/* Info */}
      <div className="flex-grow min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-black text-slate-900 truncate">{pdf.title}</h3>
          <span className={`shrink-0 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
            pdf.status === "published" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"
          }`}>
            {pdf.status === "published" ? "Publik" : "Draft"}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 font-semibold mt-0.5 truncate">{pdf.titleId}</p>
        <div className="flex items-center gap-3 mt-0.5">
          <p className="text-[10px] text-slate-400 font-bold truncate">{pdf.fileName}</p>
          {pdf.pageCount && (
            <p className="text-[10px] text-slate-400 font-bold shrink-0">{pdf.pageCount} hal</p>
          )}
        </div>
        {pdf.pageCountMismatch && (
          <p className="mt-1 text-[10px] font-black text-amber-600">
            Jumlah halaman perlu ditinjau
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => onEdit(pdf)}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(pdf.id)}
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

export default function AdminKokushiSubjectPage({
  params,
}: {
  params: Promise<{ subjectId: string }>;
}) {
  const { subjectId } = use(params);
  const utils = trpc.useUtils();
  const { data, isLoading } = trpc.adminKokushi.listPdfs.useQuery({ subjectId });

  const [localPdfs, setLocalPdfs] = useState<Pdf[] | null>(null);
  const displayed = localPdfs ?? data?.pdfs ?? [];

  const [modal, setModal] = useState<ModalState>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const createMutation = trpc.adminKokushi.createPdf.useMutation({
    onSuccess: () => { utils.adminKokushi.listPdfs.invalidate({ subjectId }); setModal(null); setLocalPdfs(null); },
  });
  const updateMutation = trpc.adminKokushi.updatePdf.useMutation({
    onSuccess: () => { utils.adminKokushi.listPdfs.invalidate({ subjectId }); setModal(null); setLocalPdfs(null); },
  });
  const deleteMutation = trpc.adminKokushi.deletePdf.useMutation({
    onSuccess: () => { utils.adminKokushi.listPdfs.invalidate({ subjectId }); setDeleteId(null); setLocalPdfs(null); },
  });
  const reorderMutation = trpc.adminKokushi.reorderPdfs.useMutation();

  async function handleFileUpload(file: File) {
    setIsUploading(true);
    setUploadError("");
    try {
      // 1. Get presigned URL from server
      const presignRes = await fetch("/api/upload/presign-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size: file.size, folder: "admin/attachments" }),
      });
      const presignJson = await presignRes.json();
      if (!presignRes.ok) throw new Error(presignJson.error ?? "Gagal mendapatkan upload URL");

      // 2. Upload directly from browser to R2 (no VPS bottleneck)
      const putRes = await fetch(presignJson.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: file,
      });
      if (!putRes.ok) throw new Error("Upload ke storage gagal");

      setForm((f) => ({ ...f, fileUrl: presignJson.publicUrl, fileName: file.name }));
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Upload gagal");
    } finally {
      setIsUploading(false);
    }
  }

  function openCreate() {
    setForm({ ...DEFAULT_FORM });
    setUploadError("");
    setModal({ mode: "create" });
  }

  function openEdit(p: Pdf) {
    setForm({
      title: p.title,
      titleId: p.titleId,
      description: p.description ?? "",
      fileUrl: p.fileUrl,
      fileName: p.fileName,
      pageCount: p.pageCount != null ? String(p.pageCount) : "",
      status: p.status as "draft" | "published",
    });
    setUploadError("");
    setModal({ mode: "edit", id: p.id });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      titleId: form.titleId,
      description: form.description || undefined,
      fileUrl: form.fileUrl,
      fileName: form.fileName,
      pageCount: form.pageCount ? parseInt(form.pageCount) : undefined,
      status: form.status,
    };
    if (modal?.mode === "create") {
      createMutation.mutate({ subjectId, ...payload, orderIndex: displayed.length });
    } else if (modal?.mode === "edit") {
      updateMutation.mutate({ id: modal.id, ...payload });
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = displayed.findIndex((p) => p.id === active.id);
    const newIndex = displayed.findIndex((p) => p.id === over.id);
    const reordered = arrayMove(displayed, oldIndex, newIndex);
    setLocalPdfs(reordered);

    reorderMutation.mutate(reordered.map((p, idx) => ({ id: p.id, orderIndex: idx })));
  }

  const subject = data?.subject;
  const color = getColor(subject?.colorKey ?? "orange");
  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/admin/kokushi-navi"
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </Link>
        <div className="flex-grow">
          <h1 className="text-xl font-black text-slate-900">
            {isLoading ? "Memuat..." : subject?.name ?? "Bidang Ujian"}
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            {subject?.nameId} · {displayed.length} dokumen
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Upload PDF
        </button>
      </div>

      {/* Hint */}
      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 bg-slate-50 rounded-xl px-3 py-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0">
          <circle cx="9" cy="5" r="1" fill="currentColor" /><circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="9" cy="19" r="1" fill="currentColor" />
          <circle cx="15" cy="5" r="1" fill="currentColor" /><circle cx="15" cy="12" r="1" fill="currentColor" /><circle cx="15" cy="19" r="1" fill="currentColor" />
        </svg>
        Drag baris untuk mengubah urutan tampilan dokumen
      </div>

      {/* PDF List */}
      {isLoading ? (
        <div className="text-center py-16 text-slate-400 text-xs font-bold uppercase tracking-wider">Memuat...</div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="text-sm font-black text-slate-700">Belum ada dokumen</p>
          <p className="text-xs text-slate-400 font-semibold mt-1">Upload PDF pertama untuk bidang ini</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={displayed.map((p) => p.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2.5">
              {displayed.map((p) => (
                <SortablePdfRow key={p.id} pdf={p} color={color} onEdit={openEdit} onDelete={setDeleteId} />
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
              {modal.mode === "create" ? "Upload Dokumen PDF" : "Edit Dokumen"}
            </h2>

            {/* File upload */}
            <Field label="File PDF">
              <div
                className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:border-[#F97316]/40 hover:bg-orange-50/20 transition-all"
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files[0];
                  if (file?.type === "application/pdf") handleFileUpload(file);
                }}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
                {isUploading ? (
                  <p className="text-xs font-bold text-slate-400 animate-pulse">Mengupload...</p>
                ) : form.fileName ? (
                  <div className="space-y-1">
                    <p className="text-xs font-black text-emerald-600">✓ {form.fileName}</p>
                    <p className="text-[10px] text-slate-400 font-bold">Klik untuk ganti file</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500">Klik atau drag PDF ke sini</p>
                    <p className="text-[10px] text-slate-400">Maks. 20MB</p>
                  </div>
                )}
              </div>
              {uploadError && <p className="text-[10px] text-red-500 font-bold mt-1">{uploadError}</p>}
            </Field>

            <Field label="Judul (Bahasa Jepang)">
              <input className={inputCls} value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="例: 認知症のアセスメント" required />
            </Field>

            <Field label="Judul (Bahasa Indonesia)">
              <input className={inputCls} value={form.titleId} onChange={(e) => setForm((f) => ({ ...f, titleId: e.target.value }))} placeholder="Contoh: Asesmen Demensia" required />
            </Field>

            <Field label="Deskripsi (opsional)">
              <textarea className={inputCls + " resize-none"} rows={2} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Deskripsi singkat isi dokumen..." />
            </Field>

            <div className="flex gap-3">
              <div className="w-24">
                <Field label="Jml Halaman">
                  <input type="number" className={inputCls} value={form.pageCount} onChange={(e) => setForm((f) => ({ ...f, pageCount: e.target.value }))} min={1} placeholder="—" />
                </Field>
              </div>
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
              <button
                type="submit"
                disabled={isSaving || isUploading || (!form.fileUrl && modal.mode === "create")}
                className="flex-1 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-black transition-all cursor-pointer"
              >
                {isSaving ? "Menyimpan..." : modal.mode === "create" ? "Simpan Dokumen" : "Perbarui"}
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
              <h3 className="text-base font-black text-slate-900">Hapus Dokumen?</h3>
              <p className="text-xs text-slate-500 font-semibold mt-1">Dokumen ini akan dihapus permanen dari sistem.</p>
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
