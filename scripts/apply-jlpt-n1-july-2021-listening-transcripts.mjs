import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-july-2021";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2021/";
const TRANSCRIPT_SOURCE = "https://www.scribd.com/document/725742518/Script-Listening-JLPT-N1-T7-2021";
const DATA_PATH = "scripts/data/jlpt-n1-july-2021-listening-transcripts.json";
const apply = process.argv.includes("--apply");
const dryRun = process.argv.includes("--dry-run");
if (apply === dryRun) throw new Error("Pass exactly one mode: --dry-run or --apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const transcripts = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const configs = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6104", mondai: 1, number: 1, answer: "C",
    options: ["前日までに郵便で", "前日までに劇場の窓口で", "当日、劇場の券売機で", "当日、劇場の窓口で"],
    questionJa: "男の人はチケットをどのように受け取りますか。",
    questionId: "Bagaimana pria itu akan menerima tiketnya?",
    optionTranslations: ["Melalui pos sehari sebelumnya", "Di loket teater sehari sebelumnya", "Di mesin tiket teater pada hari itu", "Di loket teater pada hari itu"],
    translation: `Narator: Seorang pria memesan tiket pertunjukan drama melalui telepon. Bagaimana pria itu akan menerima tiketnya?
Wanita: Ya, pesanan Anda sudah kami terima. Saya akan menjelaskan cara pengambilan tiket.
Pria: Ya.
Wanita: Jika masih 8 hari atau lebih sebelum hari pertunjukan, kami mengirimnya melalui pos, tetapi karena sudah tinggal 6 hari, silakan ambil di mesin tiket yang terletak di samping loket saat Anda datang ke teater pada hari itu. Untuk itu, nomor reservasi diperlukan. Nomor reservasi Anda adalah 134, mohon dicatat.
Pria: Maaf, hari itu pasti ramai. Bolehkah saya mengambilnya sehari sebelumnya?
Wanita: Mohon maaf, tiket yang sudah dipesan hanya bisa diterbitkan pada hari itu.
Pria: Oh, begitu ya.
Narator: Bagaimana pria itu akan menerima tiketnya?`,
    rationale: "Petugas menjelaskan bahwa karena sudah kurang dari 8 hari sebelum pertunjukan, tiket tidak dapat dikirim melalui pos. Pria harus mengambilnya di mesin tiket di teater pada hari pertunjukan. Pria bertanya apakah bisa mengambil sehari sebelumnya, tetapi ditolak. Jadi jawaban C benar.",
    points: ["公演日まで８日以上ある場合 berarti jika masih 8 hari atau lebih sebelum hari pertunjukan.", "券売機 berarti mesin tiket, bukan loket.", "その日でないとできない menegaskan bahwa hanya bisa dilakukan pada hari itu."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6105", mondai: 1, number: 2, answer: "A",
    options: ["健康保険証を取ってくる", "ふんしつとどけに記入する", "予約していた本を受け取る", "カード再発行の申込書に記入する"],
    questionJa: "女の人はこの後、まず何をしますか。",
    questionId: "Apa yang pertama-tama akan dilakukan wanita itu setelah ini?",
    optionTranslations: ["Mengambil kartu asuransi kesehatan", "Mengisi formulir laporan kehilangan", "Mengambil buku yang sudah dipesan", "Mengisi formulir permohonan penerbitan kartu baru"],
    translation: `Narator: Seorang wanita dan petugas perpustakaan berbicara di perpustakaan. Apa yang pertama-tama akan dilakukan wanita itu setelah ini?
Wanita: Maaf, sepertinya kartu anggota saya hilang. Bisakah saya membuat kartu baru hari ini?
Pria: Kehilangan ya. Pertama-tama, kami akan menerbitkan kartu sementara yang berlaku selama 1 bulan. Apakah Anda membawa sesuatu yang dapat membuktikan alamat dan nama Anda?
Wanita: Sekarang tidak membawa, tetapi rumah saya dekat, jadi saya bisa segera mengambilnya. Apakah kartu asuransi kesehatan bisa?
Pria: Ya. Oh, Anda juga perlu mengisi formulir laporan kehilangan, tetapi sebaiknya ambil dulu barang yang diperlukan.
Wanita: Baik. Apakah kartu sementara ada batasannya? Saya punya buku yang sudah dipesan dan seharusnya sudah tiba, jadi saya sangat ingin mengambilnya hari ini.
Pria: Ada batasan pada layanan pemesanan internet, tetapi tidak ada batasan peminjaman. Buku yang Anda pesan juga bisa dipinjam hari ini.
Wanita: Oh ya. Tapi kartu sementara bukan kartu resmi, kan?
Pria: Ya. Selama menggunakan kartu sementara, bisakah Anda mencari kartu yang hilang sekali lagi? Jika dalam 1 bulan tidak ditemukan, silakan datang ke loket perpustakaan ini. Anda akan diminta mengisi formulir permohonan penerbitan kartu baru.
Wanita: Baik.
Narator: Apa yang pertama-tama akan dilakukan wanita itu setelah ini?`,
    rationale: "Petugas perpustakaan mengatakan bahwa sebelum mengisi formulir laporan kehilangan, sebaiknya wanita mengambil barang yang diperlukan terlebih dahulu. Karena wanita bertanya apakah kartu asuransi kesehatan bisa digunakan dan petugas menyetujuinya, maka hal pertama yang harus dilakukan adalah mengambil kartu asuransi kesehatan. Jawaban A benar.",
    points: ["先に必要なものをお持ちいただくのがいいですね menunjukkan prioritas: ambil dokumen dulu.", "仮のカード berarti kartu sementara, bukan kartu resmi.", "紛失届 berarti formulir laporan kehilangan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6106", mondai: 1, number: 3, answer: "C",
    options: ["学内のゴミを拾う", "ポスターを張る場所を増やす", "ゴミを捨てないように呼びかける", "サークルで新しい取り組みを提案する"],
    questionJa: "男の学生はこれから何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan mahasiswa pria setelah ini?",
    optionTranslations: ["Memungut sampah di dalam kampus", "Menambah tempat pemasangan poster", "Mengajak orang agar tidak membuang sampah", "Mengusulkan upaya baru di lingkaran kegiatan"],
    translation: `Narator: Seorang mahasiswi dan mahasiswa dari lingkaran kegiatan keindahan lingkungan berbicara di universitas. Apa yang harus dilakukan mahasiswa pria setelah ini?
Pria: Senior, sampah masih berserakan di dalam kampus ya.
Wanita: Ya. Poster larangan membuang sampah sudah dipasang di berbagai tempat di universitas, tapi hasilnya kurang.
Pria: Teman-teman bilang posternya sangat mencolok, apakah kita pasang lebih banyak?
Wanita: Menambah poster tidak akan menghilangkan sampah sepenuhnya. Coba kamu ajak orang-orang di depan umum.
Pria: Maksudnya saya berbicara dengan mikrofon, "Wahai semua, sampah harus dimasukkan ke tempat sampah!"?
Wanita: Hmm, anggota lain mengusulkan untuk memungut sampah di waktu luang antar kuliah.
Pria: Oh begitu. Mau dicoba?
Wanita: Tapi kalau hanya anggota saja yang melakukannya... kesadaran seluruh universitas harus ditingkatkan.
Pria: Memang. Kalau dianggap "mereka hebat ya" dan dilihat sebagai urusan orang lain, itu merepotkan.
Wanita: Bukan memungut sampah, tapi menargetkan kondisi tidak ada sampah yang perlu dipungut, bukan?
Pria: Makanya kita membuat poster.
Wanita: Nah, akhirnya pakai mikrofon saja?
Pria: Tapi tolong ajak anggota lain juga.
Wanita: Tentu. Tapi coba sendiri dulu. Lalu bagaimana kalau kamu usulkan ke anggota lingkaran?
Pria: Baik.
Narator: Apa yang harus dilakukan mahasiswa pria setelah ini?`,
    rationale: "Wanita akhirnya memutuskan untuk menggunakan mikrofon dan meminta mahasiswa pria mencoba sendiri terlebih dahulu sebelum mengusulkan ke anggota lain. Jadi tugas pertamanya adalah berbicara di depan umum agar orang tidak membuang sampah. Jawaban C benar.",
    points: ["呼びかける berarti mengajak atau menyerukan.", "拾うごみがない状態を目指すべき menunjukkan tujuan akhir: tidak ada sampah.", "１度１人でやってみて menegaskan bahwa mahasiswa harus mencoba sendiri dulu."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6107", mondai: 1, number: 4, answer: "B",
    options: ["今月の給与の計算", "毎日の売り上げの計算", "取引き先への代金の支払い", "客への請求書の作成"],
    questionJa: "男の人は今日から何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan pria itu mulai hari ini?",
    optionTranslations: ["Menghitung gaji bulan ini", "Menghitung penjualan harian", "Membayar biaya ke klien", "Membuat faktur untuk pelanggan"],
    translation: `Narator: Seorang atasan wanita dan bawahan pria berbicara di perusahaan. Apa yang harus dilakukan pria itu mulai hari ini?
Wanita: Ito, boleh sebentar? Morikawa menelepon, katanya patah tulang dan kemarin masuk rumah sakit.
Pria: Ya? Begitu ya.
Wanita: Katanya bisa keluar sekitar 1 minggu kalau cepat, tapi saya minta tolong kamu mengerjakan sebagian pekerjaan Morikawa.
Pria: Baik. Yang mendesak adalah perhitungan gaji ya?
Wanita: Perhitungan gaji bulan ini sudah selesai, tetapi pekerjaan harian perlu dibagi mulai hari ini, yaitu menghitung penjualan harian dan membayar biaya ke rekanan.
Pria: Baik.
Wanita: Saya minta tolong salah satunya saja. Baiklah, bagian pembayaran saya yang mengerjakan.
Pria: Baik. Oh, saya juga bisa mengerjakan pembuatan faktur untuk pelanggan yang biasa dilakukan Morikawa.
Wanita: Terima kasih. Itu sudah saya tugaskan ke orang lain. Maaf di saat sibuk, tapi tolong ya.
Narator: Apa yang harus dilakukan pria itu mulai hari ini?`,
    rationale: "Wanita membagi pekerjaan harian Morikawa: penjualan harian dan pembayaran ke rekanan. Wanita mengambil bagian pembayaran, jadi pria mendapat bagian menghitung penjualan harian. Faktur untuk pelanggan sudah dikerjakan oleh orang lain. Jawaban B benar.",
    points: ["日々発生する業務 berarti pekerjaan yang timbul setiap hari.", "支払いの方を私がやります menunjukkan wanita mengambil bagian pembayaran.", "他の人に頼みましたから menandakan faktur sudah dialihkan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6108", mondai: 1, number: 5, answer: "D",
    options: ["レジでの対応の仕方", "注文の取り方", "料理の出し方", "食器の洗い方"],
    questionJa: "女の人は新しいバイトの人にまず何を教えなければなりませんか。",
    questionId: "Apa yang harus diajarkan wanita itu kepada pekerja paruh waktu baru?",
    optionTranslations: ["Cara menangani kasir", "Cara mengambil pesanan", "Cara menghidangkan makanan", "Cara mencuci piring"],
    translation: `Narator: Seorang wanita berbicara dengan manajer toko di tempat kerja paruh waktunya. Apa yang harus diajarkan wanita itu kepada pekerja paruh waktu baru?
(Suara ketukan)
Wanita: Permisi. Manajer, Anda memanggil saya?
Pria: Ya. Sebenarnya, ada permintaan. Minggu depan ada pekerja paruh waktu baru, bisakah kamu membimbing orang itu?
Wanita: Baik, saya mengerti. Secara spesifik apa yang harus saya ajarkan?
Pria: Hmm, pertama-tama mungkin kasir. Oh, cara mengambil pesanan dan cara menghidangkan makanan juga harus diajarkan. Lalu mencuci piring juga.
Wanita: Baik. Nah, mana yang sebaiknya dimulai dulu?
Pria: Ya, ada banyak pekerjaan yang harus dipelajari, dan jika langsung melayani pelanggan dan terjadi kesalahan, itu merepotkan. Jadi bagaimana kalau mulai dari pekerjaan selain layanan pelanggan?
Wanita: Baik. Jika ada yang tidak saya mengerti, saya akan bertanya lagi.
Pria: Ya. Tolong ya.
Narator: Apa yang harus diajarkan wanita itu kepada pekerja paruh waktu baru?`,
    rationale: "Manajer menjelaskan bahwa ada banyak pekerjaan yang harus dipelajari (kasir, pesanan, hidangan, cuci piring), tetapi memutuskan untuk memulai dari pekerjaan selain layanan pelanggan untuk menghindari kesalahan. Dari pilihan yang ada, mencuci piring adalah satu-satunya pekerjaan yang bukan layanan pelanggan. Jawaban D benar.",
    points: ["接客以外の仕事 berarti pekerjaan selain melayani pelanggan.", "最初からお客さん相手だと何かミスあった時大変 menunjukkan alasan memulai dari non-layanan pelanggan.", "食器の洗い方 (cara mencuci piring) termasuk pekerjaan non-layanan pelanggan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6109", mondai: 1, number: 6, answer: "C",
    options: ["論説文を読んで、質問を考える", "論説文を読んで、要点をメモする", "論説文を読んで、わからない言葉を調べる", "論説文を読んで、反対意見を書く"],
    questionJa: "学生は来週の試験までに何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan siswa sebelum ujian minggu depan?",
    optionTranslations: ["Membaca esai dan memikirkan pertanyaan", "Membaca esai dan mencatat poin utama", "Membaca esai dan mencari kata yang tidak dipahami", "Membaca esai dan menulis pendapat yang berlawanan"],
    translation: `Narator: Guru berbicara di kelas bahasa Jepang. Apa yang harus dilakukan siswa sebelum ujian minggu depan?
Wanita: Minggu depan ada ujian pemahaman bacaan. Ujian akan menggunakan esai yang akan saya bagikan sekarang. Karena ujian meminta kalian menjawab pertanyaan terkait esai ini, kalian harus membacanya. Tidak perlu membuat ringkasan, tetapi ada kata-kata sulit, jadi carilah artinya dan tuliskan. Agak panjang, tetapi saya rasa isinya menarik untuk dibaca. Mengenai pendapat penulis, mungkin akan ada pro dan kontra di antara kalian.
Narator: Apa yang harus dilakukan siswa sebelum ujian minggu depan?`,
    rationale: "Guru secara eksplisit menyatakan bahwa siswa harus membaca esai dan mencari arti kata-kata sulit lalu menuliskannya. Tidak perlu membuat ringkasan atau menulis pendapat. Jawaban C benar.",
    points: ["要約などしてくる必要はありません menegaskan tidak perlu merangkum.", "意味を調べて、書き込んできてください adalah tugas utama: mencari arti kata sulit dan menuliskannya.", "賛否が分かれる adalah komentar guru, bukan tugas siswa."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6110", mondai: 2, number: 1, answer: "D",
    options: ["古くて生地が傷んでいるから。", "状態が十分に説明されていないから", "季節にあった服ではないから", "素材が今の流行と違うから"],
    questionJa: "女の人は男の人の服が売れないのはなぜだと言っていますか。",
    questionId: "Menurut wanita itu, mengapa pakaian pria itu tidak laku?",
    optionTranslations: ["Karena sudah tua dan kainnya rusak", "Karena kondisinya tidak dijelaskan dengan cukup", "Karena bukan pakaian yang sesuai musim", "Karena bahannya berbeda dari tren saat ini"],
    translation: `Narator: Seorang pria dan wanita berbicara. Menurut wanita itu, mengapa pakaian pria itu tidak laku?
Pria: Aku coba jual mantel yang tidak kupakai di situs flea market, tapi tidak laku.
Wanita: Ya? Kenapa ya?
Pria: Karena jarang dipakai, kainnya tidak rusak dan aku sudah menjelaskan hal itu secara rinci. Tolong lihat situsnya. Ini nih.
Wanita: Oh, fotonya diambil dari berbagai sudut dan penjelasannya rapi dan mudah dimengerti. Hmm, tapi ya... sekarang sepertinya aku tidak akan membelinya.
Pria: Eh? Musim dingin akan datang, cocok kan?
Wanita: Bukan begitu, tapi orang yang mau memakai mantel tebal dan berat seperti ini sedikit. Belakangan ini mantel berbahan ringan lebih populer.
Pria: Oh begitu. Aku kira karena barangnya bagus meskipun lama, pasti laku.
Narator: Menurut wanita itu, mengapa pakaian pria itu tidak laku?`,
    rationale: "Wanita menjelaskan bahwa mantel berbahan tebal dan berat tidak diminati karena tren saat ini lebih menyukai bahan ringan. Ini bukan tentang kondisi barang atau musim, tetapi tentang bahan yang tidak sesuai tren. Jawaban D benar.",
    points: ["厚手で重そう berarti tebal dan tampak berat.", "軽い素材のコートの方が人気ある menunjukkan tren bahan ringan.", "古いけど物が良いから売れると思った adalah asumsi pria yang salah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6111", mondai: 2, number: 2, answer: "C",
    options: ["野菜が好きで、体力がある人", "専門的知識や技術を身につけている人", "発想が豊かで、チャレンジ精神がある人", "外国語が得意で、営業の経験がある人。"],
    questionJa: "男の人は今回の募集でどんな人を採用したいと言っていますか。",
    questionId: "Orang seperti apa yang ingin direkrut pria dalam perekrutan ini?",
    optionTranslations: ["Orang yang suka sayuran dan memiliki stamina", "Orang yang memiliki pengetahuan atau keterampilan khusus", "Orang yang kaya ide dan memiliki semangat tantangan", "Orang yang mahir bahasa asing dan memiliki pengalaman penjualan"],
    translation: `Narator: Di radio, penyiar dan seorang petani pria berbicara. Orang seperti apa yang ingin direkrut pria dalam perekrutan ini?
Wanita: Hari ini saya akan mewawancarai Yamamoto-san yang bergerak dalam budidaya sayuran organik. Katanya peternakan yang Anda kelola sedang merekrut staf baru.
Pria: Ya. Kami ingin memperluas skala agar sayuran kami dapat dijual di lebih banyak restoran dan supermarket.
Wanita: Begitu ya.
Pria: Kami menghargai semangat bahwa demi membuat sayuran yang aman dan enak, kami akan mencoba apa pun. Sayuran tidak harus disuka, secara ekstrem, boleh tidak suka. Pertanian identik dengan fisik, tetapi sekarang banyak pekerjaan yang dilakukan mesin. Yang lebih penting, kami ingin orang yang memiliki semangat yang sama dengan kami.
Wanita: Begitu.
Pria: Bukan soal memiliki pengetahuan khusus atau tidak, tetapi yang penting adalah bisa mengeluarkan berbagai ide tentang bagaimana sayuran ini bisa dinikmati orang, dan berpikir dari berbagai sudut pandang.
Wanita: Begitu. Katanya Anda juga mempertimbangkan ekspansi ke luar negeri.
Pria: Ya. Sehubungan dengan itu, kami sudah merekrut staf yang mahir bahasa asing dan memiliki pengalaman penjualan. Kami akan berusaha bersama.
Narator: Orang seperti apa yang ingin direkrut pria dalam perekrutan ini?`,
    rationale: "Pria menekankan bahwa yang penting bukan pengetahuan khusus atau fisik, melainkan kemampuan mengeluarkan ide dan berpikir dari berbagai sudut pandang, serta memiliki semangat mencoba. Staf bahasa asing sudah ada. Jawaban C benar.",
    points: ["試してやるぞという心意気 berarti semangat untuk mencoba.", "アイディアを出して、多角的に考えられる berarti mengeluarkan ide dan berpikir multi-sudut.", "専門的知識があるかどうかってことではなく menegaskan bahwa keahlian khusus bukan syarat utama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6112", mondai: 2, number: 3, answer: "C",
    options: ["色のコントラストを生かす", "フラッシュではなく自然の光を使う", "カメラの角度や対象との距離を変える", "対象全体をフレームに入れる"],
    questionJa: "先生はどうすればもっといい写真になると言っていますか。",
    questionId: "Menurut guru, apa yang harus dilakukan agar foto menjadi lebih baik?",
    optionTranslations: ["Memanfaatkan kontras warna", "Menggunakan cahaya alami bukan flash", "Mengubah sudut kamera atau jarak dari objek", "Memasukkan seluruh objek ke dalam bingkai"],
    translation: `Narator: Seorang wanita dan guru berbicara di kelas fotografi. Menurut guru, apa yang harus dilakukan agar foto menjadi lebih baik?
Wanita: Guru, untuk tugas foto hewan, saya sudah memfoto kucing saya. Tapi hasilnya kurang berdampak, bisakah Anda melihatnya?
Pria: Hmm, warnanya cerah. Kontras warna bulu kucing dengan latar belakang sudah bagus. Latar belakangnya juga tidak ada benda yang mengganggu.
Wanita: Ya, itu saya usahakan sendiri.
Pria: Keputusan untuk tidak menggunakan flash dan memakai cahaya alami juga cukup bagus. Hasilnya baik.
Wanita: Tapi ekspresi kucingnya kurang, seperti foto yang bisa ditemukan di mana saja.
Pria: Hmm, dengan mengatur komposisi, kesannya bisa berbeda. Misalnya, sekarang kamera dipegang dari atas dengan sudut memandang ke bawah. Turunkan kamera setinggi kucing, dan dekatkan ke wajahnya.
Wanita: Oh, kalau begitu ekspresinya akan terlihat lebih hidup. Selama ini saya pikir memasukkan seluruh objek ke dalam bingkai akan memberikan kesan dinamis.
Pria: Saya rasa fotonya akan lebih bagus.
Narator: Menurut guru, apa yang harus dilakukan agar foto menjadi lebih baik?`,
    rationale: "Guru menyarankan untuk mengubah sudut kamera (turunkan ke tingkat mata kucing) dan mengubah jarak (dekatkan ke wajah). Wanita sudah melakukan hal yang benar dengan warna dan cahaya alami, jadi yang perlu diubah adalah sudut dan jarak. Jawaban C benar.",
    points: ["構図を工夫する berarti mengatur komposisi.", "猫と同じ高さまでに下げ、ぐっと顔に近づける adalah saran spesifik: turunkan sudut dan dekatkan jarak.", "対象全体がフレームに入っている方が躍動感が出る adalah asumsi lama wanita yang dikoreksi guru."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6113", mondai: 2, number: 4, answer: "B",
    options: ["売り方が悪かったこと", "包み紙が悪かったこと", "商品名が悪かったこと", "味が悪かったこと"],
    questionJa: "今までの商品が売れなかった１番の理由は何だと言っていますか。",
    questionId: "Apa alasan utama produk sebelumnya tidak laku menurut pembicara?",
    optionTranslations: ["Cara penjualannya yang buruk", "Kertas pembungkusnya yang buruk", "Nama produknya yang buruk", "Rasanya yang buruk"],
    translation: `Narator: Seorang dari perusahaan makanan ringan berbicara di televisi. Apa alasan utama produk sebelumnya tidak laku?
Wanita: Sebelum saya menjadi penanggung jawab penjualan, saya pikir produk tidak laku karena cara penjualan yang buruk. Tetapi setelah menjadi penanggung jawab penjualan, saya baru menyadari "oh, ini memang tidak akan laku." Warna kemasan produk tidak mencolok di toko. Makanya ketika meluncurkan makanan ringan bernama Ai-Ai Manju, saya coba membuat kertas pembungkusnya merah menyala. Tentu nama produknya juga bagus, tetapi rasanya tidak akan laku sebanyak itu hanya dengan nama. Dari segi rasa saja tidak bisa bersaing.
Narator: Apa alasan utama produk sebelumnya tidak laku?`,
    rationale: "Pembicara menjelaskan bahwa sebelum menjadi penanggung jawab penjualan, ia mengira masalahnya adalah cara penjualan. Tetapi setelah mengetahui sendiri, ia menyadari bahwa warna kemasan tidak mencolok di toko. Setelah mengubah kemasan menjadi merah, produk laku. Jawaban B benar.",
    points: ["包装の色が店頭で目立たない berarti warna kemasan tidak mencolok di toko.", "包装紙を真っ赤にしてみた adalah solusi: mengubah kemasan menjadi merah.", "売り方が悪いからだと思った adalah kesalahan awal, bukan alasan sebenarnya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6114", mondai: 2, number: 5, answer: "B",
    options: ["新しい方針によって、体が楽になることを喜んでいる", "新しい方針によって、収入が減ることをなげいている", "新しい方針によって、趣味のための時間が増えることを喜んでいる", "新しい方針によって、仕事が忙しくなることをなげいている"],
    questionJa: "男の人は会社の新しい方針をどう思っていますか。",
    questionId: "Bagaimana perasaan pria itu tentang kebijakan baru perusahaan?",
    optionTranslations: ["Gembira karena tubuh akan lebih ringan berkat kebijakan baru", "Mengeluh karena pendapatan berkurang berkat kebijakan baru", "Gembira karena waktu untuk hobi bertambah berkat kebijakan baru", "Mengeluh karena pekerjaan menjadi lebih sibuk berkat kebijakan baru"],
    translation: `Narator: Seorang pria dan wanita berbicara. Bagaimana perasaan pria itu tentang kebijakan baru perusahaan?
Pria: Dengar? Mulai bulan depan, perusahaan kita katanya akan menerapkan kebijakan tidak boleh lembur.
Wanita: Eh? Serius? Pulang tepat waktu yang selama ini diimpikan akhirnya terwujud ya. Senang ya, Tanaka-san. Kamu kan selalu bilang capek karena lembur setiap hari.
Pria: Hmm, ya. Memang senang bisa pulang lebih awal. Tapi tidak lembur berarti uang lembur hilang kan. Berat ya, secara ekonomis. Mimpi menyelam di pulau selatan terpaksa harus ditunda tahun ini.
Wanita: Begitu ya. Tapi tren zaman adalah keseimbangan kerja dan kehidupan. Bekerja dengan baik, istirahat dengan baik.
Pria: Ya, sih. Tapi kalau aku, bekerja dengan baik, bermain dengan baik ya. Untuk bermain, pertama-tama butuh...
Wanita: Uang? Tapi untuk bermain juga butuh kesehatan dulu, bukan?
Narator: Bagaimana perasaan pria itu tentang kebijakan baru perusahaan?`,
    rationale: "Pria mengakui senang bisa pulang lebih awal, tetapi langsung mengeluhkan hilangnya uang lembur dan menunda mimpi menyelam. Jadi perasaan utamanya adalah mengeluhkan berkurangnya pendapatan. Jawaban B benar.",
    points: ["残業手当がなくなる berarti uang lembur hilang.", "厳しいな、経渃的には menunjukkan keluhan ekonomi.", "南の島でダイビングっていう夢は今年は諦めるしかない menunjukkan dampak pada kehidupan pribadi."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6115", mondai: 2, number: 6, answer: "D",
    options: ["前半、速いペースで走ったこと", "同じペースをいじして走ったこと", "途中で一度ペースを落としたこと", "前半、ペースを上げずに走ったこと"],
    questionJa: "解説者は優勝した選手は何がよかったと言っていますか。",
    questionId: "Menurut komentator, apa yang dilakukan dengan baik oleh atlet yang menang?",
    optionTranslations: ["Berlari dengan cepat di paruh pertama", "Berlari dengan mempertahankan kecepatan yang sama", "Sekali menurunkan kecepatan di tengah lomba", "Tidak menaikkan kecepatan di paruh pertama"],
    translation: `Narator: Seorang komentator berbicara di televisi tentang hasil lomba maraton. Menurut komentator, apa yang dilakukan dengan baik oleh atlet yang menang?
Wanita: Kemenangan Kimura-san hari ini sangat dramatis. Di paruh pertama, kelompok terdepan terus berlari dengan kecepatan tinggi, sementara Kimura-san berada di kelompok kedua yang sedikit tertinggal. Hari ini suhu naik lebih dari perkiraan, jadi mempertahankan kecepatan pasti sangat berat. Di akhir lomba, banyak atlet yang kakinya terasa berat dan kecepatannya menurun, tetapi Kimura-san terus menaikkan kecepatan dan melewati atlet-atlet di depannya. Dalam wawancara setelah lomba, ia mengatakan bahwa ia memperkirakan cuaca akan panas, jadi ia menahan kecepatan di awal. Strategi itu tepat sasaran.
Narator: Menurut komentator, apa yang dilakukan dengan baik oleh atlet yang menang?`,
    rationale: "Komentator menjelaskan bahwa Kimura tidak menaikkan kecepatan di awal lomba karena memperkirakan cuaca akan panas. Strategi ini memungkinkannya menjaga tenaga dan menaikkan kecepatan di akhir saat atlet lain kelelahan. Jawaban D benar.",
    points: ["最初はペースを抑えていた berarti awalnya menahan kecepatan.", "暑くなることを予想して menunjukkan strategi berdasarkan perkiraan cuaca.", "どんどんペースを上げて menunjukkan hasil strategi: akselerasi di akhir."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6116", mondai: 2, number: 7, answer: "A",
    options: ["細かく時期に合わせて商品を出したほうがいい", "仕入れる商品の数を減らしたほうがいい", "商品の価格を下げたほうがいい", "地域に合った商品を店に置いたほうがいい"],
    questionJa: "娘は店についてどのように改善した方がいいと言っていますか。",
    questionId: "Menurut putri, bagaimana sebaiknya toko ditingkatkan?",
    optionTranslations: ["Lebih baik menyesuaikan produk secara detail dengan periode waktu", "Lebih baik mengurangi jumlah produk yang dibeli", "Lebih baik menurunkan harga produk", "Lebih baik menyimpan produk yang sesuai dengan daerah"],
    translation: `Narator: Seorang putri yang bekerja bersama ayahnya yang memiliki toko elektronik berbicara. Menurut putri, bagaimana sebaiknya toko ditingkatkan?
Pria: Selamat datang. Pelatihan penjualan produk bagaimana?
Wanita: Banyak ilmu. Ada hal yang bisa diterapkan di toko kita. Katanya dalam penjualan produk ada4 elemen: mempertimbangkan waktu, jumlah, harga, dan tempat.
Pria: Oh, waktu itu seperti kipas angin di musim panas, pemanas di musim dingin ya.
Wanita: Ya. Kita sudah memperhatikan musim, tapi misalnya di periode banyak pindahan, sebaiknya sediakan mesin cuci atau rice cooker, di periode masuk sekolah baru, sediakan kamus elektronik. Lebih detail menyesuaikan produk dengan periode waktu.
Pria: Oh, begitu.
Wanita: Lalu, jumlah berarti membeli barang dalam jumlah yang bisa dikelola berdasarkan perkiraan laku dan ruang penyimpanan. Soal ini, seperti sekarang sudah tidak masalah.
Pria: Ya. Soal harga, toko kita sedikit lebih mahal dibanding toko besar.
Wanita: Ya, tapi bukan berarti harus murah. Pelanggan kita banyak yang lanjut usia, jadi meskipun sedikit lebih mahal, kalau ada layanan purna jual mereka lebih senang. Ini juga terkait elemen keempat, tempat.
Pria: Tempat berarti karakteristik daerah. Daerah sini banyak lansia, jadi kita sudah menyediakan model yang mudah dioperasikan.
Wanita: Ya, betul.
Narator: Menurut putri, bagaimana sebaiknya toko ditingkatkan?`,
    rationale: "Putri mengusulkan untuk lebih detail menyesuaikan produk dengan periode waktu (misalnya mesin cudi saat banyak pindahan, kamus elektronik saat masuk sekolah). Soal jumlah sudah baik, harga tidak perlu diturunkan, dan tempat sudah sesuai. Jawaban A benar.",
    points: ["もっと細かく時期に合わせた商品を揃えたらいい adalah usulan utama putri.", "４つの要素: 時期、数量、価格、場所 (waktu, jumlah, harga, tempat).", "これまで通りで問題ない menunjukkan elemen lain tidak perlu diubah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6135", mondai: 5, number: 1, answer: "C",
    options: ["1", "2", "3", "4"],
    questionJa: "研修会の冒頭でどんな活動をすることにしましたか。",
    questionId: "Aktivitas apa yang diputuskan untuk dilakukan di awal pelatihan?",
    optionTranslations: ["Olahraga yang bisa dilakukan di tempat", "Kuis antar tim", "Mencari kesamaan antar peserta", "Permainan mengingat nama peserta"],
    translation: `Narator: Seorang atasan dan2orang karyawan berbicara di perusahaan.
Wanita1: Untuk pelatihan pemahaman antar budaya yang akan diselenggarakan, waktu diskusi antar peserta akan banyak. Saya ingin memasukkan kegiatan sebelum masuk ke inti acara, ada ide?
Wanita2: Kali ini peserta dikumpulkan dari seluruh cabang nasional, jadi banyak yang baru pertama bertemu. Hanya dengan perkenalan di awal akan sulit untuk akrab dan bertukar pendapat secara bebas.
Pria: Baru-baru ini saya ikut pelatihan secara pribadi, dan di awal ada senam yang bisa dilakukan di tempat. Setelah menggerakkan badan, ketegangan reda dan setelah itu pertukaran pendapat berjalan lancar.
Wanita1: Bisa rileks itu bagus. Tapi ruangan pelatihan kali ini sepertinya tidak cukup luas untuk bergerak ke mana-mana.
Wanita2: Hmm, yang menyenangkan bagus ya. Bagaimana kalau beberapa kuis? Peserta dibagi menjadi tim, dan kalau ada kompetisi antar tim pasti meriah.
Pria: Langsung kompetisi antar tim mungkin terasa mendadak. Bagaimana dengan kegiatan mencari kesamaan antar peserta? Saling bertanya satu sama lain dan mencari sebanyak mungkin dalam batas waktu. Sebagai alur setelah perkenalan juga terasa natural.
Wanita1: Dalam arti mengenal lawan bicara, itu sejalan dengan tujuan pelatihan juga. Untuk kuis, menyiapkan konten yang sesuai tujuan pelatihan sepertinya memakan waktu.
Wanita2: Benar. Selain itu, ada permainan mengingat nama seluruh peserta dan menyebutkannya di tempat. Ini juga meriah.
Wanita1: Ya. Tapi, lebih baik yang terhubung dengan isi pelatihan daripada sekadar meredakan ketegangan atau meriah.
Narator: Aktivitas apa yang diputuskan untuk dilakukan di awal pelatihan?`,
    rationale: "Setelah mendengarkan berbagai usulan, pemimpin memutuskan bahwa aktivitas harus terhubung dengan isi pelatihan. Usulan mencari kesamaan antar peserta diterima karena sejalan dengan tujuan pemahaman antar budaya. Kuis memakan waktu persiapan, senam tidak cukup ruang, permainan nama hanya meriah tanpa koneksi ke materi. Jawaban C (opsi 3) benar.",
    points: ["研修内容に繋がるものにしましょう adalah keputusan akhir.", "参加者同士で共通点を探し合う活動 adalah usulan pria yang diterima.", "研修の主旨にも沿ってます menunjukkan kesesuaian dengan tujuan pelatihan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6136", mondai: 5, number: 2, answer: "B",
    options: ["田中ゆうじ氏", "山田えり子氏", "鈴木はるみ氏", "石井かずお氏"],
    questionJa: "女の人は昨日、どの候補者の演説を聞いたと言っていますか。",
    questionId: "Pidato kandidat mana yang didengar wanita itu kemarin?",
    optionTranslations: ["Tuan Tanaka Yuji", "Nona Yamada Eriko", "Nona Suzuki Harumi", "Tuan Ishii Kazuo"],
    translation: `Narator: Seorang wanita dan pria berbicara setelah mendengarkan berita di televisi.
Pria1: Pemilihan walikota akan diadakan tanggal2bulan depan di Kota Midori. Kali ini ada4 kandidat. Pertama, petahana Tuan Tanaka Yuji. Jika terpilih kembali, akan terus fokus pada layanan perawatan lansia. Berikutnya Nona Yamada Eriko. Berencana meningkatkan kesehatan fisik dan mental warga melalui pengaturan lingkungan olahraga dan pembukaan konseling. Kemudian Nona Suzuki Harumi. Berencana menangani masalah kelahiran rendah dengan membangun taman kanak-kanak dan mewujudkan biaya kesehatan anak gratis. Terakhir Tuan Ishii Kazuo. Berencana melaksanakan proyek dukungan transportasi umum yang menghubungkan kawasan perumahan pinggiran dengan pusat kota, dan membangun kota yang nyaman ditinggali.
Wanita: Pemilihan walikota sebentar lagi ya. Kemarin aku mendengar pidato kandidat di depan stasiun. Orang yang akan memajukan proyek untuk kesehatan warga itu. Penjelasannya spesifik dan mudah dipahami. Perbaikan stadion olahraga yang sudah tua, pembukaan jendela konseling, dll.
Pria2: Oh, mendengar langsung memang lebih jelas ya.
Wanita: Aku juga ingin mendengar pidato kandidat lain. Kebijakan terkait taman kanak-kanak menarik perhatianku.
Pria2: Begitu. Nenekku tinggal agak jauh dari kota, dan sering diminta mengantar ke supermarket atau rumah sakit di pusat kota dengan mobil. Nenek sering mengeluh tidak ada bus. Karena itu, aku ingin mendukung orang yang mengusung kebijakan itu.
Wanita: Oh begitu. Populasi lansia juga terus bertambah, jadi berbagai dukungan diperlukan ya.
Narator: Pidato kandidat mana yang didengar wanita itu kemarin?`,
    rationale: "Wanita mendengar pidato tentang proyek kesehatan warga, perbaikan stadion olahraga, dan pembukaan konseling. Ini sesuai dengan platform Yamada Eriko (lingkungan olahraga dan konseling). Jawaban B benar.",
    points: ["市民の健康のための事業を進める adalah platform Yamada Eriko.", "運動場の整備、カウンセリングの窓口の設置 mencocokkan dengan deskripsi Yamada.", "Pria mendukung Ishii Kazuo (transportasi umum), bukan wanita."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6137", mondai: 5, number: 3, answer: "D",
    options: ["田中ゆうじ氏", "山田えり子氏", "鈴木はるみ氏", "石井かずお氏"],
    questionJa: "男の人はどの候補者の政策に期待していると言っていますか。",
    questionId: "Kebijakan kandidat mana yang diharapkan pria itu?",
    optionTranslations: ["Tuan Tanaka Yuji", "Nona Yamada Eriko", "Nona Suzuki Harumi", "Tuan Ishii Kazuo"],
    translation: `Narator: (Lanjutan) Pria berbicara tentang kandidat yang didukungnya.
Pria2: Begitu. Nenekku tinggal agak jauh dari kota, dan sering diminta mengantar ke supermarket atau rumah sakit di pusat kota dengan mobil. Nenek sering mengeluh tidak ada bus. Karena itu, aku ingin mendukung orang yang mengusung kebijakan itu.
Wanita: Oh begitu. Populasi lansia juga terus bertambah, jadi berbagai dukungan diperlukan ya.
Narator: Kebijakan kandidat mana yang diharapkan pria itu?`,
    rationale: "Pria menyatakan bahwa neneknya tinggal jauh dari pusat kota dan sering mengeluh tidak ada bus. Ia ingin mendukung kandidat yang mengusung kebijakan transportasi umum menghubungkan pinggiran dengan pusat kota. Ini sesuai dengan platform Ishii Kazuo. Jawaban D benar.",
    points: ["バスがないって不満言ってる menunjukkan masalah transportasi yang dihadapi nenek.", "郊外の住宅地と市街地を結ぶ公共交通支援事業 adalah platform Ishii Kazuo.", "その政策を掲げる人を支持したい menegaskan dukungan pria kepada Ishii."],
  },
];

function loadEnvFiles() {
  for (const filename of [".env.local", ".env"]) {
    if (!fs.existsSync(filename)) continue;
    for (const line of fs.readFileSync(filename, "utf8").split(/\r?\n/)) {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (!match) continue;
      let value = match[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      if (!(match[1].trim() in process.env)) process.env[match[1].trim()] = value;
    }
  }
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function paragraphs(text) {
  return text.split(/\n+/).map((line) => {
    const match = line.match(/^([^:：]+)[:：]\s*(.*)$/);
    return match ? `<p><strong>${escapeHtml(match[1])}:</strong> ${escapeHtml(match[2])}</p>` : `<p>${escapeHtml(line)}</p>`;
  }).join("");
}

function orderedList(items) {
  return `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
}

function bulletList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function buildExplanation(config, transcript, row) {
  const answerIndex = "ABCD".indexOf(config.answer);
  return [
    "<h2>Jawaban Benar</h2>",
    `<p><strong>${config.answer}. ${escapeHtml(row.options[answerIndex])}</strong></p>`,
    "<h2>Transkrip Audio</h2>",
    paragraphs(transcript),
    "<h3>Pertanyaan</h3>",
    `<p>${escapeHtml(config.questionJa)}</p>`,
    "<h3>Pilihan Jawaban</h3>",
    orderedList(config.options),
    "<h2>Terjemahan Indonesia</h2>",
    paragraphs(config.translation),
    "<h3>Pertanyaan</h3>",
    `<p>${escapeHtml(config.questionId)}</p>`,
    "<h3>Pilihan Jawaban</h3>",
    orderedList(config.optionTranslations),
    "<h2>Pembahasan Jawaban</h2>",
    `<p>${escapeHtml(config.rationale)}</p>`,
    "<h2>Kosakata/Poin Penting</h2>",
    bulletList(config.points),
  ].join("");
}

function isComplete(content) {
  return [/<h2>Jawaban Benar<\/h2>/i, /<h2>Transkrip Audio<\/h2>/i, /<h2>Terjemahan Indonesia<\/h2>/i, /<h2>Pembahasan Jawaban<\/h2>/i, /<h2>Kosakata\/Poin Penting<\/h2>/i].every((pattern) => pattern.test(content));
}

function hash(value) {
  return crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

async function captureHistoricalRows(db) {
  const snapshots = await db.unsafe("select id, attempt_id, source_question_id, section_code, options, correct_answer, explanation, audio_url from jlpt_mock_exam_attempt_questions order by id");
  const answers = await db.unsafe("select id, attempt_id, attempt_question_id, chosen_answer, is_correct from jlpt_mock_exam_answers order by id");
  const attempts = await db.unsafe("select id, status, answered, correct, score_percent, completed_at, abandoned_at from jlpt_mock_exam_attempts order by id");
  return { snapshots, answers, attempts };
}

async function recaptureExistingRows(db, before) {
  async function load(table, columns, rows) {
    if (rows.length === 0) return [];
    const ids = rows.map((row) => row.id);
    return db.unsafe(`select ${columns} from ${table} where id in (${ids.map((_, index) => `$${index + 1}`).join(",")}) order by id`, ids);
  }
  return {
    snapshots: await load("jlpt_mock_exam_attempt_questions", "id, attempt_id, source_question_id, section_code, options, correct_answer, explanation, audio_url", before.snapshots),
    answers: await load("jlpt_mock_exam_answers", "id, attempt_id, attempt_question_id, chosen_answer, is_correct", before.answers),
    attempts: await load("jlpt_mock_exam_attempts", "id, status, answered, correct, score_percent, completed_at, abandoned_at", before.attempts),
  };
}

function assertHistoricalRowsUnchanged(before, after) {
  for (const key of ["snapshots", "answers", "attempts"]) {
    if (before[key].length !== after[key].length || hash(before[key]) !== hash(after[key])) throw new Error(`Historical ${key} changed`);
  }
}

async function loadRows(db, lock = false) {
  const ids = configs.map((config) => config.id);
  const rows = await db.unsafe(`
    select q.id, q.test_url, q.level, q.section_name, q.subsection_order,
      q.question_number, q.options, q.correct_answer, q.audio_url,
      q.source_audio_url, q.explanation_id, q.explanation_status,
      q.explanation_translation_version, coalesce(o.explanation, q.explanation_id, q.explanation, '') effective_explanation,
      e.id package_id
    from nihonez_questions q
    left join jlpt_mock_exam_question_overrides o on o.question_id = q.id
    left join jlpt_mock_exams e on e.source_url = q.test_url
    where q.id in (${ids.map((_, index) => `$${index + 1}`).join(",")})
    order by q.order_index
    ${lock ? "for update of q" : ""}
  `, ids);
  if (rows.length !== 16 || configs.length !== 16 || transcripts.length !== 16) throw new Error(`Expected exactly 16 targets: rows=${rows.length}, configs=${configs.length}, transcripts=${transcripts.length}`);
  const map = new Map(rows.map((row) => [row.id, row]));
  for (const config of configs) {
    const row = map.get(config.id);
    if (!row) throw new Error(`Missing question ${config.id}`);
    if (row.package_id !== PACKAGE_ID || row.test_url !== PACKAGE_URL || row.level !== "N1" || row.section_name.toLowerCase() !== "listening") throw new Error(`Package identity mismatch: ${config.id}`);
    if (row.subsection_order + 1 !== config.mondai || row.question_number !== config.number) throw new Error(`Mondai/number mismatch: ${config.id}`);
    if (row.correct_answer !== config.answer) throw new Error(`Key mismatch: ${config.id}`);
    if (JSON.stringify(row.options) !== JSON.stringify(config.options)) throw new Error(`Option order mismatch: ${config.id}`);
  }
  return map;
}

async function stats(db) {
  const [global] = await db.unsafe(`select count(*) filter(where explanation_status='manual_transcript')::int complete, count(*) filter(where explanation_status='fallback_answer_only')::int fallback from nihonez_questions where lower(section_name)='listening'`);
  const [pkg] = await db`select count(*) filter(where explanation_status='manual_transcript')::int complete, count(*) filter(where explanation_status='fallback_answer_only')::int fallback, count(*) filter(where explanation_translation_version='listening-structured-v1')::int structured from nihonez_questions where test_url=${PACKAGE_URL} and lower(section_name)='listening'`;
  return { global, package: pkg };
}

async function main() {
  const historicalBefore = await captureHistoricalRows(sql);
  const beforeStats = await stats(sql);
  const rows = await loadRows(sql);
  const changes = configs.map((config) => {
    const row = rows.get(config.id);
    const source = transcripts.find((item) => item.mondai === config.mondai && item.number === config.number);
    const explanation = buildExplanation(config, source.transcript, row);
    if (!isComplete(explanation)) throw new Error(`Incomplete generated explanation: ${config.id}`);
    if (isComplete(row.effective_explanation) && row.effective_explanation !== explanation) throw new Error(`Refusing to overwrite different COMPLETE content: ${config.id}`);
    return { config, row, explanation, changed: row.explanation_id !== explanation || row.explanation_status !== "manual_transcript" || row.explanation_translation_version !== "listening-structured-v1" };
  });

  console.log(JSON.stringify({ mode: apply ? "apply" : "dry-run", package_id: PACKAGE_ID, targets: changes.length, would_change: changes.filter((item) => item.changed).length, before: beforeStats, fields: changes.map((item) => ({ id: item.config.id, mondai: item.config.mondai, number: item.config.number, answer: item.config.answer, chars: item.explanation.length, changed: item.changed })) }, null, 2));

  if (apply && changes.some((item) => item.changed)) {
    await sql.begin(async (tx) => {
      const locked = await loadRows(tx, true);
      for (const item of changes.filter((entry) => entry.changed)) {
        const current = locked.get(item.config.id);
        if (isComplete(current.effective_explanation) && current.effective_explanation !== item.explanation) throw new Error(`Concurrent COMPLETE content: ${item.config.id}`);
        const updated = await tx`
          update nihonez_questions set
            explanation_id=${item.explanation},
            explanation_status='manual_transcript',
            explanation_source=${TRANSCRIPT_SOURCE},
            explanation_translated_at=now(),
            explanation_translation_version='listening-structured-v1',
            explanation_translation_provider='manual-reviewed'
          where id=${item.config.id} and test_url=${PACKAGE_URL}
          returning id
        `;
        if (updated.length !== 1) throw new Error(`Update cardinality mismatch: ${item.config.id}`);
      }
    });
  }

  const afterStats = await stats(sql);
  const historicalAfter = await recaptureExistingRows(sql, historicalBefore);
  assertHistoricalRowsUnchanged(historicalBefore, historicalAfter);
  console.log(JSON.stringify({ result: apply ? "applied" : "dry-run-only", changed: apply ? changes.filter((item) => item.changed).length : 0, before: beforeStats, after: afterStats, historical_rows_unchanged: true, historical_baseline: { snapshots: historicalBefore.snapshots.length, listening_snapshots: historicalBefore.snapshots.filter((row) => row.section_code === "listening").length, answers: historicalBefore.answers.length, attempts: historicalBefore.attempts.length, snapshot_hash: hash(historicalBefore.snapshots), answer_hash: hash(historicalBefore.answers), attempt_hash: hash(historicalBefore.attempts) } }, null, 2));
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => { await sql.end(); });
