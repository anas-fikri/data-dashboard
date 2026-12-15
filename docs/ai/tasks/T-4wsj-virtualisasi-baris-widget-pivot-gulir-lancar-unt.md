---
id: T-4wsj
title: 'Virtualisasi baris widget Pivot: gulir lancar untuk ribuan baris'
status: blocked
profile: standard
tags:
  - widgets
created: "2026-12-15T05:31:00Z"
updated: "2026-12-15T05:49:25Z"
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
- 2026-12-15T05:49:24Z 2026-12-15: reproduksi di Chromium (3000 baris; Tabel 100 baris/halaman, Pivot dibatasi server 200 baris terdalam): gulir roda mouse mode lihat+ubah dan gulir sentuh ponsel 390px BERJALAN. Virtualisasi tidak dikerjakan (Pivot maks ±24 rb sel, manfaat kecil). Dugaan: user mengira gulir macet padahal Tabel berhenti di 100 baris (perlu tombol halaman) atau Pivot berhenti di 200 baris. Menunggu detail pemilik (widget, perangkat/browser, rekaman).
- 2026-12-15T05:49:25Z Blocked: Gulir tidak bisa direproduksi; menunggu detail/rekaman dari pemilik
