import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Tentang Kami | imammgkacademy.com",
  description:
    "Kenali imammgkacademy.com, platform belajar bahasa Jepang untuk persiapan JLPT, JFT, dan karier di Jepang dengan materi terarah dan latihan yang praktis.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#172033]">
      <Navbar />

      <main className="overflow-hidden">
        {/* ── HERO IMAGE ── */}
        <section className="pt-[72px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero_about.webp"
            alt="Belajar Kaigofukushi Tanpa Takut Kanji - IMAMMGK Academy"
            className="block h-auto w-full"
          />
        </section>

        {/* ── VISI SECTION ── */}
        <section className="bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/visi.webp"
            alt="Belajar Kaigofukushi Lebih Mudah, Belajar Tanpa Takut Kanji, Dibuat Oleh Praktisi - IMAMMGK Academy"
            className="block h-auto w-full"
          />
        </section>

        {/* ── BRAND FOOTER STRIP ── */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/imam_about.webp"
          alt="IMAMMGK Academy - Singkat, Jelas, Lulus"
          className="block h-auto w-full"
        />
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
