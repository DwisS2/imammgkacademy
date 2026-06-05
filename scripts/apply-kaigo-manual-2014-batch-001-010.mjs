import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 障害者総合支援法 tentang kerja sama masyarakat untuk mewujudkan kehidupan mandiri penyandang disabilitas</strong></p>
  <p>Soal ini menanyakan pernyataan hukum yang benar tentang <strong>自立</strong>, yaitu kemandirian. Jawaban yang tepat adalah pernyataan bahwa seluruh warga negara perlu berusaha bekerja sama agar penyandang disabilitas dapat hidup mandiri di masyarakat.</p>
  <p>Hal ini sesuai dengan 障害者総合支援法. Undang-undang ini tidak hanya mengatur layanan untuk penyandang disabilitas, tetapi juga menekankan pentingnya masyarakat yang mendukung kehidupan mereka.</p>
  <p>Pilihan 1 salah karena 児童養護施設 tidak hanya mendukung anak yang masih tinggal di fasilitas. Dukungan untuk orang yang sudah keluar dari fasilitas juga termasuk dalam tujuan施設.</p>
  <p>Pilihan 2 salah karena 社会福祉法第3条 tidak hanya berbicara tentang penurunan fungsi tubuh. Isinya lebih luas, yaitu layanan harus menjaga martabat individu dan mendukung kehidupan mandiri sesuai kemampuan pengguna.</p>
  <p>Pilihan 3 salah karena tujuan 老人福祉法 adalah menjaga kesehatan fisik dan mental serta kestabilan hidup lansia, bukan redaksi seperti dalam pilihan tersebut.</p>
  <p>Pilihan 5 salah karena ホームレス自立支援法 justru menekankan pentingnya kesempatan kerja untuk kemandirian tunawisma, bukan mendahulukan生活保護 daripada kerja.</p>
  <p>Jadi, pernyataan yang paling sesuai dengan hukum adalah pilihan 4.</p>
</section>`],

  ['2014-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域包括支援センターに相談する</strong></p>
  <p>Aさん mengatakan bahwa kerabatnya mungkin menggunakan uangnya tanpa izin. Ini bisa berkaitan dengan penyalahgunaan harta atau masalah権利擁護. Karena itu,訪問介護員 tidak boleh menyelesaikan sendiri.</p>
  <p>Langkah pertama yang tepat adalah melapor dan berdiskusi denganサービス提供責任者, lalu menghubungkan kasus ini ke lembaga yang tepat. Dalam pilihan yang tersedia, lembaga yang paling tepat adalah <strong>地域包括支援センター</strong>.</p>
  <p>地域包括支援センター menangani konsultasi lansia, pencegahan虐待, hak-hak lansia, dan koordinasi denganケアマネジャー atau lembaga lain.</p>
  <p>Pilihan 1, langsung menyarankan成年後見制度, terlalu cepat. Sebelum menentukan制度, perlu確認 dan konsultasi melalui jalur yang tepat.</p>
  <p>Pilihan 2, menyuruh相談 ke民生委員, bukan langkah utama untuk dugaan masalah keuangan seperti ini.</p>
  <p>Pilihan 3, langsung bertanya kepada kerabat, tidak boleh dilakukan oleh訪問介護員. Ini dapat memperburuk konflik atau membahayakan Aさん.</p>
  <p>Pilihan 4, menyarankan masuk特別養護老人ホーム, tidak berhubungan langsung dengan masalah penggunaan uang.</p>
  <p>Jadi, langkah pertama yang paling aman dan profesional adalah berkonsultasi dengan <strong>地域包括支援センター</strong>.</p>
</section>`],

  ['2014-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 自分の感情の動きとその背景を洞察する</strong></p>
  <p><strong>自己覚知</strong> berarti memahami diri sendiri. Dalam pekerjaan bantuan seperti介護, pekerja perlu menyadari perasaan, nilai, prasangka, dan cara berpikirnya sendiri.</p>
  <p>Yang paling penting adalah melihat bagaimana emosi diri bergerak dan apa latar belakangnya. Misalnya, “mengapa saya merasa tidak nyaman terhadap pengguna ini” atau “apakah saya menilai dari nilai pribadi saya sendiri”.</p>
  <p>Jika介護職 tidak memahami dirinya sendiri, ia bisa membawa prasangka atau penilaian pribadi ke dalam hubungan bantuan. Ini dapat mengganggu dukungan kepada pengguna.</p>
  <p>Pilihan 2 tentang menetapkan tujuan masa depan. Itu penting untuk karier, tetapi bukan inti dari自己覚知.</p>
  <p>Pilihan 3 terdengar baik, tetapi自己覚知 bukan berarti langsung menjadi berpusat pada orang lain. Sebelum memahami orang lain, pekerja perlu memahami dirinya sendiri.</p>
  <p>Pilihan 4 tentang melihat diri secara positif. Itu bisa membantu, tetapi tidak cukup untuk自己覚知.</p>
  <p>Pilihan 5 justru berisiko jika hanya bertindak berdasarkan nilai diri sendiri. Dalam介護, nilai pengguna juga harus dihormati.</p>
  <p>Karena itu, jawaban yang paling tepat adalah memahami <strong>gerak emosi diri dan latar belakangnya</strong>.</p>
</section>`],

  ['2014-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 「ここにいてくださっていいですよ」</strong></p>
  <p>Bさん baru hari pertama menggunakanショートステイ selama satu minggu. Ia bertanya berulang kali, “Saya boleh berada di sini?” Ini menunjukkan rasa tidak aman dan bingung karena berada di tempat baru.</p>
  <p>Respons pertama yang tepat adalah menenangkan kecemasannya. Kalimat “ここにいてくださっていいですよ” berarti “Ibu boleh berada di sini.” Ini menjawab kecemasan Bさん secara langsung.</p>
  <p>Pilihan 1, “Mau pergi ke mana?”, tidak langsung menjawab rasa takut Bさん. Pertanyaan itu bisa membuatnya semakin bingung.</p>
  <p>Pilihan 2, “Nanti saya dengarkan pelan-pelan,” tidak tepat sebagai respons pertama. Bさん membutuhkan kepastian saat itu juga.</p>
  <p>Pilihan 3, “Jangan tanya hal yang sama berkali-kali,” jelas tidak tepat karena menyalahkan orang dengan認知症.</p>
  <p>Pilihan 5, “Diam di sini,” terdengar seperti perintah dan tidak menenangkan perasaan pengguna.</p>
  <p>Dalam komunikasi介護, terutama pada認知症, pekerja perlu menerima kecemasan pengguna dan memberi rasa aman. Jadi, jawaban yang paling tepat adalah pilihan 4.</p>
</section>`],

  ['2014-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 育児休業の終了予定日は，明らかにして申し出る必要がある</strong></p>
  <p>Soal ini menanyakan aturan育児休業 berdasarkan 育児・介護休業法. Saat mengajukan cuti育児休業, pekerja perlu menyampaikan informasi yang jelas, termasuk tanggal mulai dan tanggal selesai cuti.</p>
  <p>Karena itu, pernyataan bahwa tanggal selesai育児休業 harus dijelaskan saat mengajukan cuti adalah benar.</p>
  <p>Pilihan 1 salah karena dalam kondisi tertentu育児休業 dapat diperpanjang, bukan hanya sampai bulan sebelum anak berusia 1 tahun.</p>
  <p>Pilihan 3 salah karena育児休業 dapat diambil oleh pekerja laki-laki maupun perempuan. Suami Cさん juga dapat mengambilnya jika memenuhi syarat.</p>
  <p>Pilihan 4 salah karena ada制度 cuti untuk merawat anak yang sakit atau cedera, yaitu 子の看護休暇.</p>
  <p>Pilihan 5 salah karena untuk pekerja kontrak, ada syarat tentang kemungkinan kelanjutan kerja. Jadi bukan berarti dapat mengambil育児休業 tanpa hubungan dengan kelanjutan雇用.</p>
  <p>Jadi, poin pentingnya adalah pengajuan育児休業 harus jelas, termasuk <strong>休業終了予定日</strong>.</p>
</section>`],

  ['2014-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 共同募金 adalah penggalangan donasi tingkat prefektur untuk mendorong kesejahteraan地域</strong></p>
  <p><strong>共同募金</strong> adalah kegiatan penggalangan dana yang dilakukan berdasarkan wilayah都道府県. Tujuannya adalah mendukung kegiatan kesejahteraan sosial dan地域福祉.</p>
  <p>Pilihan 2 salah karena penjelasan “organisasi tidak mencari keuntungan, mendapat認証 dari gubernur, dan melakukan kegiatan sosial” lebih cocok untuk NPO, bukan NGO.</p>
  <p>Pilihan 3 salah karena kegiatan bantuan kemanusiaan internasional lebih dekat dengan NGO, bukan NPO.</p>
  <p>Pilihan 4 salah karena CSR atau tanggung jawab sosial perusahaan tidak hanya berupa penjualan murah. Bentuknya bisa dukungan budaya, bantuan bencana, perlindungan lingkungan, dan kegiatan sosial lain.</p>
  <p>Pilihan 5 salah karenaコミュニティビジネス biasanya dijalankan oleh warga atau pihak地域, bukan semata-mata oleh市町村. Tujuannya adalah menyelesaikan masalah地域 dengan cara bisnis.</p>
  <p>Jadi, pernyataan yang paling tepat adalah pilihan 1 tentang <strong>共同募金</strong>.</p>
</section>`],

  ['2014-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 特徴として，自発性や自主性が挙げられる</strong></p>
  <p>Ciri utama kegiatanボランティア adalah <strong>自発性</strong> dan <strong>自主性</strong>. Artinya, kegiatan dilakukan berdasarkan kemauan sendiri, bukan karena paksaan.</p>
  <p>Pilihan 1 salah karenaボランティア tidak selalu terbatas pada kegiatan tanpa bayaran sama sekali. Ada juga有償ボランティア, misalnya menerima pengganti biaya transportasi atau sedikit謝礼.</p>
  <p>Pilihan 2 salah karenaボランティア tidak hanya dilakukan oleh individu. Kegiatan melalui organisasi seperti NPO juga dapat termasukボランティア.</p>
  <p>Pilihan 4 salah karena tujuanボランティア bukan sekadar kepuasan diri. Kegiatan ini juga memiliki makna sosial, seperti kontribusi kepada masyarakat dan membangun hubungan di地域.</p>
  <p>Pilihan 5 salah karenaボランティア tidak terbatas pada bidang福祉 saja. Bisa juga di bidang lingkungan, pendidikan, bencana, budaya, dan lain-lain.</p>
  <p>Jadi, ciri yang paling tepat untukボランティア adalah <strong>spontanitas dan kemandirian dalam bertindak</strong>.</p>
</section>`],

  ['2014-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 2012年時点で高齢化率は20％を超えている</strong></p>
  <p>Soal ini menanyakan pengetahuan tentang少子高齢化. Pada tahun 2012, persentase penduduk usia 65 tahun ke atas di Jepang sudah lebih dari 20%. Jadi pilihan 5 benar.</p>
  <p>Pilihan 1 salah karena jumlah kelahiran tidak selalu terus turun sejak 1950. Pada awal 1970-an ada第二次ベビーブーム sehingga jumlah kelahiran sempat meningkat.</p>
  <p>Pilihan 2 salah karena合計特殊出生率 pernah berada di atas 2,0. Angka itu turun di bawah 2,0 sekitar tahun 1975.</p>
  <p>Pilihan 3 salah karena老年人口 mulai melampaui年少人口 bukan pada awal 1980-an, tetapi sekitar tahun 1995.</p>
  <p>Pilihan 4 salah karena setelah tahun 2000, rumah tangga yang memiliki anggota berusia 65 tahun ke atas belum langsung melebihi setengah dari semua rumah tangga.</p>
  <p>Untuk soal angka seperti ini, yang penting adalah memahami garis besar: Jepang sudah menjadi高齢社会 pada 1990-an dan memasuki超高齢社会 setelah persentase lansia melewati 21%.</p>
  <p>Karena pada 2012高齢化率 sudah lebih dari 20%, jawaban yang tepat adalah pilihan 5.</p>
</section>`],

  ['2014-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 介護保険事業計画は第1号被保険者の保険料設定に関与している</strong></p>
  <p><strong>介護保険事業計画</strong> dibuat oleh市町村 dan berhubungan dengan kebutuhan layanan介護 di地域. Rencana ini juga menjadi dasar dalam menetapkan保険料 untuk第1号被保険者.</p>
  <p>第1号被保険者 adalah orang berusia 65 tahun ke atas. Besaran保険料 mereka ditinjau secara berkala berdasarkan rencana layanan dan kebutuhan介護 di daerah.</p>
  <p>Pilihan 1 salah karena老人福祉計画 tetap harus dibuat oleh市町村, bukan hanya jika ada老人福祉施設 di wilayah tersebut.</p>
  <p>Pilihan 2 salah karena rencana障害福祉 tidak hanya berkaitan dengan orang dewasa. Anak dengan disabilitas juga dapat termasuk dalam perencanaan terkait.</p>
  <p>Pilihan 4 salah karena地域福祉計画 dibuat oleh自治体, bukan diwajibkan kepada市町村社会福祉協議会.</p>
  <p>Pilihan 5 salah karena障害福祉計画 justru menetapkan perkiraan jumlah layanan yang dibutuhkan.</p>
  <p>Jadi, pernyataan yang benar adalah bahwa <strong>介護保険事業計画 berpengaruh pada penetapan保険料第1号被保険者</strong>.</p>
</section>`],

  ['2014-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 社会保険制度は保険料を支払った人に受給権を保障する仕組みである</strong></p>
  <p><strong>社会保険制度</strong> adalah sistem saling membantu melalui pembayaran premi. Orang yang membayar保険料 akan mendapatkan hak menerima manfaat ketika terjadi risiko, seperti sakit, usia tua, kehilangan pekerjaan, kecelakaan kerja, atau butuh介護.</p>
  <p>Di Jepang, contoh社会保険 adalah医療保険, 年金保険, 介護保険, 雇用保険, dan労災保険.</p>
  <p>Pilihan 1 salah karena konsepナショナルミニマム berasal dari Inggris, bukan Denmark.</p>
  <p>Pilihan 3 salah karena生活保護 juga memiliki現物給付. Contohnya医療扶助 dan介護扶助 yang diberikan dalam bentuk layanan, bukan uang tunai.</p>
  <p>Pilihan 4 salah karena社会福祉制度 tidak hanya bertujuan memenuhi kebutuhan uang orang miskin. Tujuannya lebih luas, yaitu mendukung orang yang menghadapi hambatan sosial seperti anak, ibu, penyandang disabilitas, dan lansia.</p>
  <p>Pilihan 5 salah karena社会手当 pada dasarnya adalah現金給付, bukan layanan現物給付.</p>
  <p>Jadi, penjelasan paling tepat tentang社会保障 dalam soal ini adalah pilihan 2.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 001-010.`);
