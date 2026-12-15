---
id: T-0t2t
title: 'Penyusun rumus: fokus & pengumuman mode Ubah ukuran/syarat (temuan Low review T-9ahg)'
status: in_review
profile: standard
created: "2026-12-15T07:07:13Z"
updated: "2026-12-15T10:24:51Z"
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
