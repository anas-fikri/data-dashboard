---
id: T-ddvg
title: 'Ukuran bersyarat di field terhitung (COUNTIF/SUMIF): syarat per ukuran rumus'
status: in_review
profile: standard
tags:
  - widgets
created: "2026-12-15T05:30:59Z"
updated: "2026-12-15T05:48:26Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 7a8656156ac0830c57c6dd8f13df5f8dc3614577
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T05:46:35Z"
      findings: 10
      tree: 81350e7f63547d11c74afff8de6737aafaaf1bfca9d38e205bd5592d15d321a0
    - "n": 2
      by: claude-reviewer-subagent
      at: "2026-12-15T05:48:26Z"
      findings: 4
      tree: c86719d78efa874886adb7487699c9fe5c3f20d7d5794b479cfe6fdcc60e49fe
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 188211
    summary: |-
      …":"storage per akun gagal dihitung"}

       Test Files  259 passed | 3 skipped (262)
            Tests  3430 passed | 29 skipped (3459)
         Start at  05:41:46
         Duration  119.78s (tests 82%, import 15%, transform 3%)

          Isolate  262 workers spawned · ~83ms startup each (spawn + environment, per file)
                   at least ~7.15s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.24.2 audit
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
    at: "2026-12-15T05:43:47Z"
    tree: b60a5a4d0d1a40774648cd152e0a46740b312e9eddab25fb38efc0419dc45752
---

## Objective
Masukan CCO: dashboard butuh formula IF. Jenis paling sering = hitung/jumlah bersyarat (COUNTIF/SUMIFS), mis. % on-time = Jumlah baris [Status = Delivered] ÷ Jumlah baris. Tambah syarat opsional (maks. 3, AND) pada ukuran di field terhitung; dikompilasi ke agregat DuckDB FILTER (WHERE …) dengan nilai lewat parameter, tanpa teks SQL dari user.

## Acceptance criteria
- [ ] Given field terhitung, when ukuran diberi syarat kolom = nilai, then nilai dihitung hanya atas baris yang memenuhi syarat (setara COUNTIFS/SUMIFS, teks tidak peka huruf besar/kecil)
- [ ] Given syarat, when disimpan, then divalidasi server (kolom ada, operator cocok tipe, nilai sesuai tipe, maks. 3 syarat) dan nilai tidak pernah masuk teks SQL
- [ ] Given dataset versi baru dengan posisi kolom berubah, when widget di-remap, then kolom syarat ikut dipetakan
- [ ] Given editor rumus, when user menambah syarat lewat tombol, then chip ukuran menampilkan syarat dan pratinjau nilai memakai syarat

## Risk
(Required for strict profile. Impact:, Security (STRIDE):, Rollback:, Validation:)

## Notes
