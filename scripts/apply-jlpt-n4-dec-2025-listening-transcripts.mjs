import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-december-2025/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N4' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for dec-2025 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (53) ans=D
  53: {
    questionTranslation: "Di sebuah restoran, pelanggan dan pelayan sedang berbicara. Jaket apa yang akan diberikan pelayan?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pelanggan wanita mengucapkan terima kasih atas makanan yang lezat, lalu meminta pelayan mengambilkan jaketnya: 'Jaket abu-abu dengan kancing hitam' (グレーの、ボタンが黒いコート). Pelayan menjawab 'Baik' dan mengambilkan jaket tersebut. Gambar yang benar menunjukkan jaket abu-abu dengan kancing hitam. Jawaban D.",
  },

  // Q2 (54) ans=B
  54: {
    questionTranslation: "Istri dan suami sedang berbicara. Apa yang akan dilakukan suami setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Istri memberitahu bahwa Dina akan datang ke rumah. Istri akan menjemput Dina di stasiun dengan mobil, dan saat pulang akan membuat teh. Istri meminta suami mendidihkan air (お湯を沸かしておいて). Suami menawarkan untuk menjemput, tapi istri menolak karena akan membeli sushi bersama Dina. Jadi tugas suami adalah mendidihkan air. Jawaban B.",
  },

  // Q3 (55) ans=A
  55: {
    questionTranslation: "Di kantor, seorang wanita dan manajer departemen sedang berbicara. Siapa yang akan dihubungi wanita pertama kali setelah ini?",
    optionTranslations: ["山本やまもとさん (Yamamoto-san)", "かちょう (Kepala seksi)", "かちょうのおくさん (Istri kepala seksi)", "いしゃ (Dokter)"],
    rationale: "Yamamoto-san menelepon bahwa rapat di pabrik akan segera dimulai, tetapi kepala seksi belum datang. Manajer menjelaskan bahwa istri kepala seksi mengabarkan kepala seksi demam sejak pagi dan sedang di rumah sakit, tetapi dokter bilang tidak masalah. Manajer menyuruh wanita memberitahu Yamamoto-san bahwa manajer akan segera datang ke pabrik. Jadi wanita pertama-tama akan menghubungi Yamamoto-san. Jawaban A.",
  },

  // Q4 (56) ans=C
  56: {
    questionTranslation: "Di depan bangunan, guru sedang berbicara kepada siswa. Apa yang dilakukan siswa dengan sepatu mereka saat masuk bangunan?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru menjelaskan bahwa mereka akan mengunjungi bangunan tua berusia 200 tahun lebih. Saat masuk, sepatu harus dilepas. Di pintu masuk tersedia kantong, jadi siswa harus melepas sepatu, memasukkannya ke kantong, dan membawanya sendiri ke dalam bangunan. Jangan gunakan rak sepatu karena pintu masuk sempit dan sepatu yang ditinggal akan mengganggu orang lain. Jawaban C: sepatu dilepas, dimasukkan ke kantong, dan dibawa sendiri.",
  },

  // Q5 (57) ans=B
  57: {
    questionTranslation: "Di sekolah bahasa Jepang, guru dan mahasiswa pria asing sedang berbicara. Apa yang akan dilakukan mahasiswa pria asing pada hari kelas terakhir?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru memberitahu John bahwa pada hari kelas terakhir, anak-anak sekolah dasar akan berkunjung dan ingin bernyanyi bersama. Guru meminta John bermain gitar (ギターを弾いて) karena John pernah memainkannya dengan sangat baik. Guru akan bermain piano. John dengan antusias menerima tugas tersebut. Anak-anak akan menunjukkan tarian. Jadi John akan bermain gitar pada hari kelas terakhir. Jawaban B.",
  },

  // Q6 (58) ans=C
  58: {
    questionTranslation: "Melalui telepon, petugas rumah sakit dan pria sedang berbicara. Jam berapa pria harus pergi ke rumah sakit besok?",
    optionTranslations: ["午前ごぜん8時じ (Pukul 08.00 pagi)", "午前ごぜん8時じ45分ふん (Pukul 08.45 pagi)", "午後ごご6時じ45分ふん (Pukul 18.45 sore)", "午後ごご7時じ (Pukul 19.00 malam)"],
    rationale: "Pria ingin membuat janji temu sebelum kerja, bertanya jam 8 pagi. Rumah sakit bilang pagi baru buka dari jam 8:45. Pria bertanya lagi sore sekitar jam 6, rumah sakit menawarkan jam 7 malam. Pria setuju jam 7. Rumah sakit mengingatkan untuk datang 15 menit sebelum waktu janji temu. Jadi 19:00 dikurangi 15 menit = 18:45 (午後6時45分). Jawaban C.",
  },

  // Q7 (59) ans=D
  59: {
    questionTranslation: "Di dapur, mahasiswi asing dan mahasiswa pria sedang berbicara. Apa yang akan dilakukan mahasiswi asing terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Mereka akan membuat tempura sayur. Pria bilang potong sayur nanti saja. Mereka perlu menyiapkan tepung terigu, air, dan telur. Air perlu didinginkan dengan es, tapi pria yang akan mengurus air. Pria meminta mahasiswi memecahkan telur (卵を割って) dan memasukkannya ke dalam mangkuk besar — satu butir saja. Nanti air dingin akan ditambahkan ke telur, lalu dimasukkan ke tepung terigu. Jadi tugas pertama mahasiswi adalah memecahkan telur. Jawaban D.",
  },

  // Q8 (60) ans=A
  60: {
    questionTranslation: "Di kantor, kepala seksi dan seorang wanita sedang berbicara. Apa yang harus dilakukan wanita setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Kepala seksi bertanya apakah wanita sudah menyalin dokumen rapat. Wanita sudah dan meletakkannya di meja kepala seksi. Kepala seksi meminta wanita menyalin dokumen tambahan dengan jumlah yang sama. Wanita menawarkan menyiapkan teh dan bento, tetapi teh sudah di meja dan bento sudah dipesan orang lain. Kepala seksi juga meminta menyiapkan komputer yang bisa memutar DVD di ruang rapat. Namun wanita bilang komputer departemen tidak bisa memutar DVD, jadi kepala seksi akan menggunakan komputernya sendiri. Tugas wanita tinggal menyalin dokumen tambahan. Jawaban A.",
  },

  // ── PROBLEM 2 ──

  // Q1 (61) ans=D
  61: {
    questionTranslation: "Wanita dan pria sedang berbicara. Di mana mereka akan bertemu?",
    optionTranslations: ["ホテルの入口 (Pintu masuk hotel)", "ホテルの喫茶店 (Kafe di hotel)", "駅の出口 (Pintu keluar stasiun)", "駅前の喫茶店 (Kafe di depan stasiun)"],
    rationale: "Mereka berencana pergi ke pesta di Hotel Sakura bulan depan. Pria mengusulkan bertemu di pintu masuk hotel, tetapi pria tidak yakin lokasinya. Wanita menawarkan bertemu di pintu keluar stasiun, tetapi pria bilang stasiun ramai. Akhirnya wanita mengusulkan bertemu di kafe di depan stasiun (駅前の喫茶店) dan pria setuju. Jawaban D.",
  },

  // Q2 (62) ans=C
  62: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara. Mengapa pria memutuskan tinggal di kota Yamakawa?",
    optionTranslations: ["会社から近いから (Karena dekat dari kantor)", "交通が便利だから (Karena transportasi nyaman)", "安いスーパーが多いから (Karena banyak supermarket murah)", "友だちが住んでいるから (Karena teman tinggal di sana)"],
    rationale: "Pria pindah ke kota Yamakawa minggu lalu. Wanita bertanya karena commute ke kantor pasti lama. Pria menjawab bahwa bus sedikit dan transportasi memang tidak nyaman, tetapi ada banyak supermarket murah (安いスーパーがたくさんある). Kemarin teman berkunjung dan kaget saat melihat harga belanjaan yang murah. Jadi alasan pria tinggal di sana adalah banyaknya supermarket murah. Jawaban C.",
  },

  // Q3 (63) ans=D
  63: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara. Mengapa wanita tidak bisa pergi ke pernikahan Sato-san?",
    optionTranslations: ["さとうさんをよく知らないから (Karena tidak kenal dekat Sato-san)", "仕事の予定があるから (Karena ada jadwal kerja)", "日本のしゅうかんがわからないから (Karena tidak tahu kebiasaan Jepang)", "弟のけっこん式に出るから (Karena menghadiri pernikahan adik laki-laki)"],
    rationale: "Wan-san sebenarnya sangat ingin pergi ke pernikahan Sato-san karena sering bekerja bersama dan ingin melihat kebiasaan pernikahan Jepang. Namun pada hari yang sama ada pernikahan adik laki-lakinya di negara asal, sehingga dia harus pulang. Jadi alasan wanita tidak bisa pergi adalah karena ada pernikahan adiknya. Jawaban D.",
  },

  // Q4 (64) ans=B
  64: {
    questionTranslation: "Di department store, pria dan pelayan wanita sedang berbicara. Kemeja apa yang dipilih pria?",
    optionTranslations: ["あかの小ちいさいシャツ (Kemeja merah kecil)", "あかの大おおきいシャツ (Kemeja merah besar)", "きいろの小ちいさいシャツ (Kemeja kuning kecil)", "きいろの大おおきいシャuts (Kemeja kuning besar)"],
    rationale: "Pria bertanya tentang kemeja merah, apakah ada yang lebih kecil. Pelayan bilang kemeja merah yang kecil sudah habis, tetapi kemeja kuning tersedia ukuran kecil dan besar. Pelayan menyarankan kuning terang cocok untuk pria. Pria mengakui kuning bagus, tetapi akhirnya memilih merah (やっぱり赤にしよう) karena warna favoritnya, meskipun sedikit besar. Jawaban B: kemeja merah besar.",
  },

  // Q5 (65) ans=A
  65: {
    questionTranslation: "Mahasiswa pria asing dan mahasiswi asing sedang berbicara. Apa yang akan dilakukan mahasiswi asing untuk pertama kalinya?",
    optionTranslations: ["たたみのへやに泊まること (Menginap di kamar tatami)", "おんせんに入ること (Mandi onsen)", "スキーをすること (Bermain ski)", "そばを作ること (Membuat soba)"],
    rationale: "Lin-san sangat senang karena bisa menginap di kamar tatami (畳の部屋に泊まれる). Sebelumnya saat ke onsen dengan teman, dia menginap di hotel biasa — jadi belum pernah menginap di kamar tatami. Dia juga sudah pernah main ski tahun lalu di Jepang. Untuk membuat soba, dia sudah pernah mencoba di rumah teman yang punya toko soba. Jadi yang pertama kali dilakukan Lin-san adalah menginap di kamar tatami. Jawaban A.",
  },

  // Q6 (66) ans=A
  66: {
    questionTranslation: "Di TV, pembawa acara dan pria sedang berbicara tentang robot penyedot debu. Apa yang dilihat pria sehingga dia membuat penyedot debu ini?",
    optionTranslations: ["掃除きに話はなす母はは (Ibu yang berbicara pada penyedot debu)", "うたいながら掃除する妻 (Istri bernyanyi sambil membersihkan)", "掃除機で遊ぶ娘 (Anak perempuan bermain dengan penyedot debu)", "掃除機のおとを聞く猫 (Kucing mendengar suara penyedot debu)"],
    rationale: "Ide penyedot debu yang bisa bicara berasal dari masa kecil pria. Saat kecil, dia melihat ibunya berbicara kepada penyedot debu sambil membersihkan ('Bengkok, jalan' — 曲るよ、行くよ). Dia berpikir ingin membuat penyedot debu yang bisa menjawab saat diajak bicara. Sekarang di rumahnya, istri bernyanyi bersama penyedot debu, anak bermain di sekitarnya, dan kucing pun datang — tetapi inspirasi awalnya adalah melihat ibunya berbicara pada penyedot debu. Jawaban A.",
  },

  // Q7 (67) ans=C
  67: {
    questionTranslation: "Sedang mendengarkan seorang teman berbicara di telepon. Apa yang diminta orang itu kepada Anna?",
    optionTranslations: ["音楽学校を教えて (Memberi tahu sekolah musik)", "アパートを見つけて (Menemukan apartemen)", "国の友だちを紹介して (Memperkenalkan teman di negaranya)", "ことばの勉強を手伝って (Membantu belajar bahasa)"],
    rationale: "Teman Anna akan masuk sekolah musik di negara asal Anna tahun depan. Dia ingin mencari apartemen tempat bisa bermain biola, tetapi sulit mencari sendiri. Karena Anna tinggal di Jepang dan tidak bisa membantu langsung, teman Anna meminta diperkenalkan teman yang tinggal di negara sana yang bisa membantu mencarikan apartemen. Teman Anna bilang bisa sedikit bahasa lokal, jadi tidak masalah walau teman yang diperkenalkan tidak bisa bahasa Jepang. Yang diminta adalah memperkenalkan teman di negara asalnya. Jawaban C.",
  },

  // ── PROBLEM 3 ──

  // Q1 (68) ans=C
  68: {
    questionTranslation: "Di kereta api, seorang wanita menjatuhkan tiketnya. Apa yang sebaiknya Anda katakan?",
    optionTranslations: ["拾うましたか？ (Apakah sudah memungut?)", "なくしました (Saya kehilangan)", "落ちましたよ (Tasnya jatuh)"],
    rationale: "Saat melihat seseorang menjatuhkan barang, dalam bahasa Jepang yang tepat adalah memberitahu orang tersebut bahwa barangnya jatuh menggunakan 「落ちましたよ」 (Jatuh/Tasnya jatuh). Opsi 1 tidak tepat karena menggunakan bentuk lampau. Opsi 2 'Saya kehilangan' adalah kalimat untuk diri sendiri, bukan untuk memberi tahu orang lain. Jawaban C.",
  },

  // Q2 (69) ans=B
  69: {
    questionTranslation: "Saat ini Anda berada di perpustakaan. Perpustakaan tutup jam 7. Apa yang Anda katakan kepada teman?",
    optionTranslations: ["図書館に急ぎましょう (Ayo buru-buru ke perpustakaan)", "そろそろ出たほうがいいですね (Sebaiknya kita segera keluar)", "今しまったところです (Baru saja tutup)"],
    rationale: "Karena Anda sudah berada di dalam perpustakaan dan perpustakaan akan tutup jam 7, maka yang tepat adalah mengajak teman untuk segera keluar: 「そろそろ出たほうがいいですね」 (Sebaiknya kita segera keluar). Opsi 1 salah karena 'ke perpustakaan' padahal sudah di dalam. Opsi 3 salah karena perpustakaan belum tutup, baru akan tutup. Jawaban B.",
  },

  // Q3 (70) ans=A
  70: {
    questionTranslation: "Banyak orang berkumpul. Anda ingin tahu alasan mereka berkumpul. Apa yang sebaiknya Anda katakan?",
    optionTranslations: ["何かあったんですか？ (Apakah terjadi sesuatu?)", "これはどうですか？ (Bagaimana dengan ini?)", "どんなことについてですか？ (Tentang apa?)"],
    rationale: "Saat melihat banyak orang berkumpul dan ingin tahu alasannya, yang paling tepat adalah bertanya 「何かあったんですか？」 (Apakah terjadi sesuatu?). Opsi 2 'Bagaimana dengan ini?' tidak relevan. Opsi 3 'Tentang apa?' terlalu umum dan tidak natural dalam konteks melihat kerumunan orang. Jawaban A.",
  },

  // Q4 (71) ans=B
  71: {
    questionTranslation: "Anda memiliki tiket pertandingan bisbol. Anda ingin pergi menonton bersama teman. Apa yang sebaiknya Anda katakan?",
    optionTranslations: ["野球のチケットくれない？ (Mau beri aku tiket bisbol?)", "野球の試合見に行かない？ (Mau pergi nonton pertandingan bisbol?)", "一緒に野球しない？ (Mau main bisbol bersama?)"],
    rationale: "Karena Anda sudah memiliki tiket dan ingin mengajak teman menonton bersama, kalimat yang tepat adalah 「野球の試合見に行かない？」 (Mau pergi nonton pertandingan bisbol?). Opsi 1 meminta tiket, padahal tiket sudah dimiliki. Opsi 3 mengajak bermain bisbol, bukan menonton. Jawaban B.",
  },

  // Q5 (72) ans=A
  72: {
    questionTranslation: "Anda sedang mencari kursi kosong bersama teman. Ada seseorang yang baru saja akan pergi. Apa yang Anda katakan kepada teman?",
    optionTranslations: ["あそこ二人座れるよ (Di sana kita berdua bisa duduk)", "あっちの席かもしれないよ (Mungkin kursi di sana)", "あのいすをふたつくれるよ (Mereka akan memberi dua kursi itu)"],
    rationale: "Saat melihat seseorang baru saja meninggalkan kursi, yang tepat adalah memberitahu teman bahwa ada tempat duduk untuk berdua: 「あそこ二人座れるよ」 (Di sana kita berdua bisa duduk). Opsi 2 menggunakan 'mungkin' yang tidak tepat karena sudah jelas kursi akan kosong. Opsi 3 salah karena meminta orang lain memberikan kursi, padahal cukup menempati kursi yang ditinggalkan. Jawaban A.",
  },

  // ── PROBLEM 4 ──

  // Q1 (73) ans=B
  73: {
    questionTranslation: "Dari sini ke stasiun, bagaimana cara kita pergi?",
    optionTranslations: ["うん、駅まで行くよ (Ya, aku akan ke stasiun)", "近いから歩こう (Karena dekat, ayo jalan kaki)", "電車に乗るからだよ (Karena aku naik kereta)"],
    rationale: "Pertanyaan menanyakan cara pergi dari sini ke stasiun. Jawaban yang tepat adalah 「近いから歩こう」 (Karena dekat, ayo jalan kaki) karena memberikan solusi langsung. Opsi 1 hanya mengatakan akan ke stasiun tanpa menjawab bagaimana caranya. Opsi 3 menjawab tentang naik kereta, bukan tentang cara ke stasiun. Jawaban B.",
  },

  // Q2 (74) ans=C
  74: {
    questionTranslation: "Apakah Anda sudah makan siang hari ini sebelum datang?",
    optionTranslations: ["もう来ました (Sudah datang)", "いいですね、そうしましょう (Bagus, ayo begitu saja)", "まだ食べていません (Belum makan)"],
    rationale: "Pertanyaan menanyakan apakah sudah makan siang sebelum datang. Jawaban yang tepat adalah 「まだ食べていません」 (Belum makan) karena menjawab pertanyaan dengan langsung. Opsi 1 'Sudah datang' tidak menjawab tentang makan. Opsi 2 'Bagus, ayo begitu' adalah respons terhadap ajakan, bukan pertanyaan. Jawaban C.",
  },

  // Q3 (75) ans=A
  75: {
    questionTranslation: "Terima kasih sudah bertugas di resepsionis. Saya akan menggantikanmu sebentar.",
    optionTranslations: ["ありがとうございます、でも大丈夫です (Terima kasih, tapi saya tidak apa-apa)", "すみませんが、どこにかえますか (Maaf, di mana saya bisa menukarnya?)", "ちょっと手伝えないんです (Saya tidak bisa membantu)"],
    rationale: "Seseorang menawarkan diri untuk menggantikan tugas di resepsionis. Jawaban yang tepat adalah 「ありがとうございます、でも大丈夫です」 (Terima kasih, tapi saya tidak apa-apa) karena menolak tawaran dengan sopan. Opsi 2 salah karena 'menukar' tidak sesuai konteks. Opsi 3 'Tidak bisa membantu' tidak tepat karena ini adalah tawaran bantuan, bukan permintaan. Jawaban A.",
  },

  // Q4 (76) ans=B
  76: {
    questionTranslation: "Ah, Tom-san, ini Tanaka. Apakah Anda masih ingat saya?",
    optionTranslations: ["ああ、こちらこそどうぞよろしく (Ah, saya juga, salam kenal)", "ああ、お久しぶりです (Ah, sudah lama tidak bertemu)", "ああ、覚えませんでした (Ah, saya tidak ingat)"],
    rationale: "Seseorang menyapa Tom dan bertanya apakah Tom ingat dengannya. Jawaban yang tepat adalah 「ああ、お久しぶりです」 (Ah, sudah lama tidak bertemu) karena menunjukkan bahwa Tom mengingat orang tersebut. Opsi 1 'Salam kenal' digunakan saat pertama kali bertemu, bukan saat dipertemukan kembali. Opsi 3 menggunakan bentuk lampau negatif yang tidak natural. Jawaban B.",
  },

  // Q5 (77) ans=B
  77: {
    questionTranslation: "Di universitas ini, berapa jumlah total mahasiswa?",
    optionTranslations: ["全部かどうかわかりません (Saya tidak tahu apakah semua)", "だいたい一万人です (Kurang lebih 10.000 orang)", "夜9時ぐらいまでいます (Mereka ada sampai jam 9 malam)"],
    rationale: "Pertanyaan menanyakan jumlah total mahasiswa di universitas. Jawaban yang tepat adalah 「だいたい一万人です」 (Kurang lebih 10.000 orang) karena langsung menjawab pertanyaan jumlah. Opsi 1 salah karena mengartikan '全部' (semua) secara literal, bukan menjawab jumlah. Opsi 3 salah karena menjawab tentang waktu, bukan jumlah. Jawaban B.",
  },

  // Q6 (78) ans=A
  78: {
    questionTranslation: "Pesta hari ini, John mungkin tidak datang, lho.",
    optionTranslations: ["えっ？昨日は来ると言っていたよ (Eh? Kemarin dia bilang mau datang)", "よかった、来るんだ (Syukurlah, dia datang)", "そう。来ることになったんだね (Oh, jadi sudah diputuskan dia datang)"],
    rationale: "Seseorang memberitahu bahwa John mungkin tidak datang ke pesta. Respon yang tepat adalah 「えっ？昨日は来ると言っていたよ」 (Eh? Kemarin dia bilang mau datang) karena menunjukkan kejutan dan mengingatkan bahwa sebelumnya John sudah mengatakan akan datang. Opsi 2 'Syukurlah' tidak tepat karena berita ini bukan kabar baik. Opsi 3 'Jadi sudah diputuskan dia datang' tidak sesuai karena beritanya adalah John mungkin tidak datang. Jawaban A.",
  },

  // Q7 (79) ans=C
  79: {
    questionTranslation: "Sudah setengah tahun sejak Anda datang ke Jepang. Apakah Anda sudah terbiasa dengan kehidupan di Jepang?",
    optionTranslations: ["もうしました (Sudah saya lakukan)", "あまりないです (Belum terlalu)", "ええ、やっと (Ya, akhirnya)"],
    rationale: "Pertanyaan menanyakan apakah sudah terbiasa hidup di Jepang setelah setengah tahun. Jawaban yang tepat adalah 「ええ、やっと」 (Ya, akhirnya) karena menunjukkan proses adaptasi yang memakan waktu hingga akhirnya terbiasa. Opsi 1 'Sudah saya lakukan' tidak natural untuk konteks ini. Opsi 2 'Belum terlalu' bisa saja tepat, tetapi 「やっと」 (akhirnya) lebih natural untuk mengekspresikan perasaan setelah setengah tahun beradaptasi. Jawaban C.",
  },

  // Q8 (80) ans=A
  80: {
    questionTranslation: "Bisakah Anda segera mengantarkan dokumen ini kepada kepala seksi?",
    optionTranslations: ["あっ、はい。すぐ届けます (Ah, baik. Saya akan segera mengantarkannya)", "あっ、はい。すぐ作ります (Ah, baik. Saya akan segera membuatnya)", "あっ、はい。すぐ読みます (Ah, baik. Saya akan segera membacanya)"],
    rationale: "Seseorang diminta mengantarkan dokumen dengan segera kepada kepala seksi. Jawaban yang tepat adalah 「あっ、はい。すぐ届けます」 (Ah, baik. Saya akan segera mengantarkannya) karena menanggapi permintaan mengantarkan dokumen dengan konfirmasi akan segera mengantarnya. Opsi 2 'Membuat' tidak tepat karena dokumennya sudah ada. Opsi 3 'Membaca' tidak sesuai dengan permintaan untuk mengantarkan. Jawaban A.",
  },
};

let updated = 0, skipped = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }
  const structured = buildStructuredHtml(row, ov);
  if (!APPLY) {
    console.log("[DRY] order " + row.order_index + " Q" + row.question_number + " ans=" + row.correct_answer);
    continue;
  }
  await sql`UPDATE nihonez_questions SET explanation_id = ${structured}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
  updated++;
}

console.log(`Updated: ${updated}, Skipped: ${skipped}`);
await sql.end();

function buildStructuredHtml(row, ov) {
  const opts = typeof row.options === 'string' ? JSON.parse(row.options) : row.options;
  let html = '<div class="listening-structured">\n<h2>Soal</h2>\n<p>' + ov.questionTranslation + '</p>\n<h2>Pilihan Jawaban</h2>\n<ul>\n';
  const labels = ['A', 'B', 'C', 'D'];
  for (let i = 0; i < opts.length; i++) {
    html += '<li><strong>' + labels[i] + '.</strong> ' + opts[i] + (ov.optionTranslations[i] ? ' — ' + ov.optionTranslations[i] : '') + '</li>\n';
  }
  html += '</ul>\n<h2>Jawaban Benar</h2>\n<p><strong>' + row.correct_answer + '</strong></p>\n<h2>Penjelasan</h2>\n<p>' + ov.rationale + '</p>\n</div>';
  return html;
}

function loadEnvFiles() {
  for (const file of [".env.local", ".env"]) {
    try {
      const content = fs.readFileSync(file, "utf8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIdx = trimmed.indexOf("=");
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}