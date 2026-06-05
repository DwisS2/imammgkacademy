import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 慢性硬膜下血腫.</strong></p>
  <p>Cさん jatuh dan membentur後頭部. Awalnya tidak berubah, tetapi sekitar 4 minggu kemudian物忘れ cepat memburuk dan munculふらつき. Pola ini khas untuk perdarahan perlahan setelah cedera kepala.</p>
  <p>Pilihan 3 benar karena慢性硬膜下血腫 dapat muncul beberapa minggu setelah trauma kepala. Darah terkumpul perlahan di bawah硬膜 dan menekan otak, sehingga muncul gejala seperti認知症, sakit kepala, lemah, atau gait tidak stabil.</p>
  <p>Pilihan 1アルツハイマー型認知症 biasanya berkembang perlahan, bukan mendadak setelah jatuh.</p>
  <p>Pilihan 2血管性認知症 bisa mendadak, tetapi petunjuk kuat pada soal adalah benturan kepala dan gejala setelah beberapa minggu.</p>
  <p>Pilihan 4クロイツフェルト・ヤコブ病 sangat jarang dan berkembang cepat, tetapi tidak cocok dengan riwayat trauma kepala.</p>
  <p>Pilihan 5前頭側頭型認知症 sering menonjolkan perubahan perilaku dan kepribadian, bukan pola setelah benturan.</p>
  <p>Intinya: lansia jatuh, kepala terbentur, lalu beberapa minggu kemudian bingung atau goyah, pikirkan慢性硬膜下血腫 dan segera hubungi medis.</p>
</section>`],
  ['2012-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Perubahan kepribadian sejak awal.</strong></p>
  <p>Soal ini meminta gejala yang <strong>tidak tepat</strong> sebagai ciriレビー小体型認知症. Penyakit ini memiliki beberapa ciri khas yang sering keluar di ujian.</p>
  <p>Pilihan 3 tidak tepat karena perubahan kepribadian sejak awal lebih khas pada前頭側頭型認知症, bukanレビー小体型認知症.</p>
  <p>Pilihan 1 benar sebagai ciriレビー小体型認知症 karena dapat munculパーキンソン症状 seperti gerak lambat, kaku, dan mudah jatuh.</p>
  <p>Pilihan 2 benar karena幻視 yang jelas dan konkret, misalnya melihat orang atau hewan, merupakan ciri khas.</p>
  <p>Pilihan 4 benar karena gejala dapat naik turun dalam sehari, disebut日内変動 atau fluctuation.</p>
  <p>Pilihan 5 benar karena gangguan gerak dan keseimbangan membuat転倒しやすい.</p>
  <p>Tips: レビー小体型 = 幻視 jelas, parkinsonism, fluktuasi, mudah jatuh.</p>
</section>`],
  ['2012-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Terdiri dari pertanyaan tentang ingatan, orientasi, dan hitungan.</strong></p>
  <p>長谷川式認知症スケール adalah alat skrining untuk melihat kemungkinan penurunan fungsi kognitif. Ini bukan diagnosis final, tetapi membantu menilai kondisi kognitif.</p>
  <p>Pilihan 4 benar karena isinya mencakup記憶,見当識,計算, dan tugas kognitif lain.</p>
  <p>Pilihan 1 salah karena alat ini tidak menilaiIQ.</p>
  <p>Pilihan 2 salah karena bukan skala utama untukBPSD seperti gejala psikologis atau gangguan perilaku.</p>
  <p>Pilihan 3 salah karenaうつ状態 dinilai dengan alat lain, bukan tujuan utama長谷川式.</p>
  <p>Pilihan 5 salah karena skor tinggi berarti fungsi kognitif lebih baik. Skor rendah menunjukkan kemungkinan penurunan.</p>
  <p>Jadi, pahami sebagai tes sederhana untuk orientasi, memori, dan perhitungan, bukan penilaian semua aspek mental.</p>
</section>`],
  ['2012-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Membuat kesempatan ikut pekerjaan rumah dan menemukan peran.</strong></p>
  <p>Dさん kehilangan suami, mengalami物忘れ, kadang sedih karena suami meninggal, kadang mencari suami. Saat masukグループホーム, ia perlu merasa aman dan tetap punya役割.</p>
  <p>Pilihan 5 benar karena ikut家事 dan memiliki peran membantu Dさん merasa berguna, menjaga kemampuan, dan membangun生活 yang akrab di tempat baru.</p>
  <p>Pilihan 1 kurang tepat karena meminta anak sering datang bisa menjadi beban dan tidak selalu realistis karena anak tinggal jauh.</p>
  <p>Pilihan 2 salah karena位牌 atau仏壇 bisa menjadi benda penting yang menghubungkan Dさん dengan suami dan kehidupan lamanya. Jangan langsung disingkirkan.</p>
  <p>Pilihan 3 salah karena selalu diawasi dapat membuat Dさん tertekan dan menghilangkan kemandirian.見守り perlu sesuai risiko.</p>
  <p>Pilihan 4 salah karena penataan家具 harus memprioritaskan kenyamanan, keamanan, danなじみ, bukan hanya kemudahan membersihkan.</p>
  <p>Intinya:認知症ケア menghargai生活歴, benda bermakna, dan peran yang membuat orang merasa dirinya tetap berharga.</p>
</section>`],
  ['2012-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. もの盗られ妄想.</strong></p>
  <p>Pada tahap awalアルツハイマー型認知症,記憶障害 sering menonjol. Orang dapat lupa menaruh barang, lalu mengira barangnya dicuri.</p>
  <p>Pilihan 1 benar karenaもの盗られ妄想 sering muncul akibat lupa tempat menyimpan barang dan rasa tidak aman.</p>
  <p>Pilihan 2幻視 lebih khas padaレビー小体型認知症.</p>
  <p>Pilihan 3反社会的な行動 lebih mengarah pada前頭側頭型認知症 yang menonjolkan perubahan perilaku dan kontrol sosial.</p>
  <p>Pilihan 4けいれん発作 bukan gejala awal khasアルツハイマー型認知症.</p>
  <p>Pilihan 5めまい juga bukan gejala awal khas.</p>
  <p>Jadi, untukアルツハイマー awal, ingat: lupa baru terjadi, kehilangan barang, bertanya berulang, dan kadangもの盗られ妄想.</p>
</section>`],
  ['2012-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendorong成年後見制度 dan mencegah kerugian konsumen.</strong></p>
  <p>地域包括支援センター adalah pusat相談 untuk lansia di daerah. Tugasnya mencakup総合相談,権利擁護,介護予防, dan支援 untukケアマネジメント.</p>
  <p>Pilihan 4 benar karena権利擁護 termasuk mendukung成年後見制度 dan mencegah消費者被害, misalnya penipuan atau kontrak merugikan.</p>
  <p>Pilihan 1 kurang tepat karena支援困難事例 tidak selalu “ditangani langsung” menggantikan介護支援専門員. Pusat ini memberi dukungan, koordinasi, dan助言.</p>
  <p>Pilihan 2 salah karena職員配置 wajib adalah保健師等,社会福祉士,主任介護支援専門員, bukan精神保健福祉士.</p>
  <p>Pilihan 3 lebih menggambarkan地域活動支援センター atau kegiatan layanan lain, bukan fungsi utama地域包括支援センター.</p>
  <p>Pilihan 5 salah karena tidak boleh memasukkan orang ke施設 hanya karena permintaan tetangga, apalagi tanpa prosedur hukum dan asesmen.</p>
  <p>Intinya:地域包括支援センター melindungi hak lansia dan menghubungkan dukungan daerah, bukan memaksa tindakan sepihak.</p>
</section>`],
  ['2012-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dengan右片麻痺, memakai福祉用具 untuk memasak adalah「活動」.</strong></p>
  <p>DalamICF,「心身機能・身体構造」adalah fungsi dan struktur tubuh,「活動」adalah melakukan tindakan, dan「参加」adalah terlibat dalam kehidupan sosial.</p>
  <p>Pilihan 2 benar karena memasak adalah kegiatan sehari-hari yang dilakukan seseorang. Walaupun memakai福祉用具, itu tetap termasuk活動.</p>
  <p>Pilihan 1 salah karena berjalan dengan義足 adalah活動, bukan参加.</p>
  <p>Pilihan 3 salah karena tidak ikutゲートボール大会 adalah制約 pada参加, bukan活動制限.</p>
  <p>Pilihan 4 salah karena tidak bisa調理 atau掃除 adalah活動制限, bukan参加制約.</p>
  <p>Pilihan 5 salah karena ditolak menghadiri結婚式 karena盲導犬 adalah参加制約, bukan活動制限.</p>
  <p>Tips: melakukan tugas =活動. Ikut peran sosial/acara masyarakat =参加.</p>
</section>`],
  ['2012-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Salah satu理念 yang menopang障害者基本計画.</strong></p>
  <p>ノーマライゼーション adalah gagasan bahwa orang dengan障害 seharusnya dapat hidup dalam masyarakat dengan pola kehidupan yang senormal mungkin, bukan dipisahkan dari masyarakat.</p>
  <p>Pilihan 5 benar karenaノーマライゼーション menjadi salah satu理念 penting dalam kebijakan障害者, termasuk障害者基本計画.</p>
  <p>Pilihan 1 salah karenaノーマライゼーション justru mendorong kehidupan di地域 dan mengurangi ketergantungan pada施設 besar.</p>
  <p>Pilihan 2 salah karena konsep ini pertama kali dikembangkan di Denmark olehバンク-ミケルセン, lalu diperluas olehニィリエ dari Swedia.</p>
  <p>Pilihan 3 kurang tepat karena pengaruh kuat pada kebijakan Jepang lebih tampak setelah periode berikutnya, bukan terutama昭和40年代.</p>
  <p>Pilihan 4 salah karena統合教育 berkaitan dengan pendidikan inklusif/integrasi pendidikan, bukan arti langsungノーマライゼーション.</p>
  <p>Intinya:ノーマライゼーション = hidup biasa di masyarakat, dengan kesempatan dan hak yang sama.</p>
</section>`],
  ['2012-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 片麻痺.</strong></p>
  <p>Eさん memakai筆談 untuk komunikasi, memakaiT字杖 di tangan kanan saat berjalan, dan memakai短下肢装具 pada kaki kiri. Pola alat bantu ini menunjukkan kelemahan satu sisi tubuh.</p>
  <p>Pilihan 3 benar karena杖 biasanya dipegang pada sisi sehat. Jika杖 di tangan kanan dan装具 di kaki kiri, kemungkinan sisi kiri mengalami麻痺, yaitu片麻痺.</p>
  <p>Pilihan 1失語 bisa menjelaskan筆談, tetapi soal menanyakan kondisi障害 saat ini secara paling tepat berdasarkan keseluruhan petunjuk, termasuk杖 dan装具.</p>
  <p>Pilihan 2記憶障害 tidak ditunjukkan dalam soal.</p>
  <p>Pilihan 4失調 adalah gangguan koordinasi gerak, tetapi penggunaan短下肢装具 dan杖 lebih mengarah ke麻痺.</p>
  <p>Pilihan 5大腿の切断 tidak sesuai karena ia memakai短下肢装具, bukan義足 untuk amputasi paha.</p>
  <p>Jadi, cara melihatnya:杖 di sisi sehat,装具 di sisi lemah, berarti ada片麻痺.</p>
</section>`],
  ['2012-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 大腸がん dapat membutuhkan消化管ストーマ.</strong></p>
  <p>内部障害 adalah gangguan pada organ dalam seperti jantung, ginjal, pernapasan, kandung kemih/usus, imun, hati, dan lain-lain. Setiap penyakit punya alat atau terapi yang berbeda.</p>
  <p>Pilihan 3 benar karena pada大腸がん, tergantung lokasi dan operasi, pasien dapat membutuhkan消化管ストーマ seperti colostomy.</p>
  <p>Pilihan 1 salah karena慢性閉塞性肺疾患 berkaitan dengan gangguan pernapasan. Terapi yang mungkin adalah在宅酸素療法, bukan透析療法.</p>
  <p>Pilihan 2 salah karena慢性腎不全 dapat membutuhkan透析療法, bukan在宅酸素療法 sebagai terapi utama.</p>
  <p>Pilihan 4 salah karenaHIV disease berkaitan dengan免疫機能障害, bukan尿路ストーマ.</p>
  <p>Pilihan 5 salah karena肝硬変 berkaitan dengan gangguan hati, bukan pemasangan埋込式心臓ペースメーカー.</p>
  <p>Intinya: cocokkan organ dan terapinya: paru = oksigen, ginjal = dialisis, usus = stoma pencernaan, jantung tertentu = pacemaker.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 081-090.`);
