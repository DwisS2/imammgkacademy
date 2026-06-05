import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-061': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 腹圧性尿失禁は女性に多い。</strong></p>
  <p>Soal ini membahas gangguan buang air kecil pada lansia.</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>腹圧性尿失禁</strong> atau stress urinary incontinence lebih sering pada perempuan. Urine keluar saat batuk, tertawa, atau mengangkat benda karena tekanan perut meningkat.</p>
  <p>Pilihan 2 salah karena obat-obatan cukup sering menyebabkan gangguan buang air kecil, misalnya obat dengan efek antikolinergik atau obat tertentu yang memengaruhi kandung kemih.</p>
  <p>Pilihan 3 salah karena pada pria, hambatan saluran kemih cukup sering terjadi, terutama karena pembesaran prostat.</p>
  <p>Pilihan 4 salah karena sistitis biasanya menyebabkan nyeri saat BAK, sering BAK, dan rasa tidak tuntas. Menggigil hebat lebih mengarah ke infeksi yang lebih berat seperti pielonefritis.</p>
  <p>Pilihan 5 salah karena gangguan karena kanker prostat tidak dapat dikatakan menurun sebagai pernyataan umum.</p>
  <p>Jadi,腹圧性尿失禁 banyak terjadi pada perempuan.</p>
</section>`,

  '2010-062': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 活気がなくなる。</strong></p>
  <p>Soal ini menanyakan gejala khas hipotiroidisme atau <strong>甲状腺機能低下症</strong>.</p>
  <p>Jika hormon tiroid rendah, metabolisme tubuh melambat. Akibatnya orang menjadi lelah, kurang semangat, mengantuk, merasa dingin, berat badan naik, dan gerak menjadi lambat.</p>
  <p><strong>Pilihan 2 benar</strong> karena kehilangan energi atau活気がなくなる adalah gejala khas.</p>
  <p>Pilihan 1, berkeringat malam, lebih cocok dengan kondisi metabolisme meningkat atau penyakit lain, bukan hipotiroidisme.</p>
  <p>Pilihan 3, berdebar, lebih khas hipertiroidisme.</p>
  <p>Pilihan 4, sulit tidur, juga lebih sering pada hipertiroidisme atau kondisi kecemasan.</p>
  <p>Pilihan 5 salah karena hipotiroidisme cenderung menyebabkan berat badan naik, bukan turun.</p>
  <p>Jadi, hipotiroidisme membuat tubuh “melambat” dan kurang bertenaga.</p>
</section>`,

  '2010-063': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ノロウイルス感染症患者の嘔吐物は、塩素系消毒剤で消毒する。</strong></p>
  <p>Soal ini membahas pencegahan penyebaran infeksi di rumah sakit atau fasilitas.</p>
  <p><strong>Pilihan 2 benar</strong> karena muntahan pasien norovirus harus ditangani dengan hati-hati dan didisinfeksi menggunakan disinfektan berbasis klorin, seperti sodium hypochlorite.</p>
  <p>Pilihan 1 kurang tepat karena untuk MRSA, fokus utama adalah kebersihan tangan, sarung tangan/apron sesuai kontak, dan pencegahan kontak. Mengganti alas kaki di kamar bukan prinsip utama.</p>
  <p>Pilihan 3 salah karena infeksi mikobakteri non-tuberkulosis biasanya tidak memerlukan ruang tekanan negatif seperti tuberkulosis paru menular.</p>
  <p>Pilihan 4 salah karena pasien influenza biasanya memakai masker bedah untuk mencegah droplet. N95 terutama digunakan petugas dalam kondisi tertentu, bukan dipakaikan kepada pasien secara umum.</p>
  <p>Pilihan 5 salah karena scabies berkerak atau角化型疥癬 sangat menular dan memerlukan pengelolaan ketat, sering termasuk kamar sendiri.</p>
  <p>Jadi, muntahan norovirus harus disinfeksi dengan disinfektan klorin.</p>
</section>`,

  '2010-064': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 有効な治療薬はない。</strong></p>
  <p>Soal ini membahas karakteristik presbikusis atau <strong>老人性難聴</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena老人性難聴 adalah penurunan pendengaran akibat penuaan, dan tidak ada obat yang benar-benar menyembuhkan. Dukungan biasanya berupa alat bantu dengar dan cara komunikasi yang tepat.</p>
  <p>Pilihan 1 salah karena老人性難聴 muncul perlahan, bukan tiba-tiba.</p>
  <p>Pilihan 2 salah karena biasanya terjadi pada kedua telinga, bukan satu sisi saja.</p>
  <p>Pilihan 3 salah karena menaikkan volume tidak selalu membuat kata terdengar jelas. Lansia sering sulit membedakan bunyi, terutama di tempat bising.</p>
  <p>Pilihan 4 salah karena yang lebih sulit didengar biasanya nada tinggi, bukan nada rendah.</p>
  <p>Jadi, dukungan utama adalah komunikasi jelas dan alat bantu, bukan obat penyembuh.</p>
</section>`,

  '2010-065': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 弾性繊維の増加</strong></p>
  <p>Soal ini menanyakan ciri pembuluh darah lansia yang <strong>salah</strong>.</p>
  <p>Pada penuaan, pembuluh darah cenderung menebal, mengeras, menyempit, dan mengalami penumpukan kalsium. Elastisitas justru menurun.</p>
  <p><strong>Pilihan 5 benar sebagai jawaban</strong> karena peningkatan serat elastis atau弾性繊維の増加 bukan ciri khas pembuluh darah lansia. Yang terjadi adalah elastisitas berkurang.</p>
  <p>Pilihan 1 benar sebagai ciri penuaan karena dinding pembuluh dapat menebal.</p>
  <p>Pilihan 2 benar karena dinding pembuluh mengeras.</p>
  <p>Pilihan 3 benar karena lumen pembuluh dapat menyempit.</p>
  <p>Pilihan 4 benar karena penumpukan kalsium dapat terjadi pada dinding pembuluh.</p>
  <p>Jadi, yang keliru adalah serat elastis bertambah.</p>
</section>`,

  '2010-066': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 外反母趾</strong></p>
  <p>Soal ini menanyakan yang <strong>bukan</strong> termasuk disuse syndrome atau <strong>廃用症候群</strong>.</p>
  <p>廃用症候群 terjadi karena kurang bergerak atau tirah baring lama. Dampaknya bisa pada otot, tulang, peredaran darah, kulit, dan tekanan darah.</p>
  <p><strong>Pilihan 4 benar sebagai jawaban</strong> karena外反母趾 adalah deformitas ibu jari kaki yang biasanya berkaitan dengan bentuk kaki, sepatu, dan faktor mekanik, bukan akibat utama tidak digunakan/tirah baring.</p>
  <p>Pilihan 1, trombosis vena, dapat terjadi karena imobilitas.</p>
  <p>Pilihan 2, osteoporosis, dapat memburuk karena tidak menahan beban dan kurang aktivitas.</p>
  <p>Pilihan 3, hipotensi ortostatik, dapat muncul karena lama berbaring.</p>
  <p>Pilihan 5, luka tekan atau褥瘡, sangat berkaitan dengan imobilitas.</p>
  <p>Jadi, yang bukan廃用症候群 adalah外反母趾.</p>
</section>`,

  '2010-067': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 全人口は、今後40年減少し続ける。</strong></p>
  <p>Soal ini membahas populasi Jepang dan proyeksinya.</p>
  <p><strong>Pilihan 1 benar</strong> karena proyeksi penduduk Jepang menunjukkan total populasi akan terus menurun dalam jangka panjang akibat rendahnya angka kelahiran dan penuaan penduduk.</p>
  <p>Pilihan 2 salah karena populasi usia 14 tahun ke bawah diproyeksikan terus menurun, bukan berbalik meningkat dalam 20 tahun.</p>
  <p>Pilihan 3 salah karena populasi usia produktif 15-64 tahun juga menurun.</p>
  <p>Pilihan 4 salah karena proporsi penduduk 65 tahun ke atas sudah melebihi 15%, bukan tetap di bawah 15% selama 10 tahun ke depan.</p>
  <p>Pilihan 5 salah karena proporsi lansia tidak berhenti pada puncak tahun 2025; penuaan masih berlanjut setelah itu.</p>
  <p>Jadi, gambaran besar Jepang adalah total populasi menurun dan proporsi lansia meningkat.</p>
</section>`,

  '2010-068': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 地域保健法において、保健所の事業として難病対策が位置づけられている。</strong></p>
  <p>Soal ini membahas kebijakan penyakit sulit disembuhkan atau <strong>難病対策</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena dalam sistem kesehatan masyarakat,保健所 memiliki peran dalam dukungan難病, seperti konsultasi, dukungan kehidupan, dan kerja sama layanan.</p>
  <p>Pilihan 1 salah karena難病対策要綱 tidak bermula dari penataan riset untukイタイイタイ病. Kebijakan難病 berkembang dari kebutuhan menangani penyakit dengan penyebab tidak jelas, sulit disembuhkan, dan beban jangka panjang.</p>
  <p>Pilihan 2 salah karena kanker tidak menjadi対象 utama難病対策要綱.</p>
  <p>Pilihan 3 salah karena untuk特定疾患治療研究対象疾患, biaya medis tidak selalu seluruhnya ditanggung公費 tanpa beban. Ada aturan dan batasan.</p>
  <p>Pilihan 5 salah karena難病相談・支援センター tidak disediakan di setiap市町村. Umumnya dikembangkan pada tingkat都道府県.</p>
  <p>Jadi,保健所 memiliki posisi dalam dukungan難病 di wilayah.</p>
</section>`,

  '2010-069': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 社会生活技能訓練（SST）は、行動療法理論に基づいて行なわれる。</strong></p>
  <p>Soal ini membahas pengobatan dan rehabilitasi sosial bagi pasien gangguan mental.</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>SST（社会生活技能訓練）</strong> berdasarkan teori perilaku. Latihan ini membantu orang melatih keterampilan sosial seperti menyapa, meminta bantuan, menolak, atau menyampaikan pendapat.</p>
  <p>Pilihan 2 salah karena pengelolaan kehidupan sehari-hari tidak selalu diserahkan sepenuhnya kepada pasien. Dukungan disesuaikan dengan kemampuan dan kondisi.</p>
  <p>Pilihan 3 salah karena setelah rawat inap lama,保健所 tidak selalu “harus” intervensi sebagai aturan mutlak. Dukungan dilakukan oleh berbagai pihak sesuai kebutuhan.</p>
  <p>Pilihan 4 salah karena obat antipsikotik tidak diminum hanya saat gejala muncul. Banyak kasus membutuhkan konsumsi teratur untuk mencegah kekambuhan.</p>
  <p>Pilihan 5 salah karena obat tidur tidak selalu memperburuk kondisi. Jika diresepkan dan digunakan dengan tepat, dapat membantu gangguan tidur.</p>
  <p>Jadi, SST adalah latihan keterampilan sosial berbasis teori perilaku.</p>
</section>`,

  '2010-070': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 加齢に伴い、不眠症は増加する。</strong></p>
  <p>Soal ini membahas gangguan tidur atau <strong>睡眠障害</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena seiring penuaan, insomnia lebih sering terjadi. Tidur menjadi lebih dangkal, mudah terbangun, dan ritme tidur berubah.</p>
  <p>Pilihan 1 salah karena gangguan tidur tidak sebagian besar bersifat genetik. Banyak faktor berperan, seperti stres, penyakit, obat, lingkungan, dan usia.</p>
  <p>Pilihan 2 salah karena pada早朝覚醒, tidur terlalu awal justru bisa membuat bangun lebih awal. Penanganan perlu melihat ritme tidur secara keseluruhan.</p>
  <p>Pilihan 3 salah karena sleep apnea lebih sering pada orang dengan obesitas atau leher besar, bukan terutama orang kurus.</p>
  <p>Pilihan 4 salah karena insomnia sering muncul pada depresi. Bahkan bangun terlalu pagi adalah salah satu gejala khas.</p>
  <p>Jadi, insomnia memang meningkat seiring bertambahnya usia.</p>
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
