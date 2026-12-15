---
id: T-vxp0
title: 'e2e mapping/period-mapping gagal konsisten: setelah petakan halaman tetap di /pemetaan (''Tidak ada file yang perlu dipe…'
status: in_review
profile: standard
created: "2026-12-15T15:02:49Z"
updated: "2026-12-15T16:26:21Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 198e4423bde952abf6158821183d1ecdf2ce8a8c
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T16:22:35Z"
      findings: 0
      tree: 7a23ae6c00c72fbb24e54e4e57443a3286de379ca3ae6feba61753ed9f36db79
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 223672
    summary: |-
      …:"storage per akun gagal dihitung"}

       Test Files  261 passed | 3 skipped (264)
            Tests  3450 passed | 29 skipped (3479)
         Start at  16:23:47
         Duration  152.57s (tests 83%, import 14%, transform 3%)

          Isolate  264 workers spawned · ~107ms startup each (spawn + environment, per file)
                   at least ~9.29s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.4 audit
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
    at: "2026-12-15T16:26:21Z"
    tree: 7a23ae6c00c72fbb24e54e4e57443a3286de379ca3ae6feba61753ed9f36db79
---

## Objective
Setelah Simpan pemetaan, halaman pemetaan tidak pindah ke dataset dan tidak menampilkan tinjauan/galat: route GET /api/datasets/[id]/mapping/[jobId] membalas 404 untuk semua status akhir (regresi T-r5tm, sejak v1.21). Kembalikan status akhir apa adanya.

## Acceptance criteria
- [x] Given job pemetaan selesai/perlu ditinjau/gagal, when halaman polling statusnya, then route membalas 200 dengan status itu (pindah ke dataset / tinjauan / galat)
- [x] Given e2e mapping dan period-mapping, then lulus

## Risk
Impact: satu route status job pemetaan; halaman pemetaan kembali menerima status akhir.
Security (STRIDE): Information disclosure — status hanya untuk pemilik (mappingStatus memeriksa userId/dataset/job, sama seperti sebelum T-r5tm); 404 untuk bukan pemilik tetap.
Rollback: image v1.25.3. Tanpa migrasi.
Validation: tests/features/versions/mapping-status-route.test.ts (gagal 4/6 tanpa perbaikan), e2e mapping 7/7, period-mapping 3/3.

## Notes
