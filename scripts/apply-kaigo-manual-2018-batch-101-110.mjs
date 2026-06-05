import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Protein.</strong></p>
  <p>Enzim berperan penting dalam reaksi kimia di dalam tubuh. Komponen utama penyusun enzim adalah protein.</p>
  <p>Ada enzim yang tersusun hanya dari protein, dan ada juga enzim yang tersusun dari protein yang berikatan dengan komponen lain.</p>
  <p><strong>Pilihan 4 dan 5:</strong> Vitamin dan mineral dapat menjadi kofaktor, yaitu komponen yang membantu kerja enzim dengan berikatan pada protein. Namun komponen utama enzim tetap protein.</p>
  <p><strong>Pilihan 2 dan 3 salah:</strong> Karbohidrat dan lipid lebih berkaitan dengan sumber energi tubuh, bukan komponen utama enzim.</p>
  <p><strong>Intinya:</strong> Jika ditanya komponen utama enzim, jawabannya adalah protein.</p>
</section>`],
  ['2018-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Scabies atau疥癬.</strong></p>
  <p>Gejala pada soal, yaitu papul merah di ketiak dan perut, lepuh kecil, rasa gatal kuat, dan garis putih keabu-abuan di sela jari, adalah ciri scabies. Penyakit ini disebabkan oleh parasit tungauヒゼンダニ.</p>
  <p>Karena tinggal dalam kehidupan kelompok, scabies perlu sangat diperhatikan karena dapat menular.</p>
  <p><strong>Pilihan 1 salah:</strong> Asteatotic eczema ditandai kulit kering, kulit seperti mengelupas, dan gatal.</p>
  <p><strong>Pilihan 3 salah:</strong> Tinea adalah infeksi jamur, sering dikenal sebagai athlete's foot atauみずむし jika di kaki.</p>
  <p><strong>Pilihan 4 salah:</strong> Urticaria menimbulkan bentol gatal dan kemerahan, tetapi biasanya hilang dalam puluhan menit sampai beberapa jam.</p>
  <p><strong>Pilihan 5 salah:</strong> Herpes zoster muncul seperti pita mengikuti jalur saraf dan disertai nyeri seperti kesemutan atau terbakar.</p>
  <p><strong>Intinya:</strong> Gatal kuat plus garis di sela jari sangat mengarah ke scabies, dan penting karena risiko penularan di fasilitas.</p>
</section>`],
  ['2018-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat menggunakan opioid analgesic, mudah terjadi konstipasi.</strong></p>
  <p>Obat pereda nyeri golongan narkotik atau opioid memperlambat kerja usus. Akibatnya, pengguna obat ini mudah mengalami konstipasi.</p>
  <p><strong>Pilihan 1 salah:</strong> Orang yang tirah baring cenderung kurang bergerak, sehingga lebih mudah konstipasi, bukan diare.</p>
  <p><strong>Pilihan 3 salah:</strong> Pada depresi, konstipasi dapat terjadi, termasuk karena efek samping antidepresan.</p>
  <p><strong>Pilihan 4 salah:</strong> Infeksi virus lebih mudah menyebabkan diare, bukan konstipasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Pada ileus atau obstruksi usus, usus tersumbat sehingga konstipasi lebih mudah terjadi.</p>
  <p><strong>Intinya:</strong> Opioid adalah penyebab penting konstipasi, sehingga perlu pemantauan BAB.</p>
</section>`],
  ['2018-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Nyeri saat berkemih.</strong></p>
  <p>Gejala yang paling sering muncul pada cystitis adalah nyeri saat buang air kecil. Gejala lain bisa ada, tetapi nyeri berkemih adalah tanda yang sangat khas.</p>
  <p><strong>Pilihan 1 salah:</strong> Demam dapat muncul jika cystitis memburuk atau infeksi naik, tetapi biasanya ada gejala lain lebih dulu.</p>
  <p><strong>Pilihan 2 salah:</strong> Oliguria atau urine sangat sedikit bukan gejala utama cystitis.</p>
  <p><strong>Pilihan 3 salah:</strong> Rasa urine tersisa bisa terjadi, tetapi nyeri saat berkemih lebih khas dan lebih awal diperhatikan.</p>
  <p><strong>Pilihan 4 salah:</strong> Cystitis biasanya menimbulkan nyeri perut bawah di sekitar kandung kemih, bukan nyeri pinggang sebagai gejala utama.</p>
  <p><strong>Intinya:</strong> Pada cystitis, ingat gejala khas: nyeri saat berkemih, sering BAK, dan rasa tidak nyaman di perut bawah.</p>
</section>`],
  ['2018-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Cahaya matahari.</strong></p>
  <p>Faktor paling kuat untuk mengatur ulang jam biologis tubuh ke siklus 24 jam adalah cahaya matahari. Jika bangun terlalu siang atau terlalu lama berada di ruangan gelap, jam tubuh dapat terganggu.</p>
  <p>Terpapar cahaya matahari, terutama pada pagi hari, membantu reset ritme sirkadian.</p>
  <p><strong>Pilihan 2 sampai 5 salah:</strong> Makan, olahraga, pekerjaan, dan mandi dapat memengaruhi ritme hidup, tetapi faktor terkuat untuk mengatur jam tubuh adalah cahaya.</p>
  <p><strong>Intinya:</strong> Untuk memperbaiki ritme tidur-bangun, paparan sinar matahari pagi sangat penting.</p>
</section>`],
  ['2018-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Gangguan tidur nyenyak atau熟眠障害.</strong></p>
  <p>Kondisi "waktu tidur cukup, tetapi tidak merasa tidur nyenyak" adalah熟眠障害. Artinya, durasi tidur ada, tetapi kualitas tidur terasa buruk.</p>
  <p><strong>Pilihan 1 salah:</strong> 入眠障害 adalah sulit mulai tidur walaupun sudah berbaring, biasanya lebih dari 30 menit sampai 1 jam.</p>
  <p><strong>Pilihan 2 salah:</strong> 中途覚醒 adalah sering terbangun setelah sempat tidur, sehingga tidur terputus-putus.</p>
  <p><strong>Pilihan 4 salah:</strong> 早朝覚醒 adalah bangun jauh lebih awal dari waktu yang diinginkan, misalnya 2 jam lebih awal, lalu tidak bisa tidur lagi.</p>
  <p><strong>Pilihan 5 salah:</strong> Jet lag syndrome terjadi saat berada di tempat dengan perbedaan zona waktu.</p>
  <p><strong>Intinya:</strong> Cukup lama tidur tetapi tidak segar = masalah kualitas tidur atau熟眠障害.</p>
</section>`],
  ['2018-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sundowning syndrome atau夕暮れ症候群.</strong></p>
  <p>Mさん menjadi mudah marah dari sore sampai malam, berteriak kepada staf, serta mengalami lupa dan wandering. Gejala yang memburuk pada sore hingga malam pada orang dengan demensia disebut sundowning syndrome.</p>
  <p><strong>Pilihan 1 salah:</strong> Hypersomnia adalah kantuk berlebihan pada siang hari walaupun tidur malam cukup.</p>
  <p><strong>Pilihan 2 salah:</strong> REM sleep behavior disorder adalah kondisi ketika perilaku dalam mimpi muncul nyata, seperti berteriak atau bergerak saat tidur.</p>
  <p><strong>Pilihan 3 salah:</strong> Panic disorder menimbulkan serangan kecemasan kuat seperti palpitasi atau pusing.</p>
  <p><strong>Pilihan 4 salah:</strong> Halusinasi adalah merasa melihat atau mendengar sesuatu yang sebenarnya tidak ada. Soal lebih menekankan pola memburuk sore-malam.</p>
  <p><strong>Intinya:</strong> Pada demensia, gelisah atau marah yang memburuk sore sampai malam adalah ciri sundowning.</p>
</section>`],
  ['2018-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Terdengar suara grok-grok dari tenggorokan.</strong></p>
  <p>Menjelang akhir hayat, kemampuan membersihkan tenggorokan menurun. Air liur atau cairan dapat terkumpul di faring dan saluran napas atas, sehingga terdengar suara grok-grok.</p>
  <p><strong>Pilihan 1 salah:</strong> Sirkulasi ke tangan dan kaki memburuk, sehingga ekstremitas menjadi dingin.</p>
  <p><strong>Pilihan 2 salah:</strong> Karena sirkulasi memburuk, edema justru lebih mudah muncul.</p>
  <p><strong>Pilihan 4 salah:</strong> Jumlah urine cenderung menurun menjelang akhir hayat.</p>
  <p><strong>Pilihan 5 salah:</strong> Fungsi pernapasan menurun sehingga ritme napas menjadi tidak teratur.</p>
  <p><strong>Intinya:</strong> Tanda menjelang kematian meliputi ekstremitas dingin, urine berkurang, napas tidak teratur, dan suara sekret di tenggorokan.</p>
</section>`],
  ['2018-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dibuat oleh dokter.</strong></p>
  <p>Instruksi untuk tindakan medis seperti aspirasi dahak atau喀痰吸引 dibuat oleh dokter. Perintah tindakan medis adalah wewenang dokter.</p>
  <p><strong>Pilihan 2 salah:</strong> Care manager tidak membuat instruksi medis untuk aspirasi dahak.</p>
  <p><strong>Pilihan 3 salah:</strong> Perawat dapat terlibat dalam pelaksanaan dan pengelolaan perawatan, tetapi instruksi medisnya dibuat oleh dokter.</p>
  <p><strong>Pilihan 4 salah:</strong> Masa berlaku instruksi adalah 6 bulan, bukan 3 tahun.</p>
  <p><strong>Pilihan 5 salah:</strong> Pelaksanaan tidak hanya terbatas pada介護福祉士. Dengan pelatihan dan registrasi yang sesuai,介護福祉士 juga dapat melakukannya dalam ketentuan tertentu.</p>
  <p><strong>Intinya:</strong> Untuk tindakan medis, instruksi berasal dari dokter dan harus mengikuti masa berlaku serta syarat pelaksanaannya.</p>
</section>`],
  ['2018-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Nilai normal orang sehat adalah 95 sampai 100 persen.</strong></p>
  <p>Pulse oximeter dijepitkan pada ujung jari dan digunakan untuk mengukur denyut nadi serta saturasi oksigen darah arteri secara transkutan atau melalui kulit.</p>
  <p><strong>Pilihan 1 salah:</strong> Pulse oximeter tidak mengukur frekuensi napas.</p>
  <p><strong>Pilihan 2 salah:</strong> Pulse oximeter tidak mengukur suhu tubuh.</p>
  <p><strong>Pilihan 3 salah:</strong> Yang direfleksikan adalah saturasi oksigen darah arteri, bukan darah vena.</p>
  <p><strong>Pilihan 4 salah:</strong> Karena diukur di ujung jari dan bergantung pada aliran darah perifer, sirkulasi perifer yang buruk dapat memengaruhi hasil.</p>
  <p><strong>Intinya:</strong> Pulse oximeter mengukur SpO2 dan nadi. Nilai sehat umumnya sekitar 95 sampai 100 persen.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 101-110.`);
