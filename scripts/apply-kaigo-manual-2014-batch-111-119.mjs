import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護老人保健施設</strong></p>
  <p>Kさん masuk fasilitas yang melakukan介護 dan機能訓練 di bawah看護 dan医学的管理. Ciri ini sesuai dengan <strong>介護老人保健施設</strong>.</p>
  <p>介護老人保健施設 adalah fasilitas untuk orang yang membutuhkan perawatan, rehabilitasi, dan dukungan medis agar dapat mempertahankan atau memulihkan fungsi hidup.</p>
  <p>Pilihan 1,小規模多機能型居宅介護, adalah layanan地域密着型 untuk mendukung hidup di rumah dengan通い,訪問, dan宿泊 singkat.</p>
  <p>Pilihan 2,介護老人福祉施設, adalah特別養護老人ホーム yang berfokus pada kehidupan jangka panjang bagi orang yang membutuhkan介護 tinggi.</p>
  <p>Pilihan 3,認知症対応型共同生活介護, adalahグループホーム untuk orang dengan認知症 dalam lingkungan kecil seperti rumah.</p>
  <p>Pilihan 5,救護施設, adalah fasilitas berdasarkan生活保護法 untuk orang yang kesulitan hidup karena masalah fisik, mental, atau sosial.</p>
  <p>Jadi, fasilitas yang sesuai dengan deskripsi看護・医学的管理・機能訓練 adalah介護老人保健施設.</p>
</section>`],

  ['2014-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 落ち着くまで見守る</strong></p>
  <p>Kさん memiliki前頭側頭型認知症. Pada jenis認知症 ini, dapat muncul perilaku yang tampak tidak sesuai norma, seperti tiba-tiba melepas pakaian.</p>
  <p>Karena kejadian terjadi di自室 atau ruang pribadi,介護職 sebaiknya tidak langsung memarahi atau menghentikan dengan paksa. Yang paling tepat adalah menjaga keselamatan dan menunggu sampai Kさん tenang.</p>
  <p>Pilihan 1 dan 2, menghentikan atau membujuk agar tidak melepas pakaian, bisa memicu penolakan atau kebingungan jika dilakukan secara keras.</p>
  <p>Pilihan 3 salah karena mengatakan “itu memalukan” dapat melukai martabat Kさん dan tidak efektif pada認知症.</p>
  <p>Pilihan 5 salah karena mengabaikan sepenuhnya juga tidak tepat.介護職 tetap harus見守り untuk menjaga keselamatan dan privasi.</p>
  <p>Jadi,対応 yang tepat adalah見守り sampai Kさん tenang, sambil memastikan keselamatan dan privasinya.</p>
</section>`],

  ['2014-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 脊椎</strong></p>
  <p>Kさん memiliki骨粗鬆症 dan jatuh terduduk ke belakang tanpa menumpu dengan tangan. Pada situasi seperti ini, bagian yang paling mudah mengalami fraktur dalam pilihan adalah <strong>脊椎</strong>.</p>
  <p>骨粗鬆症 membuat tulang rapuh. Saat jatuh terduduk, tekanan dapat mengenai tulang belakang dan menyebabkan圧迫骨折.</p>
  <p>Pilihan 1,橈骨, biasanya mudah patah saat jatuh dan menumpu dengan tangan. Dalam kasus ini disebutkan tangan tidak menumpu.</p>
  <p>Pilihan 2,鎖骨, dan pilihan 3,上腕骨, lebih mungkin saat bahu atau lengan terkena benturan.</p>
  <p>Pilihan 5,肩甲骨, juga tidak paling sesuai dengan mekanisme jatuh terduduk.</p>
  <p>Jadi, bagian yang paling berisiko patah adalah脊椎.</p>
</section>`],

  ['2014-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 「Lさんはできますよ，次から本人に任せてみましょう」</strong></p>
  <p>Lさん ingin melakukan hal yang bisa ia lakukan sendiri. Ia membutuhkan waktu, tetapi masih dapat melakukan着脱 dan洗面. Karena itu,介護 harus mendukung残存機能.</p>
  <p>Istri Lさん membantu karena merasa itu perannya. Namun jika terus dibantu pada hal yang masih bisa dilakukan, kemampuan Lさん bisa menurun dan rasa percaya dirinya berkurang.</p>
  <p>Pilihan 1 tepat karena menyampaikan dengan lembut bahwa Lさん bisa melakukannya dan mengajak istri memberi kesempatan.</p>
  <p>Pilihan 2 salah karena jika訪問介護員 mengambil alih, prinsip自立支援 tetap tidak tercapai.</p>
  <p>Pilihan 3 salah karena “jangan membuat Lさん nyaman” terdengar menyalahkan. Tujuannya bukan membuat susah, tetapi mendukung kemampuan.</p>
  <p>Pilihan 4 salah karena terus memakaikan baju akan mengurangi kesempatan Lさん berlatih.</p>
  <p>Pilihan 5 kurang tepat sebagai respons langsung. Kesehatan istri penting, tetapi fokus situasi ini adalah cara mendukung kemandirian Lさん.</p>
  <p>Jadi, respons paling tepat adalah mengajak istri memberi kesempatan Lさん melakukan sendiri.</p>
</section>`],

  ['2014-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 筋力低下</strong></p>
  <p>Jika seseorang terus臥床, perubahan yang paling awal muncul adalah penurunan kekuatan otot. Bahkan tirah baring singkat dapat menurunkan筋力, terutama pada lansia.</p>
  <p>Pilihan 1,嚥下障害, bisa terjadi pada kondisi tertentu, tetapi bukan perubahan awal paling umum karena terus berbaring.</p>
  <p>Pilihan 2,寝たきり状態, adalah kondisi lanjutan jika penurunan aktivitas terus berlangsung.</p>
  <p>Pilihan 4,心不全, bukan efek pertama yang langsung diprediksi dari臥床.</p>
  <p>Pilihan 5,褥瘡, bisa terjadi jika tekanan berlangsung lama dan perawatan posisi kurang, tetapi筋力低下 biasanya muncul lebih awal.</p>
  <p>Karena itu, jika tidak ada instruksi medis untuk tetap berbaring, penting membantu pengguna duduk, bergerak, atau berpindah sesuai kemampuan.</p>
  <p>Jadi, perubahan pertama yang diprediksi adalah筋力低下.</p>
</section>`],

  ['2014-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 通所介護</strong></p>
  <p>Lさん ingin tetap tinggal di rumah, tetapi setidaknya seminggu sekali ingin berendam di湯船. Di rumah,浴槽 sulit digunakan dengan bantuan istri.</p>
  <p><strong>通所介護</strong> atauデイサービス menyediakan bantuan mandi dengan fasilitas yang lebih aman, staf lebih dari satu, dan浴槽 yang dapat digunakan oleh orang dengan penurunan fungsi tubuh.</p>
  <p>Pilihan 1,訪問リハビリテーション, berfokus pada rehabilitasi di rumah, bukan memenuhi kebutuhan berendam di浴槽.</p>
  <p>Pilihan 2,居宅療養管理指導, adalah nasihat medis atau farmasi di rumah, bukan layanan mandi.</p>
  <p>Pilihan 3,訪問看護, berfokus pada perawatan kesehatan oleh perawat.</p>
  <p>Pilihan 4,特定施設入居者生活介護, adalah layanan untuk orang yang tinggal di施設 tertentu, bukan untuk mempertahankan生活在宅.</p>
  <p>Jadi, layanan yang paling sesuai untuk harapan Lさん adalah通所介護.</p>
</section>`],

  ['2014-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 高等学校卒業まで</strong></p>
  <p><strong>放課後等デイサービス</strong> adalah layanan untuk anak dengan障害 setelah sekolah atau saat libur sekolah. Secara umum対象 usia adalah 6 sampai 18 tahun.</p>
  <p>Jika dikaitkan dengan jenjang sekolah, layanan ini dapat digunakan sampai usia setara lulus SMA, yaitu高等学校卒業まで.</p>
  <p>Pilihan 1, sampai kelas 3 SD, terlalu pendek.</p>
  <p>Pilihan 2, sampai lulus SD, juga tidak sesuai.</p>
  <p>Pilihan 3, sampai lulus SMP, masih belum sampai batas umum 18 tahun.</p>
  <p>Pilihan 5, sampai lulus universitas, terlalu panjang dan bukan対象 normal放課後等デイサービス.</p>
  <p>Jadi, jawaban yang benar adalah sampai高等学校卒業まで.</p>
</section>`],

  ['2014-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 食事動作</strong></p>
  <p>デュシェンヌ型筋ジストロフィー adalah penyakit progresif yang menyebabkan penurunan kekuatan otot. Penurunan biasanya terlihat dari tungkai dan bagian tubuh dekat pusat tubuh, lalu makin memengaruhi ADL.</p>
  <p>Saat kursi roda mulai diperlukan, kemampuan seperti移乗,入浴,排泄, dan更衣 cenderung lebih cepat membutuhkan bantuan karena memerlukan kekuatan tubuh besar.</p>
  <p>Dalam pilihan yang ada,動作 yang relatif paling dapat dipertahankan sampai akhir adalah <strong>食事動作</strong>, karena dapat dilakukan dengan dukungan posisi dan alat bantu selama fungsi tangan dan menelan masih memungkinkan.</p>
  <p>Pilihan 2,入浴, membutuhkan banyak perpindahan dan keseimbangan.</p>
  <p>Pilihan 3,排泄, membutuhkan移乗 dan pengaturan pakaian.</p>
  <p>Pilihan 4,更衣, membutuhkan banyak gerakan lengan dan tubuh.</p>
  <p>Pilihan 5,移乗, membutuhkan kekuatan otot besar sehingga lebih cepat sulit.</p>
  <p>Jadi, ADL yang paling mungkin tetap mandiri paling lama adalah食事動作.</p>
</section>`],

  ['2014-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 自走式普通車いすの利用</strong></p>
  <p>M君 saat ini masih bisa berjalan, tetapi sudah mulai tidak stabil. Ibunya ingin mempertahankan kekuatan otot sekaligus menjaga area aktivitasnya. Pada tahap ini, usulan yang paling sesuai adalah <strong>自走式普通車いす</strong>.</p>
  <p>Dengan自走式車いす, M君 masih dapat menggunakan kekuatan yang ada untuk bergerak sendiri. Ini membantu mempertahankan aktivitas dan memperluas jangkauan tanpa terlalu memaksakan歩行.</p>
  <p>Pilihan 1, memakai dua jenis車いす sekaligus, mungkin diperlukan di tahap lebih lanjut, tetapi untuk tahap sekarang terlalu cepat.</p>
  <p>Pilihan 3,手押し型車いす, membuat M君 lebih pasif karena didorong orang lain. Ini kurang mendukung kemandirian.</p>
  <p>Pilihan 4,電動普通車いす, mungkin diperlukan saat kekuatan tangan menurun, tetapi saat ini masih lebih tepat mencoba自走式 dulu.</p>
  <p>Pilihan 5, terus berjalan saja, dapat membatasi aktivitas dan meningkatkan risiko jatuh jika歩行 sudah tidak stabil.</p>
  <p>Jadi, pilihan terbaik untuk menjaga aktivitas dan sisa kemampuan adalah自走式普通車いす.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 111-119.`);
