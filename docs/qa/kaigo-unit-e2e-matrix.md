# Kaigo Unit E2E Coverage Matrix

| Spec | Workflow | Sudah Ada | Perlu Tambah | Risiko Flaky |
|---|---|---:|---|---|
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | CRUD Unit, duplicate, archive/delete guard, cross-subject validation, soft-required unmapped | Ya | UI-only duplicate toast can be added after selectors stabilize | Rendah: tRPC + DB assertions, scoped prefix |
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | Bulk mapping success, duplicate IDs, missing question, mixed subject, inactive/archived Unit rollback | Ya | True concurrent archive mid-transaction needs DB lock harness if required | Rendah |
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | Import legacy, valid Unit code, mismatch rollback | Ya | Browser file upload/import UX smoke | Rendah |
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | Student Unit catalog visibility and counts | Ya | Full visual tab navigation smoke | Rendah |
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | Unit session create, snapshot, frozen membership, resume after archive, cross-user submit denial | Ya | Browser refresh/resume on Unit mode | Rendah |
| `tests/e2e/kaigo-unit/unit-contracts.spec.ts` | Acceptance Unit X -> Unit Y historical/current split | Ya | Monitoring UI drilldown reconciliation | Rendah |
| `tests/e2e/kaigo/student-tryout-regression.spec.ts` | Student tryout selection flow, answer, refresh/resume, history, monitoring | Ya | Unit-mode browser variant | Sedang: browser/session/localStorage |
| `tests/e2e/admin/kaigo-admin-regression.spec.ts` | Bank soal create/search/preview/edit/bulk status/delete guard | Ya | Unit filter/export full-page filter UX | Sedang: table selectors |
| `tests/e2e/kaigo-monitoring.spec.ts` | Kaigo monitoring dashboard/student flow | Ya | Unit filter and snapshot drilldown UI | Sedang |
| `tests/e2e/monitoring/monitoring-regression.spec.ts` | Monitoring CSV and raw DB reconciliation | Ya | Unit column/filter assertion | Rendah |
| `tests/e2e/mogi/mogi-regression.spec.ts` | MOGI dashboard, bank soal, monitoring, riwayat, submit behavior | Ya | Run in release gate after Unit changes if time permits | Sedang: broad UI |
| `tests/e2e/auth/authorization-regression.spec.ts` | Guest/admin route authorization | Ya | Explicit Unit CRUD/import/export IDOR smoke | Rendah |
| `playwright.config.ts` | webServer lifecycle and seeded video/flashcard prerequisites | Ya | Dedicated Kaigo seed avoided; scoped per-test seed used | Sedang: dev server startup |

Release gate commands:

```bash
npm run test:e2e:kaigo-unit
npm run test:e2e:kaigo-unit:repeat
npm run test:e2e:kaigo-unit:parallel
npm run audit:kaigo-unit
npm run test:kaigo-unit:release
```
