"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { trpc } from "@/lib/trpc/client";

type UnitForm = {
  subjectId: number;
  subjectNameSnapshot: string;
  code: string;
  nameJa: string;
  nameId: string;
  slug: string;
  description: string;
  position: number;
  isActive: boolean;
};

const emptyForm: UnitForm = {
  subjectId: 0,
  subjectNameSnapshot: "",
  code: "",
  nameJa: "",
  nameId: "",
  slug: "",
  description: "",
  position: 0,
  isActive: true,
};

export default function KaigoUnitsAdminPage() {
  const utils = trpc.useUtils();
  const { data: subjects = [] } = trpc.questions.subjects.useQuery();
  const [subjectId, setSubjectId] = useState<number | undefined>();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive" | "archived">("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<UnitForm>(emptyForm);

  const { data: units = [], isLoading } = trpc.adminKaigoUnits.list.useQuery({
    subjectId,
    search: search || undefined,
    status,
    includeArchived: true,
  });
  const audit = trpc.adminKaigoUnits.audit.useQuery();

  const selectedSubject = useMemo(
    () => subjects.find((subject) => subject.id === form.subjectId),
    [form.subjectId, subjects],
  );

  const createUnit = trpc.adminKaigoUnits.create.useMutation({
    onSuccess: async () => {
      setForm(emptyForm);
      await utils.adminKaigoUnits.invalidate();
    },
  });
  const updateUnit = trpc.adminKaigoUnits.update.useMutation({
    onSuccess: async () => {
      setEditingId(null);
      setForm(emptyForm);
      await utils.adminKaigoUnits.invalidate();
    },
  });
  const archiveUnit = trpc.adminKaigoUnits.archiveOrDelete.useMutation({
    onSuccess: async () => {
      await utils.adminKaigoUnits.invalidate();
    },
  });

  function startEdit(unit: (typeof units)[number]) {
    setEditingId(unit.id);
    setForm({
      subjectId: unit.subjectId,
      subjectNameSnapshot: unit.subjectNameSnapshot,
      code: unit.code,
      nameJa: unit.nameJa,
      nameId: unit.nameId ?? "",
      slug: unit.slug,
      description: unit.description ?? "",
      position: unit.position,
      isActive: unit.isActive,
    });
  }

  function submitForm() {
    const subjectNameSnapshot = selectedSubject?.name || form.subjectNameSnapshot;
    const payload = { ...form, subjectNameSnapshot, nameId: form.nameId || null, slug: form.slug || null, description: form.description || null };
    if (editingId) {
      updateUnit.mutate({ id: editingId, data: payload });
    } else {
      createUnit.mutate(payload);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Konten Tryout</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Bab (単元)</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Kelola master Bab yang terikat ke satu Bidang.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-3 text-xs font-bold shadow-sm md:grid-cols-4">
          <span>Total: {units.length}</span>
          <span>Unmapped: {audit.data?.unmappedQuestions ?? 0}</span>
          <span>Mismatch: {audit.data?.mismatches.length ?? 0}</span>
          <span>Unit kosong: {audit.data?.unitsWithoutQuestions.length ?? 0}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[360px_1fr]">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">{editingId ? "Edit Bab" : "Tambah Bab"}</h2>
          <div className="mt-4 space-y-3">
            <Field label="Bidang">
              <select
                value={form.subjectId || ""}
                onChange={(event) => {
                  const nextId = Number(event.target.value);
                  const subject = subjects.find((item) => item.id === nextId);
                  setForm((current) => ({ ...current, subjectId: nextId, subjectNameSnapshot: subject?.name ?? "" }));
                }}
                className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100"
              >
                <option value="">Pilih Bidang</option>
                {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
            </Field>
            <Field label="Kode">
              <input value={form.code} onChange={(event) => setForm((current) => ({ ...current, code: event.target.value }))} className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            </Field>
            <Field label="Nama Jepang">
              <input value={form.nameJa} onChange={(event) => setForm((current) => ({ ...current, nameJa: event.target.value }))} className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            </Field>
            <Field label="Nama Indonesia">
              <input value={form.nameId} onChange={(event) => setForm((current) => ({ ...current, nameId: event.target.value }))} className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            </Field>
            <Field label="Slug">
              <input value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} placeholder="Opsional, otomatis dari kode" className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            </Field>
            <Field label="Urutan">
              <input type="number" value={form.position} onChange={(event) => setForm((current) => ({ ...current, position: Number(event.target.value) }))} className="w-full rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            </Field>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <input type="checkbox" checked={form.isActive} onChange={(event) => setForm((current) => ({ ...current, isActive: event.target.checked }))} />
              Aktif
            </label>
            <button
              type="button"
              onClick={submitForm}
              disabled={!form.subjectId || !form.code || !form.nameJa || createUnit.isPending || updateUnit.isPending}
              className="w-full rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-200"
            >
              {editingId ? "Simpan Perubahan" : "Tambah Bab"}
            </button>
            {editingId ? (
              <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black uppercase text-slate-600">
                Batal Edit
              </button>
            ) : null}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama/kode" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100" />
            <select value={subjectId ?? ""} onChange={(event) => setSubjectId(event.target.value ? Number(event.target.value) : undefined)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100">
              <option value="">Semua Bidang</option>
              {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </select>
            <select value={status} onChange={(event) => setStatus(event.target.value as typeof status)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none ring-1 ring-slate-100">
              <option value="all">Semua status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <th className="rounded-l-xl px-3 py-3">Kode</th>
                  <th className="px-3 py-3">Nama Jepang</th>
                  <th className="px-3 py-3">Nama Indonesia</th>
                  <th className="px-3 py-3">Bidang</th>
                  <th className="px-3 py-3 text-right">Soal</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="rounded-r-xl px-3 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr><td colSpan={7} className="px-3 py-8 text-center font-bold text-slate-400">Memuat Bab...</td></tr>
                ) : units.map((unit) => (
                  <tr key={unit.id}>
                    <td className="px-3 py-3 font-black text-slate-900">{unit.code}</td>
                    <td className="px-3 py-3 font-bold">{unit.nameJa}</td>
                    <td className="px-3 py-3 font-semibold text-slate-600">{unit.nameId || "-"}</td>
                    <td className="px-3 py-3 font-semibold text-slate-600">{unit.subjectNameSnapshot}</td>
                    <td className="px-3 py-3 text-right font-black">{unit.questionCount}</td>
                    <td className="px-3 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${unit.isArchived ? "bg-slate-100 text-slate-500" : unit.isActive ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {unit.isArchived ? "Archived" : unit.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button onClick={() => startEdit(unit)} className="rounded-lg bg-slate-50 px-3 py-1.5 text-[10px] font-black uppercase text-slate-600">Edit</button>
                      <button onClick={() => archiveUnit.mutate({ id: unit.id })} className="ml-1 rounded-lg bg-rose-50 px-3 py-1.5 text-[10px] font-black uppercase text-rose-600">{unit.questionCount > 0 ? "Archive" : "Delete"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</span>
      {children}
    </label>
  );
}
