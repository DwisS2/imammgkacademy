import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { HeadObjectCommand, S3Client } from "@aws-sdk/client-s3";
import postgres from "postgres";

const STATUS_ORDER = ["COMPLETE", "PARTIAL", "FALLBACK", "EMPTY", "INVALID", "NEEDS_SOURCE"];
const outputArg = process.argv.find((arg) => arg.startsWith("--output="));
const outputPath = outputArg ? path.resolve(outputArg.slice("--output=".length)) : null;
const skipR2 = process.argv.includes("--skip-r2");

loadEnvFiles();

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

function loadEnvFiles() {
  for (const filename of [".env.local", ".env"]) {
    const filenamePath = path.resolve(filename);
    if (!fs.existsSync(filenamePath)) continue;

    for (const line of fs.readFileSync(filenamePath, "utf8").split(/\r?\n/)) {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (!match) continue;
      const key = match[1].trim();
      let value = match[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = value;
    }
  }
}

function plainText(value) {
  return String(value ?? "")
    .replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeContent(value) {
  return plainText(value).toLowerCase().replace(/\s+/g, "");
}

function normalizedTranscript(value) {
  const text = plainText(value);
  const start = text.search(/transkrip audio|audio transcript|listening script/i);
  if (start < 0) return "";
  const transcript = text.slice(start).split(/terjemahan\s*(?:\(|:)?\s*(?:indonesia|bahasa indonesia|inggris)|translation\s*(?:\(|:)?\s*(?:indonesian|english)/i)[0];
  return /[\u3040-\u30ff\u3400-\u9fff]/.test(transcript)
    ? transcript.toLowerCase().replace(/\s+/g, "")
    : "";
}

function extractYear(value) {
  return String(value ?? "").match(/\b(20\d{2})\b/)?.[1] ?? null;
}

function extractPeriod(value) {
  const match = String(value ?? "").toLowerCase().match(/\b(july|december)\b/);
  return match?.[1] ?? null;
}

function contentSignals(content, answer) {
  const raw = String(content ?? "");
  const text = plainText(raw);
  const lower = text.toLowerCase();
  const transcript = /transkrip audio|audio transcript|listening script/.test(lower);
  const indonesian = /terjemahan\s*(?:\(|:)?\s*(?:indonesia|bahasa indonesia)|translation\s*(?:\(|:)?\s*indonesian/.test(lower);
  const english = /terjemahan\s*(?:\(|:)?\s*inggris|translation\s*(?:\(|:)?\s*english|english translation/.test(lower);
  const rationale = /(?:^|\s)pembahasan(?:\s|$)|alasan jawaban/.test(lower);
  const answerHeading = /jawaban (?:yang )?benar|correct answer/.test(lower);
  const japanese = /[\u3040-\u30ff\u3400-\u9fff]/.test(text);
  const fallback = /fallback_answer_only|pembahasan fallback|tidak menyediakan transkrip|belum tersedia dari sumber|tips review listening/.test(lower);
  const unsafeHtml = /<script|<iframe|on[a-z]+\s*=|javascript:/i.test(raw);
  const jsonLike = /^[\[{]/.test(raw.trim());
  const displayedAnswer = answerHeading
    ? text.match(/(?:jawaban (?:yang )?benar|correct answer)\s*([A-D])(?:\.|\s|:)/i)?.[1]?.toUpperCase() ?? null
    : null;
  const answerConsistent = displayedAnswer === null || displayedAnswer === answer;

  return {
    transcript,
    indonesian,
    english,
    rationale,
    answerHeading,
    japanese,
    fallback,
    unsafeHtml,
    jsonLike,
    displayedAnswer,
    answerConsistent,
  };
}

function classify(row, audioCheck) {
  const content = String(row.content ?? "").trim();
  const options = Array.isArray(row.options) ? row.options : [];
  const answerIndex = "ABCD".indexOf(row.correct_answer);
  const signals = contentSignals(content, row.correct_answer);
  const invalidReasons = [];

  if (!row.exam_id) invalidReasons.push("exam package is not mapped");
  if (row.exam_level && row.exam_level !== row.level) invalidReasons.push("exam level mismatch");
  if (!/^[A-D]$/.test(row.correct_answer ?? "")) invalidReasons.push("invalid answer key");
  if (options.length < 2 || answerIndex < 0 || answerIndex >= options.length) invalidReasons.push("answer key is outside options");
  if (signals.unsafeHtml || signals.jsonLike) invalidReasons.push("unsafe or unsupported explanation format");
  if (!signals.answerConsistent) invalidReasons.push("displayed answer conflicts with answer key");
  if (row.order_duplicates > 1) invalidReasons.push("duplicate package order_index");
  if (extractYear(row.test_name) !== extractYear(row.test_url)) invalidReasons.push("year differs between package name and URL");
  if (extractPeriod(row.test_name) !== extractPeriod(row.test_url)) invalidReasons.push("period differs between package name and URL");

  if (invalidReasons.length > 0) return { status: "INVALID", signals, invalidReasons };
  if (audioCheck?.state === "missing" && !row.source_audio_url) {
    return { status: "NEEDS_SOURCE", signals, invalidReasons: ["no usable audio or source audio"] };
  }
  if (!content) return { status: "EMPTY", signals, invalidReasons };
  if (row.explanation_status === "fallback_answer_only" || signals.fallback) {
    return { status: "FALLBACK", signals, invalidReasons };
  }

  const complete = signals.transcript
    && signals.indonesian
    && signals.rationale
    && signals.answerHeading
    && signals.japanese
    && signals.answerConsistent
    && audioCheck?.state !== "missing";

  return { status: complete ? "COMPLETE" : "PARTIAL", signals, invalidReasons };
}

async function checkAudio(rows) {
  const urls = [...new Set(rows.map((row) => row.audio_url).filter(Boolean))];
  const result = new Map();
  if (skipR2) {
    for (const url of urls) result.set(url, { state: "skipped" });
    return result;
  }

  const required = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET_NAME"];
  const missingEnv = required.filter((key) => !process.env[key]);
  if (missingEnv.length > 0) throw new Error(`Missing R2 configuration: ${missingEnv.join(", ")}`);

  const client = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });

  let cursor = 0;
  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      const key = url.startsWith("r2://") ? url.slice(5) : null;
      if (!key) {
        result.set(url, { state: "missing", reason: "unsupported audio URL" });
        continue;
      }
      try {
        const response = await client.send(new HeadObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key }));
        result.set(url, response.ContentLength > 0
          ? { state: "available", bytes: Number(response.ContentLength) }
          : { state: "missing", reason: "zero-byte object" });
      } catch (error) {
        result.set(url, { state: "missing", reason: error?.name ?? "HEAD failed" });
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(10, urls.length) }, worker));
  return result;
}

function statusCounts(rows) {
  return Object.fromEntries(STATUS_ORDER.map((status) => [status, rows.filter((row) => row.audit_status === status).length]));
}

function packageLabel(row) {
  const year = extractYear(row.test_name) ?? "unknown";
  const period = extractPeriod(row.test_name);
  const workbook = /workbook/i.test(row.test_name);
  return workbook ? `${year} Workbook` : `${year} ${period === "december" ? "Dec" : period === "july" ? "Jul" : "Other"}`;
}

function buildMarkdown(report) {
  const lines = [
    "# JLPT Listening Integrity Audit",
    "",
    `Generated: ${report.generated_at}`,
    "",
    "Read-only audit. Classification precedence: INVALID, NEEDS_SOURCE, EMPTY, FALLBACK, COMPLETE, PARTIAL.",
    "",
    "## Summary",
    "",
    "| Scope | Total | Complete | Partial | Fallback | Empty | Invalid | Needs source |",
    "|---|---:|---:|---:|---:|---:|---:|---:|",
  ];

  for (const row of [report.summary, ...report.levels]) {
    lines.push(`| ${row.scope} | ${row.total} | ${row.COMPLETE} | ${row.PARTIAL} | ${row.FALLBACK} | ${row.EMPTY} | ${row.INVALID} | ${row.NEEDS_SOURCE} |`);
  }

  lines.push("", "## Package Matrix", "", "| Level | Package | Questions | Mondai | Complete | Partial | Fallback | Empty | Invalid | Needs source |", "|---|---|---:|---|---:|---:|---:|---:|---:|---:|");
  for (const row of report.packages) {
    const mondai = row.mondai.map((item) => `${item.name || "Unspecified"}: ${item.count}`).join("<br>");
    lines.push(`| ${row.level} | ${row.package} | ${row.total} | ${mondai} | ${row.COMPLETE} | ${row.PARTIAL} | ${row.FALLBACK} | ${row.EMPTY} | ${row.INVALID} | ${row.NEEDS_SOURCE} |`);
  }

  lines.push(
    "",
    "## Data Signals",
    "",
    `- Audio objects: ${report.audio.available}/${report.audio.distinct} available; ${report.audio.missing} missing; ${report.audio.cross_package_reuse} reused across packages.`,
    `- Indonesian translation marker: ${report.signals.indonesian_translation}; English translation marker: ${report.signals.english_translation}.`,
    `- Japanese text: ${report.signals.japanese_text}; answer heading: ${report.signals.answer_heading}; rationale heading: ${report.signals.rationale}.`,
    `- Exact explanation reuse across packages: ${report.anomalies.cross_package_duplicate_content.length} groups.`,
    `- Transcript reuse across packages: ${report.anomalies.cross_package_duplicate_transcript.length} groups.`,
    `- Attempt snapshots: ${report.attempt_snapshots.total} across ${report.attempt_snapshots.attempts} attempts; ${report.attempt_snapshots.complete} complete; ${report.attempt_snapshots.content_differs_from_current} content and ${report.attempt_snapshots.key_differs_from_current} keys differ from current source.`,
    "",
    "## Anomalies",
    "",
  );

  if (report.anomalies.invalid_questions.length === 0) lines.push("- No structural INVALID questions detected.");
  for (const item of report.anomalies.invalid_questions) lines.push(`- ${item.id}: ${item.reasons.join("; ")}`);
  for (const item of report.anomalies.cross_package_duplicate_content) {
    lines.push(`- Duplicate content ${item.hash.slice(0, 12)} (${item.questions} questions): ${item.packages.join("; ")}`);
  }
  for (const item of report.anomalies.cross_package_duplicate_transcript) {
    lines.push(`- Duplicate transcript ${item.hash.slice(0, 12)} (${item.questions} questions): ${item.packages.join("; ")}`);
  }
  return `${lines.join("\n")}\n`;
}

async function main() {
  const rows = await sql.unsafe(`
    with order_counts as (
      select test_url, order_index, count(*)::int as total
      from nihonez_questions
      where lower(section_name) = 'listening'
      group by test_url, order_index
    )
    select
      q.id, q.test_name, q.test_url, q.level, q.subsection_name, q.subsection_order,
      q.question_number, q.order_index, q.question_text,
      coalesce(o.options, q.options) as options,
      coalesce(o.correct_answer, q.correct_answer) as correct_answer,
      coalesce(o.explanation, q.explanation_id, q.explanation, '') as content,
      coalesce(q.explanation_status, '') as explanation_status,
      coalesce(o.audio_url, q.audio_url) as audio_url,
      q.source_audio_url, e.id as exam_id, e.level as exam_level,
      coalesce(oc.total, 0)::int as order_duplicates
    from nihonez_questions q
    left join jlpt_mock_exam_question_overrides o on o.question_id = q.id
    left join jlpt_mock_exams e on e.source_url = q.test_url
    left join order_counts oc on oc.test_url = q.test_url and oc.order_index = q.order_index
    where lower(q.section_name) = 'listening'
    order by q.level, q.test_name, q.order_index
  `);

  const audioChecks = await checkAudio(rows);
  const audited = rows.map((row) => {
    const audit = classify(row, audioChecks.get(row.audio_url));
    return { ...row, audit_status: audit.status, signals: audit.signals, invalid_reasons: audit.invalidReasons };
  });

  const packageMap = new Map();
  for (const row of audited) {
    const current = packageMap.get(row.test_url) ?? [];
    current.push(row);
    packageMap.set(row.test_url, current);
  }

  const packages = [...packageMap.values()].map((packageRows) => {
    const first = packageRows[0];
    const mondaiMap = new Map();
    for (const row of packageRows) {
      const numberFromName = plainText(row.subsection_name).match(/\d+/)?.[0];
      const mondaiNumber = Number.isInteger(row.subsection_order) ? row.subsection_order + 1 : numberFromName;
      const key = mondaiNumber ? `Mondai ${mondaiNumber}` : "Unspecified";
      mondaiMap.set(key, (mondaiMap.get(key) ?? 0) + 1);
    }
    return {
      level: first.level,
      package: packageLabel(first),
      test_name: first.test_name,
      test_url: first.test_url,
      total: packageRows.length,
      mondai: [...mondaiMap].map(([name, count]) => ({ name, count })),
      questions: packageRows.map((row) => ({
        id: row.id,
        mondai: Number.isInteger(row.subsection_order) ? row.subsection_order + 1 : null,
        question_number: row.question_number,
        status: row.audit_status,
      })),
      ...statusCounts(packageRows),
    };
  });

  const duplicateMap = new Map();
  for (const row of audited.filter((item) => item.content.trim())) {
    const normalized = normalizeContent(row.content);
    const hash = createHash("sha256").update(normalized).digest("hex");
    const current = duplicateMap.get(hash) ?? [];
    current.push(row);
    duplicateMap.set(hash, current);
  }
  const duplicateContent = [...duplicateMap.entries()]
    .filter(([, duplicateRows]) => new Set(duplicateRows.map((row) => row.test_url)).size > 1)
    .map(([hash, duplicateRows]) => ({
      hash,
      questions: duplicateRows.length,
      statuses: [...new Set(duplicateRows.map((row) => row.audit_status))],
      packages: [...new Set(duplicateRows.map((row) => row.test_name))],
      question_ids: duplicateRows.map((row) => row.id),
    }));

  const transcriptMap = new Map();
  for (const row of audited) {
    const transcript = normalizedTranscript(row.content);
    if (!transcript) continue;
    const hash = createHash("sha256").update(transcript).digest("hex");
    const current = transcriptMap.get(hash) ?? [];
    current.push(row);
    transcriptMap.set(hash, current);
  }
  const duplicateTranscripts = [...transcriptMap.entries()]
    .filter(([, duplicateRows]) => new Set(duplicateRows.map((row) => row.test_url)).size > 1)
    .map(([hash, duplicateRows]) => ({
      hash,
      questions: duplicateRows.length,
      packages: [...new Set(duplicateRows.map((row) => row.test_name))],
      question_ids: duplicateRows.map((row) => row.id),
    }));

  const snapshots = await sql.unsafe(`
    select aq.attempt_id, aq.explanation, aq.correct_answer,
      coalesce(o.explanation, q.explanation_id, q.explanation, '') as current_explanation,
      coalesce(o.correct_answer, q.correct_answer) as current_correct_answer
    from jlpt_mock_exam_attempt_questions aq
    left join nihonez_questions q on q.id = aq.source_question_id
    left join jlpt_mock_exam_question_overrides o on o.question_id = q.id
    where aq.section_code = 'listening'
  `);
  const snapshotSignals = snapshots.map((row) => contentSignals(row.explanation, row.correct_answer));
  const crossPackageAudio = [...new Set(audited.map((row) => row.audio_url))].filter((url) => {
    return new Set(audited.filter((row) => row.audio_url === url).map((row) => row.test_url)).size > 1;
  });

  const overall = statusCounts(audited);
  const report = {
    mode: "read-only",
    generated_at: new Date().toISOString(),
    summary: { scope: "ALL", total: audited.length, ...overall },
    levels: [...new Set(audited.map((row) => row.level))].sort().map((level) => {
      const levelRows = audited.filter((row) => row.level === level);
      return { scope: level, total: levelRows.length, ...statusCounts(levelRows) };
    }),
    packages,
    category_question_ids: Object.fromEntries(STATUS_ORDER.map((status) => [
      status,
      audited.filter((row) => row.audit_status === status).map((row) => ({
        id: row.id,
        level: row.level,
        test_name: row.test_name,
        test_url: row.test_url,
      })),
    ])),
    signals: {
      japanese_text: audited.filter((row) => row.signals.japanese).length,
      indonesian_translation: audited.filter((row) => row.signals.indonesian).length,
      english_translation: audited.filter((row) => row.signals.english).length,
      answer_heading: audited.filter((row) => row.signals.answerHeading).length,
      rationale: audited.filter((row) => row.signals.rationale).length,
    },
    audio: {
      distinct: audioChecks.size,
      available: [...audioChecks.values()].filter((item) => item.state === "available").length,
      missing: [...audioChecks.values()].filter((item) => item.state === "missing").length,
      skipped: [...audioChecks.values()].filter((item) => item.state === "skipped").length,
      cross_package_reuse: crossPackageAudio.length,
      failures: [...audioChecks].filter(([, item]) => item.state === "missing").map(([url, item]) => ({ url, ...item })),
    },
    attempt_snapshots: {
      total: snapshots.length,
      attempts: new Set(snapshots.map((row) => row.attempt_id)).size,
      empty: snapshots.filter((row) => !String(row.explanation ?? "").trim()).length,
      fallback: snapshotSignals.filter((item) => item.fallback).length,
      complete: snapshotSignals.filter((item) => item.transcript && item.indonesian && item.answerHeading && item.rationale && item.japanese && item.answerConsistent).length,
      content_differs_from_current: snapshots.filter((row) => String(row.explanation ?? "") !== String(row.current_explanation ?? "")).length,
      key_differs_from_current: snapshots.filter((row) => row.correct_answer !== row.current_correct_answer).length,
    },
    anomalies: {
      invalid_questions: audited.filter((row) => row.audit_status === "INVALID").map((row) => ({ id: row.id, reasons: row.invalid_reasons })),
      needs_source_questions: audited.filter((row) => row.audit_status === "NEEDS_SOURCE").map((row) => row.id),
      cross_package_duplicate_content: duplicateContent,
      cross_package_duplicate_transcript: duplicateTranscripts,
    },
  };

  if (outputPath) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, outputPath.endsWith(".json") ? `${JSON.stringify(report, null, 2)}\n` : buildMarkdown(report), "utf8");
  }

  console.log(JSON.stringify({
    mode: report.mode,
    output: outputPath,
    summary: report.summary,
    levels: report.levels,
    audio: report.audio,
    attempt_snapshots: report.attempt_snapshots,
    anomaly_counts: {
      invalid_questions: report.anomalies.invalid_questions.length,
      needs_source_questions: report.anomalies.needs_source_questions.length,
      cross_package_duplicate_content: report.anomalies.cross_package_duplicate_content.length,
      cross_package_duplicate_transcript: report.anomalies.cross_package_duplicate_transcript.length,
    },
  }, null, 2));

  if (overall.COMPLETE !== audited.length) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
