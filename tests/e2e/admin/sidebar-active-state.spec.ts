import { expect, test, type Page } from "@playwright/test";

const admin = {
  email: "video.admin@example.com",
  password: "adminvideo123",
};

const GROUP_JLPT = "a1b2c3d4-0001-4000-8000-000000000001";
const PLAYLIST_N5_STARTER = "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f";
const VIDEO_STUDENT = "b7d9ba7e-7841-48d6-ac7d-67433ab81b38";

const routes = [
  { path: "/admin/kaigofukushi/dashboard", label: "Dashboard Tryout" },
  { path: "/admin/kaigofukushi/monitoring-siswa", label: "Monitoring Siswa" },
  { path: "/admin/kaigofukushi/riwayat-pengerjaan", label: "Riwayat Pengerjaan" },
  { path: "/admin/kaigofukushi", label: "Bank Soal" },
  { path: "/admin/kaigofukushi/paket-ujian", label: "Paket Ujian" },
  { path: "/admin/kaigofukushi/bidang", label: "Bidang" },
  { path: "/admin/kaigofukushi/mogi/dashboard", label: "Dashboard MOGI" },
  { path: "/admin/kaigofukushi/mogi/daftar-ujian", label: "Daftar Ujian" },
  { path: "/admin/kaigofukushi/mogi/bank-soal", label: "Bank Soal MOGI" },
  { path: "/admin/kaigofukushi/mogi/monitoring-siswa", label: "Monitoring Siswa MOGI" },
  { path: "/admin/kaigofukushi/mogi/riwayat-pengerjaan", label: "Riwayat MOGI" },
  { path: "/admin/video", label: "Kelola Video" },
  { path: `/admin/video/${GROUP_JLPT}`, label: "Kelola Video" },
  { path: `/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`, label: "Kelola Video" },
  { path: "/admin/video/dashboard", label: "Dashboard Video" },
  { path: "/admin/video/komentar", label: "Komentar" },
  { path: "/admin/video/monitoring-siswa", label: "Monitoring Siswa" },
  { path: `/admin/video/monitoring-siswa/${VIDEO_STUDENT}`, label: "Monitoring Siswa" },
  { path: "/admin/video/analitik-video", label: "Analitik Video" },
  { path: "/admin/video/analitik-playlist", label: "Analitik Playlist" },
] as const;

async function login(page: Page) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email: admin.email,
      password: admin.password,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });

  expect([200, 302]).toContain(signInRes.status());
}

function activeSidebarLinks(page: Page) {
  return page.getByRole("navigation", { name: "Navigasi admin" }).locator('a[data-active="true"]');
}

async function expectOnlyActiveLink(page: Page, label: string) {
  const activeLinks = activeSidebarLinks(page);
  await expect(activeLinks).toHaveCount(1);
  await expect(activeLinks.first()).toContainText(label);
  await expect(activeLinks.first()).toHaveAttribute("aria-current", "page");
}

test.describe("admin sidebar active state", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("video routes keep exactly one active menu item after direct load and refresh", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);
      await expectOnlyActiveLink(page, route.label);

      await page.reload();
      await expectOnlyActiveLink(page, route.label);
    }

    await page.goto("/admin/video/analitik-playlist");
    await expectOnlyActiveLink(page, "Analitik Playlist");
    await page.screenshot({ path: "tmp/sidebar-video-analitik-playlist-active.png", fullPage: true });
  });

  test("kaigo tryout dashboard is inside Kaigo group with isolated active state", async ({ page }) => {
    await page.goto("/admin/kaigofukushi/dashboard");
    await expectOnlyActiveLink(page, "Dashboard Tryout");

    const nav = page.getByRole("navigation", { name: "Navigasi admin" });
    await expect(nav.getByRole("link", { name: /Dashboard Tryout/ })).toHaveCount(1);
    await expect(nav.getByRole("link", { name: /Dashboard MOGI/ })).toHaveCount(1);
    await expect(nav.getByRole("link", { name: /^Dashboard$/ })).toHaveCount(1);

    await expect(nav.getByRole("link", { name: /Dashboard Tryout/ })).toHaveAttribute("href", "/admin/kaigofukushi/dashboard");
    await expect(nav.getByRole("link", { name: /Dashboard Tryout/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: /Monitoring Siswa$/ })).toBeVisible();

    const tryoutBox = await nav.getByRole("link", { name: /Dashboard Tryout/ }).boundingBox();
    const monitoringBox = await nav.getByRole("link", { name: /Monitoring Siswa$/ }).boundingBox();
    expect(tryoutBox).not.toBeNull();
    expect(monitoringBox).not.toBeNull();
    expect(tryoutBox!.y).toBeLessThan(monitoringBox!.y);

    await page.reload();
    await expectOnlyActiveLink(page, "Dashboard Tryout");
    await expect(nav.getByRole("button", { name: /Kaigo Fukushi/ })).toHaveAttribute("aria-expanded", "true");

    await page.getByRole("link", { name: /^Dashboard MOGI$/ }).click();
    await expect(page).toHaveURL(/\/admin\/kaigofukushi\/mogi\/dashboard$/);
    await expectOnlyActiveLink(page, "Dashboard MOGI");

    await page.getByRole("link", { name: /^Dashboard Tryout$/ }).click();
    await expect(page).toHaveURL(/\/admin\/kaigofukushi\/dashboard$/);
    await expectOnlyActiveLink(page, "Dashboard Tryout");
    await expect(page.getByRole("heading", { name: "Dashboard Monitoring" })).toBeVisible();
    await expect(page.getByRole("status", { name: "Memuat halaman" })).toBeHidden();
    await page.locator("aside").evaluate((aside) => {
      aside.querySelector("[class*='overflow-y-auto']")?.scrollTo(0, 0);
    });
    await page.locator("aside").screenshot({ path: "tmp/admin-sidebar-dashboard-tryout.png" });
  });

  test("mobile sidebar keeps Dashboard Tryout visible and active after reload", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/admin/kaigofukushi/dashboard");
    await page.getByRole("button", { name: "Buka navigasi admin" }).click();

    const nav = page.getByRole("navigation", { name: "Navigasi admin" });
    await expectOnlyActiveLink(page, "Dashboard Tryout");
    await expect(nav.getByRole("button", { name: /Kaigo Fukushi/ })).toHaveAttribute("aria-expanded", "true");
    await expect(nav.getByRole("link", { name: /^Dashboard Tryout$/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: /^Dashboard$/ })).not.toHaveAttribute("data-active", "true");
    await expect(nav.getByRole("link", { name: /^Dashboard MOGI$/ })).not.toHaveAttribute("data-active", "true");

    await page.reload();
    await page.getByRole("button", { name: "Buka navigasi admin" }).click();
    await expectOnlyActiveLink(page, "Dashboard Tryout");
    await expect(page.getByRole("status", { name: "Memuat halaman" })).toBeHidden();
    await page.getByRole("navigation", { name: "Navigasi admin" }).screenshot({ path: "tmp/admin-sidebar-dashboard-tryout-mobile.png" });
  });

  test("video sidebar active state follows browser back and forward", async ({ page }) => {
    await page.goto("/admin/video/dashboard");
    await expectOnlyActiveLink(page, "Dashboard Video");

    await page.getByRole("link", { name: "Analitik Playlist" }).click();
    await expect(page).toHaveURL(/\/admin\/video\/analitik-playlist$/);
    await expectOnlyActiveLink(page, "Analitik Playlist");

    await page.goBack();
    await expect(page).toHaveURL(/\/admin\/video\/dashboard$/);
    await expectOnlyActiveLink(page, "Dashboard Video");

    await page.goForward();
    await expect(page).toHaveURL(/\/admin\/video\/analitik-playlist$/);
    await expectOnlyActiveLink(page, "Analitik Playlist");
  });
});
