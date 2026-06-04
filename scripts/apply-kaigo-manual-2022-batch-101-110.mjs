import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-101': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Tulang mengandung protein.</strong></p>
  <p>Tulang tidak hanya terdiri dari kalsium. Tulang juga mengandung kolagen, yaitu protein yang memberi kelenturan dan kekuatan struktur.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena kalsium tulang cenderung berkurang dengan penuaan.</p>
  <p>Pilihan 3 salah karena beban yang sesuai justru membantu mempertahankan kekuatan tulang.</p>
  <p>Pilihan 4 salah karena osteoblas membentuk tulang. Sel yang merombak tulang adalah osteoklas.</p>
  <p>Pilihan 5 salah karena penyerapan kalsium dibantu vitamin D, bukan vitamin A.</p>
  <p>Jadi, tulang tersusun dari mineral seperti kalsium dan komponen protein seperti kolagen.</p>
</section>`,

  '2022-102': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memperluas bidang tumpuan.</strong></p>
  <p>Body mechanics adalah prinsip penggunaan tubuh agar perawatan lebih aman dan efisien bagi petugas maupun pengguna layanan.</p>
  <p>Dengan membuka kaki ke depan-belakang atau kanan-kiri, bidang tumpuan menjadi lebih luas dan posisi petugas lebih stabil.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena pusat berat pengguna layanan sebaiknya didekatkan, bukan dijauhkan.</p>
  <p>Pilihan 3 salah karena memutar pinggang meningkatkan risiko cedera punggung.</p>
  <p>Pilihan 4 salah karena pusat berat lebih aman dibuat rendah.</p>
  <p>Pilihan 5 salah karena bidang gesekan saat memindahkan sebaiknya dikurangi agar gerakan lebih ringan.</p>
  <p>Jadi, prinsip dasar body mechanics adalah stabil, dekat, rendah, tidak memutar pinggang, dan mengurangi gesekan.</p>
</section>`,

  '2022-103': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Karbohidrat.</strong></p>
  <p>Tiga zat gizi utama adalah karbohidrat, protein, dan lemak. Ketiganya menjadi sumber energi dan bahan penting bagi tubuh.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 air sangat penting bagi tubuh, tetapi bukan termasuk tiga zat gizi utama.</p>
  <p>Pilihan 3 vitamin termasuk zat gizi mikro.</p>
  <p>Pilihan 4 natrium adalah mineral atau elektrolit.</p>
  <p>Pilihan 5 kalsium juga mineral.</p>
  <p>Jadi, jika ditanya三大栄養素, ingat: karbohidrat, protein, dan lemak.</p>
</section>`,

  '2022-104': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rasa haus.</strong></p>
  <p>Pada diabetes yang tidak terkontrol, kadar gula darah tinggi membuat tubuh menarik banyak air untuk mengeluarkan gula melalui urine.</p>
  <p>Akibatnya, orang menjadi sering buang air kecil dan merasa sangat haus.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 tremor lebih khas pada hipoglikemia atau gula darah rendah.</p>
  <p>Pilihan 2 berkeringat juga sering muncul pada hipoglikemia.</p>
  <p>Pilihan 4 oliguria tidak khas untuk hiperglikemia awal; biasanya urine justru meningkat.</p>
  <p>Pilihan 5 palpitasi lebih sering dikaitkan dengan hipoglikemia atau respons stres tertentu.</p>
  <p>Jadi, tanda klasik hiperglikemia adalah haus, banyak minum, banyak urine, dan kadang berat badan turun.</p>
</section>`,

  '2022-105': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Penurunan tekanan darah.</strong></p>
  <p>Mさん berendam lama, lalu tiba-tiba berdiri dari bak mandi dan menjadi goyah.</p>
  <p>Saat berendam, pembuluh darah melebar. Jika berdiri mendadak, tekanan darah dapat turun sementara sehingga otak kekurangan aliran darah sesaat dan muncul pusing atau goyah.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 kenaikan suhu tubuh bisa terjadi saat mandi, tetapi bukan penyebab paling tepat dari goyah mendadak saat berdiri.</p>
  <p>Pilihan 2 peningkatan frekuensi napas bukan penjelasan utama kasus ini.</p>
  <p>Pilihan 3 peningkatan denyut jantung bisa terjadi, tetapi gejala goyah saat berdiri lebih sesuai dengan penurunan tekanan darah.</p>
  <p>Pilihan 4 penurunan saturasi oksigen tidak ditunjukkan oleh situasi soal.</p>
  <p>Jadi, saat membantu mandi lansia, hindari berdiri mendadak dan amati hipotensi ortostatik.</p>
</section>`,

  '2022-106': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Feses agak lunak.</strong></p>
  <p>Bristol Stool Form Scale membagi bentuk feses menjadi 7 tipe berdasarkan bentuk dan kekerasan.</p>
  <p>Feses normal umumnya berbentuk seperti sosis atau pisang, permukaannya halus atau sedikit retak, dan tidak terlalu keras maupun terlalu cair.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 feses cair termasuk diare.</p>
  <p>Pilihan 2 feses keras menunjukkan konstipasi.</p>
  <p>Pilihan 3 feses seperti lumpur cenderung ke diare.</p>
  <p>Pilihan 4 feses kecil-kecil seperti bola menunjukkan konstipasi.</p>
  <p>Jadi, feses normal adalah yang mudah keluar, berbentuk, dan agak lunak.</p>
</section>`,

  '2022-107': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Makan malam kecil atau camilan sampai kenyang sebelum tidur.</strong></p>
  <p>Aさん tidur pukul 21.30, tetapi pukul 21.00 ia makan malam tambahan sampai kenyang. Ini terlalu dekat dengan waktu tidur.</p>
  <p>Makan sampai kenyang sebelum tidur membuat sistem pencernaan tetap bekerja dan dapat menurunkan kualitas tidur.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 kopi saat sarapan tidak menjadi masalah utama karena diminum pagi hari.</p>
  <p>Pilihan 2 tidur siang 20 menit pada pukul 14.00 masih dalam batas wajar.</p>
  <p>Pilihan 3 jalan sore 30 menit justru dapat membantu kesehatan dan tidur.</p>
  <p>Pilihan 4 mendengarkan musik favorit dapat membantu relaksasi jika tidak terlalu merangsang.</p>
  <p>Jadi, kebiasaan yang paling perlu diperbaiki adalah makan kenyang tepat sebelum tidur.</p>
</section>`,

  '2022-108': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kematian bermartabat atau尊厳死.</strong></p>
  <p>Bさん tidak ingin menerima pengobatan yang hanya bertujuan memperpanjang hidup saat kematian sudah dekat. Ia ingin menjalani akhir hidup secara alami.</p>
  <p>Keinginan seperti ini disebut尊厳死, yaitu tidak melakukan perawatan perpanjangan hidup yang berlebihan dan membiarkan proses akhir hidup berjalan alami dengan tetap menjaga martabat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 brain death adalah hilangnya seluruh fungsi otak termasuk batang otak.</p>
  <p>Pilihan 2 sudden death adalah kematian mendadak.</p>
  <p>Pilihan 4 active euthanasia adalah tindakan aktif untuk mengakhiri hidup, berbeda dari menolak terapi perpanjangan hidup berlebihan.</p>
  <p>Pilihan 5 cardiac death adalah kematian karena berhentinya fungsi jantung.</p>
  <p>Jadi, menolak perpanjangan hidup berlebihan dan ingin akhir alami adalah尊厳死.</p>
</section>`,

  '2022-109': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memasukkan nutrisi.</strong></p>
  <p>介護福祉士 yang telah memenuhi syarat dan pelatihan dapat melakukan tindakan tertentu terkait経管栄養 sesuai aturan.</p>
  <p>Tindakan yang dapat dilakukan adalah pemberian atau injeksi nutrisi melalui jalur yang sudah terpasang, dalam batas prosedur yang ditentukan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mengubah jenis nutrisi adalah keputusan medis atau gizi, bukan wewenang介護福祉士.</p>
  <p>Pilihan 2 menentukan kecepatan pemberian juga mengikuti instruksi medis.</p>
  <p>Pilihan 3 memasang selang nasogastrik ke lambung adalah tindakan medis.</p>
  <p>Pilihan 5 mengganti kateter gastrostomi secara berkala juga tindakan medis.</p>
  <p>Jadi,介護福祉士 tidak menentukan isi atau memasang alat, tetapi dapat menjalankan pemberian nutrisi sesuai prosedur dan instruksi.</p>
</section>`,

  '2022-110': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saturasi oksigen arteri.</strong></p>
  <p>Saat melakukan suction dahak di dalam kanula trakea, jalan napas dapat terganggu sementara. Jika waktu suction lebih lama dari instruksi, risiko kekurangan oksigen meningkat.</p>
  <p>Karena itu, setelah suction yang terlalu lama, hal yang paling perlu diperhatikan adalah penurunan SpO2 atau saturasi oksigen.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 suhu tubuh penting untuk pemantauan umum, tetapi bukan indikator utama akibat suction terlalu lama.</p>
  <p>Pilihan 2 gula darah tidak berkaitan langsung dengan lama suction.</p>
  <p>Pilihan 4 warna dahak penting diamati, tetapi pada kasus suction terlalu lama yang paling kritis adalah oksigenasi.</p>
  <p>Pilihan 5 jumlah air liur tidak menjadi prioritas utama.</p>
  <p>Jadi, suction harus sesuai waktu instruksi dan setelahnya pantau kondisi napas serta SpO2.</p>
</section>`
};

let updated = 0;
for (const q of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, q.id)) {
    q.explanationHtml = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations for 2022 batch 101-110.`);
