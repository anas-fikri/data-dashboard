---
id: T-vxp0
title: 'e2e mapping/period-mapping gagal konsisten: setelah petakan halaman tetap di /pemetaan (''Tidak ada file yang perlu dipe…'
status: in_review
profile: strict
created: "2026-12-15T15:02:49Z"
updated: "2026-12-15T16:31:18Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 198e4423bde952abf6158821183d1ecdf2ce8a8c
paths:
  - CHANGELOG.md
  - docs/runbook-deploy.md
  - package-lock.json
  - package.json
  - src/app/api/datasets/[id]/mapping/[jobId]/route.ts
  - tests/features/versions/mapping-status-route.test.ts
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
  commits:
    - 198e442
    - 479e695
    - 88c62a6
    - 9a2058f
    - ef4ad81
    - fb5d621
  acceptance:
    total: 2
    done: 2
  audit:
    at: "2026-12-15T16:26:35Z"
    passed: true
    tree: 7a23ae6c00c72fbb24e54e4e57443a3286de379ca3ae6feba61753ed9f36db79
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 506 dirs visited, 2879 inodes visited, 1 Extract calls, 108.840043ms elapsed, 108.840516ms wall time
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

## Security checklist (OWASP ASVS 4.0.3)
<!-- Check each item when verified, or write "N/A: <reason>" after the text and check it. -->
- [x] V1 Architecture: trust boundaries and the components handling sensitive data are identified for this change — batas kepercayaan sama: withUser + mappingStatus (pemilik dataset, job milik dataset)
- [x] V2 Authentication: credentials are verified server-side; no default, hard-coded, or weak secrets — N/A — hanya isi jawaban route status job pemetaan
- [x] V3 Session management: session tokens are random, protected, invalidated on logout and expiry — N/A — hanya isi jawaban route status job pemetaan
- [x] V4 Access control: every endpoint/action checks authorization server-side, deny by default (no IDOR) — mappingStatus tetap null untuk bukan pemilik/dataset lain/job lain → 404 (diuji); hanya status job milik sendiri yang dikirim
- [x] V5 Validation, sanitization and encoding: all input validated; output encoded; no injection (SQL, OS, template) — parameter id/jobId hanya dipakai lewat mappingStatus yang sudah ada; tanpa input baru
- [x] V6 Stored cryptography: sensitive data at rest uses approved algorithms; keys are not in the code — N/A — hanya isi jawaban route status job pemetaan
- [x] V7 Error handling and logging: errors reveal no internals; security events are logged without secrets — pesan galat = pesan tetap FAILED atau hasil job milik pemilik; tidak ada stack/log baru
- [x] V8 Data protection: personal/sensitive data is minimized, not cached or logged, and removable — status job tidak memuat data sensitif selain nama kolom milik pemilik
- [x] V9 Communication: TLS for all external traffic; certificates validated — N/A — hanya isi jawaban route status job pemetaan
- [x] V10 Malicious code: no backdoors, time bombs, or unexplained network calls; dependencies are trusted — N/A — hanya isi jawaban route status job pemetaan
- [x] V11 Business logic: flows cannot be abused (limits, ordering, replay, race conditions) — N/A — hanya isi jawaban route status job pemetaan
- [x] V12 Files and resources: uploads are type/size limited and stored safely; no path traversal or SSRF — N/A — hanya isi jawaban route status job pemetaan
- [x] V13 API and web service: API inputs/outputs are schema-validated; CORS and rate limits are deliberate — bentuk jawaban sama dengan sebelum T-r5tm ({ok,state,message?,issues?})
- [x] V14 Configuration: secure defaults, security headers, no debug in production, dependencies up to date — tanpa perubahan konfigurasi/dependensi; aitk audit hijau

## Evidence
<!-- Generated by aitk close. -->
- Check: `npm run check` → exit 0 at 2026-12-15T16:26:21Z (223672 ms)
- Acceptance criteria: 2/2 satisfied
- Commits: 198e442, 479e695, 88c62a6, 9a2058f, ef4ad81, fb5d621
- Review pass 1 by claude-reviewer-subagent: 0 findings
