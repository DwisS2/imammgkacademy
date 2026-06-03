import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2023-111": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Keinginan M terhadap olahraga tersebut.</strong></p>
  <p>Tujuan besar dalam rencana layanan M adalah “mencoba hal yang ingin dilakukan dan memperkaya hidup”. Karena itu, informasi paling penting adalah apa yang M sendiri inginkan.</p>
  <p><strong>Opsi 1 salah.</strong> Jenis bola yang dipakai dalam pertandingan bisa dicari nanti, tetapi bukan informasi prioritas pertama untuk membuat rencana個別支援.</p>
  <p><strong>Opsi 2 salah.</strong> Perasaan介護福祉職 yang mendengar ucapan M bukan dasar utama rencana. Rencana harus berpusat pada M.</p>
  <p><strong>Opsi 3 benar.</strong> M mengatakan “melempar bola kelihatannya menarik”. Jadi yang perlu digali adalah apakah ia ingin mencoba, bagian mana yang menarik, dan bentuk kegiatan seperti apa yang ia harapkan.</p>
  <p><strong>Opsi 4 salah.</strong> Minat ibu terhadap Paralimpiade bukan informasi utama. Ibu penting sebagai pendukung, tetapi rencana個別支援 harus menghormati keinginan M.</p>
  <p><strong>Opsi 5 salah.</strong> Lama menonton siaran TV tidak menentukan kebutuhan rencana. Yang penting adalah makna ucapan M dan minatnya.</p>
  <p><strong>Intinya:</strong> dalam個別支援計画, mulai dari suara pengguna. Ucapan kecil seperti “menarik” bisa menjadi petunjuk untuk menemukan aktivitas yang bermakna.</p>
</section>`,
  "2023-112": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberikan informasi yang diperlukan untuk mengambil keputusan.</strong></p>
  <p>M sudah melihat beberapa klub olahraga dan mengatakan ingin mencoba klub yang dekat sebelum bergabung. Tugas介護福祉職 adalah mendukung pengambilan keputusan M.</p>
  <p><strong>Opsi 1 salah.</strong> M memiliki cerebral palsy dengan quadriplegia dan ketegangan otot. Menyuruh latihan untuk “pulih” dari ketegangan otot tidak realistis dan tidak sesuai fokus keinginannya.</p>
  <p><strong>Opsi 2 salah.</strong> M dapat menyampaikan keinginannya. Pilihan klub tidak boleh diarahkan hanya berdasarkan keputusan ibu.</p>
  <p><strong>Opsi 3 salah.</strong> M mengatakan ingin mencoba sebelum masuk. Menyarankan langsung bergabung mengabaikan keputusan bertahap yang ia inginkan.</p>
  <p><strong>Opsi 4 benar.</strong>介護福祉職 perlu memberi informasi seperti ada tidaknya sesi trial, akses kursi roda, dukungan untuk cerebral palsy, kegiatan melempar bola, biaya, jadwal, dan keamanan.</p>
  <p><strong>Opsi 5 salah.</strong> 相談支援専門員 memberi konsultasi dan membantu pemanfaatan layanan, tetapi M tidak perlu “izin” darinya untuk mencoba minat pribadi.</p>
  <p><strong>Intinya:</strong> dukungan pengambilan keputusan bukan memilihkan, melainkan menyediakan informasi yang cukup agar pengguna bisa memilih sendiri.</p>
</section>`,
  "2023-113": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Merefleksikan praktik介護 melalui介護過程.</strong></p>
  <p>事例研究 dilakukan untuk melihat kembali bagaimana bantuan diberikan pada suatu kasus, lalu menganalisis prosesnya agar kualitas praktik meningkat.</p>
  <p><strong>Opsi 1 salah.</strong> Meng確認理念事業所 bisa penting, tetapi itu bukan tujuan utama studi kasus.</p>
  <p><strong>Opsi 2 salah.</strong> Studi kasus bukan alat untuk menilai kemampuan pribadi介護福祉職.</p>
  <p><strong>Opsi 3 benar.</strong> Dengan meninjau assessment, rencana, pelaksanaan, dan evaluasi,介護福祉職 dapat menemukan hal yang berhasil, masalah yang muncul, dan perbaikan yang diperlukan.</p>
  <p><strong>Opsi 4 salah.</strong> Tujuan事例研究 bukan memperoleh介護報酬.</p>
  <p><strong>Opsi 5 salah.</strong> Studi kasus bukan untuk memenuhi kepuasan pribadi petugas. Fokusnya adalah peningkatan kualitas bantuan untuk pengguna.</p>
  <p><strong>Intinya:</strong>事例研究 adalah cara belajar dari praktik nyata agar介護 menjadi lebih tepat, reflektif, dan berbasis proses.</p>
</section>`,
  "2023-114": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. D.</strong></p>
  <p>A didiagnosis Alzheimer karena bagian otak yang mengatur memori mengalami atrofi jelas. Pada Alzheimer, gangguan memori sangat berkaitan dengan hipokampus atau海馬.</p>
  <p><strong>Opsi 1 salah.</strong> A menunjukkan lobus frontal. Lobus frontal berkaitan dengan perhatian, konsentrasi, motivasi, dan gerakan.</p>
  <p><strong>Opsi 2 salah.</strong> B menunjukkan lobus parietal. Bagian ini berkaitan dengan membaca, berhitung, dan pemahaman ruang.</p>
  <p><strong>Opsi 3 salah.</strong> C menunjukkan lobus oksipital. Bagian ini berkaitan dengan penglihatan, seperti warna dan bentuk.</p>
  <p><strong>Opsi 4 benar.</strong> D menunjukkan hipokampus. Pada Alzheimer, atrofi hipokampus sering menyebabkan penurunan memori.</p>
  <p><strong>Opsi 5 salah.</strong> E menunjukkan cerebellum atau小脳. Bagian ini terutama berperan mengatur gerakan agar halus dan terkoordinasi.</p>
  <p><strong>Intinya:</strong> Alzheimer sangat sering dikaitkan dengan atrofi hipokampus, sehingga gejala awal yang menonjol adalah gangguan memori.</p>
</section>`,
  "2023-115": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 互助.</strong></p>
  <p>Soal ini tentang “empat bantuan” dalam地域包括ケアシステム: 自助, 互助, 共助, dan 公助. Kasusnya adalah tetangga membantu membersihkan salju untuk A.</p>
  <p><strong>Opsi 1 salah.</strong> 自助 berarti membantu diri sendiri, misalnya membeli layanan sendiri atau melakukan pencegahan介護. A tidak menyelesaikan snow shoveling sendiri.</p>
  <p><strong>Opsi 2 benar.</strong> 互助 berarti saling membantu dalam hubungan informal, seperti keluarga, teman, tetangga, komunitas, atau kegiatan warga. Tetangga yang membantu雪かき adalah contoh互助.</p>
  <p><strong>Opsi 3 salah.</strong> 介助 berarti membantu tindakan seseorang yang tidak bisa dilakukan sendiri, seperti makan, berpindah, atau排泄. Ini bukan istilah utama “empat bantuan” dalam地域包括ケア.</p>
  <p><strong>Opsi 4 salah.</strong> 扶助 berarti membantu atau menolong, tetapi bukan kategori utama dalam地域包括ケアシステム.</p>
  <p><strong>Opsi 5 salah.</strong> 公助 adalah bantuan publik berbasis pajak, seperti生活保護 atau layanan kesejahteraan publik. Bantuan tetangga bukan公助.</p>
  <p><strong>Intinya:</strong> bantuan warga sekitar atau tetangga termasuk互助 karena lahir dari hubungan saling membantu di komunitas.</p>
</section>`,
  "2023-116": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengusulkan penggunaan kalender obat.</strong></p>
  <p>A sudah mendapat obat dalam kemasan satu paket, tetapi masih ada sisa obat. Ia mengatakan kadang tidak tahu apakah sudah minum obat atau belum. Orientasi tanggal dan waktu masih baik.</p>
  <p><strong>Opsi 1 salah.</strong> Masalahnya bukan pada obat yang sudah一包化. Menghentikan kemasan satu paket justru dapat membuat pengelolaan lebih sulit.</p>
  <p><strong>Opsi 2 salah.</strong> Soal ini menanyakan pencegahan lupa minum obat. Menghindari sumber daya informal tidak relevan dengan masalah utama.</p>
  <p><strong>Opsi 3 benar.</strong> Karena A masih memahami hari dan waktu, kalender obat efektif. Obat bisa disusun berdasarkan hari dan waktu, sehingga ia dapat melihat apakah obat sudah diminum.</p>
  <p><strong>Opsi 4 salah.</strong> Melarang A minum obat sendirian terlalu membatasi. Ia belum sepenuhnya tidak mampu, sehingga alat bantu seperti kalender obat perlu dicoba dahulu.</p>
  <p><strong>Opsi 5 salah.</strong> Jika lupa minum obat, tidak boleh langsung minum dua dosis tanpa arahan dokter atau apoteker. Dosis ganda bisa membahayakan.</p>
  <p><strong>Intinya:</strong> untuk lupa minum obat pada demensia ringan, gunakan alat visual yang sesuai kemampuan yang masih ada, seperti kalender obat.</p>
</section>`,
  "2023-117": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berdiri di kanan belakang B.</strong></p>
  <p>B memiliki hemiplegia kanan dan berjalan dengan四点杖. Saat見守り歩行, posisi介護職 harus memungkinkan segera membantu jika pengguna kehilangan keseimbangan.</p>
  <p><strong>Opsi 1 salah.</strong> Posisi kanan depan tidak tepat karena jika B kehilangan keseimbangan, petugas sulit menahan dari depan.</p>
  <p><strong>Opsi 2 benar.</strong> Untuk pengguna dengan sisi lumpuh kanan, petugas berdiri di sisi kanan belakang. Ini adalah posisi yang dekat dengan sisi lemah dan siap menahan jika jatuh.</p>
  <p><strong>Opsi 3 salah.</strong> Berdiri tepat di belakang kurang baik karena petugas tidak berada di sisi yang paling berisiko, yaitu sisi lumpuh.</p>
  <p><strong>Opsi 4 salah.</strong> Kiri depan adalah sisi sehat dan posisi depan. Ini tidak sesuai prinsip menjaga dari sisi lumpuh bagian belakang.</p>
  <p><strong>Opsi 5 salah.</strong> Kiri belakang memang di belakang, tetapi kiri adalah sisi sehat. Pada hemiplegia kanan, prioritasnya sisi kanan belakang.</p>
  <p><strong>Intinya:</strong> saat mengawasi jalan orang dengan hemiplegia, berdirilah di belakang diagonal sisi lumpuh agar bisa segera menopang saat goyah.</p>
</section>`,
  "2023-118": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menggunakan pertanyaan yang bisa dijawab “ya” atau “tidak”.</strong></p>
  <p>B kadang sulit berbicara dengan lancar, tetapi ia bisa mendengar dan memahami pembicaraan orang lain tanpa masalah. Jadi komunikasi harus memudahkan ia menjawab.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak ada informasi bahwa B memiliki gangguan pendengaran. Alat bantu dengar tidak diperlukan berdasarkan kasus.</p>
  <p><strong>Opsi 2 salah.</strong> 五十音表 bisa dipakai pada beberapa gangguan komunikasi, tetapi kasus tidak menunjukkan B membutuhkan tabel huruf.</p>
  <p><strong>Opsi 3 salah.</strong> Bahasa isyarat biasanya digunakan untuk gangguan pendengaran. B tidak disebut memiliki gangguan pendengaran atau menggunakan bahasa isyarat.</p>
  <p><strong>Opsi 4 salah.</strong> Berbicara dengan suara keras tidak membantu jika masalahnya adalah sulit mengucapkan, bukan sulit mendengar.</p>
  <p><strong>Opsi 5 benar.</strong> Karena B memahami pembicaraan tetapi sulit berbicara, pertanyaan “ya/tidak” membantu ia menyampaikan keinginan dengan lebih mudah.</p>
  <p><strong>Intinya:</strong> sesuaikan komunikasi dengan kemampuan yang masih ada. Jika pemahaman baik tetapi ekspresi sulit, gunakan pertanyaan sederhana dan pilihan jawaban yang mudah.</p>
</section>`,
  "2023-119": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menambah kesempatan berjalan dalam situasi kehidupan sehari-hari.</strong></p>
  <p>B ingin bisa berjalan sendiri dari kamar ke ruang makan dengan四点杖. Karena jalan dengan四点杖 sudah lebih stabil, rencana介護 perlu diarahkan ke kehidupan nyata.</p>
  <p><strong>Opsi 1 benar.</strong> Menambah kesempatan berjalan dalam場面 kehidupan sehari-hari sesuai dengan harapan B. Latihan tidak hanya formal, tetapi dimasukkan dalam aktivitas harian seperti menuju ruang makan.</p>
  <p><strong>Opsi 2 salah.</strong> Tanggal evaluasi harus ditetapkan. Tanpa tanggal evaluasi, sulit menilai apakah tujuan tercapai dan apakah rencana perlu diubah.</p>
  <p><strong>Opsi 3 salah.</strong> 介護計画 harus individual. Tidak perlu dipaksa menjadi kegiatan bersama pengguna lain.</p>
  <p><strong>Opsi 4 salah.</strong> Tujuan utama kasus ini adalah berjalan mandiri dengan四点杖, bukan hubungan sosial.</p>
  <p><strong>Opsi 5 salah.</strong> Waktu latihan tidak sebaiknya ditentukan sembarang oleh staf yang sedang masuk. Rencana harus dibuat berdasarkan kebutuhan B dan dibagikan ke tim.</p>
  <p><strong>Intinya:</strong> ketika kemampuan meningkat, revisi rencana harus menaikkan kesempatan praktik dalam kehidupan sehari-hari sesuai keinginan pengguna.</p>
</section>`,
  "2023-120": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 着衣失行.</strong></p>
  <p>失行 berarti seseorang tidak memiliki kelumpuhan berat atau gangguan pemahaman perintah, tetapi tidak bisa melakukan gerakan atau tindakan yang biasanya sudah dikenal.</p>
  <p><strong>Opsi 1 salah.</strong> 構成失行 adalah kesulitan memahami bentuk, ruang, atau susunan, misalnya meniru gambar atau menyusun balok. Ini bisa memengaruhi berpakaian, tetapi kasus paling jelas adalah masalah memakai pakaian.</p>
  <p><strong>Opsi 2 salah.</strong> 観念失行 adalah kesulitan melakukan rangkaian tindakan dengan urutan benar, misalnya menggunakan kertas surat, amplop, dan lem secara salah.</p>
  <p><strong>Opsi 3 benar.</strong> 着衣失行 adalah kesulitan memakai pakaian, seperti tidak tahu bagian mana untuk lengan, kepala, depan-belakang, atau atas-bawah. D mencoba memasukkan kepala ke lengan baju dan berkata tidak tahu harus bagaimana, sehingga ini cocok.</p>
  <p><strong>Opsi 4 salah.</strong> 顔面失行 adalah kesulitan melakukan gerakan wajah atau lidah, seperti menutup mata, menjulurkan lidah, atau batuk sesuai perintah.</p>
  <p><strong>Opsi 5 salah.</strong> 観念運動失行 adalah kesulitan memakai satu alat atau melakukan gestur sederhana, misalnya gerakan menyikat gigi atau melambaikan tangan.</p>
  <p><strong>Intinya:</strong> jika masalah utama adalah tidak bisa melakukan urutan atau posisi memakai pakaian, istilah yang paling tepat adalah着衣失行.</p>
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
console.log(`Updated ${updated} explanations for 2023 batch 111-120.`);
