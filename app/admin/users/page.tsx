"use client";

import React, { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import Alert, { AlertVariant } from "@/components/ui/Alert";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { useSession } from "next-auth/react";

type UserFormData = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  password?: string;
  role: "user" | "admin";
  allowedMenus: string[];
  studentPermissions: { aiTutor: boolean };
  accessExpirationDate: string;
};

const defaultForm: UserFormData = {
  name: "",
  email: "",
  phone: "",
  gender: "Laki-Laki",
  password: "",
  role: "user",
  allowedMenus: [], // Default is empty as requested
  studentPermissions: { aiTutor: false },
  accessExpirationDate: "",
};

const formatDateForInput = (dateVal: any) => {
  if (!dateVal) return "";
  try {
    const d = new Date(dateVal);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  } catch {
    return "";
  }
};

const formatDateString = (dateVal: any) => {
  if (!dateVal) return "";
  try {
    const d = new Date(dateVal);
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  // Queries
  const { data: usersList = [], refetch: refetchUsers, isLoading } = trpc.admin.listUsers.useQuery();
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Mutations
  const createMutation = trpc.admin.createUser.useMutation({
    onSuccess: () => {
      refetchUsers();
      setIsFormOpen(false);
      showToast("success", "Berhasil", "Akun murid berhasil ditambahkan!");
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal menambahkan murid: ${err.message}`);
    },
  });

  const updateMutation = trpc.admin.updateUser.useMutation({
    onSuccess: () => {
      refetchUsers();
      setIsFormOpen(false);
      showToast("success", "Berhasil", "Data murid berhasil diperbarui!");
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal memperbarui data: ${err.message}`);
    },
  });

  const deleteMutation = trpc.admin.deleteUser.useMutation({
    onSuccess: () => {
      refetchUsers();
      setDeleteConfirmId(null);
      showToast("success", "Berhasil", "Akun murid berhasil dihapus!");
    },
    onError: (err) => {
      showToast("error", "Gagal", `Gagal menghapus akun: ${err.message}`);
      setDeleteConfirmId(null);
    },
  });

  const bulkUpdateMutation = trpc.admin.bulkUpdateUsers.useMutation({
    onSuccess: () => {
      refetchUsers();
      setSelectedIds(new Set());
      setIsBulkEditOpen(false);
      showToast("success", "Berhasil", `${selectedIds.size} akun murid berhasil diperbarui.`);
    },
    onError: (err) => showToast("error", "Gagal", `Gagal memperbarui akun: ${err.message}`),
  });

  const bulkDeleteMutation = trpc.admin.bulkDeleteUsers.useMutation({
    onSuccess: () => {
      refetchUsers();
      setSelectedIds(new Set());
      setBulkDeleteOpen(false);
      showToast("success", "Berhasil", "Akun murid terpilih berhasil dihapus.");
    },
    onError: (err) => {
      setBulkDeleteOpen(false);
      showToast("error", "Gagal", `Gagal menghapus akun: ${err.message}`);
    },
  });

  // Toasts notifications
  const [toasts, setToasts] = useState<{ id: string; variant: AlertVariant; title: string; description: string }[]>([]);
  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any | null>(null); // null means adding new
  const [formData, setFormData] = useState<UserFormData>(defaultForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isBulkEditOpen, setIsBulkEditOpen] = useState(false);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const [bulkAllowedMenus, setBulkAllowedMenus] = useState<string[]>([]);
  const [bulkExpiration, setBulkExpiration] = useState("");

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return usersList;
    return usersList.filter((user) => `${user.name ?? ""} ${user.email} ${user.phone ?? ""}`.toLowerCase().includes(query));
  }, [usersList, search]);
  const selectableUsers = filteredUsers.filter((user) => user.role === "user" && user.id !== currentUserId);
  const allFilteredSelected = selectableUsers.length > 0 && selectableUsers.every((user) => selectedIds.has(user.id));

  const showToast = (variant: AlertVariant, title: string, description: string = "") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, variant, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Open Form modal
  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ ...defaultForm, password: "" });
    setShowPassword(false);
    setIsFormOpen(true);
  };

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setFormData({
      name: user.name || "",
      email: user.email,
      phone: user.phone || "",
      gender: user.gender || "Laki-Laki",
      password: "", // Leave blank for edit unless they want to change it
      role: user.role,
      allowedMenus: user.allowedMenus || [],
      studentPermissions: user.studentPermissions ?? { aiTutor: false },
      accessExpirationDate: formatDateForInput(user.accessExpirationDate),
    });
    setShowPassword(false);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (id === currentUserId) {
      showToast("error", "Aksi Ditolak", "Anda tidak dapat menghapus akun Anda sendiri.");
      return;
    }
    setDeleteConfirmId(id);
  };

  const toggleSelected = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleAllFiltered = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (allFilteredSelected) selectableUsers.forEach((user) => next.delete(user.id));
      else selectableUsers.forEach((user) => next.add(user.id));
      return next;
    });
  };

  const openBulkEdit = () => {
    const selectedUsers = usersList.filter((user) => selectedIds.has(user.id));
    const first = selectedUsers[0];
    setBulkAllowedMenus(first?.allowedMenus ?? []);
    setBulkExpiration(first?.accessExpirationDate ? formatDateForInput(first.accessExpirationDate) : "");
    setIsBulkEditOpen(true);
  };

  const submitBulkEdit = () => {
    bulkUpdateMutation.mutate({
      ids: Array.from(selectedIds),
      allowedMenus: bulkAllowedMenus,
      accessExpirationDate: bulkExpiration ? new Date(`${bulkExpiration}T23:59:59`) : null,
    });
  };

  const generateSecurePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let generatedPass = "";
    for (let i = 0; i < 10; i++) {
      generatedPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData((prev) => ({ ...prev, password: generatedPass }));
    setShowPassword(true);
  };

  const handleMenuToggle = (menuKey: string) => {
    setFormData((prev) => {
      const isSelected = prev.allowedMenus.includes(menuKey);
      const newMenus = isSelected
        ? prev.allowedMenus.filter((m) => m !== menuKey)
        : [...prev.allowedMenus, menuKey];
      return { ...prev, allowedMenus: newMenus };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showToast("warning", "Input Tidak Valid", "Nama lengkap wajib diisi.");
      return;
    }

    const accessExpirationDate = formData.accessExpirationDate
      ? new Date(formData.accessExpirationDate + "T23:59:59")
      : null;

    if (editingUser) {
      updateMutation.mutate({
        id: editingUser.id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        gender: formData.gender,
        password: formData.password || null,
        role: formData.role,
        allowedMenus: formData.allowedMenus,
        studentPermissions: formData.studentPermissions,
        accessExpirationDate,
      });
    } else {
      if (!formData.password || formData.password.length < 6) {
        showToast("warning", "Input Tidak Valid", "Sandi minimal harus 6 karakter.");
        return;
      }
      createMutation.mutate({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        gender: formData.gender,
        password: formData.password,
        role: formData.role,
        allowedMenus: formData.allowedMenus,
        studentPermissions: formData.studentPermissions,
        accessExpirationDate,
      });
    }
  };

  const availableMenus = [
    { key: "theory", label: "Teori JLPT", desc: "Membuka modul tata bahasa, kosakata, dan kanji." },
    { key: "practice-test", label: "Latihan JLPT", desc: "Akses bank soal latihan simulasi JLPT N5-N1." },
    { key: "kaigofukushi-tryout", label: "過去問 (Kakomon)", desc: "Membuka latihan soal ujian negara dari tahun-tahun sebelumnya." },
    { key: "kaigofukushi-mogi", label: "模擬試験 (Tryout)", desc: "Akses ujian simulasi nasional kaigofukushishi dengan analisis lengkap." },
    { key: "video-learning", label: "動画 (Video Belajar)", desc: "Membuka akses ke video pembelajaran mandiri dari instruktur." },
    { key: "kokushi-navi", label: "Kokushi Navi", desc: "Membuka akses materi PDF Kokushi Navi untuk persiapan ujian nasional." },
    { key: "ai-tutor", label: "✨ Tutor AI", desc: "Akses bantuan belajar AI, penjelasan jawaban, analisis gambar, dan konsultasi materi." },
  ];

  return (
    <div className="space-y-6">
      {/* Toast Notifications */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto shadow-xl">
            <Alert
              variant={t.variant}
              styleType="glass"
              title={t.title}
              description={t.description}
              onClose={() => setToasts((prev) => prev.filter((p) => p.id !== t.id))}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Admin Panel · 管理</p>
          <h1 className="mt-0.5 text-2xl font-black tracking-tight text-slate-950">Kelola Akun Murid</h1>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">
            Tambah akun murid, atur kata sandi, serta kontrol izin akses menu secara individual
          </p>
        </div>
        <div>
          <button
            onClick={handleAdd}
            className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span>Tambah Murid</span>
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100 overflow-hidden">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="student-search" className="sr-only">Cari nama, email, atau nomor telepon siswa</label>
            <svg aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35m1.35-5.4a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Z" />
            </svg>
            <input id="student-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama, email, atau telepon..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400">{filteredUsers.length} dari {usersList.length} akun</span>
            {selectedIds.size > 0 && (
              <>
                <span className="rounded-lg bg-orange-50 px-2.5 py-1.5 text-xs font-black text-orange-700">{selectedIds.size} dipilih</span>
                <button type="button" onClick={openBulkEdit} className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-700 transition hover:bg-slate-50">Edit terpilih</button>
                <button type="button" onClick={() => setBulkDeleteOpen(true)} className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[10px] font-black uppercase tracking-wider text-rose-600 transition hover:bg-rose-100">Hapus terpilih</button>
              </>
            )}
          </div>
        </div>
        
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-100 border-t-[#F97316]" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-400 animate-pulse">
              Memuat data murid...
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold text-slate-700">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100/50">
                  <th className="py-3 px-4 rounded-l-xl">
                    <input type="checkbox" aria-label="Pilih semua siswa yang tampil" checked={allFilteredSelected} onChange={toggleAllFiltered} disabled={selectableUsers.length === 0} className="h-4 w-4 accent-orange-500" />
                  </th>
                  <th className="py-3 px-4 rounded-l-xl">Nama Murid</th>
                  <th className="py-3 px-4">Kontak & Email</th>
                  <th className="py-3 px-4 text-center">Hak Akses (Role)</th>
                  <th className="py-3 px-4 text-center">Masa Aktif</th>
                  <th className="py-3 px-4">Hak Akses Menu</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/50">
                {filteredUsers.map((user) => {
                  const allowedCount = user.allowedMenus?.length || 0;
                  const isCurrentUser = user.id === currentUserId;

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/40 transition-colors group">
                      <td className="py-4 px-4">
                        <input type="checkbox" aria-label={`Pilih ${user.name || user.email}`} checked={selectedIds.has(user.id)} onChange={() => toggleSelected(user.id)} disabled={user.role !== "user" || isCurrentUser} className="h-4 w-4 accent-orange-500 disabled:opacity-30" />
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-orange-50 text-[#F97316] font-black text-sm flex items-center justify-center shrink-0 shadow-sm border border-orange-100/30">
                            {user.name ? user.name.charAt(0).toUpperCase() : "M"}
                          </div>
                          <div>
                            <div className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
                              {user.name || "Murid Baru"}
                              {isCurrentUser && (
                                <span className="px-1.5 py-0.5 rounded-md bg-slate-900 text-white text-[8px] uppercase tracking-wider font-extrabold">Anda</span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                              Gender: <span className="text-slate-500 font-bold">{user.gender || "-"}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-600">
                        <div className="text-slate-700 font-bold">{user.email}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{user.phone || "No Telepon: -"}</div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-xl text-[9px] font-extrabold uppercase tracking-wider ${user.role === "admin"
                            ? "bg-slate-950 text-white"
                            : "bg-orange-50 text-[#F97316] border border-orange-100/50"
                            }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        {user.role === "admin" || !user.accessExpirationDate ? (
                          <span className="inline-flex px-2.5 py-1 rounded-xl text-[9px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                            Selamanya
                          </span>
                        ) : (() => {
                          const isExpired = new Date() > new Date(user.accessExpirationDate);
                          return isExpired ? (
                            <span className="inline-flex px-2.5 py-1 rounded-xl text-[9px] font-extrabold uppercase tracking-wider bg-rose-50 text-rose-600 border border-rose-100/50">
                              Kedaluwarsa
                            </span>
                          ) : (
                            <span className="inline-flex px-2.5 py-1 rounded-xl text-[9px] font-extrabold uppercase tracking-wider bg-amber-50 text-[#D97706] border border-amber-100/50">
                              s.d. {formatDateString(user.accessExpirationDate)}
                            </span>
                          );
                        })()}
                      </td>
                      <td className="py-4 px-4">
                        {user.role === "admin" ? (
                          <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Akses Penuh (Admin)
                          </span>
                        ) : allowedCount === 0 ? (
                          <span className="text-[10px] font-extrabold text-rose-500 uppercase tracking-wider flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            Akses Terkunci (Kosong)
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {user.allowedMenus.map((menuKey) => {
                              const found = availableMenus.find((m) => m.key === menuKey);
                              return (
                                <span
                                  key={menuKey}
                                  className="px-2 py-0.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-black"
                                >
                                  {found ? found.label : menuKey}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEdit(user)}
                            className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 font-black uppercase text-slate-700 cursor-pointer text-[10px] tracking-wider transition-all"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            disabled={isCurrentUser}
                            className={`rounded-xl px-3.5 py-2 font-black uppercase cursor-pointer text-[10px] tracking-wider transition-all ${isCurrentUser
                              ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                              : "bg-rose-50 hover:bg-rose-100 text-rose-600"
                              }`}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {usersList.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-bold">
                      Belum ada data murid terdaftar.
                    </td>
                  </tr>
                )}
                {usersList.length > 0 && filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 font-bold">
                      Tidak ada siswa yang cocok dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Form Dialog Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            onClick={() => setIsFormOpen(false)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs cursor-default transition-all duration-300 animate-fadeIn"
          />
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col animate-scaleUp">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100 shrink-0">
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  {editingUser ? "Sunting Profil Murid" : "Tambah Akun Murid Baru"}
                </h3>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  {editingUser ? "Ubah data diri dan izin akses murid" : "Buat akun murid baru dan tentukan hak akses menunya"}
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="h-8 w-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-800 font-black text-sm cursor-pointer flex items-center justify-center transition-colors border-0"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-grow overflow-y-auto p-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Section: Biodata */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Informasi Biodata</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Nama Lengkap*</label>
                      <input
                        type="text"
                        required
                        placeholder="Nama murid"
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        className="w-full rounded-xl bg-slate-50 border border-slate-100/80 px-4 py-3 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:border-[#F97316] focus:bg-white outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Email (Username)*</label>
                      <input
                        type="email"
                        required
                        placeholder="email@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-xl bg-slate-50 border border-slate-100/80 px-4 py-3 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:border-[#F97316] focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Nomor Telepon</label>
                      <input
                        type="tel"
                        placeholder="e.g. 08123456789"
                        value={formData.phone}
                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full rounded-xl bg-slate-50 border border-slate-100/80 px-4 py-3 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:border-[#F97316] focus:bg-white outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Jenis Kelamin</label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Laki-Laki", "Perempuan"].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setFormData((p) => ({ ...p, gender: g }))}
                            className={`py-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${formData.gender === g
                              ? "bg-slate-950 border-slate-950 text-white font-extrabold shadow-sm"
                              : "bg-slate-50 border-slate-100 hover:bg-slate-100/60 text-slate-600"
                              }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section: Password */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                      {editingUser ? "Ubah Kata Sandi (Opsional)" : "Kata Sandi Akun*"}
                    </h4>
                    <button
                      type="button"
                      onClick={generateSecurePassword}
                      className="text-[10px] font-black text-[#F97316] hover:underline uppercase tracking-wider cursor-pointer"
                    >
                      Acak Sandi Aman
                    </button>
                  </div>

                  <div className="relative flex items-center">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder={editingUser ? "Kosongkan jika tidak ingin mengubah sandi" : "Minimal 6 karakter"}
                      value={formData.password}
                      onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
                      className="w-full rounded-xl bg-slate-50 border border-slate-100/80 pl-4 pr-24 py-3 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:border-[#F97316] focus:bg-white outline-none transition-all"
                    />
                    <div className="absolute right-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-[10px] font-black text-slate-400 hover:text-[#F97316] uppercase tracking-wider cursor-pointer border-0"
                      >
                        {showPassword ? "Sembunyikan" : "Lihat"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Section: Role */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Hak Akses Portal (Role)</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { role: "user", label: "Murid (User)", desc: "Hanya dapat mengakses menu yang diizinkan." },
                      { role: "admin", label: "Administrator", desc: "Akses penuh sistem, kelola soal, dan kelola murid." }
                    ].map((r) => (
                      <button
                        key={r.role}
                        type="button"
                        onClick={() => {
                          setFormData((p) => ({ 
                            ...p, 
                            role: r.role as any,
                            accessExpirationDate: r.role === "admin" ? "" : p.accessExpirationDate
                          }));
                        }}
                        className={`p-4 rounded-2xl border text-left flex flex-col gap-1.5 transition-all cursor-pointer ${formData.role === r.role
                          ? "bg-orange-50/20 border-orange-500/30 text-slate-850 shadow-sm"
                          : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/55 text-slate-500"
                          }`}
                      >
                        <span className="text-xs font-black">{r.label}</span>
                        <span className="text-[10px] font-semibold text-slate-400 leading-relaxed">{r.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section: Masa Aktif Akses */}
                {formData.role === "user" && (
                  <div className="space-y-4 pt-2 border-t border-slate-100 animate-fadeIn">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Masa Aktif Akses Siswa</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Batasan Akses</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { key: "unlimited", label: "Akses Selamanya" },
                            { key: "limited", label: "Batasi Masa Aktif" },
                          ].map((opt) => {
                            const active = opt.key === "unlimited" ? !formData.accessExpirationDate : !!formData.accessExpirationDate;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => {
                                  if (opt.key === "unlimited") {
                                    setFormData(p => ({ ...p, accessExpirationDate: "" }));
                                  } else {
                                    const nextMonth = new Date();
                                    nextMonth.setMonth(nextMonth.getMonth() + 1);
                                    setFormData(p => ({ ...p, accessExpirationDate: formatDateForInput(nextMonth) }));
                                  }
                                }}
                                className={`py-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${active
                                  ? "bg-slate-950 border-slate-950 text-white font-extrabold shadow-sm"
                                  : "bg-slate-50 border-slate-100 hover:bg-slate-100/60 text-slate-650"
                                  }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {formData.accessExpirationDate ? (
                        <div className="flex flex-col gap-1.5 animate-fadeIn">
                          <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Tanggal Selesai Akses*</label>
                          <input
                            type="date"
                            required
                            value={formData.accessExpirationDate}
                            onChange={(e) => setFormData((p) => ({ ...p, accessExpirationDate: e.target.value }))}
                            className="w-full rounded-xl bg-slate-50 border border-slate-100/80 px-4 py-3 text-xs font-semibold text-slate-800 focus:border-[#F97316] focus:bg-white outline-none transition-all"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center text-xs font-semibold text-slate-400 leading-relaxed pt-6 pl-2">
                          Siswa memiliki akses tanpa batasan waktu (lifetime access).
                        </div>
                      )}
                    </div>

                    {formData.accessExpirationDate && (
                      <div className="flex flex-wrap gap-2 pt-1 animate-fadeIn">
                        {[
                          { label: "+1 Bulan", months: 1 },
                          { label: "+3 Bulan", months: 3 },
                          { label: "+6 Bulan", months: 6 },
                          { label: "+1 Tahun", months: 12 },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => {
                              const newDate = new Date();
                              newDate.setMonth(newDate.getMonth() + preset.months);
                              setFormData(p => ({ ...p, accessExpirationDate: formatDateForInput(newDate) }));
                            }}
                            className="px-3 py-1.5 rounded-lg border border-orange-100 bg-[#fff8ef] hover:bg-orange-100/30 text-[10px] font-bold text-[#F97316] cursor-pointer transition-colors"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Section: Menu Permissions */}
                {formData.role === "user" && (
                  <div className="space-y-4 pt-2 border-t border-slate-100 animate-fadeIn">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Izin Akses Menu Siswa</h4>
                    
                    <div className="flex flex-col gap-2.5">
                      {availableMenus.map((menu) => {
                        const active = menu.key === "ai-tutor" ? formData.studentPermissions.aiTutor : formData.allowedMenus.includes(menu.key);
                        return (
                          <button
                            key={menu.key}
                            type="button"
                            onClick={() => menu.key === "ai-tutor"
                              ? setFormData((prev) => ({ ...prev, studentPermissions: { ...prev.studentPermissions, aiTutor: !prev.studentPermissions.aiTutor } }))
                              : handleMenuToggle(menu.key)}
                            className={`flex gap-4 items-center p-4 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${active
                              ? "bg-[#fff8ef] border-orange-200/50 shadow-xs"
                              : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/40 hover:border-slate-200"
                              }`}
                          >
                            {/* Checkbox circle indicator */}
                            <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${active ? 'bg-[#F97316] border-[#F97316] text-white shadow-sm' : 'border-slate-300 bg-white'}`}>
                              {active && (
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4.5} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>

                            <div className="flex flex-col gap-0.5">
                              <span className="text-xs font-black text-slate-800">{menu.label}</span>
                              <span className="text-[10px] font-bold text-slate-400 leading-relaxed">{menu.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 p-6 shrink-0 flex justify-end gap-3 bg-slate-50/30">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3 text-xs font-black uppercase tracking-wider text-slate-500 cursor-pointer transition-all"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={createMutation.isPending || updateMutation.isPending}
                className="rounded-xl bg-[#F97316] hover:bg-[#EA580C] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/15 transition-all duration-300 cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
              >
                {createMutation.isPending || updateMutation.isPending ? "Menyimpan..." : "Simpan Akun"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <ConfirmModal
          isOpen={!!deleteConfirmId}
          onClose={() => setDeleteConfirmId(null)}
          onConfirm={() => deleteMutation.mutate({ id: deleteConfirmId })}
          title="Hapus Akun Murid"
          description="Apakah Anda yakin ingin menghapus akun murid ini secara permanen? Seluruh riwayat latihan dan progres belajar murid juga akan terhapus dari database."
          confirmText="Ya, Hapus Akun"
          cancelText="Batal"
        />
      )}

      {bulkDeleteOpen && (
        <ConfirmModal
          isOpen={bulkDeleteOpen}
          onClose={() => setBulkDeleteOpen(false)}
          onConfirm={() => bulkDeleteMutation.mutate({ ids: Array.from(selectedIds) })}
          title="Hapus Siswa Terpilih"
          description={`${selectedIds.size} akun siswa akan dihapus permanen beserta riwayat dan progres belajarnya. Tindakan ini tidak dapat dibatalkan.`}
          confirmText="Ya, Hapus Semua"
          cancelText="Batal"
          variant="danger"
          isLoading={bulkDeleteMutation.isPending}
        />
      )}

      {isBulkEditOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <button type="button" aria-label="Tutup edit siswa terpilih" onClick={() => setIsBulkEditOpen(false)} className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" />
          <div role="dialog" aria-modal="true" className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-black text-slate-900">Edit {selectedIds.size} Siswa Sekaligus</h3>
            <p className="mt-1 text-xs font-semibold text-slate-500">Pengaturan di bawah akan diterapkan ke semua siswa yang dipilih.</p>
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="mb-3 text-[10px] font-black uppercase tracking-widest text-[#F97316]">Hak Akses Menu</h4>
                <div className="grid gap-2 sm:grid-cols-2">
                  {availableMenus.filter((menu) => menu.key !== "ai-tutor").map((menu) => (
                    <label key={menu.key} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 p-3 hover:bg-orange-50/40">
                      <input type="checkbox" checked={bulkAllowedMenus.includes(menu.key)} onChange={() => setBulkAllowedMenus((current) => current.includes(menu.key) ? current.filter((key) => key !== menu.key) : [...current, menu.key])} className="mt-0.5 h-4 w-4 accent-orange-500" />
                      <span className="text-xs font-bold text-slate-700">{menu.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="bulk-expiration" className="mb-2 block text-[10px] font-black uppercase tracking-widest text-[#F97316]">Masa Aktif</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input id="bulk-expiration" type="date" value={bulkExpiration} onChange={(event) => setBulkExpiration(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-orange-300 focus:ring-4 focus:ring-orange-100" />
                  <span className="text-xs font-semibold text-slate-400">Kosongkan untuk akses selamanya</span>
                </div>
              </div>
            </div>
            <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button type="button" onClick={() => setIsBulkEditOpen(false)} className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-black uppercase tracking-wider text-slate-500 hover:bg-slate-50">Batal</button>
              <button type="button" onClick={submitBulkEdit} disabled={bulkUpdateMutation.isPending} className="rounded-xl bg-[#F97316] px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-[#EA580C] disabled:opacity-50">{bulkUpdateMutation.isPending ? "Menyimpan..." : "Terapkan ke Semua"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
