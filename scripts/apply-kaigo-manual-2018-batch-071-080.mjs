import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mudah mengalami anemia.</strong></p>
  <p>Seiring penuaan, berbagai fungsi tubuh menurun. Fungsi pembentukan darah juga menurun, sehingga anemia lebih mudah terjadi. Selain itu, jumlah makan yang berkurang pada lansia juga dapat memengaruhi kecukupan gizi dan memperbesar risiko anemia.</p>
  <p><strong>Pilihan 1 salah:</strong> Kepadatan tulang tidak meningkat, tetapi menurun.</p>
  <p><strong>Pilihan 2 salah:</strong> Produksi air liur tidak meningkat, tetapi menurun.</p>
  <p><strong>Pilihan 3 salah:</strong> Kapasitas paru tidak meningkat, tetapi menurun.</p>
  <p><strong>Pilihan 5 salah:</strong> Permukaan kulit tidak menjadi lebih lembap. Kulit lansia cenderung kering.</p>
  <p><strong>Intinya:</strong> Penuaan umumnya menyebabkan penurunan fungsi tubuh, termasuk tulang, air liur, paru, kulit, dan pembentukan darah.</p>
</section>`],
  ['2018-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sulit membedakan bunyi yang mirip, seperti "ichi-ji" dan "shichi-ji".</strong></p>
  <p>Pada penuaan, pendengaran menurun sehingga bunyi yang mirip menjadi lebih sulit dibedakan. Ini penting dalam komunikasi sehari-hari karena salah dengar waktu atau instruksi bisa terjadi.</p>
  <p><strong>Pilihan 2 salah:</strong> Lansia menjadi lebih sensitif terhadap silau. Hal ini sering dikaitkan dengan katarak karena usia.</p>
  <p><strong>Pilihan 3 salah:</strong> Penurunan pengecapan memiliki perbedaan individu yang besar. Rasa juga dipengaruhi penyakit dan obat, bukan hanya penuaan.</p>
  <p><strong>Pilihan 4 salah:</strong> Yang lebih sulit didengar biasanya suara frekuensi tinggi, bukan frekuensi rendah.</p>
  <p><strong>Pilihan 5 salah:</strong> Di tempat remang-remang, benda justru lebih sulit dilihat. Pada lansia, kejernihan lensa menurun sehingga cahaya yang sampai ke retina berkurang.</p>
  <p><strong>Intinya:</strong> Pada lansia, komunikasi perlu jelas karena pendengaran dan penglihatan mengalami perubahan.</p>
</section>`],
  ['2018-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kebutuhan penghargaan atau承認欲求 belum terpenuhi.</strong></p>
  <p>Menurut Maslow, kebutuhan manusia bertingkat: kebutuhan fisiologis, keamanan, belonging/love, penghargaan, dan aktualisasi diri.</p>
  <p>Aさん sebelumnya bisa berjalan dan sekarang selalu diminta duduk karena dianggap berbahaya. Ia menjadi lebih pendiam dan tidak bersemangat. Ini dapat dipahami sebagai kebutuhan untuk diakui kemampuannya atau dihargai yang tidak terpenuhi.</p>
  <p><strong>Pilihan 1 salah:</strong> Tidak ada informasi bahwa kebutuhan fisiologis seperti makan, minum, atau tidur tidak terpenuhi.</p>
  <p><strong>Pilihan 2 salah:</strong> Fasilitas justru memperhatikan risiko jatuh, sehingga masalah utamanya bukan kebutuhan keamanan yang tidak terpenuhi.</p>
  <p><strong>Pilihan 4 salah:</strong> Hubungan Aさん dengan keluarga, staf, dan pengguna lain baik, sehingga kebutuhan belonging/love tampaknya terpenuhi.</p>
  <p><strong>Pilihan 5 salah:</strong> Kondisi Aさん tidak menunjukkan aktualisasi diri terpenuhi; ia justru kehilangan semangat.</p>
  <p><strong>Intinya:</strong> Terlalu membatasi dengan alasan aman bisa membuat pengguna merasa tidak diakui.</p>
</section>`],
  ['2018-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tersedak saat makan.</strong></p>
  <p>嚥下障害 adalah gangguan menelan. Makanan atau minuman yang seharusnya masuk ke esofagus dapat masuk ke jalan napas, sehingga orang menjadi tersedak atau batuk saat makan.</p>
  <p><strong>Pilihan 1 salah:</strong> Nyeri dada saat berjalan lebih mengarah pada penyakit jantung seperti angina saat aktivitas.</p>
  <p><strong>Pilihan 3 salah:</strong> Nyeri perut bagian atas setelah makan dapat mengarah pada masalah lambung seperti ulkus lambung.</p>
  <p><strong>Pilihan 4 salah:</strong> Mata gelap saat berdiri lebih mengarah pada hipotensi ortostatik.</p>
  <p><strong>Pilihan 5 salah:</strong> Dahak berdarah saat batuk bisa terkait luka di tenggorokan atau penyakit bronkus dan paru.</p>
  <p><strong>Intinya:</strong> Kata kunci gangguan menelan adalah tersedak, batuk saat makan, dan risiko aspirasi.</p>
</section>`],
  ['2018-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Wajah tanpa ekspresi.</strong></p>
  <p>Penyakit Parkinson terjadi karena gangguan pada bagian substantia nigra di otak sehingga dopamin berkurang. Dopamin berperan dalam pengaturan gerakan, sehingga gerakan menjadi lambat dan otot menjadi kaku.</p>
  <p>Wajah tanpa ekspresi adalah salah satu gejala khas Parkinson.</p>
  <p><strong>Pilihan 1 salah:</strong> Postur Parkinson biasanya membungkuk ke depan, bukan melengkung ke belakang.</p>
  <p><strong>Pilihan 2 salah:</strong> Cara berjalan cenderung langkah kecil-kecil, bukan langkah besar.</p>
  <p><strong>Pilihan 3 salah:</strong> Karena gejala otonom, tekanan darah dapat menurun. Hipotensi ortostatik mudah terjadi.</p>
  <p><strong>Pilihan 4 salah:</strong> Gerakan usus cenderung memburuk sehingga lebih sering terjadi konstipasi, bukan diare berulang.</p>
  <p><strong>Intinya:</strong> Parkinson identik dengan gerakan lambat, kaku, tremor, langkah kecil, postur membungkuk, dan wajah kurang ekspresi.</p>
</section>`],
  ['2018-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berusaha menjaga tubuh bagian bawah tetap hangat.</strong></p>
  <p>Bさん sudah sulit berkemih, lalu setelah minum alkohol dan obat flu, urinenya tidak keluar. Dalam kehidupan sehari-hari, menjaga tubuh bagian bawah tetap hangat dapat membantu sirkulasi dan mendukung proses berkemih.</p>
  <p><strong>Pilihan 2 salah:</strong> Minum alkohol setiap hari tidak dianjurkan. Alkohol memiliki efek diuretik, tetapi dapat membuat cairan tubuh tidak tertahan dengan baik dan justru menimbulkan rasa haus atau masalah lain.</p>
  <p><strong>Pilihan 3 salah:</strong> Duduk terlalu lama dapat mengganggu proses berkemih.</p>
  <p><strong>Pilihan 4 salah:</strong> Karena urinenya sulit keluar, yang diperlukan adalah mendukung proses berkemih, bukan mengurangi frekuensi berkemih.</p>
  <p><strong>Pilihan 5 salah:</strong> Membatasi minum tidak tepat. Cairan yang cukup membantu diuresis dan memudahkan pemantauan kondisi berkemih.</p>
  <p><strong>Intinya:</strong> Pada sulit berkemih, jangan asal membatasi cairan. Perhatikan kehangatan tubuh, cairan cukup, dan konsultasi medis bila perlu.</p>
</section>`],
  ['2018-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kepada orang yang mencemaskan keberadaan anaknya, katakan bahwa anaknya sedang bekerja di perusahaan, jadi ia bisa tenang.</strong></p>
  <p>Pada orang dengan demensia, kecemasan sering muncul karena ia tidak memahami situasi. Jika alasannya dijelaskan dengan kalimat yang menenangkan, orang tersebut lebih mudah merasa aman. Respons staf juga sebaiknya konsisten.</p>
  <p><strong>Pilihan 1 salah:</strong> Jika seseorang ingin berdiri dari kursi, mungkin ada alasan tertentu. Jangan langsung melarang; tanyakan dulu alasannya.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika pengguna ingin BAB/BAK di toilet, hargai kemampuan dan keinginannya. Jangan langsung menyuruh menggunakan popok.</p>
  <p><strong>Pilihan 4 salah:</strong> Jika pengguna ingin pulang, tanyakan kenapa ingin pulang dan apa yang membuatnya cemas, lalu pikirkan bersama.</p>
  <p><strong>Pilihan 5 salah:</strong> Mengatakan bahwa semua orang dengan demensia sama tidak menghibur. Dengarkan kecemasannya dan dampingi perasaannya.</p>
  <p><strong>Intinya:</strong> Dasar berinteraksi dengan orang demensia adalah menenangkan, menghargai alasan, dan tidak merendahkan perasaan.</p>
</section>`],
  ['2018-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memori episodik terganggu.</strong></p>
  <p>Pada tahap awal Alzheimer, memori episodik mudah terganggu. Memori episodik adalah ingatan tentang peristiwa yang pernah dialami seseorang.</p>
  <p><strong>Pilihan 1 salah:</strong> Gangguan orientasi waktu dapat muncul sejak tahap awal, misalnya bingung hari atau waktu.</p>
  <p><strong>Pilihan 3 salah:</strong> Memori prosedural relatif lebih terjaga. Memori prosedural adalah ingatan tentang keterampilan, cara melakukan sesuatu, atau kebiasaan.</p>
  <p><strong>Pilihan 4 salah:</strong> Gangguan memori pada Alzheimer biasanya berkembang perlahan, bukan cepat mendadak.</p>
  <p><strong>Pilihan 5 salah:</strong> Yang lebih mudah dilupakan adalah ingatan baru, bukan kenangan masa muda.</p>
  <p><strong>Intinya:</strong> Alzheimer awal sering ditandai dengan sulit mengingat pengalaman atau kejadian baru.</p>
</section>`],
  ['2018-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Perilaku stereotip atau常同行動.</strong></p>
  <p>Pada frontotemporal dementia, tahap awal sering tidak terlalu menonjolkan gangguan memori atau afasia. Yang tampak adalah perubahan kepribadian dan perilaku yang tidak sesuai norma.</p>
  <p>Perilaku melakukan hal yang sama berulang-ulang atau常同行動 adalah gejala khas frontotemporal dementia.</p>
  <p><strong>Pilihan 1 salah:</strong> Lupa atau sadar akan kelupaan tidak khas sebagai gejala awal utama frontotemporal dementia.</p>
  <p><strong>Pilihan 2 salah:</strong> Halusinasi visual lebih khas pada Lewy body dementia.</p>
  <p><strong>Pilihan 3 salah:</strong> Depresi bisa terjadi pada berbagai demensia, tetapi lebih sering dikaitkan dengan Lewy body dementia.</p>
  <p><strong>Pilihan 4 salah:</strong> Frontotemporal dementia umumnya berkembang dalam rentang sekitar 10 tahun, bukan sangat cepat.</p>
  <p><strong>Intinya:</strong> Frontotemporal dementia kuat dengan perubahan perilaku, kepribadian, dan tindakan berulang.</p>
</section>`],
  ['2018-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Lewy body dementia.</strong></p>
  <p>Cさん mengalami halusinasi visual, misalnya melihat orang tidak dikenal di dekat jendela. Ia juga berjalan semakin lambat dan langkahnya menjadi kecil. Kombinasi halusinasi visual dan gejala mirip Parkinson sangat khas pada Lewy body dementia.</p>
  <p><strong>Pilihan 1 salah:</strong> Normal pressure hydrocephalus dapat menyebabkan gangguan berjalan, tetapi tidak khas dengan halusinasi visual. Biasanya ada kelainan pada CT atau pemeriksaan otak.</p>
  <p><strong>Pilihan 3 salah:</strong> Chronic subdural hematoma dapat menyebabkan gangguan berjalan dan perubahan mental, tetapi biasanya tampak kelainan pada CT. Halusinasi visual tidak umum.</p>
  <p><strong>Pilihan 4 salah:</strong> Vascular dementia berkaitan dengan kelainan pembuluh darah otak seperti infark atau perdarahan. Pada kasus ini MRI tidak menunjukkan infark atau perdarahan.</p>
  <p><strong>Pilihan 5 salah:</strong> Depresi tidak biasanya menimbulkan gangguan berjalan seperti langkah kecil dan gejala Parkinson.</p>
  <p><strong>Intinya:</strong> Jika ada halusinasi visual plus gejala Parkinson, pikirkan Lewy body dementia.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 071-080.`);
