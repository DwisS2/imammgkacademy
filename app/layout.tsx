import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
import { Providers } from "@/app/providers";
import ConditionalLayout from "@/components/conditional-layout";
import NavigationLoading from "@/components/NavigationLoading";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaigolearn.com"),
  title: "kaigolearn.com",
  description:
    "Situs web pembelajaran bahasa Jepang yang lengkap dengan kursus persiapan ujian JLPT dan JFT online, materi pembelajaran berkualitas, flashcard kosakata yang efektif, serta alat latihan ujian yang cerdas. Cocok untuk semua level – dari N5 hingga N1, mendukung belajar kapan saja dan di mana saja.",
  openGraph: {
    title: "kaigolearn.com",
    description:
      "Situs web pembelajaran bahasa Jepang yang lengkap dengan kursus persiapan ujian JLPT dan JFT online, materi pembelajaran berkualitas, flashcard kosakata yang efektif, serta alat latihan ujian yang cerdas. Cocok untuk semua level – dari N5 hingga N1, mendukung belajar kapan saja dan di mana saja.",
    images: [
      {
        url: "/images/logo.webp",
        width: 1600,
        height: 878,
        alt: "kaigolearn.com Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "kaigolearn.com",
    description:
      "Situs web pembelajaran bahasa Jepang yang lengkap dengan kursus persiapan ujian JLPT dan JFT online, materi pembelajaran berkualitas, flashcard kosakata yang efektif, serta alat latihan ujian yang cerdas.",
    images: ["/images/logo.webp"],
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
    <html lang="id" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-50/50 text-neutral-800">
        <Providers>
          {children}
        </Providers>
        <Suspense fallback={null}>
          <NavigationLoading />
        </Suspense>
      </body>
    </html>
  );
}
