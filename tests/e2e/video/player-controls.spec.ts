import { expect, test, type Page } from "@playwright/test";

const VIDEO_ID = "15e67e3e-01cb-4b78-9ce0-d01976bc8f90";
const route = `/video/a1b2c3d4-0001-4000-8000-000000000001/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f/${VIDEO_ID}`;

type FakePlayer = {
  position: number;
  state: number;
  volume: number;
  muted: boolean;
  rate: number;
  playVideo: () => void;
  pauseVideo: () => void;
};

declare global {
  interface Window {
    __controlsPlayer?: FakePlayer;
  }
}

async function openPlayer(page: Page, options: { fullscreen?: "missing" | "rejected"; storedMute?: boolean } = {}) {
  const progress: Array<{ eventType: string; positionSeconds: number }> = [];
  await page.route("**/api/auth/session", (request) => request.fulfill({ json: {
    user: { id: "player-controls", name: "Player Controls", email: "controls@example.com", role: "user", allowedMenus: ["video-learning"] },
    expires: "2099-12-31T00:00:00.000Z",
  } }));
  await page.route("**/api/trpc/**", async (request) => {
    const procedures = new URL(request.request().url()).pathname.split("/api/trpc/")[1].split(",");
    procedures.forEach((procedure, index) => {
      if (procedure === "video.trackProgress") progress.push(request.request().postDataJSON()[index]);
    });
    await request.fulfill({ json: procedures.map((procedure) => ({ result: { data:
      procedure === "video.getVideo" ? {
        id: VIDEO_ID, youtubeId: "jNQXAC9IVRw", title: "Video kontrol HP", durationSeconds: 483,
        playlist: { title: "Unit 45–50" }, group: { name: "Rangkuman" }, progress: null,
        isCompleted: false, hasAttachment: false, note: null, comments: [],
        unreadReplyCount: 0, commentsPage: { totalCount: 0, hasMoreBefore: false, before: null },
        navigation: { position: 1, total: 1, previousVideo: null, nextVideo: null },
      } : procedure === "video.trackProgress" ? { progress: { isCompleted: false } } : null,
    } })) });
  });
  await page.addInitScript(({ fullscreen, storedMute }) => {
    localStorage.clear();
    if (storedMute) localStorage.setItem("kaigolearn:video:muted", "true");
    if (fullscreen === "missing") Object.defineProperty(Element.prototype, "requestFullscreen", { value: undefined, configurable: true });
    if (fullscreen === "rejected") Object.defineProperty(Element.prototype, "requestFullscreen", { value: () => Promise.reject(new Error("Fullscreen denied")), configurable: true });
    window.YT = {
      PlayerState: { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 },
      Player: function Player(id: string, config: { events: {
        onReady: (event: { data: number }) => void;
        onStateChange: (event: { data: number }) => void;
        onPlaybackRateChange?: (event: { data: number }) => void;
      } }) {
        const iframe = document.createElement("iframe");
        iframe.title = "YouTube test video";
        iframe.style.cssText = "width:100%;height:100%;border:0;background:#e7cc65";
        document.getElementById(id)?.replaceWith(iframe);
        const player = {
          position: 0, state: 2, volume: 100, muted: false, rate: 1,
          getCurrentTime() { return this.position; }, getDuration() { return 483; }, getPlayerState() { return this.state; },
          playVideo() { this.state = 1; config.events.onStateChange({ data: 1 }); },
          pauseVideo() { this.state = 2; config.events.onStateChange({ data: 2 }); },
          seekTo(position: number) { this.position = position; },
          setVolume(volume: number) { this.volume = volume; }, getVolume() { return this.volume; },
          mute() { this.muted = true; }, unMute() { this.muted = false; }, isMuted() { return this.muted; },
          getAvailablePlaybackRates() { return [0.5, 1, 1.5, 2]; }, getPlaybackRate() { return this.rate; },
          setPlaybackRate(rate: number) { this.rate = rate; config.events.onPlaybackRateChange?.({ data: rate }); },
          destroy() {},
        };
        window.__controlsPlayer = player;
        setTimeout(() => config.events.onReady({ data: -1 }), 0);
        return player;
      } as never,
    };
  }, options);
  await page.goto(route);
  await expect(page.getByRole("region", { name: /Pemutar video/ })).toBeVisible();
  await page.waitForFunction(() => Boolean(window.__controlsPlayer));
  return progress;
}

test.describe("mobile video controls", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("playing removes the central pause button and touch controls auto-hide", async ({ page }) => {
    await openPlayer(page);
    await page.getByRole("button", { name: "Putar video", exact: true }).last().tap();
    await expect(page.getByRole("button", { name: "Jeda video", exact: true })).toHaveCount(1);
    const controls = page.getByTestId("video-controls");
    await expect(controls).toHaveCSS("opacity", "0", { timeout: 6000 });
    await page.getByRole("button", { name: "Tampilkan kontrol video" }).tap();
    await expect(controls).toHaveCSS("opacity", "1");
    await page.getByRole("button", { name: "Jeda video", exact: true }).tap();
    expect(await page.evaluate(() => window.__controlsPlayer?.state)).toBe(2);
  });

  test("primary controls fit on one bottom row and paused seeking updates immediately", async ({ page }, testInfo) => {
    const progress = await openPlayer(page);
    const play = await page.getByRole("button", { name: "Putar video", exact: true }).last().boundingBox();
    const fullscreen = await page.getByRole("button", { name: /fullscreen/ }).boundingBox();
    expect(Math.abs(play!.y - fullscreen!.y)).toBeLessThan(2);
    await page.getByRole("button", { name: "Maju 10 detik" }).tap();
    await expect(page.getByText("0:10 / 8:03", { exact: true })).toBeVisible();
    await expect.poll(() => progress.some((event) => event.eventType === "seek" && event.positionSeconds === 10)).toBe(true);
    await page.getByRole("button", { name: "Mundur 10 detik" }).tap();
    expect(await page.evaluate(() => window.__controlsPlayer?.position)).toBe(0);
    await page.getByRole("region", { name: /Pemutar video/ }).screenshot({ path: testInfo.outputPath("player-mobile-375.png") });
  });

  for (const fullscreen of ["missing", "rejected"] as const) {
    test(`fullscreen expands and exits when browser API is ${fullscreen}`, async ({ page }) => {
      await openPlayer(page, { fullscreen });
      await page.getByRole("button", { name: /fullscreen/ }).tap();
      const player = page.getByRole("region", { name: /Pemutar video/ });
      await expect(player).toHaveAttribute("data-fullscreen", "true");
      const box = await player.boundingBox();
      expect(box!.width).toBe(375);
      expect(box!.height).toBe(812);
      await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
      await page.getByRole("button", { name: "Keluar fullscreen" }).tap();
      await expect(player).toHaveAttribute("data-fullscreen", "false");
      await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    });
  }

  test("sound defaults to audible, mute restores, and supported speeds work", async ({ page }) => {
    await openPlayer(page, { storedMute: true });
    expect(await page.evaluate(() => window.__controlsPlayer?.volume)).toBe(100);
    expect(await page.evaluate(() => window.__controlsPlayer?.muted)).toBe(true);
    await page.getByRole("button", { name: "Nyalakan suara" }).tap();
    expect(await page.evaluate(() => window.__controlsPlayer?.muted)).toBe(false);
    await page.getByRole("button", { name: "Kecepatan 1 kali" }).tap();
    await page.getByRole("menuitemradio", { name: "1.5×", exact: true }).tap();
    expect(await page.evaluate(() => window.__controlsPlayer?.rate)).toBe(1.5);
    await expect(page.getByRole("button", { name: "Kecepatan 1.5 kali" })).toBeVisible();
  });

  test("controls stay inside the player at narrow and wide phone sizes", async ({ page }) => {
    await openPlayer(page);
    for (const width of [320, 430]) {
      await page.setViewportSize({ width, height: 812 });
      const region = await page.getByRole("region", { name: /Pemutar video/ }).boundingBox();
      const fullscreen = await page.getByRole("button", { name: "Masuk fullscreen" }).boundingBox();
      const play = await page.getByRole("button", { name: "Putar video", exact: true }).last().boundingBox();
      expect(fullscreen!.x + fullscreen!.width).toBeLessThanOrEqual(region!.x + region!.width);
      expect(Math.abs(play!.y - fullscreen!.y)).toBeLessThan(2);
    }
  });

  test("loop A–B and replay five seconds operate on the video", async ({ page }) => {
    await openPlayer(page);
    await page.evaluate(() => { window.__controlsPlayer!.position = 20; });
    await page.getByRole("button", { name: "Kecepatan 1 kali" }).tap();
    await page.getByRole("button", { name: "Tetapkan titik A untuk loop" }).tap();
    await page.evaluate(() => { window.__controlsPlayer!.position = 24; });
    await page.getByRole("button", { name: "Tetapkan titik B untuk loop" }).tap();
    await expect(page.getByRole("button", { name: "Hapus loop A B" })).toContainText("A 0:20–B 0:24");
    await page.getByRole("button", { name: "Kecepatan 1 kali" }).tap();
    await page.getByRole("button", { name: "Putar video", exact: true }).last().tap();
    await expect.poll(() => page.evaluate(() => window.__controlsPlayer?.position)).toBe(20);
    await page.getByRole("button", { name: "Jeda video", exact: true }).tap();
    await page.getByRole("button", { name: "Kecepatan 1 kali" }).tap();
    await page.getByRole("button", { name: "Hapus loop A B" }).tap();
    await page.getByRole("button", { name: "Ulang 5 detik" }).tap();
    expect(await page.evaluate(() => window.__controlsPlayer?.position)).toBe(15);
  });

  test("an open settings menu stays usable until it closes", async ({ page }) => {
    await openPlayer(page);
    await page.getByRole("button", { name: "Putar video", exact: true }).last().tap();
    await page.getByRole("button", { name: "Kecepatan 1 kali" }).tap();
    await page.waitForTimeout(4000);
    await expect(page.getByRole("menu", { name: "Pengaturan video" })).toBeVisible();
    await expect(page.getByTestId("video-controls")).toHaveCSS("opacity", "1");
    await page.getByRole("menuitemradio", { name: "1.5×", exact: true }).tap();
    await expect(page.getByTestId("video-controls")).toHaveCSS("opacity", "0", { timeout: 6000 });
  });
});

test.describe("desktop video controls", () => {
  test.use({ viewport: { width: 1365, height: 900 }, hasTouch: false, isMobile: false });

  test("keyboard button activation and fullscreen leave playback state intact", async ({ page }) => {
    await openPlayer(page);
    const speed = page.getByRole("button", { name: "Kecepatan 1 kali" });
    await speed.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menu", { name: "Pengaturan video" })).toBeVisible();
    expect(await page.evaluate(() => window.__controlsPlayer?.state)).toBe(2);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Masuk fullscreen" }).click();
    await expect(page.getByRole("region", { name: /Pemutar video/ })).toHaveAttribute("data-fullscreen", "true");
    expect(await page.evaluate(() => window.__controlsPlayer?.state)).toBe(2);
    await page.getByRole("button", { name: "Keluar fullscreen" }).click();
    await expect(page.getByRole("region", { name: /Pemutar video/ })).toHaveAttribute("data-fullscreen", "false");
  });

  test("raising volume unmutes the video and stores the preference", async ({ page }) => {
    await openPlayer(page);
    const volume = page.getByRole("slider", { name: "Volume", exact: true });
    await volume.focus();
    await volume.press("Home");
    expect(await page.evaluate(() => window.__controlsPlayer?.muted)).toBe(true);
    await volume.press("ArrowRight");
    expect(await page.evaluate(() => window.__controlsPlayer?.muted)).toBe(false);
    expect(await page.evaluate(() => localStorage.getItem("kaigolearn:video:muted"))).toBe("false");
  });
});
