---
id: T-msdx
title: 'Widget Angka: label ukuran tidak ditampilkan lagi di dalam kartu (masukan CCO — dobel dengan judul)'
status: in_review
profile: standard
created: "2026-12-15T01:16:34Z"
updated: "2026-12-15T01:28:35Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: f55097cfda435060354e060388476d27815ebdbb
review:
  passes:
    - "n": 1
      by: claude-reviewer-subagent
      at: "2026-12-15T01:18:54Z"
      findings: 2
      tree: 233de362c849f8e5a4ee52ebbd9dab33916745a0d90be9a17152f9b7f92f81ad
evidence:
  check:
    cmd: npm run check
    exit_code: 0
    duration_ms: 169343
    summary: "…9-jr93-m5j4\nfix available via `npm audit fix`\nnode_modules/@typescript-eslint/typescript-estree/node_modules/minimatch\n  @typescript-eslint/typescript-estree  \n  Depends on vulnerable versions of minimatch\n  node_modules/@typescript-eslint/typescript-estree\n    @typescript-eslint/parser  8.71.1-alpha.0 - 8.71.1\n    Depends on vulnerable versions of @typescript-eslint/typescript-estree\n    node_modules/@typescript-eslint/parser\n      @typescript-eslint/eslint-plugin  8.71.1-alpha.0 - 8.71.1\n      Depends on vulnerable versions of @typescript-eslint/parser\n      Depends on vulnerable versions of @typescript-eslint/type-utils\n      Depends on vulnerable versions of @typescript-eslint/utils\n      node_modules/@typescript-eslint/eslint-plugin\n    @typescript-eslint/type-utils  8.71.1-alpha.0 - 8.71.1\n    Depends on vulnerable versions of @typescript-eslint/typescript-estree\n    Depends on vulnerable versions of @typescript-eslint/utils\n    node_modules/@typescript-eslint/type-utils\n    @typescript-eslint/utils  8.71.1-alpha.0 - 8.71.1\n    Depends on vulnerable versions of @typescript-eslint/typescript-estree\n    node_modules/@typescript-eslint/utils\n    typescript-eslint  8.71.1-alpha.0 - 8.71.1\n    Depends on vulnerable versions of @typescript-eslint/eslint-plugin\n    Depends on vulnerable versions of @typescript-eslint/parser\n    Depends on vulnerable versions of @typescript-eslint/typescript-estree\n    Depends on vulnerable versions of @typescript-eslint/utils\n    node_modules/typescript-eslint\n\nunzipper  <=0.12.4\nSeverity: high\nunzipper: Zip Slip Arbitrary File Write via Sibling-Prefix Path Validation Bypass - https://github.com/advisories/GHSA-2756-j7rr-9464\nfix available via `npm audit fix --force`\nWill install exceljs@1.7.0, which is a breaking change\nnode_modules/unzipper\n\n14 vulnerabilities (5 moderate, 9 high)\n\nTo address issues that do not require attention, run:\n  npm audit fix\n\nTo address all issues (including breaking changes), run:\n  npm audit fix --force"
    at: "2026-12-15T01:28:35Z"
    tree: ba8c8d47a34c0c86dd0349891db77a56e16a6cff6c7161ca6abee0f5b7246610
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
