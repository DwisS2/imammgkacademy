import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 国民健康保険法 direvisi pada akhir 1950-an dan menjadi dasar皆保険制度</strong></p>
  <p>Jawaban yang tepat adalah pilihan 2. 国民健康保険法 direvisi besar pada tahun 1958. Revisi ini menjadi dasar sistem <strong>国民皆保険</strong>, yaitu sistem asuransi kesehatan yang mencakup semua warga.</p>
  <p>Pilihan 1 salah karena 国民年金法 bukan dibuat pada tahun 1950, melainkan tahun 1959. Sistem年金 untuk seluruh warga kemudian berjalan mulai 1961.</p>
  <p>Pilihan 3 salah karena 福祉6法 tidak mencakup 精神保健福祉法. 福祉6法 adalah 児童福祉法, 身体障害者福祉法, 生活保護法, 知的障害者福祉法, 老人福祉法, dan 母子及び寡婦福祉法.</p>
  <p>Pilihan 4 salah karena 老人保健法 dibuat pada tahun 1982, bukan awal 1970-an.</p>
  <p>Pilihan 5 salah karena 基礎年金制度 dibentuk melalui reformasi besar tahun 1985 dan mulai berjalan tahun 1986, bukan baru diciptakan pada 1990-an.</p>
  <p>Jadi, pernyataan yang benar tentang sejarah社会保障制度 adalah pilihan 2.</p>
</section>`],

  ['2014-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 国民の共同連帯の理念に基づくものである</strong></p>
  <p>介護保険法 didasarkan pada gagasan <strong>共同連帯</strong>, yaitu masyarakat bersama-sama menanggung dan mendukung kebutuhan介護.介護 tidak dianggap hanya tanggung jawab keluarga, tetapi ditopang oleh sistem sosial.</p>
  <p>Pilihan 1 salah karena sebelum介護保険 diberlakukan, Jepang sudah memiliki kebijakan dan制度 untuk lansia, seperti老人福祉法 dan老人保健法.</p>
  <p>Pilihan 2 salah karena介護保険 justru dibuat untuk mengurangi beban keluarga dan membuat介護 ditanggung oleh masyarakat luas.</p>
  <p>Pilihan 3 kurang tepat karena給付 dalam介護保険 tidak hanya介護給付 dan予防給付. Ada juga市町村特別給付 yang ditentukan oleh市町村.</p>
  <p>Pilihan 5 salah karena penyedia layanan介護 tidak dibatasi hanya社会福祉法人. Ada berbagai主体 seperti perusahaan, NPO, lembaga publik, dan lainnya.</p>
  <p>Jadi, inti介護保険法 adalah sistem yang berbasis <strong>solidaritas masyarakat</strong>.</p>
</section>`],

  ['2014-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 市町村は要介護認定の結果を被保険者に通知しなければならない</strong></p>
  <p>要介護認定 dilakukan oleh市町村. Setelah hasil認定 keluar,市町村 wajib memberitahukan hasil tersebut kepada被保険者 yang bersangkutan.</p>
  <p>Pilihan 1 salah karena対象要介護認定 tidak hanya orang berusia 65 tahun ke atas. Orang usia 40 sampai 64 tahun juga dapat menjadi対象 jika memiliki特定疾病.</p>
  <p>Pilihan 2 salah karena介護認定審査会 melaporkan hasil kepada市町村, bukan kepada都道府県.</p>
  <p>Pilihan 3 salah karena pembatalan要介護認定 dilakukan oleh市町村, bukan都道府県.</p>
  <p>Pilihan 4 salah karena standar pemeriksaan dan判定要介護認定 ditetapkan oleh negara, bukan masing-masing市町村.</p>
  <p>Jadi, pernyataan yang benar adalah市町村 harus memberi tahu hasil要介護認定 kepada被保険者.</p>
</section>`],

  ['2014-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 地域課題の発見や地域づくり・資源開発の機能がある</strong></p>
  <p><strong>地域ケア会議</strong> adalah forum untuk membahas dukungan bagi lansia dan memperkuat地域包括ケアシステム. Tujuannya bukan hanya menyelesaikan kasus individu, tetapi juga menemukan masalah地域.</p>
  <p>地域ケア会議 memiliki beberapa fungsi, seperti menyelesaikan masalah individu, membangun jaringan, menemukan課題地域, mengembangkan sumber daya地域, dan membentuk kebijakan.</p>
  <p>Pilihan 2 salah karena地域ケア会議 bukan lembaga yang wajib didirikan dan dijalankan oleh市町村社会福祉協議会.</p>
  <p>Pilihan 3 salah karena地域ケア会議 bukan lembaga evaluasi pihak ketiga untuk事業者介護サービス.</p>
  <p>Pilihan 4 salah karena keberatan terhadap要介護認定 ditangani oleh介護保険審査会, bukan地域ケア会議.</p>
  <p>Pilihan 5 salah karena pengguna介護サービス dan keluarga tidak selalu wajib ikut serta. Peserta disesuaikan dengan tujuan dan kasus.</p>
  <p>Jadi, fungsi yang benar dari地域ケア会議 adalah menemukan masalah地域 dan mengembangkan地域づくり serta資源.</p>
</section>`],

  ['2014-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 対象となる障害者の範囲に難病患者等が加えられた</strong></p>
  <p>Dalam 障害者総合支援法, cakupan対象 diperluas sehingga <strong>難病患者等</strong> juga termasuk. Ini adalah perubahan penting dari sistem sebelumnya.</p>
  <p>Pilihan 1 salah karena sumber dana tidak berubah dari pajak menjadi sistem asuransi sosial. Sejak masa障害者自立支援法, pembiayaan tetap berbasis pajak.</p>
  <p>Pilihan 3 salah karena perubahan beban pengguna justru dari応益負担 menuju応能負担. Artinya, beban lebih disesuaikan dengan kemampuan membayar.</p>
  <p>Pilihan 4 salah karena地域包括支援センター diatur dalam介護保険法, bukan dalam障害者総合支援法.</p>
  <p>Pilihan 5 salah karena重度訪問介護 untuk orang dengan disabilitas fisik berat sudah ada sejak障害者自立支援法. Pada障害者総合支援法, cakupan pengguna diperluas kepada sebagian orang dengan障害 intelektual berat dan障害 mental berat.</p>
  <p>Jadi, pernyataan yang benar adalah bahwa <strong>難病患者等 ditambahkan sebagai対象</strong>.</p>
</section>`],

  ['2014-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 医療機関の管理者は障害者虐待防止のため必要な措置を講ずる</strong></p>
  <p>障害者虐待防止法 mewajibkan berbagai pihak untuk mencegah虐待 terhadap penyandang disabilitas. Termasuk di antaranya, pengelola医療機関 harus mengambil tindakan yang diperlukan untuk mencegah虐待 terhadap pengguna障害者.</p>
  <p>Pilihan 1 salah karena jenis虐待 bukan hanya 3. Ada 5 jenis utama: 身体的虐待, 心理的虐待, 性的虐待, 経済的虐待, dan 放置・放棄.</p>
  <p>Pilihan 2 salah karena pusat yang wajib terkait penanganan虐待 adalah <strong>障害者虐待防止センター</strong>, bukan地域活動支援センター.</p>
  <p>Pilihan 3 salah karena通報 diterima oleh市町村の障害者虐待防止センター, kemudian ditangani sesuai situasi bersama bagian福祉,都道府県, atau polisi bila perlu. Bukan langsung oleh身体障害者更生相談所 atau知的障害者更生相談所 saja.</p>
  <p>Pilihan 4 salah karena虐待 oleh雇用主 juga termasuk対象 dalam障害者虐待防止法.</p>
  <p>Jadi, pernyataan yang benar adalah pilihan 5.</p>
</section>`],

  ['2014-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 特に用意しなくても年金等の収入でまかなうことができると思う</strong></p>
  <p>Soal ini menanyakan hasil survei内閣府 tahun 2011 tentang biaya perawatan lansia. Jawaban terbanyak adalah orang merasa biaya perawatan dapat ditanggung dari pendapatan seperti年金 tanpa persiapan khusus.</p>
  <p>Angka dalam penjelasan sumber menunjukkan pilihan ini sekitar 34,6%, paling besar dibanding pilihan lain.</p>
  <p>Pilihan 2, bantuan ekonomi dari anak, berada di bawahnya. Ini berarti cukup banyak orang masih membayangkan dukungan keluarga, tetapi bukan jawaban terbanyak.</p>
  <p>Pilihan 4, sudah menyiapkan tabungan yang cukup, juga ada, tetapi persentasenya lebih kecil.</p>
  <p>Pilihan 1 dan 5 tentang menjual atau menjaminkan aset juga bukan jawaban yang paling banyak.</p>
  <p>Jadi, berdasarkan survei tersebut, jawaban paling banyak adalah merasa dapat mencukupi dengan <strong>年金等の収入</strong>.</p>
</section>`],

  ['2014-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 介護福祉士の行う介護は「心身の状況に応じた介護」に改正された</strong></p>
  <p>Dalam 社会福祉士及び介護福祉士法, definisi介護 yang dilakukan介護福祉士 direvisi. Dulu dijelaskan sebagai bantuan seperti mandi,排せつ, makan, dan lainnya. Setelah revisi, ditekankan sebagai <strong>介護 sesuai kondisi fisik dan mental pengguna</strong>.</p>
  <p>Perubahan ini penting karena介護 bukan sekadar melakukan tindakan rutin, tetapi harus disesuaikan dengan状態 dan kebutuhan individu.</p>
  <p>Pilihan 1 salah karena tidak berarti社会福祉士 selalu dilarang melakukan pekerjaan介護福祉士. Dalam praktik, pekerjaan tertentu dapat dilakukan tergantung資格 dan posisi.</p>
  <p>Pilihan 2 salah karena kewajiban menjaga rahasia tetap berlaku meskipun介護福祉士 sudah berhenti dari pekerjaan.</p>
  <p>Pilihan 4 salah karena hukum menyebut orang yang kesulitan menjalani kehidupan sehari-hari karena障害 fisik atau mental, bukan karena alasan lingkungan saja.</p>
  <p>Pilihan 5 salah karena hukuman 1 tahun penjara atau denda 300.000 yen berlaku untuk pelanggaran秘密保持義務, bukan semua信用失墜行為.</p>
  <p>Jadi, jawaban yang tepat adalah definisi介護 berubah menjadi <strong>心身の状況に応じた介護</strong>.</p>
</section>`],

  ['2014-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 家族とゆっくり過ごせるように居室環境を整える</strong></p>
  <p>Dさん berada pada終末期 dan dokter memperkirakan waktu hidupnya sekitar satu minggu. Dさん sendiri ingin menghabiskan saat terakhir dengan tenang di fasilitas, dan keluarganya juga menginginkan hal yang sama.</p>
  <p>Dalam situasi seperti ini,介護職 perlu menghormati keinginan本人 dan keluarga. Dukungan yang paling tepat adalah menata kamar agar Dさん dan keluarga dapat menghabiskan waktu dengan tenang.</p>
  <p>Pilihan 1 tidak tepat karena menyalakan TV terus-menerus dapat mengganggu waktu berharga bersama keluarga.</p>
  <p>Pilihan 2 tidak sesuai karena Dさん sudah sulit duduk dan banyak berbaring di tempat tidur. Memaksa排泄 diポータブルトイレ dapat membebani tubuhnya.</p>
  <p>Pilihan 3 salah karena keluarga tidak menginginkan延命措置. Mendorong胃ろう tidak menghormati keinginan mereka.</p>
  <p>Pilihan 5 juga tidak tepat. Pada終末期, mengatakan “berjuanglah agar hidup lebih lama” dapat menjadi beban psikologis. Yang dibutuhkan adalah ketenangan dan penghormatan.</p>
  <p>Jadi, respons paling tepat adalah menciptakan lingkungan kamar agar keluarga dan Dさん dapat bersama dengan tenang.</p>
</section>`],

  ['2014-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 認知症高齢者では本人の生活の仕方や潜在する力を大切にする</strong></p>
  <p>Laporan “2015年の高齢者介護” menekankan perawatan yang mendukung <strong>尊厳</strong> lansia. Untuk認知症高齢者, dasarケア adalah menghormati cara hidup orang tersebut dan kemampuan yang masih dimilikinya.</p>
  <p>Orang dengan認知症 mungkin mengalami gangguan memori, tetapi perasaan, harga diri, dan keinginannya tetap penting. Karena itu,介護 harus mendukungその人らしさ, bukan hanya mengatur perilaku.</p>
  <p>Pilihan 1 salah karena身体的な自立 tidak boleh lebih diutamakan daripada martabat. Keduanya penting, tetapi dasarケア adalah尊厳の保持.</p>
  <p>Pilihan 2 salah karena tujuan dasar介護保険 bukan hanya mengurangi beban caregiver, melainkan mendukung kemandirian dengan dasar penghormatan martabat.</p>
  <p>Pilihan 3 salah karena saat masuk fasilitas, kebiasaan hidup sebelumnya tidak boleh langsung diubah demi efisiensi.介護 harus menyesuaikan dengan ritme dan個別性 pengguna.</p>
  <p>Pilihan 5 salah karena kualitas layanan tidak cukup diukur dengan skala standar saja. Perlu memperhatikan個別性 dan kehidupan orang tersebut.</p>
  <p>Jadi, jawaban yang tepat adalah pilihan 4: menghargai cara hidup dan kemampuan tersembunyi pengguna認知症.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 011-020.`);
