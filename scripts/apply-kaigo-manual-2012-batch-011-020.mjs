import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 地域包括支援センター.</strong></p>
  <p>地域包括支援センター adalah pusat dukungan komprehensif untuk lansia di daerah. Di sana wajib ditempatkan主任介護支援専門員,保健師, dan社会福祉士.</p>
  <p>Pilihan 2 benar karena主任介護支援専門員 adalah salah satu職種 utama di地域包括支援センター.</p>
  <p>Pilihan 1福祉事務所, pilihan 3介護老人福祉施設, pilihan 4介護老人保健施設, dan pilihan 5訪問看護ステーション tidak memiliki kewajiban配置主任介護支援専門員 seperti地域包括支援センター.</p>
  <p>Ini sering keluar di ujian: 地域包括支援センター = 主任ケアマネ + 保健師 + 社会福祉士.</p>
</section>`],
  ['2012-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyatukan layanan福祉 tanpa membedakan jenis disabilitas.</strong></p>
  <p>障害者自立支援法 menyatukan layanan yang sebelumnya terpisah untuk身体障害,知的障害, dan精神障害.</p>
  <p>Pilihan 1 benar karena inti reformasi ini adalah福祉サービスの一元化 lintas jenis disabilitas.</p>
  <p>Pilihan 2 salah karena pada awalnya beban pengguna memakai konsep応益負担. Kemudian ditinjau menjadi応能負担.</p>
  <p>Pilihan 3 salah karena penyusunan障害福祉計画 adalah kewajiban市町村, bukan任意.</p>
  <p>Pilihan 4 salah karena就労支援 termasuk, misalnya就労移行支援 dan就労継続支援.</p>
  <p>Pilihan 5 salah karena jumlah item調査 untuk障害程度区分 dan要介護認定 tidak sama.</p>
  <p>Catatan: sejak 2013,障害者自立支援法 berubah menjadi障害者総合支援法.</p>
</section>`],
  ['2012-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk menggunakan生活介護, Cさん menerima障害程度区分認定.</strong></p>
  <p>Cさん berusia 35 tahun dan menjadi身体障害者 karena penyakit. Ia membutuhkan介護 dalam kehidupan sehari-hari dan disarankan menggunakan layanan障害者自立支援法.</p>
  <p>Pilihan 2 benar karena layanan生活介護 membutuhkan認定 terkait障害程度区分.</p>
  <p>Pilihan 1, 3, dan 4 salah karena自立支援プログラム adalah program untuk mendukung kemandirian rumah tangga生活保護, bukan layanan障害福祉 yang dimaksud kasus ini.</p>
  <p>Pilihan 5 salah karena untuk layanan障害者自立支援法 tidak memakai要介護認定 seperti介護保険.</p>
  <p>Jadi, jika kasusnya障害福祉 dan生活介護, ingat障害程度区分認定.</p>
</section>`],
  ['2012-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Melapor kepada penanggung jawab事業所 dan通報 ke市町村.</strong></p>
  <p>Kondisi Dさん menunjukkan kemungkinanネグレクト: makanan berserakan, seprai kotor, popok bocor, bau, dan anak tidak mau mendengar. Ini perlu ditangani sebagai dugaan高齢者虐待.</p>
  <p>Pilihan 5 benar karena bila menemukan lansia yang diduga mengalami虐待 oleh養護者, pihak terkait harus通報 ke市町村. Dalam pekerjaan,介護職 juga harus melapor ke責任者事業所.</p>
  <p>Pilihan 1 salah karena mengurangi訪問介護 justru bisa memperburuk kondisi Dさん.</p>
  <p>Pilihan 2 salah karena主治医 dapat diajak bekerja sama, tetapi jalur通報虐待 adalah市町村.</p>
  <p>Pilihan 3 salah karena守秘義務 tidak menghalangi通報虐待. Terus membujuk anak tanpa laporan tidak tepat.</p>
  <p>Pilihan 4 salah karena通報 pertama bukan ke polisi. 市町村 yang dapat melakukan立入調査 dan meminta bantuan polisi bila perlu.</p>
  <p>Jadi, dugaan高齢者虐待 harus ditangani melalui報告 internal dan通報市町村.</p>
</section>`],
  ['2012-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 病院 memiliki 20 tempat tidur atau lebih.</strong></p>
  <p>Dalam医療法, perbedaan病院 dan診療所 salah satunya ditentukan oleh jumlah tempat tidur untuk rawat inap.</p>
  <p>Pilihan 1 benar karena病院 adalah fasilitas yang dapat merawat inap 20 pasien atau lebih.</p>
  <p>Pilihan 2 salah karena療養病床 ditujukan untuk pasien yang membutuhkan療養 jangka panjang, bukan khusus usia 75 tahun ke atas.</p>
  <p>Pilihan 3 salah karena特定機能病院 adalah rumah sakit dengan kemampuan高度医療, bukan khusus penyakit infeksi tertentu.</p>
  <p>Pilihan 4 salah karena地域医療支援病院 tidak wajib satu di setiap市町村.</p>
  <p>Pilihan 5 salah karena無床診療所 adalah klinik tanpa tempat tidur rawat inap; tidak ditentukan seperti pilihan tersebut.</p>
  <p>Angka penting: 20床以上 = 病院.</p>
</section>`],
  ['2012-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 出産扶助 pada prinsipnya diberikan sebagai金銭給付.</strong></p>
  <p>生活保護 memiliki 8 jenis扶助. Cara pemberiannya ada yang金銭給付 dan ada yang現物給付.</p>
  <p>Pilihan 4 benar karena出産扶助 termasuk扶助 yang pada prinsipnya金銭給付.</p>
  <p>Pilihan 1 salah karena生活扶助 juga金銭給付, bukan現物給付.</p>
  <p>Pilihan 2 salah karena医療扶助 pada prinsipnya現物給付.</p>
  <p>Pilihan 3 salah karena介護扶助 juga現物給付.</p>
  <p>Pilihan 5 salah karena葬祭扶助 adalah金銭給付, bukan現物給付.</p>
  <p>Ringkasnya: 医療扶助 dan介護扶助 = 現物給付. Banyak扶助 lain seperti生活・教育・住宅・出産・生業・葬祭 = 金銭給付.</p>
</section>`],
  ['2012-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Semakin tinggi要介護度 dari 1 sampai 5, semakin panjang waktu介護 oleh caregiver utama yang tinggal bersama.</strong></p>
  <p>Secara logis, makin berat kebutuhan介護, makin banyak waktu yang diperlukan oleh keluarga atau caregiver yang tinggal bersama.</p>
  <p>Pilihan 4 benar karena sesuai kondisi介護 di Jepang berdasarkan survei tersebut.</p>
  <p>Pilihan 1 salah karena要介護者 lebih banyak perempuan, sejalan dengan usia harapan hidup perempuan yang lebih panjang.</p>
  <p>Pilihan 2 salah karena caregiver utama yang tinggal bersama paling banyak adalah配偶者, lalu anak, lalu pasangan anak.</p>
  <p>Pilihan 3 salah karena jumlah penghuni施設介護保険 paling banyak adalah介護老人福祉施設, bukan介護療養型医療施設.</p>
  <p>Pilihan 5 salah karena dalam居宅サービス, yang banyak digunakan bukan訪問入浴介護.</p>
  <p>Jadi, pilihan yang paling masuk akal dan sesuai data adalah hubungan antara要介護度 dan waktu介護.</p>
</section>`],
  ['2012-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護福祉士 menangani orang yang mengalami hambatan hidup sehari-hari karena disabilitas fisik atau mental.</strong></p>
  <p>社会福祉士及び介護福祉士法 mendefinisikan介護福祉士 sebagai profesi yang memberi介護 sesuai kondisi心身 kepada orang yang kesulitan menjalani日常生活 karena障害 fisik atau mental.</p>
  <p>Pilihan 4 benar karena sesuai definisi対象介護福祉士.</p>
  <p>Pilihan 1 salah karena revisi 2007 justru mengubah dari「入浴、排せつ、食事その他の介護」menjadi「心身の状況に応じた介護」.</p>
  <p>Pilihan 2 salah karena pendaftaran介護福祉士 bukan kepada都道府県知事, tetapi登録 sesuai ketentuan厚生労働省令.</p>
  <p>Pilihan 3 salah karena介護福祉士 juga melakukan指導 tentang介護 kepada要介護者 dan caregiver.</p>
  <p>Pilihan 5 salah karena tidak semua orang yang pernah mendapat刑事罰 selamanya tidak bisa menjadi介護福祉士. Ada ketentuan masa tertentu, misalnya setelah hukuman selesai dan dua tahun berlalu.</p>
  <p>Jadi, inti definisi介護福祉士 adalah介護 sesuai心身状態 dan juga指導介護.</p>
</section>`],
  ['2012-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan keinginan Eさん tentang layanan介護 ke depan.</strong></p>
  <p>Eさん khawatir akan membebani keluarga. Dalam menentukan支援, hal pertama yang penting adalah menghormati意思本人 dan mendengar harapannya.</p>
  <p>Pilihan 3 benar karena menanyakan要望 Eさん tentang介護サービス adalah dasar自立支援 dan意思尊重.</p>
  <p>Pilihan 1 salah karena layanan tidak boleh dipilih hanya oleh keluarga tanpa mendengar本人.</p>
  <p>Pilihan 2 salah karena menahan informasi dari Eさん menghambat自己決定.</p>
  <p>Pilihan 4 salah karena keputusan tidak boleh mengutamakan判断サービス提供責任者 secara sepihak.</p>
  <p>Pilihan 5 salah karena meskipun tidak ada keluhan formal, Eさん sudah menyampaikan不安. Itu tetap masalah yang perlu didengar.</p>
  <p>Jadi, dukungan dimulai dari mendengar本人, lalu menyesuaikan layanan bersama tim dan keluarga.</p>
</section>`],
  ['2012-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menanyakan alasan mengapa Fさん ingin dibantu makan oleh keluarga.</strong></p>
  <p>Fさん sebenarnya mungkin bisa dilatih makan mandiri dengan自助具, tetapi ia tetap ingin dibantu keluarga. Sebelum menjelaskan manfaat atau menawarkan alat,介護職 perlu memahami alasan keinginannya.</p>
  <p>Pilihan 4 benar karena mendengar alasan本人 adalah langkah pertama untuk dukungan yang menghormati意思.</p>
  <p>Pilihan 1 salah jika dilakukan duluan, karena bisa terdengar memaksa agar Fさん mandiri.</p>
  <p>Pilihan 2 salah karena memperkenalkan自助具 sebelum memahami alasan penolakan belum tepat.</p>
  <p>Pilihan 3 salah karena membicarakan kebutuhan latihan kepada keluarga sebelum memahami perasaan本人 dapat mengabaikan Fさん.</p>
  <p>Pilihan 5 salah karena menjelaskan支援計画 juga perlu setelah memahami希望本人.</p>
  <p>Prinsipnya: jika pengguna menolak usulan, jangan langsung membujuk. Tanya dulu alasannya.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 011-020.`);
