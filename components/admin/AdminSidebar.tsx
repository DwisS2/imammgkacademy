"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";

type IconName =
  | "activity"
  | "archive"
  | "book"
  | "cards"
  | "chevron"
  | "dashboard"
  | "database"
  | "file"
  | "history"
  | "key"
  | "layers"
  | "logout"
  | "message"
  | "package"
  | "people"
  | "settings"
  | "site"
  | "target"
  | "video";

type NavItem = {
  label: string;
  href?: string;
  icon: IconName;
  badge?: string;
  badgeKey?: "videoComments";
  disabled?: boolean;
  activeRoutes?: RouteMatchConfig;
};

export type RouteMatchConfig = {
  exact?: string[];
  prefixes?: string[];
  matcher?: (pathname: string) => boolean;
};

const videoNonCmsSegments = new Set(["dashboard", "komentar", "monitoring-siswa", "analitik-video", "analitik-playlist"]);
const kokushiNonCmsSegments = new Set(["monitoring"]);
const flashcardNonCmsSegments = new Set(["monitoring"]);
const theoryNonCmsSegments = new Set(["monitoring"]);

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

function isPrefixRoute(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isVideoCmsRoute(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  if (normalizedPath === "/admin/video") return true;
  if (!isPrefixRoute(normalizedPath, "/admin/video")) return false;

  const segments = normalizedPath.split("/").filter(Boolean);
  const videoChildSegment = segments[2];
  if (!videoChildSegment || videoNonCmsSegments.has(videoChildSegment)) return false;

  return segments.length <= 4;
}

function isKokushiCmsRoute(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  if (normalizedPath === "/admin/kokushi-navi") return true;
  if (!isPrefixRoute(normalizedPath, "/admin/kokushi-navi")) return false;

  const segments = normalizedPath.split("/").filter(Boolean);
  const childSegment = segments[2];
  if (!childSegment || kokushiNonCmsSegments.has(childSegment)) return false;

  return segments.length <= 3;
}

function isFlashcardCmsRoute(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  if (normalizedPath === "/admin/flashcards") return true;
  if (!isPrefixRoute(normalizedPath, "/admin/flashcards")) return false;

  const segments = normalizedPath.split("/").filter(Boolean);
  const childSegment = segments[2];
  if (!childSegment || flashcardNonCmsSegments.has(childSegment)) return false;

  return segments.length <= 5;
}

function isTheoryCmsRoute(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  if (normalizedPath === "/admin/theory") return true;
  if (!isPrefixRoute(normalizedPath, "/admin/theory")) return false;

  const segments = normalizedPath.split("/").filter(Boolean);
  const childSegment = segments[2];
  if (!childSegment || theoryNonCmsSegments.has(childSegment)) return false;

  return segments.length <= 3;
}

export const videoAdminActiveRoutes = {
  dashboard: { exact: ["/admin/video/dashboard"] },
  manage: { matcher: isVideoCmsRoute },
  comments: { exact: ["/admin/video/komentar"], prefixes: ["/admin/video/komentar"] },
  monitoring: { exact: ["/admin/video/monitoring-siswa"], prefixes: ["/admin/video/monitoring-siswa"] },
  analyticVideo: { exact: ["/admin/video/analitik-video"], prefixes: ["/admin/video/analitik-video"] },
  analyticPlaylist: { exact: ["/admin/video/analitik-playlist"], prefixes: ["/admin/video/analitik-playlist"] },
} satisfies Record<string, RouteMatchConfig>;

export const kokushiAdminActiveRoutes = {
  manage: { matcher: isKokushiCmsRoute },
  monitoring: { exact: ["/admin/kokushi-navi/monitoring"], prefixes: ["/admin/kokushi-navi/monitoring"] },
} satisfies Record<string, RouteMatchConfig>;

export const flashcardAdminActiveRoutes = {
  manage: { matcher: isFlashcardCmsRoute },
  monitoring: { exact: ["/admin/flashcards/monitoring"], prefixes: ["/admin/flashcards/monitoring"] },
} satisfies Record<string, RouteMatchConfig>;

export const theoryAdminActiveRoutes = {
  manage: { matcher: isTheoryCmsRoute },
  monitoring: { exact: ["/admin/theory/monitoring"], prefixes: ["/admin/theory/monitoring"] },
} satisfies Record<string, RouteMatchConfig>;

export const jlptAdminActiveRoutes = {
  exams: { exact: ["/admin/jlpt-exams"], prefixes: ["/admin/jlpt-exams"] },
  monitoring: { exact: ["/admin/jlpt/monitoring-siswa"], prefixes: ["/admin/jlpt/monitoring-siswa"] },
  history: { exact: ["/admin/jlpt/riwayat-pengerjaan"], prefixes: ["/admin/jlpt/riwayat-pengerjaan"] },
} satisfies Record<string, RouteMatchConfig>;

export const kaigoAdminActiveRoutes = {
  globalDashboard: { exact: ["/admin"] },
  tryoutDashboard: { exact: ["/admin/kaigofukushi/dashboard"] },
  monitoring: { exact: ["/admin/kaigofukushi/monitoring-siswa"], prefixes: ["/admin/kaigofukushi/monitoring-siswa"] },
  history: { exact: ["/admin/kaigofukushi/riwayat-pengerjaan"], prefixes: ["/admin/kaigofukushi/riwayat-pengerjaan"] },
  questionBank: { exact: ["/admin/kaigofukushi"] },
  examPackages: { exact: ["/admin/kaigofukushi/paket-ujian"] },
  subjects: { exact: ["/admin/kaigofukushi/bidang"] },
  units: { exact: ["/admin/kaigofukushi/bab"], prefixes: ["/admin/kaigofukushi/bab"] },
  mogiDashboard: { exact: ["/admin/kaigofukushi/mogi/dashboard"] },
  mogiExamList: {
    exact: ["/admin/kaigofukushi/mogi/daftar-ujian", "/admin/mogi"],
    prefixes: ["/admin/kaigofukushi/mogi/ujian"],
  },
  mogiQuestionBank: { exact: ["/admin/kaigofukushi/mogi/bank-soal"] },
  mogiMonitoring: { exact: ["/admin/kaigofukushi/mogi/monitoring-siswa"], prefixes: ["/admin/kaigofukushi/mogi/monitoring-siswa"] },
  mogiHistory: { exact: ["/admin/kaigofukushi/mogi/riwayat-pengerjaan"], prefixes: ["/admin/kaigofukushi/mogi/riwayat-pengerjaan"] },
} satisfies Record<string, RouteMatchConfig>;

export function isRouteActive(pathname: string, routes: RouteMatchConfig) {
  const normalizedPath = normalizePath(pathname);
  if (routes.exact?.map(normalizePath).includes(normalizedPath)) return true;
  if (routes.prefixes?.some((prefix) => isPrefixRoute(normalizedPath, normalizePath(prefix)))) return true;
  return routes.matcher?.(normalizedPath) ?? false;
}

export function isActivePath(pathname: string, href?: string, activeRoutes?: RouteMatchConfig) {
  if (!href) return false;
  const normalizedPath = normalizePath(pathname);
  const normalizedHref = normalizePath(href);
  if (activeRoutes) return isRouteActive(normalizedPath, activeRoutes);
  if (normalizedPath === "/admin/mogi" && normalizedHref === "/admin/kaigofukushi/mogi/daftar-ujian") return true;
  if (isPrefixRoute(normalizedPath, "/admin/kaigofukushi/mogi/ujian") && normalizedHref === "/admin/kaigofukushi/mogi/daftar-ujian") return true;
  if (normalizedHref === "/admin" || normalizedHref === "/admin/kaigofukushi") return normalizedPath === normalizedHref;
  return isPrefixRoute(normalizedPath, normalizedHref);
}

type NavGroup = {
  title: string;
  description?: string;
  items: NavItem[];
};

type NavSection = {
  id: string;
  title: string;
  eyebrow: string;
  groups: NavGroup[];
};

type SessionUserWithRole = {
  role?: string | null;
};

const dashboardItem: NavItem = {
  href: "/admin",
  label: "Dashboard",
  icon: "dashboard",
  activeRoutes: kaigoAdminActiveRoutes.globalDashboard,
};

const navSections: NavSection[] = [
  {
    id: "kaigo",
    title: "Kaigo Fukushi",
    eyebrow: "Tryout & monitoring",
    groups: [
      {
        title: "Aktivitas belajar",
        description: "Pantau progres, sesi, dan penugasan siswa.",
        items: [
          { href: "/admin/kaigofukushi/dashboard", label: "Dashboard Tryout", icon: "dashboard", activeRoutes: kaigoAdminActiveRoutes.tryoutDashboard },
          { href: "/admin/kaigofukushi/monitoring-siswa", label: "Monitoring Siswa", icon: "people", activeRoutes: kaigoAdminActiveRoutes.monitoring },
          { href: "/admin/kaigofukushi/riwayat-pengerjaan", label: "Riwayat Pengerjaan", icon: "history", activeRoutes: kaigoAdminActiveRoutes.history },
          // { href: "/admin/kaigofukushi/penugasan", label: "Penugasan", icon: "target" },
        ],
      },
      {
        title: "Konten tryout",
        description: "Kelola soal, paket tahun, dan bidang ujian.",
        items: [
          { href: "/admin/kaigofukushi", label: "Bank Soal", icon: "database", activeRoutes: kaigoAdminActiveRoutes.questionBank },
          { href: "/admin/kaigofukushi/paket-ujian", label: "Paket Ujian", icon: "package", activeRoutes: kaigoAdminActiveRoutes.examPackages },
          { href: "/admin/kaigofukushi/bidang", label: "Bidang", icon: "layers", activeRoutes: kaigoAdminActiveRoutes.subjects },
          { href: "/admin/kaigofukushi/bab", label: "Bab (単元)", icon: "archive", activeRoutes: kaigoAdminActiveRoutes.units },
        ],
      },
      {
        title: "MOGI Tryout",
        description: "模擬試験 Kaigo Fukushi, terpisah dari JLPT.",
        items: [
          { href: "/admin/kaigofukushi/mogi/dashboard", label: "Dashboard MOGI", icon: "dashboard", activeRoutes: kaigoAdminActiveRoutes.mogiDashboard },
          { href: "/admin/kaigofukushi/mogi/daftar-ujian", label: "Daftar Ujian", icon: "package", activeRoutes: kaigoAdminActiveRoutes.mogiExamList },
          { href: "/admin/kaigofukushi/mogi/bank-soal", label: "Bank Soal MOGI", icon: "database", activeRoutes: kaigoAdminActiveRoutes.mogiQuestionBank },
          { href: "/admin/kaigofukushi/mogi/monitoring-siswa", label: "Monitoring Siswa MOGI", icon: "people", activeRoutes: kaigoAdminActiveRoutes.mogiMonitoring },
          { href: "/admin/kaigofukushi/mogi/riwayat-pengerjaan", label: "Riwayat MOGI", icon: "history", activeRoutes: kaigoAdminActiveRoutes.mogiHistory },
        ],
      },
    ],
  },
  {
    id: "jlpt",
    title: "JLPT",
    eyebrow: "Ujian & latihan",
    groups: [
      {
        title: "Ujian",
        description: "Pisahkan bank soal JLPT dari monitoring Kaigo.",
        items: [
          { href: "/admin/jlpt-exams", label: "Paket Ujian JLPT", icon: "package", activeRoutes: jlptAdminActiveRoutes.exams },
          // { href: "/admin/jlpt", label: "Bank Soal JLPT", icon: "database" },
        ],
      },
      {
        title: "Monitoring",
        items: [
          { href: "/admin/jlpt/monitoring-siswa", label: "Monitoring Siswa", icon: "people", activeRoutes: jlptAdminActiveRoutes.monitoring },
          { href: "/admin/jlpt/riwayat-pengerjaan", label: "Riwayat Pengerjaan", icon: "history", activeRoutes: jlptAdminActiveRoutes.history },
        ],
      },
    ],
  },
  {
    id: "learning",
    title: "Materi Belajar",
    eyebrow: "Konten pendukung",
    groups: [
      {
        title: "Video Belajar",
        description: "Pisahkan CMS video dari monitoring dan analitik siswa.",
        items: [
          {
            href: "/admin/video/dashboard",
            label: "Dashboard Video",
            icon: "dashboard",
            activeRoutes: videoAdminActiveRoutes.dashboard,
          },
          {
            href: "/admin/video",
            label: "Kelola Video",
            icon: "video",
            activeRoutes: videoAdminActiveRoutes.manage,
          },
          {
            href: "/admin/video/komentar",
            label: "Komentar",
            icon: "message",
            badgeKey: "videoComments",
            activeRoutes: videoAdminActiveRoutes.comments,
          },
          {
            href: "/admin/video/monitoring-siswa",
            label: "Monitoring Siswa",
            icon: "people",
            activeRoutes: videoAdminActiveRoutes.monitoring,
          },
          {
            href: "/admin/video/analitik-video",
            label: "Analitik Video",
            icon: "activity",
            activeRoutes: videoAdminActiveRoutes.analyticVideo,
          },
          {
            href: "/admin/video/analitik-playlist",
            label: "Analitik Playlist",
            icon: "layers",
            activeRoutes: videoAdminActiveRoutes.analyticPlaylist,
          },
        ],
      },
      {
        title: "Materi PDF",
        description: "Kelola dokumen dan pantau progres baca siswa.",
        items: [
          {
            href: "/admin/kokushi-navi",
            label: "Kelola Materi",
            icon: "file",
            activeRoutes: kokushiAdminActiveRoutes.manage,
          },
          {
            href: "/admin/kokushi-navi/monitoring",
            label: "Monitoring PDF",
            icon: "people",
            activeRoutes: kokushiAdminActiveRoutes.monitoring,
          },
        ],
      },
      {
        title: "Flashcard",
        description: "Kelola set dan pantau mastery siswa.",
        items: [
          {
            href: "/admin/flashcards",
            label: "Kelola Flashcard",
            icon: "cards",
            activeRoutes: flashcardAdminActiveRoutes.manage,
          },
          {
            href: "/admin/flashcards/monitoring",
            label: "Monitoring Flashcard",
            icon: "people",
            activeRoutes: flashcardAdminActiveRoutes.monitoring,
          },
        ],
      },
      {
        title: "Materi Teori",
        description: "Kelola materi JLPT dan pantau progres belajar siswa.",
        items: [
          { href: "/admin/theory", label: "Kelola Materi", icon: "book", activeRoutes: theoryAdminActiveRoutes.manage },
          { href: "/admin/theory/monitoring", label: "Monitoring Teori", icon: "people", activeRoutes: theoryAdminActiveRoutes.monitoring },
        ],
      },
    ],
  },
  {
    id: "management",
    title: "Manajemen",
    eyebrow: "Akses & operasional",
    groups: [
      {
        title: "Pengguna",
        items: [
          { href: "/admin/users", label: "Siswa", icon: "people" },
          { href: "/admin/ai", label: "AI Operations", icon: "activity" },
          // { label: "Pengajar", icon: "people", badge: "Segera", disabled: true },
          // { label: "Role & Permission", icon: "settings", badge: "Segera", disabled: true },
        ],
      },
    ],
  },
];

function getDefaultOpenSections(pathname: string) {
  const activeSection = navSections.find((section) =>
    section.groups.some((group) => group.items.some((item) => isActivePath(pathname, item.href, item.activeRoutes))),
  );

  return new Set([activeSection?.id ?? "kaigo"]);
}

function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    activity: (
      <>
        <path d="M4 13h4l2-6 4 12 2-6h4" />
        <path d="M3 21h18" />
      </>
    ),
    archive: (
      <>
        <path d="M4 7h16" />
        <path d="M6 7v12h12V7" />
        <path d="M9 11h6" />
        <path d="M7 3h10l1 4H6z" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" />
        <path d="M4 5.5v16" />
        <path d="M8 8h8" />
        <path d="M8 12h6" />
      </>
    ),
    cards: (
      <>
        <rect x="4" y="7" width="14" height="11" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2" />
        <path d="M8 11h6" />
      </>
    ),
    chevron: <path d="m9 6 6 6-6 6" />,
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <path d="M14 3v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </>
    ),
    history: (
      <>
        <path d="M4 12a8 8 0 1 0 2.3-5.7" />
        <path d="M4 4v6h6" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    key: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 8-8" />
        <path d="m15 8 3 3" />
        <path d="m17 6 2 2" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </>
    ),
    logout: (
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
      </>
    ),
    message: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </>
    ),
    package: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M4 7.5 12 12l8-4.5" />
        <path d="M12 12v9" />
      </>
    ),
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
        <path d="M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7A2 2 0 1 1 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </>
    ),
    site: (
      <>
        <path d="M14 3h7v7" />
        <path d="M21 3 10 14" />
        <path d="M12 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3" />
        <path d="M12 19v3" />
        <path d="M2 12h3" />
        <path d="M19 12h3" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function AdminMark() {
  return (
    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-[#0F172A] shadow-sm">
      <Image
        src="/images/mascot/headrobot.png"
        alt=""
        fill
        sizes="36px"
        className="object-contain p-0.5"
        aria-hidden="true"
      />
    </div>
  );
}

function NavLink({
  item,
  isActive,
  onNavigate,
}: {
  item: NavItem;
  isActive: boolean;
  onNavigate?: () => void;
}) {
  const content = (
    <>
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
          isActive
            ? "border-orange-200 bg-white text-[#F97316]"
            : "border-transparent bg-slate-50 text-slate-500 group-hover:bg-white group-hover:text-slate-800"
        }`}
      >
        <Icon name={item.icon} />
      </span>
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.badge ? (
        <span
          aria-label={`${item.badge} komentar video belum dibalas`}
          className="rounded-full bg-orange-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-[#C2410C]"
        >
          {item.badge}
        </span>
      ) : null}
    </>
  );

  if (item.disabled || !item.href) {
    return (
      <button
        type="button"
        disabled
        className="group flex w-full cursor-not-allowed items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-extrabold text-slate-400 opacity-75"
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "true" : "false"}
      href={item.href}
      onClick={onNavigate}
      className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-extrabold transition-colors ${
        isActive
          ? "bg-[#FFF7ED] text-[#C2410C] ring-1 ring-orange-100"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
      }`}
    >
      {content}
    </Link>
  );
}

function SidebarContent({
  pathname,
  onNavigate,
  videoCommentBadge,
}: {
  pathname: string;
  onNavigate?: () => void;
  videoCommentBadge?: number;
}) {
  const [openSections, setOpenSections] = useState(() => getDefaultOpenSections(pathname));

  function toggleSection(sectionId: string) {
    setOpenSections((current) => {
      const next = new Set(current);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }

  return (
    <nav aria-label="Navigasi admin" className="space-y-2">
      {/* <div className="px-2 pb-2">
        <NavLink item={dashboardItem} isActive={isActivePath(pathname, dashboardItem.href, dashboardItem.activeRoutes)} onNavigate={onNavigate} />
      </div> */}

      {navSections.map((section) => {
        const hasActiveItem =
          section.groups.some((group) => group.items.some((item) => isActivePath(pathname, item.href, item.activeRoutes)));
        const isOpen = openSections.has(section.id);

        return (
          <section key={section.id} className="rounded-2xl border border-slate-100 bg-white/70 p-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleSection(section.id)}
              className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
            >
              <span
                className={`h-2 w-2 rounded-full ${hasActiveItem ? "bg-[#F97316]" : "bg-slate-300"}`}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-black uppercase tracking-[0.18em] text-slate-900">
                  {section.title}
                </span>
                <span className="block truncate text-[10px] font-semibold text-slate-400">{section.eyebrow}</span>
              </span>
              <Icon
                name="chevron"
                className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? "rotate-90" : ""}`}
              />
            </button>

            {isOpen ? (
              <div className="mt-2 space-y-3">
                {section.groups.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <div className="px-2.5">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{group.title}</p>
                      {group.description ? (
                        <p className="mt-0.5 text-[10px] font-medium leading-4 text-slate-400">{group.description}</p>
                      ) : null}
                    </div>
                    <div className="space-y-1">
                      {group.items.map((item) => (
                        <NavLink
                          key={`${section.id}-${group.title}-${item.label}`}
                          item={
                            item.badgeKey === "videoComments" && videoCommentBadge
                              ? { ...item, badge: String(videoCommentBadge) }
                              : item
                          }
                          isActive={isActivePath(pathname, item.href, item.activeRoutes)}
                          onNavigate={onNavigate}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </nav>
  );
}

function UserFooter({ compact = false }: { compact?: boolean }) {
  const { data: session, status } = useSession();
  const userRole = (session?.user as SessionUserWithRole | undefined)?.role || "Administrator";
  const userInitial = session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "A";

  if (status === "loading") {
    return (
      <div className="flex h-12 items-center justify-center rounded-xl bg-slate-50">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Memuat profil...</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-50 p-2">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-black text-[#F97316]">
          {userInitial}
        </div>
        <div className="min-w-0 flex-1">
          <span className="block truncate text-xs font-extrabold text-slate-900">{session?.user?.name || "Admin"}</span>
          <span className="block truncate text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
            {userRole}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Link
            aria-label="Ganti password"
            href="/ganti-password"
            title="Ganti Password"
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white hover:text-[#F97316]"
          >
            <Icon name="key" />
          </Link>
          <button
            aria-label="Keluar panel admin"
            title="Keluar Panel"
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white hover:text-rose-600"
          >
            <Icon name="logout" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: commentBadge } = trpc.adminVideo.commentBadge.useQuery(undefined, {
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
  const videoCommentBadge = commentBadge?.unanswered ?? 0;

  return (
    <>
      <header className="z-50 flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-4 py-3 shadow-sm lg:hidden">
        <div className="flex items-center gap-3">
          <AdminMark />
          <div className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">
              KaigoLearn
            </span>
            <span className="block truncate text-sm font-black text-slate-900">Admin Portal</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            aria-label="Buka situs utama"
            href="/"
            className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#F97316]"
          >
            <Icon name="site" />
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100"
            aria-expanded={isMobileMenuOpen}
            aria-label="Buka navigasi admin"
          >
            <span className="sr-only">Menu</span>
            <span className="flex h-4 w-4 flex-col justify-between" aria-hidden="true">
              <span className={`h-0.5 rounded bg-current transition-transform ${isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-0.5 rounded bg-current transition-opacity ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 rounded bg-current transition-transform ${isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <div className="z-40 max-h-[calc(100vh-65px)] overflow-y-auto border-b border-slate-100 bg-[#FFFDF8] px-3 py-3 shadow-md lg:hidden">
          <SidebarContent
            pathname={pathname}
            onNavigate={() => setIsMobileMenuOpen(false)}
            videoCommentBadge={videoCommentBadge}
          />
          <div className="mt-3">
            <UserFooter compact />
          </div>
        </div>
      ) : null}

      <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-100 bg-[#FFFDF8] text-slate-800 shadow-sm lg:flex">
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex min-w-0 items-center gap-3">
            <AdminMark />
            <div className="min-w-0">
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">
                KaigoLearn
              </span>
              <span className="block truncate text-sm font-black tracking-tight text-slate-950">Admin Portal</span>
            </div>
          </div>
          <Link
            aria-label="Buka situs utama"
            href="/"
            title="Buka situs utama"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-slate-500 ring-1 ring-slate-100 transition-colors hover:text-[#F97316]"
          >
            <Icon name="site" />
          </Link>
        </div>

        <div className="mx-5 h-px bg-slate-100" />

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
          <SidebarContent pathname={pathname} videoCommentBadge={videoCommentBadge} />
        </div>

        <div className="border-t border-slate-100 p-4">
          <UserFooter />
        </div>
      </aside>
    </>
  );
}
