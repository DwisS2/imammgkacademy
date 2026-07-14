import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import aboutPoster from "@/public/images/about.webp";

export const metadata: Metadata = {
  title: "Tentang Kami | imammgkacademy.com",
  description:
    "Kenali imammgkacademy.com, platform belajar bahasa Jepang untuk persiapan JLPT, JFT, dan karier di Jepang dengan materi terarah dan latihan yang praktis.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col text-slate-900">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1200px] mx-auto flex justify-center">
          <Image
            src={aboutPoster}
            alt="Poster Resmi KaigoLearn - Media branding dan penjelasan singkat program kursus bahasa Jepang JLPT dan Kaigofukushi di imammgkacademy.com"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
            className="w-full h-auto rounded-2xl shadow-lg object-contain"
            loading="lazy"
          />
        </div>
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}

