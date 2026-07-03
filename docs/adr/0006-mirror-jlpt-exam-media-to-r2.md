# Mirror Media Ujian JLPT ke Cloudflare R2

Gambar dan audio soal Nihonez disalin ke Cloudflare R2 saat enrichment/import, sementara URL sumber tetap disimpan untuk audit. Mirror menghindari hotlink dan menjaga ujian tetap berfungsi bila URL sumber berubah, dengan konsekuensi kebutuhan storage, pipeline sinkronisasi, dan kontrol akses media sendiri.
