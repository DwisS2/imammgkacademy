import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Setelah makanan masuk ke mulut, beri arahan agar bibir ditutup.</strong></p>
  <p>Jika嚥下機能 menurun, bantuan makan harus mencegahむせ dan誤嚥. Posisi kepala, jumlah makanan, dan cara memasukkan makanan sangat penting.</p>
  <p>Pilihan 5 benar karena menutup口唇 membantu makanan tetap di dalam mulut dan memudahkan proses mengunyah serta menelan.</p>
  <p>Pilihan 1 salah karena menengadahkan kepala ke belakang membuat jalan napas lebih terbuka dan meningkatkan risiko誤嚥.</p>
  <p>Pilihan 2 salah karena satu suapan yang terlalu banyak sulit dikontrol dan mudah menyebabkan tersedak.</p>
  <p>Pilihan 3 salah karena makanan yang langsung dimasukkan ke奥 mulut dapat masuk ke tenggorokan sebelum siap ditelan.</p>
  <p>Pilihan 4 salah karena berbicara atau memberi penjelasan saat pengguna sedang咀嚼 dapat mengganggu konsentrasi makan dan meningkatkan risikoむせ.</p>
  <p>Intinya: sedikit demi sedikit, posisi aman, tunggu sampai selesai menelan, lalu lanjutkan suapan berikutnya.</p>
</section>`],
  ['2012-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. ビール.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong> untuk mencegah脱水. Pencegahan脱水 dilakukan dengan cairan dan makanan yang membantu menambah air tubuh.</p>
  <p>Pilihan 3 tidak tepat karenaビール mengandung alkohol. Alkohol memiliki efek diuretik, yaitu membuat buang air kecil meningkat, sehingga justru dapat memperparah脱水.</p>
  <p>Pilihan 1スポーツドリンク dapat membantu mengganti cairan dan elektrolit, jika digunakan sesuai kondisi.</p>
  <p>Pilihan 2みそ汁 mengandung cairan dan garam, sehingga bisa membantu asupan air dan elektrolit. Namun perhatikan pembatasan garam bila ada penyakit tertentu.</p>
  <p>Pilihan 4すいか banyak mengandung air, sehingga membantu asupan cairan.</p>
  <p>Pilihan 5ヨーグルト juga mengandung air dan mudah dikonsumsi oleh sebagian lansia.</p>
  <p>Jadi, minuman beralkohol bukan pilihan untuk hidrasi, meskipun bentuknya cair.</p>
</section>`],
  ['2012-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Nilai tekanan darah.</strong></p>
  <p>Soal ini meminta indikator yang <strong>tidak tepat</strong> untuk menilai低栄養. Penilaian gizi melihat asupan makan, berat badan, komposisi tubuh, dan data laboratorium terkait protein.</p>
  <p>Pilihan 5 tidak tepat karena血圧値 bukan indikator langsung untuk menentukan低栄養. Tekanan darah lebih banyak dipakai untuk menilai kondisi sirkulasi atau hipertensi/hipotensi.</p>
  <p>Pilihan 1食事摂取量 penting karena rendahnya asupan makan dapat menyebabkan低栄養.</p>
  <p>Pilihan 2BMI menunjukkan hubungan berat badan dan tinggi badan, sehingga berguna untuk melihat kurus atau tidak.</p>
  <p>Pilihan 3体重減少率 penting karena penurunan berat badan yang tidak disengaja adalah tanda risiko gizi buruk.</p>
  <p>Pilihan 4血清アルブミン値 sering digunakan sebagai salah satu petunjuk status protein dan gizi, meskipun harus dibaca bersama kondisi kesehatan lain.</p>
  <p>Intinya: indikator低栄養 berhubungan dengan makan, berat badan, dan protein tubuh, bukan tekanan darah sebagai indikator utama.</p>
</section>`],
  ['2012-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Hindari mandi saat perut kosong.</strong></p>
  <p>入浴介護 perlu memperhatikan kondisi tubuh sebelum, selama, dan sesudah mandi. Mandi memberi beban pada sirkulasi, suhu tubuh, dan energi.</p>
  <p>Pilihan 1 benar karena mandi saat空腹 dapat menyebabkan pusing, lemas, atau perubahan tekanan darah. Mandi juga sebaiknya dihindari segera setelah makan berat.</p>
  <p>Pilihan 2 salah karena mengecek suhu air sebaiknya dilakukan dengan termometer atau tangan介護者, bukan langsung menyiram肩 pengguna.</p>
  <p>Pilihan 3 salah karena pada片麻痺, masuk浴槽 biasanya dari sisi sehat terlebih dahulu agar lebih stabil. Saat keluar, sisi麻痺 didahulukan sesuai kondisi dan cara bantuan.</p>
  <p>Pilihan 4 salah karena berendam terlalu lama membebani jantung dan dapat menyebabkan lelah atau pusing. Tujuan mandi bukan menekan新陳代謝.</p>
  <p>Pilihan 5 salah karena tubuh harus segera dikeringkan setelah mandi agar tidak kedinginan dan kulit tidak lembap terlalu lama.</p>
  <p>Jadi, mandi harus aman: cek kondisi, suhu air, durasi, dan istirahat setelah tubuh dikeringkan.</p>
</section>`],
  ['2012-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menempelkan sacrum pada tepi pispot agar tetap tetap.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Saat memakai差し込み便器 di atas tempat tidur, posisi harus nyaman, tidak menekan tulang, dan menjaga privasi.</p>
  <p>Pilihan 3 tidak tepat karena menekan仙骨部 pada tepi便器 dapat menyebabkan nyeri, kemerahan, atau褥瘡. Pispot harus dipasang dengan benar tanpa memberi tekanan pada tulang.</p>
  <p>Pilihan 1 tepat karena pengguna perlu diberi penjelasan dan persetujuan sebelum排泄介助.</p>
  <p>Pilihan 2 tepat karena meletakkanトイレットペーパー di dalam便器 dapat mengurangi suara dan cipratan.</p>
  <p>Pilihan 4 tepat karena pada laki-laki,尿器 sering perlu disiapkan bersamaan agar buang air kecil dapat dilakukan dengan aman.</p>
  <p>Pilihan 5 tepat karena排便 adalah tindakan pribadi. Lingkungan harus dibuat agar pengguna tidak merasa malu atau sungkan.</p>
  <p>Intinya:排泄介助 harus menjaga kenyamanan, kulit, dan privasi pengguna.</p>
</section>`],
  ['2012-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gulung popok dengan bagian kotor di dalam saat membuangnya.</strong></p>
  <p>おむつ交換 harus dilakukan bersih, aman, dan mencegah penyebaran kuman. Urutan kerja dan penggunaan sarung tangan penting.</p>
  <p>Pilihan 4 benar karena menggulungおむつ dengan bagian kotor di dalam membantu mencegah kotoran menyebar dan mengurangi bau.</p>
  <p>Pilihan 1 salah karena tidak boleh memeriksa isi popok dengan tangan telanjang. Gunakan手袋 dan lihat indikator atau kondisi popok dengan cara higienis.</p>
  <p>Pilihan 2 salah karena popok kotor tidak dipakai untuk membersihkan kulit. Gunakan tisu basah, kain, atau alat pembersih sesuai prosedur.</p>
  <p>Pilihan 3 salah karena pada wanita,陰部清拭 dilakukan dari depan ke belakang, yaitu dari恥骨 arah肛門, agar bakteri dari anus tidak terbawa ke area尿道.</p>
  <p>Pilihan 5 salah karena使い捨て手袋 sebaiknya dilepas setelah bagian kotor selesai ditangani dan sebelum menyentuh pakaian atau lingkungan bersih.</p>
  <p>Jadi, prinsipnya adalah bersih ke kotor, depan ke belakang, dan cegah kontaminasi silang.</p>
</section>`],
  ['2012-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengajak ke toilet sesuai pola排泄.</strong></p>
  <p>Mさん memiliki認知症 ringan, tinggal diグループホーム, dan masih menggantiパッド sendiri. Karena ada発赤 di陰部, perlu mengurangi waktu kulit terkena urine dan menjaga kemandirian.</p>
  <p>Pilihan 4 benar karena誘導 ke toilet sesuai排泄パターン dapat mengurangi尿失禁, mengurangi kelembapan pada kulit, dan tetap mendukung kemampuan Mさん.</p>
  <p>Pilihan 1 salah karena mengganti ke布おむつ tidak otomatis menyelesaikan発赤 dan bisa membuat kulit tetap lembap jika tidak sering diganti.</p>
  <p>Pilihan 2 kurang tepat sebagai jawaban utama karena masalahnya bukan hanya cara memakai温水洗浄便座, tetapi pola失禁 dan kulit yang terpapar urine.</p>
  <p>Pilihan 3 salah karena membatasi air minum dapat menyebabkan脱水 dan infeksi saluran kemih.</p>
  <p>Pilihan 5 salah karenaパッド dengan daya serap besar bisa membuat penggantian lebih jarang dan kulit lebih lama kontak dengan urine, sehingga発赤 memburuk.</p>
  <p>Intinya: lihat pola buang air, ajak ke toilet sebelum terlambat, dan jaga kulit tetap bersih serta kering.</p>
</section>`],
  ['2012-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. チョコレート.</strong></p>
  <p>ベンジン digunakan untuk noda berbasis minyak atau lemak. Karena mudah terbakar, penggunaannya harus hati-hati dan sesuai aturan.</p>
  <p>Pilihan 1 benar karenaチョコレート mengandung lemak, sehingga termasuk noda yang dapat diproses dengan pelarut sepertiベンジン.</p>
  <p>Pilihan 2コーヒー, pilihan 3果汁, dan pilihan 4しょうゆ lebih banyak termasuk noda larut air, sehingga cara penanganannya berbeda.</p>
  <p>Pilihan 5血液 adalah noda protein. Biasanya ditangani dengan air dingin lebih dulu, bukan air panas dan bukanベンジン sebagai pilihan dasar.</p>
  <p>Jadi, bedakan jenis noda: minyak/lemak, air, protein, atau pewarna. Cara membersihkannya tidak sama.</p>
</section>`],
  ['2012-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menganjurkan tidur segera setelah makan.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong> untuk membantu安眠. Tidur yang baik dipengaruhi aktivitas siang hari, cahaya pagi, kebiasaan tidur, dan kenyamanan tempat tidur.</p>
  <p>Pilihan 5 tidak tepat karena tidur segera setelah makan dapat mengganggu pencernaan, menyebabkan rasa tidak nyaman, dan meningkatkan risiko逆流 pada sebagian orang.</p>
  <p>Pilihan 1 tepat karena運動 ringan pada siang hari membantu ritme tidur malam, asalkan tidak berlebihan.</p>
  <p>Pilihan 2 tepat karena寝具 yang bersih dan kering membuat tubuh nyaman.</p>
  <p>Pilihan 3 tepat karena cahaya pagi membantu mengatur生活リズム dan jam biologis.</p>
  <p>Pilihan 4 tepat karena介護職 perlu memahami kebiasaan tidur pengguna, seperti jam tidur, rutinitas, minuman, dan kecemasan.</p>
  <p>Intinya:安眠 dibantu oleh ritme harian yang teratur, lingkungan nyaman, dan kebiasaan yang tidak membebani tubuh.</p>
</section>`],
  ['2012-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mempertahankan posisi tubuh yang sama.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Padaターミナル期, tujuan介護 adalah mengurangi苦痛, menjaga kenyamanan, dan mendukung keluarga.</p>
  <p>Pilihan 4 tidak tepat karena mempertahankan同一体位 dapat menyebabkan nyeri, sesak, dan褥瘡. Posisi perlu diubah dengan hati-hati sesuai kondisi agar Nさん nyaman.</p>
  <p>Pilihan 1 tepat karena尿量 adalah informasi penting untuk melihat kondisi全身状態 pada akhir kehidupan.</p>
  <p>Pilihan 2 tepat karena suara yang tenang dan話しかけ dapat memberi安心感, meskipun respons Nさん lemah.</p>
  <p>Pilihan 3 tepat karena口腔内が乾燥 atau kotor dapat menimbulkan ketidaknyamanan. Kebersihan mulut tetap penting.</p>
  <p>Pilihan 5 tepat karena keluarga perlu diberi kesempatan berada di dekat pengguna jika memungkinkan.</p>
  <p>Jadi, terminal care bukan memaksakan tindakan, tetapi menjaga nyaman, tenang, bersih, dan dekat dengan orang penting.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 051-060.`);
