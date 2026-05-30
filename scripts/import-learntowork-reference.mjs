import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const BASE_URL = "https://demo.learntowork.app";
const OUTPUT_PATH = "lib/jlpt/imported-questions.json";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const IMPORT_LIMIT = Number(process.env.LTW_IMPORT_LIMIT || "0");
const SELECTED_LEVELS = listEnv("LTW_LEVELS", ["N5"]);
const SELECTED_SECTIONS = listEnv("LTW_SECTIONS", ["Kosakata"]);
const SELECTED_COURSES = listEnv("LTW_COURSES", []);
const SELECTED_QUESTION_URLS = listEnv("LTW_IMPORT_URLS", []);
const FINAL_OUTPUT_PATH = process.env.LTW_OUTPUT_PATH || OUTPUT_PATH;
const STATIC_COOKIE = process.env.LTW_REFERENCE_COOKIE || "";

const LEVEL_ROUTES = {
  N5: "/student/groupcourseslist/2",
  N4: "/student/groupcourseslist/3",
  N3: "/student/groupcourseslist/7",
  N2: "/student/groupcourseslist/8",
  N1: "/student/groupcourseslist/9",
};

const SECTION_ALIASES = {
  Kosakata: ["Kosakata", "語彙"],
  Huruf: ["Huruf", "文字"],
  "Tata bahasa": ["Tata bahasa", "文法"],
  Tantangan: ["Tantangan", "チャレンジ"],
  "Pemahaman Mendengar": ["Pemahaman Mendengar", "聴解"],
  "Pemahaman Membaca": ["Pemahaman Membaca", "読解"],
};

const cookieJar = new Map();

if (STATIC_COOKIE && STATIC_COOKIE !== "cookie_dari_browser_client") {
  for (const cookie of STATIC_COOKIE.split(";")) {
    const [name, ...valueParts] = cookie.trim().split("=");
    if (name && valueParts.length > 0) {
      cookieJar.set(name, valueParts.join("="));
    }
  }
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

function listEnv(name, fallback) {
  const raw = process.env[name];
  if (!raw) return fallback;
  return raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function updateCookies(response) {
  const setCookie = response.headers.getSetCookie?.() || [];
  for (const cookie of setCookie) {
    const [pair] = cookie.split(";");
    const [name, ...valueParts] = pair.split("=");
    if (name && valueParts.length > 0) {
      cookieJar.set(name.trim(), valueParts.join("=").trim());
    }
  }
}

function cookieHeader() {
  return Array.from(cookieJar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

function absoluteUrl(pathOrUrl) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${BASE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

async function request(pathOrUrl) {
  const url = absoluteUrl(pathOrUrl);
  const response = await fetch(url, {
    redirect: "manual",
    headers: {
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "user-agent": "Mozilla/5.0 (compatible; imammgkacademy-learntowork-importer/2.0)",
      cookie: cookieHeader(),
    },
  });

  updateCookies(response);

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    const location = response.headers.get("location");
    if (!location) return response;
    return request(location.startsWith("http") ? location : new URL(location, url).toString());
  }

  if (!response.ok) {
    throw new Error(`Request failed ${response.status} for ${url}`);
  }

  return response;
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

function textFromHtml(html) {
  return decodeHtml(
    String(html || "")
      .replace(/<audio[\s\S]*?<\/audio>/gi, " ")
      .replace(/<rt[\s\S]*?<\/rt>/gi, "")
      .replace(/<rp[\s\S]*?<\/rp>/gi, "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  );
}

function stripFuriganaKeepHtml(html) {
  return decodeHtml(
    String(html || "")
      .replace(/<rt[\s\S]*?<\/rt>/gi, "")
      .replace(/<rp[\s\S]*?<\/rp>/gi, "")
  );
}

function cleanTitle(value) {
  return textFromHtml(value).replace(/\s+/g, " ").trim();
}

function cleanQuestionText(value) {
  return String(value || "")
    .replace(/This browser\/device does not support the HTML5 audio element/gi, " ")
    .replace(/(?:^|\n)\s*["']?\s*>\s*(?=\n|$)/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function extractMediaUrls(html, tagName) {
  const urls = new Set();
  const pattern = new RegExp(`<${tagName}\\b[^>]*\\bsrc=["']([^"']+)["'][^>]*>`, "gi");
  for (const match of String(html || "").matchAll(pattern)) {
    urls.add(absoluteUrl(decodeHtml(match[1])));
  }
  return Array.from(urls);
}

function extractLinks(html, pattern = /.*/) {
  const links = [];
  for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = decodeHtml(match[1]);
    if (!pattern.test(href)) continue;
    links.push({
      href,
      text: cleanTitle(match[2]),
      block: match[0],
    });
  }
  return links;
}

function extractStartUrls(html) {
  const urls = new Set();
  for (const match of html.matchAll(/window\.location\.href\s*=\s*['"]([^'"]*contents-questions\/index\/[^'"]+)['"]/gi)) {
    urls.add(match[1]);
  }
  for (const match of html.matchAll(/href=["']([^"']*contents-questions\/index\/[^"']+)["']/gi)) {
    urls.add(match[1]);
  }
  return Array.from(urls);
}

function matchesSection(link, sectionName) {
  const aliases = SECTION_ALIASES[sectionName] || [sectionName];
  const haystack = `${link.text} ${textFromHtml(link.block)}`;
  return aliases.some((alias) => haystack.includes(alias));
}

function labelForSection(link) {
  const text = `${link.text} ${textFromHtml(link.block)}`;
  for (const [name, aliases] of Object.entries(SECTION_ALIASES)) {
    if (aliases.some((alias) => text.includes(alias))) return name;
  }
  return link.text || "Latihan";
}

async function crawlQuestionUrls() {
  if (SELECTED_QUESTION_URLS.length > 0) {
    return SELECTED_QUESTION_URLS.map((url) => ({
      url,
      level: inferLevelFromUrl(url),
      section: process.env.LTW_DEFAULT_SECTION || "Latihan",
      course: process.env.LTW_DEFAULT_COURSE || "LearnToWork",
    }));
  }

  await request("/");
  const questionUrls = [];

  for (const level of SELECTED_LEVELS) {
    const levelRoute = LEVEL_ROUTES[level];
    if (!levelRoute) {
      console.warn(`Skipping unknown level ${level}. Known levels: ${Object.keys(LEVEL_ROUTES).join(", ")}`);
      continue;
    }

    const levelHtml = await (await request(levelRoute)).text();
    const sectionLinks = extractLinks(levelHtml, /\/student\/courseslist\/\d+\/\d+/).filter((link) =>
      SELECTED_SECTIONS.some((section) => matchesSection(link, section))
    );

    for (const sectionLink of sectionLinks) {
      const section = labelForSection(sectionLink);
      const sectionHtml = await (await request(sectionLink.href)).text();
      const courseLinks = extractLinks(sectionHtml, /\/contents\/index\/\d+/);

      for (const courseLink of courseLinks) {
        const course = cleanTitle(courseLink.block) || courseLink.text || "Course";
        if (SELECTED_COURSES.length > 0 && !SELECTED_COURSES.some((selected) => course.includes(selected))) {
          continue;
        }

        const courseHtml = await (await request(courseLink.href)).text();
        for (const url of extractStartUrls(courseHtml)) {
          questionUrls.push({ url, level: `JLPT ${level}`, section, course });
        }
      }
    }
  }

  return dedupeBy(questionUrls, (item) => item.url);
}

function inferLevelFromUrl() {
  return process.env.LTW_DEFAULT_LEVEL || "JLPT";
}

function parseQuestionPage(html, meta) {
  const panelStartPattern = /<div class="qspanel fr_contentsquestions qspanel\d+"[^>]*>/gi;
  const starts = Array.from(html.matchAll(panelStartPattern)).map((match) => match.index).filter((index) => index !== undefined);
  const endIndex = html.search(/<input type="hidden" name="interrup"|<!-- 中断ダイアログ|<\/form>/i);
  const panels = starts.map((start, index) => {
    const nextStart = starts[index + 1] ?? (endIndex > start ? endIndex : html.length);
    return html.slice(start, nextStart);
  });

  if (panels.length === 0) {
    throw new Error(`No .qspanel questions found in ${meta.url}`);
  }

  return panels.map((panel, index) => parseQuestionPanel(panel, meta, index + 1)).filter(Boolean);
}

function parseQuestionPanel(panel, meta, number) {
  const questionId = panel.match(/name="u_answer(\d+)"/)?.[1] || `${meta.url}-${number}`;
  const title = textFromHtml(
    panel.match(/<!-- タイトル　S -->([\s\S]*?)<!-- タイトル　E -->/i)?.[1] ||
      panel.match(/<div class="ques_title">([\s\S]*?)<\/div>/i)?.[1] ||
      ""
  );
  const body = stripFuriganaKeepHtml(
    panel.match(/<!-- 問題文　S -->([\s\S]*?)<!-- 問題文　E -->/i)?.[1] ||
      panel.match(/<div class="questionsBody">([\s\S]*?)<hr/i)?.[1] ||
      ""
  );
  const bodyText = cleanQuestionText(textFromHtml(body));
  const audioUrl = extractMediaUrls(body, "audio")[0] || "";
  const imageUrls = extractMediaUrls(body, "img");
  const optionBlock =
    panel.match(/<!-- 選択肢　S -->([\s\S]*?)<!-- 選択肢　E -->/i)?.[1] || panel;
  const options = Array.from(
    optionBlock.matchAll(/<div class="option-container">([\s\S]*?)<\/div>\s*<\/div>/gi)
  ).map((match) => {
    const optionHtml = match[1];
    const optionNumber = optionHtml.match(/<div class="option-number">([\s\S]*?)<\/div>/i)?.[1] || "";
    const optionText = optionHtml.replace(/<div class="option-number">[\s\S]*?<\/div>/i, "");
    return {
      number: textFromHtml(optionNumber),
      text: textFromHtml(optionText),
    };
  });
  const answerArgs = panel.match(/answerClick\(\s*\d+\s*,\s*\d+\s*,\s*['"]([^'"]+)['"]\s*,\s*\d+\s*\)/);
  const correctNumber = answerArgs?.[1] || panel.match(/<div class="option-number-answer">\s*([\s\S]*?)\s*<\/div>/i)?.[1];
  const correctAnswer = options.find((option) => option.number === textFromHtml(correctNumber || ""))?.text || "";
  const explanation = textFromHtml(panel.match(/<!-- 解説　S -->([\s\S]*?)<!-- 解説　E -->/i)?.[1] || "");

  if (!bodyText || options.length < 2) return null;

  return {
    id: `ltw-${questionId}`,
    level: meta.level,
    section: meta.section,
    course: meta.course,
    sourceUrl: absoluteUrl(meta.url),
    text: title ? `${title}\n\n${bodyText}` : bodyText,
    audioUrl,
    imageUrls,
    options: options.map((option) => option.text),
    correctAnswer,
    explanation,
    source: "learntowork",
  };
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

function isValidQuestion(question) {
  if (!question.text || question.options.length < 2) return false;
  if (/Auto Renewal|subscription|プラン|利用規約/.test(question.text)) return false;
  return true;
}

const questionUrls = await crawlQuestionUrls();
const selectedQuestionUrls = IMPORT_LIMIT > 0 ? questionUrls.slice(0, IMPORT_LIMIT) : questionUrls;
const allQuestions = [];

console.log(`Found ${questionUrls.length} question pages.`);

for (const meta of selectedQuestionUrls) {
  console.log(`Importing ${meta.level} / ${meta.section} / ${meta.course}: ${meta.url}`);
  const html = await (await request(meta.url)).text();
  allQuestions.push(...parseQuestionPage(html, meta));
}

const validQuestions = dedupeBy(allQuestions.filter(isValidQuestion), (question) => {
  return `${question.level}|${question.section}|${question.text}|${question.options.join("|")}`;
});

await mkdir(dirname(FINAL_OUTPUT_PATH), { recursive: true });
await writeFile(FINAL_OUTPUT_PATH, `${JSON.stringify(validQuestions, null, 2)}\n`, "utf8");

console.log(`Imported ${validQuestions.length} valid questions to ${FINAL_OUTPUT_PATH}`);
