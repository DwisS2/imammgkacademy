# Pisahkan Model Attempt Ujian Simulasi JLPT

Ujian simulasi memakai tabel `jlpt_mock_exams`, `jlpt_mock_exam_attempts`, dan `jlpt_mock_exam_answers` yang terpisah dari sesi latihan JLPT lama. Model lama memilih soal acak dari `jlpt_questions`, sedangkan ujian simulasi mempertahankan paket tetap dari `nihonez_questions`; pemisahan menghindari foreign key polimorfik/nullable dan memungkinkan fitur lama dihapus tanpa merusak riwayat ujian baru.
