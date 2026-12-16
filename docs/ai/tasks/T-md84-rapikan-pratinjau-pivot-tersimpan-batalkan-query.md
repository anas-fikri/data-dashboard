---
id: T-md84
title: 'Rapikan pratinjau pivot tersimpan: batalkan query server saat dibatalkan, catatan beda tampilan widget terikat, Coba la…'
status: in_review
profile: standard
created: "2026-10-22T03:05:09Z"
updated: "2026-12-16T02:05:46Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 6453d1be6031104be132801e72ed8e678d74f852
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-16T01:44:37Z"
      findings: 0
      tree: 0fd5e5a9979a40f01bd7d08c3fb0293454709aa79d00c1952bacca8cfabb2145
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 194592
    summary: |-
      …":"storage per akun gagal dihitung"}

       Test Files  261 passed | 3 skipped (264)
            Tests  3451 passed | 29 skipped (3480)
         Start at  02:03:40
         Duration  124.88s (tests 83%, import 14%, transform 3%)

          Isolate  264 workers spawned · ~87ms startup each (spawn + environment, per file)
                   at least ~7.61s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.5 audit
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
    at: "2026-12-16T02:05:46Z"
    tree: 83bd67e0003af5101a2aa51f37c06311e51ece3070cdf4e7ad01944204d90b4d
  audit:
    at: "2026-12-16T01:58:06Z"
    passed: true
    tree: a3f0b8c3b472592da9fec2305ca189f3cdd42681631ff78a6c12247dae15971c
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 513 dirs visited, 2934 inodes visited, 1 Extract calls, 53.927362ms elapsed, 53.927613ms wall time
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
Temuan Low review T-c6z4 untuk pratinjau pivot tersimpan: (1) membatalkan fetch di klien tidak menghentikan query DuckDB di server; (2) petunjuk pratinjau mengklaim "tampil sama dengan widget", padahal widget terikat punya urutan/total/subtotal/format sendiri; (3) Coba lagi setelah galat menampilkan tabel definisi sebelumnya selama memuat.

## Acceptance criteria
- [x] Abort pratinjau membatalkan query DuckDB di server
- [x] Petunjuk pratinjau menyebut urutan/total/format widget terikat bisa berbeda
- [x] Coba lagi setelah galat tidak menampilkan tabel definisi lama

## Risk
Impact: mode pratinjau pivot di /api/query (signal request diteruskan ke engine; mode widget/editor/bebas tidak berubah) + UI pratinjau pivot tersimpan.
Security (STRIDE): Denial of service berkurang (query yang ditinggalkan diinterupsi); otorisasi tidak berubah (ownedDataset).
Rollback: image v1.25.4. Tanpa migrasi.
Validation: query-http.test T-md84 AC1 (gagal tanpa perbaikan), e2e saved-pivot-widgets T-c6z4 + langkah AC2/AC3 (AC3 gagal tanpa perbaikan).

## Notes

## Security checklist (OWASP ASVS 4.0.3)
<!-- Check each item when verified, or write "N/A: <reason>" after the text and check it. -->
- [x] V1 Architecture: trust boundaries and the components handling sensitive data are identified for this change — batas kepercayaan sama: runtimeQuery (Origin, sesi, rate limit) lalu ownedDataset
- [x] V2 Authentication: credentials are verified server-side; no default, hard-coded, or weak secrets — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V3 Session management: session tokens are random, protected, invalidated on logout and expiry — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V4 Access control: every endpoint/action checks authorization server-side, deny by default (no IDOR) — otorisasi tidak berubah: pratinjau hanya pemilik dataset (uji T-c6z4 AC2 tetap lulus)
- [x] V5 Validation, sanitization and encoding: all input validated; output encoded; no injection (SQL, OS, template) — body tetap divalidasi skema yang sama; signal berasal dari request, bukan input pengguna
- [x] V6 Stored cryptography: sensitive data at rest uses approved algorithms; keys are not in the code — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V7 Error handling and logging: errors reveal no internals; security events are logged without secrets — query dibatalkan → QUERY_BUSY pesan tetap; tidak ada log baru
- [x] V8 Data protection: personal/sensitive data is minimized, not cached or logged, and removable — query dibatalkan tidak di-cache (hanya ok dan QUERY_TIMEOUT); tidak ada data baru
- [x] V9 Communication: TLS for all external traffic; certificates validated — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V10 Malicious code: no backdoors, time bombs, or unexplained network calls; dependencies are trusted — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V11 Business logic: flows cannot be abused (limits, ordering, replay, race conditions) — mengurangi beban: query yang ditinggalkan diinterupsi; slot/antrian/rate limit tidak berubah
- [x] V12 Files and resources: uploads are type/size limited and stored safely; no path traversal or SSRF — N/A — hanya pembatalan query pratinjau + tampilan pratinjau
- [x] V13 API and web service: API inputs/outputs are schema-validated; CORS and rate limits are deliberate — kontrak API /api/query tidak berubah
- [x] V14 Configuration: secure defaults, security headers, no debug in production, dependencies up to date — tanpa perubahan konfigurasi/dependensi; aitk audit hijau
