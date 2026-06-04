import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Merupakan penyakit prion.</strong></p>
  <p>Soal ini membahasクロイツフェルト・ヤコブ病 atau Creutzfeldt-Jakob disease.</p>
  <p><strong>Intinya:</strong> penyakit ini sangat langka, disebabkan kelainan protein prion, berkembang cepat, dan prognosisnya buruk.</p>
  <p><strong>Pilihan 1 salah.</strong> Prevalensinya bukan 1 dari 10.000, tetapi jauh lebih jarang, sekitar 1 dari 1.000.000.</p>
  <p><strong>Pilihan 2 benar.</strong> Creutzfeldt-Jakob disease termasukプリオン病, yaitu penyakit otak karena protein prion abnormal.</p>
  <p><strong>Pilihan 3 salah.</strong> Gejala認知症 pada penyakit ini umumnya berkembang cepat, bukan lambat seperti banyak認知症 degeneratif lain.</p>
  <p><strong>Pilihan 4 salah.</strong> Angka fatalitasnya tinggi dan belum ada terapi kuratif yang pasti.</p>
  <p><strong>Pilihan 5 salah.</strong> 不随意運動 dapat muncul, yaitu gerakan tubuh yang terjadi tanpa kehendak.</p>
  <p><strong>Kesimpulan:</strong> CJD = penyakit prion, langka, progresif cepat. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Banyak mengalami komplikasi pneumonia aspirasi.</strong></p>
  <p>Soal ini membahasレビー小体型認知症.</p>
  <p><strong>Intinya:</strong> Lewy body dementia dapat disertai gangguan gerak, fluktuasi kognitif, halusinasi visual, dan gangguan menelan, sehingga risiko誤嚥性肺炎 meningkat.</p>
  <p><strong>Pilihan 1 salah.</strong> Penyebabnya bukan脳梗塞, tetapi penyebaran protein abnormalレビー小体 di otak.</p>
  <p><strong>Pilihan 2 salah.</strong> Gejala awal tidak selalu memori. Dapat muncul depresi, gangguan gerak, halusinasi, atau fluktuasi kondisi.</p>
  <p><strong>Pilihan 3 salah.</strong> Kejang bukan ciri utamaレビー小体型認知症.</p>
  <p><strong>Pilihan 4 salah.</strong> Perubahan kepribadian lebih khas pada前頭側頭型認知症, bukan Lewy body sebagai ciri utama.</p>
  <p><strong>Pilihan 5 benar.</strong> Karena dapat terjadi嚥下障害 dan gangguan gerak, risiko誤嚥性肺炎 meningkat.</p>
  <p><strong>Kesimpulan:</strong> padaレビー小体型認知症, ingat risiko gangguan menelan dan誤嚥性肺炎. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Apakah obat resepnya berubah?”</strong></p>
  <p>Soal ini membahas perubahan kondisi Bさん setelah konsultasi ke rumah sakit karena insomnia.</p>
  <p><strong>Intinya:</strong> setelah kunjungan rumah sakit, Bさん menjadi mengantuk pagi hari, tersedak saat minum, dan berjalan sempoyongan. Ini bisa berkaitan dengan perubahan obat.</p>
  <p><strong>Pilihan 1 salah.</strong> Menyarankan berbaring siang hari dapat menurunkan aktivitas dan meningkatkan risiko廃用症候群. Tidak boleh diputuskan sendiri.</p>
  <p><strong>Pilihan 2 salah.</strong> Rehabilitasi perlu dibahas dengan職種 terkait, bukan langsung disarankan sebagai kesimpulan olehホームヘルパー.</p>
  <p><strong>Pilihan 3 salah.</strong> “Terjadi gangguan menelan” adalah diagnosis.ホームヘルパー tidak boleh mendiagnosis.</p>
  <p><strong>Pilihan 4 benar.</strong> Karena gejala muncul setelah受診,確認 apakah obat berubah adalah respons yang tepat dan aman.</p>
  <p><strong>Pilihan 5 salah.</strong> Mengatakan認知症進行 juga diagnosis/penilaian medis yang tidak boleh diputuskan olehホームヘルパー.</p>
  <p><strong>Kesimpulan:</strong> saat kondisi berubah setelah受診, cek perubahan obat dan laporkan/koordinasikan. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pemeriksaan CT kepala.</strong></p>
  <p>Soal ini menanyakan pemeriksaan yang berguna untuk diagnosis慢性硬膜下血腫 sebagai penyebab gejala mirip認知症.</p>
  <p><strong>Intinya:</strong>慢性硬膜下血腫 adalah penumpukan darah di bawah dura setelah benturan kepala, dan dapat terlihat dengan画像検査 seperti頭部CT.</p>
  <p><strong>Pilihan 1 salah.</strong> Tes darah tidak paling tepat untuk melihat hematoma di dalam kepala.</p>
  <p><strong>Pilihan 2 salah.</strong> 脳血流検査 melihat aliran darah otak, tetapi bukan pilihan utama untuk mendeteksi血腫.</p>
  <p><strong>Pilihan 3 benar.</strong> 頭部CT dapat melihat adanya血腫 dan sangat berguna untuk鑑別慢性硬膜下血腫.</p>
  <p><strong>Pilihan 4 salah.</strong> 脳波検査 berguna untuk aktivitas listrik otak, bukan mendeteksi血腫.</p>
  <p><strong>Pilihan 5 salah.</strong> 認知機能検査 menilai fungsi kognitif, tetapi tidak menunjukkan penyebab struktural seperti hematoma.</p>
  <p><strong>Kesimpulan:</strong> untuk mencurigai慢性硬膜下血腫, ingat頭部CT. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Ketika terdengar suara dari sekitar, makan terhenti begitu saja.</strong></p>
  <p>Soal ini membahas注意障害 yang menyertai認知症.</p>
  <p><strong>Intinya:</strong> perhatian dapat terganggu dalam bentuk sulit mempertahankan fokus, mudah teralihkan, sulit membagi perhatian, atau sulit mengalihkan perhatian.</p>
  <p><strong>Pilihan 1 benar.</strong> Jika suara sekitar membuat aktivitas makan berhenti, itu menunjukkan perhatian mudah teralihkan oleh stimulus sekitar, yaitu注意障害.</p>
  <p><strong>Pilihan 2 salah.</strong> Melakukan tindakan yang sama setiap hari lebih dekat ke kebiasaan atau perilaku berulang, bukan contoh utama注意障害.</p>
  <p><strong>Pilihan 3 salah.</strong> Sulit membuat rencana perjalanan lebih dekat ke gangguan fungsi eksekutif.</p>
  <p><strong>Pilihan 4 salah.</strong> Salah mengucapkan hal yang ingin dikatakan lebih berkaitan dengan gangguan bahasa.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak mengingat penjelasan staf lebih berkaitan dengan記憶障害.</p>
  <p><strong>Kesimpulan:</strong> perhatian yang mudah teralihkan oleh suara sekitar adalah注意障害. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengamati kondisi apakah ada rasa sakit atau penderitaan.</strong></p>
  <p>Soal ini membahas care untuk Cさん yang berada pada tahap akhir hayat dengan認知症 berat.</p>
  <p><strong>Intinya:</strong> jika本人 sulit menyampaikan keinginan,介護福祉職 harus mengamati ekspresi, napas, gerakan, dan tanda ketidaknyamanan.</p>
  <p><strong>Pilihan 1 salah.</strong> Memaksa membuat waktu離床 tidak tepat ketika kematian sangat dekat. Yang utama adalah posisi nyaman.</p>
  <p><strong>Pilihan 2 salah.</strong> Respons terhadap suara sudah sedikit, sehingga sulit menggali harapan melalui percakapan.</p>
  <p><strong>Pilihan 3 salah.</strong> 事前指示書 seharusnya dibuat sebelum本人 tidak mampu menyampaikan kehendak. Pada kondisi ini sudah sangat terlambat.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengamati apakah ada苦痛 adalah dukungan penting agar Cさん tetap nyaman.</p>
  <p><strong>Pilihan 5 salah.</strong> Karena誤嚥性肺炎 berulang dan経口摂取 sulit, menyiapkan makanan favorit untuk dimakan tidak tepat.</p>
  <p><strong>Kesimpulan:</strong> pada看取り, fokus介護 adalah kenyamanan dan pengamatan苦痛. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Terjadi melalui interaksi dengan berbagai lingkungan.</strong></p>
  <p>Soal ini membahas cara melihat障害 berdasarkan社会モデル dalamICF.</p>
  <p><strong>Intinya:</strong> dalamICF,障害 tidak hanya berasal dari tubuh seseorang. Hambatan muncul dari interaksi antara kondisi orang tersebut dan lingkungan.</p>
  <p><strong>Pilihan 1 salah.</strong> Melihat障害 sebagai masalah individu saja adalah cara pandang medis/individual, bukan社会モデル.</p>
  <p><strong>Pilihan 2 salah.</strong> Menganggap障害 langsung muncul dari penyakit atau cedera saja terlalu sempit.</p>
  <p><strong>Pilihan 3 benar.</strong> 社会モデル melihat障害 sebagai hasil interaksi dengan lingkungan fisik, sosial, sikap masyarakat, layanan, dan faktor lain.</p>
  <p><strong>Pilihan 4 salah.</strong> Tujuan “mengobati agar pulih” lebih dekat dengan model medis.</p>
  <p><strong>Pilihan 5 salah.</strong> Menekankan bantuan medis saja juga bukan inti社会モデル.</p>
  <p><strong>Kesimpulan:</strong> ICF melihat生活機能 sebagai hasil interaksi antara orang dan lingkungan. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Asal katanya berarti “membuat kembali menjadi sesuai/mampu”.</strong></p>
  <p>Soal ini membahasリハビリテーション.</p>
  <p><strong>Intinya:</strong> rehabilitation bukan hanya latihan fungsi tubuh. Maknanya luas, yaitu membantu seseorang kembali hidup sesuai martabat dan kemampuannya.</p>
  <p><strong>Pilihan 1 benar.</strong> Secara asal kata, re berarti “kembali” dan habilis berkaitan dengan “mampu/sesuai”. Jadi artinya membuat kembali menjadi sesuai atau mampu.</p>
  <p><strong>Pilihan 2 salah.</strong> ニィリエ dikenal denganノーマライゼーション, bukan definisi rehabilitation.</p>
  <p><strong>Pilihan 3 salah.</strong> Rehabilitation tidak terbatas pada medis. Ada医学的,職業的,社会的, dan教育的リハビリテーション.</p>
  <p><strong>Pilihan 4 salah.</strong> 自立生活運動 berkaitan dengan gagasan hidup mandiri dan hak orang dengan disabilitas, sejalan dengan konsep rehabilitation yang luas.</p>
  <p><strong>Pilihan 5 salah.</strong> 機能回復訓練 termasuk医学的リハビリテーション, bukan社会的リハビリテーション.</p>
  <p><strong>Kesimpulan:</strong> rehabilitation memiliki makna luas, bukan hanya latihan fisik. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Konvensi tentang Hak-Hak Penyandang Disabilitas.</strong></p>
  <p>Soal ini menanyakan sesuatu yang lahir dengan pemikiran “Nothing about us without us”.</p>
  <p><strong>Intinya:</strong> prinsip ini berarti kebijakan tentang penyandang disabilitas harus melibatkan penyandang disabilitas sendiri sejak proses pembuatan.</p>
  <p><strong>Pilihan 1 salah.</strong> 優生保護法 justru dikenal terkait pelanggaran hak, seperti sterilisasi paksa terhadap penyandang disabilitas.</p>
  <p><strong>Pilihan 2 salah.</strong> 国際障害者年 tahun 1981 penting untuk “partisipasi penuh dan kesetaraan”, tetapi bukan jawaban yang paling tepat untuk frasa ini.</p>
  <p><strong>Pilihan 3 salah.</strong> 知的障害者福祉法 adalah hukum nasional Jepang untuk福祉 penyandang disabilitas intelektual.</p>
  <p><strong>Pilihan 4 salah.</strong> 身体障害者福祉法 adalah hukum nasional Jepang untuk福祉 penyandang disabilitas fisik.</p>
  <p><strong>Pilihan 5 benar.</strong> 障害者の権利に関する条約 dibuat dengan partisipasi penyandang disabilitas dan mencerminkan prinsip “私たち抜きに私たちのことを決めるな”.</p>
  <p><strong>Kesimpulan:</strong> “Nothing about us without us” sangat terkait dengan Convention on the Rights of Persons with Disabilities. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Bagian tuberositas ischii atau坐骨結節部.</strong></p>
  <p>Soal ini membahas lokasi yang mudah terjadi褥瘡 pada Dさん dengan対麻痺 yang memakai kursi roda.</p>
  <p><strong>Intinya:</strong> pada pengguna kursi roda, tekanan lama terjadi di bagian tulang yang menumpu saat duduk, terutama坐骨結節部.</p>
  <p><strong>Pilihan 1 salah.</strong> Kepala bukan bagian utama yang mendapat tekanan saat duduk di kursi roda.</p>
  <p><strong>Pilihan 2 salah.</strong> Lengan atas bukan titik tumpu utama dalam posisi duduk.</p>
  <p><strong>Pilihan 3 salah.</strong> Punggung bisa mendapat tekanan, tetapi pada pengguna kursi roda dengan対麻痺, titik yang paling khas adalah bagian duduk.</p>
  <p><strong>Pilihan 4 salah.</strong> Perut bukan bagian penopang berat badan saat duduk.</p>
  <p><strong>Pilihan 5 benar.</strong> 坐骨結節部 adalah bagian tulang yang menekan permukaan kursi saat duduk, sehingga褥瘡 mudah terjadi.</p>
  <p><strong>Kesimpulan:</strong> pengguna kursi roda perlu memperhatikan pressure relief di坐骨結節部. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
]);

let updated = 0;
for (const question of questions) {
  const html = explanations.get(question.id);
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2021 batch 081-090.`);
