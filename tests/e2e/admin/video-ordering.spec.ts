import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", { max: 1, prepare: false });
const groupId = randomUUID();
const otherGroupId = randomUUID();
const playlistIds = Array.from({ length: 3 }, () => randomUUID());
const otherPlaylistId = randomUUID();
const videoIds = Array.from({ length: 3 }, () => randomUUID());
const otherVideoId = randomUUID();
const stamp = randomUUID();
const admin = { email: `ordering-admin-${stamp}@example.com`, password: "OrderingTest123" };
const student = { email: `ordering-student-${stamp}@example.com`, password: "OrderingTest123" };
const playlistTitle = (index: number) => `Urutan playlist ${index + 1} ${stamp}`;
const videoTitle = (index: number) => `Urutan video ${index + 1} ${stamp}`;
const groupPath = `/admin/video/${groupId}`;
const playlistPath = `${groupPath}/${playlistIds[0]}`;
let originalGroups: Array<{ id: string; order_index: number }> = [];

async function login(page: Page, credentials = admin, path = groupPath) {
  await page.context().clearCookies();
  const csrfResponse = await page.request.get("/api/auth/csrf");
  const { csrfToken } = await csrfResponse.json();
  const response = await page.request.post("/api/auth/callback/credentials", {
    form: { csrfToken, ...credentials, redirect: "false", json: "true" }, maxRedirects: 0,
  });
  expect([200, 302]).toContain(response.status());
  await page.goto(path);
  await expect(page.getByRole("status", { name: "Memuat halaman" })).toHaveCount(0);
}

async function mutation(request: APIRequestContext, name: string, input: unknown) {
  return request.post(`/api/trpc/adminVideo.${name}`, { data: input });
}

async function query(request: APIRequestContext, name: string, input: unknown) {
  const response = await request.get(`/api/trpc/video.${name}?input=${encodeURIComponent(JSON.stringify(input))}`);
  expect(response.ok()).toBeTruthy();
  return (await response.json()).result.data;
}

async function idsOnPage(page: Page, label: string) {
  return page.getByRole("list", { name: label }).getByRole("listitem").evaluateAll((rows) => rows.map((row) => row.getAttribute("data-sortable-id")));
}

test.beforeAll(async () => {
  originalGroups = await sql`select id, order_index from video_groups order by order_index, created_at`;
  const passwordHash = await bcrypt.hash(admin.password, 10);
  for (const [credentials, role] of [[admin, "admin"], [student, "user"]] as const) {
    await sql`insert into users (name, email, password_hash, role, allowed_menus) values ('Ordering test', ${credentials.email}, ${passwordHash}, ${role}, '["video-learning"]'::jsonb)`;
  }
  await sql`insert into video_groups (id, name, status, order_index) values (${groupId}, ${`Urutan bidang A ${stamp}`}, 'published', 10000), (${otherGroupId}, ${`Urutan bidang B ${stamp}`}, 'published', 10001)`;
  for (let index = 0; index < playlistIds.length; index++) {
    await sql`insert into video_playlists (id, group_id, title, status, order_index) values (${playlistIds[index]}, ${groupId}, ${playlistTitle(index)}, ${index === 2 ? "draft" : "published"}, ${index * 10})`;
    await sql`insert into videos (id, playlist_id, title, youtube_url, youtube_id, order_index) values (${videoIds[index]}, ${playlistIds[0]}, ${videoTitle(index)}, 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'jNQXAC9IVRw', ${index * 10})`;
  }
  await sql`insert into video_playlists (id, group_id, title, status) values (${otherPlaylistId}, ${otherGroupId}, 'Other playlist', 'published')`;
  await sql`insert into videos (id, playlist_id, title, youtube_url, youtube_id) values (${otherVideoId}, ${otherPlaylistId}, 'Other video', 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'jNQXAC9IVRw')`;
});

test.beforeEach(async () => {
  for (let index = 0; index < 3; index++) {
    await sql`update video_playlists set title = ${playlistTitle(index)}, order_index = ${index * 10} where id = ${playlistIds[index]}`;
    await sql`update videos set order_index = ${index * 10} where id = ${videoIds[index]}`;
  }
});

test.afterAll(async () => {
  try {
    await sql.begin(async (tx) => {
      await tx`delete from video_playlists where group_id in (${groupId}, ${otherGroupId})`;
      await tx`delete from video_groups where id in (${groupId}, ${otherGroupId})`;
      await tx`delete from users where email in (${admin.email}, ${student.email})`;
      for (const group of originalGroups) {
        await tx`update video_groups set order_index = ${group.order_index} where id = ${group.id}`;
      }
    });
  } finally {
    await sql.end();
  }
});

test("bidang dapat dinaikkan dan diturunkan, tersimpan setelah reload", async ({ page }) => {
  await login(page, admin, "/admin/video");
  const rows = page.getByRole("list", { name: "Urutan bidang" }).getByRole("listitem");
  await expect(rows.last()).toHaveAttribute("data-sortable-id", otherGroupId);
  await expect(rows.first().getByRole("button", { name: /^Naikkan/ })).toBeDisabled();
  await expect(rows.last().getByRole("button", { name: /^Turunkan/ })).toBeDisabled();
  await page.getByRole("button", { name: `Naikkan Urutan bidang B ${stamp}` }).click();
  await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
  expect((await idsOnPage(page, "Urutan bidang")).slice(-2)).toEqual([otherGroupId, groupId]);
  await page.reload();
  await expect(rows.last()).toHaveAttribute("data-sortable-id", groupId);
  await page.getByRole("button", { name: `Turunkan Urutan bidang B ${stamp}` }).click();
  await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
  expect((await idsOnPage(page, "Urutan bidang")).slice(-2)).toEqual([groupId, otherGroupId]);
});

test("playlist dapat di-drag, diedit tanpa mengubah posisi, dan tampil sesuai urutan ke murid", async ({ page }) => {
  await login(page);
  const handle = page.getByRole("button", { name: `Geser ${playlistTitle(0)}` });
  const target = page.getByRole("listitem").filter({ has: page.getByRole("button", { name: `Geser ${playlistTitle(1)}` }) });
  const sourceBox = await handle.boundingBox();
  const targetBox = await target.boundingBox();
  expect(sourceBox).toBeTruthy();
  expect(targetBox).toBeTruthy();
  await page.mouse.move(sourceBox!.x + sourceBox!.width / 2, sourceBox!.y + sourceBox!.height / 2);
  await page.mouse.down();
  await page.mouse.move(sourceBox!.x + sourceBox!.width / 2, targetBox!.y + targetBox!.height / 2, { steps: 15 });
  await page.mouse.up();
  await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
  expect(await idsOnPage(page, "Urutan playlist")).toEqual([playlistIds[1], playlistIds[0], playlistIds[2]]);
  await page.getByRole("button", { name: `Edit ${playlistTitle(0)}` }).click();
  await page.getByPlaceholder("Contoh: Seri N5 Grammar").fill(`${playlistTitle(0)} diedit`);
  await page.getByRole("button", { name: "Simpan", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Edit Playlist" })).not.toBeVisible();
  await page.reload();
  await expect(page.getByRole("listitem").first()).toHaveAttribute("data-sortable-id", playlistIds[1]);
  expect(await idsOnPage(page, "Urutan playlist")).toEqual([playlistIds[1], playlistIds[0], playlistIds[2]]);
  await login(page, student, `/video/${groupId}`);
  const studentPlaylists = await query(page.request, "listPlaylists", { groupId });
  expect(studentPlaylists.map((item: { id: string }) => item.id)).toEqual([playlistIds[1], playlistIds[0]]);
});

test("keyboard dapat mengurutkan video dan membatalkan drag; navigasi murid mengikuti urutan", async ({ page }) => {
  await login(page, admin, playlistPath);
  const handle = page.getByRole("button", { name: `Geser ${videoTitle(0)}` });
  await handle.focus();
  await page.keyboard.press("Space");
  await expect(handle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[id^=DndLiveRegion]")).toContainText("di posisi 1");
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("[id^=DndLiveRegion]")).toContainText("di posisi 2");
  await page.keyboard.press("Escape");
  await expect(handle).not.toHaveAttribute("aria-pressed", "true");
  expect(await idsOnPage(page, "Urutan video")).toEqual(videoIds);
  await handle.focus();
  await page.keyboard.press("Space");
  await expect(handle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[id^=DndLiveRegion]")).toContainText("di posisi 1");
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("[id^=DndLiveRegion]")).toContainText("di posisi 2");
  await page.keyboard.press("Space");
  await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
  await page.reload();
  await expect(page.getByRole("listitem").first()).toHaveAttribute("data-sortable-id", videoIds[1]);
  await login(page, student, `/video/${groupId}/${playlistIds[0]}`);
  const playlist = await query(page.request, "getPlaylist", { playlistId: playlistIds[0] });
  expect(playlist.videos.map((item: { id: string }) => item.id)).toEqual([videoIds[1], videoIds[0], videoIds[2]]);
  const video = await query(page.request, "getVideo", { videoId: videoIds[0] });
  expect(video.navigation).toMatchObject({ position: 2, previousVideo: { id: videoIds[1] }, nextVideo: { id: videoIds[2] } });
});

test("item baru masuk paling bawah meskipun nomor urutan lama tidak berurutan", async ({ page }) => {
  await login(page);
  await page.getByRole("button", { name: "Buat Playlist", exact: true }).click();
  const title = `Playlist terakhir ${stamp}`;
  await page.getByPlaceholder("Contoh: Seri N5 Grammar").fill(title);
  await page.locator("form").getByRole("button", { name: "Buat Playlist", exact: true }).click();
  await expect(page.getByRole("listitem").last()).toContainText(title);
  const [created] = await sql`select order_index from video_playlists where group_id = ${groupId} and title = ${title}`;
  expect(created.order_index).toBe(21);
  await sql`delete from video_playlists where group_id = ${groupId} and title = ${title}`;
});

test("playlist dapat digeser dengan sentuhan di ponsel", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    const page = await context.newPage();
    await login(page);
    const handle = page.getByRole("button", { name: `Geser ${playlistTitle(0)}` });
    const target = page.getByRole("listitem").filter({ has: page.getByRole("button", { name: `Geser ${playlistTitle(1)}` }) });
    const sourceBox = await handle.boundingBox();
    const targetBox = await target.boundingBox();
    expect(sourceBox).toBeTruthy();
    expect(targetBox).toBeTruthy();
    const x = sourceBox!.x + sourceBox!.width / 2;
    const y = sourceBox!.y + sourceBox!.height / 2;
    const client = await context.newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y + 10 }] });
    await expect(handle).toHaveAttribute("aria-pressed", "true");
    await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: targetBox!.y + targetBox!.height / 2 }] });
    await expect(page.locator("[id^=DndLiveRegion]")).toContainText("di posisi 2");
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
    expect(await idsOnPage(page, "Urutan playlist")).toEqual([playlistIds[1], playlistIds[0], playlistIds[2]]);
  } finally {
    await context.close();
  }
});

test("gagal menyimpan mengembalikan urutan, lalu bisa dicoba lagi pada layar kecil", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page);
  await expect(page.getByRole("button", { name: `Turunkan ${playlistTitle(0)}` })).toBeVisible();
  await page.route("**/api/trpc/adminVideo.reorderPlaylists*", (route) => route.fulfill({
    status: 500, contentType: "application/json", body: JSON.stringify({ error: { message: "Penyimpanan gagal untuk pengujian", code: -32603, data: { code: "INTERNAL_SERVER_ERROR", httpStatus: 500 } } }),
  }));
  await page.getByRole("button", { name: `Turunkan ${playlistTitle(0)}` }).click();
  await expect(page.getByRole("alert", { name: "Gagal menyimpan urutan" })).toBeVisible();
  expect(await idsOnPage(page, "Urutan playlist")).toEqual(playlistIds);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  await page.unroute("**/api/trpc/adminVideo.reorderPlaylists*");
  await page.getByRole("button", { name: `Turunkan ${playlistTitle(0)}` }).click();
  await expect(page.getByRole("status", { name: "Status urutan" })).toHaveText("Urutan tersimpan.");
  await expect(page.getByRole("alert", { name: "Gagal menyimpan urutan" })).not.toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("mobile-ordering.png"), fullPage: true });
});

test("API menolak ID ganda, item dari daftar lain, daftar tidak lengkap, dan pengguna murid", async ({ page }) => {
  await login(page);
  for (const orderedIds of [[playlistIds[0], playlistIds[0], playlistIds[2]], [otherPlaylistId, playlistIds[1], playlistIds[2]], playlistIds.slice(0, 2)]) {
    const response = await mutation(page.request, "reorderPlaylists", { groupId, orderedIds });
    expect(response.ok()).toBeFalsy();
  }
  const videoResponse = await mutation(page.request, "reorderVideos", { playlistId: playlistIds[0], orderedIds: [otherVideoId, ...videoIds.slice(1)] });
  expect(videoResponse.ok()).toBeFalsy();
  const rows = await sql`select id, order_index from video_playlists where group_id = ${groupId} order by order_index`;
  expect(rows.map((row) => row.id)).toEqual(playlistIds);
  expect(rows.map((row) => row.order_index)).toEqual([0, 10, 20]);
  await login(page, student, `/video/${groupId}`);
  const denied = await mutation(page.request, "reorderPlaylists", { groupId, orderedIds: [...playlistIds].reverse() });
  expect(denied.status()).toBe(403);
});
