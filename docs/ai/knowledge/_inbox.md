# Knowledge inbox

<!-- New entries land here; `aitk knowledge compact` files them by topic. -->

- Advisori baru di dependensi dev bisa menggagalkan aitk check/audit tanpa perubahan kode: perbaiki dengan npm audit fix (non-force) / naikkan override patch, sisanya pengecualian beralasan di osv-scanner.toml. <!-- aitk:k date=2026-12-15 task=T-msdx -->
- Agregat bersyarat = agg(...) FILTER (WHERE ...) di aggSql; nilai syarat diikat bindCalc lewat parameter $m<i>w<n>; setiap penjelajah daun rumus (measureCols, valueColumns, mapCalcColumns, aggKey) wajib ikut menelusuri where. <!-- aitk:k date=2026-12-15 task=T-ddvg tags=widgets -->
- Isian angka penyusun rumus bergaya Indonesia (parseConstText: titik + 3 digit = ribuan); nilai tersimpan yang dimuat kembali ke isian wajib diformat id-ID tanpa pengelompokan, bukan String(n). <!-- aitk:k date=2026-12-15 task=T-9ahg tags=widgets -->
- Draf isian yang memuat nilai tersimpan sebaiknya membawa nilai aslinya (keep) dan memakainya hanya bila isian tidak disentuh DAN nilai masih sah untuk tipe kolom saat ini; tanpa cek tipe, perbaikan chip setelah tipe kolom berubah tidak terjadi. <!-- aitk:k date=2026-12-15 task=T-0t2t -->
- Label ekspor sisa Top N = PIVOT_OTHER_EXPORT_LABEL (spec.ts); varian cetak pivot-markup screen=false memakainya. <!-- aitk:k date=2026-12-15 task=T-tpw2 tags=ui,query -->
- Saat membaca angka sel pivot di e2e, buang span .sr-only yang diawali ',' (label status warna). <!-- aitk:k date=2026-12-15 task=T-scca -->
- Route polling harus membalas status akhir dengan 200; 404 memicu onStop (refresh) di usePolling sehingga onDone tidak pernah jalan. <!-- aitk:k date=2026-12-15 task=T-vxp0 -->
- Meneruskan req.signal ke QueryDeps aman karena cache hanya menyimpan ok/QUERY_TIMEOUT dan tidak ada single-flight; query dibatalkan → QUERY_BUSY. <!-- aitk:k date=2026-12-16 task=T-md84 -->
