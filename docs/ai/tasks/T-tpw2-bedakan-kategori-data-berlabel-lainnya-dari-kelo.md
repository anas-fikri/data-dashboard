---
id: T-tpw2
title: Bedakan kategori data berlabel (Lainnya) dari kelompok sisa Top N di ekspor dan PDF
status: in_review
profile: strict
profile_pinned: true
goal: G-7
tags:
  - ui
  - query
depends_on:
  - T-071
created: "2026-10-21T15:48:06Z"
updated: "2026-12-15T12:48:41Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: ae8bf609c2ea768b3b52e6309d74f2264517c00f
paths:
  - CHANGELOG.md
  - content/panduan/16-perhitungan-seperti-pivottable.md
  - content/panduan/18-editor-perhitungan-pivot.md
  - docs/runbook-deploy.md
  - package-lock.json
  - package.json
  - src/components/widgets/pivot-markup.tsx
  - src/features/exports/pivot.ts
  - src/features/widgets/spec.ts
  - tests/components/pivot-ui.test.ts
  - tests/e2e/pivot-lanjutan.spec.ts
  - tests/e2e/pivot.spec.ts
  - tests/features/exports/pivot-grid.test.ts
  - tests/features/query/pivot-topn.test.ts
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
  commits:
    - 000f2ab
    - 0141cc8
    - 022c31b
    - 02321b3
    - 027d640
    - "0305653"
    - "0380793"
    - 06f26ff
    - 07b7bf2
    - 07c429f
    - 083808b
    - 09e9b98
    - 0a6567a
    - 0b900f3
    - 0c43f39
    - 0cd20d0
    - 0de3280
    - 0e6065c
    - 0f0bc44
    - 0f5241b
    - 0f62982
    - 0fca086
    - 10be0fe
    - 1113f25
    - 1146ff1
    - 115d670
    - 117aed1
    - 12c9032
    - 139ea63
    - 13d2307
    - 13dae60
    - 14b219f
    - 14edcb2
    - 170b893
    - 1777cf3
    - 1782e3e
    - 17deb57
    - 18843ed
    - 1892c10
    - 18ad0a8
    - 19af165
    - 19b430b
    - 1a1a432
    - 1ad5b22
    - 1b4b6f3
    - 1c79106
    - 1d723f8
    - 1dc1a3a
    - 1f127d7
    - 1f34fb1
    - 1fa2a2b
    - 1faf55a
    - 202826f
    - 21e2b9e
    - 21e6bd7
    - 226f64b
    - 238a69d
    - 23f1d09
    - "2472318"
    - 24e0d05
    - 25abf41
    - 25febea
    - "2601752"
    - 26454a6
    - "2762863"
    - 280999b
    - 28a8b1a
    - 2a16c83
    - 2a3404c
    - 2a4785d
    - 2b1c079
    - 2b33214
    - 2b8d5ed
    - 2c75eb4
    - 2dc0d7f
    - 2dfe3e2
    - 2eb204f
    - 2f5faf1
    - 2ffcafe
    - 3009f0b
    - 30117b9
    - 30e4fd7
    - 3171ffa
    - 320d807
    - 32e2388
    - 33058d5
    - 343ac0c
    - "3455182"
    - 347467d
    - 353960b
    - 355944b
    - 35c6781
    - 35e4116
    - 36c9f18
    - 397b666
    - 39adbb7
    - 39f6a65
    - 3a16a5e
    - 3b06bc5
    - 3b2fd96
    - 3b545e0
    - 3b6ad9e
    - 3b83c4e
    - 3ba900a
    - 3d38afd
    - 3d6b854
    - 3db23b5
    - 3f0008e
    - 3ff373d
    - 4084a12
    - 40a9727
    - 419c00f
    - 41ef202
    - 428de0e
    - 4299c61
    - "4300729"
    - "4311e88"
    - 434c0b7
    - 43e0d50
    - "4417829"
    - 441a240
    - "4476096"
    - 45146c1
    - 4530e0b
    - 460a7f3
    - 47248fe
    - 472cdb7
    - 480fe60
    - "4850467"
    - 48d0c22
    - 491b443
    - 49c37c9
    - 4a2e710
    - 4a32c9e
    - 4a9c1bc
    - 4af631d
    - 4d95c0d
    - 4e6347e
    - 4fa9ec8
    - 4fbb304
    - 4fcedbe
    - 5133eac
    - 515f654
    - 51f63b2
    - 51fa41a
    - 52d859a
    - 53b72de
    - 5448b90
    - 5598f10
    - 562459f
    - 56ac448
    - 57dda72
    - 5815e7e
    - 589ab6c
    - 58fd0d2
    - 5931b03
    - 594ca78
    - 5a11c1b
    - 5a2674d
    - 5b25e15
    - 5c629b2
    - 5cf7246
    - 5d23aff
    - 5d77b85
    - 5f3cb82
    - 5fd5328
    - 61111df
    - 6237d6d
    - 625cf78
    - 62dfa2b
    - 632f35b
    - 63a7f03
    - 646d2c7
    - 648ad69
    - 64c3c85
    - 64f7582
    - "6574710"
    - 669a30f
    - 681c251
    - 683ea1f
    - 686553d
    - 68fde9f
    - 696c370
    - "6981253"
    - 698c88f
    - 6a5906f
    - 6a6a591
    - 6a79470
    - 6aca388
    - 6af2ee7
    - 6afdb4b
    - 6b5c285
    - 6ba502f
    - 6c4bc8b
    - 6c7c4f8
    - 6ccdd65
    - 6da3590
    - 6e42a1e
    - 6e84221
    - 7012c26
    - 704c837
    - 7062ff7
    - 70b220b
    - 711beaf
    - 7248a58
    - "7266741"
    - 7288cca
    - "7336191"
    - 741a155
    - 7521e9d
    - 7552f30
    - 75cd312
    - "76492e3"
    - 764bbce
    - 76c1d1c
    - 77a5cd1
    - 77d1cfb
    - 77df3bc
    - 7809c7d
    - 79246cf
    - "79e0222"
    - 7a86561
    - 7d1d4e0
    - 7d52d9a
    - 7dc7885
    - 7ddd569
    - 7deab10
    - 7e67256
    - 7e996ac
    - 7f14236
    - 803bb7b
    - "8049e15"
    - 80cc079
    - 8124f7c
    - 829d5ba
    - 82cff9b
    - 8325cf5
    - 83c6e64
    - 84ba18e
    - 850026f
    - 853a274
    - 85626d5
    - 856bae9
    - 86636d7
    - 86c802c
    - 8741bf3
    - 87a6961
    - "8872e22"
    - 8892a7e
    - 88ad754
    - 892e1da
    - 8b0a10f
    - 8b7909f
    - 8c0eaa9
    - 8c7f091
    - 8cbe086
    - 8ce4cc3
    - 8d5bf1d
    - 8dc3860
    - 8e808c9
    - "9062618"
    - 9094f41
    - 9117b9d
    - 914b030
    - 925c090
    - 92ee216
    - "9416e47"
    - 944d177
    - 95344b2
    - 957a6dd
    - 95a30ac
    - 95b7bc9
    - 95f55db
    - 95f7b45
    - 96102f2
    - 973629c
    - 973f5ad
    - 974c1b6
    - "9803850"
    - 98e58c9
    - "9980959"
    - 99eea5c
    - 9ab9fd1
    - 9b23033
    - 9b36c7d
    - 9b62f18
    - 9b88ac2
    - 9ba7b00
    - 9c9b2f2
    - 9ca8a2a
    - 9cfda54
    - 9e468f4
    - 9ebacef
    - 9ee22e2
    - 9ef1150
    - 9f4eb7c
    - a03f3f1
    - a04e7fb
    - a079f81
    - a085d62
    - a12fcfb
    - a1818c4
    - a18c5e1
    - a19d688
    - a2d6c0a
    - a489cb3
    - a544a24
    - a5b5bfa
    - a6b1061
    - a70a59a
    - a725c7b
    - a74bd58
    - a77fe1b
    - aa93391
    - ac2c899
    - ace71fc
    - ad5caec
    - ae8bf60
    - aec3bbe
    - aff74e4
    - b0b060a
    - b1036b4
    - b1e545a
    - b285387
    - b37b39c
    - b421bcc
    - b43e7d6
    - b4d9cbb
    - b5206c2
    - b6e7043
    - b714998
    - b75d6d8
    - b7ddea3
    - b7efc59
    - b81d108
    - b8217ca
    - b83360b
    - b980c2c
    - b983cc0
    - ba29099
    - ba74587
    - bae5de1
    - bb53812
    - bb7eb29
    - bd83a2d
    - be7c569
    - bea7eec
    - bf7ef78
    - bf81be6
    - bf962e6
    - c04ac2b
    - c09567f
    - c0fdc24
    - c290537
    - c2d9cee
    - c303ec2
    - c3eb267
    - c4eab09
    - c4f995f
    - c54305e
    - c54344a
    - c55aa75
    - c5f372b
    - c70623a
    - c7bb4f1
    - c7ca1a6
    - c917a8e
    - c9d3a79
    - ca19b21
    - cad7698
    - cb1f89f
    - cb2bb63
    - cb50be9
    - cc560e5
    - cc9ca98
    - ccb8465
    - ccd8e58
    - cd206e3
    - cdc3e64
    - cf10253
    - cf5a9ed
    - cf9ced4
    - cff3c8d
    - d0d1fdf
    - d16ff25
    - d271413
    - d3794b5
    - d3820d7
    - d44e938
    - d458bb6
    - d55a8d0
    - d56a607
    - d5afd43
    - d5d36a3
    - d614a7b
    - d6d31c9
    - d703522
    - d7bc81b
    - d7d32e5
    - d85478d
    - d97c497
    - da9dbbf
    - db12a13
    - dba6665
    - dbd8335
    - dce1add
    - dcf39e5
    - dd070f5
    - dd124a1
    - dd94740
    - ddfd307
    - de9b9f2
    - def261a
    - df88720
    - e01b3d1
    - e099ea2
    - e09fb33
    - e0ec8e7
    - e1414ab
    - e1a05ba
    - e22f732
    - e2c6cf1
    - e2c8065
    - e3951a1
    - e435538
    - e4b98f0
    - e4e117a
    - e6020f2
    - e675445
    - e69d344
    - e6e94a4
    - e7488c7
    - e785231
    - e78906d
    - e82f68a
    - e85dcdd
    - e9978ed
    - ea05d98
    - ea61a3f
    - eaa3c13
    - eae474e
    - eb11b82
    - eb323cb
    - eb70260
    - eb97953
    - ec22d22
    - ee21607
    - ee2a976
    - ee92331
    - ef3422a
    - ef394be
    - ef427f1
    - ef4acc2
    - ef7600f
    - eff56c2
    - f09d71f
    - f18da97
    - f1bd517
    - f1d0196
    - f21a6ec
    - f256b4d
    - f274c1e
    - f2f6133
    - f327efe
    - f37ba46
    - f3b8dba
    - f3beaef
    - f4b549f
    - f5246f0
    - f55097c
    - f56c021
    - f5805f9
    - f6049ca
    - f68d56b
    - f750d27
    - f7cf853
    - f890322
    - f8d9189
    - f9659c2
    - f992638
    - f994079
    - fbe9431
    - fd03bed
    - fd268b0
    - fd66af5
    - fe9e9a2
    - ff2deb1
    - ffc9089
  acceptance:
    total: 2
    done: 2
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

## Evidence
<!-- Generated by aitk close. -->
- Check: `npm run check` → exit 0 at 2026-12-15T12:43:36Z (251619 ms)
- Acceptance criteria: 2/2 satisfied
- Commits: 000f2ab, 0141cc8, 022c31b, 02321b3, 027d640, 0305653, 0380793, 06f26ff, 07b7bf2, 07c429f, 083808b, 09e9b98, 0a6567a, 0b900f3, 0c43f39, 0cd20d0, 0de3280, 0e6065c, 0f0bc44, 0f5241b, 0f62982, 0fca086, 10be0fe, 1113f25, 1146ff1, 115d670, 117aed1, 12c9032, 139ea63, 13d2307, 13dae60, 14b219f, 14edcb2, 170b893, 1777cf3, 1782e3e, 17deb57, 18843ed, 1892c10, 18ad0a8, 19af165, 19b430b, 1a1a432, 1ad5b22, 1b4b6f3, 1c79106, 1d723f8, 1dc1a3a, 1f127d7, 1f34fb1, 1fa2a2b, 1faf55a, 202826f, 21e2b9e, 21e6bd7, 226f64b, 238a69d, 23f1d09, 2472318, 24e0d05, 25abf41, 25febea, 2601752, 26454a6, 2762863, 280999b, 28a8b1a, 2a16c83, 2a3404c, 2a4785d, 2b1c079, 2b33214, 2b8d5ed, 2c75eb4, 2dc0d7f, 2dfe3e2, 2eb204f, 2f5faf1, 2ffcafe, 3009f0b, 30117b9, 30e4fd7, 3171ffa, 320d807, 32e2388, 33058d5, 343ac0c, 3455182, 347467d, 353960b, 355944b, 35c6781, 35e4116, 36c9f18, 397b666, 39adbb7, 39f6a65, 3a16a5e, 3b06bc5, 3b2fd96, 3b545e0, 3b6ad9e, 3b83c4e, 3ba900a, 3d38afd, 3d6b854, 3db23b5, 3f0008e, 3ff373d, 4084a12, 40a9727, 419c00f, 41ef202, 428de0e, 4299c61, 4300729, 4311e88, 434c0b7, 43e0d50, 4417829, 441a240, 4476096, 45146c1, 4530e0b, 460a7f3, 47248fe, 472cdb7, 480fe60, 4850467, 48d0c22, 491b443, 49c37c9, 4a2e710, 4a32c9e, 4a9c1bc, 4af631d, 4d95c0d, 4e6347e, 4fa9ec8, 4fbb304, 4fcedbe, 5133eac, 515f654, 51f63b2, 51fa41a, 52d859a, 53b72de, 5448b90, 5598f10, 562459f, 56ac448, 57dda72, 5815e7e, 589ab6c, 58fd0d2, 5931b03, 594ca78, 5a11c1b, 5a2674d, 5b25e15, 5c629b2, 5cf7246, 5d23aff, 5d77b85, 5f3cb82, 5fd5328, 61111df, 6237d6d, 625cf78, 62dfa2b, 632f35b, 63a7f03, 646d2c7, 648ad69, 64c3c85, 64f7582, 6574710, 669a30f, 681c251, 683ea1f, 686553d, 68fde9f, 696c370, 6981253, 698c88f, 6a5906f, 6a6a591, 6a79470, 6aca388, 6af2ee7, 6afdb4b, 6b5c285, 6ba502f, 6c4bc8b, 6c7c4f8, 6ccdd65, 6da3590, 6e42a1e, 6e84221, 7012c26, 704c837, 7062ff7, 70b220b, 711beaf, 7248a58, 7266741, 7288cca, 7336191, 741a155, 7521e9d, 7552f30, 75cd312, 76492e3, 764bbce, 76c1d1c, 77a5cd1, 77d1cfb, 77df3bc, 7809c7d, 79246cf, 79e0222, 7a86561, 7d1d4e0, 7d52d9a, 7dc7885, 7ddd569, 7deab10, 7e67256, 7e996ac, 7f14236, 803bb7b, 8049e15, 80cc079, 8124f7c, 829d5ba, 82cff9b, 8325cf5, 83c6e64, 84ba18e, 850026f, 853a274, 85626d5, 856bae9, 86636d7, 86c802c, 8741bf3, 87a6961, 8872e22, 8892a7e, 88ad754, 892e1da, 8b0a10f, 8b7909f, 8c0eaa9, 8c7f091, 8cbe086, 8ce4cc3, 8d5bf1d, 8dc3860, 8e808c9, 9062618, 9094f41, 9117b9d, 914b030, 925c090, 92ee216, 9416e47, 944d177, 95344b2, 957a6dd, 95a30ac, 95b7bc9, 95f55db, 95f7b45, 96102f2, 973629c, 973f5ad, 974c1b6, 9803850, 98e58c9, 9980959, 99eea5c, 9ab9fd1, 9b23033, 9b36c7d, 9b62f18, 9b88ac2, 9ba7b00, 9c9b2f2, 9ca8a2a, 9cfda54, 9e468f4, 9ebacef, 9ee22e2, 9ef1150, 9f4eb7c, a03f3f1, a04e7fb, a079f81, a085d62, a12fcfb, a1818c4, a18c5e1, a19d688, a2d6c0a, a489cb3, a544a24, a5b5bfa, a6b1061, a70a59a, a725c7b, a74bd58, a77fe1b, aa93391, ac2c899, ace71fc, ad5caec, ae8bf60, aec3bbe, aff74e4, b0b060a, b1036b4, b1e545a, b285387, b37b39c, b421bcc, b43e7d6, b4d9cbb, b5206c2, b6e7043, b714998, b75d6d8, b7ddea3, b7efc59, b81d108, b8217ca, b83360b, b980c2c, b983cc0, ba29099, ba74587, bae5de1, bb53812, bb7eb29, bd83a2d, be7c569, bea7eec, bf7ef78, bf81be6, bf962e6, c04ac2b, c09567f, c0fdc24, c290537, c2d9cee, c303ec2, c3eb267, c4eab09, c4f995f, c54305e, c54344a, c55aa75, c5f372b, c70623a, c7bb4f1, c7ca1a6, c917a8e, c9d3a79, ca19b21, cad7698, cb1f89f, cb2bb63, cb50be9, cc560e5, cc9ca98, ccb8465, ccd8e58, cd206e3, cdc3e64, cf10253, cf5a9ed, cf9ced4, cff3c8d, d0d1fdf, d16ff25, d271413, d3794b5, d3820d7, d44e938, d458bb6, d55a8d0, d56a607, d5afd43, d5d36a3, d614a7b, d6d31c9, d703522, d7bc81b, d7d32e5, d85478d, d97c497, da9dbbf, db12a13, dba6665, dbd8335, dce1add, dcf39e5, dd070f5, dd124a1, dd94740, ddfd307, de9b9f2, def261a, df88720, e01b3d1, e099ea2, e09fb33, e0ec8e7, e1414ab, e1a05ba, e22f732, e2c6cf1, e2c8065, e3951a1, e435538, e4b98f0, e4e117a, e6020f2, e675445, e69d344, e6e94a4, e7488c7, e785231, e78906d, e82f68a, e85dcdd, e9978ed, ea05d98, ea61a3f, eaa3c13, eae474e, eb11b82, eb323cb, eb70260, eb97953, ec22d22, ee21607, ee2a976, ee92331, ef3422a, ef394be, ef427f1, ef4acc2, ef7600f, eff56c2, f09d71f, f18da97, f1bd517, f1d0196, f21a6ec, f256b4d, f274c1e, f2f6133, f327efe, f37ba46, f3b8dba, f3beaef, f4b549f, f5246f0, f55097c, f56c021, f5805f9, f6049ca, f68d56b, f750d27, f7cf853, f890322, f8d9189, f9659c2, f992638, f994079, fbe9431, fd03bed, fd268b0, fd66af5, fe9e9a2, ff2deb1, ffc9089
- Review pass 1 by claude-reviewer-subagent: 0 findings
