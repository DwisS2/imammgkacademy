"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import Navbar from "@/components/Navbar";
import TheoryGames from "./TheoryGames";
import { trpc } from "@/lib/trpc/client";
import type {
  JlptTheoryOverviewItem,
  JlptTheoryUnitSummary,
  MigiiTheoryKanjiDetail,
  MigiiTheoryItem,
  MigiiTheoryReadingExample,
  MigiiTheoryType,
} from "@/lib/jlpt/theory";

interface TheoryWorkspaceProps {
  items: MigiiTheoryItem[];
  units: JlptTheoryUnitSummary[];
  overview: JlptTheoryOverviewItem[];
  levels: readonly { id: string; label: string; levelNumber: number }[];
  types: readonly { id: MigiiTheoryType; label: string }[];
  currentLevel: { id: string; label: string; levelNumber: number };
  currentType: MigiiTheoryType;
  isGuest?: boolean;
}

function SearchIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.3-4.3m1.8-5.2a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M13 5l7 7-7 7M5 12h14" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10" />
    </svg>
  );
}

function AudioButton({ audioUrl, label = "Putar audio" }: { audioUrl?: string; label?: string }) {
  if (!audioUrl) return null;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        const audio = new Audio(audioUrl);
        void audio.play();
      }}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange-100/30 bg-white text-slate-600 shadow-sm transition hover:border-[#08AFA2] hover:text-[#08AFA2] hover:scale-[1.05] active:scale-90 duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2]"
    >
      <SpeakerIcon />
    </button>
  );
}

function textFromHtml(value = "") {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function compactLabel(value = "") {
  return value
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(" / ");
}

function overviewFor(
  overview: JlptTheoryOverviewItem[],
  levelNumber: number,
  type: MigiiTheoryType
) {
  return overview.find((item) => item.levelNumber === levelNumber && item.type === type);
}

function useAuthGate(isGuest?: boolean) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      if (isGuest) {
        setReady(true);
        return;
      }
      window.location.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    const role = (session.user as any)?.role;
    const allowedMenus = (session.user as any)?.allowedMenus || [];
    const accessExpirationDate = (session.user as any)?.accessExpirationDate;
    const isExpired = accessExpirationDate
      ? new Date() > new Date(accessExpirationDate)
      : false;

    if (role !== "admin" && (isExpired || !allowedMenus.includes("theory"))) {
      window.location.replace(`/access-denied${isExpired ? "?expired=true" : ""}`);
      return;
    }

    setReady(true);
  }, [session, status, pathname, isGuest]);

  return ready;
}

function LoadingGate() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 text-slate-600">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-100 border-t-[#F97316]" />
        <span className="text-xs font-black uppercase tracking-[0.16em]">Memuat teori...</span>
      </div>
    </div>
  );
}

function KanjiStroke({ item, replayKey }: { item: MigiiTheoryItem; replayKey: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const paths = Array.from(container.querySelectorAll("path"));
    paths.forEach((path, index) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.animation = "none";
      path.getBoundingClientRect();
      path.style.animation = `theory-stroke-draw 0.72s ease forwards`;
      path.style.animationDelay = `${index * 0.18}s`;
    });
  }, [item.id, replayKey]);

  if (!item.strokeSvg) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-3xl border border-dashed border-orange-100/30 bg-slate-50/50 text-sm font-black text-slate-400">
        Stroke belum tersedia
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="theory-kanji-stroke mx-auto aspect-square w-full max-w-[220px] sm:max-w-[300px]"
      dangerouslySetInnerHTML={{ __html: item.strokeSvg }}
    />
  );
}

function KanjiDetail({ item }: { item: MigiiTheoryItem }) {
  const [replayKey, setReplayKey] = useState(0);
  const examples = item.examples || [];
  const readingExamples = item.readingExamples;

  return (
    <article className="overflow-hidden rounded-[22px] border border-orange-100/20 bg-white shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)] sm:rounded-[28px]">
      <div className="grid gap-3 p-3 sm:gap-5 sm:p-5 2xl:grid-cols-[300px_minmax(0,1fr)]">
        <section className="rounded-[18px] border border-orange-100/10 bg-[linear-gradient(180deg,#ffffff_0%,#fffaf5_100%)] p-3 sm:rounded-[24px] sm:p-4">
          <KanjiStroke item={item} replayKey={replayKey} />
          <button
            type="button"
            onClick={() => setReplayKey((value) => value + 1)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#08AFA2] px-4 py-2.5 text-xs font-black text-white shadow-[0_12px_24px_rgba(8,175,162,0.15)] transition duration-200 active:scale-[0.98] hover:bg-[#078f86] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2] sm:mt-5 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm cursor-pointer"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4 4v6h6M20 20v-6h-6M5.2 16.2A8 8 0 0 0 18.8 8M18.8 7.8A8 8 0 0 0 5.2 16" />
            </svg>
            Gambar Ulang
          </button>
        </section>

        <section className="min-w-0">
          <div className="grid gap-2 sm:gap-3">
            {[
              ["Kanji", item.kanji || item.title],
              ["Kun", item.kunyomi || "-"],
              ["On", item.onyomi || "-"],
              ["Goresan", item.strokeCount ? String(item.strokeCount) : "-"],
              ["JLPT", item.level.replace("JLPT ", "").toUpperCase()],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[62px_minmax(0,1fr)] gap-2 rounded-xl bg-slate-50/50 px-3 py-2.5 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                <span className="text-xs font-black text-[#08AFA2] sm:text-sm">{label}</span>
                <span
                  className={`min-w-0 whitespace-normal break-words font-semibold leading-relaxed text-slate-900 ${
                    label === "Kanji" ? "text-3xl leading-none sm:text-4xl" : "text-sm sm:text-base"
                  }`}
                >
                  {label === "Kanji" ? (
                    <span className="flex items-center gap-3">
                      <span>{value}</span>
                      <AudioButton audioUrl={item.audioUrl} label={`Putar audio ${value}`} />
                    </span>
                  ) : (
                    value
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl border border-orange-100/30 bg-orange-50/50 px-3 py-3 sm:mt-5 sm:rounded-3xl sm:px-5 sm:py-4">
            <span className="text-xs font-black text-[#F97316] sm:text-sm">Arti:</span>
            <span className="ml-2 text-sm font-bold leading-relaxed text-slate-800 sm:text-base">{item.meaning || "-"}</span>
          </div>
        </section>
      </div>

      <section className="border-t border-orange-100/20 px-3 py-4 sm:px-5 sm:py-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-black text-slate-950 sm:text-lg">Contoh</h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-500 sm:px-3 sm:text-[11px]">
            {examples.length} kalimat
          </span>
        </div>
        <div className="mt-2 divide-y divide-orange-100/20 rounded-xl border border-orange-100/20 bg-white sm:mt-3 sm:rounded-2xl">
          {examples.length > 0 ? (
            examples.slice(0, 8).map((example, index) => (
              <div key={`${example.id || index}`} className="flex gap-3 px-3 py-3 sm:px-5 sm:py-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-relaxed text-slate-950 sm:text-lg">{example.text}</p>
                  {example.meaning && (
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600 sm:text-sm">{example.meaning}</p>
                  )}
                </div>
                <AudioButton audioUrl={example.audioUrl} label={`Putar contoh ${index + 1}`} />
              </div>
            ))
          ) : (
            <p className="px-5 py-5 text-sm font-bold text-slate-500">Contoh belum tersedia untuk Kanji ini.</p>
          )}
        </div>
      </section>

      {readingExamples && (
        <section className="border-t border-orange-100/20 px-3 py-4 sm:px-5 sm:py-5">
          <h3 className="text-base font-black text-slate-950 sm:text-lg">Contoh klasifikasi berdasarkan metode pembacaan</h3>
          <div className="mt-3 grid gap-4">
            <ReadingExampleGroup title="Kunyomi" items={readingExamples.kunyomi || []} />
            <ReadingExampleGroup title="Onyomi" items={readingExamples.onyomi || []} />
          </div>
        </section>
      )}
    </article>
  );
}

function ReadingExampleGroup({ title, items }: { title: string; items: MigiiTheoryReadingExample[] }) {
  if (items.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-orange-100/20 bg-white">
      <div className="bg-[#08AFA2] px-3 py-2 text-sm font-black text-white sm:px-4 sm:text-base">{title}</div>
      <div className="divide-y divide-orange-100/10">
        {items.map((item, index) => (
          <div key={`${item.id || item.word}-${index}`} className="grid gap-2 px-3 py-3 sm:grid-cols-[180px_minmax(0,1fr)] sm:px-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-blue-700 sm:text-lg">{item.word}</span>
                <AudioButton audioUrl={item.audioUrl} label={`Putar audio ${item.word}`} />
              </div>
              {item.reading && <p className="mt-1 whitespace-pre-wrap text-sm font-bold leading-relaxed text-red-500">{item.reading}</p>}
            </div>
            <div className="min-w-0">
              {item.meaning && <p className="text-sm font-semibold leading-relaxed text-slate-800 sm:text-base">{item.meaning}</p>}
              {item.han && <p className="mt-1 text-[11px] font-black uppercase tracking-[0.12em] text-slate-400">{item.han}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VocabularyDetail({ item }: { item: MigiiTheoryItem }) {
  const meanings = item.meanings || [];
  const examples = item.examples || [];
  const kanjiDetails = item.kanjiDetails || [];
  const relatedWords = item.relatedWords || [];

  return (
    <section className="rounded-[22px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)] sm:rounded-[28px] sm:p-6">
      <span className="text-xs font-black uppercase tracking-[0.16em] text-[#F97316]">Kosakata</span>
      <div className="mt-2 flex items-center gap-3 sm:mt-3">
        <h2 className="min-w-0 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{item.word || item.title}</h2>
        <AudioButton audioUrl={item.audioUrl} label={`Putar audio ${item.word || item.title}`} />
      </div>
      {item.reading && <p className="mt-1 text-lg font-bold text-slate-500 sm:mt-2 sm:text-xl">{item.reading}</p>}
      {item.han && <p className="mt-1 text-xs font-black uppercase tracking-[0.12em] text-[#08AFA2]">{item.han}</p>}
      <p className="mt-4 text-base font-bold leading-relaxed text-slate-800 sm:mt-5 sm:text-lg">{item.meaning || "-"}</p>
      {meanings.length > 0 && (
        <div className="mt-4 grid gap-2 sm:mt-6 sm:gap-3">
          {meanings.map((meaning, index) => (
            <div key={`${meaning.kind || "meaning"}-${index}`} className="rounded-xl border border-orange-100/10 bg-slate-50/50 px-3 py-2.5 sm:rounded-2xl sm:px-4 sm:py-3">
              {meaning.kind && (
                <span className="mb-1 inline-flex rounded-full bg-white px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                  {meaning.kind}
                </span>
              )}
              <p className="text-sm font-bold leading-relaxed text-slate-700">{meaning.meaning}</p>
            </div>
          ))}
        </div>
      )}
      {examples.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-black text-slate-950 sm:text-base">Contoh</h3>
          <div className="mt-3 divide-y divide-orange-100/20 rounded-2xl border border-orange-100/20">
            {examples.slice(0, 8).map((example, index) => (
              <div key={`${example.id || example.text || ""}-${index}`} className="flex gap-3 px-3 py-3 sm:px-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-relaxed text-slate-950 sm:text-base">{example.text}</p>
                  {example.reading && <p className="mt-1 text-xs font-bold leading-relaxed text-[#08AFA2]">{example.reading}</p>}
                  {example.meaning && <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600 sm:text-sm">{example.meaning}</p>}
                </div>
                <AudioButton audioUrl={example.audioUrl} label={`Putar contoh ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      )}
      {kanjiDetails.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-black text-slate-950 sm:text-base">Kanji</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {kanjiDetails.map((kanji) => (
              <VocabularyKanjiCard key={`${kanji.id || kanji.kanji}`} kanji={kanji} />
            ))}
          </div>
        </div>
      )}
      {relatedWords.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-black text-slate-950 sm:text-base">Kata Terkait</h3>
          <div className="mt-3 grid gap-2">
            {relatedWords.map((word, index) => (
              <div key={`${word.word}-${index}`} className="rounded-2xl bg-slate-50/50 px-3 py-2.5">
                <p className="text-sm font-black text-slate-950">{word.word}</p>
                {word.reading && <p className="text-xs font-bold text-[#08AFA2]">{word.reading}</p>}
                {word.meaning && <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600">{word.meaning}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function VocabularyKanjiCard({ kanji }: { kanji: MigiiTheoryKanjiDetail }) {
  return (
    <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 rounded-2xl border border-orange-100/10 bg-slate-50/50 p-3">
      <div className="flex aspect-square items-center justify-center rounded-xl bg-white p-2">
        {kanji.strokeSvg ? (
          <div className="theory-kanji-stroke h-full w-full" dangerouslySetInnerHTML={{ __html: kanji.strokeSvg }} />
        ) : (
          <span className="text-4xl font-black text-slate-950">{kanji.kanji}</span>
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black leading-none text-slate-950">{kanji.kanji}</span>
          {kanji.level && <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-slate-500">{kanji.level.replace("JLPT ", "").toUpperCase()}</span>}
        </div>
        {kanji.meaning && <p className="mt-2 text-xs font-bold leading-relaxed text-slate-700">{kanji.meaning}</p>}
        {(kanji.kunyomi || kanji.onyomi) && (
          <div className="mt-2 space-y-1 text-[11px] font-bold leading-relaxed text-slate-500">
            {kanji.kunyomi && <p>Kun: {kanji.kunyomi}</p>}
            {kanji.onyomi && <p>On: {kanji.onyomi}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function GrammarDetail({ item }: { item: MigiiTheoryItem }) {
  const examples = item.examples || [];

  return (
    <section className="rounded-[22px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)] sm:rounded-[28px] sm:p-6">
      <span className="text-xs font-black uppercase tracking-[0.16em] text-[#F97316]">Tata Bahasa</span>
      <div className="mt-2 flex items-start gap-3 sm:mt-3">
        <div
          className="theory-rich-title min-w-0 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
          dangerouslySetInnerHTML={{ __html: item.titleHtml || item.title }}
        />
        <AudioButton audioUrl={item.audioUrl} label={`Putar audio ${item.title}`} />
      </div>
      <p className="mt-3 text-base font-bold leading-relaxed text-slate-800 sm:mt-4 sm:text-lg">{item.meaning || "-"}</p>
      {item.structureHtml && (
        <div className="mt-4 rounded-xl bg-orange-50/50 border border-orange-100/20 px-3 py-2.5 text-sm font-bold leading-relaxed text-slate-800 sm:mt-5 sm:rounded-2xl sm:px-4 sm:py-3" dangerouslySetInnerHTML={{ __html: item.structureHtml }} />
      )}
      {item.aboutHtml && (
        <div className="theory-rich-copy mt-4 text-sm font-semibold leading-relaxed text-slate-700 sm:mt-5" dangerouslySetInnerHTML={{ __html: item.aboutHtml }} />
      )}
      {examples.length > 0 && (
        <div className="mt-5 sm:mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-black text-slate-950 sm:text-base">Contoh Kalimat</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-500 sm:px-3 sm:text-[11px]">
              {examples.length} kalimat
            </span>
          </div>
          <div className="mt-3 divide-y divide-orange-100/20 rounded-xl border border-orange-100/20 bg-white sm:rounded-2xl">
            {examples.map((example, index) => (
              <div key={`${example.id || index}`} className="flex gap-3 px-3 py-3 sm:px-4 sm:py-4">
                <div className="min-w-0 flex-1">
                  {example.html ? (
                    <p
                      className="theory-grammar-example text-sm font-semibold leading-relaxed text-slate-950 sm:text-base"
                      dangerouslySetInnerHTML={{ __html: example.html }}
                    />
                  ) : (
                    <p className="text-sm font-semibold leading-relaxed text-slate-950 sm:text-base">{example.text}</p>
                  )}
                  {example.meaning && (
                    <p
                      className="mt-1 text-xs font-semibold leading-relaxed text-slate-500 sm:text-sm"
                      dangerouslySetInnerHTML={{ __html: example.meaning }}
                    />
                  )}
                </div>
                <AudioButton audioUrl={example.audioUrl} label={`Putar contoh ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function EmptyTheoryState() {
  return (
    <div className="rounded-[22px] border border-dashed border-orange-100/30 bg-white px-4 py-8 text-center shadow-[0_15px_40px_-12px_rgba(127,64,15,0.03)] sm:rounded-[28px] sm:px-6 sm:py-10">
      <h3 className="text-base font-black text-slate-950 sm:text-lg">Materi tidak ditemukan</h3>
      <p className="mx-auto mt-2 max-w-md text-xs font-bold leading-relaxed text-slate-500 sm:text-sm">
        Coba kata kunci lain, atau bersihkan pencarian untuk kembali ke daftar pelajaran ini.
      </p>
    </div>
  );
}

function ItemButton({
  item,
  active,
  onClick,
}: {
  item: MigiiTheoryItem;
  active: boolean;
  onClick: () => void;
}) {
  const title = item.type === "kanji" ? item.kanji || item.title : item.word || textFromHtml(item.title);
  const sub = item.type === "kanji" ? compactLabel(item.meaning) : item.reading || item.meaning || "";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group min-h-[76px] rounded-[16px] border px-3 py-2.5 text-left transition duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:min-h-[98px] sm:rounded-[20px] sm:px-4 sm:py-3.5 cursor-pointer ${
        active
          ? "border-[#F97316] bg-orange-50/80 shadow-[0_12px_24px_rgba(249,115,22,0.08)]"
          : "border-orange-100/30 bg-white hover:border-[#F97316]/30 hover:bg-orange-50/20"
      }`}
    >
      <span className={`block truncate font-black ${item.type === "kanji" ? "text-[1.75rem] leading-none sm:text-[2.15rem]" : "text-sm sm:text-base"} text-slate-950`}>
        {title}
      </span>
      {sub && <span className="mt-1.5 line-clamp-2 block text-[12px] font-bold leading-relaxed text-slate-500 sm:mt-2 sm:text-[13px]">{sub}</span>}
    </button>
  );
}

export default function TheoryWorkspace({
  items,
  units,
  overview,
  levels,
  types,
  currentLevel,
  currentType,
  isGuest,
}: TheoryWorkspaceProps) {
  const authReady = useAuthGate(isGuest);
  const [activeUnit, setActiveUnit] = useState(units[0]?.unit || 1);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(items[0]?.id || "");
  const [activeMode, setActiveMode] = useState<"theory" | "match-word" | "multiple-choice" | "speaking" | "writing" | "unit-test">("theory");
  const detailRef = useRef<HTMLElement>(null);
  const typeLabel = types.find((item) => item.id === currentType)?.label || "Teori";
  const utils = trpc.useUtils();

  const levelId = currentLevel.id as "n1" | "n2" | "n3" | "n4" | "n5";
  const typeId = currentType as "kanji" | "javi" | "grammar";

  const { data: bookmarkedIds = [] } = trpc.theory.getBookmarkedIds.useQuery(
    { level: levelId, type: typeId },
    { enabled: authReady }
  );

  const { data: unitProgressList = [] } = trpc.theory.getProgress.useQuery(
    { level: levelId, type: typeId },
    { enabled: authReady }
  );
  const { data: resume } = trpc.theory.getResume.useQuery(
    { level: levelId, type: typeId },
    { enabled: authReady && !isGuest }
  );

  const completedUnits = new Set(unitProgressList.map((p) => p.unit));
  const bookmarkedSet = new Set(bookmarkedIds);
  const didApplyResume = useRef(false);

  const toggleBookmark = trpc.theory.toggleBookmark.useMutation({
    onSuccess: () => {
      void utils.theory.getBookmarkedIds.invalidate({ level: levelId, type: typeId });
    },
  });

  const markUnitComplete = trpc.theory.markUnitComplete.useMutation({
    onSuccess: () => {
      void utils.theory.getProgress.invalidate({ level: levelId, type: typeId });
    },
  });

  const unmarkUnitComplete = trpc.theory.unmarkUnitComplete.useMutation({
    onSuccess: () => {
      void utils.theory.getProgress.invalidate({ level: levelId, type: typeId });
    },
  });
  const trackItemOpened = trpc.theory.trackItemOpened.useMutation();
  const addActiveLearningTime = trpc.theory.addActiveLearningTime.useMutation();

  useEffect(() => {
    setActiveUnit(units[0]?.unit || 1);
    setQuery("");
    setSelectedId(items[0]?.id || "");
    setActiveMode("theory");
  }, [items, units]);

  const unitItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const source = normalizedQuery ? items : items.filter((item) => item.unit === activeUnit);

    if (!normalizedQuery) return source;

    return source.filter((item) => {
      const haystack = [
        item.title,
        item.kanji,
        item.word,
        item.reading,
        item.meaning,
        item.onyomi,
        item.kunyomi,
        item.meanings?.map((meaning) => meaning.meaning).join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeUnit, items, query]);

  useEffect(() => {
    if (!unitItems.some((item) => item.id === selectedId)) {
      setSelectedId(unitItems[0]?.id || "");
    }
  }, [selectedId, unitItems]);

  const selectedItem = unitItems.find((item) => item.id === selectedId) || unitItems[0];
  const currentUnitTotal = units.find((unit) => unit.unit === activeUnit)?.total || 0;

  useEffect(() => {
    if (isGuest || didApplyResume.current || !resume?.lastItemId) return;
    if (!items.some((item) => item.id === resume.lastItemId)) return;
    didApplyResume.current = true;
    setActiveUnit(resume.unit);
    setSelectedId(resume.lastItemId);
  }, [isGuest, items, resume]);

  useEffect(() => {
    if (isGuest || !authReady || !selectedItem || activeMode !== "theory") return;
    trackItemOpened.mutate({
      itemId: selectedItem.id,
      level: levelId,
      type: typeId,
      unit: selectedItem.unit,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, authReady, isGuest, levelId, selectedItem?.id, typeId]);

  useEffect(() => {
    if (isGuest || !authReady || !selectedItem || activeMode !== "theory") return;
    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") {
        lastTick = Date.now();
        return;
      }
      const now = Date.now();
      const delta = Math.min(60, Math.max(0, Math.round((now - lastTick) / 1000)));
      lastTick = now;
      if (delta >= 10) addActiveLearningTime.mutate({ itemId: selectedItem.id, seconds: delta });
    }, 30_000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, authReady, isGuest, selectedItem?.id]);

  function selectItem(id: string) {
    setSelectedId(id);

    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  if (!authReady) return <LoadingGate />;

  return (
    <div className="min-h-screen bg-[#fffaf5] text-slate-950">
      <Navbar
        tutorContext={{
          level: currentLevel.label,
          materialType: currentType,
          unit: selectedItem ? String(selectedItem.unit) : undefined,
          itemTitle: selectedItem?.title,
        }}
      />
      <main className="mx-auto grid w-full max-w-[1500px] gap-4 px-4 pb-10 pt-20 sm:gap-6 sm:px-6 sm:pb-12 sm:pt-24 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <section className="rounded-[28px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)]">
              <span className="px-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Level</span>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {levels.map((level) => (
                  <Link
                    key={level.id}
                    href={`/theory/${level.id}/${currentType}`}
                    className={`rounded-2xl px-3 py-3 text-center text-sm font-black transition duration-200 hover:scale-[1.05] active:scale-95 cursor-pointer ${
                      level.id === currentLevel.id
                        ? "bg-[#F97316] text-white shadow-[0_12px_26px_rgba(249,115,22,0.22)]"
                        : "bg-slate-50/50 text-slate-600 hover:bg-orange-50 hover:text-[#EA580C]"
                    }`}
                  >
                    {level.label}
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)]">
              <span className="px-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Materi</span>
              <div className="mt-3 grid gap-2">
                {types.map((type) => {
                  const info = overviewFor(overview, currentLevel.levelNumber, type.id);
                  return (
                    <Link
                      key={type.id}
                      href={`/theory/${currentLevel.id}/${type.id}`}
                      className={`rounded-2xl px-4 py-3 transition duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                        type.id === currentType ? "bg-slate-950 text-white" : "bg-slate-50/50 text-slate-700 hover:bg-orange-50"
                      }`}
                    >
                      <span className="block text-sm font-black">{type.label}</span>
                      <span className="mt-1 block text-xs font-bold opacity-70">
                        {info?.units || 0} pelajaran / {info?.total || 0} item
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[28px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)]">
              <span className="px-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">Pelajaran</span>
              <div className="mt-3 max-h-[42vh] space-y-2 overflow-auto pr-1">
                {units.map((unit) => {
                  const isDone = completedUnits.has(unit.unit);
                  return (
                    <div key={unit.unit} className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveUnit(unit.unit);
                          setQuery("");
                          setActiveMode("theory");
                        }}
                        className={`flex flex-1 items-center justify-between rounded-2xl px-4 py-3 text-left transition duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer ${
                          unit.unit === activeUnit ? "bg-orange-50/70 text-[#EA580C]" : "bg-slate-50/50 text-slate-700 hover:bg-slate-100/80"
                        }`}
                      >
                        <span className="text-sm font-black">Pelajaran {unit.unit}</span>
                        <span className="rounded-full bg-white px-2 py-1 text-[10px] font-black text-slate-500">{unit.total}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={isDone ? "Tandai belum selesai" : "Tandai selesai"}
                        title={isDone ? "Tandai belum selesai" : "Tandai selesai"}
                        onClick={() => {
                          if (isDone) {
                            unmarkUnitComplete.mutate({ level: levelId, type: typeId, unit: unit.unit });
                          } else {
                            markUnitComplete.mutate({ level: levelId, type: typeId, unit: unit.unit, completedVia: "manual" });
                          }
                        }}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2] ${
                          isDone ? "bg-[#08AFA2] text-white" : "bg-slate-100 text-slate-400 hover:bg-[#08AFA2]/10 hover:text-[#08AFA2]"
                        }`}
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="sticky top-[72px] z-20 -mx-4 border-y border-orange-100/20 bg-[#fffaf5]/95 px-4 py-2 backdrop-blur-xl sm:-mx-6 sm:px-6 sm:py-3 lg:hidden">
            <div className="flex flex-wrap gap-1.5 pb-1.5 sm:gap-2 sm:pb-2">
              {levels.map((level) => (
                <Link
                  key={level.id}
                  href={`/theory/${level.id}/${currentType}`}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-black sm:px-4 sm:py-2 sm:text-xs transition duration-200 active:scale-95 ${
                    level.id === currentLevel.id ? "bg-[#F97316] text-white" : "bg-white text-slate-600 border border-orange-100/10"
                  }`}
                >
                  {level.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {types.map((type) => (
                <Link
                  key={type.id}
                  href={`/theory/${currentLevel.id}/${type.id}`}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-black sm:px-4 sm:py-2 sm:text-xs transition duration-200 active:scale-95 ${
                    type.id === currentType ? "bg-slate-950 text-white" : "bg-white text-slate-600 border border-orange-100/10"
                  }`}
                >
                  {type.label}
                </Link>
              ))}
            </div>
          </div>

          <header className="rounded-[22px] border border-orange-100/20 bg-white p-4 shadow-[0_15px_40px_-12px_rgba(127,64,15,0.04)] sm:rounded-[28px] sm:p-6">
            <div className="flex flex-col gap-4 sm:gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#F97316] sm:text-xs sm:tracking-[0.18em]">Teori JLPT</span>
                <h1 className="mt-1.5 text-xl font-black leading-tight tracking-tight text-slate-950 sm:mt-2 sm:text-4xl">
                  JLPT {currentLevel.label} / {typeLabel} / Pelajaran {activeUnit}
                </h1>
                <p className="mt-1.5 max-w-2xl text-[13px] font-bold leading-relaxed text-slate-500 sm:mt-2 sm:text-sm">
                  {currentUnitTotal} item di pelajaran ini. Gunakan pencarian untuk menemukan Kanji, kosakata, arti, atau pola grammar di level aktif.
                </p>
              </div>

              <label className="flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-orange-100/30 bg-slate-50/60 px-3 text-slate-500 sm:min-h-12 sm:gap-3 sm:rounded-2xl sm:px-4 xl:max-w-sm focus-within:border-[#F97316]/50 focus-within:ring-2 focus-within:ring-[#F97316]/5 transition-all duration-300">
                <SearchIcon />
                <input
                  aria-label="Cari materi JLPT"
                  name="theory-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari materi…"
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none placeholder:text-slate-400"
                />
              </label>
            </div>

            {/* Navigasi Latihan Bab */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:mt-6 sm:pt-6">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {[
                  { id: "theory", label: "Materi" },
                  { id: "match-word", label: "Definisi" },
                  { id: "multiple-choice", label: "Pilihan Ganda" },
                  { id: "speaking", label: "Berbicara" },
                  { id: "writing", label: "Menulis", hidden: currentType !== "kanji" },
                ].map((item) => {
                  if (item.hidden) return null;
                  const active = activeMode === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveMode(item.id as any);
                        setQuery("");
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-black transition duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer ${
                        active
                          ? "bg-[#08AFA2] text-white shadow-[0_12px_26px_rgba(8,175,162,0.22)]"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <Link
                  href={`/theory/${currentLevel.id}/${currentType}/flashcard?unit=${activeUnit}`}
                  className="rounded-full px-4 py-2 text-xs font-black transition duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer bg-slate-50 text-slate-600 hover:bg-slate-100 inline-flex items-center gap-1.5"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                    <rect x="2" y="5" width="20" height="14" rx="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14" />
                  </svg>
                  Flashcard
                </Link>
              </div>

              <button
                onClick={() => {
                  setActiveMode("unit-test");
                  setQuery("");
                }}
                className={`rounded-full px-5 py-2 text-xs font-black transition duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer ${
                  activeMode === "unit-test"
                    ? "bg-[#F97316] text-white shadow-[0_12px_26px_rgba(249,115,22,0.22)]"
                    : "bg-orange-50 text-[#EA580C] hover:bg-orange-100"
                }`}
              >
                Tes Bab
              </button>
            </div>
          </header>

          {isGuest && (
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-xs font-bold text-slate-700 leading-relaxed">
                <span className="font-black text-[#F97316]">Mode Percobaan</span> — Menampilkan 5 materi pertama saja.{" "}
                <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk akses penuh.
              </p>
            </div>
          )}

          <div className="mt-3 lg:hidden">
            <label className="flex items-center gap-3 rounded-2xl border border-orange-100/20 bg-white px-3 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <span className="shrink-0 text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">Pelajaran</span>
              <select
                aria-label="Pilih pelajaran teori JLPT"
                value={activeUnit}
                onChange={(event) => {
                  setActiveUnit(Number(event.target.value));
                  setQuery("");
                  setActiveMode("theory");
                }}
                className="min-h-9 flex-1 rounded-xl bg-orange-50 px-3 text-sm font-black text-[#EA580C] outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                {units.map((unit) => (
                  <option key={unit.unit} value={unit.unit}>
                    Pelajaran {unit.unit} ({unit.total} item)
                  </option>
                ))}
              </select>
            </label>
          </div>

          {activeMode === "theory" ? (
            <div className="theory-study-grid mt-4 sm:mt-6">
              <section data-theory-list className="theory-study-list min-w-0">
                <div className="mb-2 flex items-center justify-between sm:mb-3">
                  <h2 className="text-xs font-black uppercase tracking-[0.14em] text-slate-500 sm:text-sm">
                    {query ? `${unitItems.length} hasil` : "Daftar materi"}
                  </h2>
                  {query && (
                    <button
                      type="button"
                      aria-label="Bersihkan pencarian materi"
                      onClick={() => setQuery("")}
                      className="rounded-full px-2 py-1 text-xs font-black text-[#F97316] transition hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                    >
                      Bersihkan
                    </button>
                  )}
                </div>
                <div className={`theory-item-grid grid gap-2 sm:gap-3 ${currentType === "kanji" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1"}`}>
                  {unitItems.map((item) => (
                    <ItemButton
                      key={item.id}
                      item={item}
                      active={selectedItem?.id === item.id}
                      onClick={() => selectItem(item.id)}
                    />
                  ))}
                </div>
              </section>

              <section data-theory-detail ref={detailRef} className="theory-study-detail scroll-mt-24 min-w-0">
                {selectedItem && currentType === "kanji" && <KanjiDetail item={selectedItem} />}
                {selectedItem && currentType === "javi" && <VocabularyDetail item={selectedItem} />}
                {selectedItem && currentType === "grammar" && <GrammarDetail item={selectedItem} />}
                {!selectedItem && <EmptyTheoryState />}
                {selectedItem && (
                  <div className="mt-4 flex items-center justify-between sm:mt-5">
                    <Link
                      href={`/theory/${currentLevel.id}/${currentType}`}
                      className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[#F97316]"
                    >
                      Tetap di {currentLevel.label} {typeLabel}
                      <ArrowIcon />
                    </Link>
                    <button
                      type="button"
                      aria-label={bookmarkedSet.has(selectedItem.id) ? "Hapus bookmark" : "Simpan bookmark"}
                      title={bookmarkedSet.has(selectedItem.id) ? "Hapus bookmark" : "Simpan bookmark"}
                      onClick={() => toggleBookmark.mutate({ itemId: selectedItem.id })}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-black transition duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        bookmarkedSet.has(selectedItem.id)
                          ? "bg-orange-50 text-[#F97316]"
                          : "bg-slate-50 text-slate-500 hover:bg-orange-50 hover:text-[#F97316]"
                      }`}
                    >
                      <svg className="h-4 w-4" fill={bookmarkedSet.has(selectedItem.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      {bookmarkedSet.has(selectedItem.id) ? "Tersimpan" : "Simpan"}
                    </button>
                  </div>
                )}
              </section>
            </div>
          ) : (
            <div className="mt-4 sm:mt-6">
              <TheoryGames
                level={levelId}
                unitItems={items.filter((item) => item.unit === activeUnit)}
                allTypeItems={items}
                currentType={currentType}
                unit={activeUnit}
                levelLabel={currentLevel.label}
                onBack={() => setActiveMode("theory")}
                initialMode={activeMode as any}
                onUnitTestComplete={(passed) => {
                  if (passed) {
                    markUnitComplete.mutate({ level: levelId, type: typeId, unit: activeUnit, completedVia: "unit_test" });
                  }
                }}
              />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
