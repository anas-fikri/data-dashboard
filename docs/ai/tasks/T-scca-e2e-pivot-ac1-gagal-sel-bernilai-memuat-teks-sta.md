---
id: T-scca
title: 'e2e pivot AC1 gagal: sel bernilai memuat teks status '', Baik'''
status: in_review
profile: standard
created: "2026-12-15T12:38:52Z"
updated: "2026-12-15T15:11:21Z"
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
    exit_code: 0
    duration_ms: 250520
    summary: |-
      …:"storage per akun gagal dihitung"}

       Test Files  260 passed | 3 skipped (263)
            Tests  3444 passed | 29 skipped (3473)
         Start at  15:08:25
         Duration  174.22s (tests 82%, import 15%, transform 3%)

          Isolate  263 workers spawned · ~111ms startup each (spawn + environment, per file)
                   at least ~9.61s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.3 audit
      > npm audit --audit-level=high --omit=dev && npm audit --audit-level=critical

      found 0 vulnerabilities
      # npm audit report

      glob  <=14.0.5
      Severity: moderate
      Glob: Absolute `ignore` pattern silently bypassed when `root`/`cwd` path contains braces - https://github.com/advisories/GHSA-c6wh-w8c3-cv3g
      fix available via `npm audit fix --force`
      Will install exceljs@1.7.0, which is a breaking change
      node_modules/glob
        archiver-utils  >=0.2.0
        Depends on vulnerable versions of glob
        node_modules/archiver-utils
        node_modules/zip-stream/node_modules/archiver-utils
          archiver  0.20.0 - 7.0.1
          Depends on vulnerable versions of archiver-utils
          Depends on vulnerable versions of zip-stream
          node_modules/archiver
            exceljs  >=0.3.1
            Depends on vulnerable versions of archiver
            Depends on vulnerable versions of unzipper
            node_modules/exceljs
          zip-stream  0.8.0 - 6.0.1
          Depends on vulnerable versions of archiver-utils
          node_modules/zip-stream
        rimraf  2.3.0 - 3.0.2 || 4.2.0 - 6.1.3
        Depends on vulnerable versions of glob
        node_modules/rimraf

      unzipper  <=0.12.4
      Severity: high
      unzipper: Zip Slip Arbitrary File Write via Sibling-Prefix Path Validation Bypass - https://github.com/advisories/GHSA-2756-j7rr-9464
      fix available via `npm audit fix --force`
      Will install exceljs@1.7.0, which is a breaking change
      node_modules/unzipper

      7 vulnerabilities (5 moderate, 2 high)

      To address issues that do not require attention, run:
        npm audit fix

      To address all issues (including breaking changes), run:
        npm audit fix --force
    at: "2026-12-15T15:11:21Z"
    tree: 6e6610fc4ac7013ecb1f7d4e1c425bcb40851c075bc80487cb556acfda712b82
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
