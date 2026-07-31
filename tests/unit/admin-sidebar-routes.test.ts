import test from "node:test";
import assert from "node:assert/strict";
import {
  flashcardAdminActiveRoutes,
  isActivePath,
  jlptAdminActiveRoutes,
  kaigoAdminActiveRoutes,
  kokushiAdminActiveRoutes,
  theoryAdminActiveRoutes,
  videoAdminActiveRoutes,
  type RouteMatchConfig,
} from "@/components/admin/AdminSidebar";

function activeVideoLabels(pathname: string) {
  const items: Array<[string, string, RouteMatchConfig]> = [
    ["Dashboard Video", "/admin/video/dashboard", videoAdminActiveRoutes.dashboard],
    ["Kelola Video", "/admin/video", videoAdminActiveRoutes.manage],
    ["Komentar", "/admin/video/komentar", videoAdminActiveRoutes.comments],
    ["Monitoring Siswa", "/admin/video/monitoring-siswa", videoAdminActiveRoutes.monitoring],
    ["Analitik Video", "/admin/video/analitik-video", videoAdminActiveRoutes.analyticVideo],
    ["Analitik Playlist", "/admin/video/analitik-playlist", videoAdminActiveRoutes.analyticPlaylist],
  ];

  return items.filter(([, href, routes]) => isActivePath(pathname, href, routes)).map(([label]) => label);
}

function activeKaigoLabels(pathname: string) {
  const items: Array<[string, string, RouteMatchConfig]> = [
    ["Dashboard", "/admin", kaigoAdminActiveRoutes.globalDashboard],
    ["Dashboard Tryout", "/admin/kaigofukushi/dashboard", kaigoAdminActiveRoutes.tryoutDashboard],
    ["Monitoring Siswa", "/admin/kaigofukushi/monitoring-siswa", kaigoAdminActiveRoutes.monitoring],
    ["Riwayat Pengerjaan", "/admin/kaigofukushi/riwayat-pengerjaan", kaigoAdminActiveRoutes.history],
    ["Bank Soal", "/admin/kaigofukushi", kaigoAdminActiveRoutes.questionBank],
    ["Paket Ujian", "/admin/kaigofukushi/paket-ujian", kaigoAdminActiveRoutes.examPackages],
    ["Bidang", "/admin/kaigofukushi/bidang", kaigoAdminActiveRoutes.subjects],
    ["Dashboard MOGI", "/admin/kaigofukushi/mogi/dashboard", kaigoAdminActiveRoutes.mogiDashboard],
    ["Daftar Ujian", "/admin/kaigofukushi/mogi/daftar-ujian", kaigoAdminActiveRoutes.mogiExamList],
    ["Bank Soal MOGI", "/admin/kaigofukushi/mogi/bank-soal", kaigoAdminActiveRoutes.mogiQuestionBank],
    ["Monitoring Siswa MOGI", "/admin/kaigofukushi/mogi/monitoring-siswa", kaigoAdminActiveRoutes.mogiMonitoring],
    ["Riwayat MOGI", "/admin/kaigofukushi/mogi/riwayat-pengerjaan", kaigoAdminActiveRoutes.mogiHistory],
  ];

  return items.filter(([, href, routes]) => isActivePath(pathname, href, routes)).map(([label]) => label);
}

function activeKokushiLabels(pathname: string) {
  const items: Array<[string, string, RouteMatchConfig]> = [
    ["Kelola Materi", "/admin/kokushi-navi", kokushiAdminActiveRoutes.manage],
    ["Monitoring PDF", "/admin/kokushi-navi/monitoring", kokushiAdminActiveRoutes.monitoring],
  ];

  return items.filter(([, href, routes]) => isActivePath(pathname, href, routes)).map(([label]) => label);
}

function activeFlashcardLabels(pathname: string) {
  const items: Array<[string, string, RouteMatchConfig]> = [
    ["Kelola Flashcard", "/admin/flashcards", flashcardAdminActiveRoutes.manage],
    ["Monitoring Flashcard", "/admin/flashcards/monitoring", flashcardAdminActiveRoutes.monitoring],
  ];

  return items.filter(([, href, routes]) => isActivePath(pathname, href, routes)).map(([label]) => label);
}

function activeTheoryLabels(pathname: string) {
  const items: Array<[string, string, RouteMatchConfig]> = [
    ["Kelola Materi", "/admin/theory", theoryAdminActiveRoutes.manage],
    ["Monitoring Teori", "/admin/theory/monitoring", theoryAdminActiveRoutes.monitoring],
  ];

  return items.filter(([, href, routes]) => isActivePath(pathname, href, routes)).map(([label]) => label);
}

test("video admin sidebar owns each video route with a single active item", () => {
  assert.deepEqual(activeVideoLabels("/admin/video"), ["Kelola Video"]);
  assert.deepEqual(activeVideoLabels("/admin/video/a1b2c3d4-0001-4000-8000-000000000001"), ["Kelola Video"]);
  assert.deepEqual(activeVideoLabels("/admin/video/a1b2c3d4-0001-4000-8000-000000000001/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f"), ["Kelola Video"]);
  assert.deepEqual(activeVideoLabels("/admin/video/dashboard"), ["Dashboard Video"]);
  assert.deepEqual(activeVideoLabels("/admin/video/komentar"), ["Komentar"]);
  assert.deepEqual(activeVideoLabels("/admin/video/monitoring-siswa"), ["Monitoring Siswa"]);
  assert.deepEqual(activeVideoLabels("/admin/video/monitoring-siswa/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring Siswa"]);
  assert.deepEqual(activeVideoLabels("/admin/video/analitik-video"), ["Analitik Video"]);
  assert.deepEqual(activeVideoLabels("/admin/video/analitik-playlist"), ["Analitik Playlist"]);
});

test("kaigo admin sidebar separates global dashboard, tryout dashboard, and MOGI dashboard", () => {
  assert.deepEqual(activeKaigoLabels("/admin"), ["Dashboard"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/dashboard"), ["Dashboard Tryout"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/dashboard/"), ["Dashboard Tryout"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/monitoring-siswa"), ["Monitoring Siswa"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/monitoring-siswa/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring Siswa"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/riwayat-pengerjaan"), ["Riwayat Pengerjaan"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/riwayat-pengerjaan/attempt-1"), ["Riwayat Pengerjaan"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi"), ["Bank Soal"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/paket-ujian"), ["Paket Ujian"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/bidang"), ["Bidang"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/dashboard"), ["Dashboard MOGI"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/daftar-ujian"), ["Daftar Ujian"]);
  assert.deepEqual(activeKaigoLabels("/admin/mogi"), ["Daftar Ujian"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/ujian/exam-1"), ["Daftar Ujian"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/bank-soal"), ["Bank Soal MOGI"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/monitoring-siswa"), ["Monitoring Siswa MOGI"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/monitoring-siswa/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring Siswa MOGI"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/riwayat-pengerjaan"), ["Riwayat MOGI"]);
  assert.deepEqual(activeKaigoLabels("/admin/kaigofukushi/mogi/riwayat-pengerjaan/attempt-1"), ["Riwayat MOGI"]);
});

test("legacy MOGI active route aliases remain intact", () => {
  assert.equal(isActivePath("/admin/mogi", "/admin/kaigofukushi/mogi/daftar-ujian"), true);
  assert.equal(isActivePath("/admin/kaigofukushi/mogi/ujian/123", "/admin/kaigofukushi/mogi/daftar-ujian"), true);
  assert.equal(isActivePath("/admin/kaigofukushi/mogi/bank-soal", "/admin/kaigofukushi/mogi/daftar-ujian"), false);
});

test("kokushi pdf admin sidebar separates manage and monitoring routes", () => {
  assert.deepEqual(activeKokushiLabels("/admin/kokushi-navi"), ["Kelola Materi"]);
  assert.deepEqual(activeKokushiLabels("/admin/kokushi-navi/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f"), ["Kelola Materi"]);
  assert.deepEqual(activeKokushiLabels("/admin/kokushi-navi/monitoring"), ["Monitoring PDF"]);
  assert.deepEqual(activeKokushiLabels("/admin/kokushi-navi/monitoring/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring PDF"]);
});

test("flashcard admin sidebar separates manage and monitoring routes", () => {
  assert.deepEqual(activeFlashcardLabels("/admin/flashcards"), ["Kelola Flashcard"]);
  assert.deepEqual(activeFlashcardLabels("/admin/flashcards/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f"), ["Kelola Flashcard"]);
  assert.deepEqual(activeFlashcardLabels("/admin/flashcards/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f/1d35252b-4e58-43ad-9dc8-6f09f9b60f1f/edit"), ["Kelola Flashcard"]);
  assert.deepEqual(activeFlashcardLabels("/admin/flashcards/monitoring"), ["Monitoring Flashcard"]);
  assert.deepEqual(activeFlashcardLabels("/admin/flashcards/monitoring/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring Flashcard"]);
});

test("theory admin sidebar separates manage and monitoring routes", () => {
  assert.deepEqual(activeTheoryLabels("/admin/theory"), ["Kelola Materi"]);
  assert.deepEqual(activeTheoryLabels("/admin/theory/custom-kanji-n5-u1"), ["Kelola Materi"]);
  assert.deepEqual(activeTheoryLabels("/admin/theory/monitoring"), ["Monitoring Teori"]);
  assert.deepEqual(activeTheoryLabels("/admin/theory/monitoring/b7d9ba7e-7841-48d6-ac7d-67433ab81b38"), ["Monitoring Teori"]);
});

test("JLPT admin sidebar separates package attempts from global monitoring and history", () => {
  assert.equal(isActivePath("/admin/jlpt-exams", "/admin/jlpt-exams", jlptAdminActiveRoutes.exams), true);
  assert.equal(isActivePath("/admin/jlpt/monitoring-siswa", "/admin/jlpt/monitoring-siswa", jlptAdminActiveRoutes.monitoring), true);
  assert.equal(isActivePath("/admin/jlpt/monitoring-siswa/b7d9ba7e-7841-48d6-ac7d-67433ab81b38", "/admin/jlpt/monitoring-siswa", jlptAdminActiveRoutes.monitoring), true);
  assert.equal(isActivePath("/admin/jlpt/riwayat-pengerjaan", "/admin/jlpt/riwayat-pengerjaan", jlptAdminActiveRoutes.history), true);
  assert.equal(isActivePath("/admin/jlpt/riwayat-pengerjaan/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f", "/admin/jlpt/riwayat-pengerjaan", jlptAdminActiveRoutes.history), true);
  assert.equal(isActivePath("/admin/jlpt/riwayat-pengerjaan", "/admin/jlpt/monitoring-siswa", jlptAdminActiveRoutes.monitoring), false);
});
