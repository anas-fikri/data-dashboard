---
id: T-ddvg
title: 'Ukuran bersyarat di field terhitung (COUNTIF/SUMIF): syarat per ukuran rumus'
status: done
profile: strict
tags:
  - widgets
created: "2026-12-15T05:30:59Z"
updated: "2026-12-15T06:11:32Z"
closed: "2026-12-15T06:11:32Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 7a8656156ac0830c57c6dd8f13df5f8dc3614577
paths:
  - CHANGELOG.md
  - content/panduan/16-perhitungan-seperti-pivottable.md
  - content/panduan/18-editor-perhitungan-pivot.md
  - docs/runbook-deploy.md
  - package-lock.json
  - package.json
  - src/components/dashboards/calc-editor-model.ts
  - src/components/dashboards/calc-editor.tsx
  - src/features/query/spec.ts
  - src/features/query/sql.ts
  - src/features/whats-new/entries.ts
  - src/features/widgets/calc-tokens.ts
  - src/features/widgets/calc.ts
  - src/features/widgets/spec.ts
  - tests/components/calc-cond-model.test.ts
  - tests/e2e/calc-widgets.spec.ts
  - tests/features/query/calc-cond.test.ts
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
    - "n": 3
      by: claude-reviewer-subagent
      at: "2026-12-15T05:49:02Z"
      findings: 0
      tree: a5099c0b2dffd4ad84dcd587d029d2309ffd018ee9412c246bc8dedc9d37b1fe
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 183898
    summary: |-
      …":"storage per akun gagal dihitung"}

       Test Files  259 passed | 3 skipped (262)
            Tests  3432 passed | 29 skipped (3461)
         Start at  06:04:39
         Duration  123.51s (tests 82%, import 15%, transform 3%)

          Isolate  262 workers spawned · ~89ms startup each (spawn + environment, per file)
                   at least ~7.64s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.0 audit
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
    at: "2026-12-15T06:06:44Z"
    tree: 2f2b6d85cc0e989107ca261b39db9d600900ecac01bd2c1e0df1f8cbb6038f04
  commits:
    - 13dae60
    - 47248fe
    - 9f4eb7c
  acceptance:
    total: 4
    done: 4
  audit:
    at: "2026-12-15T06:07:11Z"
    passed: true
    tree: 2f2b6d85cc0e989107ca261b39db9d600900ecac01bd2c1e0df1f8cbb6038f04
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 394 dirs visited, 2411 inodes visited, 1 Extract calls, 59.013547ms elapsed, 59.013949ms wall time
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
Masukan CCO: dashboard butuh formula IF. Jenis paling sering = hitung/jumlah bersyarat (COUNTIF/SUMIFS), mis. % on-time = Jumlah baris [Status = Delivered] ÷ Jumlah baris. Tambah syarat opsional (maks. 3, AND) pada ukuran di field terhitung; dikompilasi ke agregat DuckDB FILTER (WHERE …) dengan nilai lewat parameter, tanpa teks SQL dari user.

## Acceptance criteria
- [x] Given field terhitung, when ukuran diberi syarat kolom = nilai, then nilai dihitung hanya atas baris yang memenuhi syarat (setara COUNTIFS/SUMIFS, teks tidak peka huruf besar/kecil)
- [x] Given syarat, when disimpan, then divalidasi server (kolom ada, operator cocok tipe, nilai sesuai tipe, maks. 3 syarat) dan nilai tidak pernah masuk teks SQL
- [x] Given dataset versi baru dengan posisi kolom berubah, when widget di-remap, then kolom syarat ikut dipetakan
- [x] Given editor rumus, when user menambah syarat lewat tombol, then chip ukuran menampilkan syarat dan pratinjau nilai memakai syarat

## Risk
Impact: spec widget (JSON) field terhitung mendapat `where` opsional pada daun rumus — tanpa migrasi; spec lama tidak berubah (SQL/kunci cache identik, uji golden calc.test.ts lulus). Jalur query yang menelusuri daun: measureExpr/calcSql, measureCols (proyeksi kolom pivot), valueColumns (cek kolom hilang/tersembunyi), mapCalcColumns (remap versi), aggKey (batas 8 agregat unik).
Security (STRIDE): Tampering/Injection — nilai syarat hanya lewat parameter `$m<i>w<n>`, operator dari enum tertutup, kolom = identifier program `c<pos>`; uji injeksi di calc-cond.test.ts. DoS — maks. 3 syarat × 8 agregat unik, teks ≤ 200 karakter, spec ≤ 64 KB. Information disclosure — kolom tersembunyi ditolak sama seperti ukuran biasa. Tidak ada perubahan auth/peran.
Rollback: revert commit T-ddvg (13dae60c, 47248fed, 9f4eb7cc) + deploy versi sebelumnya; widget yang sudah memakai syarat akan ditolak validasi (400 "Bagian rumus tidak dikenal") di versi lama sampai syaratnya dihapus — data dataset tidak tersentuh.
Validation: unit calc-cond (DuckDB nyata: COUNTIFS/SUMIFS, NULL, huruf besar/kecil, tanggal, pivot per kelompok, injeksi, remap) + calc-cond-model; e2e calc-widgets (7/7, termasuk 57,1% bersyarat dan 360 px); aitk check hijau; 3 putaran review (10 → 4 → 0 temuan, sisa Low → T-9ahg).

## Notes

## Security checklist (OWASP ASVS 4.0.3)
<!-- Check each item when verified, or write "N/A: <reason>" after the text and check it. -->
- [x] V1 Architecture: trust boundaries and the components handling sensitive data are identified for this change — batas kepercayaan tetap: spec widget dari klien → validasi zod/calc.ts → resolveCalc → SQL program; tidak ada data sensitif baru
- [x] V2 Authentication: credentials are verified server-side; no default, hard-coded, or weak secrets — N/A — tidak menyentuh autentikasi
- [x] V3 Session management: session tokens are random, protected, invalidated on logout and expiry — N/A — tidak menyentuh sesi
- [x] V4 Access control: every endpoint/action checks authorization server-side, deny by default (no IDOR) — tidak ada endpoint baru; query/simpan widget memakai cek peran yang sama (pemilik/editor), kolom tersembunyi ditolak
- [x] V5 Validation, sanitization and encoding: all input validated; output encoded; no injection (SQL, OS, template) — syarat divalidasi bentuk (calc.ts) + tipe (resolveCond); nilai hanya parameter $m<i>w<n>, operator enum, kolom c<pos>; uji injeksi
- [x] V6 Stored cryptography: sensitive data at rest uses approved algorithms; keys are not in the code — N/A — tidak ada data at-rest baru
- [x] V7 Error handling and logging: errors reveal no internals; security events are logged without secrets — pesan galat berbahasa user tanpa detail SQL; tidak ada log baru
- [x] V8 Data protection: personal/sensitive data is minimized, not cached or logged, and removable — N/A — tidak ada data pribadi baru (nilai syarat bagian spec widget)
- [x] V9 Communication: TLS for all external traffic; certificates validated — N/A — tidak ada lalu lintas eksternal baru
- [x] V10 Malicious code: no backdoors, time bombs, or unexplained network calls; dependencies are trusted — tanpa dependensi baru, tanpa panggilan jaringan
- [x] V11 Business logic: flows cannot be abused (limits, ordering, replay, race conditions) — batas: 3 syarat/ukuran, 8 agregat unik, teks ≤ 200, spec ≤ 64 KB
- [x] V12 Files and resources: uploads are type/size limited and stored safely; no path traversal or SSRF — N/A — tidak ada unggahan/berkas baru
- [x] V13 API and web service: API inputs/outputs are schema-validated; CORS and rate limits are deliberate — input skema tertutup (keysOk, enum); API sama
- [x] V14 Configuration: secure defaults, security headers, no debug in production, dependencies up to date — N/A — tanpa perubahan konfigurasi/dependensi

## Evidence
<!-- Generated by aitk close. -->
- Check: `npm run check` → exit 0 at 2026-12-15T06:06:44Z (183898 ms)
- Acceptance criteria: 4/4 satisfied
- Commits: 13dae60, 47248fe, 9f4eb7c
- Review pass 1 by claude-reviewer-subagent: 10 findings
- Review pass 2 by claude-reviewer-subagent: 4 findings
- Review pass 3 by claude-reviewer-subagent: 0 findings
