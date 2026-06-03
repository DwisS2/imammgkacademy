import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const DEFAULT_BASE_URL = "https://kaigo-mondai.si-academy.jp";
const DEFAULT_OUTPUT_PATH = "lib/kaigofukushi/imported-questions-new.json";
const DEFAULT_YEARS = "2025,2024,2023,2022,2021";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const BASE_URL = trimTrailingSlash(process.env.KAIGO_SCRAPE_BASE_URL || DEFAULT_BASE_URL);
const EMAIL = process.env.KAIGO_SCRAPE_EMAIL || process.env.KAIGO_REFERENCE_EMAIL;
const OUTPUT_PATH = process.env.KAIGO_SCRAPE_OUTPUT || DEFAULT_OUTPUT_PATH;
const YEARS = parseNumberList(process.env.KAIGO_SCRAPE_YEARS || process.env.KAIGO_REFERENCE_YEARS || DEFAULT_YEARS);
const IMPORT_LIMIT = Number(process.env.KAIGO_SCRAPE_LIMIT || process.env.KAIGO_IMPORT_LIMIT || "0");
const DELAY_MS = Number(process.env.KAIGO_SCRAPE_DELAY_MS || "250");
const RESUME = process.env.KAIGO_SCRAPE_RESUME !== "0";
const INCLUDE_RAW = process.env.KAIGO_SCRAPE_INCLUDE_RAW === "1";
const FAIL_FAST = process.env.KAIGO_SCRAPE_FAIL_FAST === "1";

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
];

if (!EMAIL) {
  console.error("Missing KAIGO_SCRAPE_EMAIL or KAIGO_REFERENCE_EMAIL in .env / .env.local.");
  process.exit(1);
}

if (YEARS.length === 0) {
  console.error("Missing valid years. Set KAIGO_SCRAPE_YEARS, for example: 2025,2024,2023");
  process.exit(1);
}

const cookieJar = new Map();
const savedQuestions = RESUME ? await readExistingQuestions(OUTPUT_PATH) : [];
const questionMap = new Map(savedQuestions.map((question) => [question.id, question]));
const yearOrder = new Map(YEARS.map((year, index) => [year, index]));
const failures = [];

await login();

for (const year of YEARS) {
  console.log(`Scraping ${year}...`);
  const questionNumbers = await getQuestionNumbers(year);
  const selectedNumbers = IMPORT_LIMIT > 0 ? questionNumbers.slice(0, IMPORT_LIMIT) : questionNumbers;

  console.log(`Found ${questionNumbers.length} question links for ${year}. Processing ${selectedNumbers.length}.`);

  for (const number of selectedNumbers) {
    const id = questionId(year, number);
    if (RESUME && questionMap.has(id)) {
      console.log(`- ${id} skipped`);
      continue;
    }

    try {
      const response = await request(`/q_question_sel/?qno=${number}&ans=0`);
      const html = await response.text();
      const question = parseQuestionPage(html, year, number);
      questionMap.set(question.id, question);
      console.log(`- ${question.id} ${question.subjectName} ok`);
      await saveQuestions();
      await sleep(DELAY_MS);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      failures.push({ id, year, number, message });
      console.error(`- ${id} failed: ${message}`);
      if (FAIL_FAST) throw error;
    }
  }
}

await saveQuestions();

console.log(`Saved ${questionMap.size} questions to ${OUTPUT_PATH}`);
if (failures.length > 0) {
  const failurePath = OUTPUT_PATH.replace(/\.json$/i, ".failures.json");
  await writeJson(failurePath, failures);
  console.log(`Saved ${failures.length} failures to ${failurePath}`);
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

async function login() {
  await request("/mail_login/", { method: "GET" });

  const body = new URLSearchParams({ email: EMAIL, x: "80", y: "20" }).toString();
  const response = await request("/mail_login/", { method: "POST", body });
  const html = await response.text();
  const loginText = textFromHtml(html);

  if (!/過去問題集一覧|q_question_sel|問題集/.test(loginText) && !html.includes("q_question_sel")) {
    throw new Error("Login did not reach the question menu. Check KAIGO_SCRAPE_EMAIL.");
  }
}

async function getQuestionNumbers(year) {
  const response = await request(`/q_question_sel/?y=${year}`);
  const html = await response.text();
  const matches = Array.from(html.matchAll(/href=["'][^"']*q_question_sel\/?\?qno=(\d+)/gi));
  return Array.from(new Set(matches.map((match) => Number(match[1])).filter(Boolean))).sort((a, b) => a - b);
}

function parseQuestionPage(html, year, number) {
  const questionBlock = firstMatch(
    html,
    /<div>\s*<div class=["']amazyu_contents["']>([\s\S]*?)<\/div>\s*<hr\s*\/?>/i
  );
  const answerBlock = firstMatch(
    html,
    /<div id=["']q_answer["'] class=["']amazyu_contents["']>([\s\S]*?)<\/div>\s*(?:<table|<div class=["']ad|<footer|$)/i
  );

  if (!questionBlock || !answerBlock) {
    throw new Error("Could not find question or answer block");
  }

  const examRoundRaw = textFromHtml(firstMatch(questionBlock, /<h2[^>]*>([\s\S]*?)<\/h2>/i) || `${year}`);
  const subjectName = textFromHtml(firstMatch(questionBlock, /<h4[^>]*>([\s\S]*?)<\/h4>/i) || "未分類");
  const promptHtml = extractPromptHtml(questionBlock);
  const choices = extractChoices(questionBlock);
  const correctChoiceId = extractCorrectChoiceId(answerBlock);
  const correctAnswerText = extractCorrectAnswerText(answerBlock, correctChoiceId);
  const explanationHtml = extractExplanationHtml(answerBlock, correctChoiceId, correctAnswerText);

  if (!promptHtml) throw new Error("Missing promptHtml");
  if (choices.length === 0) throw new Error("Missing choices");
  if (!correctChoiceId) throw new Error("Missing correctChoiceId");

  return compactObject({
    id: questionId(year, number),
    year,
    examRound: cleanExamRound(examRoundRaw, year),
    subjectId: subjectIdFor(subjectName),
    subjectName,
    number,
    promptHtml,
    choices,
    correctChoiceId,
    explanationHtml,
    sourceUrl: `${BASE_URL}/q_question_sel/?qno=${number}&ans=0`,
    ...(INCLUDE_RAW ? { rawQuestionHtml: questionBlock, rawAnswerHtml: answerBlock } : {}),
  });
}

function extractPromptHtml(questionBlock) {
  const withoutHeading = questionBlock
    .replace(/<h2[\s\S]*?<\/h2>/gi, "")
    .replace(/<h4[\s\S]*?<\/h4>/gi, "");
  const beforeChoices = withoutHeading.split(/<ol[^>]*class=["'][^"']*q_[^"']*["'][^>]*>/i)[0];
  const prompt = beforeChoices
    .replace(/<span class=["']question-no["'][\s\S]*?<\/span>/gi, "")
    .replace(/^\s*<p>\s*/i, "")
    .replace(/\s*<\/p>\s*$/i, "");

  return normalizeHtml(prompt);
}

function extractChoices(questionBlock) {
  const olBlock =
    firstMatch(questionBlock, /<ol[^>]*class=["'][^"']*q_[^"']*["'][^>]*>([\s\S]*?)<\/ol>/i) ||
    firstMatch(questionBlock, /<ol[^>]*>([\s\S]*?)<\/ol>/i) ||
    "";

  return Array.from(olBlock.matchAll(/<li[^>]*>\s*(?:<span[^>]*>)?([\s\S]*?)(?:<\/span>)?\s*<\/li>/gi)).map(
    (match, index) => ({
      id: String(index + 1),
      label: String(index + 1),
      html: normalizeHtml(match[1]),
    })
  );
}

function extractCorrectChoiceId(answerBlock) {
  return (
    textFromHtml(firstMatch(answerBlock, /<span class=["']right-no["']>([\s\S]*?)<\/span>/i) || "") ||
    textFromHtml(firstMatch(answerBlock, /答え\s*[：:]\s*(\d+)/i) || "") ||
    textFromHtml(firstMatch(answerBlock, /正解\s*[：:]\s*(\d+)/i) || "")
  ).replace(/\D/g, "");
}

function extractCorrectAnswerText(answerBlock, correctChoiceId) {
  const h4 = firstMatch(answerBlock, /<h4[^>]*>([\s\S]*?)<\/h4>/i) || "";
  const afterBreak = firstMatch(h4, /<br\s*\/?>([\s\S]*)/i);
  const h4Text = textFromHtml(afterBreak || h4);
  if (h4Text) return h4Text.replace(/^答え\s*[：:]\s*\d+\s*/, "").trim();

  const choiceAnswer = firstMatch(
    answerBlock,
    new RegExp(`<li[^>]*>\\s*(?:<span[^>]*>)?\\s*${escapeRegExp(correctChoiceId)}[.．、\\s]*([\\s\\S]*?)(?:</span>)?\\s*</li>`, "i")
  );
  return textFromHtml(choiceAnswer || "");
}

function extractExplanationHtml(answerBlock, correctChoiceId, correctAnswerText) {
  const cleaned = normalizeHtml(answerBlock);
  if (cleaned && textFromHtml(cleaned).length > 0) return cleaned;

  const fallback = [`<p>答え：${escapeHtml(correctChoiceId)}</p>`];
  if (correctAnswerText) fallback.push(`<p>${escapeHtml(correctAnswerText)}</p>`);
  return fallback.join("\n");
}

async function request(path, options = {}) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
  const response = await fetch(url, {
    redirect: "manual",
    ...options,
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      "user-agent": "Mozilla/5.0 (compatible; kaigo-tryout-scraper/1.0)",
      "accept-language": "ja,en;q=0.8,id;q=0.7",
      cookie: cookieHeader(),
      ...(options.headers || {}),
    },
  });

  updateCookies(response);

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    const location = response.headers.get("location");
    if (!location) return response;
    const nextUrl = location.startsWith("http") ? location : new URL(location, BASE_URL).toString();
    return request(nextUrl, { method: "GET" });
  }

  if (!response.ok) {
    throw new Error(`Request failed ${response.status} for ${url}`);
  }

  return response;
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

async function saveQuestions() {
  const questions = Array.from(questionMap.values()).sort(
    (a, b) => (yearOrder.get(a.year) ?? 999) - (yearOrder.get(b.year) ?? 999) || a.number - b.number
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
        .replace(/\s*(?:data-[\w-]+|loading|decoding)=["'][^"']*["']/gi, "")
        .replace(/\s+class=["'](?:align\w+|size-[^"']+|wp-[^"']+)["']/gi, "")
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

function decodeHtmlEntities(value) {
  const named = {
    amp: "&",
    gt: ">",
    lt: "<",
    quot: '"',
    apos: "'",
    nbsp: " ",
    copy: "(c)",
  };

  return value
    .replace(/&([a-z]+);/gi, (match, name) => named[name.toLowerCase()] ?? match)
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .trim();
}

function cleanExamRound(value, year) {
  return value.replace(new RegExp(`[（(]\\s*${year}\\s*年\\s*[）)]`, "g"), "").replace(/\s+/g, "").trim();
}

function subjectIdFor(subjectName) {
  const index = SUBJECTS.indexOf(subjectName);
  return index >= 0 ? index + 1 : 0;
}

function firstMatch(value, pattern) {
  return value.match(pattern)?.[1]?.trim() || "";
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

function compactObject(object) {
  return Object.fromEntries(Object.entries(object).filter(([, value]) => value !== "" && value !== undefined));
}

function questionId(year, number) {
  return `${year}-${String(number).padStart(3, "0")}`;
}

function parseNumberList(value) {
  return value
    .split(",")
    .map((item) => Number(item.trim()))
    .filter(Boolean);
}

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}
