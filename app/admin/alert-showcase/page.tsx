"use client";

import React, { useState } from "react";
import Alert, { AlertVariant, AlertStyleType } from "@/components/ui/Alert";
import ConfirmModal from "@/components/ui/ConfirmModal";

interface ToastItem {
  id: string;
  variant: AlertVariant;
  styleType: AlertStyleType;
  title: string;
  description: string;
}

export default function AlertShowcasePage() {
  // Sandbox State
  const [sandboxVariant, setSandboxVariant] = useState<AlertVariant>("success");
  const [sandboxStyle, setSandboxStyle] = useState<AlertStyleType>("accent-left");
  const [sandboxTitle, setSandboxTitle] = useState("Pendaftaran Berhasil");
  const [sandboxDesc, setSandboxDesc] = useState(
    "Akun Anda telah berhasil diverifikasi oleh tim akademis. Anda sekarang dapat mengakses semua latihan ujian."
  );
  const [sandboxShowIcon, setSandboxShowIcon] = useState(true);
  const [sandboxCloseable, setSandboxCloseable] = useState(true);
  const [sandboxWithAction, setSandboxWithAction] = useState(true);
  
  // Toast Notification Stack State
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  // Confirm Modal Showcase State
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isModalLoading, setIsModalLoading] = useState(false);

  const addToast = (variant: AlertVariant, styleType: AlertStyleType, title: string, description: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, variant, styleType, title, description }]);
    
    // Auto remove after 4.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Quick Action Example Handler
  const handleUndoAction = () => {
    addToast("neutral", "glass", "Tindakan Dibatalkan", "Perubahan sebelumnya telah berhasil dipulihkan.");
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-16">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-10 text-white shadow-xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute left-1/3 bottom-0 -mb-20 h-48 w-48 rounded-full bg-amber-500/10 blur-2xl" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-orange-400">
            Komponen UI Premium
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Reusable Alert Component
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Komponen notifikasi yang dirancang dengan estetika modern, micro-interactions halus, 
            dan fleksibilitas tinggi. Menolak tampilan standar AI dengan warna harmonis, layout elegan, dan type-safety penuh.
          </p>
        </div>
      </div>

      {/* Grid: 1. Showcase Variants & Styles */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Varian & Style Showcase</h2>
          <p className="text-xs text-slate-500 font-semibold mt-1">Eksplorasi kombinasi visual yang didesain secara spesifik untuk layout aplikasi Imam MGK Academy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Style Types Column */}
          <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-[0.12em] text-slate-400 mb-2">Style Types (Gaya Visual)</h3>
            
            <div className="space-y-4">
              <div>
                <span className="block text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">1. Accent Left (Rekomendasi untuk Callout Konten)</span>
                <Alert 
                  variant="neutral" 
                  styleType="accent-left" 
                  title="Mode Draft Aktif" 
                  description="Soal ujian ini masih disimpan sebagai draf dan tidak akan muncul pada halaman 過去問 publik."
                />
              </div>

              <div>
                <span className="block text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">2. Flat (Clean & Minimalis)</span>
                <Alert 
                  variant="info" 
                  styleType="flat" 
                  title="Informasi Pembelajaran" 
                  description="Tips: Fokus pada kosakata kata kerja (Doushi) tingkat N3 untuk mempercepat pemahaman soal."
                />
              </div>

              <div>
                <span className="block text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">3. Glassmorphism (Sempurna untuk Modals/Toasts)</span>
                <Alert 
                  variant="success" 
                  styleType="glass" 
                  title="Progres Tersimpan" 
                  description="Semua jawaban Anda telah dicadangkan secara lokal di browser Anda."
                />
              </div>

              <div>
                <span className="block text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">4. Bordered (Struktur Klasik & Rapi)</span>
                <Alert 
                  variant="warning" 
                  styleType="bordered" 
                  title="Sesi Hampir Berakhir" 
                  description="Waktu ujian Anda tersisa kurang dari 5 menit. Segera periksa kembali jawaban Anda."
                />
              </div>
            </div>
          </div>

          {/* Severity Levels Column */}
          <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-[0.12em] text-slate-400 mb-2">Semantic Severity (Tingkat Urgensi)</h3>
            
            <div className="space-y-4">
              <Alert 
                variant="neutral" 
                styleType="accent-left" 
                title="Sistem Informasi Akademik" 
                description="Panduan kurikulum baru telah diperbarui untuk persiapan ujian tahun 2026." 
                onClose={() => {}}
              />
              
              <Alert 
                variant="info" 
                styleType="accent-left" 
                title="Pembaruan Server" 
                description="Pemeliharaan terjadwal akan dilakukan pada hari Minggu pukul 02.00 WIB." 
                onClose={() => {}}
              />

              <Alert 
                variant="success" 
                styleType="accent-left" 
                title="Pembayaran Terverifikasi" 
                description="Terima kasih, kelas intensif Kaigofukushi Anda kini telah aktif sepenuhnya." 
                onClose={() => {}}
              />

              <Alert 
                variant="warning" 
                styleType="accent-left" 
                title="Koneksi Tidak Stabil" 
                description="Sistem mendeteksi fluktuasi jaringan. Jawaban Anda disimpan secara lokal saat offline." 
                onClose={() => {}}
              />

              <Alert 
                variant="error" 
                styleType="accent-left" 
                title="Gagal Mengunggah Berkas" 
                description="Format file tidak didukung. Pastikan Anda mengunggah berkas berekstensi .json atau .xlsx." 
                onClose={() => {}}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Interactive Sandbox & Action Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sandbox Settings */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-5">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight">Interactive Sandbox</h3>
            <p className="text-xs text-slate-500 font-medium">Uji properti komponen secara real-time.</p>
          </div>

          {/* Variant Select */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Severity (Warna/Sifat)</label>
            <div className="grid grid-cols-5 gap-1.5">
              {(["neutral", "info", "success", "warning", "error"] as AlertVariant[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setSandboxVariant(v)}
                  className={`px-2 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border text-center transition-all ${
                    sandboxVariant === v
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Style Type Select */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Visual Style (Gaya)</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(["flat", "bordered", "accent-left", "glass"] as AlertStyleType[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setSandboxStyle(st)}
                  className={`px-2 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border text-center transition-all ${
                    sandboxStyle === st
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Judul Alert</label>
              <input
                type="text"
                value={sandboxTitle}
                onChange={(e) => setSandboxTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-slate-50 rounded-xl border border-slate-100 focus:outline-none focus:border-orange-500/50 transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">Deskripsi Alert</label>
              <textarea
                value={sandboxDesc}
                onChange={(e) => setSandboxDesc(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 rounded-xl border border-slate-100 focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <label className="flex flex-col items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
              <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 text-center mb-2">Tampilkan Icon</span>
              <input
                type="checkbox"
                checked={sandboxShowIcon}
                onChange={(e) => setSandboxShowIcon(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500 h-4 w-4"
              />
            </label>

            <label className="flex flex-col items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
              <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 text-center mb-2">Tombol Tutup</span>
              <input
                type="checkbox"
                checked={sandboxCloseable}
                onChange={(e) => setSandboxCloseable(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500 h-4 w-4"
              />
            </label>

            <label className="flex flex-col items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
              <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 text-center mb-2">Dengan Aksi</span>
              <input
                type="checkbox"
                checked={sandboxWithAction}
                onChange={(e) => setSandboxWithAction(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500 h-4 w-4"
              />
            </label>
          </div>
        </div>

        {/* Sandbox Preview & Toast Trigger */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          {/* Live Preview Container */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex-grow flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-4">Live Preview</h3>
              <div className="min-h-36 flex items-center justify-center p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <Alert
                  key={`${sandboxVariant}-${sandboxStyle}-${sandboxShowIcon}-${sandboxCloseable}-${sandboxWithAction}`}
                  variant={sandboxVariant}
                  styleType={sandboxStyle}
                  title={sandboxTitle}
                  description={sandboxDesc}
                  showIcon={sandboxShowIcon}
                  onClose={sandboxCloseable ? () => addToast("neutral", "flat", "Alert Ditutup", "Tindakan onClose sukses dipicu.") : undefined}
                  action={
                    sandboxWithAction ? (
                      <>
                        <button
                          onClick={() => addToast("success", "glass", "Aksi Berhasil", "Tindakan utama berhasil dieksekusi.")}
                          className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-[#F97316] text-white hover:bg-[#EA580C] shadow-sm transition-all focus-visible:outline-none"
                        >
                          Verifikasi Sekarang
                        </button>
                        <button
                          onClick={() => addToast("neutral", "flat", "Aksi Ditunda", "Konfirmasi ditutup.")}
                          className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all focus-visible:outline-none"
                        >
                          Nanti saja
                        </button>
                      </>
                    ) : undefined
                  }
                />
              </div>
            </div>

            {/* Practical Notification Example Trigger */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Trigger Toast & Modals</h4>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                Uji integrasi Alert dan ConfirmModal dengan interaksi dinamis. Klik tombol di bawah ini:
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => addToast("success", "glass", "Tersimpan", "Data soal ujian admin diperbarui secara otomatis.")}
                  className="px-3 py-2 rounded-xl text-xs font-extrabold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  🚀 Success Toast
                </button>
                <button
                  onClick={() => addToast("error", "glass", "Error Koneksi", "Gagal memperbarui status ke database.")}
                  className="px-3 py-2 rounded-xl text-xs font-extrabold bg-rose-50 text-rose-700 hover:bg-rose-100 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  ❌ Error Toast
                </button>
                <button
                  onClick={() => addToast("warning", "glass", "Perhatian", "Data draf tidak dipublikasikan ke siswa.")}
                  className="px-3 py-2 rounded-xl text-xs font-extrabold bg-amber-50 text-amber-700 hover:bg-amber-100 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  ⚠️ Warning Toast
                </button>
                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-3 py-2 rounded-xl text-xs font-extrabold bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  🗑️ Trigger Confirm Modal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Code Snippets Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Cara Penggunaan Komponen</h2>
          <p className="text-xs text-slate-500 font-semibold mt-1">Salin snippet kode berikut untuk mulai menggunakan Alert di halaman Anda.</p>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">1. Alert Sederhana (Inline)</h4>
            <pre className="p-4 bg-slate-950 text-slate-200 rounded-2xl text-[11px] font-mono overflow-x-auto leading-relaxed border border-slate-900">
{`import Alert from "@/components/ui/Alert";

<Alert
  variant="info"
  styleType="accent-left"
  title="Rekomendasi Belajar"
  description="Latihan soal kaigofukushi kini dapat difilter berdasarkan bab kesulitan."
/>`}
            </pre>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">2. Alert dengan Aksi (Action) & Closeable</h4>
            <pre className="p-4 bg-slate-950 text-slate-200 rounded-2xl text-[11px] font-mono overflow-x-auto leading-relaxed border border-slate-900">
{`import Alert from "@/components/ui/Alert";

<Alert
  variant="warning"
  styleType="bordered"
  title="Draf Belum Disimpan"
  description="Apakah Anda ingin menyimpan draf pertanyaan saat ini?"
  onClose={() => console.log("Alert closed")}
  action={
    <>
      <button 
        onClick={handleSave}
        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#F97316] text-white hover:bg-[#EA580C]"
      >
        Simpan Sekarang
      </button>
      <button 
        onClick={handleDismiss}
        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-600 border border-slate-200"
      >
        Abaikan
      </button>
    </>
  }
/>`}
            </pre>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onConfirm={() => {
          setIsModalLoading(true);
          setTimeout(() => {
            setIsModalLoading(false);
            setIsDemoModalOpen(false);
            addToast("success", "glass", "Tindakan Berhasil", "Data simulasi berhasil dihapus.");
          }, 2000);
        }}
        variant="danger"
        title="Simulasi Hapus Data Permanen"
        description="Apakah Anda yakin ingin menghapus data simulasi ini? Tindakan ini bersifat destruktif dan data akan terhapus selamanya."
        confirmText="Hapus Permanen"
        cancelText="Batal"
        isLoading={isModalLoading}
      />

      {/* Floating Dynamic Toasts Render Location */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto shadow-xl">
            <Alert
              variant={toast.variant}
              styleType={toast.styleType}
              title={toast.title}
              description={toast.description}
              onClose={() => removeToast(toast.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
