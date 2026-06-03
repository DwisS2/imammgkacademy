import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const DEFAULT_BASE_URL = "https://kaigofukushi.kakomonn.com";
const DEFAULT_OUTPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";
const DEFAULT_YEAR_IDS = "2020,2019,2018,2017,2016,2015,2014,2013,2012,2011,2010,2009,2008,2007,2006,2005,2004,2003";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const args = parseArgs(process.argv.slice(2));
const BASE_URL = trimTrailingSlash(args.baseUrl || process.env.KAKOMONN_KAIGO_BASE_URL || DEFAULT_BASE_URL);
const OUTPUT_PATH = args.output || process.env.KAKOMONN_KAIGO_OUTPUT || DEFAULT_OUTPUT_PATH;
const YEAR_IDS = parseNumberList(args.yearIds || process.env.KAKOMONN_KAIGO_YEAR_IDS || DEFAULT_YEAR_IDS);
const IMPORT_LIMIT = Number(args.limit || process.env.KAKOMONN_KAIGO_LIMIT || "0");
const DELAY_MS = Number(args.delayMs || process.env.KAKOMONN_KAIGO_DELAY_MS || "250");
const RESUME = String(args.resume ?? process.env.KAKOMONN_KAIGO_RESUME ?? "1") !== "0";
const INCLUDE_RAW = String(args.includeRaw ?? process.env.KAKOMONN_KAIGO_INCLUDE_RAW ?? "0") === "1";
const FAIL_FAST = String(args.failFast ?? process.env.KAKOMONN_KAIGO_FAIL_FAST ?? "0") === "1";

const SUBJECTS = [
  "人間の尊厳と自立",
  "人間関係とコミュニケーション",
  "社会の理解",
  "介護の基本",
  "コミュニケーション技術",
  "生活支援技術",
  "介護過程",
  "発達と老化の理解",
  "認知症の理解",
  "障害の理解",
  "こころとからだのしくみ",
  "医療的ケア",
  "総合問題",
  "（旧）社会福祉概論",
  "（旧）老人福祉論",
  "（旧）障害者福祉論",
  "（旧）リハビリテーション論",
  "（旧）社会福祉援助技術",
  "（旧）レクリエーション活動援助法",
  "（旧）老人・障害者の心",
  "（旧）家政学概論",
  "（旧）医学一般",
  "（旧）精神保健",
  "（旧）介護概論",
  "（旧）介護技術",
  "（旧）形態別介護技術",
];

if (YEAR_IDS.length === 0) {
  console.error("Missing valid year ids. Example: --year-ids=2020,2019 or KAKOMONN_KAIGO_YEAR_IDS=2020,2019");
  process.exit(1);
}

const cookieJar = new Map();
const savedQuestions = RESUME ? await readExistingQuestions(OUTPUT_PATH) : [];
const questionMap = new Map(savedQuestions.map((question) => [question.id, question]));
const yearIdOrder = new Map(YEAR_IDS.map((yearId, index) => [yearFromYearId(yearId), index]));
const failures = [];

for (const yearId of YEAR_IDS) {
  console.log(`Scraping Kakomonn year id ${yearId}...`);

  try {
    const questionLinks = await crawlQuestionLinks(yearId);
    const selectedLinks = IMPORT_LIMIT > 0 ? questionLinks.slice(0, IMPORT_LIMIT) : questionLinks;
    console.log(`Found ${questionLinks.length} question links. Processing ${selectedLinks.length}.`);

    for (const link of selectedLinks) {
      const id = questionId(yearFromYearId(yearId), link.globalNumber);
      if (RESUME && questionMap.has(id)) {
        console.log(`- ${id} skipped`);
        continue;
      }

      try {
        const html = await requestText(link.url);
        const question = await parseQuestionPage(html, link, yearId);
        questionMap.set(question.id, question);
        console.log(`- ${question.id} ${question.subjectName} ok`);
        await saveQuestions();
        await sleep(DELAY_MS);
      } catch (error) {
        recordFailure({ yearId, url: link.url, message: messageFromError(error) });
        if (FAIL_FAST) throw error;
      }
    }
  } catch (error) {
    recordFailure({ yearId, message: messageFromError(error) });
    if (FAIL_FAST) throw error;
  }
}

await saveQuestions();

console.log(`Saved ${questionMap.size} questions to ${OUTPUT_PATH}`);
if (failures.length > 0) {
  const failurePath = OUTPUT_PATH.replace(/\.json$/i, ".failures.json");
  await writeJson(failurePath, failures);
  console.log(`Saved ${failures.length} failures to ${failurePath}`);
}

async function crawlQuestionLinks(yearId) {
  const pages = new Set([1]);
  const pageHtml = new Map();

  for (let page = 1; page <= Math.max(...pages); page += 1) {
    const path = `/list1/${yearId}?page=${page}`;
    const html = await requestText(path);
    pageHtml.set(page, html);

    for (const match of html.matchAll(new RegExp(`href=["'][^"']*/list1/${yearId}\\?page=(\\d+)`, "gi"))) {
      pages.add(Number(match[1]));
    }
  }

  const links = [];
  for (const [page, html] of [...pageHtml.entries()].sort((a, b) => a[0] - b[0])) {
    for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']*\/questions\/(\d+)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
      const url = new URL(decodeHtmlEntities(match[1]), BASE_URL).toString();
      const text = textFromHtml(match[3]);
      const meta = parseListQuestionText(text);
      links.push({
        url,
        kakomonnQuestionId: Number(match[2]),
        globalNumber: meta.globalNumber || links.length + 1,
        subjectName: meta.subjectName,
        subjectQuestionNumber: meta.subjectQuestionNumber,
        listText: text,
        page,
      });
    }
  }

  return dedupeBy(links, (link) => link.url).sort((a, b) => a.globalNumber - b.globalNumber);
}

async function parseQuestionPage(html, link, yearId) {
  const title = textFromHtml(firstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i));
  const titleMeta = parseTitle(title);
  const whenText = textFromHtml(firstMatch(html, /<p\s+class=["']when["'][^>]*>([\s\S]*?)<\/p>/i));
  const whenMeta = parseWhenText(whenText);
  const problemBlock = firstMatch(html, /<div\s+class=["']problem_detail["'][^>]*>([\s\S]*?)<ul\s+class=["']check["']/i);

  if (!problemBlock) {
    throw new Error("Could not find problem_detail block");
  }

  const subjectName = titleMeta.subjectName || link.subjectName || whenMeta.subjectName || "未分類";
  const examRound = titleMeta.examRound || whenMeta.examRound || "";
  const globalNumber = whenMeta.globalNumber || link.globalNumber || titleMeta.subjectQuestionNumber;
  const promptHtml = extractPromptHtml(problemBlock);
  const choices = extractChoices(problemBlock);
  let explanationHtml = extractExplanationHtml(html);
  let correctChoiceId = extractCorrectChoiceId(explanationHtml, choices);

  if (!correctChoiceId) {
    const answerResult = await requestAnswerResult(html, link.url);
    correctChoiceId = answerResult.correctChoiceId;
    explanationHtml = explanationHtml || answerResult.explanationHtml;
  }

  if (!globalNumber) throw new Error("Missing question number");
  if (!promptHtml) throw new Error("Missing promptHtml");
  if (choices.length === 0) throw new Error("Missing choices");
  if (!correctChoiceId) throw new Error("Missing correctChoiceId");

  const year = yearFromYearId(yearId);
  return compactObject({
    id: questionId(year, globalNumber),
    year,
    examRound: cleanExamRound(examRound),
    subjectId: subjectIdFor(subjectName),
    subjectName,
    number: globalNumber,
    subjectQuestionNumber: whenMeta.subjectQuestionNumber || titleMeta.subjectQuestionNumber || link.subjectQuestionNumber,
    kakomonnYearId: yearId,
    kakomonnQuestionId: link.kakomonnQuestionId,
    promptHtml,
    choices,
    correctChoiceId,
    explanationHtml,
    sourceUrl: link.url,
    ...(INCLUDE_RAW ? { rawProblemHtml: problemBlock } : {}),
  });
}

function extractPromptHtml(problemBlock) {
  return normalizeHtml(firstMatch(problemBlock, /<div\s+class=["']ttl["'][^>]*>([\s\S]*?)<\/div>/i));
}

function extractChoices(problemBlock) {
  const listBlock = firstMatch(problemBlock, /<ul\s+class=["']list["'][^>]*>([\s\S]*?)<\/ul>/i);
  return Array.from(listBlock.matchAll(/<li[^>]*>\s*<div[^>]*>([\s\S]*?)<\/div>\s*<\/li>/gi)).map((match, index) => ({
    id: String(index + 1),
    label: String(index + 1),
    html: normalizeHtml(match[1]),
  }));
}

function extractExplanationHtml(html) {
  const wrap = firstMatch(
    html,
    /<div\s+class=["']expound-wrap["']\s+id=["']js-commentary-wrap["'][^>]*>([\s\S]*?)(?:<div\s+class=["']sect_pager|<div\s+class=["']sect_|\s*<script\b)/i
  );
  const beforeReference = wrap.split(/<div\s+class=["']reference["']/i)[0];
  const cleaned = beforeReference
    .replace(/<p\s+class=["']none_text["'][^>]*>[\s\S]*?<\/p>/gi, "")
    .replace(/<p\s+class=["']num["'][^>]*>[\s\S]*?<\/p>/gi, "");

  const normalized = normalizeHtml(cleaned);
  return /まだ、?解説がありません/.test(textFromHtml(normalized)) ? "" : normalized;
}

function extractCorrectChoiceId(explanationHtml, choices) {
  for (const choice of choices) {
    const block = firstMatch(
      explanationHtml,
      new RegExp(
        `<div\\s+class=["']expound-${escapeRegExp(choice.id)}["'][^>]*>([\\s\\S]*?)(?=<div\\s+class=["']expound-(?:\\d+|bottom)["']|$)`,
        "i"
      )
    );
    const text = textFromHtml(block);
    if (/正解|[〇○]/.test(text) && !/不正解|×\s*(?:正解|[〇○])/.test(text)) return choice.id;
  }

  const answerResult = textFromHtml(firstMatch(explanationHtml, /id=["']response_data03["'][^>]*>([\s\S]*?)<\/div>/i));
  const answerNumber = answerResult.match(/\d+/)?.[0];
  return answerNumber || "";
}

function parseTitle(title) {
  const match = title.match(/介護福祉士の過去問\s*(第\d+回（[^）]+）)\s+(.+?)\s+問(\d+)/);
  if (!match) return {};
  return {
    examRound: match[1],
    subjectName: match[2].trim(),
    subjectQuestionNumber: Number(match[3]),
  };
}

function parseWhenText(text) {
  const match = text.match(/介護福祉士試験\s*(第\d+回（[^）]+）)\s*問(\d+)(?:（(.+?)\s+問(\d+)）)?/);
  if (!match) return {};
  return {
    examRound: match[1],
    globalNumber: Number(match[2]),
    subjectName: match[3]?.trim(),
    subjectQuestionNumber: Number(match[4] || "0") || undefined,
  };
}

function parseListQuestionText(text) {
  const match = text.match(/問\s*(\d+)\s*（(.+?)\s+問\s*(\d+)）/);
  if (!match) return {};
  return {
    globalNumber: Number(match[1]),
    subjectName: match[2].trim(),
    subjectQuestionNumber: Number(match[3]),
  };
}

async function requestText(path) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; kakomonn-kaigo-scraper/1.0)",
      "accept-language": "ja,en;q=0.8,id;q=0.7",
      cookie: cookieHeader(),
    },
  });

  updateCookies(response);

  if (!response.ok) {
    throw new Error(`Request failed ${response.status} for ${url}`);
  }

  return response.text();
}

async function requestAnswerResult(html, referer) {
  const csrfToken = firstMatch(html, /<meta\s+name=["']csrf-token["']\s+content=["']([^"']+)["']/i);
  const studyRandomId = firstMatch(html, /id=["']intStudyRandumId["'][^>]*value=["']([^"']+)["']/i);
  const categoryFlag = firstMatch(html, /id=["']intIdCategoryFlag["'][^>]*value=["']([^"']+)["']/i) || "1";

  if (!csrfToken || !studyRandomId) {
    throw new Error("Missing CSRF token or study id for answer endpoint");
  }

  const response = await fetch(`${BASE_URL}/questions/answer`, {
    method: "POST",
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; kakomonn-kaigo-scraper/1.0)",
      "accept-language": "ja,en;q=0.8,id;q=0.7",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      accept: "application/json, text/javascript, */*; q=0.01",
      origin: BASE_URL,
      "x-csrf-token": csrfToken,
      "x-requested-with": "XMLHttpRequest",
      referer,
      cookie: cookieHeader(),
    },
    body: new URLSearchParams({
      strAnswerData: "1-",
      intStudyRandumId: studyRandomId,
      intIdCategoryFlag: categoryFlag,
    }),
  });

  updateCookies(response);

  if (!response.ok) {
    throw new Error(`Answer endpoint failed ${response.status} for ${referer}`);
  }

  const responseText = await response.text();
  let data;
  try {
    data = JSON.parse(responseText);
  } catch {
    throw new Error(`Answer endpoint did not return JSON for ${referer}: ${responseText.slice(0, 120)}`);
  }
  const explanationHtml = normalizeHtml(data.response_data03 || "");
  const correctChoiceId = textFromHtml(explanationHtml).match(/\d+/)?.[0] || "";

  if (!correctChoiceId) {
    throw new Error(`Answer endpoint response missing correct answer for ${referer}`);
  }

  return { correctChoiceId, explanationHtml };
}

function updateCookies(response) {
  const setCookie = response.headers.getSetCookie?.() || splitSetCookieHeader(response.headers.get("set-cookie"));
  for (const cookie of setCookie) {
    const [pair] = cookie.split(";");
    const [name, ...valueParts] = pair.split("=");
    if (name && valueParts.length > 0) {
      cookieJar.set(name.trim(), valueParts.join("=").trim());
    }
  }
}

function splitSetCookieHeader(header) {
  if (!header) return [];
  return header.split(/,(?=\s*[^;,=\s]+=[^;,]+)/g);
}

function cookieHeader() {
  return Array.from(cookieJar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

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

async function readExistingQuestions(path) {
  try {
    const content = await readFile(path, "utf8");
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isUsableQuestion);
  } catch {
    return [];
  }
}

async function saveQuestions() {
  const questions = Array.from(questionMap.values()).sort(
    (a, b) => (yearIdOrder.get(a.year) ?? 999) - (yearIdOrder.get(b.year) ?? 999) || a.number - b.number
  );
  await writeJson(OUTPUT_PATH, questions);
}

async function writeJson(path, data) {
  await mkdir(dirname(resolve(path)), { recursive: true });
  await writeFile(path, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function normalizeHtml(html) {
  return decodeHtmlEntities(
    absolutizeAssetUrls(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\s*(?:data-[\w-]+|loading|decoding|style)=["'][^"']*["']/gi, "")
        .replace(/\s+class=["'](?:item|text|expound-top|expound-bottom|expound-\d+|expound-txt|h_sentakushi)["']/gi, (match) => match)
        .replace(/<br\s*\/?>/gi, "<br />")
        .replace(/\s+/g, " ")
        .replace(/>\s+</g, "><")
        .trim()
    )
  );
}

function absolutizeAssetUrls(html) {
  return html.replace(/\s(src|href)=["']([^"']+)["']/gi, (_, attr, value) => {
    if (/^(?:https?:|data:|mailto:|tel:|#)/i.test(value)) return ` ${attr}="${value}"`;
    return ` ${attr}="${new URL(value, BASE_URL).toString()}"`;
  });
}

function textFromHtml(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function decodeHtmlEntities(value = "") {
  const named = {
    amp: "&",
    gt: ">",
    lt: "<",
    quot: '"',
    apos: "'",
    nbsp: " ",
    copy: "(c)",
    reg: "(r)",
  };

  return value
    .replace(/&([a-z]+);/gi, (match, name) => named[name.toLowerCase()] ?? match)
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .trim();
}

function cleanExamRound(value) {
  return value.replace(/\s+/g, "").trim();
}

function subjectIdFor(subjectName) {
  const index = SUBJECTS.indexOf(subjectName);
  return index >= 0 ? index + 1 : 0;
}

function firstMatch(value, pattern) {
  return value.match(pattern)?.[1]?.trim() || "";
}

function compactObject(object) {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== "" && value !== undefined));
}

function isUsableQuestion(question) {
  return (
    question &&
    typeof question.id === "string" &&
    Number.isFinite(question.year) &&
    Number.isFinite(question.number) &&
    Array.isArray(question.choices) &&
    question.choices.length > 0
  );
}

function questionId(year, number) {
  return `${year}-${String(number).padStart(3, "0")}`;
}

function yearFromYearId(yearId) {
  return Number(yearId) + 6;
}

function parseNumberList(value) {
  return String(value)
    .split(",")
    .map((item) => Number(item.trim()))
    .filter(Boolean);
}

function parseArgs(values) {
  const parsed = {};
  for (const value of values) {
    const match = value.match(/^--([a-z0-9-]+)(?:=(.*))?$/i);
    if (!match) continue;
    const key = match[1].replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    parsed[key] = match[2] ?? "1";
  }
  return parsed;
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

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function recordFailure(failure) {
  failures.push(failure);
  console.error(`- failed: ${JSON.stringify(failure)}`);
}

function messageFromError(error) {
  return error instanceof Error ? error.message : String(error);
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}
