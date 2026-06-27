"use client";

import React, { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { trpc } from "@/lib/trpc/client";
import { stripHtml } from "@/lib/kaigofukushi/helpers";
import Alert, { AlertVariant } from "@/components/ui/Alert";
import ConfirmModal from "@/components/ui/ConfirmModal";

const TiptapEditor = dynamic(() => import("@/components/admin/TiptapEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100 animate-pulse">
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
        Memuat Editor...
      </span>
    </div>
  ),
});

const PembahasanEditor = dynamic(() => import("@/components/admin/PembahasanEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100 animate-pulse">
      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
        Memuat Editor...
      </span>
    </div>
  ),
});

type QuestionFormData = {
  id: string;
  source: string;
  year: number;
  examRound: string;
  subjectId: number;
  subjectName: string;
  number: number;
  promptHtml: string;
  choices: { id: string; label: string; html: string }[];
  correctChoiceId: string;
  explanationHtml: string;
  explanationId: string;
  difficulty: "easy" | "medium" | "hard";
  isVerified: boolean;
};

const defaultForm: QuestionFormData = {
  id: "",
  source: "kaigofukushi",
  year: 2025,
  examRound: "第37回",
  subjectId: 1,
  subjectName: "人間の尊厳と自立",
  number: 1,
  promptHtml: "",
  choices: [
    { id: "1", label: "1", html: "" },
    { id: "2", label: "2", html: "" },
    { id: "3", label: "3", html: "" },
    { id: "4", label: "4", html: "" },
    { id: "5", label: "5", html: "" },
  ],
  correctChoiceId: "1",
  explanationHtml: "",
  explanationId: "",
  difficulty: "medium",
  isVerified: true,
};

type FormTab = "general" | "choices" | "explanations";

export default function AdminKaigofukushiPage() {
  // Queries
  const { data: years = [] } = trpc.questions.years.useQuery();
  const { data: subjects = [] } = trpc.questions.subjects.useQuery();

  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: string; variant: AlertVariant; title: string; description: string }[]>([]);
  // Confirm Modal state
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const showToast = (variant: AlertVariant, title: string, description: string = "") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, variant, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Filters State
  const [search, setSearch] = useState("");
  const [filterYear, setFilterYear] = useState<number | undefined>(undefined);
  const [filterSubject, setFilterSubject] = useState<number | undefined>(undefined);
  const [filterDifficulty, setFilterDifficulty] = useState<"easy" | "medium" | "hard" | undefined>(undefined);
  const [filterVerified, setFilterVerified] = useState<boolean | undefined>(undefined);
  const [page, setPage] = useState(1);

  // List Query
  const { data: listData, refetch: refetchList } = trpc.admin.listQuestions.useQuery({
    page,
    limit: 10,
    search: search || undefined,
    year: filterYear,
    subjectId: filterSubject,
    difficulty: filterDifficulty,
    isVerified: filterVerified,
  });

  // Stats Query
  const { data: statsData, refetch: refetchStats } = trpc.admin.stats.useQuery();

  // Mutations
  const createMutation = trpc.admin.createQuestion.useMutation({
    onSuccess: () => {
      refetchList();
      refetchStats();
      setIsFormOpen(false);
      showToast("success", "Berhasil", "Soal berhasil dibuat!");
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal membuat soal: ${err.message}`);
    },
  });

  const updateMutation = trpc.admin.updateQuestion.useMutation({
    onSuccess: () => {
      refetchList();
      refetchStats();
      setIsFormOpen(false);
      showToast("success", "Berhasil", "Soal berhasil diperbarui!");
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal memperbarui soal: ${err.message}`);
    },
  });

  const deleteMutation = trpc.admin.deleteQuestion.useMutation({
    onSuccess: () => {
      refetchList();
      refetchStats();
      showToast("success", "Berhasil", "Soal berhasil dihapus!");
      setDeleteConfirmId(null);
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal menghapus soal: ${err.message}`);
      setDeleteConfirmId(null);
    },
  });

  const importMutation = trpc.admin.importQuestions.useMutation({
    onSuccess: (res) => {
      refetchList();
      refetchStats();
      setImportPreview(null);
      showToast("success", "Impor Berhasil", `Berhasil mengimpor ${res.count} soal!`);
    },
    onError: (err) => {
      showToast("error", "Impor Gagal", `Gagal mengimpor: ${err.message}`);
    },
  });

  // Form Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<QuestionFormData>(defaultForm);
  const [activeTab, setActiveTab] = useState<FormTab>("general");

  // Import State
  const [importPreview, setImportPreview] = useState<QuestionFormData[] | null>(null);

  // Open Form for Adding
  const handleAdd = () => {
    setEditingId(null);
    setFormData(defaultForm);
    setActiveTab("general");
    setIsFormOpen(true);
  };

  // Open Form for Editing
  const handleEdit = (question: any) => {
    setEditingId(question.id);
    setFormData({
      id: question.id,
      source: question.source,
      year: question.year,
      examRound: question.examRound,
      subjectId: question.subjectId,
      subjectName: question.subjectName,
      number: question.number,
      promptHtml: question.promptHtml,
      choices: question.choices,
      correctChoiceId: question.correctChoiceId,
      explanationHtml: question.explanationHtml || "",
      explanationId: question.explanationId || "",
      difficulty: (question.difficulty as any) || "medium",
      isVerified: question.isVerified,
    });
    setActiveTab("general");
    setIsFormOpen(true);
  };

  // Delete Confirm
  const handleDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  // Choice handlers
  const handleChoiceChange = (index: number, field: "id" | "label" | "html", value: string) => {
    setFormData((prev) => {
      const newChoices = [...prev.choices];
      newChoices[index] = { ...newChoices[index], [field]: value };
      return { ...prev, choices: newChoices };
    });
  };

  const addChoice = () => {
    setFormData((prev) => {
      const nextId = String(prev.choices.length + 1);
      return {
        ...prev,
        choices: [...prev.choices, { id: nextId, label: nextId, html: "" }],
      };
    });
  };

  const removeChoice = (index: number) => {
    if (formData.choices.length <= 2) {
      showToast("warning", "Peringatan", "Soal minimal harus memiliki 2 pilihan jawaban.");
      return;
    }
    setFormData((prev) => {
      const newChoices = prev.choices.filter((_, i) => i !== index);
      let correctId = prev.correctChoiceId;
      if (!newChoices.some((c) => c.id === correctId)) {
        correctId = newChoices[0].id;
      }
      return { ...prev, choices: newChoices, correctChoiceId: correctId };
    });
  };

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Subject Sync from pre-existing subject mapping if any
    const matchedSubj = subjects.find((s) => s.id === Number(formData.subjectId));
    const finalSubjectName = matchedSubj ? matchedSubj.name : formData.subjectName;

    const finalData = {
      ...formData,
      subjectId: Number(formData.subjectId),
      subjectName: finalSubjectName,
    };

    if (editingId) {
      updateMutation.mutate({
        targetId: editingId,
        data: finalData,
      });
    } else {
      createMutation.mutate(finalData);
    }
  };

  // Handle Import file
  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const result = reader.result;
        if (!result) return;
        const json = JSON.parse(result as string);
        if (!Array.isArray(json)) {
          showToast("error", "Format Berkas Salah", "File JSON harus berupa Array dari Soal.");
          return;
        }

        // Validate basic keys for preview
        const validated = json.map((q: any) => ({
          id: String(q.id || ""),
          source: String(q.source || "kaigofukushi"),
          year: Number(q.year || 2025),
          examRound: String(q.examRound || ""),
          subjectId: Number(q.subjectId || 1),
          subjectName: String(q.subjectName || ""),
          number: Number(q.number || 1),
          promptHtml: String(q.promptHtml || ""),
          choices: Array.isArray(q.choices) ? q.choices.map((c: any) => ({
            id: String(c.id || ""),
            label: String(c.label || ""),
            html: String(c.html || ""),
          })) : [],
          correctChoiceId: String(q.correctChoiceId || ""),
          explanationHtml: String(q.explanationHtml || ""),
          explanationId: String(q.explanationId || ""),
          difficulty: (q.difficulty as any) || "medium",
          isVerified: q.isVerified !== false,
        }));

        setImportPreview(validated);
      } catch (err) {
        showToast("error", "Gagal Membaca File", "Gagal membaca file JSON. Pastikan format JSON valid.");
      }
    };
    reader.readAsText(file);
  };

  // Export current list to JSON
  const handleExportJSON = () => {
    if (!listData?.items || listData.items.length === 0) {
      showToast("warning", "Gagal Mengekspor", "Tidak ada data soal untuk diekspor.");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(listData.items, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `kaigo-questions-export-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Admin Panel · 過去問</p>
          <h1 className="mt-0.5 text-2xl font-black tracking-tight text-slate-950">Manajemen Bank Soal</h1>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">Kelola database bank soal 過去問 (Kaigofukushi)</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportJSON}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer shadow-sm flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Ekspor JSON
          </button>
          <button
            onClick={handleAdd}
            className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Tambah Soal
          </button>
        </div>
      </div>

      {/* Stats Panel */}
      {statsData && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Soal" value={statsData.totalQuestions} />
          <StatCard label="Aktif" value={statsData.verifiedQuestions} />
          <StatCard label="Jumlah Tahun" value={statsData.totalYears} />
          <StatCard label="Jumlah Bidang" value={statsData.totalSubjects} />
        </div>
      )}

      {/* Import & Search section */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 sm:gap-6 items-start">
        {/* Main List and Filters */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          {/* Filters Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Pencarian</label>
              <input
                type="text"
                placeholder="Cari kata kunci..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-orange-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tahun</label>
              <select
                value={filterYear || ""}
                onChange={(e) => {
                  setFilterYear(e.target.value ? Number(e.target.value) : undefined);
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua Tahun</option>
                {years.map((y) => (
                  <option key={y.year} value={y.year}>
                    {y.examRound} ({y.year})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Mata Pelajaran</label>
              <select
                value={filterSubject || ""}
                onChange={(e) => {
                  setFilterSubject(e.target.value ? Number(e.target.value) : undefined);
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua Bidang</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Status</label>
              <select
                value={filterVerified === undefined ? "" : String(filterVerified)}
                onChange={(e) => {
                  setFilterVerified(
                    e.target.value === "" ? undefined : e.target.value === "true"
                  );
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua Status</option>
                <option value="true">Aktif</option>
                <option value="false">Draft</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <th className="py-3 px-4 rounded-l-xl">ID / Soal</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-4">Mata Pelajaran</th>
                  <th className="py-3 px-4 text-center">Tingkat</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {listData?.items.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-extrabold text-slate-900">{q.id}</div>
                      <div className="mt-1 font-medium text-slate-400 line-clamp-1 max-w-xs sm:max-w-md">
                        {stripHtml(q.promptHtml)}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-bold text-slate-600">
                      <div>{q.examRound}</div>
                      <div className="text-[10px] text-slate-400">no. {q.number}</div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-slate-600">{q.subjectName}</td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${q.difficulty === "easy"
                          ? "bg-green-50 text-green-700"
                          : q.difficulty === "hard"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-orange-50 text-orange-700"
                          }`}
                      >
                        {q.difficulty || "medium"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${q.isVerified ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-400"
                          }`}
                      >
                        {q.isVerified ? "aktif" : "draft"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(q)}
                        className="rounded-lg bg-slate-50 hover:bg-slate-100 px-3 py-1.5 font-black uppercase text-slate-600 cursor-pointer text-[10px]"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(q.id)}
                        className="rounded-lg bg-rose-50 hover:bg-rose-100 px-3 py-1.5 font-black uppercase text-rose-600 cursor-pointer text-[10px]"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
                {(!listData || listData.items.length === 0) && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 font-bold">
                      Tidak ada data soal ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {listData && listData.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-semibold text-slate-500">
                Halaman {listData.page} dari {listData.totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-black uppercase text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Sebelumnya
                </button>
                <button
                  disabled={page === listData.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-black uppercase text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Selanjutnya
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar bulk upload */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-black text-slate-900">Bulk Import Soal (JSON)</h2>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed">
              Unggah berkas JSON untuk melakukan impor secara massal. Data akan menimpa soal dengan ID yang sama.
            </p>

            <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:bg-slate-50/50 transition-colors">
              <input
                type="file"
                accept=".json"
                onChange={handleImportFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <span className="block text-xs font-bold text-slate-600">Pilih Berkas JSON</span>
              <span className="block text-[10px] text-slate-400 mt-1">Maksimal 10MB</span>
            </div>

            {importPreview && (
              <Alert
                variant="neutral"
                styleType="flat"
                className="mt-4"
                title="Bulk Import Terdeteksi"
                description={`${importPreview.length} soal terdeteksi di dalam file.`}
                action={
                  <div className="flex gap-2 w-full">
                    <button
                      onClick={() => importMutation.mutate(importPreview)}
                      disabled={importMutation.isPending}
                      className="rounded-xl bg-[#F97316] px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-white hover:bg-[#EA580C] disabled:bg-slate-200 cursor-pointer transition-all"
                    >
                      {importMutation.isPending ? "Mengimpor..." : "Mulai Impor"}
                    </button>
                    <button
                      onClick={() => setImportPreview(null)}
                      className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[10px] font-black uppercase text-slate-500 hover:bg-slate-50 cursor-pointer transition-all"
                    >
                      Batal
                    </button>
                  </div>
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            onClick={() => setIsFormOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default"
          />
          <div className="relative bg-white w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 shrink-0">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {editingId ? `Edit Soal: ${editingId}` : "Tambah Soal Baru"}
                </h3>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  Lengkapi seluruh tab informasi di bawah ini
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="h-8 w-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-black text-slate-500 cursor-pointer flex items-center justify-center transition-colors"
              >
                x
              </button>
            </div>

            {/* Modal Tabs Bar */}
            <div className="bg-slate-50 px-6 py-2 border-b border-slate-100 flex gap-2 shrink-0">
              <TabButton
                active={activeTab === "general"}
                onClick={() => setActiveTab("general")}
                label="1. Informasi & Soal"
              />
              <TabButton
                active={activeTab === "choices"}
                onClick={() => setActiveTab("choices")}
                label={`2. Pilihan Jawaban (${formData.choices.length})`}
              />
              <TabButton
                active={activeTab === "explanations"}
                onClick={() => setActiveTab("explanations")}
                label="3. Pembahasan Soal"
              />
            </div>

            {/* Modal Body / Tab Content */}
            <div className="flex-grow overflow-y-auto p-6">
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* TAB 1: General Info & Question Prompt */}
                {activeTab === "general" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">ID Soal</label>
                        <input
                          type="text"
                          required
                          disabled={!!editingId}
                          placeholder="e.g. 2025-001"
                          value={formData.id}
                          onChange={(e) => setFormData((p) => ({ ...p, id: e.target.value }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-orange-200 outline-none disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tahun Ujian</label>
                        <input
                          type="number"
                          required
                          value={formData.year}
                          onChange={(e) => setFormData((p) => ({ ...p, year: Number(e.target.value) }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tingkat Ujian</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 第37回"
                          value={formData.examRound}
                          onChange={(e) => setFormData((p) => ({ ...p, examRound: e.target.value }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Nomor Soal</label>
                        <input
                          type="number"
                          required
                          value={formData.number}
                          onChange={(e) => setFormData((p) => ({ ...p, number: Number(e.target.value) }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Mata Pelajaran (Subject)</label>
                        <select
                          value={formData.subjectId}
                          onChange={(e) => {
                            const id = Number(e.target.value);
                            const subj = subjects.find((s) => s.id === id);
                            setFormData((p) => ({
                              ...p,
                              subjectId: id,
                              subjectName: subj ? subj.name : p.subjectName,
                            }));
                          }}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        >
                          {subjects.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                          {!subjects.some((s) => s.id === formData.subjectId) && (
                            <option value={formData.subjectId}>{formData.subjectName}</option>
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tingkat Kesulitan</label>
                        <select
                          value={formData.difficulty}
                          onChange={(e) => setFormData((p) => ({ ...p, difficulty: e.target.value as any }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        >
                          <option value="easy">Mudah (Easy)</option>
                          <option value="medium">Sedang (Medium)</option>
                          <option value="hard">Sulit (Hard)</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center py-2">
                      <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.isVerified}
                          onChange={(e) => setFormData((p) => ({ ...p, isVerified: e.target.checked }))}
                          className="rounded border-slate-300 text-[#F97316] focus:ring-[#F97316] h-4.5 w-4.5"
                        />
                        Aktifkan Soal (Tampilkan langsung ke pengguna di daftar kuis)
                      </label>
                    </div>

                    <div className="border-t border-slate-100 pt-4 space-y-2">
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Soal
                      </label>
                      <TiptapEditor
                        value={formData.promptHtml}
                        onChange={(val) => setFormData((p) => ({ ...p, promptHtml: val }))}
                        placeholder="Masukkan isi soal..."
                        enableImageUpload
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: Choices Editor with Direct Radio Choice Selector */}
                {activeTab === "choices" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-100/30">
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316] mb-1">Panduan Pengisian</p>
                      <p className="text-[11px] font-medium text-slate-600 leading-relaxed">
                        Tentukan pilihan jawaban di bawah ini. Aktifkan tombol radio lingkaran di sebelah kiri pilihan jawaban untuk menandai pilihan tersebut sebagai **Jawaban yang Benar**.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {formData.choices.map((choice, idx) => {
                        const isCorrect = formData.correctChoiceId === choice.id;
                        return (
                          <div
                            key={idx}
                            className={`flex gap-3 items-center p-3 rounded-2xl border transition-all ${isCorrect
                              ? "bg-[#fff8ef] border-orange-200/60 shadow-sm"
                              : "bg-slate-50/30 border-slate-100 hover:bg-slate-50/70"
                              }`}
                          >
                            {/* Correct Indicator Checkbox/Radio */}
                            <div className="flex items-center shrink-0 pl-1">
                              <input
                                type="radio"
                                name="correctChoice"
                                checked={isCorrect}
                                onChange={() => setFormData((p) => ({ ...p, correctChoiceId: choice.id }))}
                                className="h-5 w-5 text-[#F97316] focus:ring-[#F97316] border-slate-300 cursor-pointer"
                                title="Tandai sebagai pilihan benar"
                              />
                            </div>

                            {/* Option Details */}
                            <div className="grid grid-cols-[60px_60px_1fr] gap-2 flex-grow">
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-400 mb-0.5">ID</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="ID"
                                  value={choice.id}
                                  onChange={(e) => handleChoiceChange(idx, "id", e.target.value)}
                                  className="w-full rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-400 mb-0.5">Label</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="Label"
                                  value={choice.label}
                                  onChange={(e) => handleChoiceChange(idx, "label", e.target.value)}
                                  className="w-full rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-400 mb-0.5">Isi Pilihan Jawaban (HTML)</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="Masukkan isi pilihan jawaban..."
                                  value={choice.html}
                                  onChange={(e) => handleChoiceChange(idx, "html", e.target.value)}
                                  className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                                />
                              </div>
                            </div>

                            {/* Actions */}
                            <button
                              type="button"
                              onClick={() => removeChoice(idx)}
                              className="rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 px-3 py-3 text-[10px] font-black uppercase text-slate-500 cursor-pointer self-end transition-colors"
                            >
                              Hapus
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={addChoice}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-black uppercase text-slate-700 hover:bg-slate-50 cursor-pointer shadow-sm"
                    >
                      + Tambah Pilihan Baru
                    </button>
                  </div>
                )}

                {/* TAB 3: Explanations with live side-by-side or collapsible Previews */}
                {activeTab === "explanations" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="p-4 bg-[#fff8ef] rounded-xl border border-orange-100">
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316] mb-1">Pembahasan Bilingual (Jepang & Indonesia)</p>
                      <p className="text-[11px] font-medium text-slate-600 leading-relaxed">
                        Tulis penjelasan secara terpadu (Jepang dan Indonesia). Gunakan toolbar editor di bawah untuk melakukan pemformatan visual atau beralih ke Code HTML jika ingin menyisipkan Furigana secara manual.
                      </p>
                    </div>

                    {/* Bilingual Explanation */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Pembahasan Soal
                      </label>
                      <PembahasanEditor
                        value={formData.explanationHtml}
                        onChange={(val) => setFormData((p) => ({ ...p, explanationHtml: val }))}
                        choices={formData.choices}
                        correctChoiceId={formData.correctChoiceId}
                      />
                    </div>
                  </div>
                )}

                {/* Submit / Cancel Bar at the bottom of form content */}
                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black uppercase text-slate-500 hover:bg-slate-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-black uppercase text-white shadow-sm hover:bg-[#EA580C] disabled:bg-slate-200 cursor-pointer"
                  >
                    Simpan Perubahan Soal
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={() => {
          if (deleteConfirmId) {
            deleteMutation.mutate({ id: deleteConfirmId });
          }
        }}
        variant="danger"
        title="Hapus Soal Ujian"
        description="Apakah Anda yakin ingin menghapus soal ini? Tindakan ini bersifat permanen dan data soal akan dihapus sepenuhnya dari database."
        confirmText="Hapus Permanen"
        cancelText="Batal"
        isLoading={deleteMutation.isPending}
      />

      {/* Floating Toast Notification Stack */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto shadow-xl">
            <Alert
              variant={toast.variant}
              styleType="glass"
              title={toast.title}
              description={toast.description}
              onClose={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
      <span className="mt-1 block text-2xl font-black text-slate-900">{value.toLocaleString("id-ID")}</span>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${active
        ? "bg-white text-[#F97316] shadow-sm ring-1 ring-slate-100/50"
        : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
        }`}
    >
      {label}
    </button>
  );
}

