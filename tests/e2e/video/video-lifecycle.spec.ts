import { expect, test, type Page } from "@playwright/test";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  max: 1,
  prepare: false,
});

const student = {
  email: "video.student@example.com",
  password: "videopassword123",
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

async function resetProgress() {
  const userId = await studentId();
  await sql`delete from video_progress where user_id = ${userId} and video_id = ${VIDEO_POLA}`;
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
    await expectProgress((row) => row.last_position_seconds === 15 && row.watched_seconds === 30, "delayed lower position did not add credit");
  });

  test("seek-to-end does not complete without enough watched time", async ({ page }) => {
    await openVideoWithFakePlayer(page, 120);

    await page.evaluate((playerId) => {
      window.__videoTestPlayers?.[playerId]?.seek(118);
    }, PLAYER_ID);
    await controlPlayer(page, "end");

    await expectProgress((row) => !row.is_completed && row.watched_seconds < 72, "seek-to-end stayed below completion threshold");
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
    await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));

    await expectProgress((row) => row.last_position_seconds === 22, "pagehide persisted final pause position");
  });

  test("recovers after a failed tracking request", async ({ page }) => {
    let failed = false;
    await page.route(/\/api\/trpc\/video\.trackProgress/, async (route) => {
      if (!failed) {
        failed = true;
        await route.fulfill({ status: 500, body: "forced tracking failure" });
        return;
      }
      await route.continue();
    });

    await openVideoWithFakePlayer(page, 120);
    await controlPlayer(page, "play", 20);
    await controlPlayer(page, "pause", 25);

    await expectProgress((row) => row.last_position_seconds === 25 && row.watched_seconds >= 20, "later tracking request recovered after failure");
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
    await controlPlayer(page, "play", 30);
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
