import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung self-realization atau perwujudan diri pengguna.</strong></p>
  <p>介護過程 adalah proses berpikir objektif untuk mencapai tujuan perawatan. Proses ini terdiri dari assessment, penyusunan rencana, pelaksanaan, dan evaluasi.</p>
  <p>Tujuan utama介護過程 adalah membantu pengguna mewujudkan kehidupan dan cara hidup yang ia inginkan.</p>
  <p><strong>Pilihan 1 salah:</strong> Diagnosis penyakit adalah ranah medis, bukan tujuan utama介護過程.</p>
  <p><strong>Pilihan 2 salah:</strong> Memperjelas perbedaan keahlian antarprofesi bukan tujuan utama介護過程.</p>
  <p><strong>Pilihan 3 salah:</strong> Mengurangi beban kerja介護福祉職 bukan tujuan utama介護過程.</p>
  <p><strong>Pilihan 5 salah:</strong> Harapan keluarga penting didengar, tetapi介護過程 berpusat pada pengguna, bukan menjadi pengganti suara keluarga.</p>
  <p><strong>Intinya:</strong> 介護過程 selalu berpusat pada kehidupan yang diinginkan pengguna.</p>
</section>`],
  ['2018-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menafsirkan informasi dengan menggunakan pengetahuan介護福祉.</strong></p>
  <p>Assessment berarti mengumpulkan dan menganalisis informasi tentang pengguna untuk memahami masalah yang perlu diselesaikan. Dalam proses ini,介護福祉士 perlu menggunakan pengetahuan profesionalnya.</p>
  <p><strong>Pilihan 1 salah:</strong> Untuk memahami pengguna secara utuh, informasi yang tidak sesuai dengan harapan pengguna pun tetap perlu dikumpulkan.</p>
  <p><strong>Pilihan 2 salah:</strong> Kebutuhan keluarga tidak boleh lebih diprioritaskan daripada kebutuhan pengguna. Yang utama adalah pengguna sendiri.</p>
  <p><strong>Pilihan 4 salah:</strong> Masalah kehidupan ditentukan setelah informasi dikumpulkan dan dianalisis, bukan sebelum mengaitkan informasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Keinginan pengguna harus didengar sejak awal, lalu informasi dikumpulkan dan disusun.</p>
  <p><strong>Intinya:</strong> Assessment bukan sekadar mengumpulkan data, tetapi memahami makna data dengan pengetahuan介護.</p>
</section>`],
  ['2018-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Isi rencana harus realistis dan bisa dilaksanakan.</strong></p>
  <p>Rencana介護 harus berpusat pada pengguna dan dapat benar-benar dilakukan dalam kehidupan sehari-hari. Rencana yang terlalu ideal tetapi tidak realistis tidak akan membantu pengguna.</p>
  <p><strong>Pilihan 1 salah:</strong> Rencana sebelumnya tetap perlu dilihat. Bagian yang baik dan buruk dari rencana lama digunakan untuk memperbaiki rencana baru.</p>
  <p><strong>Pilihan 3 salah:</strong> Tujuannya bukan membentuk pengguna sesuai keinginan介護福祉職. Rencana harus berpusat pada pengguna.</p>
  <p><strong>Pilihan 4 salah:</strong> Rencana tidak boleh jauh dari harapan pengguna dan keluarga. Harapan mereka perlu dipertimbangkan.</p>
  <p><strong>Pilihan 5 salah:</strong> Keselamatan adalah prioritas utama. Efektivitas tidak boleh mengalahkan keselamatan.</p>
  <p><strong>Intinya:</strong> Rencana介護 yang baik harus aman, realistis, dapat dilakukan, dan sesuai kebutuhan pengguna.</p>
</section>`],
  ['2018-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Fakta dicatat apa adanya.</strong></p>
  <p>Catatan介護 digunakan bersama oleh petugas dan profesi terkait. Karena itu, isi catatan harus berupa fakta apa adanya, jelas, dan objektif.</p>
  <p><strong>Pilihan 2 salah:</strong> Catatan tidak ditulis dengan pensil karena bisa dihapus atau diubah. Gunakan pulpen yang tidak bisa dihapus. Jika salah, coret dengan dua garis, bukan menggunakan correction fluid.</p>
  <p><strong>Pilihan 3 salah:</strong> Catatan harus dibuat secepat mungkin pada hari yang sama. Jika ditunda beberapa hari, ingatan bisa menjadi tidak akurat.</p>
  <p><strong>Pilihan 4 salah:</strong> Perasaan pribadi介護福祉職 tidak perlu dicatat. Yang dicatat adalah fakta objektif, analisis, dan interpretasi profesional.</p>
  <p><strong>Pilihan 5 salah:</strong> Keterlibatan dengan profesi lain juga perlu dicatat karena penting untuk kerja tim.</p>
  <p><strong>Intinya:</strong> Catatan介護 harus objektif, segera, dan bisa dipercaya sebagai informasi bersama.</p>
</section>`],
  ['2018-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyusun informasi tentang pelaksanaan dukungan, lalu melakukan evaluasi.</strong></p>
  <p>Saat mengevaluasi介護過程, pertama-tama informasi tentang bagaimana dukungan sudah dilaksanakan perlu disusun. Setelah itu, barulah dinilai apakah tujuan tercapai dan apakah dukungan sudah tepat.</p>
  <p><strong>Pilihan 1 salah:</strong> Yang dievaluasi bukan kepuasan介護福祉職 terhadap rencana, tetapi pencapaian tujuan dan ketepatan dukungan.</p>
  <p><strong>Pilihan 3 salah:</strong> Jika ada beberapa tujuan jangka pendek, masing-masing harus dievaluasi secara terpisah, bukan digabung.</p>
  <p><strong>Pilihan 4 salah:</strong> Kriteria evaluasi harus ditetapkan sebelum pelaksanaan, bukan setelah selesai.</p>
  <p><strong>Pilihan 5 salah:</strong> Evaluasi bukan dilakukan oleh keluarga. Evaluasi dilakukan oleh介護福祉職 yang melaksanakan perawatan, dengan mempertimbangkan informasi terkait.</p>
  <p><strong>Intinya:</strong> Evaluasi harus berdasarkan informasi pelaksanaan dan kriteria yang sudah ditentukan sebelumnya.</p>
</section>`],
  ['2018-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menafsirkan kata-kata Eさん, "Saya punya tempat yang harus saya tuju."</strong></p>
  <p>Untuk memahami perilaku Eさん, petugas perlu mencari alasan di balik perilaku tersebut. Ucapan "saya punya tempat yang harus saya tuju" adalah informasi penting untuk memahami kebutuhan atau perasaan Eさん.</p>
  <p><strong>Pilihan 1 salah:</strong> Perasaan介護福祉職 yang dibentak bukan informasi utama untuk assessment pengguna.</p>
  <p><strong>Pilihan 2 salah:</strong> Berjalan di koridor itu sendiri bukan hal yang buruk. Menjadikannya sebagai masalah kehidupan secara langsung tidak tepat.</p>
  <p><strong>Pilihan 3 salah:</strong> Informasi bahwa hampir terjadi masalah dengan pengguna lain justru penting dan tidak boleh diabaikan.</p>
  <p><strong>Pilihan 5 salah:</strong> Membentak bisa memiliki alasan dari sisi pengguna. Tidak tepat langsung menyimpulkan bahwa Eさん berkepribadian pemarah.</p>
  <p><strong>Intinya:</strong> Dalam assessment demensia, cari makna di balik kata dan perilaku, jangan cepat memberi label negatif.</p>
</section>`],
  ['2018-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Waktu Fさん pergi ke toilet.</strong></p>
  <p>Tujuannya adalah memperbaiki inkontinensia urine. Karena Fさん kadang tidak sempat sampai ke toilet, informasi paling penting adalah kapan ia biasanya pergi atau ingin pergi ke toilet. Dengan informasi itu, petugas bisa mengajak ke toilet sebelum kebocoran terjadi.</p>
  <p><strong>Pilihan 1 salah:</strong> Latar belakang beban keluarga memang penting, tetapi tidak paling prioritas untuk tujuan memperbaiki inkontinensia.</p>
  <p><strong>Pilihan 2 salah:</strong> Kecemasan terhadap kehidupan fasilitas juga bukan informasi paling langsung untuk target inkontinensia.</p>
  <p><strong>Pilihan 3 salah:</strong> Bangun malam untuk ke toilet berbeda dari kondisi terbangun di tengah malam secara umum. Fokusnya adalah pola toilet.</p>
  <p><strong>Pilihan 5 salah:</strong> Teks menyebutkan Fさん bisa berjalan mandiri. Kekuatan tungkai bukan prioritas tertinggi saat ini.</p>
  <p><strong>Intinya:</strong> Untuk mengurangi inkontinensia, kumpulkan pola waktu berkemih agar toileting bisa dilakukan sebelum terlambat.</p>
</section>`],
  ['2018-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berdasarkan informasi dari volunteer pendengar, konfirmasi kebutuhan hidup Gさん sendiri.</strong></p>
  <p>Awalnya Gさん sangat bersemangat latihan berdiri agar bisa pulang. Setelah cucunya datang, ia kehilangan motivasi dan berkata sambil menangis bahwa tidak ada tempat untuk pulang. Karena itu, petugas perlu mengumpulkan informasi dan memastikan apa kebutuhan serta keinginan Gさん sebenarnya.</p>
  <p><strong>Pilihan 1 salah:</strong> Porsi makan memang menurun, tetapi perlu dicari dulu penyebab penurunan itu. Masalah utamanya tampak berkaitan dengan harapan pulang.</p>
  <p><strong>Pilihan 2 salah:</strong> Latihan berdiri belum berjalan cukup sebagai dasar evaluasi pemulihan. Fokus saat ini adalah perubahan motivasi dan kebutuhan hidup.</p>
  <p><strong>Pilihan 3 salah:</strong> Menata tempat tinggal setelah keluar belum tepat sebelum jelas apakah dan bagaimana Gさん ingin pulang.</p>
  <p><strong>Pilihan 4 salah:</strong> Sebelum memanggil cucu ke rapat layanan, informasi dari volunteer pendengar perlu dibagikan dan dikonfirmasi.</p>
  <p><strong>Intinya:</strong> Saat motivasi pengguna berubah drastis, pahami alasan dan kebutuhan hidupnya dulu sebelum menyusun tindakan.</p>
</section>`],
  ['2018-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Teori program penuaan menyatakan jumlah pembelahan sel manusia sudah ditentukan sebelumnya dan menyebabkan penuaan.</strong></p>
  <p>老化プログラム説 atau teori program penuaan menjelaskan bahwa jumlah pembelahan sel sudah ditentukan sebelumnya, dan hal itu memengaruhi umur serta proses penuaan.</p>
  <p><strong>Pilihan 1 salah:</strong> Error catastrophe theory menjelaskan penuaan karena mutasi pada gen dalam sel, hilangnya fungsi pembelahan sel, dan berakhirnya umur sel.</p>
  <p><strong>Pilihan 2 salah:</strong> Wear and tear theory menjelaskan bahwa zat-zat yang diperlukan untuk mempertahankan sel semakin habis sehingga terjadi penuaan. Ini bukan karena oksigen aktif.</p>
  <p><strong>Pilihan 3 salah:</strong> Free radical theory menjelaskan penuaan akibat free radical yang diproduksi oleh mitokondria.</p>
  <p><strong>Pilihan 4 salah:</strong> Functional decline theory menjelaskan penuaan karena vitalitas dan kemampuan tubuh menurun seiring usia.</p>
  <p><strong>Intinya:</strong> Untuk teori penuaan, hafalkan kata kuncinya: program = jumlah pembelahan sel sudah ditentukan.</p>
</section>`],
  ['2018-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. "Saya akan menahan pengobatan yang berat, jadi tolong selamatkan saya."</strong></p>
  <p>Kubler-Ross membagi proses penerimaan kematian menjadi lima tahap: denial and isolation, anger, bargaining, depression, dan acceptance.</p>
  <p>Tahap bargaining atau取り引き berarti seseorang seperti melakukan "tawar-menawar", misalnya bersedia menanggung pengobatan berat dengan harapan bisa diselamatkan.</p>
  <p><strong>Pilihan 1 salah:</strong> Marah karena bertanya "mengapa harus saya yang mati" adalah tahap anger.</p>
  <p><strong>Pilihan 2 salah:</strong> Merasa dirinya tidak akan mati adalah tahap denial and isolation.</p>
  <p><strong>Pilihan 4 salah:</strong> Menerima kematian dengan tenang adalah tahap acceptance.</p>
  <p><strong>Pilihan 5 salah:</strong> Merasa putus asa karena berpikir tidak bisa tertolong lagi adalah tahap depression.</p>
  <p><strong>Intinya:</strong> Bargaining adalah tahap ketika orang berharap nasibnya berubah melalui semacam tawar-menawar.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 061-070.`);
