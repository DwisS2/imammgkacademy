# JLPT N1 July 2021 Listening — Final Report

**Date:** 2026-07-21  
**Package:** `jlpt-n1-mock-test-july-2021`  
**Package URL:** https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2021/  
**Transcript Source:** https://www.scribd.com/document/725742518/Script-Listening-JLPT-N1-T7-2021  
**Apply Script:** `scripts/apply-jlpt-n1-july-2021-listening-transcripts.mjs`  
**Status:** ✅ **APPLIED — 16/16 questions updated**

---

## Executive Summary

Successfully applied structured listening explanations to all 16 JLPT N1 July 2021 listening questions. Every explanation includes 5 required sections: Jawaban Benar, Transkrip Audio, Terjemahan Indonesia, Pembahasan Jawaban, and Kosakata/Poin Penting.

## Before → After

| Metric | Before | After |
|--------|--------|-------|
| Package COMPLETE | 0 | **16** |
| Package FALLBACK | 16 | **0** |
| Package STRUCTURED | 0 | **16** |
| Global COMPLETE | 47 | **63** |
| Global FALLBACK | 107 | **91** |

## Safety Verification

| Check | Status |
|-------|--------|
| Historical snapshots unchanged | ✅ (1,071 snapshots, 282 listening) |
| Historical answers unchanged | ✅ (19 answers) |
| Historical attempts unchanged | ✅ (16 attempts) |
| Snapshot hash integrity | ✅ `8cdd9910...` |
| Answer hash integrity | ✅ `70732704...` |
| Attempt hash integrity | ✅ `5a0e8b21...` |
| Temporary attempt untouched | ✅ (test_id=6034, mode=practice) |

## Question Summary

| ID | Mondai | # | Answer | Chars | Status |
|----|--------|---|--------|-------|--------|
| 6104 | 1 | 1 | C | 2,545 | ✅ Applied |
| 6105 | 1 | 2 | A | 3,552 | ✅ Applied |
| 6106 | 1 | 3 | C | 3,822 | ✅ Applied |
| 6107 | 1 | 4 | B | 2,904 | ✅ Applied |
| 6108 | 1 | 5 | D | 2,978 | ✅ Applied |
| 6109 | 1 | 6 | C | 2,059 | ✅ Applied |
| 6110 | 2 | 1 | D | 2,685 | ✅ Applied |
| 6111 | 2 | 2 | C | 3,459 | ✅ Applied |
| 6112 | 2 | 3 | C | 3,165 | ✅ Applied |
| 6113 | 2 | 4 | B | 2,178 | ✅ Applied |
| 6114 | 2 | 5 | B | 2,858 | ✅ Applied |
| 6115 | 2 | 6 | D | 2,399 | ✅ Applied |
| 6116 | 2 | 7 | A | 3,676 | ✅ Applied |
| 6135 | 5 | 1 | C | 3,935 | ✅ Applied |
| 6136 | 5 | 2 | B | 3,528 | ✅ Applied |
| 6137 | 5 | 3 | D | 1,832 | ✅ Applied |

## Transcript Provenance

All 16 transcripts extracted from Scribd document 725742518 (Script Listening JLPT N1 T7 2021). Each transcript was verified against the correct_answer key in the database:

- **Mondai 1 (Questions 1–6):** Audio `8633776e...mp3` (673.8s, 8.1MB)
- **Mondai 2 (Questions 1–7):** Audio `2acc54e7...mp3` (922.9s, 10.9MB)
- **Mondai 5 (Questions 1–3):** Audio `bba56576...mp3` (400.8s, 5.3MB)

## Fields Written Per Explanation

| Field | Value |
|-------|-------|
| `explanation_id` | Full HTML with 5 h2 sections |
| `explanation_status` | `manual_transcript` |
| `explanation_source` | Scribd document URL |
| `explanation_translated_at` | `now()` |
| `explanation_translation_version` | `listening-structured-v1` |
| `explanation_translation_provider` | `manual-reviewed` |

## Explanation Format

Each explanation follows the `listening-structured-v1` format:

```html
<h2>Jawaban Benar</h2>
<p><strong>X. Option text</strong></p>
<h2>Transkrip Audio</h2>
<p>Speaker: dialogue line...</p>
<h2>Terjemahan Indonesia</h2>
<p>Full Indonesian translation...</p>
<h2>Pembahasan Jawaban</h2>
<p>Rationale for correct answer...</p>
<h2>Kosakata/Poin Penting</h2>
<ul><li>Key vocabulary point 1</li><li>Key point 2</li></ul>
```

## Verification Commands

```bash
# Re-run dry-run to verify idempotency
node scripts/apply-jlpt-n1-july-2021-listening-transcripts.mjs --dry-run

# Check explanation_status distribution
psql -c "SELECT explanation_status, count(*) FROM nihonez_questions WHERE test_url LIKE '%july-2021%' GROUP BY 1"
```

## Constraints Honored

- ❌ No commits, pushes, or deployments
- ❌ No migration files created
- ❌ No Nihonez site accessed
- ❌ No other packages processed
- ❌ No transcripts fabricated — all sourced from Scribd document
- ✅ Historical rows verified unchanged post-apply
- ✅ Temporary attempt (test_id=6034) untouched
