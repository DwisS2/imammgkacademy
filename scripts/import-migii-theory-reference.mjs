import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import postgres from "postgres";

const BASE_WEB_URL = "https://jlpt.migii.net";
const BASE_API_URL = "https://jlpt.migii.net/api";
const MAZII_API_URL = "https://mazii.net/api";
const OUTPUT_PATH = "lib/jlpt/imported-theory.json";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const LANG = process.env.MIGII_LANG || "id";
const SELECTED_LEVELS = listEnv("MIGII_LEVELS", ["N5", "N4", "N3", "N2", "N1"]);
const SELECTED_TYPES = listEnv("MIGII_TYPES", ["kanji", "javi", "grammar"]);
const IMPORT_LIMIT = Number(process.env.MIGII_IMPORT_LIMIT || "0");
const INCLUDE_DETAILS = process.env.MIGII_INCLUDE_DETAILS !== "false";
const INCLUDE_AUDIO = process.env.MIGII_INCLUDE_AUDIO === "true";
const FINAL_OUTPUT_PATH = process.env.MIGII_OUTPUT_PATH || OUTPUT_PATH;
const REQUEST_DELAY_MS = Number(process.env.MIGII_REQUEST_DELAY_MS || "250");
const OUTPUT_DB = process.env.MIGII_OUTPUT_DB === "true";
const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";
const MAX_RETRIES = Number(process.env.MIGII_MAX_RETRIES || "4");
const AUDIO_LINK_URL = "https://audio.eupgroup.net/audio/getLink";
const AUDIO_BASE_URL = "https://audio.eupgroup.net/audios/";

const TYPE_CONFIG = {
  kanji: {
    label: "Kanji",
    unitPath: "theory/word/kanji",
    webSlug: "kanji",
  },
  javi: {
    label: "Kosakata",
    unitPath: "theory/word/javi",
    webSlug: "javi",
  },
  grammar: {
    label: "Tata Bahasa",
    unitPath: "theory/grammar",
    webSlug: "grammar",
  },
};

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

function levelNumber(level) {
  const value = String(level).toUpperCase().replace(/^JLPT\s*/, "").replace(/^N/, "");
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > 5) {
    throw new Error(`Invalid MIGII_LEVELS value "${level}". Use N5,N4,N3,N2,N1.`);
  }
  return number;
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

function sourceUrl(level, type) {
  return `${BASE_WEB_URL}/${LANG}/theory-n${level}-${TYPE_CONFIG[type].webSlug}`;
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
          "user-agent": "Mozilla/5.0 (compatible; imammgkacademy-migii-theory-importer/1.0)",
          ...(options.headers || {}),
        },
      });
    } catch (error) {
      lastError = error;
      if (attempt === MAX_RETRIES) {
        throw lastError;
      }

      const backoff = Math.max(REQUEST_DELAY_MS, 250) * 2 ** (attempt + 2);
      console.warn(`Retrying ${url} after ${backoff}ms (${error.cause?.code || error.message})...`);
      await sleep(backoff);
      continue;
    }

    const text = await response.text();
    if (response.ok) {
      return text;
    }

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

async function importUnitList(type, level) {
  const config = TYPE_CONFIG[type];
  if (!config) {
    throw new Error(`Invalid MIGII_TYPES value "${type}". Use: ${Object.keys(TYPE_CONFIG).join(", ")}`);
  }

  const path = `${config.unitPath}/${apiLang(LANG)}/${level}`;
  const payload = await requestJson(path);
  const units = payload.data?.units || [];

  return {
    total: payload.data?.total || 0,
    units: units.map((unit) => ({
      unit: Number(unit.unit),
      total: Number(unit.total || 0),
    })),
  };
}

async function importUnitItems(type, level, unit) {
  const config = TYPE_CONFIG[type];
  const path = `${config.unitPath}/${apiLang(LANG)}/${level}/${unit}`;
  const payload = await requestJson(path);
  const items = Array.isArray(payload.data) ? payload.data : [];
  const selectedItems = IMPORT_LIMIT > 0 ? items.slice(0, IMPORT_LIMIT) : items;
  const imported = [];

  for (const item of selectedItems) {
    imported.push(await normalizeItem(type, level, unit, item));
  }

  return imported;
}

async function normalizeItem(type, level, unit, item) {
  if (type === "kanji") return normalizeKanji(level, unit, item);
  if (type === "javi") return normalizeVocabulary(level, unit, item);
  return normalizeGrammar(level, unit, item);
}

async function normalizeKanji(level, unit, item) {
  let detail = null;
  if (INCLUDE_DETAILS && item._id) {
    const payload = await requestJson(`theory/word/kanji/${apiLang(LANG)}/detail/word/${item._id}`);
    detail = payload.data || null;
  }

  const kanji = detail?.kanji || item;
  const title = kanji.kanji || item.kanji || "";

  return compactObject({
    id: `migii-n${level}-kanji-u${unit}-${kanji.id || item.id || item._id}`,
    remoteId: item._id || kanji._id || "",
    source: "migii",
    sourceUrl: sourceUrl(level, "kanji"),
    level: `JLPT N${level}`,
    levelNumber: level,
    type: "kanji",
    typeLabel: TYPE_CONFIG.kanji.label,
    unit,
    itemId: kanji.id || item.id,
    title,
    kanji: title,
    meaning: kanji.detail || item.detail || "",
    onyomi: kanji.on || "",
    kunyomi: kanji.kun || "",
    strokeCount: kanji.stroke_count,
    strokeSvg: kanji.img || "",
    audioUrl: await resolveAudioUrl(title),
    examples: await normalizeExamples(detail?.examples),
    readingExamples: await importKanjiReadingExamples(title, kanji.on || "", kanji.kun || ""),
    raw: process.env.MIGII_INCLUDE_RAW === "true" ? item : undefined,
  });
}

async function importKanjiReadingExamples(kanji, onyomi, kunyomi) {
  if (!INCLUDE_DETAILS || !kanji || (!onyomi && !kunyomi)) return undefined;

  const payload = await requestJson(`theory/word/${apiLang(LANG)}/detail/onyomi-kunyomi`, {
    method: "POST",
    body: {
      kanji,
      onyomi,
      kunyomi,
    },
  });
  const data = payload.data || {};
  const normalized = compactObject({
    onyomi: await normalizeReadingExampleEntries(data.onyomi),
    kunyomi: await normalizeReadingExampleEntries(data.kunyomi),
  });

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

async function normalizeReadingExampleEntries(entries) {
  if (!Array.isArray(entries)) return [];

  const normalized = [];
  for (const entry of entries) {
    normalized.push(
      compactObject({
        id: entry._id || entry.id,
        word: entry.word || "",
        reading: entry.phonetic || "",
        meaning: entry.short_mean || "",
        han: entry.han || "",
        audioUrl: await resolveAudioUrl(entry.word || ""),
      })
    );
  }

  return normalized.filter((entry) => entry.word);
}

async function normalizeVocabulary(level, unit, item) {
  const detail = INCLUDE_DETAILS ? await importVocabularyDetail(item.word || "") : {};
  const meanings = Array.isArray(item.mean)
    ? item.mean.map((meaning) =>
        compactObject({
          kind: meaning.kind || "",
          meaning: meaning.mean || "",
          exampleIds: Array.isArray(meaning.examples) ? meaning.examples : [],
        })
      )
    : [];

  return compactObject({
    id: `migii-n${level}-javi-u${unit}-${item.id || item._id}`,
    remoteId: item._id || "",
    source: "migii",
    sourceUrl: sourceUrl(level, "javi"),
    level: `JLPT N${level}`,
    levelNumber: level,
    type: "javi",
    typeLabel: TYPE_CONFIG.javi.label,
    unit,
    itemId: item.id,
    title: item.word || "",
    word: item.word || "",
    reading: item.phonetic || "",
    meaning: item.short_mean || meanings.map((entry) => entry.meaning).filter(Boolean).join("; "),
    meanings,
    kanjiDetails: detail.kanjiDetails,
    examples: await normalizeExamples(detail.examples),
    synonyms: detail.synonyms,
    relatedWords: detail.relatedWords,
    han: detail.han,
    audioUrl: await resolveAudioUrl(item.word || ""),
    raw: process.env.MIGII_INCLUDE_RAW === "true" ? item : undefined,
  });
}

async function importVocabularyDetail(word) {
  if (!word) return {};

  const [maziiDetail, kanjiDetails] = await Promise.all([
    importMaziiWordDetail(word),
    importVocabularyKanjiDetails(word),
  ]);

  return compactObject({
    ...maziiDetail,
    kanjiDetails,
  });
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

async function normalizeGrammar(level, unit, item) {
  let detail = null;
  if (INCLUDE_DETAILS && item._id) {
    const payload = await requestJson(`theory/grammar/${apiLang(LANG)}/${level}/detail/${item._id}`);
    detail = payload.data || null;
  }

  const grammar = detail || item;
  const titleHtml = grammar.key || item.key || "";

  return compactObject({
    id: `migii-n${level}-grammar-u${unit}-${grammar.id || item.id || item._id}`,
    remoteId: item._id || grammar._id || "",
    source: "migii",
    sourceUrl: sourceUrl(level, "grammar"),
    level: `JLPT N${level}`,
    levelNumber: level,
    type: "grammar",
    typeLabel: TYPE_CONFIG.grammar.label,
    unit,
    itemId: grammar.id || item.id,
    title: textFromHtml(titleHtml),
    titleHtml,
    meaning: grammar.mean || item.mean || "",
    structureHtml: grammar.structure || "",
    aboutHtml: grammar.about || "",
    audioUrl: await resolveAudioUrl(titleHtml),
    examples: await normalizeExamples(grammar.examples),
    synonyms: grammar.synonyms || [],
    funFact: grammar.fun_fact || [],
    caution: grammar.caution || [],
    raw: process.env.MIGII_INCLUDE_RAW === "true" ? item : undefined,
  });
}

async function normalizeExamples(examples) {
  if (!Array.isArray(examples)) return [];
  const normalized = [];

  for (const example of examples) {
    const text = example.content || example.text || textFromHtml(example.example || "");
    normalized.push(
      compactObject({
        id: example._id || example.id,
        text,
        reading: example.transcription || example.reading || "",
        html: example.example || "",
        meaning: example.mean || example.meaning || "",
        audioUrl: await resolveAudioUrl(text),
      })
    );
  }

  return normalized;
}

const audioCache = new Map();

function audioText(value) {
  return textFromHtml(value).replace(/\s+/g, " ").trim();
}

async function resolveAudioUrl(value) {
  if (!INCLUDE_AUDIO) return "";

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

function dedupeBy(items, keyFn) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const allTheory = [];
const summary = [];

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

async function saveTheory() {
  const validTheory = dedupeBy(
    allTheory.filter((item) => item.id && item.title && item.level && item.type),
    (item) => item.id
  );

  await mkdir(dirname(FINAL_OUTPUT_PATH), { recursive: true });
  await writeFile(FINAL_OUTPUT_PATH, `${JSON.stringify(validTheory, null, 2)}\n`, "utf8");

  if (OUTPUT_DB) {
    await upsertToDb(validTheory);
  }

  return validTheory.length;
}

for (const selectedLevel of SELECTED_LEVELS) {
  const level = levelNumber(selectedLevel);

  for (const type of SELECTED_TYPES) {
    const config = TYPE_CONFIG[type];
    if (!config) {
      throw new Error(`Invalid MIGII_TYPES value "${type}". Use: ${Object.keys(TYPE_CONFIG).join(", ")}`);
    }

    console.log(`Reading JLPT N${level} / ${config.label} units...`);
    const unitList = await importUnitList(type, level);
    summary.push({ level: `JLPT N${level}`, type, total: unitList.total, units: unitList.units.length });

    for (const unit of unitList.units) {
      console.log(`Importing JLPT N${level} / ${config.label} / Unit ${unit.unit} (${unit.total} items)...`);
      allTheory.push(...(await importUnitItems(type, level, unit.unit)));
      const savedCount = await saveTheory();
      console.log(`Saved ${savedCount} theory items so far.`);
    }
  }
}

const finalCount = await saveTheory();

console.log("Migii theory import summary:");
for (const item of summary) {
  console.log(`- ${item.level} / ${TYPE_CONFIG[item.type].label}: ${item.units} units, ${item.total} listed items`);
}
console.log(`Imported ${finalCount} theory items to ${FINAL_OUTPUT_PATH}`);
if (OUTPUT_DB) console.log(`  + upserted to database (MIGII_OUTPUT_DB=true)`);

if (_sql) await _sql.end();
