import { readFile, writeFile } from "node:fs/promises";

const BASE_API_URL = "https://jlpt.migii.net/api";
const INPUT_PATH = process.env.MIGII_INPUT_PATH || "lib/jlpt/imported-theory.json";
const OUTPUT_PATH = process.env.MIGII_OUTPUT_PATH || INPUT_PATH;

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const LANG = process.env.MIGII_LANG || "id";
const SELECTED_LEVELS = listEnv("MIGII_LEVELS", ["N5", "N4", "N3", "N2", "N1"]).map(normalizeLevel);
const REQUEST_DELAY_MS = Number(process.env.MIGII_REQUEST_DELAY_MS || "450");
const MAX_RETRIES = Number(process.env.MIGII_MAX_RETRIES || "5");
const SAVE_EVERY = Number(process.env.MIGII_SAVE_EVERY || "10");
const FORCE = process.env.MIGII_FORCE_DETAIL === "true";

async function loadEnvFile(path) {
  try {
    const content = await readFile(path, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
      const [key, ...valueParts] = trimmed.split("=");
      if (!process.env[key]) {
        process.env[key] = valueParts.join("=").replace(/^["']|["']$/g, "");
      }
    }
  } catch {
    // Optional env file.
  }
}

function listEnv(name, fallback) {
  const raw = process.env[name];
  if (!raw) return fallback;
  return raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function normalizeLevel(level) {
  return String(level).toUpperCase().replace(/^JLPT\s*/, "").replace(/^N?/, "N");
}

function apiLang(lang) {
  if (lang === "zh-Hant") return "tw";
  if (lang === "zh") return "cn";
  return lang;
}

async function requestJson(path) {
  const url = `${BASE_API_URL}/${path.replace(/^\/+/, "")}`;
  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    if (REQUEST_DELAY_MS > 0) await sleep(REQUEST_DELAY_MS);

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "user-agent": "Mozilla/5.0 (compatible; imammgkacademy-migii-kanji-detail-enricher/1.0)",
      },
    });
    const text = await response.text();

    if (response.ok) return JSON.parse(text);

    lastError = new Error(`Request failed ${response.status} for ${url}: ${text.slice(0, 300)}`);
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === MAX_RETRIES) {
      throw lastError;
    }

    const retryAfter = Number(response.headers.get("retry-after") || "0") * 1000;
    const backoff = retryAfter || REQUEST_DELAY_MS * 2 ** (attempt + 2);
    console.warn(`Retrying ${url} after ${backoff}ms (${response.status})...`);
    await sleep(backoff);
  }

  throw lastError;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeExamples(examples) {
  if (!Array.isArray(examples)) return [];
  return examples.map((example) =>
    compactObject({
      id: example._id || example.id,
      text: example.content || "",
      meaning: example.mean || "",
    })
  );
}

function compactObject(object) {
  return Object.fromEntries(
    Object.entries(object).filter(([, value]) => {
      if (value === undefined || value === null) return false;
      if (typeof value === "string" && value.length === 0) return false;
      if (Array.isArray(value) && value.length === 0) return false;
      return true;
    })
  );
}

async function save(data) {
  await writeFile(OUTPUT_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

const theory = JSON.parse(await readFile(INPUT_PATH, "utf8"));
const targets = theory.filter((item) => {
  return (
    item.type === "kanji" &&
    item.remoteId &&
    SELECTED_LEVELS.includes(normalizeLevel(item.level)) &&
    (FORCE || !item.strokeSvg)
  );
});

console.log(`Found ${targets.length} Kanji items to enrich from ${INPUT_PATH}.`);

let enriched = 0;
for (const item of targets) {
  const payload = await requestJson(`theory/word/kanji/${apiLang(LANG)}/detail/word/${item.remoteId}`);
  const detail = payload.data || {};
  const kanji = detail.kanji || {};

  Object.assign(
    item,
    compactObject({
      kanji: kanji.kanji || item.kanji,
      title: kanji.kanji || item.title,
      meaning: kanji.detail || item.meaning,
      onyomi: kanji.on,
      kunyomi: kanji.kun,
      strokeCount: kanji.stroke_count,
      strokeSvg: kanji.img,
      examples: normalizeExamples(detail.examples),
    })
  );

  enriched += 1;
  if (enriched % SAVE_EVERY === 0) {
    await save(theory);
    console.log(`Saved ${enriched}/${targets.length} enriched Kanji details...`);
  }
}

await save(theory);
console.log(`Enriched ${enriched} Kanji details in ${OUTPUT_PATH}.`);
