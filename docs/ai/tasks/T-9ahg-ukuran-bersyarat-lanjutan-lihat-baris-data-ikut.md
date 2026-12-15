---
id: T-9ahg
title: 'Ukuran bersyarat lanjutan: ''Lihat baris data'' ikut syarat ukuran + kunci baris syarat stabil'
status: in_progress
profile: standard
tags:
  - widgets
created: "2026-12-15T05:46:34Z"
updated: "2026-12-15T07:01:54Z"
created_by: claude-code
workers:
  - claude-code
branch: claude/cool-babbage-t5yojt
base: 2601752c1ce3e61d42f9bf5a1392e6faa745f9b6
---

## Objective
Temuan Low review T-ddvg: drill 'Lihat baris data' pada grafik berukuran bersyarat menampilkan semua baris kategori (bukan hanya yang memenuhi syarat) tanpa catatan; CondRow memakai key indeks; sunting syarat pada chip yang sudah ada (sekarang hapus lalu buat ulang); desimal eq lewat DOUBLE (selaras filter widget).

## Acceptance criteria
- [ ] Given grafik dengan ukuran bersyarat, when Lihat baris data dibuka, then baris disaring syarat atau ada catatan jelas

## Risk
Impact: jalur klik-tembus widget grafik (service.ts drill) + DashClause varian baru `cond` (sql.ts dashClauses, prune.ts aman: bukan in/range → tidak memangkas); penyusun rumus (state ubah chip).
Security (STRIDE): Tampering/Injection — syarat diambil dari config widget tersimpan di server (bukan body klien), nilai lewat parameter $f<n> (paramValue), kolom lewat ident(c<pos>); Information disclosure — drill hanya memperkecil baris (AND), kolom tetap kolom detail widget (D6).
Rollback: tanpa migrasi; rollback image ke v1.25.0 aman (config widget tidak berubah).
Validation: tests/features/query/calc-cond-drill.test.ts (DuckDB nyata: COUNTIF, bukan+kosong, dua syarat, campuran), e2e calc-widgets T-9ahg (catatan campuran, ubah chip, drill tersaring), kpi-drill.

## Notes

- 2026-12-15T07:01:54Z Drill: syarat ukuran (sama di semua daun, calcDrillWhere) jadi DashClause op cond dengan SQL condExpr yang sama dengan FILTER (WHERE) ukuran; campuran → catatan drill-cond-note. Editor: kunci CondRow stabil, Ubah ukuran/syarat (tombol/Enter), Simpan mengganti chip di tempat. Rilis v1.25.1.
