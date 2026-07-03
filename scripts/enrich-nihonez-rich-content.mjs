import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";

await loadEnv(".env");
await loadEnv(".env.local");
const email = process.env.NIHONEZ_EMAIL;
const password = process.env.NIHONEZ_PASSWORD;
if (!email || !password) throw new Error("Missing NIHONEZ_EMAIL / NIHONEZ_PASSWORD");

const levels = (process.env.NIHONEZ_LEVELS || "N5,N4,N3,N2,N1").split(",").map((value) => value.trim().toLowerCase());
const browser = await chromium.launch({ headless: process.env.NIHONEZ_HEADLESS !== "0" });
const page = await browser.newPage();

try {
  await page.goto("https://nihonez.com/login/", { waitUntil: "domcontentloaded" });
  await page.locator("#email-input").fill(email);
  await page.locator("#password-input").fill(password);
  await page.locator("#email-login-form button[type=submit]").click();
  await page.waitForFunction(() => Boolean(window.authenVariable?.isAuthenticated) || !location.pathname.includes("/login"), { timeout: 60_000 });

  for (const level of levels) {
    const path = `scripts/output/nihonez-${level}.json`;
    const questions = JSON.parse(await readFile(path, "utf8"));
    const byUrl = Map.groupBy(questions, (question) => question.testUrl);
    let completed = 0;
    for (const [url, testQuestions] of byUrl) {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30_000 });
      const start = page.locator('button:has-text("Start")').first();
      if (await start.isVisible().catch(() => false)) {
        await start.click();
        await page.waitForSelector(".question-container", { state: "attached", timeout: 20_000 });
      }
      const rich = await page.evaluate(() => Array.from(document.querySelectorAll(".question-container[id^='question-']")).map((element, orderIndex) => {
        const subsection = element.closest(".test-subsection");
        const passageGroup = element.closest(".passage-question-group");
        const choices = Array.from(element.querySelectorAll(".answer-choice"));
        return {
          sourceId: element.id.replace("question-", ""),
          questionHtml: element.querySelector(".question-content")?.innerHTML?.trim() || null,
          optionsHtml: choices.map((choice) => choice.querySelector(".choice-text-furigana, .choice-text")?.innerHTML?.trim() || choice.textContent?.trim() || ""),
          passageHtml: passageGroup?.querySelector(".jlpt-passages")?.innerHTML?.trim() || null,
          subsectionName: subsection?.querySelector(":scope > h3")?.textContent?.trim() || null,
          subsectionOrder: subsection ? Array.from(subsection.parentElement?.querySelectorAll(":scope > .test-subsection") || []).indexOf(subsection) : null,
          orderIndex,
          sourceImageUrls: Array.from(element.querySelectorAll("img")).map((image) => image.src).filter(Boolean),
          sourceAudioUrl: subsection?.querySelector("audio source, audio[src]")?.src || null,
        };
      }));
      const richById = new Map(rich.map((item) => [item.sourceId, item]));
      for (const question of testQuestions) {
        const sourceId = question.id.split("-").at(-1);
        const item = richById.get(sourceId);
        if (item) Object.assign(question, item);
      }
      await writeFile(path, `${JSON.stringify(questions, null, 2)}\n`, "utf8");
      completed++;
      console.log(`${level.toUpperCase()} ${completed}/${byUrl.size}: ${url}`);
    }
  }
} finally {
  await browser.close();
}

async function loadEnv(path) {
  try {
    const content = await readFile(path, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  } catch {}
}
