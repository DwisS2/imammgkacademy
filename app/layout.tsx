import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Suspense } from "react";
import { Providers } from "@/app/providers";
import NavigationLoading from "@/components/NavigationLoading";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const siteTitle =
  "KaigoLearn | Platform Pertama Nomor 1 Pembelajaran 介護福祉士 dan JLPT";
const siteDescription =
  "Platform pertama nomor 1 pembelajaran 介護福祉士 dan JLPT yang lengkap dengan full furigana, penjelasan Bahasa Indonesia yang mudah dimengerti, dan dikhususkan untuk orang Indonesia yang berkarir di Jepang. Menyediakan class online 介護福祉士 & JLPT.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kaigolearn.com"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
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
    title: siteTitle,
    description: siteDescription,
    images: ["/images/logo.webp"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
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
