import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 社会福祉士及び介護福祉士法</strong></p>
  <p>Hukum yang secara jelas menyebut kewajiban介護福祉士 untuk bekerja dengan jujur dan sungguh-sungguh adalah <strong>社会福祉士及び介護福祉士法</strong>.</p>
  <p>Dalam hukum ini ada考え方 tentang <strong>誠実義務</strong>. Artinya,社会福祉士 dan介護福祉士 harus selalu berdiri dari sudut pandang orang yang didukung, menjaga martabatnya, dan membantu agar ia dapat menjalani kehidupan mandiri.</p>
  <p>Pilihan 1,社会福祉法, mengatur dasar umum layanan kesejahteraan sosial, tetapi bukan hukum yang secara khusus menetapkan profesi介護福祉士.</p>
  <p>Pilihan 2,高齢者虐待防止法, berfokus pada pencegahan kekerasan terhadap lansia.</p>
  <p>Pilihan 4,介護保険法, mengatur sistem asuransi介護.</p>
  <p>Pilihan 5,老人福祉法, mengatur kesejahteraan lansia.</p>
  <p>Jadi, hukum yang tepat untuk kewajiban誠実介護福祉士 adalah社会福祉士及び介護福祉士法.</p>
</section>`],

  ['2013-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ハンセン病</strong></p>
  <p>Aさん dipaksa masuk療養所 saat remaja karena penyakit infeksi, tidak boleh memakai nama asli, dan mengalami penolakan keluarga. Hukum yang menjadi dasar隔離 ini dihapus pada tahun 1996. Ini menunjukkan sejarah <strong>ハンセン病</strong>.</p>
  <p>ハンセン病 adalah infeksi kronis olehらい菌. Daya menularnya sebenarnya lemah, tetapi dahulu banyak disalahpahami sebagai sangat menular atau keturunan, sehingga penderita mengalami diskriminasi berat.</p>
  <p>Pilihan 1,破傷風, adalah infeksi dari bakteri tetanus yang biasanya masuk melalui luka.</p>
  <p>Pilihan 2,コレラ, adalah penyakit pencernaan akut melalui infeksi oral oleh kolera.</p>
  <p>Pilihan 3,痘そう, adalah cacar atau smallpox.</p>
  <p>Pilihan 4,梅毒, adalah infeksi menular seksual oleh梅毒トレポネーマ.</p>
  <p>Jadi, penyakit yang dimaksud dalam kasus ini adalahハンセン病.</p>
</section>`],

  ['2013-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 対面法では視線を向けられる花瓶などを机に置くとよい</strong></p>
  <p>Dalam komunikasi介護, posisi duduk memengaruhi rasa aman pengguna. Duduk berhadapan langsung atau対面法 bisa membuat tegang karena mata bertemu terus.</p>
  <p>Jika harus duduk berhadapan, meletakkan benda seperti vas bunga di meja dapat membantu pengguna mengalihkan pandangan. Ini mengurangi tekanan dan membuat suasana lebih santai.</p>
  <p>Pilihan 1 salah karena直角法, yaitu duduk agak menyamping 90 derajat, biasanya lebih mudah membangun hubungan daripada対面法 yang terlalu langsung.</p>
  <p>Pilihan 3 salah karena terlalu dekat dapat melanggar personal space dan membuat pengguna tidak nyaman.</p>
  <p>Pilihan 4 salah karena jika pengguna duduk,介護職 sebaiknya juga menyesuaikan tinggi mata. Berdiri dapat terasa menekan.</p>
  <p>Pilihan 5 salah karena menyilangkan tangan atau kaki dapat terlihat tertutup dan membuat pengguna sulit bicara.</p>
  <p>Jadi, cara yang tepat adalah membuat posisi対面 terasa lebih ringan dengan benda yang bisa menjadi arah pandang.</p>
</section>`],

  ['2013-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「つらい気持ちなのですね」</strong></p>
  <p><strong>感情の反射</strong> berarti mengembalikan perasaan lawan bicara apa adanya, tanpa menilai, menasihati, atau menafsirkan berlebihan.</p>
  <p>Bさん mengatakan ia lelah danつらい. Jawaban “つらい気持ちなのですね” langsung memantulkan perasaan itu. Ini membuat Bさん merasa dipahami.</p>
  <p>Pilihan 1 adalah pertanyaan untuk menggali lebih lanjut. Itu bukan反射 emosi.</p>
  <p>Pilihan 3 adalah interpretasi umum “tidak berjalan baik”, bukan mengembalikan perasaanつらい.</p>
  <p>Pilihan 4 menafsirkanつらい sebagai marah. Itu sudah menambahkan penilaian dari介護職.</p>
  <p>Pilihan 5 lebih berupa ringkasan isi pembicaraan tentang ayah, bukan pantulan perasaan.</p>
  <p>Jadi, respons yang paling tepat sebagai感情の反射 adalah “つらい気持ちなのですね”.</p>
</section>`],

  ['2013-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 育児休業制度は男性にも適用される</strong></p>
  <p>育児・介護休業法 berdasarkan prinsip bahwa pengasuhan anak dapat dilakukan oleh ayah maupun ibu. Karena itu,育児休業制度 berlaku juga untuk laki-laki.</p>
  <p>Pilihan 2 salah karena子の看護休暇 justru berlaku bagi pekerja yang mengasuh anak sebelum masuk sekolah dasar.</p>
  <p>Pilihan 3 salah karena menurut data, pekerjaan perempuan sering menurun setelah kelahiran anak pertama. Jadi tidak benar jika dikatakan tidak turun.</p>
  <p>Pilihan 4 salah karena dalam data saat itu, caregiver utama yang tinggal bersama paling banyak adalah usia 60-an, bukan 70-an.</p>
  <p>Pilihan 5 salah karena caregiver utama yang tinggal bersama paling banyak adalah pasangan本人, bukan pasangan anak.</p>
  <p>Jadi, pernyataan yang benar adalah育児休業 dapat diambil oleh laki-laki juga.</p>
</section>`],

  ['2013-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 65歳以上の人口比率が50％以上である</strong></p>
  <p><strong>限界集落</strong> adalah komunitas yang mengalami depopulasi dan penuaan sangat berat sehingga kehidupan sosial-ekonomi bersama menjadi sulit dipertahankan.</p>
  <p>Definisi umumnya adalah ketika penduduk berusia 65 tahun ke atas mencapai 50% atau lebih dari total penduduk.</p>
  <p>Pilihan 1, 14% usia 65 tahun ke atas, lebih berkaitan dengan高齢社会.</p>
  <p>Pilihan 2, 30%, belum menjadi definisi限界集落.</p>
  <p>Pilihan 4 dan 5 memakai usia 75 tahun ke atas, sehingga tidak sesuai dengan definisi umum限界集落.</p>
  <p>Jadi, jawaban yang benar adalah proporsi penduduk 65 tahun ke atas sebanyak 50% atau lebih.</p>
</section>`],

  ['2013-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 介護・子育てなどの家庭機能を支援する役割がある</strong></p>
  <p>社会保障 tidak hanya memberi uang atau layanan medis. Sistem ini juga mendukung fungsi keluarga, seperti介護, pengasuhan anak, kesehatan, dan kehidupan minimum.</p>
  <p>Pilihan 1 salah karena生活保護制度 dan福祉サービス termasuk bagian社会保障.</p>
  <p>Pilihan 2 salah karena社会保障 memiliki fungsi所得再分配, yaitu mengalihkan sumber daya dari yang mampu kepada yang membutuhkan melalui pajak dan premi.</p>
  <p>Pilihan 3 salah karena pada 2009, proporsi公費負担 dalam財源社会保障 tidak lebih dari 50%.</p>
  <p>Pilihan 4 salah karena perkembangan社会保障 justru mendukung stabilitas masyarakat dan ekonomi, misalnya dengan mengurangi kecemasan hidup.</p>
  <p>Jadi, peran yang tepat adalah mendukung fungsi keluarga seperti介護 dan子育て.</p>
</section>`],

  ['2013-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 国籍にかかわらず，要件を満たせば被保険者となる</strong></p>
  <p>国民年金 pada prinsipnya mencakup orang yang tinggal di Jepang dan memenuhi syarat usia, tanpa melihat kewarganegaraan.</p>
  <p>Pilihan 1 salah karena untuk orang yang bukan被用者, usia wajib国民年金 pada dasarnya 20 sampai sebelum 60 tahun, bukan sebelum 65 tahun.</p>
  <p>Pilihan 3 salah karena orang yang menjadi厚生年金被保険者 juga termasuk国民年金第2号被保険者.</p>
  <p>Pilihan 4 salah karena mahasiswa pun menjadi国民年金被保険者 jika berusia 20 tahun ke atas. Hanya saja ada制度学生納付特例 untuk penundaan pembayaran.</p>
  <p>Pilihan 5 salah karena pasangan yang ditanggung oleh厚生年金被保険者 dapat menjadi国民年金第3号被保険者.</p>
  <p>Jadi,国民年金 berlaku berdasarkan syarat, bukan berdasarkan kewarganegaraan saja.</p>
</section>`],

  ['2013-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 2006年改正で介護予防サービス（新予防給付）が創設された</strong></p>
  <p>Revisi介護保険法 yang berlaku tahun 2006 memperkenalkan介護予防サービス atau新予防給付. Tujuannya adalah mencegah kondisi ringan menjadi lebih berat.</p>
  <p>Pilihan 1 salah karena区分支給対象 berubah; setelah revisi 2006 ada区分 seperti要支援1・2 dan要介護1 sampai 5.</p>
  <p>Pilihan 2 salah karena地域密着型サービス ditunjuk dan diawasi oleh市町村, bukan都道府県.</p>
  <p>Pilihan 3 salah karena地域包括支援センター wajib memiliki職種 seperti保健師,社会福祉士, dan主任介護支援専門員, bukan身体障害者福祉司.</p>
  <p>Pilihan 4 salah karena介護予防マネジメント dilakukan oleh地域包括支援センター, bukan保健所.</p>
  <p>Jadi, pernyataan yang benar adalah lahirnya介護予防サービス melalui revisi 2006.</p>
</section>`],

  ['2013-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 都道府県</strong></p>
  <p><strong>介護保険審査会</strong> adalah lembaga yang menangani keberatan atau審査請求 terkait keputusan介護保険, misalnya要介護認定 atau保険給付.</p>
  <p>Lembaga ini didirikan di tingkat <strong>都道府県</strong>. Anggotanya diangkat oleh gubernur都道府県.</p>
  <p>Pilihan 1 dan 2,社会福祉協議会, bukan badan pendiri介護保険審査会.</p>
  <p>Pilihan 3 salah karena市町村 adalah pihak yang melakukan認定 dan berbagai keputusan介護保険, tetapi lembaga bandingnya berada di都道府県.</p>
  <p>Pilihan 5 salah karena bukan国 yang mendirikan langsung setiap介護保険審査会.</p>
  <p>Jadi,設置主体介護保険審査会 adalah都道府県.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 001-010.`);
