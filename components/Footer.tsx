"use client";

import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  minimal?: boolean;
}

const copyrightText = "© 2026 KaigoLearn. All Rights Reserved.";
const copyrightNotice =
  "Seluruh materi, video, soal, flashcard, desain, dan konten di KaigoLearn dilindungi oleh Undang-Undang Hak Cipta. Dilarang menyalin, memperbanyak, mendistribusikan, atau memperjualbelikan sebagian maupun seluruh isi tanpa izin tertulis dari KaigoLearn.";
const pricingWhatsappUrl =
  "https://wa.me/6285780123448?text=Halo%20Admin%20KaigoLearn%2C%20saya%20ingin%20bertanya%20tentang%20harga%20kelas%20online%20KaigoLearn.";

export default function Footer({ minimal = false }: FooterProps) {
  if (minimal) {
    return (
      <footer className="bg-slate-50/50 text-[#6B7280] px-5 py-6 text-center text-[10px] font-bold w-full mt-auto">
        <span>{copyrightText}</span>
        <p className="mx-auto mt-2 max-w-3xl text-[10px] font-semibold leading-relaxed text-[#6B7280]/80">
          {copyrightNotice}
        </p>
      </footer>
    );
  }

  return (
    <footer className="bg-[#0c1827] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-8 pb-6 sm:pt-16 sm:pb-10">

        {/* ── Mobile layout ──────────────────────────────────────────────── */}
        <div className="sm:hidden space-y-6">
          {/* Logo + tagline + social */}
          <div className="flex items-center justify-between">
            <div>
              <Image src="/images/logo.webp" alt="Kaigolearn.com" width={120} height={36} className="h-8 w-auto object-contain mb-1" />
              <p className="text-[11px] font-semibold text-white/40">
                <span className="text-[#F97316]">Belajar</span> · <span className="text-[#F97316]">Paham</span> · <span className="text-[#F97316]">Lulus</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              {[
                { label: "Instagram", href: "https://www.instagram.com/kaigolearn?igsh=MXg0aXg0MndsOXZ5Mg%3D%3D&utm_source=qr", icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
                // { label: "YouTube", href: "https://youtube.com/@kaigolearn", icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
                { label: "TikTok", href: "https://www.tiktok.com/@kaigolearn", icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" /></svg> },
                // { label: "Facebook", href: "https://facebook.com/kaigolearn", icon: <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white/70 transition-all hover:bg-[#F97316] hover:text-white active:scale-95">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Menu columns: Program + Informasi side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-white/35 mb-3">Menu Program</h3>
              <ul className="space-y-2">
                {[
                  { label: "JLPT N5–N1", href: "/practice-test" },
                  { label: "介護福祉士", href: "/kaigofukushi-tryout" },
                  { label: "過去問", href: "/kaigofukushi-tryout" },
                  { label: "模擬試験", href: "/kaigofukushi-tryout" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-xs font-semibold text-white/55 hover:text-[#F97316] transition-colors">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-white/35 mb-3">Informasi</h3>
              <ul className="space-y-2">
                {[
                  { label: "Tentang Kami", href: "/tentang-kami" },
                  { label: "Harga", href: pricingWhatsappUrl, external: true },
                ].map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-white/55 hover:text-[#F97316] transition-colors">{item.label}</a>
                    ) : (
                      <Link href={item.href} className="text-xs font-semibold text-white/55 hover:text-[#F97316] transition-colors">{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kontak compact */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { text: "kaigolearn.com" },
              { text: "kaigolearn@gmail.com" },
              { text: "085780123448" },
              { text: "Indonesia – Japan" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#F97316] flex-shrink-0" />
                <span className="text-[11px] font-medium text-white/45 truncate">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Desktop layout ─────────────────────────────────────────────── */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Col 1 */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <Image src="/images/logo.webp" alt="Kaigolearn.com" width={160} height={48} className="h-10 w-auto object-contain" />
            </div>
            <p className="text-white/60 text-sm font-semibold mb-1">
              <span className="text-[#F97316]">Belajar</span> · <span className="text-[#F97316]">Paham</span> · <span className="text-[#F97316]">Lulus</span>
            </p>
            <p className="text-white/40 text-xs mb-6 leading-relaxed">
              Platform E-Learning JLPT & 介護福祉士 terpercaya untuk pelajar Indonesia.
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: "Instagram", href: "https://www.instagram.com/kaigolearn?igsh=MXg0aXg0MndsOXZ5Mg%3D%3D&utm_source=qr", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
                // { label: "YouTube", href: "https://youtube.com/@kaigolearn", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> },
                { label: "TikTok", href: "https://www.tiktok.com/@kaigolearn", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.17 8.17 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" /></svg> },
                // { label: "Facebook", href: "https://facebook.com/kaigolearn", icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/70 transition-all hover:bg-[#F97316] hover:text-white active:scale-95">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Menu Program */}
          <div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.18em] text-white/40 mb-5">Menu Program</h3>
            <ul className="space-y-3">
              {[
                { label: "JLPT N5–N1", href: "/practice-test" },
                { label: "介護福祉士", href: "/kaigofukushi-tryout" },
                { label: "過去問", href: "/kaigofukushi-tryout" },
                { label: "模擬試験", href: "/kaigofukushi-tryout" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-semibold text-white/60 transition-colors hover:text-[#F97316]">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Informasi */}
          <div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.18em] text-white/40 mb-5">Informasi</h3>
            <ul className="space-y-3">
              {[
                { label: "Tentang Kami", href: "/tentang-kami" },
                { label: "Harga", href: pricingWhatsappUrl, external: true },
              ].map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white/60 transition-colors hover:text-[#F97316]">{item.label}</a>
                  ) : (
                    <Link href={item.href} className="text-sm font-semibold text-white/60 transition-colors hover:text-[#F97316]">{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kontak */}
          <div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.18em] text-white/40 mb-5">Kontak</h3>
            <ul className="space-y-3">
              {[
                { icon: <svg className="w-4 h-4 flex-shrink-0 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>, text: "kaigolearn.com" },
                { icon: <svg className="w-4 h-4 flex-shrink-0 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, text: "kaigolearn@gmail.com" },
                { icon: <svg className="w-4 h-4 flex-shrink-0 text-[#F97316]" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.019 14.12 1.002 11.99 1.002c-5.439 0-9.867 4.373-9.87 9.802-.001 1.955.513 3.864 1.49 5.567l-1.08 3.947 4.108-1.081z" /></svg>, text: "085780123448" },
                { icon: <svg className="w-4 h-4 flex-shrink-0 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, text: "Indonesia – Japan" },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  {item.icon}
                  <span className="text-sm font-semibold text-white/60">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-12 sm:pt-8 text-center">
          <p className="text-[11px] font-semibold text-white/30">
            {copyrightText}
          </p>
          <p className="mx-auto mt-2 max-w-4xl text-[10px] font-medium leading-relaxed text-white/25 sm:text-[11px]">
            {copyrightNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
