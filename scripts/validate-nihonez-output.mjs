import { readFile } from "node:fs/promises";

const levels = (process.env.NIHONEZ_LEVELS || "N5,N4,N3,N2,N1")
  .split(",")
  .map((level) => level.trim().toUpperCase())
  .filter(Boolean);
const strict = process.env.NIHONEZ_VALIDATE_STRICT !== "0";
let failed = false;

for (const level of levels) {
  const path = `scripts/output/nihonez-${level.toLowerCase()}.json`;
  let questions;

  try {
    questions = JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    console.error(`${level}: cannot read ${path}: ${error.message}`);
    failed = true;
    continue;
  }

  if (!Array.isArray(questions)) {
    console.error(`${level}: root value must be an array`);
    failed = true;
    continue;
  }

  const ids = new Set();
  const errors = [];
  const warnings = [];
  const sections = new Map();

  for (const [index, question] of questions.entries()) {
    const label = question?.id || `item ${index + 1}`;
    const requiredStrings = ["id", "testName", "testUrl", "level", "sectionName", "questionText", "correctAnswer"];
    for (const field of requiredStrings) {
      if (typeof question?.[field] !== "string" || !question[field].trim()) {
        errors.push(`${label}: ${field} is required`);
      }
    }
    if (question?.level !== level) errors.push(`${label}: level must be ${level}`);
    if (!Array.isArray(question?.options) || question.options.length < 2) {
      errors.push(`${label}: options must contain at least 2 items`);
    } else if (question.options.some((option) => typeof option !== "string" || !option.trim())) {
      errors.push(`${label}: options contain an empty/non-string value`);
    } else if (new Set(question.options).size !== question.options.length) {
      warnings.push(`${label}: source contains duplicate options`);
    }
    if (ids.has(question?.id)) errors.push(`${label}: duplicate id`);
    ids.add(question?.id);
    if (!Number.isInteger(question?.questionNumber) || question.questionNumber < 1) {
      warnings.push(`${label}: invalid questionNumber`);
    }
    if (!question?.scrapedAt || Number.isNaN(Date.parse(question.scrapedAt))) {
      warnings.push(`${label}: scrapedAt is missing or invalid`);
    }
    if (!question?.explanation) warnings.push(`${label}: explanation is empty`);
    if (!/^[A-D]$/i.test(question?.correctAnswer || "")) {
      warnings.push(`${label}: correctAnswer is not A-D`);
    }
    const explainedAnswer = question?.explanation?.match(
      /(?:\*\*)?Correct Answer(?:\*\*)?\s*(?:Answer\s*)?([1-4])(?:\b|:)/i,
    )?.[1];
    if (explainedAnswer && String.fromCharCode(64 + Number(explainedAnswer)) !== question.correctAnswer) {
      warnings.push(`${label}: correctAnswer conflicts with explanation`);
    }
    const section = question?.sectionName || "(missing)";
    sections.set(section, (sections.get(section) || 0) + 1);
  }

  console.log(`${level}: ${questions.length} questions; sections: ${[...sections].map(([name, count]) => `${name}=${count}`).join(", ") || "none"}`);
  for (const error of errors) console.error(`  ERROR ${error}`);
  for (const warning of warnings.slice(0, 20)) console.warn(`  WARN  ${warning}`);
  if (warnings.length > 20) console.warn(`  WARN  ... ${warnings.length - 20} more warnings`);
  if (errors.length || (strict && warnings.length)) failed = true;
}

if (failed) process.exitCode = 1;
