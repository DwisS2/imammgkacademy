import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Tentang Kami | imammgkacademy.com",
  description:
    "Kenali imammgkacademy.com, platform belajar bahasa Jepang untuk persiapan JLPT, JFT, dan karier di Jepang dengan materi terarah dan latihan yang praktis.",
};

const principles = [
  {
    title: "Materi yang runtut",
    copy: "Belajar dimulai dari konsep inti, contoh penggunaan, lalu latihan agar pemahaman tidak berhenti di hafalan.",
  },
  {
    title: "Latihan berbasis ujian",
    copy: "Bank soal, tryout, dan pembahasan dirancang agar siswa terbiasa dengan ritme soal JLPT dan kebutuhan kerja.",
  },
  {
    title: "Pendampingan manusiawi",
    copy: "Kami menjaga proses belajar tetap ringan, terukur, dan tidak membuat siswa merasa sendirian.",
  },
];

const stats = [
  { value: "N3", label: "Fokus kelas aktif" },
  { value: "12", label: "Sesi live untuk paket eksklusif" },
  { value: "2x", label: "Tryout di paket intensif" },
];

const roadmap = [
  "Pahami fondasi grammar, kanji, dan kosakata.",
  "Latih kemampuan membaca dan mendengar lewat pola soal.",
  "Ukur kesiapan dengan tryout dan pembahasan.",
  "Bangun percaya diri untuk studi, ujian, dan karier.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fffaf5] text-[#172033]">
      <Navbar />

      <main className="overflow-hidden pt-[72px]">
        <section className="relative bg-[#fffaf5]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(251,191,36,0.22),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(249,115,22,0.16),transparent_30%)]" />
          <div className="relative mx-auto grid min-h-[calc(100dvh-72px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:px-8 lg:py-16">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex rounded-full bg-orange-50/50 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#EA580C] shadow-[0_2px_10px_rgba(127,64,15,0.02)] border border-orange-100/10">
                Tentang imammgkacademy.com
              </p>
              <h1 className="max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.04em] text-[#111827] sm:text-6xl lg:text-7xl">
                Arah jelas untuk belajar Jepang.
              </h1>
              <p className="mt-6 max-w-2xl text-base font-semibold leading-8 text-slate-600 sm:text-lg">
                Kami membantu pelajar Indonesia menyiapkan JLPT, JFT, dan langkah karier ke Jepang lewat kelas online, bank soal, tryout, dan pembahasan praktis.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#kursus"
                  className="inline-flex items-center justify-center rounded-2xl bg-[#F97316] px-6 py-4 text-sm font-black uppercase tracking-[0.08em] text-white shadow-[0_16px_34px_rgba(249,115,22,0.22)] transition hover:-translate-y-0.5 hover:bg-[#EA580C] active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                >
                  Lihat Kelas
                </Link>
                <Link
                  href="/theory"
                  className="inline-flex items-center justify-center rounded-2xl border border-orange-100/30 bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.08em] text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-50/20 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                >
                  Buka Teori JLPT
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="absolute -left-5 top-8 h-28 w-28 rounded-full bg-[#FBBF24]/35 blur-2xl" />
              <div className="absolute -right-8 bottom-8 h-40 w-40 rounded-full bg-[#F97316]/18 blur-3xl" />
              <div className="relative rounded-[2rem] border border-orange-100/10 bg-white p-5 shadow-[0_24px_60px_rgba(127,64,15,0.08)]">
                <div className="rounded-[1.5rem] bg-gradient-to-b from-orange-50 to-white p-6">
                  <Image
                    src="/images/mascot/imam-mgk-fox-mascot.png"
                    alt="Maskot rubah imammgkacademy.com"
                    width={520}
                    height={520}
                    priority
                    className="mx-auto h-auto w-full max-w-[420px] drop-shadow-[0_24px_30px_rgba(127,64,15,0.18)]"
                    sizes="(max-width: 1024px) 88vw, 420px"
                  />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-2xl bg-[#FFF9F2] p-4 text-center shadow-[0_4px_16px_rgba(127,64,15,0.02)] border border-orange-100/5">
                      <div className="text-2xl font-black text-[#F97316]">{item.value}</div>
                      <div className="mt-1 text-[11px] font-extrabold uppercase leading-4 tracking-[0.08em] text-slate-500">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#EA580C]">Cara kami mengajar</p>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.03em] text-[#111827] sm:text-5xl">
                  Struktur belajar dibuat seperti peta perjalanan.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {principles.map((item) => (
                  <article key={item.title} className="rounded-3xl bg-slate-50/40 p-6">
                    <h3 className="text-lg font-black text-[#111827]">{item.title}</h3>
                    <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#172033] py-12 text-white sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FBBF24]">Kenapa rubah?</p>
              <h2 className="mt-4 text-3xl font-black tracking-[-0.03em] sm:text-5xl">
                Maskot rubah kami melambangkan cerdik, tangkas, dan tekun.
              </h2>
              <p className="mt-5 max-w-xl text-base font-semibold leading-8 text-white/72">
                Belajar bahasa Jepang butuh strategi. Rubah ini menjadi pengingat bahwa kemajuan kecil yang konsisten bisa membawa siswa melewati materi yang awalnya terasa sulit.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white/[0.04] p-6">
              <ol className="space-y-4">
                {roadmap.map((item, index) => (
                  <li key={item} className="flex gap-4 rounded-3xl bg-white/[0.03] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F97316] text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <span className="pt-2 text-sm font-bold leading-6 text-white/82">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-black tracking-[-0.03em] text-[#111827] sm:text-5xl">
              Siap belajar dengan arah yang lebih jelas?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-8 text-slate-600">
              Mulai dari teori, latihan, sampai tryout. Pilih jalur belajar yang paling sesuai dengan targetmu.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/#kursus"
                className="inline-flex items-center justify-center rounded-2xl bg-[#F97316] px-6 py-4 text-sm font-black uppercase tracking-[0.08em] text-white shadow-[0_16px_34px_rgba(249,115,22,0.22)] transition hover:-translate-y-0.5 hover:bg-[#EA580C] active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                Lihat Kelas
              </Link>
              <Link
                href="/practice-test"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.08em] text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-50 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                Coba Latihan
              </Link>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
