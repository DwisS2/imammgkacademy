import { expect, test, type Page } from "@playwright/test";
import bcrypt from "bcryptjs";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  max: 1,
  prepare: false,
});

const student = {
  email: "video.lifecycle@example.com",
  password: "videolifecycle123",
};

const admin = {
  email: "video.admin@example.com",
  password: "adminvideo123",
};

const GROUP_JLPT = "a1b2c3d4-0001-4000-8000-000000000001";
const PLAYLIST_N5_STARTER = "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f";
const VIDEO_POLA = "15e67e3e-01cb-4b78-9ce0-d01976bc8f90";
const VIDEO_ROUTE = `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`;
const PLAYER_ID = `youtube-player-${VIDEO_POLA}`;

type VideoProgressRow = {
  watched_seconds: number;
  highest_position_seconds: number;
  last_position_seconds: number;
  duration_seconds: number;
  progress_percent: number;
  is_completed: boolean;
};

declare global {
  interface Window {
    __videoTestPlayers?: Record<string, {
      currentTime: number;
      duration: number;
      state: number;
      play: () => void;
      pause: () => void;
      end: () => void;
      tick: (seconds: number) => void;
      seek: (seconds: number) => void;
    }>;
    __KAIGO_YOUTUBE_API_TIMEOUT_MS?: number;
  }
}

async function login(page: Page, credentials: { email: string; password: string }, nextPath = VIDEO_ROUTE) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email: credentials.email,
      password: credentials.password,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });

  expect([200, 302]).toContain(signInRes.status());
  await page.goto(nextPath);
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

async function studentId() {
  const [row] = await sql<{ id: string }[]>`select id from users where email = ${student.email} limit 1`;
  if (!row) throw new Error("Seeded video student not found");
  return row.id;
}

async function ensureLifecycleStudent() {
  const passwordHash = await bcrypt.hash(student.password, 10);
  await sql`
    insert into users (name, email, password_hash, role, allowed_menus, access_expiration_date)
    values ('Video Lifecycle Student', ${student.email}, ${passwordHash}, 'user', '["video-learning"]'::jsonb, now() + interval '30 days')
    on conflict (email) do update set
      name = excluded.name,
      password_hash = excluded.password_hash,
      role = excluded.role,
      allowed_menus = excluded.allowed_menus,
      access_expiration_date = excluded.access_expiration_date
  `;
}

async function resetProgress() {
  const userId = await studentId();
  await sql`delete from video_progress where user_id = ${userId} and video_id = ${VIDEO_POLA}`;
}

async function seedProgress(input: {
  lastPositionSeconds: number;
  watchedSeconds: number;
  highestPositionSeconds: number;
  durationSeconds: number;
  progressPercent: number;
}) {
  const userId = await studentId();
  await sql`
    insert into video_progress (
      user_id,
      video_id,
      playlist_id,
      status,
      started_at,
      last_activity_at,
      last_position_seconds,
      watched_seconds,
      highest_position_seconds,
      duration_seconds,
      progress_percent,
      is_completed,
      play_count,
      updated_at
    )
    values (
      ${userId},
      ${VIDEO_POLA},
      ${PLAYLIST_N5_STARTER},
      'in_progress',
      now(),
      now(),
      ${input.lastPositionSeconds},
      ${input.watchedSeconds},
      ${input.highestPositionSeconds},
      ${input.durationSeconds},
      ${input.progressPercent},
      false,
      1,
      now()
    )
    on conflict (user_id, video_id) do update set
      status = 'in_progress',
      last_activity_at = now(),
      last_position_seconds = excluded.last_position_seconds,
      watched_seconds = excluded.watched_seconds,
      highest_position_seconds = excluded.highest_position_seconds,
      duration_seconds = excluded.duration_seconds,
      progress_percent = excluded.progress_percent,
      is_completed = false,
      updated_at = now()
  `;
}

async function progressRow() {
  const userId = await studentId();
  const [row] = await sql<VideoProgressRow[]>`
    select watched_seconds, highest_position_seconds, last_position_seconds, duration_seconds, progress_percent, is_completed
    from video_progress
    where user_id = ${userId} and video_id = ${VIDEO_POLA}
    limit 1
  `;
  return row ?? null;
}

async function expectProgress(predicate: (row: VideoProgressRow) => boolean, message: string) {
  await expect.poll(async () => {
    const row = await progressRow();
    return row ? predicate(row) : false;
  }, { message, timeout: 10_000 }).toBe(true);
}

async function installFakeYouTube(page: Page, duration = 120) {
  await page.addInitScript((videoDuration) => {
    window.__videoTestPlayers = {};
    window.YT = {
      PlayerState: { ENDED: 0, PLAYING: 1, PAUSED: 2 },
      Player: function Player(elementId: string, options: {
        videoId: string;
        playerVars: Record<string, number>;
        events: {
          onReady: (event: { target: unknown; data: number }) => void;
          onStateChange: (event: { target: unknown; data: number }) => void;
        };
      }) {
        const player = {
          currentTime: 0,
          duration: videoDuration,
          state: 2,
          getCurrentTime() {
            return this.currentTime;
          },
          getDuration() {
            return this.duration;
          },
          getPlayerState() {
            return this.state;
          },
          seekTo(seconds: number) {
            this.currentTime = Math.max(0, seconds);
          },
          destroy() {},
          play() {
            this.state = 1;
            options.events.onStateChange({ data: 1, target: this });
          },
          pause() {
            this.state = 2;
            options.events.onStateChange({ data: 2, target: this });
          },
          end() {
            this.currentTime = this.duration;
            this.state = 0;
            options.events.onStateChange({ data: 0, target: this });
          },
          tick(seconds: number) {
            this.currentTime = Math.max(0, seconds);
          },
          seek(seconds: number) {
            this.currentTime = Math.max(0, seconds);
            options.events.onStateChange({ data: 2, target: this });
          },
        };
        window.__videoTestPlayers![elementId] = player;
        setTimeout(() => options.events.onReady({ data: -1, target: player }), 0);
        return player;
      } as never,
    };
  }, duration);
}

async function openVideoWithFakePlayer(page: Page, duration = 120) {
  await installFakeYouTube(page, duration);
  await login(page, student);
  await page.waitForFunction((playerId) => Boolean(window.__videoTestPlayers?.[playerId]), PLAYER_ID);
}

async function controlPlayer(page: Page, action: "play" | "pause" | "end", seconds?: number) {
  await page.evaluate(({ playerId, playerAction, currentTime }) => {
    const player = window.__videoTestPlayers?.[playerId];
    if (!player) throw new Error(`Player ${playerId} not ready`);
    if (typeof currentTime === "number") player.tick(currentTime);
    player[playerAction]();
  }, { playerId: PLAYER_ID, playerAction: action, currentTime: seconds });
}

async function tickPlayer(page: Page, seconds: number) {
  await page.evaluate(({ playerId, currentTime }) => {
    const player = window.__videoTestPlayers?.[playerId];
    if (!player) throw new Error(`Player ${playerId} not ready`);
    player.tick(currentTime);
  }, { playerId: PLAYER_ID, currentTime: seconds });
}

test.describe("video tracking lifecycle", () => {
  test.beforeAll(async () => {
    await ensureLifecycleStudent();
  });

  test.beforeEach(async () => {
    await resetProgress();
  });

  test.afterAll(async () => {
    await resetProgress();
    await sql.end();
  });

  test("records start, play, heartbeat, pause, ended and completes through the real API", async ({ page }) => {
    await openVideoWithFakePlayer(page, 30);

    await controlPlayer(page, "play", 0);
    await tickPlayer(page, 15);
    await page.waitForTimeout(16_000);
    await expectProgress((row) => row.watched_seconds >= 15 && !row.is_completed, "heartbeat credited visible playback");

    await controlPlayer(page, "pause", 16);
    await expectProgress((row) => row.last_position_seconds === 16, "pause persisted the latest position");

    await tickPlayer(page, 30);
    await controlPlayer(page, "end");
    await expectProgress((row) => row.is_completed && row.progress_percent === 100, "ended completed a fully watched short video");
  });

  test("does not double-credit duplicate or delayed heartbeats", async ({ page }) => {
    await openVideoWithFakePlayer(page, 120);

    await controlPlayer(page, "play", 0);
    await tickPlayer(page, 30);
    await page.waitForTimeout(16_000);
    await expectProgress((row) => row.watched_seconds === 30, "first play credited 30 seconds");

    await controlPlayer(page, "pause", 30);
    await expectProgress((row) => row.watched_seconds === 30, "duplicate play did not add credit");

    await controlPlayer(page, "pause", 15);
    await expectProgress((row) => row.last_position_seconds === 30 && row.watched_seconds === 30, "delayed lower position did not lower resume or add credit");
  });

  test("keeps resume position monotonic when a late lower heartbeat arrives", async ({ page }) => {
    await openVideoWithFakePlayer(page, 180);

    await controlPlayer(page, "play", 0);
    await tickPlayer(page, 40);
    await page.waitForTimeout(16_000);
    await expectProgress((row) => row.last_position_seconds === 40, "initial heartbeat persisted 40 seconds");

    await controlPlayer(page, "pause", 80);
    await expectProgress((row) => row.last_position_seconds === 80, "valid forward pause persisted 80 seconds");

    await controlPlayer(page, "pause", 120);
    await expectProgress((row) => row.last_position_seconds === 120, "valid forward pause persisted 120 seconds");

    await controlPlayer(page, "pause", 90);
    await expectProgress(
      (row) => row.last_position_seconds === 120 && row.highest_position_seconds === 120,
      "late lower pause did not reduce resume point",
    );
  });

  test("seek-to-end does not complete without enough watched time", async ({ page }) => {
    await openVideoWithFakePlayer(page, 120);

    await page.evaluate((playerId) => {
      window.__videoTestPlayers?.[playerId]?.seek(118);
    }, PLAYER_ID);
    await expect(page.getByTestId("anti-seek-feedback")).toContainText("Bagian ini belum tercatat ditonton");
    await controlPlayer(page, "end");

    await expectProgress((row) => !row.is_completed && row.watched_seconds < 72, "seek-to-end stayed below completion threshold");
  });

  test("shows resume prompt and can start from the beginning without clearing progress", async ({ page }) => {
    await seedProgress({
      lastPositionSeconds: 25,
      watchedSeconds: 25,
      highestPositionSeconds: 25,
      durationSeconds: 120,
      progressPercent: 21,
    });

    await installFakeYouTube(page, 120);
    await login(page, student);
    await page.waitForFunction((playerId) => Boolean(window.__videoTestPlayers?.[playerId]), PLAYER_ID);

    await expect(page.getByTestId("resume-prompt")).toContainText("Lanjutkan dari 0:25");
    await page.getByRole("button", { name: "Mulai dari Awal" }).click();
    await expect(page.getByTestId("resume-prompt")).not.toBeVisible();

    await expectProgress(
      (row) => row.last_position_seconds === 25 && row.highest_position_seconds === 25,
      "starting over did not erase backend resume history",
    );
  });

  test("hidden page events persist position but do not credit watched seconds", async ({ page }) => {
    await openVideoWithFakePlayer(page, 120);

    await controlPlayer(page, "play", 0);
    await tickPlayer(page, 20);
    await page.waitForTimeout(16_000);
    await expectProgress((row) => row.watched_seconds === 20, "visible play credited initial progress");

    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await tickPlayer(page, 80);
    await page.waitForTimeout(16_000);

    await expectProgress((row) => row.watched_seconds === 20, "hidden page did not add heartbeat credit");
  });

  test("route unload sends a final pause position", async ({ page }) => {
    await openVideoWithFakePlayer(page, 120);

    await controlPlayer(page, "play", 12);
    await tickPlayer(page, 22);
    await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide")));

    await expectProgress((row) => row.last_position_seconds === 22, "pagehide persisted final pause position");
  });

  test("recovers after a failed tracking request", async ({ page }) => {
    let shouldFail = true;
    await page.route(/\/api\/trpc\/video\.trackProgress/, async (route) => {
      if (shouldFail) {
        await route.fulfill({ status: 500, body: "forced tracking failure" });
        return;
      }
      await route.continue();
    });

    await openVideoWithFakePlayer(page, 120);
    await controlPlayer(page, "play", 20);
    await expect(page.getByTestId("progress-save-status")).toContainText("Koneksi terputus", { timeout: 10_000 });

    shouldFail = false;
    await controlPlayer(page, "pause", 25);
    await expectProgress((row) => row.last_position_seconds === 25 && row.watched_seconds >= 20, "later tracking request recovered after failure");
    await expect(page.getByTestId("progress-save-status")).toContainText("Progres tersimpan", { timeout: 10_000 });
  });

  test("shows an error and creates no progress row when the YouTube API cannot load", async ({ page }) => {
    await page.addInitScript(() => {
      window.__KAIGO_YOUTUBE_API_TIMEOUT_MS = 100;
    });
    await page.route("https://www.youtube.com/iframe_api", async (route) => route.abort());

    await login(page, student);

    await expect(page.getByTestId("youtube-player-error")).toBeVisible();
    expect(await progressRow()).toBeNull();
  });

  test("admin monitoring reconciles with raw progress data", async ({ page }) => {
    await openVideoWithFakePlayer(page, 30);
    await controlPlayer(page, "play", 0);
    await tickPlayer(page, 27);
    await page.waitForTimeout(16_000);
    await expectProgress((row) => row.watched_seconds >= 27, "valid watch progress reached completion threshold");
    await controlPlayer(page, "end");
    await expectProgress((row) => row.is_completed, "student progress completed before admin check");

    const raw = await progressRow();
    expect(raw).not.toBeNull();
    const userId = await studentId();

    await login(page, admin, `/admin/video/monitoring-siswa/${userId}`);
    await expect(page.getByRole("table").getByText("03 - Pola kalimat A wa B desu")).toBeVisible();
    await expect(page.getByText(`${raw!.progress_percent}%`).first()).toBeVisible();
  });
});
