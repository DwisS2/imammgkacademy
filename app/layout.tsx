import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Suspense } from "react";
import NavigationLoading from "@/components/NavigationLoading";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "imammgkacademy.com",
  description:
    "Situs web pembelajaran bahasa Jepang yang lengkap dengan kursus persiapan ujian JLPT dan JFT online, materi pembelajaran berkualitas, flashcard kosakata yang efektif, serta alat latihan ujian yang cerdas. Cocok untuk semua level – dari N5 hingga N1, mendukung belajar kapan saja dan di mana saja.",
  openGraph: {
    title: "imammgkacademy.com",
    description:
      "Situs web pembelajaran bahasa Jepang yang lengkap dengan kursus persiapan ujian JLPT dan JFT online, materi pembelajaran berkualitas, flashcard kosakata yang efektif, serta alat latihan ujian yang cerdas. Cocok untuk semua level – dari N5 hingga N1, mendukung belajar kapan saja dan di mana saja.",
    images: [
      {
        url: "https://api.rikijepang.com/logo/simple.png",
        width: 800,
        height: 600,
        alt: "Riki Jepang Logo",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-50/50 text-neutral-800">
        {children}
        <Suspense fallback={null}>
          <NavigationLoading />
        </Suspense>
      </body>
    </html>
  );
}
