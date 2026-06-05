import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Ada gangguan dalam membentuk hubungan interpersonal.</strong></p>
  <p>Autism memiliki ciri seperti sulit melakukan kontak mata, sulit memahami perasaan orang lain, dan sulit membaca situasi sosial. Karena itu, pembentukan hubungan dengan orang lain bisa menjadi sulit.</p>
  <p><strong>Pilihan 2 salah:</strong> Kesulitan membaca, menulis, dan berhitung adalah ciri learning disorder. Orang dengan autism tidak selalu mengalami kesulitan ini.</p>
  <p><strong>Pilihan 3 salah:</strong> Perkembangan fungsi intelektual tidak selalu terlambat. Ada orang dengan autism yang fungsi intelektualnya tidak bermasalah.</p>
  <p><strong>Pilihan 4 salah:</strong> Tidak selalu tidak bisa konsentrasi. Pada hal yang disukai, justru bisa terlalu fokus.</p>
  <p><strong>Pilihan 5 salah:</strong> Orang dengan autism sering memiliki kecenderungan kuat pada keteraturan atau keterkaitan tertentu, sehingga tidak tepat dikatakan alur pikirnya tidak berkaitan atau tidak konsisten.</p>
  <p><strong>Intinya:</strong> Autism terutama berkaitan dengan komunikasi sosial, hubungan interpersonal, dan pola minat atau perilaku yang khas.</p>
</section>`],
  ['2018-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membuat lingkungan yang memudahkan G君 berkonsentrasi.</strong></p>
  <p>G君 sulit berkonsentrasi, tidak bisa diam, dan sulit menunggu giliran. Dukungan pertama yang tepat adalah menata lingkungan agar ia lebih mudah fokus dan tidak terlalu banyak terganggu.</p>
  <p><strong>Pilihan 1 salah:</strong> Banyak instruksi sekaligus akan sulit dipahami. Instruksi sebaiknya disampaikan satu per satu dengan perlahan.</p>
  <p><strong>Pilihan 2 salah:</strong> Tidak perlu menghindari interaksi dengan orang lain. Yang diperlukan adalah cara interaksi yang sesuai.</p>
  <p><strong>Pilihan 4 salah:</strong> Percakapan dengan metafora bisa sulit dipahami. Lebih baik gunakan kata-kata yang jelas, sederhana, dan konkret.</p>
  <p><strong>Pilihan 5 salah:</strong> Memberi rangsangan visual yang kuat justru bisa membuatnya cemas atau semakin sulit fokus.</p>
  <p><strong>Intinya:</strong> Pada anak dengan kesulitan perhatian dan hiperaktivitas, bantu dengan lingkungan tenang dan instruksi sederhana.</p>
</section>`],
  ['2018-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Spinocerebellar degeneration.</strong></p>
  <p>Pada spinocerebellar degeneration, serebelum atau otak kecil terganggu. Akibatnya, otot yang diperlukan untuk bicara sulit dikendalikan, sehingga cara bicara menjadi terputus-putus dan tidak jelas seperti orang mabuk.</p>
  <p><strong>Pilihan 1 salah:</strong> Ulcerative colitis adalah penyakit dengan luka atau peradangan pada mukosa usus besar. Tidak memengaruhi fungsi bahasa.</p>
  <p><strong>Pilihan 2 salah:</strong> Malignant rheumatoid arthritis adalah penyakit radang sendi. Tidak menjadi penyebab utama gangguan bahasa.</p>
  <p><strong>Pilihan 3 salah:</strong> Ossification of posterior longitudinal ligament menekan sumsum tulang belakang karena ligamen mengeras. Sumsum tulang belakang bukan pusat bahasa, sehingga gangguan bahasa tidak khas.</p>
  <p><strong>Pilihan 4 salah:</strong> Crohn disease menyebabkan peradangan dan ulkus di saluran cerna. Tidak berkaitan langsung dengan fungsi bahasa.</p>
  <p><strong>Intinya:</strong> Gangguan bicara pada penyakit saraf dapat muncul jika koordinasi otot bicara terganggu, seperti pada gangguan serebelum.</p>
</section>`],
  ['2018-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Kembali ke tahap perkembangan yang lebih belum matang untuk melindungi diri.</strong></p>
  <p>退行 atau regresi adalah mekanisme adaptasi ketika seseorang kembali menunjukkan perilaku seperti tahap perkembangan yang lebih muda, misalnya seperti anak kecil, untuk melindungi diri dari tekanan.</p>
  <p><strong>Pilihan 1 salah:</strong> Menekan keinginan yang tidak ingin diakui ke dalam hati adalah repression atau抑圧.</p>
  <p><strong>Pilihan 2 salah:</strong> Mengganti dorongan dengan tindakan yang bernilai lebih tinggi adalah sublimation atau昇華.</p>
  <p><strong>Pilihan 3 salah:</strong> Membuat alasan yang cocok untuk membenarkan diri adalah rationalization atau合理化.</p>
  <p><strong>Pilihan 5 salah:</strong> Mencari kestabilan sementara dengan lari dari kenyataan yang menyakitkan adalah escape atau逃避.</p>
  <p><strong>Intinya:</strong> Regresi berarti "mundur" ke perilaku yang lebih kekanak-kanakan saat menghadapi tekanan.</p>
</section>`],
  ['2018-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membuat service utilization plan atauサービス等利用計画.</strong></p>
  <p>相談支援専門員 membantu orang dengan disabilitas agar dapat menjalani kehidupan sehari-hari dan sosial secara mandiri. Salah satu tugasnya adalah menyusun rencana penggunaan layanan kesejahteraan disabilitas dan mendukung kehidupan di komunitas.</p>
  <p><strong>Pilihan 1 salah:</strong> Penilaian障害支援区分 dilakukan oleh pemerintah kota/desa, bukan相談支援専門員.</p>
  <p><strong>Pilihan 2 salah:</strong> Pelatihan kemampuan untuk bekerja dilakukan oleh lembaga dukungan kerja.</p>
  <p><strong>Pilihan 4 salah:</strong> 個別支援計画 dibuat oleh penyedia layanan yang memberikan layanan langsung.</p>
  <p><strong>Pilihan 5 salah:</strong> Bantuan mobilitas saat keluar rumah dilakukan oleh staf介護, bukan tugas utama相談支援専門員.</p>
  <p><strong>Intinya:</strong> 相談支援専門員 berperan dalam konsultasi dan perencanaan layanan, bukan melakukan semua layanan langsung.</p>
</section>`],
  ['2018-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berkonsultasi ke Child Development Support Center atau児童発達支援センター.</strong></p>
  <p>児童発達支援センター adalah fasilitas untuk anak dengan disabilitas atau keterlambatan perkembangan di komunitas. Di sana anak dapat menerima latihan gerakan dasar kehidupan sehari-hari, pengetahuan yang diperlukan untuk hidup, dan latihan adaptasi dalam kehidupan kelompok.</p>
  <p><strong>Pilihan 1 salah:</strong> Hanya menunggu perkembangan anak tidak cukup jika sudah ada kekhawatiran dari guru. Perlu diarahkan untuk berkonsultasi.</p>
  <p><strong>Pilihan 3 salah:</strong> Ini belum tahap meminta penilaian児童相談所.</p>
  <p><strong>Pilihan 4 salah:</strong> Ini belum tahap mengajukan childcare khusus anak disabilitas.</p>
  <p><strong>Pilihan 5 salah:</strong> 居宅介護事業所 berkaitan dengan layanan介護, bukan konsultasi perkembangan anak kecil.</p>
  <p><strong>Intinya:</strong> Jika ada kekhawatiran perkembangan anak, arahkan keluarga ke pusat dukungan perkembangan anak yang sesuai.</p>
</section>`],
  ['2018-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 記銘 berarti mengingat atau memasukkan informasi ke memori.</strong></p>
  <p>記銘 adalah proses menerima dan mengingat informasi baru. Dalam proses memori, ini adalah tahap informasi mulai disimpan.</p>
  <p><strong>Pilihan 1 salah:</strong> Short-term memory umumnya berlangsung beberapa detik sampai beberapa menit, bukan beberapa hari.</p>
  <p><strong>Pilihan 3 salah:</strong> Semantic memory adalah ingatan tentang pengetahuan dan informasi. Ingatan tentang pengalaman pribadi disebut episodic memory.</p>
  <p><strong>Pilihan 4 salah:</strong> Pavlov's dog adalah contoh classical conditioning, bukan instrumental conditioning.</p>
  <p><strong>Pilihan 5 salah:</strong> Observational learning adalah belajar dengan mengamati perilaku orang lain, bukan belajar dari refleksi terhadap perilaku sendiri.</p>
  <p><strong>Intinya:</strong> Bedakan istilah memori: episodik = pengalaman pribadi, semantik = pengetahuan, prosedural = keterampilan.</p>
</section>`],
  ['2018-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Rationalization atau合理化.</strong></p>
  <p>Kさん awalnya ingin menggantiホームヘルパー, tetapi setelah dijelaskan sulit, ia berkata bahwa walaupun diganti hasilnya tetap sama karena orang lain tidak akan memahami perasaannya. Ia membuat alasan yang nyaman bagi dirinya untuk membenarkan atau meredakan situasi. Ini adalah rationalization.</p>
  <p><strong>Pilihan 1 salah:</strong> Repression adalah menekan keinginan atau emosi yang tidak dapat diterima ke alam bawah sadar hingga seperti dilupakan.</p>
  <p><strong>Pilihan 3 salah:</strong> Reaction formation adalah mengganti dorongan yang ditekan dengan sikap atau perilaku sebaliknya, misalnya bersikap sangat ramah padahal marah.</p>
  <p><strong>Pilihan 4 salah:</strong> Sublimation adalah mengganti dorongan yang tidak bisa dipenuhi langsung menjadi tindakan lain yang lebih dapat diterima.</p>
  <p><strong>Pilihan 5 salah:</strong> Projection adalah menganggap keinginan atau emosi yang tidak bisa diterima dalam diri sendiri sebagai milik orang lain, lalu menyalahkan orang itu.</p>
  <p><strong>Intinya:</strong> Rationalization adalah membuat alasan agar diri sendiri tampak benar atau agar kekecewaan terasa lebih ringan.</p>
</section>`],
  ['2018-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Di pulmonary artery mengalir darah vena.</strong></p>
  <p>Pulmonary artery membawa darah yang kembali dari seluruh tubuh menuju paru-paru untuk mengambil oksigen. Karena itu, darah yang mengalir di pulmonary artery adalah darah vena.</p>
  <p><strong>Pilihan 1 salah:</strong> Yang mengalir di pembuluh limfa adalah cairan limfa, bukan darah.</p>
  <p><strong>Pilihan 2 salah:</strong> Katup untuk mencegah aliran balik terdapat pada vena perifer, bukan arteri perifer.</p>
  <p><strong>Pilihan 3 salah:</strong> Darah dari ventrikel kiri mengalir ke aorta, bukan ke vena cava.</p>
  <p><strong>Pilihan 5 salah:</strong> Denyut yang bisa diraba di tungkai adalah arteri, bukan vena.</p>
  <p><strong>Intinya:</strong> Pulmonary artery adalah pengecualian penting: namanya arteri, tetapi membawa darah vena ke paru-paru.</p>
</section>`],
  ['2018-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Konjungtiva merah - epidemic keratoconjunctivitis.</strong></p>
  <p>Sesuai nama penyakitnya, epidemic keratoconjunctivitis adalah peradangan pada kornea dan konjungtiva. Karena itu, mata merah atau konjungtiva hiperemis sangat berkaitan dengan penyakit ini.</p>
  <p><strong>Pilihan 1 salah:</strong> Age-related macular degeneration terutama menyebabkan penurunan penglihatan, bukan nyeri bola mata.</p>
  <p><strong>Pilihan 2 salah:</strong> Glaucoma terutama menyebabkan penyempitan lapang pandang, bukan sekadar sulit melihat dekat.</p>
  <p><strong>Pilihan 4 salah:</strong> Pada cataract, yang menjadi putih atau keruh adalah lensa atau水晶体, bukan vitreous body.</p>
  <p><strong>Pilihan 5 salah:</strong> Diabetic retinopathy terjadi karena aliran darah retina memburuk dan menyebabkan penurunan penglihatan. Penyakit ini tidak menyebabkan peningkatan kotoran mata.</p>
  <p><strong>Intinya:</strong> Konjungtiva merah kuat dengan peradangan konjungtiva, sedangkan katarak adalah kekeruhan lensa.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 091-100.`);
