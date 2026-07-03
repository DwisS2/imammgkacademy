# Simpan Koreksi Soal Ujian JLPT sebagai Override

Koreksi admin terhadap soal Nihonez disimpan dalam `jlpt_mock_exam_question_overrides`, bukan ditulis langsung ke data sumber. Runtime menggabungkan sumber dan override agar provenance tetap tersedia dan proses scrape/import ulang tidak menimpa koreksi manual; konsekuensinya query dan admin UI harus memakai satu lapisan merge yang konsisten.
