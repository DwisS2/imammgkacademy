import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2023-121": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyajikan makanan agak ke kanan dari sudut pandang D.</strong></p>
  <p>D memiliki hemiplegia kiri dan left homonymous hemianopsia, yaitu setengah lapang pandang kiri pada kedua mata sulit terlihat. Ia sering menyisakan makanan di sisi kiri.</p>
  <p><strong>Opsi 1 salah.</strong> Masalahnya bukan jumlah makanan terlalu banyak. Ia menyisakan makanan karena sisi kiri sulit terlihat.</p>
  <p><strong>Opsi 2 salah.</strong> Tidak ada informasi bahwa tinggi meja menjadi masalah. Mengubah tinggi meja tidak langsung mengatasi makanan di sisi kiri yang tidak terlihat.</p>
  <p><strong>Opsi 3 salah.</strong> D bisa makan sendiri menggunakan sendok. Membantu tangan yang memegang sendok tidak diperlukan dan bisa mengurangi kemandiriannya.</p>
  <p><strong>Opsi 4 salah.</strong> Sumpit dengan pegas adalah alat bantu untuk orang yang sulit memakai sumpit karena gangguan gerak jari atau kekuatan genggam. D sudah bisa makan dengan sendok.</p>
  <p><strong>Opsi 5 benar.</strong> Karena sisi kiri sulit terlihat, makanan diletakkan agak ke kanan dari sudut pandang D agar ia lebih mudah menyadari dan memakannya.</p>
  <p><strong>Intinya:</strong> pada同名半盲, atur posisi benda ke sisi yang lebih mudah dilihat, sambil tetap melatih perhatian ke sisi yang sulit sesuai kemampuan.</p>
</section>`,
  "2023-122": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menggunakan地域活動支援センター.</strong></p>
  <p>D ingin menambah kesempatan berinteraksi dengan orang lain dan pergi ke tempat yang memungkinkan aktivitas produksi sederhana. Layanan yang dipilih harus cocok dengan kedua keinginan itu.</p>
  <p><strong>Opsi 1 salah.</strong> 就労継続支援A型 adalah layanan kerja dengan kontrak kerja untuk orang yang bisa bekerja dalam bentuk tertentu. D meminta aktivitas produksi sederhana dan interaksi, bukan langsung kerja berbasis kontrak.</p>
  <p><strong>Opsi 2 benar.</strong> 地域活動支援センター menyediakan kesempatan kegiatan dan交流 bagi penyandang disabilitas yang hidup di masyarakat. Kegiatannya bisa berupa kerajinan, penjualan sederhana, kebersihan lingkungan, rekreasi, atau kelas komputer.</p>
  <p><strong>Opsi 3 salah.</strong> 療養介護 adalah layanan untuk orang yang dirawat di rumah sakit dan membutuhkan介護 terus-menerus dengan pengelolaan medis. D tinggal di rumah, bukan rawat inap.</p>
  <p><strong>Opsi 4 salah.</strong> 就労定着支援 adalah dukungan agar penyandang disabilitas bisa tetap bekerja setelah mendapat pekerjaan. D belum berada pada tahap mempertahankan pekerjaan.</p>
  <p><strong>Opsi 5 salah.</strong> 相談支援事業 memberi informasi, konsultasi, dan bantuan prosedur layanan. Namun pertanyaan meminta layanan yang bisa memberi aktivitas produksi, sehingga ini bukan yang paling tepat.</p>
  <p><strong>Intinya:</strong> jika tujuan pengguna adalah交流 dan aktivitas produksi ringan di komunitas,地域活動支援センター paling sesuai.</p>
</section>`,
  "2023-123": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melanjutkan hal yang sudah ia putuskan sendiri.</strong></p>
  <p>Strength atauストレングス berarti melihat kemampuan dan kekuatan pengguna, bukan hanya kesulitan atau kekurangannya.</p>
  <p><strong>Opsi 1 salah.</strong> E sulit melakukan tindakan di luar rencana dan sulit dalam kegiatan kelompok. Jadi “cepat bergerak dan penuh tindakan” bukan kekuatan yang tergambar dari kasus.</p>
  <p><strong>Opsi 2 benar.</strong> E menentukan jadwal harian, mematuhi aturan dan waktu, lalu mengikuti program. Dari sudut pandang strength, ini berarti ia mampu melanjutkan hal yang sudah ia tetapkan.</p>
  <p><strong>Opsi 3 salah.</strong> E sulit menghadapi tindakan yang tidak terencana, sehingga “mudah memikirkan hal baru” tidak sesuai dengan informasi kasus.</p>
  <p><strong>Opsi 4 salah.</strong> Komunikasi E lebih mudah dengan gambar dan tulisan daripada bicara. Ini tidak berarti kemampuan komunikasinya tinggi secara umum.</p>
  <p><strong>Opsi 5 salah.</strong> Dalam kasus disebutkan perhatian E tidak mudah mengarah pada orang atau hal di sekitar. Jadi “bisa tertarik pada berbagai hal” tidak tepat.</p>
  <p><strong>Intinya:</strong> pada pendekatan strength, ciri yang tampak sebagai “kaku pada jadwal” bisa dibaca sebagai kekuatan: mampu konsisten menjalankan hal yang sudah diputuskan.</p>
</section>`,
  "2023-124": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyiapkan ilustrasi untuk komunikasi saat bencana.</strong></p>
  <p>E memiliki ASD, sulit menghadapi tindakan mendadak dan kegiatan kelompok, serta lebih mudah memahami gambar atau tulisan daripada penjelasan lisan.</p>
  <p><strong>Opsi 1 benar.</strong> Karena komunikasi dengan gambar dan tulisan lebih mudah dipahami E, ilustrasi untuk menyampaikan maksud saat bencana sangat tepat. Ini membantu ia memahami instruksi dalam situasi darurat.</p>
  <p><strong>Opsi 2 salah.</strong> E sulit melakukan kegiatan kelompok. Melatih seluruh rutinitas seperti makan secara kelompok tanpa penyesuaian tidak sesuai karakteristiknya.</p>
  <p><strong>Opsi 3 salah.</strong> Latihan evakuasi tanpa pemberitahuan tidak tepat karena E sulit menghadapi kejadian di luar rencana. Perlu jadwal dan penjelasan sebelumnya.</p>
  <p><strong>Opsi 4 salah.</strong> Latihan evakuasi sendirian tidak cukup, karena施設 juga menjadi福祉避難所 dan banyak pengguna lain. Dalam keadaan nyata, E perlu bisa dievakuasi dengan sistem施設.</p>
  <p><strong>Opsi 5 salah.</strong> Respons terhadap E tidak boleh berubah-ubah tergantung petugas. Karena E lebih nyaman dengan aturan dan pola tetap,対応 harus konsisten.</p>
  <p><strong>Intinya:</strong> untuk ASD, evakuasi perlu dibuat terprediksi, visual, dan konsisten. Gambar atau tulisan sangat membantu saat situasi darurat.</p>
</section>`,
  "2023-125": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memastikan terlebih dahulu siapa saja target penerimaan.</strong></p>
  <p>福祉避難所 adalah tempat evakuasi untuk orang yang sulit tinggal di避難所 umum, seperti lansia, penyandang disabilitas, bayi, dan orang yang membutuhkan perhatian khusus.</p>
  <p><strong>Opsi 1 benar.</strong> Sebelum bencana,施設 perlu mengetahui siapa saja yang mungkin menjadi target penerimaan, jumlahnya, dan kondisi mereka. Ini membantu persiapan ruang, staf, alat, dan dukungan yang dibutuhkan.</p>
  <p><strong>Opsi 2 salah.</strong> Pengamanan tenaga pendukung melalui kerja sama dengan団体 atau事業所 terutama menjadi peran pemerintah kota/desa. DMAT adalah tim medis bencana, bukan pihak yang dikontrak施設 untuk tenaga dukungan umum.</p>
  <p><strong>Opsi 3 salah.</strong> Pembagian peran staf tidak boleh baru ditentukan di tempat saat bencana. Peran harus ditetapkan sebelumnya agar evakuasi berjalan cepat.</p>
  <p><strong>Opsi 4 salah.</strong> サービス等利用計画 adalah rencana penggunaan layanan障害福祉 untuk kehidupan sehari-hari. Untuk bencana, yang diperlukan adalah rencana evakuasi atau dukungan individu saat bencana.</p>
  <p><strong>Opsi 5 salah.</strong> 要配慮者 adalah orang yang membutuhkan bantuan saat bencana. Tidak tepat hanya mendorong mereka mengungsi sendiri.</p>
  <p><strong>Intinya:</strong>福祉避難所 harus menyiapkan data target penerimaan, pembagian peran staf, alur evakuasi, dan dukungan khusus sebelum bencana terjadi.</p>
</section>`,
};

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Updated ${updated}, expected ${Object.keys(explanations).length}`);
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2023 batch 121-125.`);
