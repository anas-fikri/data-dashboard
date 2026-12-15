---
id: T-scca
title: 'e2e pivot AC1 gagal: sel bernilai memuat teks status '', Baik'''
status: in_review
profile: standard
created: "2026-12-15T12:38:52Z"
updated: "2026-12-15T15:07:03Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: d4e6e43bd7ab33ee09905c480148a4da1cbbfe05
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T15:03:19Z"
      findings: 0
      tree: 6e6610fc4ac7013ecb1f7d4e1c425bcb40851c075bc80487cb556acfda712b82
evidence:
  check:
    cmd: npm run check
    exit_code: 1
    duration_ms: 223139
    summary: |-
      …t found: DATABASE_URL.\n  -->  schema.prisma:9\n   | \n 8 |   provider = \"postgresql\"\n 9 |   url      = env(\"DATABASE_URL\")\n   | \n\nValidation Error Count: 1","msg":"kuota pengguna tidak terbaca"}
      {"level":40,"time":1797347209683,"service":"data-dashboard","userId":"slow","err":"timeout","msg":"storage per akun gagal dihitung"}
      {"level":40,"time":1797347209685,"service":"data-dashboard","userId":"slow","err":"timeout","msg":"storage per akun gagal dihitung"}
      {"level":40,"time":1797347209685,"service":"data-dashboard","userId":"slow","err":"timeout","msg":"storage per akun gagal dihitung"}
      ⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

      Vitest caught 1 unhandled error during the test run.
      This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

      ⎯⎯⎯⎯⎯⎯ Unhandled Error ⎯⎯⎯⎯⎯⎯⎯
      Error: [vitest-pool]: Worker forks emitted error.
       ❯ EventEmitter.onTaskError node_modules/vitest/dist/chunks/index.DpLw24bj.js:11532:21
       ❯ EventEmitter.emit node:events:519:28
       ❯ ChildProcess.emitUnexpectedExit node_modules/vitest/dist/chunks/index.DpLw24bj.js:11007:22
       ❯ ChildProcess.emit node:events:519:28
       ❯ ChildProcess._handle.onexit node:internal/child_process:293:12

      Caused by: Error: Worker exited unexpectedly with signal SIGKILL during started state while running test file /home/user/data-dashboard/tests/features/ingest/parallel.test.ts
       ❯ ChildProcess.emitUnexpectedExit node_modules/vitest/dist/chunks/index.DpLw24bj.js:11005:33
       ❯ ChildProcess.emit node:events:519:28
       ❯ ChildProcess._handle.onexit node:internal/child_process:293:12

      ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


       Test Files  259 passed | 3 skipped (263)
            Tests  3436 passed | 29 skipped (3473)
           Errors  1 error
         Start at  15:04:33
         Duration  149.34s (tests 80%, import 16%, transform 3%)

          Isolate  263 workers spawned · ~109ms startup each (spawn + environment, per file)
                   at least ~9.49s faster with isolate: false — reuses workers across files instead of one per file
    at: "2026-12-15T15:07:03Z"
    tree: 6e6610fc4ac7013ecb1f7d4e1c425bcb40851c075bc80487cb556acfda712b82
  check_failures: 1
---

## Objective
E2E pivot/pivot-lanjutan/saved-pivot-widgets merah di main: sel pivot kini membawa label status pembaca layar (", Baik", sr-only, fitur warna status), tooltip KPI memuat nama ukuran ("Total Ongkir: …"), dan label ekspor sisa Top N berubah di v1.25.3 (T-tpw2). Sesuaikan tes ke perilaku yang disengaja tanpa mengubah aplikasi.

## Acceptance criteria
- [x] Given project e2e pivot, pivot-lanjutan, widgets, then semua lulus tanpa melewati tes
- [x] Given suite e2e penuh per project (tanpa Firefox/WebKit/pdf), then tidak ada kegagalan baru dari perubahan ini

## Risk
Impact: hanya berkas tes e2e; kode aplikasi tidak berubah.
Security (STRIDE): tidak ada.
Rollback: revert commit tes.
Validation: npx playwright test --project=pivot|pivot-lanjutan|widgets --no-deps + suite penuh per project.

## Notes

- 2026-12-15T15:02:52Z Suite penuh per project (tanpa Firefox/WebKit/pdf): lulus kecuali mapping/period-mapping (gagal konsisten, sudah ada di main, kode aplikasi tidak berubah → task lanjutan) dan recast-segments (gagal sekali, lulus saat diulang). guide-content: hitungan tabel panduan 16 = 5 sejak T-ddvg.
