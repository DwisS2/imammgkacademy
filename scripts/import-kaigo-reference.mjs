import { readFile, writeFile } from "node:fs/promises";

const BASE_URL = "https://kaigo-mondai.si-academy.jp";
const OUTPUT_PATH = "lib/kaigofukushi/imported-questions.json";
const DEFAULT_YEARS = "2025,2024,2023,2022,2021";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const EMAIL = process.env.KAIGO_REFERENCE_EMAIL;
const YEARS = (process.env.KAIGO_REFERENCE_YEARS || DEFAULT_YEARS)
  .split(",")
  .map((year) => Number(year.trim()))
  .filter(Boolean);
const IMPORT_LIMIT = Number(process.env.KAIGO_IMPORT_LIMIT || "0");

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
  console.error("Missing KAIGO_REFERENCE_EMAIL in environment, .env, or .env.local.");
  process.exit(1);
}

const cookieJar = new Map();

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

function updateCookies(response) {
  const setCookie = response.headers.getSetCookie?.() || [];
  for (const cookie of setCookie) {
    const [pair] = cookie.split(";");
    const [name, value] = pair.split("=");
    if (name && value) {
      cookieJar.set(name.trim(), value.trim());
    }
  }
}

function cookieHeader() {
  return Array.from(cookieJar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    redirect: "manual",
    ...options,
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      "user-agent": "Mozilla/5.0 (compatible; imammgkacademy-importer/1.0)",
      cookie: cookieHeader(),
      ...(options.headers || {}),
    },
  });

  updateCookies(response);

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    const location = response.headers.get("location");
    if (!location) return response;
    const nextPath = location.startsWith(BASE_URL) ? location.slice(BASE_URL.length) : location;
    return request(nextPath, { method: "GET" });
  }

  if (!response.ok) {
    throw new Error(`Request failed ${response.status} for ${path}`);
  }

  return response;
}

function decodeHtml(value) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&#8211;/g, "-")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function textFromHtml(html) {
  return decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  );
}

function matchFirst(value, pattern, fallback = "") {
  return value.match(pattern)?.[1]?.trim() || fallback;
}

function parseQuestionPage(html, year, number) {
  const questionBlock = matchFirst(
    html,
    /<div><div class="amazyu_contents">([\s\S]*?)<\/div><hr\s*\/?>/,
    ""
  );
  const answerBlock = matchFirst(
    html,
    /<div id="q_answer" class="amazyu_contents">([\s\S]*?)<\/div><table/,
    ""
  );

  if (!questionBlock || !answerBlock) {
    throw new Error(`Could not parse question ${year}-${number}`);
  }

  const examRoundRaw = textFromHtml(matchFirst(questionBlock, /<h2[^>]*>([\s\S]*?)<\/h2>/, `${year}`));
  const subjectName = textFromHtml(matchFirst(questionBlock, /<h4[^>]*>([\s\S]*?)<\/h4>/, "未分類"));
  const subjectId = Math.max(1, SUBJECTS.indexOf(subjectName) + 1);
  const promptHtml = decodeHtml(
    matchFirst(
      questionBlock,
      /<span class="question-no">[\s\S]*?<\/span>\s*<\/p>\s*<p>([\s\S]*?)<\/p>/,
      ""
    )
  );
  const choiceMatches = Array.from(questionBlock.matchAll(/<li>\s*<span>([\s\S]*?)<\/span>\s*<\/li>/g));
  const choices = choiceMatches.map((match, index) => ({
    id: String(index + 1),
    label: String(index + 1),
    html: decodeHtml(match[1]),
  }));
  const correctChoiceId = textFromHtml(matchFirst(answerBlock, /<span class="right-no">(\d+)<\/span>/, ""));
  const correctAnswerText = textFromHtml(
    matchFirst(answerBlock, /<h4>[\s\S]*?<br\s*\/?>([\s\S]*?)<\/h4>/, "")
  );

  if (!promptHtml || choices.length === 0 || !correctChoiceId) {
    throw new Error(`Incomplete question ${year}-${number}`);
  }

  return {
    id: `${year}-${String(number).padStart(3, "0")}`,
    year,
    examRound: examRoundRaw.replace(`（${year}年）`, "").trim(),
    subjectId,
    subjectName,
    number,
    promptHtml,
    choices,
    correctChoiceId,
    explanationHtml: correctAnswerText ? `正解: ${correctAnswerText}` : "",
  };
}

async function login() {
  await request("/mail_login/", { method: "GET" });
  const body = new URLSearchParams({ email: EMAIL, x: "80", y: "20" }).toString();
  const response = await request("/mail_login/", { method: "POST", body });
  const html = await response.text();
  if (!html.includes("過去問題集一覧")) {
    throw new Error("Login did not reach q_menu. Check KAIGO_REFERENCE_EMAIL.");
  }
}

async function importYear(year) {
  const start = await request(`/q_question_sel/?y=${year}`);
  const startHtml = await start.text();
  const questionLinks = Array.from(startHtml.matchAll(/href="[^"]*q_question_sel\?qno=(\d+)/g)).map((match) =>
    Number(match[1])
  );
  const numbers = Array.from(new Set(questionLinks)).filter(Boolean);
  const selectedNumbers = IMPORT_LIMIT > 0 ? numbers.slice(0, IMPORT_LIMIT) : numbers;
  const questions = [];

  for (const number of selectedNumbers) {
    const answerResponse = await request(`/q_question_sel/?qno=${number}&ans=0`);
    const answerHtml = await answerResponse.text();
    questions.push(parseQuestionPage(answerHtml, year, number));
  }

  return questions;
}

await login();
const allQuestions = [];

for (const year of YEARS) {
  console.log(`Importing ${year}...`);
  allQuestions.push(...(await importYear(year)));
  await writeFile(OUTPUT_PATH, `${JSON.stringify(allQuestions, null, 2)}\n`, "utf8");
  console.log(`Saved ${allQuestions.length} questions so far.`);
}

await writeFile(OUTPUT_PATH, `${JSON.stringify(allQuestions, null, 2)}\n`, "utf8");
console.log(`Imported ${allQuestions.length} valid questions to ${OUTPUT_PATH}`);
