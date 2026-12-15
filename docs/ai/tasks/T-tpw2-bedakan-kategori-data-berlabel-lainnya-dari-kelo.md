---
id: T-tpw2
title: Bedakan kategori data berlabel (Lainnya) dari kelompok sisa Top N di ekspor dan PDF
status: in_review
profile: standard
profile_pinned: true
goal: G-7
tags:
  - ui
  - query
depends_on:
  - T-071
created: "2026-10-21T15:48:06Z"
updated: "2026-12-15T12:43:36Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: ae8bf609c2ea768b3b52e6309d74f2264517c00f
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T12:39:23Z"
      findings: 0
      tree: a5d52e376f6ec0edb829abac5c49c83526f82e052ce0f4c9472476778d4fefb1
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 251619
    summary: |-
      …"storage per akun gagal dihitung"}

       Test Files  260 passed | 3 skipped (263)
            Tests  3444 passed | 29 skipped (3473)
         Start at  12:40:37
         Duration  177.22s (tests 82%, import 14%, transform 3%)

          Isolate  263 workers spawned · ~120ms startup each (spawn + environment, per file)
                   at least ~10.41s faster with isolate: false — reuses workers across files instead of one per file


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
    at: "2026-12-15T12:43:36Z"
    tree: a5d52e376f6ec0edb829abac5c49c83526f82e052ce0f4c9472476778d4fefb1
---

## Objective
Temuan review T-071 L1: kategori data yang namanya persis '(Lainnya)' tampil identik dengan kelompok sisa Top N di CSV/XLSX dan PDF (di layar dibedakan miring + data-other, dan hanya data asli yang bisa jadi filter silang). Beri penanda yang terbaca di ekspor/PDF, mis. label sistem berbeda atau kolom/keterangan, tanpa mengubah ekspor pivot tanpa Top N.

## Acceptance criteria
- [ ] Given pivot ber-Top N dengan kategori data bernama '(Lainnya)', when diekspor CSV/XLSX atau dicetak PDF, then kelompok sisa Top N dan kategori data itu bisa dibedakan pembaca
- [ ] Given pivot tanpa Top N, then isi ekspor CSV/XLSX tidak berubah (uji regresi)

## Risk
Impact: hanya label baris sisa Top N di CSV/XLSX (pivotGrid) dan varian cetak/PDF (pivot-markup screen=false); layar, filter silang, data tidak berubah.
Security (STRIDE): tidak ada permukaan baru; label konstanta, bukan input pengguna (tidak ada injeksi CSV baru).
Rollback: image v1.25.2; label kembali "(Lainnya)". Tanpa migrasi.
Validation: tests/features/exports/pivot-grid.test.ts (T-tpw2 dua uji: label beda + regresi tanpa Top N), tests/components/pivot-ui.test.ts (cetak).

## Notes
Label ekspor: PIVOT_OTHER_EXPORT_LABEL di src/features/widgets/spec.ts. Panduan 16/18 + satu kalimat. Rilis v1.25.3 (runbook §53).
