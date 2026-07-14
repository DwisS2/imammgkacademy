"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { trpc } from "@/lib/trpc/client";
import { stripHtml } from "@/lib/kaigofukushi/helpers";
import Alert, { AlertVariant } from "@/components/ui/Alert";
import ConfirmModal from "@/components/ui/ConfirmModal";
import {
  QuestionChoiceEditor,
  QuestionFormContainer,
  QuestionPreviewModal as SharedQuestionPreviewModal,
  QuestionRichTextField,
  questionHasContent,
  validateQuestionChoices,
  type QuestionChoice,
  type QuestionPreviewData,
} from "@/components/admin/question-authoring/QuestionAuthoring";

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
  unitId: string | null;
  number: number;
  promptHtml: string;
  choices: { id: string; label: string; html: string }[];
  correctChoiceId: string;
  explanationHtml: string;
  explanationId: string;
  difficulty: "easy" | "medium" | "hard";
  isVerified: boolean;
};

type QuestionDifficulty = QuestionFormData["difficulty"];
type QuestionListItem = Omit<QuestionFormData, "explanationId" | "difficulty"> & {
  explanationId?: string | null;
  difficulty?: string | null;
  unitCode?: string | null;
  unitNameJa?: string | null;
  unitNameId?: string | null;
  unitIsArchived?: boolean | null;
  createdAt?: Date | string | null;
  updatedAt?: Date | string | null;
};

const defaultForm: QuestionFormData = {
  id: "",
  source: "kaigofukushi",
  year: 2025,
  examRound: "第37回",
  subjectId: 1,
  unitId: null,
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

function createDefaultForm(): QuestionFormData {
  return {
    ...defaultForm,
    choices: defaultForm.choices.map((choice) => ({ ...choice })),
  };
}

function getPlainText(html: string) {
  return stripHtml(html).replace(/\s+/g, " ").trim();
}

function hasContent(html: string | null | undefined) {
  return questionHasContent(html);
}

function toSharedChoices(choices: QuestionFormData["choices"]): QuestionChoice[] {
  return choices.map((choice) => ({ id: choice.id, label: choice.label, html: choice.html }));
}

function toPreviewData(question: QuestionFormData | QuestionListItem): QuestionPreviewData {
  return {
    id: question.id,
    title: question.id || "Soal baru",
    subtitle: `${question.examRound} / No. ${question.number} / ${question.subjectName}`,
    badges: [question.isVerified ? "Aktif" : "Draft", question.difficulty ?? "medium"],
    promptHtml: question.promptHtml,
    choices: toSharedChoices(question.choices),
    correctChoiceId: question.correctChoiceId,
    explanationHtml: question.explanationHtml ?? "",
    emptyExplanationText: "Pembahasan belum diisi. Soal tetap bisa disimpan sebagai draft atau aktif jika memang opsional.",
  };
}

function formatUpdatedAt(value: Date | string | null | undefined) {
  if (!value) return "Belum pernah";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Belum pernah";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function isQuestionDifficulty(value: unknown): value is QuestionDifficulty {
  return value === "easy" || value === "medium" || value === "hard";
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function getInitialUrlParam(key: string) {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

export default function AdminKaigofukushiPage() {
  // Queries
  const { data: years = [] } = trpc.questions.years.useQuery();
  const { data: subjects = [] } = trpc.questions.subjects.useQuery();

  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: string; variant: AlertVariant; title: string; description: string }[]>([]);
  const toastCounterRef = useRef(0);
  // Confirm Modal state
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const showToast = (variant: AlertVariant, title: string, description: string = "") => {
    toastCounterRef.current += 1;
    const id = `toast-${toastCounterRef.current}`;
    setToasts((prev) => [...prev, { id, variant, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Filters State
  const [search, setSearch] = useState(() => getInitialUrlParam("q") ?? "");
  const [filterYear, setFilterYear] = useState<number | undefined>(() => {
    const value = getInitialUrlParam("year");
    return value ? Number(value) : undefined;
  });
  const [filterSubject, setFilterSubject] = useState<number | undefined>(() => {
    const value = getInitialUrlParam("subject");
    return value ? Number(value) : undefined;
  });
  const [filterUnit, setFilterUnit] = useState<string | undefined>(() => getInitialUrlParam("unit") || undefined);
  const [filterUnitState, setFilterUnitState] = useState<"all" | "mapped" | "unmapped">(() => {
    const value = getInitialUrlParam("unitState");
    return value === "mapped" || value === "unmapped" ? value : "all";
  });
  const [filterDifficulty, setFilterDifficulty] = useState<"easy" | "medium" | "hard" | undefined>(() => {
    const value = getInitialUrlParam("difficulty");
    return isQuestionDifficulty(value) ? value : undefined;
  });
  const [filterVerified, setFilterVerified] = useState<boolean | undefined>(() => {
    const value = getInitialUrlParam("status");
    if (value === "active") return true;
    if (value === "draft") return false;
    return undefined;
  });
  const [filterExplanation, setFilterExplanation] = useState<boolean | undefined>(() => {
    const value = getInitialUrlParam("explanation");
    if (value === "yes") return true;
    if (value === "no") return false;
    return undefined;
  });
  const [page, setPage] = useState(() => Math.max(1, Number(getInitialUrlParam("page") ?? 1)));

  // List Query
  const { data: listData, refetch: refetchList, isLoading: isListLoading, isError: isListError } = trpc.admin.listQuestions.useQuery({
    page,
    limit: 10,
    search: search || undefined,
    year: filterYear,
    subjectId: filterSubject,
    difficulty: filterDifficulty,
    isVerified: filterVerified,
    hasExplanation: filterExplanation,
    unitId: filterUnit,
    unitState: filterUnitState,
  });
  const { data: activeUnits = [] } = trpc.adminKaigoUnits.list.useQuery({
    subjectId: filterSubject,
    status: "active",
    includeArchived: false,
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
    onSuccess: (res) => {
      refetchList();
      refetchStats();
      showToast(
        "success",
        "Berhasil",
        res.archived
          ? "Soal sudah pernah dipakai, jadi sistem menonaktifkannya agar riwayat siswa tetap aman."
          : "Soal berhasil dihapus permanen karena belum pernah dipakai.",
      );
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
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  const [previewQuestion, setPreviewQuestion] = useState<QuestionFormData | QuestionListItem | null>(null);
  const { data: formUnits = [] } = trpc.adminKaigoUnits.activeBySubject.useQuery(
    { subjectId: formData.subjectId },
    { enabled: isFormOpen && Boolean(formData.subjectId) },
  );
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [bulkAction, setBulkAction] = useState<"activate" | "deactivate" | "archive" | "changeYear" | "changeSubject" | "changeUnit">("deactivate");
  const [bulkYear, setBulkYear] = useState<number>(new Date().getFullYear());
  const [bulkSubjectId, setBulkSubjectId] = useState<number | undefined>(undefined);
  const [bulkUnitId, setBulkUnitId] = useState<string | undefined>(undefined);

  // Import State
  const [importPreview, setImportPreview] = useState<QuestionFormData[] | null>(null);

  const deleteTarget = useMemo(
    () => listData?.items.find((item) => item.id === deleteConfirmId),
    [deleteConfirmId, listData?.items],
  );
  const isSaving = createMutation.isPending || updateMutation.isPending;
  const selectedQuestions = useMemo(
    () => listData?.items.filter((item) => selectedQuestionIds.includes(item.id)) ?? [],
    [listData?.items, selectedQuestionIds],
  );

  const bulkMutation = trpc.admin.bulkUpdateQuestions.useMutation({
    onSuccess: (res) => {
      refetchList();
      refetchStats();
      setSelectedQuestionIds([]);
      showToast("success", "Bulk action selesai", `${res.count} soal berhasil diperbarui.`);
    },
    onError: (err) => {
      showToast("error", "Bulk action gagal", err.message);
    },
  });

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (filterYear) params.set("year", String(filterYear));
    if (filterSubject) params.set("subject", String(filterSubject));
    if (filterVerified !== undefined) params.set("status", filterVerified ? "active" : "draft");
    if (filterExplanation !== undefined) params.set("explanation", filterExplanation ? "yes" : "no");
    if (filterDifficulty) params.set("difficulty", filterDifficulty);
    if (filterUnit) params.set("unit", filterUnit);
    if (filterUnitState !== "all") params.set("unitState", filterUnitState);
    if (page > 1) params.set("page", String(page));
    const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  }, [search, filterYear, filterSubject, filterVerified, filterExplanation, filterDifficulty, filterUnit, filterUnitState, page]);

  const closeForm = () => {
    setIsFormOpen(false);
    setIsDirty(false);
    setFormErrors([]);
  };

  const updateForm = (updater: (prev: QuestionFormData) => QuestionFormData) => {
    setIsDirty(true);
    setFormData(updater);
  };

  // Open Form for Adding
  const handleAdd = () => {
    setEditingId(null);
    setFormData(createDefaultForm());
    setActiveTab("general");
    setFormErrors([]);
    setIsDirty(false);
    setIsFormOpen(true);
  };

  // Open Form for Editing
  const handleEdit = (question: QuestionListItem) => {
    setEditingId(question.id);
    setFormData({
      id: question.id,
      source: question.source,
      year: question.year,
      examRound: question.examRound,
      subjectId: question.subjectId,
      subjectName: question.subjectName,
      unitId: question.unitId ?? null,
      number: question.number,
      promptHtml: question.promptHtml,
      choices: question.choices,
      correctChoiceId: question.correctChoiceId,
      explanationHtml: question.explanationHtml || "",
      explanationId: question.explanationId || "",
      difficulty: isQuestionDifficulty(question.difficulty) ? question.difficulty : "medium",
      isVerified: question.isVerified,
    });
    setActiveTab("general");
    setFormErrors([]);
    setIsDirty(false);
    setIsFormOpen(true);
  };

  // Delete Confirm
  const handleDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  // Choice handlers
  const handleChoiceChange = (index: number, field: "id" | "label" | "html", value: string) => {
    updateForm((prev) => {
      const newChoices = [...prev.choices];
      newChoices[index] = { ...newChoices[index], [field]: value };
      const correctChoiceId = field === "id" && prev.correctChoiceId === prev.choices[index].id ? value : prev.correctChoiceId;
      return { ...prev, choices: newChoices, correctChoiceId };
    });
  };

  const addChoice = () => {
    updateForm((prev) => {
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
    updateForm((prev) => {
      const newChoices = prev.choices.filter((_, i) => i !== index);
      let correctId = prev.correctChoiceId;
      if (!newChoices.some((c) => c.id === correctId)) {
        correctId = newChoices[0].id;
      }
      return { ...prev, choices: newChoices, correctChoiceId: correctId };
    });
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (!formData.id.trim()) errors.push("ID soal wajib diisi.");
    if (!hasContent(formData.promptHtml)) errors.push("Pertanyaan wajib diisi.");
    if (!formData.subjectId || !formData.subjectName.trim()) errors.push("Bidang wajib dipilih.");
    if (!Number.isInteger(Number(formData.year)) || formData.year < 2000 || formData.year > 2100) errors.push("Tahun ujian harus valid.");
    errors.push(...validateQuestionChoices(toSharedChoices(formData.choices), formData.correctChoiceId));
    return errors;
  };

  const handleSubmitForm = () => {
    if (isSaving) return;

    const errors = validateForm();
    setFormErrors(errors);
    if (errors.length > 0) {
      showToast("error", "Form Belum Valid", errors[0]);
      return;
    }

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
      }, {
        onSuccess: () => setIsDirty(false),
      });
    } else {
      createMutation.mutate(finalData, {
        onSuccess: () => setIsDirty(false),
      });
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
        const validated = json.map((raw: unknown) => {
          const q = asRecord(raw);
          const choices = Array.isArray(q.choices)
            ? q.choices.map((rawChoice) => {
              const c = asRecord(rawChoice);
              return {
                id: String(c.id || ""),
                label: String(c.label || ""),
                html: String(c.html || ""),
              };
            })
            : [];

          return {
            id: String(q.id || ""),
            source: String(q.source || "kaigofukushi"),
            year: Number(q.year || 2025),
            examRound: String(q.examRound || ""),
            subjectId: Number(q.subjectId || 1),
            subjectName: String(q.subjectName || ""),
            unitId: typeof q.unitId === "string" ? q.unitId : typeof q.unit_id === "string" ? q.unit_id : null,
            unitCode: typeof q.unitCode === "string" ? q.unitCode : typeof q.unit_code === "string" ? q.unit_code : null,
            number: Number(q.number || 1),
            promptHtml: String(q.promptHtml || ""),
            choices,
            correctChoiceId: String(q.correctChoiceId || ""),
            explanationHtml: String(q.explanationHtml || ""),
            explanationId: String(q.explanationId || ""),
            difficulty: isQuestionDifficulty(q.difficulty) ? q.difficulty : "medium",
            isVerified: q.isVerified !== false,
          };
        });

        setImportPreview(validated);
      } catch {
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
    downloadAnchor.setAttribute("download", `kaigo-questions-export-page-${page}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportSelectedJSON = () => {
    if (selectedQuestions.length === 0) {
      showToast("warning", "Tidak ada soal dipilih", "Centang soal yang ingin diekspor.");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(selectedQuestions, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `kaigo-questions-selected-${selectedQuestions.length}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleBulkApply = () => {
    if (selectedQuestionIds.length === 0) {
      showToast("warning", "Tidak ada soal dipilih", "Centang soal yang ingin diubah.");
      return;
    }

    const selectedSubject = subjects.find((subject) => subject.id === bulkSubjectId);
    if (bulkAction === "changeSubject" && !selectedSubject) {
      showToast("warning", "Bidang belum dipilih", "Pilih bidang tujuan untuk bulk action.");
      return;
    }
    if (bulkAction === "changeUnit" && !bulkUnitId) {
      showToast("warning", "Bab belum dipilih", "Pilih Bab tujuan untuk bulk mapping.");
      return;
    }

    const labelMap = {
      activate: "mengaktifkan",
      deactivate: "menonaktifkan",
      archive: "mengarsipkan",
      changeYear: `mengubah tahun ke ${bulkYear}`,
      changeSubject: `memindahkan bidang ke ${selectedSubject?.name ?? ""}`,
      changeUnit: "memindahkan ke Bab",
    };

    if (!window.confirm(`Lanjut ${labelMap[bulkAction]} ${selectedQuestionIds.length} soal terpilih?`)) return;

    bulkMutation.mutate({
      ids: selectedQuestionIds,
      action: bulkAction,
      year: bulkAction === "changeYear" ? bulkYear : undefined,
      subjectId: bulkAction === "changeSubject" ? selectedSubject?.id : undefined,
      subjectName: bulkAction === "changeSubject" ? selectedSubject?.name : undefined,
      unitId: bulkAction === "changeUnit" ? bulkUnitId : undefined,
    });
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
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard label="Total Soal" value={statsData.totalQuestions} />
          <StatCard label="Aktif" value={statsData.verifiedQuestions} />
          <StatCard label="Jumlah Tahun" value={statsData.totalYears} />
          <StatCard label="Jumlah Bidang" value={statsData.totalSubjects} />
          <StatCard label="Belum Dipetakan" value={statsData.unmappedQuestions ?? 0} />
        </div>
      )}

      {/* Import & Search section */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4 sm:gap-6 items-start">
        {/* Main List and Filters */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          {/* Filters Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Pencarian</label>
              <input
                type="text"
                placeholder="Cari pertanyaan, pilihan, pembahasan…"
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
                  setFilterUnit(undefined);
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
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Bab (単元)</label>
              <select
                value={filterUnit || ""}
                onChange={(e) => {
                  setFilterUnit(e.target.value || undefined);
                  setFilterUnitState("all");
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua Bab</option>
                {activeUnits.map((unit) => (
                  <option key={unit.id} value={unit.id}>{unit.code} - {unit.nameJa}</option>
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
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Kesulitan</label>
              <select
                value={filterDifficulty || ""}
                onChange={(e) => {
                  setFilterDifficulty(isQuestionDifficulty(e.target.value) ? e.target.value : undefined);
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua</option>
                <option value="easy">Mudah</option>
                <option value="medium">Sedang</option>
                <option value="hard">Sulit</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Pembahasan</label>
              <select
                value={filterExplanation === undefined ? "" : String(filterExplanation)}
                onChange={(e) => {
                  setFilterExplanation(e.target.value === "" ? undefined : e.target.value === "true");
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="">Semua</option>
                <option value="true">Ada pembahasan</option>
                <option value="false">Belum ada</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Mapping Bab</label>
              <select
                value={filterUnitState}
                onChange={(e) => {
                  setFilterUnitState(e.target.value as typeof filterUnitState);
                  if (e.target.value !== "all") setFilterUnit(undefined);
                  setPage(1);
                }}
                className="w-full rounded-xl bg-slate-50 border-0 px-3 py-2 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
              >
                <option value="all">Semua</option>
                <option value="mapped">Sudah dipetakan</option>
                <option value="unmapped">Belum dipetakan</option>
              </select>
            </div>
          </div>

          {/* Bulk action bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Bulk Action</p>
              <p className="mt-0.5 text-xs font-bold text-slate-600">
                {selectedQuestionIds.length} soal dipilih dari halaman ini
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <select
                value={bulkAction}
                onChange={(e) => setBulkAction(e.target.value as typeof bulkAction)}
                className="rounded-xl border-0 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:ring-1 focus:ring-orange-200"
              >
                <option value="activate">Aktifkan</option>
                <option value="deactivate">Nonaktifkan</option>
                <option value="archive">Arsipkan</option>
                <option value="changeYear">Ubah Tahun</option>
                <option value="changeSubject">Pindah Bidang</option>
                <option value="changeUnit">Pindah ke Bab</option>
              </select>
              {bulkAction === "changeYear" && (
                <input
                  type="number"
                  value={bulkYear}
                  onChange={(e) => setBulkYear(Number(e.target.value))}
                  className="w-28 rounded-xl border-0 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:ring-1 focus:ring-orange-200"
                />
              )}
              {bulkAction === "changeSubject" && (
                <select
                  value={bulkSubjectId ?? ""}
                  onChange={(e) => setBulkSubjectId(e.target.value ? Number(e.target.value) : undefined)}
                  className="max-w-[220px] rounded-xl border-0 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:ring-1 focus:ring-orange-200"
                >
                  <option value="">Pilih bidang</option>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              )}
              {bulkAction === "changeUnit" && (
                <select
                  value={bulkUnitId ?? ""}
                  onChange={(e) => setBulkUnitId(e.target.value || undefined)}
                  className="max-w-[260px] rounded-xl border-0 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:ring-1 focus:ring-orange-200"
                >
                  <option value="">Pilih Bab</option>
                  {activeUnits.map((unit) => (
                    <option key={unit.id} value={unit.id}>{unit.code} - {unit.nameJa}</option>
                  ))}
                </select>
              )}
              <button
                onClick={handleBulkApply}
                disabled={selectedQuestionIds.length === 0 || bulkMutation.isPending}
                className="rounded-xl bg-slate-900 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                {bulkMutation.isPending ? "Memproses..." : "Terapkan"}
              </button>
              <button
                onClick={handleExportSelectedJSON}
                disabled={selectedQuestionIds.length === 0}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-wider text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Export Terpilih
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <th className="py-3 px-4 rounded-l-xl">
                    <input
                      type="checkbox"
                      aria-label="Pilih semua soal di halaman ini"
                      checked={!!listData?.items.length && listData.items.every((item) => selectedQuestionIds.includes(item.id))}
                      onChange={(e) => {
                        const pageIds = listData?.items.map((item) => item.id) ?? [];
                        setSelectedQuestionIds((current) => e.target.checked
                          ? Array.from(new Set([...current, ...pageIds]))
                          : current.filter((id) => !pageIds.includes(id)));
                      }}
                      className="rounded border-slate-300 text-[#F97316] focus:ring-[#F97316]"
                    />
                  </th>
                  <th className="py-3 px-4">ID / Soal</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-4">Bidang</th>
                  <th className="py-3 px-4">Bab</th>
                  <th className="py-3 px-4 text-center">Pilihan</th>
                  <th className="py-3 px-4 text-center">Jawaban</th>
                  <th className="py-3 px-4 text-center">Pembahasan</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4">Update</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isListLoading && (
                  <tr>
                    <td colSpan={11} className="py-8 text-center text-slate-400 font-bold">
                      Memuat soal…
                    </td>
                  </tr>
                )}
                {isListError && (
                  <tr>
                    <td colSpan={11} className="py-8 text-center text-rose-500 font-bold">
                      Gagal memuat daftar soal. Coba muat ulang halaman.
                    </td>
                  </tr>
                )}
                {!isListLoading && !isListError && listData?.items.map((q) => {
                  const correctChoice = q.choices.find((choice) => choice.id === q.correctChoiceId);
                  const explanationReady = hasContent(q.explanationHtml);
                  return (
                    <tr key={q.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4">
                        <input
                          type="checkbox"
                          aria-label={`Pilih soal ${q.id}`}
                          checked={selectedQuestionIds.includes(q.id)}
                          onChange={(e) => setSelectedQuestionIds((current) => e.target.checked ? [...current, q.id] : current.filter((id) => id !== q.id))}
                          className="rounded border-slate-300 text-[#F97316] focus:ring-[#F97316]"
                        />
                      </td>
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
                      <td className="py-4 px-4 font-semibold text-slate-600">
                        {q.unitId ? (
                          <span className="inline-flex max-w-[180px] rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-black text-orange-700">
                            <span className="truncate">{q.unitNameJa || q.unitCode || "Bab"}</span>
                          </span>
                        ) : (
                          <span className="inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-black text-amber-700">
                            Belum dipetakan
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center font-black text-slate-600">{q.choices.length}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold uppercase text-emerald-700">
                          {correctChoice?.label ?? q.correctChoiceId}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${explanationReady ? "bg-orange-50 text-orange-700" : "bg-slate-100 text-slate-400"}`}>
                          {explanationReady ? "ada" : "belum"}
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
                      <td className="py-4 px-4 text-[10px] font-bold text-slate-400">{formatUpdatedAt(q.updatedAt ?? q.createdAt)}</td>
                      <td className="py-4 px-4 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => setPreviewQuestion(q)}
                          className="rounded-lg bg-orange-50 hover:bg-orange-100 px-3 py-1.5 font-black uppercase text-[#F97316] cursor-pointer text-[10px]"
                        >
                          Preview
                        </button>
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
                  );
                })}
                {!isListLoading && !isListError && (!listData || listData.items.length === 0) && (
                  <tr>
                    <td colSpan={11} className="py-8 text-center text-slate-400 font-bold">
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

      {isFormOpen && (
        <QuestionFormContainer
          title={editingId ? `Edit Soal: ${editingId}` : "Tambah Soal Baru"}
          description="Lengkapi seluruh tab informasi di bawah ini"
          tabs={[
            { id: "general", label: "1. Informasi & Soal" },
            { id: "choices", label: `2. Pilihan Jawaban (${formData.choices.length})` },
            { id: "explanations", label: "3. Pembahasan Soal" },
          ]}
          activeTab={activeTab}
          dirty={isDirty}
          errors={formErrors}
          isSaving={isSaving}
          isEditing={Boolean(editingId)}
          onTabChange={(tab) => setActiveTab(tab as FormTab)}
          onPreview={() => setPreviewQuestion(formData)}
          onClose={closeForm}
          onSave={handleSubmitForm}
        >
          <form className="space-y-6" noValidate>
            {activeTab === "general" && (
              <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">ID Soal</label>
                        <input
                          type="text"
                          required
                          disabled={!!editingId}
                          placeholder="Contoh: 2025-001"
                          value={formData.id}
                          onChange={(e) => updateForm((p) => ({ ...p, id: e.target.value }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-orange-200 outline-none disabled:opacity-50"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tahun Ujian</label>
                        <input
                          type="number"
                          required
                          value={formData.year}
                          onChange={(e) => updateForm((p) => ({ ...p, year: Number(e.target.value) }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tingkat Ujian</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: 第37回"
                          value={formData.examRound}
                          onChange={(e) => updateForm((p) => ({ ...p, examRound: e.target.value }))}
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
                          onChange={(e) => updateForm((p) => ({ ...p, number: Number(e.target.value) }))}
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
                            updateForm((p) => ({
                              ...p,
                              subjectId: id,
                              subjectName: subj ? subj.name : p.subjectName,
                              unitId: p.subjectId === id ? p.unitId : null,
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
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Bab (単元) <span className="text-[#F97316]">Disarankan</span></label>
                        <select
                          value={formData.unitId ?? ""}
                          disabled={!formData.subjectId}
                          onChange={(e) => updateForm((p) => ({ ...p, unitId: e.target.value || null }))}
                          className="w-full rounded-xl bg-slate-50 border-0 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-orange-200 outline-none disabled:opacity-50"
                        >
                          <option value="">Belum dipetakan ke Bab</option>
                          {formUnits.map((unit) => (
                            <option key={unit.id} value={unit.id}>{unit.code} - {unit.nameJa}</option>
                          ))}
                        </select>
                        {!formData.unitId ? (
                          <p className="mt-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
                            UNIT_REQUIRED_WARNING: Soal tetap bisa disimpan, tetapi akan ditandai Belum dipetakan dan tidak muncul di latihan Bab.
                          </p>
                        ) : null}
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Tingkat Kesulitan</label>
                        <select
                          value={formData.difficulty}
                          onChange={(e) => updateForm((p) => ({ ...p, difficulty: isQuestionDifficulty(e.target.value) ? e.target.value : "medium" }))}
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
                          onChange={(e) => updateForm((p) => ({ ...p, isVerified: e.target.checked }))}
                          className="rounded border-slate-300 text-[#F97316] focus:ring-[#F97316] h-4.5 w-4.5"
                        />
                        Aktifkan Soal (Tampilkan langsung ke pengguna di daftar kuis)
                      </label>
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <QuestionRichTextField
                        label="Soal"
                        value={formData.promptHtml}
                        onChange={(val) => updateForm((p) => ({ ...p, promptHtml: val }))}
                        placeholder="Tulis isi pertanyaan..."
                      />
                    </div>
                  </div>
                )}

                {activeTab === "choices" && (
                  <QuestionChoiceEditor
                    choices={toSharedChoices(formData.choices)}
                    correctChoiceId={formData.correctChoiceId}
                    onCorrectChange={(choiceId) => updateForm((p) => ({ ...p, correctChoiceId: choiceId }))}
                    onChange={(idx, patch) => {
                      if (patch.id !== undefined) handleChoiceChange(idx, "id", patch.id);
                      if (patch.label !== undefined) handleChoiceChange(idx, "label", patch.label);
                      if (patch.html !== undefined) handleChoiceChange(idx, "html", patch.html);
                    }}
                    onAdd={addChoice}
                    onRemove={removeChoice}
                  />
                )}

                {activeTab === "explanations" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="p-4 bg-[#fff8ef] rounded-xl border border-orange-100">
                      <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316] mb-1">Pembahasan Bilingual (Jepang & Indonesia)</p>
                      <p className="text-[11px] font-medium text-slate-600 leading-relaxed">
                        Tulis penjelasan secara terpadu (Jepang dan Indonesia). Gunakan toolbar editor di bawah untuk melakukan pemformatan visual atau beralih ke Code HTML jika ingin menyisipkan Furigana secara manual.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Pembahasan Soal
                      </label>
                      <PembahasanEditor
                        value={formData.explanationHtml}
                        onChange={(val) => updateForm((p) => ({ ...p, explanationHtml: val }))}
                        choices={formData.choices}
                        correctChoiceId={formData.correctChoiceId}
                      />
                    </div>
                  </div>
                )}
              </form>
            </QuestionFormContainer>
      )}

      {previewQuestion && (
        <SharedQuestionPreviewModal
          question={toPreviewData(previewQuestion)}
          onClose={() => setPreviewQuestion(null)}
        />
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
        description={
          deleteTarget
            ? `Soal "${getPlainText(deleteTarget.promptHtml).slice(0, 120)}" akan dihapus jika belum pernah dipakai. Jika sudah pernah masuk sesi atau jawaban siswa, sistem akan menonaktifkan soal agar riwayat tetap aman.`
            : "Soal akan dihapus jika belum pernah dipakai. Jika sudah pernah masuk sesi atau jawaban siswa, sistem akan menonaktifkan soal agar riwayat tetap aman."
        }
        confirmText="Hapus / Nonaktifkan"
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

