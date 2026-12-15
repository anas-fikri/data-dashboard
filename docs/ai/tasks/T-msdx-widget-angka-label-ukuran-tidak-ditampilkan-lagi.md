---
id: T-msdx
title: 'Widget Angka: label ukuran tidak ditampilkan lagi di dalam kartu (masukan CCO — dobel dengan judul)'
status: in_review
profile: standard
created: "2026-12-15T01:16:34Z"
updated: "2026-12-15T01:18:54Z"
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
