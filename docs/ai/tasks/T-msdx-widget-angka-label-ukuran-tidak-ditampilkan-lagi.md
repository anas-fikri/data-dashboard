---
id: T-msdx
title: 'Widget Angka: label ukuran tidak ditampilkan lagi di dalam kartu (masukan CCO — dobel dengan judul)'
status: done
profile: standard
created: "2026-12-15T01:16:34Z"
updated: "2026-12-15T01:55:48Z"
closed: "2026-12-15T01:55:48Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: f55097cfda435060354e060388476d27815ebdbb
paths:
  - osv-scanner.toml
  - package-lock.json
  - package.json
  - src/components/dashboards/widget-card.tsx
  - src/components/widgets/kpi-view.tsx
  - tests/components/kpi-line-height.test.ts
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T01:18:54Z"
      findings: 2
      tree: 233de362c849f8e5a4ee52ebbd9dab33916745a0d90be9a17152f9b7f92f81ad
    - "n": 2
      by: claude-reviewer-subagent
      at: "2026-12-15T01:52:21Z"
      findings: 0
      tree: 37792bb80950f8ecc37187f3bae804ecbc697b45f35b38dfbcd7290ed45e9c33
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 158255
    summary: |-
      …msg":"kuota pengguna tidak terbaca"}

       Test Files  257 passed | 3 skipped (260)
            Tests  3412 passed | 29 skipped (3441)
         Start at  01:50:34
         Duration  105.15s (tests 83%, import 14%, transform 3%)

          Isolate  260 workers spawned · ~75ms startup each (spawn + environment, per file)
                   at least ~6.45s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.24.1 audit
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
    at: "2026-12-15T01:52:21Z"
    tree: 37792bb80950f8ecc37187f3bae804ecbc697b45f35b38dfbcd7290ed45e9c33
  commits:
    - 35e4116
    - 5c629b2
    - 892e1da
    - cf5a9ed
  acceptance:
    total: 2
    done: 2
  audit:
    at: "2026-12-15T01:52:22Z"
    passed: true
    tree: 37792bb80950f8ecc37187f3bae804ecbc697b45f35b38dfbcd7290ed45e9c33
    results:
      - name: osv-scanner (dependencies, offline db)
        exit_code: 0
        summary: |-
          Scanning dir .
          Starting filesystem walk for root: /
          Scanned /home/user/data-dashboard/package-lock.json file and found 837 packages
          End status: 339 dirs visited, 2263 inodes visited, 1 Extract calls, 40.79461ms elapsed, 40.794711ms wall time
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
Masukan CCO: label ukuran di dalam kartu Angka terbaca dobel dengan judul kartu. Label disembunyikan dari tampilan (tetap untuk pembaca layar); satuan Rp yang dipindah tetap tampil.

## Acceptance criteria
- [x] Kartu Angka tidak menampilkan label ukuran (mis. 'Total Nilai Sales', 'Jumlah baris') di bawah judul; label tetap terbaca pembaca layar
- [x] Satuan yang dipindah dari angka (Rp) tetap tampil; angka mendapat ruang lebih (layar, PDF/PNG/HTML sama)

## Risk
Impact: tampilan semua widget Angka (layar + cetak). Security: N/A. Rollback: image sebelumnya. Validation: unit kpi-line-height + suite unit.

## Notes

- 2026-12-15T01:16:43Z Masukan CCO 2026-12 (email 'Masukan CCO - Untuk Dashboard Slicer' butir 2). Unit kpi + semua unit lulus; e2e tidak bergantung pada label terlihat.

## Evidence
<!-- Generated by aitk close. -->
- Check: `npm run check` → exit 0 at 2026-12-15T01:52:21Z (158255 ms)
- Acceptance criteria: 2/2 satisfied
- Commits: 35e4116, 5c629b2, 892e1da, cf5a9ed
- Review pass 1 by claude-reviewer-subagent: 2 findings
- Review pass 2 by claude-reviewer-subagent: 0 findings
