---
id: T-9ahg
title: 'Ukuran bersyarat lanjutan: ''Lihat baris data'' ikut syarat ukuran + kunci baris syarat stabil'
status: done
profile: strict
tags:
  - widgets
created: "2026-12-15T05:46:34Z"
updated: "2026-12-15T07:16:35Z"
closed: "2026-12-15T07:16:35Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 2601752c1ce3e61d42f9bf5a1392e6faa745f9b6
paths:
  - CHANGELOG.md
  - content/panduan/16-perhitungan-seperti-pivottable.md
  - content/panduan/18-editor-perhitungan-pivot.md
  - docs/runbook-deploy.md
  - package-lock.json
  - package.json
  - src/components/dashboards/calc-editor-model.ts
  - src/components/dashboards/calc-editor.tsx
  - src/components/widgets/chart-widget.tsx
  - src/components/widgets/drill-dialog.tsx
  - src/features/query/filters.ts
  - src/features/query/service.ts
  - src/features/query/sql.ts
  - src/features/query/widget.ts
  - src/features/whats-new/entries.ts
  - src/features/widgets/calc.ts
  - tests/components/calc-cond-model.test.ts
  - tests/e2e/calc-widgets.spec.ts
  - tests/features/query/calc-cond-drill.test.ts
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
  commits:
    - "2601752"
    - 47248fe
    - 5598f10
    - 5fd5328
    - 64f7582
    - 86c802c
    - "8872e22"
    - 98e58c9
    - 9f4eb7c
    - b6e7043
    - dba6665
  acceptance:
    total: 1
    done: 1
  audit:
    at: "2026-12-15T07:12:03Z"
    passed: true
    tree: 551a0f14164ab07bd3fe6d6a02056a0bafbdb9fb5d1fef7a142168fd0984202c
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 452 dirs visited, 2591 inodes visited, 1 Extract calls, 66.87296ms elapsed, 66.873337ms wall time
          Loaded filter from: /home/user/data-dashboard/osv-scanner.toml
          Loaded npm local db from /root/.cache/osv-scanner/npm/all.zip
          GHSA-c6wh-w8c3-cv3g and 1 alias have been filtered out because: glob 7.2.3 hanya lewat exceljs (devDependency, dipakai e2e untuk menulis fixture xlsx). Celah: pola ignore absolut saat root/cwd berisi kurung kurawal — tidak dipakai. Perbaikan butuh glob 14 (mayor) yang memutus archiver/exceljs.
          GHSA-2756-j7rr-9464 and 1 alias have been filtered out because: unzipper 0.10.14 hanya lewat exceljs (devDependency, e2e). Zip Slip saat mengekstrak arsip tak tepercaya — e2e hanya membaca/menulis xlsx buatan sendiri, tidak pernah mengekstrak ke disk. Perbaikan butuh unzipper 0.12 (API berbeda dari yang dipakai exceljs 4.4).
          Filtered 2 vulnerabilities from output
          No issues found
      - name: npm audit (prod high, dev critical)
        exit_code: 0
        summary: |-
          …vel=critical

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
      - name: aitk secret scan (tracked files)
        exit_code: 0
---

## Objective
Temuan Low review T-ddvg: drill 'Lihat baris data' pada grafik berukuran bersyarat menampilkan semua baris kategori (bukan hanya yang memenuhi syarat) tanpa catatan; CondRow memakai key indeks; sunting syarat pada chip yang sudah ada (sekarang hapus lalu buat ulang); desimal eq lewat DOUBLE (selaras filter widget).

## Acceptance criteria
- [x] Given grafik dengan ukuran bersyarat, when Lihat baris data dibuka, then baris disaring syarat atau ada catatan jelas

## Risk
Impact: jalur klik-tembus widget grafik (service.ts drill) + DashClause varian baru `cond` (sql.ts dashClauses, prune.ts aman: bukan in/range → tidak memangkas); penyusun rumus (state ubah chip).
Security (STRIDE): Tampering/Injection — syarat diambil dari config widget tersimpan di server (bukan body klien), nilai lewat parameter $f<n> (paramValue), kolom lewat ident(c<pos>); Information disclosure — drill hanya memperkecil baris (AND), kolom tetap kolom detail widget (D6).
Rollback: tanpa migrasi; rollback image ke v1.25.0 aman (config widget tidak berubah).
Validation: tests/features/query/calc-cond-drill.test.ts (DuckDB nyata: COUNTIF, bukan+kosong, dua syarat, campuran), e2e calc-widgets T-9ahg (catatan campuran, ubah chip, drill tersaring), kpi-drill.

## Notes

- 2026-12-15T07:01:54Z Drill: syarat ukuran (sama di semua daun, calcDrillWhere) jadi DashClause op cond dengan SQL condExpr yang sama dengan FILTER (WHERE) ukuran; campuran → catatan drill-cond-note. Editor: kunci CondRow stabil, Ubah ukuran/syarat (tombol/Enter), Simpan mengganti chip di tempat. Rilis v1.25.1.

## Security checklist (OWASP ASVS 4.0.3)
<!-- Check each item when verified, or write "N/A: <reason>" after the text and check it. -->
- [x] V1 Architecture: trust boundaries and the components handling sensitive data are identified for this change — batas kepercayaan tetap: syarat drill dibaca server dari config widget tersimpan, bukan body klien
- [x] V2 Authentication: credentials are verified server-side; no default, hard-coded, or weak secrets — N/A — tidak menyentuh autentikasi
- [x] V3 Session management: session tokens are random, protected, invalidated on logout and expiry — N/A — tidak menyentuh sesi
- [x] V4 Access control: every endpoint/action checks authorization server-side, deny by default (no IDOR) — jalur /api/query widget yang sama (resolveWidget + peran dashboard); drill hanya menambah AND, kolom tetap kolom detail widget (D6)
- [x] V5 Validation, sanitization and encoding: all input validated; output encoded; no injection (SQL, OS, template) — nilai syarat lewat parameter $f<n> (paramValue), kolom lewat ident(c<pos>); config sudah divalidasi parseWhere/resolveCond; tes injeksi T-ddvg tetap lulus
- [x] V6 Stored cryptography: sensitive data at rest uses approved algorithms; keys are not in the code — N/A — tanpa data rahasia tersimpan
- [x] V7 Error handling and logging: errors reveal no internals; security events are logged without secrets — pesan galat tidak berubah; tidak ada log baru
- [x] V8 Data protection: personal/sensitive data is minimized, not cached or logged, and removable — drill hanya memperkecil baris; tidak ada data baru di cache selain hasil query yang sudah ada (kunci cache memuat klausa)
- [x] V9 Communication: TLS for all external traffic; certificates validated — N/A — tanpa lalu lintas eksternal
- [x] V10 Malicious code: no backdoors, time bombs, or unexplained network calls; dependencies are trusted — tanpa dependensi atau panggilan jaringan baru
- [x] V11 Business logic: flows cannot be abused (limits, ordering, replay, race conditions) — maks. 3 syarat per ukuran (CALC_COND_MAX) tetap berlaku; antrian query/batas per user tidak berubah
- [x] V12 Files and resources: uploads are type/size limited and stored safely; no path traversal or SSRF — N/A — tanpa unggahan/berkas
- [x] V13 API and web service: API inputs/outputs are schema-validated; CORS and rate limits are deliberate — skema body /api/query tidak berubah; syarat tidak diterima dari klien
- [x] V14 Configuration: secure defaults, security headers, no debug in production, dependencies up to date — tanpa perubahan konfigurasi/header; npm audit + osv hijau (aitk audit)

## Evidence
<!-- Generated by aitk close. -->
- Check: `npm run check` → exit 0 at 2026-12-15T07:12:02Z (183992 ms)
- Acceptance criteria: 1/1 satisfied
- Commits: 2601752, 47248fe, 5598f10, 5fd5328, 64f7582, 86c802c, 8872e22, 98e58c9, 9f4eb7c, b6e7043, dba6665
- Review pass 1 by claude-reviewer-subagent: 4 findings
- Review pass 2 by claude-reviewer-subagent: 3 findings
- Review pass 3 by claude-reviewer-subagent: 0 findings
