import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-051': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 直射日光下で劣化が促進される。</strong></p>
  <p>Soal ini membahas kerusakan minyak dan lemak atau <strong>油脂の劣化</strong>.</p>
  <p><strong>Pilihan 2 benar</strong> karena minyak dan lemak lebih cepat rusak jika terkena cahaya matahari langsung. Cahaya, panas, dan oksigen mempercepat oksidasi.</p>
  <p>Pilihan 1 salah karena minyak ikan yang banyak mengandung asam lemak tidak jenuh lebih mudah teroksidasi dibanding lemak babi atau sapi.</p>
  <p>Pilihan 3 salah karena suhu pemanasan sangat memengaruhi kerusakan minyak. Semakin panas dan semakin lama dipanaskan, kerusakan makin cepat.</p>
  <p>Pilihan 4 salah karena minyak yang rusak dapat menyebabkan gangguan kesehatan, bau tengik, dan dalam kondisi tertentu berkaitan dengan risiko keracunan makanan.</p>
  <p>Pilihan 5 salah karena minyak yang rusak karena pemanasan berulang dapat menjadi lebih kental, bukan lebih encer.</p>
  <p>Jadi, minyak harus disimpan jauh dari cahaya langsung, panas, dan udara.</p>
</section>`,

  '2010-052': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. うすくちしょうゆは16.0gである。</strong></p>
  <p>Soal ini menanyakan kandungan setara garam per 100 gram bumbu menurut <strong>日本食品標準成分表</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena <strong>うすくちしょうゆ</strong> memiliki kandungan garam tinggi, sekitar 16 g per 100 g. Walaupun warnanya lebih muda, garamnya justru tinggi.</p>
  <p>Pilihan 1 salah karena cuka gandum atau穀物酢 hampir tidak mengandung garam sebanyak 3 g.</p>
  <p>Pilihan 2 salah karenaみりん風調味料 tidak memiliki garam setinggi 2 g sebagai nilai umum yang dimaksud.</p>
  <p>Pilihan 3 salah karena淡色辛みそ biasanya mengandung garam lebih tinggi dari 6 g per 100 g.</p>
  <p>Pilihan 4 salah karenaこいくちしょうゆ umumnya sekitar 14-15 g per 100 g, bukan 8 g.</p>
  <p>Jadi, poin pentingnya: kecap Jepang warna muda <strong>うすくち</strong> tidak berarti rendah garam.</p>
</section>`,

  '2010-053': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. カステラ</strong></p>
  <p>Soal ini menanyakan makanan yang paling perlu diperhatikan untuk lansia dengan gangguan menelan atau <strong>嚥下障害</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karenaカステラ adalah kue spons yang kering dan mudah hancur menjadi remah. Remah dapat menyebar di mulut dan mudah masuk ke saluran napas.</p>
  <p>Pilihan 1, tofu dengan saus kental, relatif lebih mudah ditelan karena lembut dan memiliki kelembapan.</p>
  <p>Pilihan 2,煮こごり, berbentuk gel lembut dan licin, sehingga lebih mudah dibanding makanan kering, meski tetap harus hati-hati.</p>
  <p>Pilihan 3, pasta pisang, lembut dan menyatu, sehingga relatif mudah ditelan.</p>
  <p>Pilihan 5, es krim, mudah meleleh dan licin, tetapi pada beberapa orang tetap perlu perhatian karena menjadi cair. Namun dibandingカステラ, makanan kering beremah lebih berisiko.</p>
  <p>Jadi, makanan paling perlu diwaspadai adalahカステラ.</p>
</section>`,

  '2010-054': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. ポリエステルの洗濯は、短時間での脱水が適している。</strong></p>
  <p>Soal ini membahas cara mencuci dan menyetrika bahan pakaian.</p>
  <p><strong>Pilihan 3 benar</strong> karena polyester relatif cepat kering dan tidak perlu diperas lama. Dehidrasi singkat membantu mengurangi kusut dan kerusakan.</p>
  <p>Pilihan 1 kurang tepat karena katun umumnya tahan terhadap deterjen lemah alkali, bukan harus deterjen netral.</p>
  <p>Pilihan 2 salah karena rayon lemah terhadap air dan mudah berubah bentuk, sehingga perlu penanganan lembut. “酸素洗剤” juga bukan pilihan umum yang tepat untuk semua rayon.</p>
  <p>Pilihan 4 salah karena linen atau麻 tahan panas relatif baik, sehingga setrika rendah tidak selalu cukup untuk merapikan kusut.</p>
  <p>Pilihan 5 salah karena sutra atau絹 sensitif terhadap panas. Setrika suhu tinggi dapat merusak kilau dan serat.</p>
  <p>Jadi, polyester cocok dengan dehidrasi singkat.</p>
</section>`,

  '2010-055': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 夜間の移動に配慮して、足元に光源を設ける。</strong></p>
  <p>Soal ini membahas lingkungan rumah untuk mencegah jatuh pada lansia di rumah dengan hemiplegia atau <strong>片麻痺</strong>.</p>
  <p><strong>Pilihan 1 benar</strong> karena lampu di dekat kaki pada malam hari membantu melihat jalan, mengurangi salah langkah, dan mencegah jatuh saat ke toilet atau berpindah.</p>
  <p>Pilihan 2 kurang tepat karena untuk berdiri, pegangan vertikal atau bentuk yang sesuai gerakan berdiri sering lebih membantu daripada pegangan horizontal saja.</p>
  <p>Pilihan 3 salah karena ruang gerak perlu lebih aman di sisi yang kuat, agar pengguna dapat menggunakan sisi yang tidak lumpuh dengan baik.</p>
  <p>Pilihan 4 salah karena tinggi 60 cm dari lantai sampai atas kasur biasanya terlalu tinggi untuk banyak lansia. Tinggi tempat tidur harus membuat telapak kaki menapak lantai dengan stabil.</p>
  <p>Pilihan 5 salah karena menutup ambang pintu dengan karpet dapat membuat karpet bergeser atau menjadi penyebab tersandung.</p>
  <p>Jadi, pencahayaan kaki saat malam adalah langkah pencegahan jatuh yang tepat.</p>
</section>`,

  '2010-056': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ユニット型特別養護老人ホームは、簡易な流し・調理設備を設けた共同生活室をユニット単位で整備する事が望ましい。</strong></p>
  <p>Soal ini membahas lingkungan tempat tinggal bagi lansia dan penyandang disabilitas.</p>
  <p><strong>Pilihan 2 benar</strong> karenaユニット型特別養護老人ホーム menekankan kehidupan kecil seperti rumah. Karena itu, ruang bersama tiap unit sebaiknya memiliki fasilitas sederhana seperti wastafel dan peralatan memasak.</p>
  <p>Pilihan 1 salah karena生活援助員 padaシルバーハウジング terutama memberi pemantauan, konsultasi, dan bantuan kehidupan, bukan身体介護 harian sebagai tugas utama.</p>
  <p>Pilihan 3 salah karena住宅改修費介護保険 pada prinsipnya dibayar dengan sistem penggantian setelah biaya dikeluarkan, bukan 90% dibayar di muka.</p>
  <p>Pilihan 4 salah karena konsep barrier-free lebih dulu dikenal luas daripada universal design.</p>
  <p>Pilihan 5 salah karena特別寝台 adalah alat yang dipinjam melalui福祉用具貸与, bukan対象 utama pembelian福祉用具購入費.</p>
  <p>Jadi, unit care menekankan ruang kehidupan bersama yang mendekati suasana rumah.</p>
</section>`,

  '2010-057': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 自律神経 - 心拍数調節</strong></p>
  <p>Soal ini menanyakan pasangan sistem saraf dan fungsinya.</p>
  <p><strong>Pilihan 5 benar</strong> karena <strong>自律神経</strong> mengatur fungsi tubuh otomatis seperti denyut jantung, tekanan darah, pencernaan, dan keringat. Jadi, pengaturan heart rate termasuk fungsi saraf otonom.</p>
  <p>Pilihan 1 salah karena視床下部 terutama mengatur homeostasis seperti suhu tubuh, lapar, haus, dan sistem endokrin, bukan pusat memori utama.</p>
  <p>Pilihan 2 salah karena延髄 berperan pada fungsi vital seperti pernapasan dan denyut jantung, bukan sekresi hormon utama.</p>
  <p>Pilihan 3 salah karena下垂体 adalah kelenjar hipofisis yang mengeluarkan hormon, bukan pusat pernapasan.</p>
  <p>Pilihan 4 salah karena脛骨神経 adalah saraf tungkai bawah/kaki, bukan sensorik jari tangan.</p>
  <p>Jadi, pasangan yang benar adalah自律神経 dengan pengaturan denyut jantung.</p>
</section>`,

  '2010-058': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 飲酒</strong></p>
  <p>Soal ini menanyakan yang <strong>salah</strong> sebagai empat faktor risiko utama arteriosklerosis koroner atau <strong>冠動脈硬化</strong>.</p>
  <p>Empat faktor risiko utama yang umum diajarkan adalah hipertensi, merokok, diabetes, dan gangguan lipid atau hiperlipidemia.</p>
  <p><strong>Pilihan 3 benar sebagai jawaban</strong> karena飲酒 bukan termasuk “empat besar” faktor risiko冠動脈硬化 dalam daftar ini.</p>
  <p>Pilihan 1, hipertensi, termasuk faktor risiko utama karena merusak pembuluh darah.</p>
  <p>Pilihan 2, merokok, termasuk faktor risiko utama karena mempercepat kerusakan pembuluh dan pembekuan.</p>
  <p>Pilihan 4, diabetes, termasuk faktor risiko utama karena mempercepat arteriosklerosis.</p>
  <p>Pilihan 5,脂質異常症, termasuk faktor risiko utama karena kolesterol/lipid abnormal menumpuk di pembuluh darah.</p>
  <p>Jadi, yang bukan empat besar dalam soal ini adalah飲酒.</p>
</section>`,

  '2010-059': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 腹痛は心窩部に多い。</strong></p>
  <p>Soal ini membahas tukak lambung atau <strong>胃潰瘍</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena nyeri pada胃潰瘍 sering terasa di ulu hati, yaitu <strong>心窩部</strong>.</p>
  <p>Pilihan 1 kurang tepat karena nyeri saat perut kosong lebih khas pada tukak duodenum. Pada胃潰瘍, nyeri bisa muncul setelah makan.</p>
  <p>Pilihan 2 salah karena perdarahan lambung biasanya menyebabkan feses hitam seperti tar atau melena, bukan darah segar pada feses. Darah segar lebih dekat dengan perdarahan saluran cerna bawah.</p>
  <p>Pilihan 3 salah karena penyebab penting胃潰瘍 adalah Helicobacter pylori, bukan Campylobacter.</p>
  <p>Pilihan 5 salah karena terapi utama bukan langsung operasi. Pengobatan obat dan eradikasi H. pylori sering menjadi prioritas, operasi hanya untuk kondisi tertentu.</p>
  <p>Jadi, gejala yang paling sesuai adalah nyeri di ulu hati.</p>
</section>`,

  '2010-060': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 高熱</strong></p>
  <p>Soal ini menanyakan gejala yang jarang pada tuberkulosis paru atau <strong>肺結核</strong>.</p>
  <p><strong>Pilihan 1 benar sebagai jawaban</strong> karena肺結核 biasanya berkembang perlahan dan tidak selalu disertai demam tinggi. Yang lebih sering adalah demam ringan berkepanjangan.</p>
  <p>Pilihan 2, keringat malam atau寝汗, merupakan gejala yang sering dikaitkan dengan tuberkulosis.</p>
  <p>Pilihan 3, lemas seluruh tubuh atau全身倦怠感, juga sering muncul.</p>
  <p>Pilihan 4, berat badan turun atauやせ, merupakan gejala umum pada perjalanan kronis.</p>
  <p>Pilihan 5, batuk atau咳嗽, adalah gejala utama肺結核, terutama batuk yang berlangsung lama.</p>
  <p>Jadi, yang relatif jarang sebagai gejala肺結核 adalah demam tinggi.</p>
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
