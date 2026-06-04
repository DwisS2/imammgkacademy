import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2022-011": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Di antara penyandang disabilitas fisik yang tinggal di rumah, usia 65 tahun ke atas melebihi 70%.</strong></p>
  <p>Soal ini berdasarkan survei 2016 tentang kesulitan hidup penyandang disabilitas di rumah.</p>
  <p><strong>Opsi 1 salah.</strong> Jumlah terbanyak bukan disabilitas intelektual, tetapi disabilitas fisik, sekitar 4,287 juta orang.</p>
  <p><strong>Opsi 2 salah.</strong> Proporsi yang paling banyak tinggal di fasilitas bukan disabilitas fisik, melainkan disabilitas intelektual.</p>
  <p><strong>Opsi 3 benar.</strong> Dalam survei tersebut, dari penyandang disabilitas fisik yang tinggal di rumah, usia 65 tahun ke atas mencapai sekitar 72,6%.</p>
  <p><strong>Opsi 4 salah.</strong> Jumlah penyandang disabilitas intelektual yang tinggal di rumah tidak menurun. Dibanding 2011, jumlahnya meningkat sekitar 340 ribu menjadi sekitar 962 ribu orang.</p>
  <p><strong>Opsi 5 salah.</strong> Penyandang disabilitas mental yang memiliki精神障害者保健福祉手帳 bukan 80%, tetapi sekitar 30%.</p>
  <p><strong>Intinya:</strong> pada data 2016, disabilitas fisik paling banyak jumlahnya, dan kelompok lansia sangat besar di antara penyandang disabilitas fisik yang tinggal di rumah.</p>
</section>`,
  "2022-012": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 自立生活援助.</strong></p>
  <p>E saat ini bekerja di特例子会社 dan tinggal diグループホーム. Ia ingin hidup sendiri, tetapi merasa cemas karena ini pertama kali. Layanan yang dibutuhkan adalah dukungan agar bisa menjalani生活 mandiri.</p>
  <p><strong>Opsi 1 salah.</strong> 行動援護 adalah dukungan keluar rumah bagi orang dengan disabilitas intelektual atau mental yang sulit bertindak sendiri dan membutuhkan介護 terus-menerus.</p>
  <p><strong>Opsi 2 salah.</strong> 同行援護 adalah layanan untuk orang dengan gangguan penglihatan.</p>
  <p><strong>Opsi 3 salah.</strong> 自立訓練（機能訓練） adalah latihan untuk mempertahankan atau meningkatkan fungsi dan kemampuan hidup. Kasus ini lebih spesifik tentang memulai hidup sendiri.</p>
  <p><strong>Opsi 4 benar.</strong> 自立生活援助 memberi kunjungan berkala, kunjungan saat diperlukan, konsultasi, dan saran agar seseorang bisa menyelesaikan masalah生活 sendiri saat tinggal sendiri.</p>
  <p><strong>Opsi 5 salah.</strong> 就労継続支援 adalah dukungan tempat bekerja dan peningkatan kemampuan kerja bagi orang yang sulit bekerja di perusahaan umum. E sudah bekerja.</p>
  <p><strong>Intinya:</strong> untuk orang dariグループホーム yang ingin mulai hidup sendiri dengan aman, layanan yang paling cocok adalah自立生活援助.</p>
</section>`,
  "2022-013": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Termasuk介護 saat berpindah selama keluar rumah.</strong></p>
  <p>重度訪問介護 adalah layanan untuk orang dengan kebutuhan介護 berat, termasuk dukungan dalam kehidupan sehari-hari dan mobilitas.</p>
  <p><strong>Opsi 1 benar.</strong> Dalam重度訪問介護, bantuan saat keluar rumah, termasuk介護 selama berpindah, juga dapat termasuk dalam layanan.</p>
  <p><strong>Opsi 2 salah.</strong> Penyandang disabilitas intelektual berat juga dapat menjadi対象. Layanan ini tidak hanya untuk disabilitas fisik.</p>
  <p><strong>Opsi 3 salah.</strong> Jika pengguna dirawat di institusi medis, dukungan di institusi medis tetap bisa dilakukan dalam kondisi tertentu.</p>
  <p><strong>Opsi 4 salah.</strong> Pengguna訪問看護 tidak otomatis dikecualikan. Ia tetap bisa対象 jika memenuhi syarat.</p>
  <p><strong>Opsi 5 salah.</strong> Jika hanya memiliki gangguan penglihatan, biasanya layanan yang sesuai adalah同行援護. Untuk disabilitas fisik dalam重度訪問介護, yang dimaksud adalah肢体不自由 berat.</p>
  <p><strong>Intinya:</strong>重度訪問介護 mencakup dukungan生活 yang luas, termasuk bantuan mobilitas saat keluar rumah.</p>
</section>`,
  "2022-014": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 司法書士.</strong></p>
  <p>Soal ini berdasarkan ringkasan perkara成年後見 tahun 2020 dari Mahkamah Agung Jepang.</p>
  <p><strong>Opsi 1 salah.</strong> 行政書士 bukan profesi terbanyak yang bertindak sebagai成年後見人等 dalam data tersebut.</p>
  <p><strong>Opsi 2 benar.</strong> Menurut data,司法書士 adalah yang paling banyak, sekitar 11.184 kasus atau 37,9%.</p>
  <p><strong>Opsi 3 salah.</strong> 社会保険労務士 bukan profesi terbanyak dalam data成年後見人等.</p>
  <p><strong>Opsi 4 salah.</strong> 精神保健福祉士 juga bukan yang paling banyak dalam data ini.</p>
  <p><strong>Opsi 5 salah.</strong> 税理士 bukan profesi terbanyak sebagai成年後見人等.</p>
  <p><strong>Catatan:</strong> setelah司法書士, jumlah besar berikutnya adalah弁護士, lalu社会福祉士.</p>
</section>`,
  "2022-015": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 保健所 melakukan pencegahan dan penanggulangan penyakit infeksi seperti tuberkulosis.</strong></p>
  <p>保健所 adalah pusat teknis dan profesional yang mendukung kesehatan masyarakat地域 secara luas.</p>
  <p><strong>Opsi 1 salah.</strong> Dasar pendirian保健所 bukan医療法, tetapi地域保健法.</p>
  <p><strong>Opsi 2 salah.</strong> 保健所 tidak wajib ada di semua市町村. Kewajiban pendirian ada pada都道府県, kota tertentu, dan特別区.</p>
  <p><strong>Opsi 3 salah.</strong> 保健所 bukan dikelola oleh医療法人. Ini adalah lembaga kesehatan masyarakat yang dikelola oleh pemerintah daerah.</p>
  <p><strong>Opsi 4 salah.</strong> Kepala保健所 pada prinsipnya adalah dokter, bukan harus保健師.</p>
  <p><strong>Opsi 5 benar.</strong> 保健所 menangani pencegahan dan penanggulangan infeksi seperti tuberkulosis, serta tugas kesehatan masyarakat lain.</p>
  <p><strong>Intinya:</strong> ingat tiga kata untuk保健所:地域保健法, pemerintah daerah, dan pencegahan penyakit infeksi/kesehatan masyarakat.</p>
</section>`,
  "2022-016": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Metode pemberian生活保護 mencakup pemberian uang dan pemberian barang/jasa.</strong></p>
  <p>生活保護 adalah sistem untuk menjamin kehidupan minimum berdasarkan Konstitusi Jepang Pasal 25.</p>
  <p><strong>Opsi 1 benar.</strong> Bantuan生活保護 ada dalam bentuk金銭給付 dan現物給付. Contoh金銭給付 adalah生活扶助,住宅扶助,教育扶助,出産扶助,生業扶助,葬祭扶助. Contoh現物給付 adalah医療扶助 dan介護扶助.</p>
  <p><strong>Opsi 2 salah.</strong> Permohonan生活保護 pada prinsipnya dilakukan oleh orang yang bersangkutan atau keluarganya, bukan民生委員.</p>
  <p><strong>Opsi 3 salah.</strong> 生活保護法 berdasarkan Pasal 25 tentang生存権, bukan Pasal 13 tentang hak mengejar kebahagiaan.</p>
  <p><strong>Opsi 4 salah.</strong> Petugas yang menangani生活保護 adalah caseworker dan membutuhkan資格社会福祉主事任用, bukan harus社会福祉士.</p>
  <p><strong>Opsi 5 salah.</strong> Biaya生活保護 tidak seluruhnya ditanggung negara. Negara menanggung 3/4 dan pemerintah daerah menanggung 1/4.</p>
  <p><strong>Intinya:</strong>生活保護 punya delapan jenis扶助, sebagian berupa uang dan sebagian berupa layanan/barang.</p>
</section>`,
  "2022-017": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Apa yang Anda khawatirkan dalam kehidupan di fasilitas?”</strong></p>
  <p>F memiliki gender identity disorder dan selama ini menghindari fasilitas karena khawatir tidak diterima. Respons helper harus dimulai dari傾聴 dan penghormatan martabat.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung mengatakan papan nama kamar harus memakai nama di戸籍 menunjukkan sikap kaku dan tidak menerima kekhawatiran F.</p>
  <p><strong>Opsi 2 salah.</strong> Mengatakan mungkin akan masuk kamar bersama tidak menjawab kecemasan F dan bisa menambah rasa takut.</p>
  <p><strong>Opsi 3 benar.</strong> Dengan menanyakan kekhawatiran F, helper memberi ruang bagi F untuk menyampaikan kebutuhan, rasa takut, dan hal yang perlu dipertimbangkan saat memilih fasilitas.</p>
  <p><strong>Opsi 4 salah.</strong> Mengatakan toilet dan mandi “akan bermasalah” adalah respons yang menilai dan memperbesar kecemasan.</p>
  <p><strong>Opsi 5 salah.</strong> Menyatakan prinsip介護 oleh sesama jenis terlalu menyederhanakan masalah dan tidak menggali keinginan F.</p>
  <p><strong>Intinya:</strong> pada isu gender identity, jangan memutuskan dari nilai petugas. Dengarkan dulu apa yang dikhawatirkan dan apa yang diinginkan pengguna.</p>
</section>`,
  "2022-018": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberi声かけ agar pengguna yang sulit memilih pakaian tetap bisa memilih sendiri setiap hari.</strong></p>
  <p>利用者主体 berarti bantuan berpusat pada pengguna.介護職 mendukung pilihan dan kemampuan pengguna, bukan mengambil alih semuanya demi kemudahan petugas.</p>
  <p><strong>Opsi 1 benar.</strong> Jika pengguna sulit memilih pakaian sendiri,介護職 dapat memberi petunjuk atau pilihan yang mudah dipahami agar ia tetap bisa menentukan pakaian sendiri.</p>
  <p><strong>Opsi 2 salah.</strong> Jika sering menumpahkan makanan, langsung full assistance menghilangkan kesempatan pengguna makan sendiri. Lebih baik cari alat atau cara makan yang mendukung.</p>
  <p><strong>Opsi 3 salah.</strong> Jika pengguna demensia masih punya sensasi ingin排泄, bantuan harus menghormati sensasi tersebut, bukan hanya排泄 pada jam tetap.</p>
  <p><strong>Opsi 4 salah.</strong> Mencegah jatuh penting, tetapi menyuruh tidak berdiri sama sekali membatasi kemandirian. Perlu dukungan agar berdiri aman.</p>
  <p><strong>Opsi 5 salah.</strong> Jika mandi sudah mandiri, memaksa mandi kelompok demi menghindari risiko tidak menghormati kebiasaan dan kemampuan pengguna.</p>
  <p><strong>Intinya:</strong>利用者主体 berarti pengguna tetap diberi kesempatan memilih, mencoba, dan melakukan sesuai kemampuan dengan dukungan yang tepat.</p>
</section>`,
  "2022-019": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memberikan介護 dengan memasukkan pendapat dan harapan pengguna.</strong></p>
  <p>自立支援 bukan hanya berarti bisa melakukan semua sendiri. Salah satu maknanya adalah pengguna merasa hidupnya tetap miliknya dan ia menjadi subjek utama kehidupannya.</p>
  <p><strong>Opsi 1 salah.</strong> Cara menghadapi akhir hidup harus menghormati keinginan pengguna. Keluarga penting, tetapi bukan satu-satunya pihak yang menentukan.</p>
  <p><strong>Opsi 2 salah.</strong> Memanggil dengan nama panggilan bisa membantu hubungan, tetapi itu sendiri bukan inti自立支援. Nama panggilan juga harus sesuai persetujuan pengguna.</p>
  <p><strong>Opsi 3 salah.</strong> Hanya menunggu sampai pengguna bisa melakukan hal yang tidak bisa ia lakukan bukan dukungan.介護職 perlu memberi bantuan agar ia bisa mendekati kemampuan tersebut.</p>
  <p><strong>Opsi 4 salah.</strong> Jadwal hidup tidak ditentukan sepihak oleh介護福祉職. Jadwal sebaiknya dipikirkan bersama pengguna.</p>
  <p><strong>Opsi 5 benar.</strong> Mengambil pendapat dan harapan pengguna dalam介護 membuat kehidupan pengguna tetap sesuai dirinya. Ini adalah inti自立支援.</p>
  <p><strong>Intinya:</strong>自立支援 berarti mendukung keputusan, harapan, dan cara hidup pengguna, bukan sekadar mengurangi bantuan fisik.</p>
</section>`,
  "2022-020": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tanjakan dan perbedaan tinggi di sekitar rumah.</strong></p>
  <p>Soal ini memakai sudut pandang ICF. Yang ditanya adalah環境因子 yang menyebabkan参加制約, yaitu hambatan partisipasi dalam kehidupan sosial.</p>
  <p><strong>Opsi 1 salah.</strong> Parkinson disease adalah kondisi kesehatan, bukan環境因子. Penyakit ini memang berpengaruh, tetapi bukan faktor lingkungan.</p>
  <p><strong>Opsi 2 salah.</strong> Jalan yang tidak stabil adalah masalah fungsi atau aktivitas, bukan lingkungan. Selain itu, saat keluar G memakai kursi roda.</p>
  <p><strong>Opsi 3 salah.</strong> Tinggal berdua dengan anak laki-laki tidak dijelaskan sebagai hambatan partisipasi.</p>
  <p><strong>Opsi 4 benar.</strong> Di sekitar rumah banyak tanjakan dan段差, sehingga G sulit bergerak dan tidak bisa berinteraksi dengan warga sekitar. Ini jelas faktor lingkungan.</p>
  <p><strong>Opsi 5 salah.</strong> Kursi roda justru alat bantu. Dalam kasus ini, bukan kursi roda yang menghambat, melainkan lingkungan sekitar yang tidak mudah dilalui.</p>
  <p><strong>Intinya:</strong> dalam ICF, tangga, tanjakan,段差, akses transportasi, dan lingkungan fisik termasuk環境因子.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 011-020.`);
