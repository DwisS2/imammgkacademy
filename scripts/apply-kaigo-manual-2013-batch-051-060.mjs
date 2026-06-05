import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 耳垢 yang kering dibasahi dulu dengan cotton bud, lalu dibersihkan.</strong></p>
  <p>Membersihkan telinga dan hidung harus dilakukan dengan lembut, karena bagian ini mudah terluka.</p>
  <p>Pilihan 2 benar karena耳垢 yang kering lebih mudah dan tidak sakit jika dibasahi dulu sebelum diambil.</p>
  <p>Pilihan 1 salah karena pinset dapat melukai bagian dalam telinga.</p>
  <p>Pilihan 3 salah karena cotton bud tidak boleh dimasukkan sampai内耳. Membersihkan telinga cukup di bagian yang terlihat dekat入口.</p>
  <p>Pilihan 4 salah karena hidung sebaiknya ditiup satu sisi bergantian, bukan kiri-kanan sekaligus, agar tekanan ke telinga tidak terlalu besar.</p>
  <p>Pilihan 5 salah karena mencabut bulu hidung dengan pinset mudah menyebabkan radang. Gunakan gunting atau cutter khusus.</p>
  <p>Prinsipnya: jangan memasukkan alat terlalu dalam dan jangan melakukan tindakan yang membuat nyeri atau luka.</p>
</section>`],
  ['2013-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mencuci tubuh dengan sabun弱酸性.</strong></p>
  <p>老人性掻痒症 sering berkaitan dengan kulit kering pada lansia. Karena itu, perawatan mandi harus mengurangi iritasi dan mencegah kulit semakin kering.</p>
  <p>Pilihan 2 benar karena sabun弱酸性 lebih lembut untuk kulit dan membantu mengurangi rangsangan.</p>
  <p>Pilihan 1 salah karena入浴剤 yang mengandung硫黄 dapat memberi rangsangan kuat dan membuat kulit lebih mudah kering.</p>
  <p>Pilihan 3 salah karena menggosok area gatal dengan sikat dapat melukai kulit dan memperburuk kekeringan.</p>
  <p>Pilihan 4 salah karena pelembap sebaiknya dioleskan segera setelah mandi sebelum kulit benar-benar kering.</p>
  <p>Pilihan 5 salah karena wol dapat mengiritasi kulit jika langsung bersentuhan dengan tubuh.</p>
  <p>Jadi, kunci perawatan老人性掻痒症 adalah lembut, tidak menggosok kuat, dan cepat melembapkan kulit.</p>
</section>`],
  ['2013-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Beri kelonggaran sekitar dua jari antara perut dan popok.</strong></p>
  <p>Saat memasang popok pada lansia寝たきり, popok harus cukup pas agar tidak bocor, tetapi tidak boleh terlalu ketat.</p>
  <p>Pilihan 4 benar karena ruang sekitar dua jari mencegah tekanan berlebihan pada perut dan membuat pengguna lebih nyaman.</p>
  <p>Pilihan 1 salah karena pada perempuan, urine cenderung mengalir ke belakang, sehingga bagian belakang布おむつ perlu lebih tebal.</p>
  <p>Pilihan 2 salah karena ujung atasカバー sebaiknya sejajar pinggang, bukan di atas pinggang.</p>
  <p>Pilihan 3 salah karena jika布おむつ keluar dariカバー di area鼠径部, urine dapat merembes keluar.</p>
  <p>Pilihan 5 salah karena tape popok kertas tidak dipasang lurus horizontal. Tape atas diarahkan serong ke bawah, tape bawah serong ke atas agar pas.</p>
  <p>Intinya: pasang popok dengan aman, nyaman, tidak bocor, dan tidak menekan tubuh.</p>
</section>`],
  ['2013-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Penis diarahkan ke atas dan留置カテーテル dipasang/fiksasi ke perut.</strong></p>
  <p>Pada laki-laki dengan留置カテーテル, posisi kateter harus mencegah tarikan dan cedera尿道.</p>
  <p>Pilihan 5 benar karena mengarahkan陰茎 ke atas dan memfiksasi kateter di腹部 membantu mencegah尿道損傷.</p>
  <p>Pilihan 1 salah karena蓄尿袋 harus berada lebih rendah dari kandung kemih. Jika lebih tinggi dari pinggang, urine dapat mengalir balik.</p>
  <p>Pilihan 2 salah karena membatasi minum dapat menyebabkan脱水 dan membuat urine lebih pekat.</p>
  <p>Pilihan 3 salah karena untuk menjaga privasi,蓄尿袋 diberi cover kecuali saat observasi.</p>
  <p>Pilihan 4 salah karena memakai sarung tanganミトン atas keputusan介護職 termasuk身体拘束. Harus dipertimbangkan alternatif lain seperti meningkatkan pengamatan atau fiksasi kateter yang aman.</p>
  <p>Jadi, perawatanカテーテル harus menjaga aliran urine, privasi, hidrasi, dan mencegah身体拘束 yang tidak perlu.</p>
</section>`],
  ['2013-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menganjurkan duduk di toilet dengan posisi yang mudah memberi tekanan perut.</strong></p>
  <p>Pada sembelit, posisi saat duduk di便座 sangat penting. Posisi yang membuat腹圧 mudah keluar dapat membantu排便.</p>
  <p>Pilihan 1 benar karena duduk dengan posisi yang memudahkan腹圧 membantu buang air besar.</p>
  <p>Pilihan 2 salah karena untuk sembelit justru dianjurkan makanan tinggi食物繊維, bukan rendah serat.</p>
  <p>Pilihan 3 salah karena perut sebaiknya dihangatkan, bukan didinginkan. Hangat membantu腸蠕動.</p>
  <p>Pilihan 4 salah karena mengurangi jumlah makan dapat memperburuk kondisi tubuh dan tidak menyelesaikan sembelit.</p>
  <p>Pilihan 5 salah karena pijatan perut mengikuti arah gerak usus:上行結腸, lalu横行結腸, lalu下行結腸.</p>
  <p>Jadi, bantuan sembelit meliputi posisi duduk, cukup makan, serat, cairan, kehangatan, dan gerak usus yang dibantu dengan benar.</p>
</section>`],
  ['2013-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 綿.</strong></p>
  <p>塩素系漂白剤 cocok untuk bahan tertentu, terutama kain putih berbahan kuat seperti綿.</p>
  <p>Pilihan 5 benar karena塩素系漂白剤 dapat digunakan pada綿, juga beberapa bahan lain seperti麻,レーヨン,ポリエステル, danアクリル, terutama untuk pakaian putih.</p>
  <p>Pilihan 1 salah karenaアセテート tidak cocok untuk塩素系漂白剤.</p>
  <p>Pilihan 2 salah karenaナイロン juga tidak cocok.</p>
  <p>Pilihan 3 salah karena羊毛 mudah rusak dengan塩素系漂白剤.</p>
  <p>Pilihan 4 salah karena絹 juga bahan halus dan tidak cocok.</p>
  <p>Tips mudah:塩素系漂白剤 kuat, jadi gunakan terutama pada kain putih yang tahan, seperti綿. Hindari wol, sutra, nilon, dan bahan halus.</p>
</section>`],
  ['2013-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 干ししいたけ.</strong></p>
  <p>ビタミンD penting untuk tulang karena membantu penyerapan kalsium. Salah satu makanan yang terkenal mengandungビタミンD adalah干ししいたけ.</p>
  <p>Pilihan 1 benar karena干ししいたけ banyak mengandungビタミンD.</p>
  <p>Pilihan 2 salah karenaにんじん terkenal mengandungカロテン atau provitamin A.</p>
  <p>Pilihan 3 salah karenaりんご lebih dikenal denganペクチン,カリウム, danポリフェノール.</p>
  <p>Pilihan 4 salah karena牛肉 banyak mengandung protein, lemak, zat besi, dan vitamin B group.</p>
  <p>Pilihan 5 salah karenaひじき banyak mengandung serat dan zat besi, bukan sumber utamaビタミンD.</p>
  <p>Jadi, untuk soal makanan danビタミンD, ingat干ししいたけ sebagai jawaban klasik.</p>
</section>`],
  ['2013-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memastikan ada atau tidaknya perubahan/kelainan.</strong></p>
  <p>Saat巡回 tengah malam di施設, tujuan utama adalah memastikan keselamatan pengguna tanpa mengganggu tidur mereka.</p>
  <p>Pilihan 3 benar karena介護職 harus mengecek apakah ada異変, seperti perubahan napas, posisi berbahaya, jatuh, atau kondisi tidak biasa.</p>
  <p>Pilihan 1 salah karena menyorotkan senter ke wajah dapat membangunkan pengguna dan mengganggu tidur.</p>
  <p>Pilihan 2 salah karena sengaja memberi tahu dengan suara langkah juga dapat membangunkan pengguna.</p>
  <p>Pilihan 4 salah karena percakapan職員 pada malam hari harus lebih pelan daripada siang hari.</p>
  <p>Pilihan 5 salah karena mengetuk pintu saat巡回 malam dapat membangunkan pengguna. Masuk dengan hati-hati sesuai aturan施設.</p>
  <p>Jadi,巡回 malam harus tenang, minim rangsangan, tetapi tetap teliti melihat keselamatan.</p>
</section>`],
  ['2013-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengonfirmasi makanan yang ingin dimakan Mさん dan menyediakannya.</strong></p>
  <p>Mさん berada pada終末期 dan sudah mengatakan ingin menghabiskan akhir hidup di施設. Dalam terminal care,尊厳 danQOL本人 tetap sangat penting.</p>
  <p>Pilihan 3 benar karena menyediakan makanan yang ingin dimakan Mさん menghormati keinginannya dan dapat membantu ia makan lebih baik.</p>
  <p>Pilihan 1 salah karena Mさん ingin tetap di介護老人福祉施設 sampai akhir. Keinginan ini perlu dihormati jika memungkinkan.</p>
  <p>Pilihan 2 salah karena keinginan keluarga tentang看取り perlu dikonfirmasi ulang. Kondisi dan pikiran dapat berubah sejak入所.</p>
  <p>Pilihan 4 salah karena口腔ケア tetap penting untuk mencegah誤嚥性肺炎, mengurangi bau mulut, menyegarkan mulut, dan mencegah kekeringan.</p>
  <p>Pilihan 5 salah karena jika keluarga ingin ikut merawat, keterlibatan itu penting sebagai waktu terakhir bersama Mさん.</p>
  <p>Terminal care bukan hanya medis, tetapi juga menjaga keinginan kecil yang bermakna bagi本人.</p>
</section>`],
  ['2013-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melakukan sentuhan seperti menggenggam tangan.</strong></p>
  <p>Pada終末期, pengguna dapat merasa cemas atau takut menghadapi kematian.介護職 dapat memberi rasa aman melalui kehadiran, suara, posisi tubuh, dan sentuhan lembut.</p>
  <p>Pilihan 2 benar karena skinship seperti menggenggam tangan dapat mengurangi kecemasan dan memberi rasa ditemani.</p>
  <p>Pilihan 1 salah karena mengurangi penderitaan bukan hanya tugas dokter. Tindakan medis memang oleh dokter, tetapi介護職 dapat membantu dengan声かけ,体位変換, sentuhan, dan kenyamanan.</p>
  <p>Pilihan 3 salah karena meskipun kesadaran menurun, pendengaran bisa masih tersisa.声かけ tetap penting.</p>
  <p>Pilihan 4 salah karenaエンゼルケア setelah meninggal dapat dilakukan bersama keluarga jika mereka menginginkannya.</p>
  <p>Pilihan 5 salah karenaグリーフケア bukan hanya tugas看護師. Semua staf yang terlibat dalam終末期ケア bekerja sama mendukung keluarga.</p>
  <p>Jadi,介護職 tetap punya peran besar dalam kenyamanan, martabat, dan dukungan emosional sampai akhir.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 051-060.`);
