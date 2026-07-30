# JLPT N1 Listening — Master Checkpoint

**Last Updated:** 2026-07-18  
**Global Stats:** complete=121, fallback=33

## Completed Packages

| # | Package | ID | Questions | Complete | Applied | Notes |
|---|---------|----|-----------|----------|---------|-------|
| 1 | Dec 2019 | jlpt-n1-mock-test-december-2019 | 4 | 4/4 | prior | |
| 2 | Dec 2020 | jlpt-n1-mock-test-december-2020 | 16 | 16/16 | prior | |
| 3 | Jul 2021 | jlpt-n1-mock-test-july-2021 | 16 | 16/16 | prior | Scribd source |
| 4 | Jul 2022 | jlpt-n1-mock-test-july-2022 | 16 | 16/16 | prior | |
| 5 | Dec 2022 | jlpt-n1-mock-test-december-2022 | 14 | 14/14 | prior | M5Q2 double-sub |
| 6 | Jul 2023 | jlpt-n1-mock-test-july-2023 | 14 | 14/14 | 2026-07-18 | Fixed syntax err |
| 7 | Jul 2024 | jlpt-n1-mock-test-july-2024 | 13 | 13/13 | prior | |
| 8 | Dec 2024 | jlpt-n1-mock-test-december-2024 | 14 | 14/14 | prior | |
| 9 | Dec 2023 | jlpt-n1-mock-test-december-2023 | 14 | 14/14 | 2026-07-18 | aixinjp source |

## Blocked
| Package | Questions | Reason |
|---------|-----------|--------|
| Dec 2021 | 16 | No text transcript source found |

## Pending
| Package | Questions | Status |
|---------|-----------|--------|
| Dec 2025 | 30 | NEXT |
| Jul 2025 | 2 | pending |
| Workbook Vol.2 2018 | 17 | pending |

## Key Notes
- Scripts: `scripts/apply-jlpt-n1-{package}-listening-transcripts.mjs`
- Data: `scripts/data/jlpt-n1-{package}-listening-transcripts.json`
- Format: `listening-structured-v1` with 5 `<h2>` sections
- Field name: `rationale` (NOT `reasoning`)
- aixinjp.com: use `http` (not `https`) due to self-signed cert
- M5Q2 pattern: two sub-questions sharing same audio → two DB rows
