import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import aboutPoster from "@/public/images/about.webp";

export const metadata: Metadata = {
  title: "Tentang Kami | KaigoLearn",
  description:
    "KaigoLearn adalah platform pertama nomor 1 pembelajaran 介護福祉士 dan JLPT yang lengkap dengan full furigana, penjelasan Bahasa Indonesia yang mudah dimengerti, dan dikhususkan untuk orang Indonesia yang berkarir di Jepang. Menyediakan class online 介護福祉士 & JLPT.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col text-slate-900">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1200px] mx-auto flex justify-center">
          <Image
            src={aboutPoster}
            alt="Poster Resmi KaigoLearn - Media branding dan penjelasan singkat program kursus bahasa Jepang JLPT dan Kaigofukushi di kaigolearn.com"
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
