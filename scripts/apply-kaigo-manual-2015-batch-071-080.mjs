import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Depresi pada masa tua cenderung memiliki mood depresi yang lebih ringan dibanding depresi pada orang muda.</strong></p>
  <p>老年期うつ病 sering tidak tampak sebagai "sedih berat" yang jelas.</p>
  <p>Pada lansia, gejala fisik seperti pusing, konstipasi, nyeri bahu, keluhan tubuh, atau gejala mirip lupa dapat lebih menonjol.</p>
  <p>Karena itu, mood depresi dapat terlihat lebih ringan dibanding depresi pada orang muda.</p>
  <p>Pilihan 2 salah karena Alzheimer type dementia disertai perubahan organik otak, seperti atrofi otak.</p>
  <p>Pilihan 3 salah karena percobaan bunuh diri pada lansia lebih sering berakhir fatal dibanding orang muda.</p>
  <p>Pilihan 4 salah karena delirium lebih sering muncul atau memburuk malam hari.</p>
  <p>Pilihan 5 salah karena schizophrenia yang muncul pada usia tua sering berupa tipe delusi, bukan sedikit delusi.</p>
</section>`],
  ['2015-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Berduka dengan cukup dapat membantu melewati grief.</strong></p>
  <p>Setelah kehilangan orang dekat, keluarga yang ditinggalkan dapat mengalami悲嘆 atau grief.</p>
  <p>Grief dapat memengaruhi pikiran, emosi, tubuh, tidur, nafsu makan, dan kehidupan sosial.</p>
  <p>Menekan kesedihan atau memaksa cepat melupakan bukan cara yang baik.</p>
  <p>Kesempatan untuk menangis, bercerita, mengingat, dan menerima kehilangan secara bertahap dapat membantu proses pemulihan.</p>
  <p>Pilihan 1 salah karena dukungan sekitar sangat memengaruhi adaptasi setelah kehilangan.</p>
  <p>Pilihan 2 salah karena grief dapat memengaruhi kondisi fisik dan mental.</p>
  <p>Pilihan 3 salah karena proses grief berbeda pada setiap orang.</p>
  <p>Pilihan 5 salah karena dukungan psikologis untuk keluarga yang ditinggalkan termasuk bagian dari palliative care.</p>
</section>`],
  ['2015-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pusing.</strong></p>
  <p>Dehidrasi terjadi ketika cairan tubuh berkurang.</p>
  <p>Gejalanya dapat berupa mulut kering, bibir kering, urine berkurang, urine pekat, sakit kepala, lemas, mual, muntah, dan pusing.</p>
  <p>Pilihan 1 salah karena dehidrasi cenderung menyebabkan tachycardia atau denyut jantung cepat, bukan bradycardia.</p>
  <p>Pilihan 2 salah karena volume cairan tubuh berkurang sehingga tekanan darah dapat turun.</p>
  <p>Pilihan 3 salah karena turgor kulit menurun. Jika kulit dicubit, kembalinya menjadi lambat.</p>
  <p>Pilihan 5 salah karena saat cairan tubuh berkurang, berat badan cenderung turun, bukan naik.</p>
</section>`],
  ['2015-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Sacrum atau仙骨部.</strong></p>
  <p>褥瘡 terjadi pada bagian tubuh yang mendapat tekanan terus-menerus.</p>
  <p>Pada orang yang banyak berbaring telentang, tekanan besar sering terjadi di仙骨部.</p>
  <p>Karena banyak orang berbaring dalam posisi仰臥位, sacrum menjadi lokasi yang paling sering terkena pressure ulcer.</p>
  <p>Bagian lain seperti tumit, sekitar scapula, greater trochanter, dan siku juga termasuk area risiko.</p>
  <p>Namun jika ditanya lokasi dengan frekuensi paling tinggi secara umum, jawabannya adalah仙骨部.</p>
</section>`],
  ['2015-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Oral care efektif untuk mencegah aspiration pneumonia.</strong></p>
  <p>Aspiration pneumonia terjadi ketika makanan, air liur, atau bakteri dari mulut masuk ke saluran napas dan paru.</p>
  <p>Pada lansia, kemampuan menelan dan batuk dapat menurun, sehingga risiko aspirasi meningkat.</p>
  <p>Oral care mengurangi bakteri dalam rongga mulut, sehingga risiko pneumonia akibat aspirasi dapat berkurang.</p>
  <p>Pilihan 1 salah karena pada data 2011, pneumonia bukan penyebab kematian nomor 1 pada lansia Jepang.</p>
  <p>Pilihan 2 salah karena influenza dapat berkomplikasi menjadi pneumonia.</p>
  <p>Pilihan 3 salah karena gejala awal lansia tidak selalu demam tinggi; bisa hanya lemas, nafsu makan turun, batuk, dahak, atau perubahan kesadaran.</p>
  <p>Pilihan 4 salah karena pneumonia biasanya membuat respiratory rate meningkat, bukan menurun.</p>
</section>`],
  ['2015-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ada突進現象.</strong></p>
  <p>Parkinson disease memiliki gejala khas seperti tremor, rigidity, bradykinesia, postural instability, dan gangguan berjalan.</p>
  <p>突進現象 adalah fenomena ketika orang berjalan semakin cepat ke depan dan sulit berhenti, seperti terdorong.</p>
  <p>Ini termasuk gejala khas Parkinson.</p>
  <p>Pilihan 1 salah karena Parkinson paling sering muncul pada usia lanjut, terutama sekitar akhir 50-an sampai 60-an, bukan paling banyak usia 40-an.</p>
  <p>Pilihan 3 salah karena penyebab utamanya bukan kelainan otot, tetapi gangguan di otak terkait berkurangnya dopamin.</p>
  <p>Pilihan 4 salah karena demensia dapat menyertai Parkinson, terutama pada usia lanjut atau perjalanan penyakit tertentu.</p>
  <p>Pilihan 5 salah karena Parkinson umumnya tidak menyebabkan kematian dalam 5 tahun setelah onset; perjalanan penyakit biasanya lebih panjang.</p>
</section>`],
  ['2015-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung "orang itu tetap menjadi dirinya sendiri".</strong></p>
  <p>Person-centred care dikemukakan oleh Tom Kitwood.</p>
  <p>Dalam pendekatan ini, orang dengan demensia tidak dilihat hanya sebagai "pasien dengan gejala".</p>
  <p>Ia tetap dilihat sebagai pribadi dengan sejarah hidup, kebiasaan, perasaan, hubungan, dan martabat.</p>
  <p>Tujuannya adalah mendukung その人らしさ, yaitu kehidupan yang sesuai dengan diri orang tersebut.</p>
  <p>Pilihan 1 salah karena person-centred care bukan sekadar menghilangkan BPSD.</p>
  <p>Pilihan 2 salah karena bukan memperlakukan orang dengan demensia sebagai makhluk khusus yang hanya dilindungi, tetapi sebagai individu yang tetap memiliki kehidupan dan pilihan.</p>
  <p>Pilihan 3 salah karena pendekatan ini bukan membuat manual seragam, justru menolak perawatan yang terlalu seragam.</p>
  <p>Pilihan 5 salah karena ini bukan konsep pengobatan penyakit demensia itu sendiri.</p>
</section>`],
  ['2015-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gejala, perilaku, atau kesulitan komunikasi yang mengganggu kehidupan sehari-hari kadang muncul dan membutuhkan介護.</strong></p>
  <p>認知症高齢者の日常生活自立度 digunakan untuk menggambarkan tingkat kemandirian lansia dengan demensia.</p>
  <p>ランクIII berarti gejala atau perilaku yang mengganggu kehidupan sehari-hari dan kesulitan komunikasi muncul sehingga orang membutuhkan介護.</p>
  <p>Pilihan 1 lebih dekat denganランクII, yaitu masih bisa mandiri jika ada perhatian atau arahan.</p>
  <p>Pilihan 2 adalahランクM, yaitu ada gejala mental berat, BPSD berat, atau penyakit fisik serius yang memerlukan perawatan medis khusus.</p>
  <p>Pilihan 3 bukan klasifikasi demensia, tetapi lebih mirip kriteria日常生活自立度 untuk障害高齢者.</p>
  <p>Pilihan 5 juga bukanランクIII demensia; isinya menggambarkan orang dengan disabilitas tertentu tetapi kehidupan sehari-hari hampir mandiri dan bisa keluar sendiri.</p>
</section>`],
  ['2015-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Delirium sering memiliki perubahan gejala dalam satu hari.</strong></p>
  <p>Delirium berbeda dari demensia karena muncul akut dan gejalanya naik-turun.</p>
  <p>Pada delirium, kondisi dapat memburuk malam hari dan lebih membaik siang hari, atau berubah-ubah dalam satu hari.</p>
  <p>Ini disebut日内変動.</p>
  <p>Pilihan 1 salah karena delirium biasanya muncul cepat, dalam jam sampai beberapa hari, bukan perlahan.</p>
  <p>Pilihan 2 salah karena delirium bukan proses progresif pelan seperti banyak demensia; gejalanya akut dan fluktuatif.</p>
  <p>Pilihan 3 salah karena delirium sering disertai penurunan tingkat kesadaran atau gangguan perhatian.</p>
  <p>Pilihan 4 salah karena delirium dapat disertai halusinasi, terutama pada tipe hiperaktif.</p>
</section>`],
  ['2015-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Normal pressure hydrocephalus.</strong></p>
  <p>Normal pressure hydrocephalus adalah kondisi ketika cairan serebrospinal menumpuk di ventrikel otak dan menekan jaringan otak.</p>
  <p>Gejalanya dapat menyerupai demensia, disertai gangguan berjalan dan gangguan buang air kecil.</p>
  <p>Jika ditemukan dini, kondisi ini dapat membaik dengan operasi shunt untuk mengalirkan cairan berlebih.</p>
  <p>Creutzfeldt-Jakob disease adalah penyakit prion yang progresif dan sulit disembuhkan.</p>
  <p>Frontotemporal dementia disebabkan perubahan degeneratif terutama pada frontal dan temporal lobe.</p>
  <p>Vascular dementia dapat dicegah perburukannya dengan mengontrol faktor risiko, tetapi tidak termasuk contoh khas "dapat membaik" seperti normal pressure hydrocephalus.</p>
  <p>Lewy body dementia dapat dibantu dengan pengobatan gejala, tetapi bukan demensia yang membaik jelas dengan deteksi dini seperti NPH.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 071-080.`);
