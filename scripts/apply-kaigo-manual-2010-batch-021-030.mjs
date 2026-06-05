import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-021': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 障害者基本法は、障害を理由とした差別禁止の理念を明示している。</strong></p>
  <p>Soal ini membahas <strong>障害者基本法</strong>, yaitu hukum dasar tentang kebijakan bagi penyandang disabilitas.</p>
  <p><strong>Pilihan 4 benar</strong> karena障害者基本法 menegaskan prinsip larangan diskriminasi atas dasar disabilitas. Ini berarti penyandang disabilitas tidak boleh diperlakukan tidak adil hanya karena disabilitasnya.</p>
  <p>Pilihan 1 salah karena hukum ini tidak menetapkan “障害者の日” sebagai inti ketentuannya. Yang dikenal adalah週間 seperti障害者週間.</p>
  <p>Pilihan 2 salah karena penyusunan市町村障害者計画 bukan sekadar努力義務 dalam konteks ketentuan yang dimaksud. Pemerintah daerah memiliki peran perencanaan yang lebih jelas.</p>
  <p>Pilihan 3 salah karena anggota中央障害者施策推進協議会 tidak ditunjuk oleh厚生労働大臣 sebagai pernyataan umum seperti itu.</p>
  <p>Pilihan 5 salah karena pemerintah melaporkan kondisi kebijakan disabilitas kepada国会 setiap tahun, bukan setiap tiga tahun.</p>
  <p>Jadi, poin yang benar adalah prinsip larangan diskriminasi karena disabilitas.</p>
</section>`,

  '2010-022': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 精神障害者を実雇用率に算定できる。</strong></p>
  <p>Soal ini membahas <strong>障害者雇用促進法</strong>, yaitu hukum untuk mendorong pekerjaan bagi penyandang disabilitas.</p>
  <p><strong>Pilihan 2 benar</strong> karena penyandang gangguan mental atau <strong>精神障害者</strong> dapat dihitung dalam実雇用率, yaitu tingkat pekerja disabilitas yang benar-benar dipekerjakan.</p>
  <p>Pilihan 1 salah karena pada konteks saat soal dibuat,法定雇用率 untuk perusahaan swasta umum bukan 2.1%.</p>
  <p>Pilihan 3 salah karena職場適応援助者 atauジョブコーチ tidak baru “diciptakan” oleh revisi hukum tahun 2005 seperti pernyataan itu.</p>
  <p>Pilihan 4 salah karena法定雇用率 untuk negara dan pemerintah daerah biasanya ditetapkan lebih tinggi daripada perusahaan swasta, bukan lebih rendah.</p>
  <p>Pilihan 5 salah karena orang dengan発達障害 juga dapat menjadi target dukungan kerja sepertiジョブコーチ jika membutuhkan bantuan adaptasi kerja.</p>
  <p>Jadi,精神障害者 dapat dihitung dalam実雇用率.</p>
</section>`,

  '2010-023': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 精神機能は、身体構造に含まれる。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>salah</strong> tentang <strong>ICF（国際生活機能分類）</strong>.</p>
  <p>Dalam ICF, kehidupan manusia dilihat dari fungsi tubuh, struktur tubuh, aktivitas, partisipasi, dan faktor latar belakang.</p>
  <p><strong>Pilihan 4 salah</strong> karena fungsi mental atau <strong>精神機能</strong> termasuk <strong>心身機能</strong>, bukan <strong>身体構造</strong>. 身体構造 berarti bagian anatomi tubuh, seperti organ dan anggota tubuh.</p>
  <p>Pilihan 1 benar karena活動 berarti pelaksanaan tugas atau tindakan oleh seseorang.</p>
  <p>Pilihan 2 benar karena環境因子 termasuk dalam背景因子 bersama個人因子.</p>
  <p>Pilihan 3 benar karena参加 berarti keterlibatan dalam kehidupan dan situasi hidup.</p>
  <p>Pilihan 5 benar karena福祉サービス termasuk環境因子, yaitu faktor lingkungan yang dapat membantu atau menghambat kehidupan seseorang.</p>
  <p>Jadi, yang salah adalah memasukkan精神機能 ke身体構造.</p>
</section>`,

  '2010-024': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 歩き始めに、すくみ足がみられる。</strong></p>
  <p>Soal ini membahas gejala <strong>パーキンソン病</strong>.</p>
  <p><strong>Pilihan 2 benar</strong> karena pada Parkinson dapat muncul <strong>すくみ足</strong>, yaitu kaki seperti “membeku” saat mulai berjalan. Orang ingin berjalan tetapi langkah pertama sulit keluar.</p>
  <p>Pilihan 1 salah karena radang sendi, nyeri, dan bengkak sendi lebih khas penyakit sendi seperti rheumatoid arthritis, bukan gejala utama Parkinson.</p>
  <p>Pilihan 3 salah karena pola berjalan Parkinson biasanya langkah kecil, postur membungkuk, dan kadang berjalan semakin cepat kecil-kecil, bukan langkah lebar dengan gerakan pinggul besar.</p>
  <p>Pilihan 4 salah karena gerakan tangan pada Parkinson justru bisa menjadi lambat dan kaku, bukan lancar.</p>
  <p>Pilihan 5 salah karena pada Parkinson ekspresi wajah dan kedipan dapat berkurang, bukan bertambah.</p>
  <p>Jadi, gejala khas yang sesuai adalahすくみ足 saat mulai berjalan.</p>
</section>`,

  '2010-025': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 義肢装具士は、義肢装具の採型、製作、適合を行なう。</strong></p>
  <p>Soal ini menanyakan profesi dalam rehabilitasi.</p>
  <p><strong>Pilihan 3 benar</strong> karena <strong>義肢装具士</strong> bertugas mengambil cetakan, membuat, dan menyesuaikan prostesis serta orthosis agar cocok dengan tubuh pengguna.</p>
  <p>Pilihan 1 salah karena理学療法士 terutama menangani latihan fungsi fisik seperti gerak, berdiri, berjalan, dan kekuatan, bukan terutama latihan pekerjaan rumah.</p>
  <p>Pilihan 2 salah karena作業療法士 terutama membantu aktivitas kehidupan sehari-hari dan aktivitas bermakna, bukan terutama latihan berjalan.</p>
  <p>Pilihan 4 salah karena言語聴覚士 fokus pada bahasa, bicara, suara, pendengaran, dan menelan, bukan latihan seluruh kehidupan secara umum.</p>
  <p>Pilihan 5 salah karena視能訓練士 menangani fungsi penglihatan, bukan evaluasi rehabilitasi gangguan menelan.</p>
  <p>Jadi, profesi yang membuat dan menyesuaikan義肢装具 adalah義肢装具士.</p>
</section>`,

  '2010-026': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 食器を洗う場合はリーチャーを用いる。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> untuk aktivitas memasak orang dengan hemiplegia atau <strong>片麻痺</strong>.</p>
  <p><strong>Pilihan 1 tidak tepat</strong> karena <strong>リーチャー</strong> adalah alat untuk menjangkau atau mengambil benda, bukan alat utama untuk mencuci piring. Mencuci piring membutuhkan stabilitas, alat anti-slip, sikat bergagang, atau pengaturan wastafel yang sesuai.</p>
  <p>Pilihan 2 tepat karena gunting dapur dapat membantu memotong daging atau bahan yang sulit dipotong dengan pisau satu tangan.</p>
  <p>Pilihan 3 tepat karena kran yang bisa dibuka-tutup sekali sentuh memudahkan orang dengan fungsi satu tangan terbatas.</p>
  <p>Pilihan 4 tepat karena talenan berpaku atau <strong>釘つきまな板</strong> dapat menahan bahan makanan agar tidak bergeser saat dipotong satu tangan.</p>
  <p>Pilihan 5 tepat karena jika berdiri tidak stabil, memasak sambil duduk lebih aman.</p>
  <p>Jadi, penggunaanリーチャー untuk mencuci piring adalah pilihan yang tidak sesuai.</p>
</section>`,

  '2010-027': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 生活全体の関連から、利用者の問題状況をとらえる視点を重視する。</strong></p>
  <p>Soal ini menanyakan cara介護福祉士 menggunakan teknik bantuan sosial atau <strong>社会福祉援助技術</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena masalah pengguna harus dipahami dalam hubungan dengan seluruh kehidupannya: kondisi tubuh, keluarga, rumah, ekonomi, hubungan sosial, kebiasaan, dan keinginannya.</p>
  <p>Pilihan 1 salah karena介護福祉士 tidak hanya menggunakan援助技術 di bawah instruksi社会福祉士.介護福祉士 juga perlu menerapkannya dalam praktik介護 sehari-hari.</p>
  <p>Pilihan 2 salah karena dalam介護 di rumah, bantuan langsung kepada pengguna sangat penting. Tidak hanya berpusat pada間接援助技術.</p>
  <p>Pilihan 4 salah karena ketika dukungan meluas ke komunitas, kesempatan menggunakan社会福祉援助技術 justru semakin penting, bukan berkurang.</p>
  <p>Pilihan 5 salah karena pekerjaan介護支援専門員 sangat membutuhkan援助技術 seperti asesmen, wawancara, koordinasi, dan advokasi.</p>
  <p>Jadi, inti pendekatan sosial adalah melihat masalah pengguna dalam konteks kehidupan secara menyeluruh.</p>
</section>`,

  '2010-028': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. バートレットは「価値」「知識」「介入」を社会福祉実践に共通する構成要素とした。</strong></p>
  <p>Soal ini membahas konsep dasar <strong>個別援助技術</strong> atau casework.</p>
  <p><strong>Pilihan 1 benar</strong> karena Bartlett menjelaskan unsur umum praktik pekerjaan sosial sebagai <strong>価値</strong>, <strong>知識</strong>, dan <strong>介入</strong>. Artinya praktik sosial harus berdasar nilai, pengetahuan, dan tindakan intervensi.</p>
  <p>Pilihan 2 salah karena konsep Person, Problem, Place, Process terkenal sebagai 4P dari Perlman, bukan Richmond.</p>
  <p>Pilihan 3 salah karena psikososial terapi lebih dikaitkan dengan Hollis, bukan Bowers.</p>
  <p>Pilihan 4 salah karena Hollis memang berkaitan dengan pendekatan psikososial, tetapi detail karya dan tahun pada opsi tidak tepat.</p>
  <p>Pilihan 5 salah karena Perlman tidak merumuskan konsep pusat casework sebagai “個別化, 意識的調査, 人格の発達”. Perlman dikenal dengan 4P.</p>
  <p>Jadi, jawaban yang tepat adalah Bartlett dengan unsur nilai, pengetahuan, dan intervensi.</p>
</section>`,

  '2010-029': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 外出前のJさんに、「どちらのカーディガンがいいですか」と尋ねながら、Jさんに決めてもらうことにした。</strong></p>
  <p>Soal ini menanyakan respons yang sesuai dengan prinsip <strong>個別援助技術</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena petugas memberi pilihan dan membiarkan Jさん memutuskan sendiri. Ini menghormati prinsip self-determination atau <strong>自己決定</strong>.</p>
  <p>Pilihan 1 salah karena keluhan sakit perut tidak boleh dirahasiakan sepenuhnya jika berkaitan dengan kesehatan. Kerahasiaan penting, tetapi informasi yang perlu untuk keselamatan harus dibagikan kepada tim yang tepat.</p>
  <p>Pilihan 2 kurang tepat karena petugas menolak perubahan keinginan Fさん dengan alasan kebiasaan. Bantuan harus menghargai keinginan saat itu jika memungkinkan.</p>
  <p>Pilihan 3 salah karena ucapan “ingin mati” harus ditanggapi serius dan dilaporkan, bukan hanya diberi semangat.</p>
  <p>Pilihan 4 kurang tepat karena saat Hさん menolak petugas, bertanya “bagian mana dari saya yang dibenci?” dapat menekan pengguna. Lebih baik menerima perasaannya dan memastikan bantuan tetap berjalan aman.</p>
  <p>Jadi, pilihan yang paling sesuai adalah mendukung pengguna membuat keputusan sendiri.</p>
</section>`,

  '2010-030': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. グループワークでは、メンバーを個別化して支援する。</strong></p>
  <p>Soal ini membahas <strong>集団援助技術</strong> atau groupwork.</p>
  <p>Dalam groupwork, anggota memang berada dalam kelompok, tetapi setiap orang tetap punya kebutuhan, peran, pengalaman, dan tujuan yang berbeda.</p>
  <p><strong>Pilihan 2 benar</strong> karena pekerja bantuan perlu melihat anggota secara individual atau <strong>個別化</strong>, sambil memanfaatkan dinamika kelompok.</p>
  <p>Pilihan 1 salah karena subkelompok tidak selalu buruk. Yang penting adalah memahami pengaruhnya terhadap kelompok dan mengarahkannya secara sehat.</p>
  <p>Pilihan 3 salah karena jika anggota saling menyakiti, pekerja bantuan harus melindungi anggota dan memberi batas yang perlu.</p>
  <p>Pilihan 4 salah karena orang yang motivasinya belum jelas tetap bisa menjadi anggota jika dukungan kelompok sesuai. Motivasi dapat tumbuh dalam proses.</p>
  <p>Pilihan 5 salah karena isi kegiatan kelompok tidak sebaiknya diputuskan sepihak oleh援助者. Kebutuhan dan keinginan anggota harus diperhatikan.</p>
  <p>Jadi, groupwork tetap memerlukan pendekatan individual kepada setiap anggota.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
