---
id: T-9ahg
title: 'Ukuran bersyarat lanjutan: ''Lihat baris data'' ikut syarat ukuran + kunci baris syarat stabil'
status: in_review
profile: standard
tags:
  - widgets
created: "2026-12-15T05:46:34Z"
updated: "2026-12-15T07:12:02Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 2601752c1ce3e61d42f9bf5a1392e6faa745f9b6
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T07:07:08Z"
      findings: 4
      tree: 630da085f2596d2abdd033c1a3ab64d7c05e591c557405db7589cea7f70458b1
    - "n": 2
      by: claude-reviewer-subagent
      at: "2026-12-15T07:08:48Z"
      findings: 3
      tree: 551a0f14164ab07bd3fe6d6a02056a0bafbdb9fb5d1fef7a142168fd0984202c
    - "n": 3
      by: claude-reviewer-subagent
      at: "2026-12-15T07:09:13Z"
      findings: 0
      tree: 551a0f14164ab07bd3fe6d6a02056a0bafbdb9fb5d1fef7a142168fd0984202c
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 183992
    summary: |-
      …":"storage per akun gagal dihitung"}

       Test Files  260 passed | 3 skipped (263)
            Tests  3439 passed | 29 skipped (3468)
         Start at  07:09:56
         Duration  124.85s (tests 83%, import 14%, transform 3%)

          Isolate  263 workers spawned · ~86ms startup each (spawn + environment, per file)
                   at least ~7.45s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.1 audit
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
    at: "2026-12-15T07:12:02Z"
    tree: 551a0f14164ab07bd3fe6d6a02056a0bafbdb9fb5d1fef7a142168fd0984202c
---

## Objective
Temuan Low review T-ddvg: drill 'Lihat baris data' pada grafik berukuran bersyarat menampilkan semua baris kategori (bukan hanya yang memenuhi syarat) tanpa catatan; CondRow memakai key indeks; sunting syarat pada chip yang sudah ada (sekarang hapus lalu buat ulang); desimal eq lewat DOUBLE (selaras filter widget).

## Acceptance criteria
- [ ] Given grafik dengan ukuran bersyarat, when Lihat baris data dibuka, then baris disaring syarat atau ada catatan jelas

## Risk
Impact: jalur klik-tembus widget grafik (service.ts drill) + DashClause varian baru `cond` (sql.ts dashClauses, prune.ts aman: bukan in/range → tidak memangkas); penyusun rumus (state ubah chip).
Security (STRIDE): Tampering/Injection — syarat diambil dari config widget tersimpan di server (bukan body klien), nilai lewat parameter $f<n> (paramValue), kolom lewat ident(c<pos>); Information disclosure — drill hanya memperkecil baris (AND), kolom tetap kolom detail widget (D6).
Rollback: tanpa migrasi; rollback image ke v1.25.0 aman (config widget tidak berubah).
Validation: tests/features/query/calc-cond-drill.test.ts (DuckDB nyata: COUNTIF, bukan+kosong, dua syarat, campuran), e2e calc-widgets T-9ahg (catatan campuran, ubah chip, drill tersaring), kpi-drill.

## Notes

- 2026-12-15T07:01:54Z Drill: syarat ukuran (sama di semua daun, calcDrillWhere) jadi DashClause op cond dengan SQL condExpr yang sama dengan FILTER (WHERE) ukuran; campuran → catatan drill-cond-note. Editor: kunci CondRow stabil, Ubah ukuran/syarat (tombol/Enter), Simpan mengganti chip di tempat. Rilis v1.25.1.
