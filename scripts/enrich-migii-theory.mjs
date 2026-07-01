import { readFile, writeFile } from "node:fs/promises";
import postgres from "postgres";

const BASE_API_URL = "https://jlpt.migii.net/api";
const MAZII_API_URL = "https://mazii.net/api";
const AUDIO_LINK_URL = "https://audio.eupgroup.net/audio/getLink";
const AUDIO_BASE_URL = "https://audio.eupgroup.net/audios/";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const INPUT_PATH = process.env.MIGII_INPUT_PATH || "lib/jlpt/imported-theory.json";
const OUTPUT_PATH = process.env.MIGII_OUTPUT_PATH || INPUT_PATH;
const LANG = process.env.MIGII_LANG || "id";
const SELECTED_LEVELS = listEnv("MIGII_LEVELS", ["N5", "N4", "N3", "N2", "N1"]).map(normalizeLevel);
const SELECTED_TYPES = listEnv("MIGII_TYPES", ["kanji", "javi", "grammar"]);
const ENRICH_MODES = listEnv("MIGII_ENRICH", ["audio", "kanji-readings", "vocab-details"]);
const LIMIT = Number(process.env.MIGII_ENRICH_LIMIT || "0");
const REQUEST_DELAY_MS = Number(process.env.MIGII_REQUEST_DELAY_MS || "750");
const MAX_RETRIES = Number(process.env.MIGII_MAX_RETRIES || "6");
const SAVE_EVERY = Number(process.env.MIGII_SAVE_EVERY || "5");
const FORCE = process.env.MIGII_FORCE_ENRICH === "true";
const OUTPUT_DB = process.env.MIGII_OUTPUT_DB === "true";
const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";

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

function maziiDict(lang) {
  if (lang === "zh-Hant") return "jatw";
  if (lang === "zh") return "jacn";
  return `ja${lang}`;
}

function endpoint(path) {
  return `${BASE_API_URL}/${path.replace(/^\/+/, "")}`;
}

async function requestJson(pathOrUrl, options = {}) {
  const url = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : endpoint(pathOrUrl);
  const text = await requestText(url, {
    method: options.method || "GET",
    body: options.body ? JSON.stringify(options.body) : undefined,
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Invalid JSON for ${url}: ${error.message}`);
  }
}

async function requestText(pathOrUrl, options = {}) {
  const url = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : endpoint(pathOrUrl);
  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    if (REQUEST_DELAY_MS > 0) await sleep(REQUEST_DELAY_MS);

    let response;
    try {
      response = await fetch(url, {
        method: options.method || "GET",
        body: options.body,
        headers: {
          "user-agent": "Mozilla/5.0 (compatible; imammgkacademy-migii-theory-enricher/1.0)",
          ...(options.headers || {}),
        },
      });
    } catch (error) {
      lastError = error;
      if (attempt === MAX_RETRIES) throw lastError;

      const backoff = Math.max(REQUEST_DELAY_MS, 250) * 2 ** (attempt + 2);
      console.warn(`Retrying ${url} after ${backoff}ms (${error.cause?.code || error.message})...`);
      await sleep(backoff);
      continue;
    }

    const text = await response.text();
    if (response.ok) return text;

    lastError = new Error(`Request failed ${response.status} for ${url}: ${text.slice(0, 300)}`);
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === MAX_RETRIES) {
      throw lastError;
    }

    const retryAfter = Number(response.headers.get("retry-after") || "0") * 1000;
    const backoff = retryAfter || Math.max(REQUEST_DELAY_MS, 250) * 2 ** (attempt + 2);
    console.warn(`Retrying ${url} after ${backoff}ms (${response.status})...`);
    await sleep(backoff);
  }

  throw lastError;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function textFromHtml(html) {
  return decodeHtml(
    String(html || "")
      .replace(/<rt[\s\S]*?<\/rt>/gi, "")
      .replace(/<rp[\s\S]*?<\/rp>/gi, "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  );
}

function decodeHtml(value) {
  return String(value || "")
    .replace(/&nbsp;/g, " ")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&#8211;|&#8212;/g, "-")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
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

function isSelected(item) {
  return SELECTED_TYPES.includes(item.type) && SELECTED_LEVELS.includes(normalizeLevel(item.level));
}

const audioCache = new Map();

function audioText(value) {
  return textFromHtml(value).replace(/\s+/g, " ").trim();
}

async function resolveAudioUrl(value) {
  const text = audioText(value);
  if (!text) return "";
  if (audioCache.has(text)) return audioCache.get(text);

  const params = new URLSearchParams({
    text,
    talkID: "308",
    speed: "80",
    pitch: "96",
    volume: "100",
    dict: "3",
  });

  const link = await requestText(AUDIO_LINK_URL, {
    method: "POST",
    body: params.toString(),
    headers: {
      accept: "text/plain",
      "content-type": "application/x-www-form-urlencoded",
    },
  });
  const trimmed = link.trim();
  const audioUrl = trimmed.startsWith("http") ? trimmed : `${AUDIO_BASE_URL}${trimmed.replace(/^comp=/, "")}`;

  audioCache.set(text, audioUrl);
  return audioUrl;
}

async function enrichAudio(item) {
  let changed = false;

  if ((FORCE || !item.audioUrl) && (item.word || item.kanji || item.title)) {
    item.audioUrl = await resolveAudioUrl(item.word || item.kanji || item.title);
    changed = Boolean(item.audioUrl) || changed;
  }

  changed = (await enrichExamplesAudio(item.examples)) || changed;
  changed = (await enrichReadingExamplesAudio(item.readingExamples)) || changed;

  return changed;
}

async function enrichExamplesAudio(examples) {
  if (!Array.isArray(examples)) return false;

  let changed = false;
  for (const example of examples) {
    if ((FORCE || !example.audioUrl) && example.text) {
      example.audioUrl = await resolveAudioUrl(example.text);
      changed = Boolean(example.audioUrl) || changed;
    }
  }

  return changed;
}

async function enrichReadingExamplesAudio(readingExamples) {
  if (!readingExamples || typeof readingExamples !== "object") return false;

  let changed = false;
  for (const key of ["onyomi", "kunyomi"]) {
    const entries = Array.isArray(readingExamples[key]) ? readingExamples[key] : [];
    for (const entry of entries) {
      if ((FORCE || !entry.audioUrl) && entry.word) {
        entry.audioUrl = await resolveAudioUrl(entry.word);
        changed = Boolean(entry.audioUrl) || changed;
      }
    }
  }

  return changed;
}

async function enrichKanjiReadings(item) {
  if (item.type !== "kanji") return false;
  if (!FORCE && item.readingExamples) return false;
  if (!item.kanji || (!item.onyomi && !item.kunyomi)) return false;

  const payload = await requestJson(`theory/word/${apiLang(LANG)}/detail/onyomi-kunyomi`, {
    method: "POST",
    body: {
      kanji: item.kanji,
      onyomi: item.onyomi || "",
      kunyomi: item.kunyomi || "",
    },
  });
  const data = payload.data || {};
  const readingExamples = compactObject({
    onyomi: normalizeReadingExampleEntries(data.onyomi),
    kunyomi: normalizeReadingExampleEntries(data.kunyomi),
  });

  if (Object.keys(readingExamples).length === 0) return false;

  item.readingExamples = readingExamples;
  return true;
}

function normalizeReadingExampleEntries(entries) {
  if (!Array.isArray(entries)) return [];

  return entries
    .map((entry) =>
      compactObject({
        id: entry._id || entry.id,
        word: entry.word || "",
        reading: entry.phonetic || "",
        meaning: entry.short_mean || "",
        han: entry.han || "",
      })
    )
    .filter((entry) => entry.word);
}

function normalizeExamples(examples) {
  if (!Array.isArray(examples)) return [];

  return examples
    .map((example) =>
      compactObject({
        id: example._id || example.id,
        text: example.content || example.text || textFromHtml(example.example || ""),
        reading: example.transcription || example.reading || "",
        html: example.example || "",
        meaning: example.mean || example.meaning || "",
      })
    )
    .filter((ex) => ex.text);
}

async function enrichGrammarDetails(item) {
  if (item.type !== "grammar") return false;

  const hasDetails =
    item.structureHtml ||
    item.aboutHtml ||
    Array.isArray(item.examples) ||
    Array.isArray(item.synonyms);

  if (!FORCE && hasDetails) return false;
  if (!item.remoteId || !item.levelNumber) return false;

  const payload = await requestJson(
    `theory/grammar/${apiLang(LANG)}/${item.levelNumber}/detail/${item.remoteId}`
  );
  const detail = payload.data;
  if (!detail) return false;

  const enriched = compactObject({
    structureHtml: detail.structure || "",
    aboutHtml: detail.about || "",
    examples: normalizeExamples(detail.examples),
    synonyms: detail.synonyms || [],
    funFact: detail.fun_fact || [],
    caution: detail.caution || [],
  });

  if (Object.keys(enriched).length === 0) return false;

  Object.assign(item, enriched);
  return true;
}

async function enrichVocabularyDetails(item) {
  if (item.type !== "javi") return false;
  if (!item.word) return false;

  const hasDetails =
    Array.isArray(item.kanjiDetails) ||
    Array.isArray(item.relatedWords) ||
    Array.isArray(item.synonyms) ||
    Array.isArray(item.examples) ||
    item.han;

  if (!FORCE && hasDetails) return false;

  const [maziiDetail, kanjiDetails] = await Promise.all([
    importMaziiWordDetail(item.word),
    importVocabularyKanjiDetails(item.word),
  ]);

  Object.assign(
    item,
    compactObject({
      ...maziiDetail,
      kanjiDetails,
    })
  );

  return Boolean(
    item.han ||
      item.examples?.length ||
      item.synonyms?.length ||
      item.relatedWords?.length ||
      item.kanjiDetails?.length
  );
}

async function importMaziiWordDetail(word) {
  const payload = await requestJson(`${MAZII_API_URL}/search`, {
    method: "POST",
    body: {
      dict: maziiDict(LANG),
      type: "word",
      query: word,
      limit: 5,
      page: 1,
    },
  });
  const results = Array.isArray(payload.data) ? payload.data : [];
  const exact = results.find((entry) => entry.word === word) || results[0] || null;
  if (!exact) return {};

  return compactObject({
    han: exact.han || "",
    examples: normalizeMaziiExamples(exact.means),
    synonyms: normalizeSynsets(exact.synsets),
    relatedWords: results
      .filter((entry) => entry.word && entry.word !== word)
      .slice(0, 8)
      .map((entry) =>
        compactObject({
          word: entry.word || "",
          reading: entry.phonetic || "",
          meaning: entry.short_mean || "",
          han: entry.han || "",
        })
      ),
  });
}

async function importVocabularyKanjiDetails(word) {
  const payload = await requestJson(`theory/word/kanji/${apiLang(LANG)}?word=${encodeURIComponent(word)}`);
  const kanjiItems = Array.isArray(payload.data) ? payload.data : [];

  return kanjiItems.map((kanji) =>
    compactObject({
      id: kanji._id || kanji.id,
      itemId: kanji.id,
      kanji: kanji.kanji || "",
      level: kanji.level ? `JLPT N${kanji.level}` : "",
      levelNumber: kanji.level,
      meaning: kanji.detail || "",
      onyomi: kanji.on || "",
      kunyomi: kanji.kun || "",
      strokeCount: kanji.stroke_count,
      strokeSvg: kanji.img || "",
    })
  );
}

function normalizeMaziiExamples(means) {
  if (!Array.isArray(means)) return [];

  return means
    .flatMap((meaning) => {
      if (!Array.isArray(meaning.examples)) return [];

      return meaning.examples.map((example) =>
        compactObject({
          text: example.content || example.example || "",
          reading: example.transcription || example.reading || "",
          meaning: example.mean || example.meaning || "",
        })
      );
    })
    .filter((example) => example.text);
}

function normalizeSynsets(synsets) {
  if (!Array.isArray(synsets)) return [];

  return synsets.flatMap((synset) => {
    const entries = Array.isArray(synset.entry) ? synset.entry : [];
    return entries.map((entry) =>
      compactObject({
        baseForm: synset.base_form || "",
        partOfSpeech: synset.pos || "",
        synonyms: Array.isArray(entry.synonym) ? entry.synonym : [],
      })
    );
  });
}

async function enrichItem(item) {
  let changed = false;

  if (ENRICH_MODES.includes("grammar-details")) {
    changed = (await enrichGrammarDetails(item)) || changed;
  }

  if (ENRICH_MODES.includes("vocab-details")) {
    changed = (await enrichVocabularyDetails(item)) || changed;
  }

  if (ENRICH_MODES.includes("kanji-readings")) {
    changed = (await enrichKanjiReadings(item)) || changed;
  }

  if (ENRICH_MODES.includes("audio")) {
    changed = (await enrichAudio(item)) || changed;
  }

  return changed;
}

let _sql = null;
function getSql() {
  if (!_sql) _sql = postgres(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL);
  return _sql;
}

function buildDataJsonb(item) {
  const {
    id, remoteId, source, sourceUrl, level, levelNumber,
    type, typeLabel, unit, itemId, title, reading, meaning, audioUrl,
    ...rest
  } = item;
  return rest;
}

async function upsertToDb(items) {
  const sql = getSql();
  const BATCH_SIZE = 50;
  let count = 0;
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    const batch = items.slice(i, i + BATCH_SIZE).map((item) => ({
      id: item.id,
      remote_id: item.remoteId ?? null,
      source: item.source ?? "migii",
      source_url: item.sourceUrl ?? "",
      level: item.level,
      level_number: item.levelNumber,
      type: item.type,
      type_label: item.typeLabel ?? item.type,
      unit: item.unit,
      item_id: item.itemId ?? null,
      title: item.title,
      reading: item.reading ?? null,
      meaning: item.meaning ?? null,
      audio_url: item.audioUrl ?? null,
      data: JSON.stringify(buildDataJsonb(item)),
      updated_at: new Date(),
    }));
    await sql`
      INSERT INTO theory_items ${sql(batch)}
      ON CONFLICT (id) DO UPDATE SET
        remote_id = EXCLUDED.remote_id,
        source_url = EXCLUDED.source_url,
        level = EXCLUDED.level,
        level_number = EXCLUDED.level_number,
        type = EXCLUDED.type,
        type_label = EXCLUDED.type_label,
        unit = EXCLUDED.unit,
        item_id = EXCLUDED.item_id,
        title = EXCLUDED.title,
        reading = EXCLUDED.reading,
        meaning = EXCLUDED.meaning,
        audio_url = EXCLUDED.audio_url,
        data = EXCLUDED.data,
        updated_at = EXCLUDED.updated_at
    `;
    count += batch.length;
  }
  return count;
}

const theory = JSON.parse(await readFile(INPUT_PATH, "utf8"));
const targets = theory.filter(isSelected).slice(0, LIMIT > 0 ? LIMIT : undefined);

console.log(`Enrichment modes: ${ENRICH_MODES.join(", ")}`);
console.log(`Found ${targets.length} selected theory items in ${INPUT_PATH}.`);

let changedCount = 0;
let processedCount = 0;
const changedItems = [];

for (const item of targets) {
  const changed = await enrichItem(item);
  processedCount += 1;
  if (changed) {
    changedCount += 1;
    changedItems.push(item);
  }

  if (changedCount > 0 && changedCount % SAVE_EVERY === 0) {
    await save(theory);
    console.log(`Saved ${changedCount} changed items after processing ${processedCount}/${targets.length}...`);
  }
}

await save(theory);
console.log(`Processed ${processedCount} items. Changed ${changedCount} items in ${OUTPUT_PATH}.`);

if (OUTPUT_DB && changedItems.length > 0) {
  console.log(`Upserting ${changedItems.length} changed items to database...`);
  const count = await upsertToDb(changedItems);
  console.log(`Upserted ${count} items to database.`);
}

if (_sql) await _sql.end();
