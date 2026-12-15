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
updated: "2026-12-15T12:48:40Z"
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
  audit:
    at: "2026-12-15T12:43:54Z"
    passed: true
    tree: a5d52e376f6ec0edb829abac5c49c83526f82e052ce0f4c9472476778d4fefb1
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 488 dirs visited, 2760 inodes visited, 1 Extract calls, 97.50409ms elapsed, 97.504361ms wall time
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
Temuan review T-071 L1: kategori data yang namanya persis '(Lainnya)' tampil identik dengan kelompok sisa Top N di CSV/XLSX dan PDF (di layar dibedakan miring + data-other, dan hanya data asli yang bisa jadi filter silang). Beri penanda yang terbaca di ekspor/PDF, mis. label sistem berbeda atau kolom/keterangan, tanpa mengubah ekspor pivot tanpa Top N.

## Acceptance criteria
- [x] Given pivot ber-Top N dengan kategori data bernama '(Lainnya)', when diekspor CSV/XLSX atau dicetak PDF, then kelompok sisa Top N dan kategori data itu bisa dibedakan pembaca
- [x] Given pivot tanpa Top N, then isi ekspor CSV/XLSX tidak berubah (uji regresi)

## Risk
Impact: hanya label baris sisa Top N di CSV/XLSX (pivotGrid) dan varian cetak/PDF (pivot-markup screen=false); layar, filter silang, data tidak berubah.
Security (STRIDE): tidak ada permukaan baru; label konstanta, bukan input pengguna (tidak ada injeksi CSV baru).
Rollback: image v1.25.2; label kembali "(Lainnya)". Tanpa migrasi.
Validation: tests/features/exports/pivot-grid.test.ts (T-tpw2 dua uji: label beda + regresi tanpa Top N), tests/components/pivot-ui.test.ts (cetak).

## Notes
Label ekspor: PIVOT_OTHER_EXPORT_LABEL di src/features/widgets/spec.ts. Panduan 16/18 + satu kalimat. Rilis v1.25.3 (runbook §53).

## Security checklist (OWASP ASVS 4.0.3)
<!-- Check each item when verified, or write "N/A: <reason>" after the text and check it. -->
- [x] V1 Architecture: trust boundaries and the components handling sensitive data are identified for this change — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V2 Authentication: credentials are verified server-side; no default, hard-coded, or weak secrets — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V3 Session management: session tokens are random, protected, invalidated on logout and expiry — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V4 Access control: every endpoint/action checks authorization server-side, deny by default (no IDOR) — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V5 Validation, sanitization and encoding: all input validated; output encoded; no injection (SQL, OS, template) — label konstanta (bukan input); sel CSV tetap lewat neutraliseCsv + quoteCsv
- [x] V6 Stored cryptography: sensitive data at rest uses approved algorithms; keys are not in the code — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V7 Error handling and logging: errors reveal no internals; security events are logged without secrets — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V8 Data protection: personal/sensitive data is minimized, not cached or logged, and removable — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V9 Communication: TLS for all external traffic; certificates validated — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V10 Malicious code: no backdoors, time bombs, or unexplained network calls; dependencies are trusted — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V11 Business logic: flows cannot be abused (limits, ordering, replay, race conditions) — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V12 Files and resources: uploads are type/size limited and stored safely; no path traversal or SSRF — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V13 API and web service: API inputs/outputs are schema-validated; CORS and rate limits are deliberate — N/A — hanya label konstanta baris sisa Top N di ekspor/cetak
- [x] V14 Configuration: secure defaults, security headers, no debug in production, dependencies up to date — tanpa perubahan konfigurasi/dependensi; aitk audit hijau
