import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ナショナル・ミニマム adalah standar minimum kehidupan yang dijamin negara.</strong></p>
  <p>Soal ini menanyakan istilah dasar dalam社会福祉. Setiap istilah punya arti khusus, jadi jangan tertukar dengan istilah lain.</p>
  <p>Pilihan 2 benar karenaナショナル・ミニマム berarti tingkat kehidupan minimum yang dijamin oleh negara melalui社会保障 dan kebijakan publik.</p>
  <p>Pilihan 1 salah karenaノーマライゼーション bukan melatih orang agar hidup tanpa bantuan. Artinya, orang dengan障害 atau lansia dapat hidup dalam masyarakat dengan pola hidup senormal mungkin.</p>
  <p>Pilihan 3 salah karena menghilangkan penghalang fisik adalahバリアフリー, bukanリハビリテーション.</p>
  <p>Pilihan 4 salah karena仕事と生活のバランス adalahワーク・ライフ・バランス. ワーク・シェアリング berarti membagi pekerjaan/jam kerja agar kesempatan kerja tersebar.</p>
  <p>Pilihan 5 salah karenaジェンダー adalah peran atau perbedaan sosial-budaya berdasarkan jenis kelamin, bukan perbedaan biologis. Perbedaan biologis disebut sex.</p>
  <p>Intinya: hafalkan istilah kunci, karena banyak pilihan terlihat mirip tetapi konsepnya berbeda.</p>
</section>`],
  ['2011-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 顕在的ニーズ adalah kebutuhan yang disadari oleh orangnya sendiri.</strong></p>
  <p>ニーズ dalam社会福祉 berarti kebutuhan yang perlu dipenuhi agar seseorang dapat hidup lebih baik. Kebutuhan bisa terlihat jelas atau masih tersembunyi.</p>
  <p>Pilihan 4 benar karena顕在的ニーズ adalah kebutuhan yang sudah disadari atau dinyatakan oleh本人.</p>
  <p>Pilihan 1 salah karena福祉ニーズ tidak hanya dipenuhi oleh layanan publik. Bisa juga dipenuhi keluarga, masyarakat, swasta, atau dukungan informal.</p>
  <p>Pilihan 2 salah karena貨幣的ニーズ dipenuhi dengan uang atau tunjangan uang, bukan layanan seperti介護 atau保育.</p>
  <p>Pilihan 3 salah karena非貨幣的ニーズ dipenuhi dengan layanan atau barang, bukan pemberian uang生活保護.</p>
  <p>Pilihan 5 salah karena潜在的ニーズ adalah kebutuhan yang belum disadari atau belum tampak jelas, bukan yang sudah jelas.</p>
  <p>Tips: 顕在 = sudah tampak/disadari. 潜在 = masih tersembunyi.</p>
</section>`],
  ['2011-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penerima生活保護 cenderung meningkat sejak平成8年度.</strong></p>
  <p>Soal ini memakai konteks statistik dan制度 pada masa soal dibuat. Jawaban yang benar mengikuti kondisi saat ujian 2011.</p>
  <p>Pilihan 3 benar karena setelah平成8年度, jumlah penerima生活保護 menunjukkan kecenderungan meningkat.</p>
  <p>Pilihan 1 salah karenaホームレス adalah orang yang menjadikan taman kota, sungai, jalan, stasiun, dan tempat umum lain sebagai tempat hidup sehari-hari.</p>
  <p>Pilihan 2 salah karenaワーキングプア adalah orang yang bekerja tetapi tetap berada dalam kondisi miskin atau pendapatannya rendah.</p>
  <p>Pilihan 4 salah karena老齢加算 yang dihapus tidak dipulihkan kembali pada平成21年度.</p>
  <p>Pilihan 5 salah karena実施機関生活保護 adalah福祉事務所, bukan市町村社会福祉協議会.</p>
  <p>Intinya:ホームレス danワーキングプア sering ditukar dalam pilihan. Bedakan tempat tinggal dan kondisi kerja-pendapatan.</p>
</section>`],
  ['2011-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. GHQの「社会救済に関する覚書」 menunjukkan prinsip seperti無差別平等.</strong></p>
  <p>Sejarah社会福祉 Jepang sering menguji urutan aturan dan prinsip dasarnya. Setelah perang, GHQ memberi pengaruh besar pada prinsip bantuan publik.</p>
  <p>Pilihan 4 benar karena「社会救済に関する覚書」 tahun昭和21 menunjukkan prinsip seperti無差別平等,公私分離, dan国家責任.</p>
  <p>Pilihan 1 salah karena恤救規則 pada明治7 masih kuat dengan sifat救貧 terbatas dan bukan sistem modern berdasarkan国家責任.</p>
  <p>Pilihan 2 salah karena asal民生委員制度 lebih berkaitan dengan方面委員制度, bukan婦人相談員 di泉橋慈善病院.</p>
  <p>Pilihan 3 salah karena救護法 belum memuat prinsip生存権 seperti dalam日本国憲法第25条.</p>
  <p>Pilihan 5 salah karena「人間裁判」 adalah朝日訴訟, bukan堀木訴訟.</p>
  <p>Tips: 人間裁判 = 朝日訴訟. GHQ覚書 = 無差別平等など.</p>
</section>`],
  ['2011-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pelaksana adalah都道府県社会福祉協議会 atau指定都市社会福祉協議会.</strong></p>
  <p>日常生活自立支援事業 membantu orang yang kemampuan判断 sedikit menurun tetapi masih bisa membuat kontrak, misalnya dalam penggunaan layanan福祉, uang harian, atau penyimpanan dokumen penting.</p>
  <p>Pilihan 5 benar karena実施主体 adalah都道府県社会福祉協議会 atau指定都市社会福祉協議会.</p>
  <p>Pilihan 1 salah karena生活支援員 tidak dipilih oleh家庭裁判所. Itu berbeda dari成年後見制度.</p>
  <p>Pilihan 2 salah karena市町村長が家庭裁判所へ申立て berkaitan dengan成年後見制度, bukan日常生活自立支援事業.</p>
  <p>Pilihan 3 salah karena layanan ini berbasis契約. Jika本人 tidak mampu memahami isi kontrak, tidak dapat dipakai hanya dengan kontrak keluarga.</p>
  <p>Pilihan 4 salah karena生活支援員 tidak menggantikan本人 untuk処分財産 atau契約 besar. Ia membantu prosedur sehari-hari.</p>
  <p>Intinya:日常生活自立支援事業 = bantuan ringan berbasis kontrak; 成年後見 = perlindungan hukum lewat家庭裁判所.</p>
</section>`],
  ['2011-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Beban pengguna membantu pembagian sumber daya terbatas dan keadilan sosial.</strong></p>
  <p>利用者負担 berarti pengguna ikut menanggung sebagian biaya layanan. Tujuannya bukan hanya soal uang, tetapi juga keadilan dan keberlanjutan sistem.</p>
  <p>Pilihan 2 benar karena利用者負担 dapat membantu pemakaian sumber daya yang terbatas secara efisien dan menjaga社会的公正.</p>
  <p>Pilihan 1 salah karena漏給 berarti orang yang seharusnya menerima layanan tetapi tidak menerima.利用者負担 bukan terutama untuk mencegah漏給.</p>
  <p>Pilihan 3 salah karena応能負担 berarti jumlah beban berdasarkan kemampuan membayar, misalnya pendapatan.</p>
  <p>Pilihan 4 salah karena応益負担 berarti jumlah beban berdasarkan manfaat atau layanan yang digunakan.</p>
  <p>Pilihan 5 salah karena措置制度 dalam児童福祉法 bukan prinsip応益負担.</p>
  <p>Tips mudah: 応能 = sesuai kemampuan bayar. 応益 = sesuai manfaat/layanan yang dipakai.</p>
</section>`],
  ['2011-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Keikutsertaan加入者国民年金 dalam国民年金基金 bersifat任意.</strong></p>
  <p>国民年金 adalah sistem pensiun dasar. 国民年金基金 adalah tambahan untuk sebagian orang, sehingga tidak wajib bagi semua加入者.</p>
  <p>Pilihan 1 benar karena国民年金基金への加入 bersifat sukarela.</p>
  <p>Pilihan 2 salah karena障害基礎年金 untuk障害 sebelum usia 20 tidak mensyaratkan sudah ikut国民年金 sebelum 20 tahun.</p>
  <p>Pilihan 3 tidak tepat karena orang di bawah20 tahun pada dasarnya belum menjadi target wajib国民年金. Ini bukan “任意加入” umum seperti pilihan menyatakan.</p>
  <p>Pilihan 4 salah karena mahasiswa usia20歳以上 juga wajib ikut国民年金, walaupun ada制度 seperti学生納付特例.</p>
  <p>Pilihan 5 salah karena orang yang ikut厚生年金 juga sekaligus menjadi加入者国民年金 sebagai第2号被保険者.</p>
  <p>Intinya: 20 sampai 59 tahun wajib国民年金; karyawan厚生年金 tetap termasuk国民年金.</p>
</section>`],
  ['2011-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 雇用保険 adalah sistem yang dikelola pemerintah.</strong></p>
  <p>雇用保険 memberi dukungan ketika kehilangan pekerjaan, cuti育児・介護, atau perlu pelatihan kerja. Ini adalah制度 publik.</p>
  <p>Pilihan 1 benar karena雇用保険は政府が管掌する制度.</p>
  <p>Pilihan 2 salah karena ada pengecualian atau syarat tertentu; tidak semua事業 tanpa melihat業種 dan雇用者数 otomatis sama.</p>
  <p>Pilihan 3 salah karena保険料 ditanggung oleh事業主 dan労働者, bukan seluruhnya oleh事業主.</p>
  <p>Pilihan 4 salah karena休業 untuk merawat keluarga dapat menjadi対象 dalam介護休業給付 sesuai syarat.</p>
  <p>Pilihan 5 salah karena usia60歳以上 tidak otomatis keluar dari semua給付. Ada給付 untuk pekerja usia lanjut dalam sistem雇用保険.</p>
  <p>Jadi,雇用保険 bukan hanya失業手当, tetapi juga mendukung kelanjutan kerja dan cuti tertentu.</p>
</section>`],
  ['2011-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生産年齢人口 adalah penduduk usia 15 sampai 64 tahun.</strong></p>
  <p>Soal ini menanyakan istilah statistik penduduk. Angka usia harus diingat dengan tepat.</p>
  <p>Pilihan 2 benar karena生産年齢人口 adalah usia15〜64歳.</p>
  <p>Pilihan 1 salah karena合計特殊出生率 adalah jumlah rata-rata anak yang akan dilahirkan seorang perempuan selama hidupnya berdasarkan angka kelahiran menurut usia, bukan hanya perempuan yang sudah menikah.</p>
  <p>Pilihan 3 salah karena pada平成21年, wilayah dengan割合老年人口 tertinggi bukan沖縄県. Okinawa justru dikenal relatif muda.</p>
  <p>Pilihan 4 salah karena団塊の世代 adalah generasi lahir sekitar昭和22〜24年, bukan昭和25〜30年.</p>
  <p>Pilihan 5 salah karena国民負担率 Jepang saat itu tidak termasuk sangat tinggi dibanding negara maju utama tertentu di Eropa.</p>
  <p>Tips: 年少人口 = 0〜14, 生産年齢人口 = 15〜64, 老年人口 = 65以上.</p>
</section>`],
  ['2011-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dalam虐待 oleh keluarga, 身体的虐待 paling banyak.</strong></p>
  <p>Soal ini memakai data survei pada masa soal dibuat. Dalam memahami高齢者虐待, jenis虐待 dan pelaku dari keluarga sering diuji.</p>
  <p>Pilihan 1 benar karena menurut調査結果 saat itu,虐待 oleh keluarga terhadap lansia paling banyak adalah身体的虐待.</p>
  <p>Pilihan 2 salah karena hubungan pelaku yang banyak bukan urutan “suami, anak laki-laki, anak perempuan”. Dalam banyak data,息子 sering sangat menonjol.</p>
  <p>Pilihan 3 salah karena地域包括支援センター punya peran相談 dan支援 keluarga, tetapi pernyataan “harus melaksanakan家族介護者支援事業” terlalu spesifik sebagai kewajiban.</p>
  <p>Pilihan 4 salah karena継続的モニタリング dalam居宅介護支援 dilakukan oleh介護支援専門員, bukan keluarga介護者.</p>
  <p>Pilihan 5 salah karena proporsi男性介護者 tidak menurun dari平成16 ke平成19; kecenderungannya meningkat.</p>
  <p>Intinya: keluarga介護者 juga perlu didukung, karena beban介護 dapat berkaitan dengan虐待 dan kesehatan keluarga.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 001-010.`);
