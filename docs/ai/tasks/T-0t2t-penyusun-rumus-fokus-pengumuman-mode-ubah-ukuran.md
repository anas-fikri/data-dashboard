---
id: T-0t2t
title: 'Penyusun rumus: fokus & pengumuman mode Ubah ukuran/syarat (temuan Low review T-9ahg)'
status: in_review
profile: standard
created: "2026-12-15T07:07:13Z"
updated: "2026-12-15T10:29:32Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 8892a7e1b6c7aba5098ce84def04ed0bdaafc8bb
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T10:24:22Z"
      findings: 1
      tree: 44317560898cd927bd213bb61380e7823d7a2e7617eb3af3f236bac0b258e5fd
    - "n": 2
      by: claude-reviewer-subagent
      at: "2026-12-15T10:24:51Z"
      findings: 0
      tree: 44317560898cd927bd213bb61380e7823d7a2e7617eb3af3f236bac0b258e5fd
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 390797
    summary: |-
      …g":"kuota pengguna tidak terbaca"}

       Test Files  260 passed | 3 skipped (263)
            Tests  3442 passed | 29 skipped (3471)
         Start at  10:24:32
         Duration  297.36s (tests 84%, import 13%, transform 3%)

          Isolate  263 workers spawned · ~190ms startup each (spawn + environment, per file)
                   at least ~16.43s faster with isolate: false — reuses workers across files instead of one per file


      > data-dashboard@1.25.2 audit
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
    at: "2026-12-15T10:29:32Z"
    tree: 87b6341e0c49da4dd3e4d928ef7acc2d38101888435f1b569eb0a481b9a49253
---

## Objective
(describe the outcome in one paragraph)

## Acceptance criteria
- [ ] Given chip ukuran diubah, when mode ubah dimulai, then fokus ke isian Ukuran dan mode diumumkan pembaca layar
- [ ] Given syarat tersimpan yang tidak bisa diketik ulang persis (detik, angka sangat kecil/besar, tanggal saja di kolom tanggal-waktu), when chip diubah tanpa menyentuh isian lalu Simpan, then nilai syarat tidak berubah
- [ ] Given kolom hasil ukuran grafik tidak ada di jawaban, when Lihat baris data dibuka, then catatan syarat ukuran tetap tampil (label dari field terhitung)

## Risk
(Required for strict profile. Impact:, Security (STRIDE):, Rollback:, Validation:)

## Notes
- 2026-12-15T07:08:48Z Juga temuan Low review T-9ahg putaran 2: condDraftOf angka < 1e-20 tampil 0 dan > CALC_CONST_MAX (lewat API) tidak bisa disimpan tanpa ketik ulang; catatan drill tidak tampil bila kolom hasil ukuran grafik tidak ada (server tetap menyaring).
- 2026-12-15T07:09:14Z Low review T-9ahg r3: nilai waktu tersimpan berdetik (API) jadi HH:MM setelah ubah; nilai tanggal saja di kolom tanggal-waktu tampil kosong saat ubah.
