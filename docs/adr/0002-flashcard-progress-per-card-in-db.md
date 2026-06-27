# ADR 0002: FlashcardCardProgress disimpan per kartu di DB, bukan per sesi

Progress belajar flashcard (status `belum_dipelajari` / `masih_dipelajari` / `dikuasai`) disimpan per user per kartu di database, bukan hanya sebagai state in-memory dalam satu sesi. Status berubah langsung saat user menekan tombol di study session (fire-and-forget mutation).

Alternatif yang ditolak: menyimpan progress per FlashcardSet (lebih kasar, tidak cukup untuk filter kartu individual), dan menyimpan in-memory saja (hilang saat user tutup browser — membuat ring counter di set detail page tidak bermakna).
