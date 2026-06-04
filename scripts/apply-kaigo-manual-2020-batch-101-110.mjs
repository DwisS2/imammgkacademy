import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-101': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rehabilitasi dimulai sejak dini.</strong></p>
  <p>Soal ini membahas fraktur leher femur pada lansia.</p>
  <p>Fraktur leher femur pada lansia paling sering terjadi karena jatuh. Setelah fraktur, nyeri kuat di pangkal paha dan kesulitan berdiri atau berjalan sering muncul.</p>
  <p><strong>Opsi 1 salah.</strong> Penyebab paling sering bukan jatuh dari tempat tinggi, tetapi jatuh biasa atau転倒.</p>
  <p><strong>Opsi 2 salah.</strong> Setelah fraktur biasanya ada nyeri kuat dan kesulitan berdiri atau berjalan, bukan tanpa gejala.</p>
  <p><strong>Opsi 3 benar.</strong> Lansia mudah kehilangan kekuatan otot jika lama berbaring. Rehabilitasi dini penting untuk mempertahankan ADL dan mencegah komplikasi.</p>
  <p><strong>Opsi 4 salah.</strong> Pada fraktur leher femur, pedoman umumnya menganjurkan tindakan operasi, bukan hanya terapi konservatif.</p>
  <p><strong>Opsi 5 salah.</strong> Prognosis tidak selalu baik karena tulang sulit menyatu dan ada risiko pseudoarthrosis atau nekrosis kepala femur.</p>
  <p><strong>Intinya:</strong> setelah fraktur leher femur pada lansia, rehabilitasi dini penting agar tidak cepat terjadi penurunan fungsi.</p>
</section>`,

  '2020-102': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pada fase先行期, sekresi air liur meningkat.</strong></p>
  <p>Proses makan dan menelan terdiri dari lima fase: 先行期, 準備期, 口腔期, 咽頭期, dan 食道期.</p>
  <p>先行期 adalah fase sebelum makanan masuk mulut, ketika seseorang melihat, mencium, dan mengenali makanan. Hal ini dapat meningkatkan nafsu makan dan air liur.</p>
  <p><strong>Opsi 1 benar.</strong> Tampilan, aroma, dan suara makanan dapat merangsang sekresi air liur pada fase先行期.</p>
  <p><strong>Opsi 2 salah.</strong> Apnea saat menelan terjadi pada fase咽頭期, bukan準備期.</p>
  <p><strong>Opsi 3 salah.</strong> Penutupan laring terjadi pada fase咽頭期, bukan口腔期.</p>
  <p><strong>Opsi 4 salah.</strong> Pembentukan bolus makanan terjadi pada fase準備期.</p>
  <p><strong>Opsi 5 salah.</strong> Gerakan peristaltik esofagus pada fase食道期 adalah gerakan tidak sadar, bukan gerakan sadar.</p>
  <p><strong>Intinya:</strong>先行期 = mengenali makanan dan air liur keluar; 準備期 = mengunyah dan membuat bolus; 咽頭期 = menelan dengan perlindungan jalan napas.</p>
</section>`,

  '2020-103': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Inkontinensia fungsional.</strong></p>
  <p>Jさん memiliki Alzheimer dan akhir-akhir ini berjalan di dalam group home untuk mencari toilet, tetapi akhirnya mengalami inkontinensia.</p>
  <p>Ia memiliki keinginan ke toilet, tetapi karena fungsi kognitif atau kemampuan menemukan toilet terganggu, ia tidak sempat sampai tepat waktu.</p>
  <p><strong>Opsi 1 salah.</strong> Inkontinensia refleks terjadi ketika urine keluar tanpa kehendak, misalnya karena cedera medula spinalis atau gangguan saraf pusat.</p>
  <p><strong>Opsi 2 salah.</strong> Frekuensi berkemih psikogenik terjadi karena faktor psikologis tanpa kelainan kandung kemih atau uretra.</p>
  <p><strong>Opsi 3 salah.</strong> Overflow incontinence terjadi saat urine tidak dapat keluar tuntas dan bocor sedikit-sedikit, misalnya pada pembesaran prostat.</p>
  <p><strong>Opsi 4 benar.</strong> Inkontinensia fungsional terjadi karena demensia atau penurunan fungsi tubuh membuat orang tidak sempat ke toilet.</p>
  <p><strong>Opsi 5 salah.</strong> Stress incontinence terjadi saat tekanan perut meningkat, misalnya saat batuk atau bersin.</p>
  <p><strong>Intinya:</strong> jika orang ingin ke toilet tetapi tidak sempat karena kognisi atau mobilitas, itu disebut inkontinensia fungsional.</p>
</section>`,

  '2020-104': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Segera setelah keluar, urine berwarna kuning muda dan transparan.</strong></p>
  <p>Soal ini membahas ciri urine normal.</p>
  <p>Urine normal umumnya jernih, berwarna kuning muda sampai kuning kecokelatan muda, dan tidak langsung berbau menyengat setelah keluar.</p>
  <p><strong>Opsi 1 salah.</strong> Urine normal hampir tidak mengandung protein. Jika protein muncul, dapat dicurigai gangguan ginjal.</p>
  <p><strong>Opsi 2 salah.</strong> Urine normal tidak mengandung glukosa. Jika ada gula dalam urine, dapat dicurigai diabetes atau gangguan lain.</p>
  <p><strong>Opsi 3 salah.</strong> Bau amonia muncul jika urine dibiarkan dan bakteri berkembang. Jika langsung berbau menyengat, perlu curiga infeksi saluran kemih.</p>
  <p><strong>Opsi 4 salah.</strong> Urine normal berada sekitar pH 5-7, bukan langsung alkalis.</p>
  <p><strong>Opsi 5 benar.</strong> Urine sehat setelah keluar biasanya kuning muda dan jernih.</p>
  <p><strong>Intinya:</strong> perubahan warna, kekeruhan, bau menyengat, protein, atau gula dalam urine dapat menjadi tanda masalah kesehatan.</p>
</section>`,

  '2020-105': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kurang asupan serat makanan.</strong></p>
  <p>弛緩性便秘 terjadi ketika gerakan peristaltik usus besar menurun. Feses terlalu lama berada di usus, air banyak diserap, lalu feses menjadi keras.</p>
  <p>Serat membantu menambah volume feses dan merangsang pergerakan usus.</p>
  <p><strong>Opsi 1 benar.</strong> Kekurangan serat dapat menyebabkan peristaltik usus melemah dan memicu konstipasi atonik.</p>
  <p><strong>Opsi 2 salah.</strong> Kebiasaan menahan buang air besar lebih sering menyebabkan konstipasi rektal.</p>
  <p><strong>Opsi 3 salah.</strong> Penurunan tekanan perut atau sulit mengejan lebih berkaitan dengan konstipasi rektal.</p>
  <p><strong>Opsi 4 salah.</strong> Spasme usus besar menyebabkan konstipasi spastik.</p>
  <p><strong>Opsi 5 salah.</strong> Hambatan jalur karena kanker termasuk konstipasi organik.</p>
  <p><strong>Intinya:</strong> 弛緩性便秘 = gerak usus lemah; faktor pentingnya kurang serat, kurang aktivitas, dan penurunan fungsi usus.</p>
</section>`,

  '2020-106': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Walaupun tidur cukup pada malam hari, muncul kantuk kuat pada siang hari.</strong></p>
  <p>Antihistamin menekan kerja histamin dan digunakan untuk gejala alergi seperti hidung berair, urtikaria, atau gatal.</p>
  <p>Efek samping yang khas adalah kantuk kuat. Karena itu beberapa obat tidur bebas memanfaatkan efek ini.</p>
  <p><strong>Opsi 1 salah.</strong> Antihistamin tidak khas menyebabkan cepat terbangun setelah tidur singkat. Efek kantuknya dapat bertahan beberapa jam.</p>
  <p><strong>Opsi 2 benar.</strong> Karena kantuk disebabkan oleh obat, seseorang tetap dapat mengantuk kuat pada siang hari walaupun tidur malam cukup.</p>
  <p><strong>Opsi 3 salah.</strong> Kaki terasa nyeri-gatal saat tidur menggambarkan restless legs syndrome.</p>
  <p><strong>Opsi 4 salah.</strong> Henti napas saat tidur menggambarkan sleep apnea syndrome.</p>
  <p><strong>Opsi 5 salah.</strong> Melakukan gerakan mimpi di dunia nyata menggambarkan REM sleep behavior disorder.</p>
  <p><strong>Intinya:</strong> antihistamin sering menyebabkan kantuk, sehingga pada lansia perlu diperhatikan risiko jatuh dan mengantuk siang hari.</p>
</section>`,

  '2020-107': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Living will.</strong></p>
  <p>Soal ini menanyakan istilah untuk menuliskan terlebih dahulu perawatan yang diinginkan saat terminal stage.</p>
  <p><strong>Living will</strong> berarti pernyataan kehendak saat masih hidup. Isinya dapat berupa keinginan tentang pengobatan dan perawatan akhir kehidupan jika suatu saat tidak bisa menyampaikan pendapat.</p>
  <p><strong>Opsi 1 salah.</strong> Terminal care adalah perawatan medis, keperawatan, dan介護 untuk orang yang mendekati akhir hidup.</p>
  <p><strong>Opsi 2 salah.</strong> Informed consent berarti penjelasan dan persetujuan sebelum perawatan atau pengobatan.</p>
  <p><strong>Opsi 3 benar.</strong> Living will adalah dokumen kehendak sebelumnya tentang perawatan akhir kehidupan.</p>
  <p><strong>Opsi 4 salah.</strong> Death conference adalah pertemuan setelah pasien meninggal untuk meninjau perawatan dan arah dukungan keluarga.</p>
  <p><strong>Opsi 5 salah.</strong> Grief care adalah dukungan kepada orang yang berduka setelah kehilangan.</p>
  <p><strong>Intinya:</strong> living will membantu keinginan seseorang tetap dihormati meskipun ia tidak lagi dapat menyampaikan keputusan.</p>
</section>`,

  '2020-108': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Muncul pernapasan rahang bawah.</strong></p>
  <p>Soal ini menanyakan perubahan tubuh yang terlihat tepat sebelum kematian.</p>
  <p>下顎呼吸 adalah pola napas seperti mulut atau rahang bawah bergerak membuka-menutup. Ini merupakan salah satu tanda bahwa kematian sudah dekat.</p>
  <p><strong>Opsi 1 salah.</strong> Kekakuan sendi adalah perubahan setelah kematian.</p>
  <p><strong>Opsi 2 salah.</strong> Kekeruhan kornea juga merupakan perubahan setelah kematian.</p>
  <p><strong>Opsi 3 salah.</strong> Livor mortis atau bercak kematian pada kulit terjadi setelah kematian.</p>
  <p><strong>Opsi 4 benar.</strong> Pernapasan rahang bawah dapat muncul menjelang kematian.</p>
  <p><strong>Opsi 5 salah.</strong> Kekakuan otot adalah rigor mortis, yaitu perubahan setelah kematian.</p>
  <p><strong>Intinya:</strong> tanda menjelang kematian berbeda dari perubahan setelah kematian. 下顎呼吸 adalah tanda menjelang kematian.</p>
</section>`,

  '2020-109': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sampai sebelum faring.</strong></p>
  <p>Soal ini menanyakan batas area suction dahak yang boleh dilakukan介護福祉士 di bawah instruksi dokter.</p>
  <p>Menurut aturan,介護福祉士 dan介護職員 dengan pelatihan tertentu dapat melakukan suction pada rongga mulut, rongga hidung, dan bagian dalam tracheal cannula.</p>
  <p>Namun suction sampai faring, laring, atau trakea tidak termasuk kewenangan介護職員.</p>
  <p><strong>Opsi 1 benar.</strong> Batasnya sampai sebelum faring.</p>
  <p><strong>Opsi 2 salah.</strong> Sampai faring tidak boleh dilakukan介護福祉士.</p>
  <p><strong>Opsi 3 salah.</strong> Sampai laring berada di luar batas kewenangan.</p>
  <p><strong>Opsi 4 salah.</strong> Sampai sebelum trakea juga terlalu dalam.</p>
  <p><strong>Opsi 5 salah.</strong> Sampai percabangan trakea jelas bukan kewenangan介護福祉士.</p>
  <p><strong>Intinya:</strong> suction oleh介護福祉士 memiliki batas jelas. Jangan masuk sampai faring, laring, atau trakea.</p>
</section>`,

  '2020-110': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk melakukan suction dahak dan sejenisnya, perlu menyelesaikan pelatihan praktik.</strong></p>
  <p>Soal ini membahas sistem suction dahak dan tube feeding yang dapat dilakukan介護福祉士 berdasarkan revisi hukum tahun 2011.</p>
  <p>Tindakan seperti suction dahak dan tube feeding tetap merupakan tindakan medis, tetapi dapat dilakukan oleh介護福祉士 dalam syarat tertentu setelah pelatihan.</p>
  <p><strong>Opsi 1 salah.</strong> Suction dahak dan tube feeding tidak dikeluarkan dari tindakan medis. Pelaksanaannya hanya diperbolehkan dalam kondisi tertentu.</p>
  <p><strong>Opsi 2 benar.</strong>介護福祉士 perlu menyelesaikan実地研修 atau pelatihan praktik untuk melakukan tindakan tersebut.</p>
  <p><strong>Opsi 3 salah.</strong> Institusi medis seperti rumah sakit bukan target pelaksanaan oleh介護福祉士 dalam sistem ini.</p>
  <p><strong>Opsi 4 salah.</strong> Pengajar pelatihan dasar adalah dokter atau perawat, bukan介護福祉士.</p>
  <p><strong>Opsi 5 salah.</strong> Injeksi insulin tidak termasuk tindakan yang boleh dilakukan介護福祉士.</p>
  <p><strong>Intinya:</strong>介護福祉士 boleh melakukan sebagian medical care hanya setelah pelatihan dan dalam batas tindakan yang diizinkan.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 101-110.`);
