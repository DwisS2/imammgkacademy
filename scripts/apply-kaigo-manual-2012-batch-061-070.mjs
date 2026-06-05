import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memasukkan semua hal yang diinginkan pengguna.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. 介護過程 adalah proses berpikir sistematis: mengumpulkan informasi, menilai, membuat rencana, melaksanakan, lalu mengevaluasi.</p>
  <p>Pilihan 2 tidak tepat karena keinginan利用者 harus dihormati, tetapi tidak semua keinginan bisa langsung dimasukkan. Harus dilihat keamanan, kesehatan, kemampuan, lingkungan, dan prioritas支援.</p>
  <p>Pilihan 1 tepat karena介護過程 membuat介護 berdasarkan根拠, bukan perasaan atau kebiasaan saja.</p>
  <p>Pilihan 3 tepat karena介護 bertujuan mendukung自己実現 pengguna.</p>
  <p>Pilihan 4 tepat karena setiap pengguna memiliki kondisi dan生活歴 berbeda, sehingga perlu介護 yang cocok secara individual.</p>
  <p>Pilihan 5 tepat karena proses yang terencana meningkatkan専門性介護.</p>
  <p>Intinya: hormati keinginan pengguna, tetapi ubah menjadi rencana yang realistis, aman, dan berbasis asesmen.</p>
</section>`],
  ['2012-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menjelaskan生活課題 menjadi dasar支援.</strong></p>
  <p>Dalam介護過程,情報収集 danアセスメント dilakukan untuk memahami kehidupan pengguna dan menemukan生活課題 yang perlu dibantu.</p>
  <p>Pilihan 5 benar karena支援 harus punya alasan. Ketika生活課題 jelas,介護職 bisa menentukan tujuan dan cara bantuan yang tepat.</p>
  <p>Pilihan 1 salah karena主観的情報, seperti keluhan, perasaan, dan harapan pengguna, tetap perlu dianalisis bersama informasi objektif.</p>
  <p>Pilihan 2 salah karenaアセスメント bukan menggeneralisasi個別性, tetapi memahami keunikan orang tersebut.</p>
  <p>Pilihan 3 salah karena informasi harus dihubungkan. Misalnya makan, aktivitas, obat, dan排便 bisa saling berkaitan.</p>
  <p>Pilihan 4 salah karena jika生活課題 ada beberapa, kita tidak asal memilih satu saja. Perlu menentukan prioritas, hubungan, dan urutan penanganan.</p>
  <p>Jadi,アセスメント adalah menghubungkan data untuk menemukan alasan bantuan.</p>
</section>`],
  ['2012-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 先入観.</strong></p>
  <p>Soal ini meminta hal yang <strong>tidak diperlukan</strong> dalam情報収集 danアセスメント. Penilaian harus objektif, etis, dan berdasarkan fakta.</p>
  <p>Pilihan 4 tidak tepat karena先入観 berarti prasangka atau asumsi awal. Ini membuat介護職 mudah salah menilai pengguna.</p>
  <p>Pilihan 1倫理観 diperlukan karena informasi pengguna bersifat pribadi dan harus dijaga dengan hormat.</p>
  <p>Pilihan 2観察力 penting untuk melihat perubahan kecil pada tubuh, ekspresi, perilaku, dan lingkungan.</p>
  <p>Pilihan 3推測力 diperlukan untuk memikirkan kemungkinan penyebab, tetapi harus tetap diuji dengan data.</p>
  <p>Pilihan 5判断力 diperlukan untuk memilih informasi penting dan menentukan prioritas支援.</p>
  <p>Intinya: gunakan observasi dan analisis, bukan label atau prasangka.</p>
</section>`],
  ['2012-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 生活課題 adalah hal yang harus diselesaikan untuk mewujudkan生活 yang diinginkan pengguna.</strong></p>
  <p>Dalam介護過程,生活課題 bukan sekadar masalah fisik. Ini adalah hambatan yang menghalangi pengguna hidup sesuai harapannya.</p>
  <p>Pilihan 1 benar karena生活課題 dirumuskan agar pengguna bisa mendekati生活 yang ia inginkan.</p>
  <p>Pilihan 2 kurang tepat karena penyebab masalah adalah bagian dari analisis, tetapi生活課題 bukan hanya penyebab. Ia adalah masalah kehidupan yang perlu diselesaikan.</p>
  <p>Pilihan 3 salah karena長期目標 harus realistis dan mungkin dicapai, meskipun butuh waktu.</p>
  <p>Pilihan 4 salah karena短期目標 adalah target perubahan pada pengguna atau kehidupan pengguna, bukan target tindakan介護職 semata.</p>
  <p>Pilihan 5 salah karena tujuan harus memiliki batas waktu agar bisa dievaluasi.</p>
  <p>Jadi, tujuan介護 harus konkret, realistis, terkait生活課題, dan bisa dievaluasi.</p>
</section>`],
  ['2012-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Isi rencana yang sudah dibuat tidak diubah.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. 介護計画 adalah rencana kerja, tetapi harus dievaluasi dan diubah jika kondisi pengguna berubah.</p>
  <p>Pilihan 2 tidak tepat karena rencana介護 bukan dokumen yang kaku. Jika tujuan sudah tercapai, kondisi memburuk, atau kebutuhan berubah, rencana harus direvisi.</p>
  <p>Pilihan 1 tepat karena利用者の同意 penting. Rencana tidak boleh dibuat sepihak.</p>
  <p>Pilihan 3 tepat karena長期目標 dan短期目標 harus saling terhubung.</p>
  <p>Pilihan 4 tepat karena saat membuat rencana,介護職 perlu memperkirakan efek bantuan bagi pengguna.</p>
  <p>Pilihan 5 tepat karena rencana harus konkret agar semua anggota tim dapat melakukan bantuan dengan cara yang sama.</p>
  <p>Intinya:介護計画 dibuat, dijalankan, dievaluasi, lalu diperbaiki sesuai keadaan.</p>
</section>`],
  ['2012-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Perubahan suhu tubuh.</strong></p>
  <p>Soal ini meminta hal dengan <strong>prioritas rendah</strong> untuk tujuan “便秘 teratasi dan bisa排便 tanpa苦痛”. Fokus utamanya adalah faktor yang memengaruhi排便.</p>
  <p>Pilihan 3 menjadi prioritas lebih rendah karena体温の変化 tidak langsung menjadi data utama untuk menilai便秘, kecuali ada tanda penyakit lain.</p>
  <p>Pilihan 1 penting karena kemampuan座位保持 di toilet memengaruhi posisi排便 dan rasa aman.</p>
  <p>Pilihan 2 penting karena makanan, cairan, dan jumlah asupan sangat berhubungan dengan便秘.</p>
  <p>Pilihan 4 penting karena量・性状 tinja menunjukkan tingkat便秘 dan perubahan kondisi.</p>
  <p>Pilihan 5 penting karena aktivitas siang hari membantu pergerakan usus.</p>
  <p>Jadi, untuk便秘, prioritaskan asupan, aktivitas, posisi toilet, dan kondisi tinja.</p>
</section>`],
  ['2012-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kebersihan口腔.</strong></p>
  <p>Soal ini meminta sudut pandangアセスメント yang <strong>tidak tepat</strong> untuk target排泄 di toilet. Aさん memiliki認知症,頻尿, bangun malam, berjalan di koridor, dan buang air kecil di tempat sampah.</p>
  <p>Pilihan 5 tidak tepat karena口腔の清潔 tidak langsung berkaitan dengan penyebab Aさん buang air kecil di tempat sampah.</p>
  <p>Pilihan 1尿意 penting untuk tahu apakah Aさん merasakan ingin buang air kecil.</p>
  <p>Pilihan 2水分摂取量 penting karena berhubungan dengan頻尿 dan pola buang air.</p>
  <p>Pilihan 3トイレの場所の認知状況 sangat penting karena認知症 dapat membuat Aさん tidak mengenali lokasi toilet.</p>
  <p>Pilihan 4夜間の睡眠状態 penting karena ia bangun 2 sampai 3 kali pada malam hari dan berjalan di koridor.</p>
  <p>Intinya: untuk排泄 di toilet, nilai rasa ingin BAK, pola cairan, tidur malam, dan kemampuan mengenali toilet.</p>
</section>`],
  ['2012-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bertukar informasi dengan profesi lain dan memperjelas生活課題 pengguna.</strong></p>
  <p>介護過程 sering dilakukan denganチームアプローチ. Setiap profesi membawa sudut pandang berbeda untuk memahami pengguna secara menyeluruh.</p>
  <p>Pilihan 3 benar karena情報交換 dengan他職種 membantu menemukan生活課題 yang lebih tepat dan membuat rencana支援 lebih lengkap.</p>
  <p>Pilihan 1 salah karena tujuan tim harus dibagi dan disepakati bersama.</p>
  <p>Pilihan 2 salah karena setiap専門職 justru memiliki視点 berbeda. Perbedaan ini saling melengkapi.</p>
  <p>Pilihan 4 salah karenaボランティア juga dapat menjadi bagian dari dukungan, sesuai peran dan aturan.</p>
  <p>Pilihan 5 salah karena anggota tim dapat berubah sesuai kebutuhan pengguna, misalnya dokter, perawat, PT, OT, ahli gizi, keluarga, atau layanan sosial.</p>
  <p>Jadi,チームアプローチ berarti berbagi tujuan, berbagi informasi, dan memakai keahlian masing-masing.</p>
</section>`],
  ['2012-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 第1号被保険者 dalam介護保険法 adalah usia 65 tahun ke atas.</strong></p>
  <p>Soal ini menanyakan ketentuan usia lansia dalam beberapa sistem. Angka usia sering menjadi poin jebakan.</p>
  <p>Pilihan 3 benar karena dalam介護保険,第1号被保険者 adalah orang berusia65歳以上.</p>
  <p>Pilihan 1 salah karena老齢厚生年金 bukan dibayar mulai 55 tahun sebagai aturan umum.</p>
  <p>Pilihan 2 salah karena老人福祉法 umumnya menargetkan高齢者 dengan dasar 65 tahun ke atas, bukan prinsip 60 tahun ke atas.</p>
  <p>Pilihan 4 salah karena後期高齢者医療制度 menargetkan terutama75歳以上, bukan 70 tahun ke atas.</p>
  <p>Pilihan 5 salah karenaWHO umumnya mendefinisikan高齢者 sebagai65歳以上, bukan 70 tahun ke atas.</p>
  <p>Intinya: untuk介護保険, ingat jelas: 第1号 = 65 tahun ke atas, 第2号 = 40 sampai 64 tahun dengan penyakit tertentu.</p>
</section>`],
  ['2012-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Usia munculnya老性自覚 berbeda pada setiap orang.</strong></p>
  <p>老年期 tidak dialami sama oleh semua orang. Cara seseorang menyadari dirinya “sudah tua” dipengaruhi tubuh, penyakit, pekerjaan, keluarga, peran sosial, dan cara berpikir.</p>
  <p>Pilihan 1 benar karena老性自覚 memiliki個人差. Ada orang yang merasa tua lebih cepat, ada yang tetap merasa aktif walaupun usia kronologisnya tinggi.</p>
  <p>Pilihan 2 salah karena penyakit dapat memengaruhi munculnya老性自覚, misalnya ketika kemampuan bergerak atau aktivitas menurun.</p>
  <p>Pilihan 3 salah karena定年 dapat mengubah社会的役割, tetapi tidak berarti semua peran sosial hilang. Masih ada peran keluarga, komunitas, hobi, dan kegiatan sukarela.</p>
  <p>Pilihan 4 salah karena精神機能 tidak selalu turun secara seragam. Beberapa fungsi dapat dipertahankan, dan pengalaman hidup tetap menjadi kekuatan.</p>
  <p>Pilihan 5 salah karenaサクセスフルエイジング berkaitan dengan penuaan yang berhasil dan kualitas hidup, termasuk幸福感 subjektif, bukan “kebahagiaan objektif” saja.</p>
  <p>Jadi, penuaan harus dilihat secara individual, bukan hanya dari angka usia.</p>
</section>`],
]);

let updated = 0;
for (const question of data) {
  const explanation = explanations.get(question.id);
  if (!explanation) continue;
  question.explanationHtml = explanation;
  updated += 1;
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2012 batch 061-070.`);
