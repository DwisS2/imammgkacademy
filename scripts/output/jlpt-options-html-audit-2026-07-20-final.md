# JLPT Listening options/options_html Integrity Audit

Generated: 2026-07-20T16:48:17.958Z

## Contract

- Scope: all runtime-effective Listening questions, including overrides.
- Labels derive from array indexes (`A`, `B`, `C`, ...). Both representations must have the same count, order, and normalized visible text.
- HTML is parsed with `htmlparser2`; entities are decoded and whitespace is collapsed before comparison.
- This audit is read-only and performs no correction.

## Summary

Total: **1247**

| Classification | Count |
| --- | ---: |
| MATCH | 1219 |
| ORDER_MISMATCH | 0 |
| TEXT_MISMATCH | 0 |
| MISSING_OPTIONS_HTML | 28 |
| INVALID_HTML | 0 |
| UNPARSABLE | 0 |
| CORRECT_ANSWER_MISSING | 0 |

## By Level

| Level | Total | Match | Anomalies |
| --- | ---: | ---: | ---: |
| N1 | 186 | 186 | 0 |
| N2 | 348 | 348 | 0 |
| N3 | 272 | 272 | 0 |
| N4 | 284 | 256 | 28 |
| N5 | 157 | 157 | 0 |

## By Package

| Package | Level | Total | Match | Anomalies |
| --- | --- | ---: | ---: | ---: |
| JLPT N1 Mock Test - December 2024 - Nihonez | N1 | 14 | 14 | 0 |
| JLPT N1 Mock Test – December 2019 - Nihonez | N1 | 4 | 4 | 0 |
| JLPT N1 Mock Test – December 2020 - Nihonez | N1 | 16 | 16 | 0 |
| JLPT N1 Mock Test – December 2021 - Nihonez | N1 | 16 | 16 | 0 |
| JLPT N1 Mock Test – December 2022 - Nihonez | N1 | 14 | 14 | 0 |
| JLPT N1 Mock Test – December 2023 - Nihonez | N1 | 14 | 14 | 0 |
| JLPT N1 Mock Test – December 2025 - Nihonez | N1 | 30 | 30 | 0 |
| JLPT N1 Mock Test – July 2021 - Nihonez | N1 | 16 | 16 | 0 |
| JLPT N1 Mock Test – July 2022 - Nihonez | N1 | 16 | 16 | 0 |
| JLPT N1 Mock Test – July 2023 - Nihonez | N1 | 14 | 14 | 0 |
| JLPT N1 Mock Test – July 2024 - Nihonez | N1 | 13 | 13 | 0 |
| JLPT N1 Mock Test – July 2025 - Nihonez | N1 | 2 | 2 | 0 |
| JLPT Practice Workbook Vol. 2 (2018) – N1 - Nihonez | N1 | 17 | 17 | 0 |
| JLPT N2 Mock Test – December 2016 - Nihonez | N2 | 32 | 32 | 0 |
| JLPT N2 Mock Test – December 2017 - Nihonez | N2 | 4 | 4 | 0 |
| JLPT N2 Mock Test – December 2018 - Nihonez | N2 | 12 | 12 | 0 |
| JLPT N2 Mock Test – December 2019 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – December 2020 - Nihonez | N2 | 30 | 30 | 0 |
| JLPT N2 Mock Test – December 2021 - Nihonez | N2 | 8 | 8 | 0 |
| JLPT N2 Mock Test – December 2022 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – December 2023 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – December 2024 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – December 2025 - Nihonez | N2 | 30 | 30 | 0 |
| JLPT N2 Mock Test – July 2016 - Nihonez | N2 | 32 | 32 | 0 |
| JLPT N2 Mock Test – July 2017 - Nihonez | N2 | 15 | 15 | 0 |
| JLPT N2 Mock Test – July 2018 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2019 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2021 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2022 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2023 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2024 - Nihonez | N2 | 14 | 14 | 0 |
| JLPT N2 Mock Test – July 2025 - Nihonez | N2 | 30 | 30 | 0 |
| JLPT Practice Workbook Vol. 2 (2018) – N2 - Nihonez | N2 | 15 | 15 | 0 |
| JLPT N3 Mock Test – December 2017 - Nihonez | N3 | 28 | 28 | 0 |
| JLPT N3 Mock Test – December 2019 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – December 2020 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – December 2021 - Nihonez | N3 | 14 | 14 | 0 |
| JLPT N3 Mock Test – December 2022 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – December 2023 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – December 2024 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – December 2025 - Nihonez | N3 | 28 | 28 | 0 |
| JLPT N3 Mock Test – July 2019 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – July 2021 - Nihonez | N3 | 12 | 12 | 0 |
| JLPT N3 Mock Test – July 2022 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – July 2023 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N3 Mock Test – July 2024 - Nihonez | N3 | 19 | 19 | 0 |
| JLPT N3 Mock Test – July 2025 - Nihonez | N3 | 27 | 27 | 0 |
| JLPT Practice Workbook Vol. 2 (2018) – N3 - Nihonez | N3 | 16 | 16 | 0 |
| JLPT N4 Mock Test – 2010-2011 - Nihonez | N4 | 15 | 15 | 0 |
| JLPT N4 Mock Test – December 2013 - Nihonez | N4 | 28 | 0 | 28 |
| JLPT N4 Mock Test – December 2021 - Nihonez | N4 | 15 | 15 | 0 |
| JLPT N4 Mock Test – December 2024 - Nihonez | N4 | 28 | 28 | 0 |
| JLPT N4 Mock Test – December 2025 - Nihonez | N4 | 28 | 28 | 0 |
| JLPT N4 Mock Test – July 2013 - Nihonez | N4 | 15 | 15 | 0 |
| JLPT N4 Mock Test – July 2014 - Nihonez | N4 | 20 | 20 | 0 |
| JLPT N4 Mock Test – July 2017 - Nihonez | N4 | 20 | 20 | 0 |
| JLPT N4 Mock Test – July 2021 - Nihonez | N4 | 20 | 20 | 0 |
| JLPT N4 Mock Test – July 2024 - Nihonez | N4 | 20 | 20 | 0 |
| JLPT N4 Mock Test – July 2025 - Nihonez | N4 | 28 | 28 | 0 |
| JLPT Practice Workbook (published 2012) – N4 - Nihonez | N4 | 28 | 28 | 0 |
| JLPT Practice Workbook Vol. 2 (2018) – N4 - Nihonez | N4 | 19 | 19 | 0 |
| JLPT N5 Mock Test – 2010-2011 - Nihonez | N5 | 24 | 24 | 0 |
| JLPT N5 Mock Test – December 2012 - Nihonez | N5 | 18 | 18 | 0 |
| JLPT N5 Mock Test – December 2021 - Nihonez | N5 | 18 | 18 | 0 |
| JLPT N5 Mock Test – December 2025 - Nihonez | N5 | 24 | 24 | 0 |
| JLPT N5 Mock Test – July 2013 - Nihonez | N5 | 18 | 18 | 0 |
| JLPT N5 Mock Test – July 2017 - Nihonez | N5 | 18 | 18 | 0 |
| JLPT N5 Mock Test – July 2024 - Nihonez | N5 | 13 | 13 | 0 |
| JLPT N5 Mock Test – July 2025 - Nihonez | N5 | 24 | 24 | 0 |

## Anomalies

| ID | Package | Mondai | No. | Status | Reason |
| --- | --- | ---: | ---: | --- | --- |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9734 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 1 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9735 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 2 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9736 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 3 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9737 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 4 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9738 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 5 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9739 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 6 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9740 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 7 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9741 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 8 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9747 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 1 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9748 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 2 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9749 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 3 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9750 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 4 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9751 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 5 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9752 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 6 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9753 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 7 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9754 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 1 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9755 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 2 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9756 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 3 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9757 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 4 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9758 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 5 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9764 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 1 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9765 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 2 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9766 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 3 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9767 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 4 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9768 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 5 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9769 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 6 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9770 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 7 | MISSING_OPTIONS_HTML | options_html is absent or empty |
| nihonez-n4-jlpt-n4-mock-test-december-2013-9771 | JLPT N4 Mock Test – December 2013 - Nihonez | 0 | 8 | MISSING_OPTIONS_HTML | options_html is absent or empty |
