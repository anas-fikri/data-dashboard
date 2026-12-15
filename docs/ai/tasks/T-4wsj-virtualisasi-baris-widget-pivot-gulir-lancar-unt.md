---
id: T-4wsj
title: 'Virtualisasi baris widget Pivot: gulir lancar untuk ribuan baris'
status: todo
profile: standard
tags:
  - widgets
created: "2026-12-15T05:31:00Z"
updated: "2026-12-15T05:31:00Z"
created_by: claude-code
---

## Objective
Masukan CCO: gulir baris dashboard tidak jalan untuk data banyak. Pivot merender semua baris sekaligus; render hanya baris yang terlihat (+ buffer) dengan spacer atas/bawah, kepala tetap menempel, keyboard dan pembaca layar tetap bisa.

## Acceptance criteria
- [ ] Given pivot dengan ribuan baris, when digulir, then hanya baris di sekitar layar yang ada di DOM dan gulir tetap lancar
- [ ] Given pivot sedikit baris (di bawah ambang), then markup sama seperti sebelumnya
- [ ] Given PDF/ekspor, then tetap merender semua baris (virtualisasi hanya varian layar)

## Risk
(Required for strict profile. Impact:, Security (STRIDE):, Rollback:, Validation:)

## Notes
