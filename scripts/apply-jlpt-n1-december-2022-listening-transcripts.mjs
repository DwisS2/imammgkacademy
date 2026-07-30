import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-december-2022";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2022/";
const TRANSCRIPT_SOURCE = "http://aixinjp.com/a/lianxifangshi/zhentidaan/2022/1205/1048.html";
const DATA_PATH = "scripts/data/jlpt-n1-december-2022-listening-transcripts.json";
const apply = process.argv.includes("--apply");
const dryRun = process.argv.includes("--dry-run");
if (apply === dryRun) throw new Error("Pass exactly one mode: --dry-run or --apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const transcripts = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const configs = [
  // ─── 問題1 (5 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4905", mondai: 1, number: 1, answer: "B",
    options: ["応募書類の用紙を取りに行く", "指導教員の許可を得る", "説明会に参加する", "経験者に話を聞く"],
    questionJa: "男の学生はこの後、まず何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan mahasiswa pria pertama-tama setelah ini?",
    optionTranslations: ["Mengambil formulir lamaran", "Mendapat izin dari dosen pembimbing", "Mengikuti sesi penjelasan", "Bertanya kepada yang berpengalaman"],
    translation: `Narator: Mahasiswa pria menelepon Pusat Dukungan Pembelajaran universitas. Apa yang harus dilakukan mahasiswa pria pertama-tama setelah ini?
Pria: Halo, apakah Pusat Dukungan Pembelajaran? Saya mendengar Anda merekrut asisten mahasiswa, bisakah Anda memberikan informasi lebih detail?
Wanita: Ya. Kali ini kami merekrut mahasiswa pascasarjana untuk membantu penulisan laporan mahasiswa sarjana. Apakah Anda mahasiswa pascasarjana?
Pria: Ya, saya mahasiswa S2 tahun pertama.
Wanita: Begitu. Jumlah perekrutan terbatas, dan seleksi dilakukan melalui dokumen dan wawancara.
Pria: Ya.
Wanita: Untuk melamar, Anda memerlukan izin dari dosen pembimbing. Sampaikan niat melamar dan dapatkan persetujuannya.
Pria: Ya.
Wanita: Setelah itu, datanglah ke pusat sekali untuk saya berikan formulir lamaran.
Pria: Baik, saya mengerti. Ehm, saya dengar ada sesi penjelasan, kapan?
Wanita: Oh, itu dilaksanakan setelah perekrutan diputuskan. Ada juga penjelasan prosedur administratif. Jika ada pertanyaan sebelum melamar, silakan hubungi kami lagi. Oh, terkadang ada orang yang datang untuk bertanya kepada asisten yang sedang aktif, tapi itu mengganggu pekerjaan, jadi kami tidak mengizinkan.
Pria: Baik, saya mengerti.

Apa yang harus dilakukan mahasiswa pria pertama-tama setelah ini?`,
    rationale: "Staf menjelaskan bahwa untuk melamar, mahasiswa perlu mendapat izin dari dosen pembimbing terlebih dahulu (指導教員の先生の許可が必要). Setelah itu baru datang ke pusat untuk mengambil formulir. Sesi penjelasan diadakan setelah perekrutan diputuskan. Jadi hal pertama yang harus dilakukan adalah mendapat izin dari dosen pembimbing. Jawaban B benar.",
    points: ["指導教員の先生の許可が必要です berarti izin dari dosen pembimbing diperlukan.", "その上で１度センターまで来て berarti setelah itu baru datang ke pusat.", "説明会は採用が決まった後に行います berarti sesi penjelasan setelah perekrutan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4906", mondai: 1, number: 2, answer: "D",
    options: ["部長と面談する", "筆記試験を受ける", "プレゼンテーションをする", "研修を受ける"],
    questionJa: "女の人はこの後、昇格のために最初に何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan wanita pertama-tama untuk promosi setelah ini?",
    optionTranslations: ["Wawancara dengan kepala divisi", "Mengikuti ujian tertulis", "Melakukan presentasi", "Mengikuti pelatihan"],
    translation: `Narator: Di kantor, seorang wanita dan pria berbicara. Apa yang harus dilakukan wanita pertama-tama untuk promosi setelah ini?
Wanita: Kacō, Anda memanggil saya?
Pria: Oh, Kato-san. Sebenarnya saya sudah berbicara dengan kepala divisi, dan diputuskan bahwa Kato-san akan mengikuti ujian promosi akhir bulan depan.
Wanita: Terima kasih. Minggu lalu, saya sudah wawancara dengan kepala divisi dan menyampaikan keinginan untuk berusaha lebih keras.
Pria: Begitu. Ujian promosi hari pertama adalah ujian tertulis, hari kedua adalah presentasi. Untuk presentasi, tema diberikan pada hari itu dan Anda berbicara sekitar 10 menit.
Wanita: Baik, saya mengerti.
Pria: Nah, sebagai syarat untuk mengikuti ujian, Anda perlu mengikuti pelatihan manajemen, yang akan diadakan akhir bulan ini. Detailnya akan saya beritahu nanti.
Wanita: Ya.
Pria: Presentasi mungkin membuat khawatir, tapi yang keluar adalah hal-hal dalam lingkup pekerjaan sehari-hari.
Wanita: Ya, saya mengerti. Saya akan berusaha.

Apa yang harus dilakukan wanita pertama-tama untuk promosi setelah ini?`,
    rationale: "Pria (kacō) menjelaskan bahwa syarat untuk mengikuti ujian promosi adalah mengikuti pelatihan manajemen (マネージメント研修を受けておく必要がある) yang diadakan akhir bulan ini. Wawancara dengan kepala divisi sudah dilakukan, ujian tertulis dan presentasi baru dilaksanakan bulan depan. Jadi hal pertama adalah mengikuti pelatihan. Jawaban D benar.",
    points: ["試験を受ける条件としてマネージメント研修を受けておく必要がある berarti pelatihan adalah syarat ujian.", "それが今月の終わりにある berarti pelatihan diadakan akhir bulan ini.", "来月末の昇格試験 berarti ujian promosi bulan depan, belum sekarang."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4907", mondai: 1, number: 3, answer: "C",
    options: ["代わりの会場を探す", "ポスターを張る場所を探す", "ちらしを配る", "招待券を配る"],
    questionJa: "部員は何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan anggota klub?",
    optionTranslations: ["Mencari tempat alternatif", "Mencari tempat untuk memasang poster", "Membagikan selebaran", "Membagikan tiket undangan"],
    translation: `Narator: Ketua klub orkestra universitas berbicara kepada anggota. Apa yang harus dilakukan anggota?
Pria: Musim konser reguler tahunan telah tiba. Tahun ini, karena aula yang biasa kami gunakan sedang direnovasi, kami harus mencari tempat lain, tetapi untungnya kami berhasil mendapatkan Aula Aoba. Terima kasih kepada semua yang telah membantu. Poster dan selebaran akan datang dari percetakan minggu depan, dan untuk poster, sudah diatur untuk dipasang di berbagai tempat. Untuk selebaran, kami ingin membagikannya bersama-sama. Selain itu, setiap tahun saya memberikan 6 tiket undangan gratis per orang, tetapi beberapa tahun terakhir sangat populer dan tiketnya bahkan kurang, jadi tahun ini hanya akan dijual.

Apa yang harus dilakukan anggota?`,
    rationale: "Ketua klub menjelaskan bahwa poster sudah diatur untuk dipasang di berbagai tempat, sedangkan selebaran akan dibagikan bersama-sama oleh seluruh anggota (チラシのほうは全員で手分けして配布したい). Untuk tiket undangan, tahun ini hanya dijual, tidak dibagikan gratis. Jadi tugas anggota adalah membagikan selebaran. Jawaban C benar.",
    points: ["チラシのほうは全員で手分けして配布したい berarti selebaran akan dibagikan bersama-sama.", "ポスターは既に各所に張っていただくよう交渉済みです berarti poster sudah diatur.", "今年は販売のみとしたい berarti tiket hanya dijual, bukan dibagikan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4908", mondai: 1, number: 4, answer: "B",
    options: ["新刊の紹介文を書き直す", "新刊を並べる場所を変える", "料理本の在庫をかくにんする", "料理本を注文する"],
    questionJa: "男の店員は今日、何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan pegawai pria hari ini?",
    optionTranslations: ["Menulis ulang deskripsi buku baru", "Mengubah tempat penyusunan buku baru", "Mengecek stok buku masakan", "Memesan buku masakan"],
    translation: `Narator: Di toko buku, pegawai pria dan manajer wanita berbicara. Apa yang harus dilakukan pegawai pria hari ini?
Pria: Selamat pagi, Manajer.
Wanita: Selamat pagi.
Pria: Ehm, buku baru ini, penjualannya tidak sebaik yang saya kira. Deskripsi buku yang saya tulis dan taruh di area penjualan, kurang bagus ya?
Wanita: Hmm~ menurut saya sudah cukup menarik minat, tapi mungkin cara penyusunannya? Saat ini berada di rak baris tengah, tapi pandangan pelanggan cenderung ke bagian bawah, jadi mungkin perlu sedikit penyesuaian.
Pria: Oh, begitu ya.
Wanita: Tolong segera hari ini ya. Oh, buku masakan yang kemarin dibahas di televisi ada kan? Pembeli dan pertanyaan akan meningkat, jadi tolong cek stoknya berapa banyak.
Pria: Tadi saya sudah cek, sepertinya masih cukup jadi aman.
Wanita: Begitu? Kalau stok kurang sebaiknya dipesan ke penerbit, tapi kalau begitu kita lihat perkembangan hari ini dulu.
Pria: Baik.

Apa yang harus dilakukan pegawai pria hari ini?`,
    rationale: "Manajer meminta pegawai untuk segera mengubah cara penyusunan buku baru (陳列の仕方). Selain itu, manajer juga meminta mengecek stok buku masakan, tetapi pegawai sudah mengecek dan stok masih cukup, jadi pemesanan ditunda. Yang harus dilakukan hari ini adalah mengubah tempat penyusunan buku baru. Jawaban B benar.",
    points: ["陳列の仕方かな？お客さんの目線って下のほうにいきやすい berarti perlu mengubah posisi penyusunan ke bawah.", "早速今日、お願いします berarti segera hari ini.", "在庫が少なければ出版社に注文しといたほうがいい tapi stok masih cukup."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4909", mondai: 1, number: 5, answer: "A",
    options: ["卒業生に講演会についてのメールを送る", "ホームページに講演会の情報をのせる", "講演会の会場の予約を変更する", "食事会の会場を予約する"],
    questionJa: "女の職員はこれからまず何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan staf wanita pertama-tama setelah ini?",
    optionTranslations: ["Mengirim email kepada alumni tentang ceramah", "Mengunggah informasi ceramah di situs web", "Mengubah reservasi tempat ceramah", "Memesan tempat untuk jamuan makan"],
    translation: `Narator: Di universitas, staf pria dan staf wanita berbicara. Apa yang harus dilakukan staf wanita pertama-tama setelah ini?
Pria: Tentang ceramah peringatan pensiun Profesor Yamanaka, dalam rapat hari ini diputuskan akan dilaksanakan sesuai jadwal. Bisakah Anda mengirim email pemberitahuan kepada alumni?
Wanita: Ah, ya.
Pria: Tema ceramah dan detailnya belum ditentukan, tapi karena semua orang sibuk, jadwal harus diberitahu terlebih dahulu. Setelah detail diputuskan, akan diberitahu lagi, lalu informasi juga akan diunggah di situs web universitas.
Wanita: Baik, saya mengerti.
Pria: Waktu ceramah ada dua opsi, pagi atau sore, tapi diputuskan yang sore.
Wanita: Begitu. Tempat ceramah sudah dipesan untuk pagi dan sore, jadi yang pagi dibatalkan ya.
Pria: Oh, itu tadi sudah saya urus. Karena ada permintaan reservasi lain, begitu diputuskan saya diminta memberitahu.
Wanita: Begitu? Setelah ceramah, ada rencana mengadakan jamuan makan perayaan di kampus, bagaimana? Jika perlu, saya akan memesan tempatnya.
Pria: Oh, di kampus tidak jadi dilaksanakan. Kami tidak perlu mengurusnya. Terima kasih.
Wanita: Baik, saya mengerti.

Apa yang harus dilakukan staf wanita pertama-tama setelah ini?`,
    rationale: "Staf pria pertama-tama meminta staf wanita untuk mengirim email pemberitahuan kepada alumni tentang ceramah peringatan pensiun (卒業生にお知らせのメールを出してくれる). Informasi situs web dilakukan setelah detail diputuskan. Pembatalan tempat pagi sudah diurus staf pria. Jamuan makan batal dilaksanakan di kampus. Jawaban A benar.",
    points: ["卒業生にお知らせのメールを出してくれる？ berarti diminta mengirim email ke alumni.", "詳細が決まったら改めてお知らせして、それからホームページにも掲載 berarti website nanti.", "午前はキャンセル...それだけさっきやっといたよ berarti pembatalan sudah diurus."],
  },
  // ─── 問題2 (6 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4910", mondai: 2, number: 1, answer: "B",
    options: ["光の強さが細かく調節できるから", "けいたいに便利だから", "値段が安かったから", "防水機能があるから"],
    questionJa: "男の学生が今使っている照明器具を選んだ理由は何ですか。",
    questionId: "Apa alasan mahasiswa pria memilih alat penerangan yang digunakan sekarang?",
    optionTranslations: ["Karena intensitas cahaya bisa diatur secara detail", "Karena mudah dibawa", "Karena harganya murah", "Karena ada fitur tahan air"],
    translation: `Narator: Di universitas, mahasiswi dan mahasiswa pria berbicara tentang perekaman video. Apa alasan mahasiswa pria memilih alat penerangan yang digunakan sekarang?
Wanita: Mori-kun. Aku sudah menonton video jalan-jalan kuliner yang Mori-kun siarkan di internet, tapi meskipun malam hari gambarnya sangat bagus. Apakah kamu menggunakan alat penerangan?
Pria: Iya. Kalau merekam di tempat gelap, penerangan itu wajib.
Wanita: Ya juga sih. Aku sudah mulai menyiarkan video berkemah, tapi malam hari tidak bisa merekam dengan baik. Mori-kun pakai yang seperti apa? Bisa mengatur kekuatan cahaya?
Pria: Eh~, untuk orang yang bikin video, yang bisa mengatur secara detail itu memang populer. Tapi aku memilih berdasarkan kemudahan membawa. Karena berpindah-pindah toko.
Wanita: Begitu. Aku juga mau bawa ke tempat berkemah.
Pria: Muat di satu tangan, sangat kecil. Yah, harganya lumayan sih. Kalau untuk berkemah, yang ada fitur tahan air bagus kan?
Wanita: Oh, yang ada fitur tahan air ya. Terima kasih.

Apa alasan mahasiswa pria memilih alat penerangan yang digunakan sekarang?`,
    rationale: "Mahasiswa pria menjelaskan bahwa ia memilih alat penerangan berdasarkan kemudahan membawa (持ち運びやすさを基準にして決めた), bukan berdasarkan kemampuan pengaturan cahaya. Karena sering berpindah-pindah toko, portabilitas adalah prioritas. Jawaban B benar.",
    points: ["持ち運びやすさを基準にして決めた berarti kemudahan membawa sebagai kriteria utama.", "あちこち店を移動するからね berarti karena berpindah-pindah toko.", "値段はそこそこした berarti harganya lumayan, bukan murah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4911", mondai: 2, number: 2, answer: "B",
    options: ["サンプル商品を会場に運ぶ", "製品の使用例を展示用にまとめる", "ウェブサイトに情報をのせる", "パンフレットを作成する"],
    questionJa: "この部署では今年の展示会の準備で何を担当しますか。",
    questionId: "Apa yang menjadi tanggung jawab divisi ini untuk persiapan pameran tahun ini?",
    optionTranslations: ["Mengangkut produk sampel ke tempat pameran", "Menyiapkan contoh penggunaan produk untuk pameran", "Mengunggah informasi ke situs web", "Membuat brosur"],
    translation: `Narator: Di rapat perusahaan perlengkapan kantor, kepala divisi berbicara. Apa yang menjadi tanggung jawab divisi ini untuk persiapan pameran tahun ini?
Pria: Tahun ini kami juga akan berpartisipasi dalam pameran untuk mendapatkan pelanggan baru. Pembagian tugas antar divisi sudah ditetapkan, jadi saya akan menjelaskan. Divisi kami biasanya menangani pembuatan poster pameran dan pengangkutan produk sampel ke tempat pameran, tetapi pengangkutan dihapus dari tanggung jawab kami. Untuk poster, kami akan memperkenalkan contoh perusahaan yang menggunakan produk kami, jadi segera cari kandidat contohnya. Saya ingin contoh yang berbeda dari yang ditampilkan di situs web. Brosur yang dibagikan di pameran akan dibuat oleh divisi hubungan masyarakat.

Apa yang menjadi tanggung jawab divisi ini untuk persiapan pameran tahun ini?`,
    rationale: "Kepala divisi menjelaskan bahwa pengangkutan produk sampel sudah dihapus dari tanggung jawab divisi. Yang tersisa adalah pembuatan poster yang berisi contoh penggunaan produk oleh perusahaan lain (製品を使用している企業の事例を紹介する). Brosur dibuat oleh divisi humas. Jawaban B benar.",
    points: ["運搬のほうは担当から外れました berarti pengangkutan dihapus dari tanggung jawab.", "製品を使用している企業の事例を紹介するので早速、事例の候補を検討してください berarti tugasnya menyiapkan contoh penggunaan.", "パンフレットは広報部が作成してくれることになっています berarti brosur oleh divisi humas."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4912", mondai: 2, number: 3, answer: "C",
    options: ["相手が聞き取りやすいようにはっきり話すこと", "画面表示が明るくなるようにすること", "カメラに目線を合わせて話すこと", "音声が途切れても冷静に対処すること"],
    questionJa: "女の学生はインターネットで就職の面接を受ける時に最も気をつけていることは何だと言っていますか。",
    questionId: "Apa yang paling diperhatikan mahasiswi saat wawancara kerja online menurut pengakuannya?",
    optionTranslations: ["Berbicara dengan jelas agar lawan bicara mudah mendengar", "Mengatur tampilan layar agar terang", "Menjaga kontak mata dengan kamera saat berbicara", "Tetap tenang jika audio terputus-putus"],
    translation: `Narator: Di universitas, mahasiswa pria dan mahasiswi berbicara. Apa yang paling diperhatikan mahasiswi saat wawancara kerja online?
Pria: Yamashita-san. Aku minggu depan pertama kali mengikuti wawancara kerja via internet. Yamashita-san, kudengar sudah beberapa kali mengikuti, apa saja yang kamu perhatikan?
Wanita: Ya. Berbicara perlahan dan jelas agar lawan bicara mudah mendengar, itu sering disarankan.
Pria: Oh, itu juga aku akan perhatikan.
Wanita: Sebelum wawancara, pengaturan tampilan layar juga harus diubah.
Pria: Itu pernah kulihat. Mengatur agar wajah terlihat terang di layar kan? Belum aku lakukan, jadi harus dilakukan juga.
Wanita: Selain itu soal tampilan, saat video call, bukankah kita cenderung tidak melihat kamera tapi melihat wajah lawan bicara di layar? Kalau garis pandang terus ke bawah, bisa-bisa dikira tidak fokus pada wawancara.
Pria: Memang benar.
Wanita: Saat wawancara, aku juga sering melakukan itu, jadi khusus aku perhatikan.
Pria: Begitu. Lalu saat wawancara, kalau koneksi internet bermasalah dan suara tidak terdengar, bagaimana?
Wanita: Hmm, mungkin itu bisa terjadi, tapi ya, kalau ditangani dengan tenang pasti bisa.
Pria: Oke.

Apa yang paling diperhatikan mahasiswi saat wawancara kerja online?`,
    rationale: "Mahasiswi menjelaskan bahwa ia khusus memperhatikan agar tidak melihat wajah lawan bicara di layar tapi menjaga kontak mata dengan kamera (カメラに目線を合わせて話す). Ia mengakui sering melakukan kesalahan itu, jadi khusus diperhatikan. Jawaban C benar.",
    points: ["カメラを見ないで画面に映る相手の顔を見て話しちゃわない berarti cenderung melihat layar, bukan kamera.", "ずっと目線が下がったままだと面接に集中してないって誤解 berarti bisa disalahpahami tidak fokus.", "特に意識してるんだ berarti ini yang paling diperhatikan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4913", mondai: 2, number: 4, answer: "C",
    options: ["水をはじく加工がしてあること", "においを消す加工がしてあること", "型がくずれないこと", "衣服の中の温度を調節できること"],
    questionJa: "レポーターは先月発売されたスーツのどのような点が新しいと言っていますか。",
    questionId: "Apa yang dikatakan reporter tentang kebaruan setelan yang dirilis bulan lalu?",
    optionTranslations: ["Dilapisi bahan penolak air", "Dilapisi bahan penghilang bau", "Tidak kehilangan bentuk", "Dapat mengatur suhu di dalam pakaian"],
    translation: `Narator: Di televisi, reporter berbicara. Apa yang dikatakan reporter tentang kebaruan setelan yang dirilis bulan lalu?
Pria: Hari ini saya akan memperkenalkan setelan dari PT Minami yang dirilis bulan lalu. Ternyata setelan pria bisa dilipat kecil dan dimasukkan ke kantong seukuran telapak tangan. Minami sebelumnya sudah merilis setelan dengan pelapisan penolak air dan setelan dengan efek penghilang bau keringat yang tinggi, dan menjadi topik pembicaraan. Kali ini adalah setelan yang tidak kehilangan bentuk meskipun dilipat secara kompak. Cocok untuk yang sering perjalanan dinas. Selain itu, Minami juga mengembangkan setelan yang dapat merasakan dan mengatur suhu di dalam pakaian dengan merujuk pada bahan baju antariksa, sehingga nyaman sepanjang tahun.

Apa yang dikatakan reporter tentang kebaruan setelan yang dirilis bulan lalu?`,
    rationale: "Reporter menjelaskan bahwa kebaruan setelan Minami yang dirilis bulan lalu adalah dapat dilipat kecil tanpa kehilangan bentuk (コンパクトに折りたたんでも型が崩れることがない). Setelan penolak air dan penghilang bau sudah dirilis sebelumnya, dan pengaturan suhu masih dalam tahap pengembangan. Jawaban C benar.",
    points: ["コンパクトに折りたたんでも型が崩れることがない berarti tidak kehilangan bentuk.", "水を弾く加工や消臭効果は previous products, bukan yang baru.", "宇宙服の素材を参考にした温度調節は still in development."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4914", mondai: 2, number: 5, answer: "B",
    options: ["製品の検査スタッフを採用するため", "製品の検査スタッフを指導するため", "本社の専門家の品質検査を受けるため", "機械のトラブルに対応するため"],
    questionJa: "男の人はどうして出張することになったと言っていますか。",
    questionId: "Mengapa pria itu akan melakukan perjalanan dinas menurut pengakuannya?",
    optionTranslations: ["Untuk merekrut staf pemeriksa produk", "Untuk membimbing staf pemeriksa produk", "Untuk menjalani pemeriksaan kualitas dari ahli kantor pusat", "Untuk menangani kerusakan mesin"],
    translation: `Narator: Di perusahaan pembuat komponen kamera, seorang wanita dan pria berbicara. Mengapa pria itu akan melakukan perjalanan dinas?
Wanita: Tadi dipanggil kepala divisi dan ngobrol lama ya.
Pria: Oh, ada pabrik baru di Kyoto dan sedang persiapan untuk mulai beroperasi, jadi saya disuruh pergi dinas mulai minggu depan.
Wanita: Ada masalah?
Pria: Beberapa bulan lalu kami merekrut banyak staf pemeriksa dan sudah mengadakan pelatihan, tapi ada perbedaan pemahaman, dan teknologi belum merata pada semua orang, sehingga pemeriksaan kualitas tidak selalu dilakukan sesuai standar. Efisiensi kerja juga menurun.
Wanita: Pabrik akan segera beroperasi penuh kan? Apakah bisa tepat waktu?
Pria: Sebelum itu juga ada pemeriksaan kualitas dari ahli kantor pusat. Sebelum itu, saya harus melakukan pelatihan sekali lagi dan meningkatkan keterampilan seluruh staf. Kalau sampai ada kerusakan mesin juga, bisa fatal. Tidak akan tepat waktu.
Wanita: Semangat ya.

Mengapa pria itu akan melakukan perjalanan dinas?`,
    rationale: "Pria menjelaskan bahwa ia harus pergi dinas untuk melakukan pelatihan ulang bagi staf pemeriksa (研修、もう１回しっかりやって全体的にスタッフのスキルを上げて) karena ada perbedaan pemahaman dan teknologi belum merata. Pemeriksaan dari kantor pusat belum terjadi, dan kerusakan mesin hanya skenario terburuk. Jawaban B benar.",
    points: ["研修、もう１回しっかりやって全体的にスタッフのスキルを上げて来なくちゃいけない berarti pelatihan ulang untuk meningkatkan keterampilan.", "本社の専門家の品質検査も入る adalah pemeriksaan yang akan datang, bukan tujuan perjalanan.", "機械のトラブルでも起きたら最悪 adalah skenario terburuk."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4915", mondai: 2, number: 6, answer: "A",
    options: ["たたみの香りでリラックスできること", "たたみが部屋の湿度を調整すること", "たたみが空気中の有害物質を吸取すること", "転んでもけがをしにくいこと"],
    questionJa: "男の人は今、お客さんに畳の部屋が好まれるのはどうしてだと言っていますか。",
    questionId: "Mengapa saat ini pelanggan menyukai ruang tatami menurut pria itu?",
    optionTranslations: ["Karena dapat rileks dengan aroma tatami", "Karena tatami mengatur kelembapan ruangan", "Karena tatami menyerap zat berbahaya di udara", "Karena tidak mudah terluka saat terjatuh"],
    translation: `Narator: Di radio, pembawa acara dan arsitek pria berbicara. Mengapa saat ini pelanggan menyukai ruang tatami menurut pria itu?
Wanita: Hari ini kita akan berbicara dengan Arsitek Ito. Ito-san, katanya akhir-akhir ini semakin banyak orang yang menginginkan ruang tatami saat membangun rumah baru.
Pria: Ya. Seiring dengan westernisasi kehidupan dan arsitektur, ada periode panjang di mana ruang tatami kurang diminati, tetapi beberapa tahun terakhir, preferensi pelanggan berubah, dan karena aroma khas tatami dapat menenangkan tubuh dan pikiran serta memberikan perasaan rileks, permintaan untuk ruang tatami meningkat.
Wanita: Begitu.
Pria: Pada dasarnya tatami menyerap dan melepaskan kelembapan, mengatur kelembaban, sehingga cocok dengan iklim Jepang. Selain itu juga menyerap zat berbahaya di udara.
Wanita: Ada kelebihan seperti itu juga ya.
Pria: Ya. Tatami memiliki sifat bantalan sehingga tidak mudah terluka saat terjatuh, dan aman untuk keluarga dengan anak kecil. Sangat saya rekomendasikan.
Wanita: Kedepannya permintaan dari pelanggan akan semakin meningkat ya.

Mengapa saat ini pelanggan menyukai ruang tatami menurut pria itu?`,
    rationale: "Arsitek menjelaskan bahwa alasan utama pelanggan menyukai ruang tatami saat ini adalah aroma khas tatami yang menenangkan tubuh dan pikiran (畳独特の香りは体や心を安らかにゆったりした気分にしてくれる). Kelebihan lain seperti pengaturan kelembapan, penyerapan zat berbahaya, dan sifat bantalan juga disebutkan tetapi sebagai informasi tambahan. Jawaban A benar.",
    points: ["畳独特の香りは体や心を安らかにゆったりした気分にしてくれる berarti aroma tatami memberikan ketenangan.", "ここ数年、お客様の好みが変化し berarti perubahan preferensi terjadi beberapa tahun terakhir.", "湿度を調節してくれる dan 有害物質も吸収 adalah kelebihan teknis, bukan alasan utama."],
  },
  // ─── 問題5 (3 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4932", mondai: 5, number: 1, answer: "D",
    options: ["1", "2", "3", "4"],
    questionJa: "ボランティアを増やすために何をすることにしましたか。",
    questionId: "Apa yang diputuskan untuk dilakukan agar menambah relawan?",
    optionTranslations: ["Meningkatkan frekuensi rekrutmen di majalah kota", "Membuat manual cara mengajar", "Merekrut dengan membagi jenis relawan", "Memasang poster rekrutmen di universitas dalam kota"],
    translation: `Narator: Di kelas bahasa Jepang lokal, 3 orang staf berbicara.
Pria 1: Jumlah relawan yang mengajar bahasa Jepang di kelas tidak kunjung bertambah ya. Kami sudah memuat pengumuman rekrutmen relawan secara berkala di majalah pemerintah kota...
Wanita: Beberapa waktu lalu ada satu orang yang datang observasi, tapi tidak bisa masuk.
Pria 1: Hari itu jumlah relawan lebih sedikit dari biasanya. Satu relawan harus melayani sekitar 5 peserta dengan berbagai tingkat, dan melihat keadaan itu, orang tersebut merasa sulit dan mundur.
Pria 2: Kalau begitu, bagaimana kalau kita buat manual cara mengajar?
Wanita: Bukan masalah yang bisa diselesaikan dengan membuat manual. Tingkat dan tujuan peserta berbagai macam.
Pria 1: Ya juga.
Pria 2: Kalau begitu, bagaimana kalau kita rekrut dengan membagi jenis relawan? Relawan yang mengajar bahasa Jepang dan relawan yang menemani percakapan. Kalau relawan percakapan, mungkin ada yang mau mencoba.
Pria 1: Sebenarnya lebih baik kalau yang datang adalah orang yang bisa mengajar.
Wanita: Relawan mahasiswa yang sudah berusaha sampai tahun lalu keluar beberapa orang karena mulai bekerja. Mereka belajar linguistik dan pendidikan, jadi cara mengajarnya juga bagus. Bagaimana kalau kita minta izin memasang poster rekrutmen di universitas dalam kota?
Pria 2: Kalau mahasiswa, nanti keluar lagi karena kerja atau lainnya?
Pria 1: Ya, yang pertama harus dapat lamaran dulu. Lebih mencolok daripada majalah pemerintah kota. Silakan pasang. Kali ini kita rekrut tanpa membagi jenis relawan.

Apa yang diputuskan untuk dilakukan agar menambah relawan?`,
    rationale: "Setelah berdiskusi, diputuskan untuk memasang poster rekrutmen di universitas dalam kota (市内の大学に募集のポスターを張る). Usulan membuat manual ditolak, pembagian jenis relawan juga ditolak (今回は種類は分けずに). Jawaban D benar.",
    points: ["市内の大学に募集のポスターを張らせてもらいましょうか berarti usulan pasang poster di universitas.", "やってもらいましょうか berarti persetujuan untuk melakukannya.", "今回はボランティアの種類は分けずに募集してみましょう berarti tanpa membagi jenis relawan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4933", mondai: 5, number: 2, answer: "C",
    options: ["キャベツ", "きのこ", "いちご", "米"],
    questionJa: "女の人はどの農作物の説明を聞きたいと言っていますか。",
    questionId: "Tanaman pertanian mana yang ingin didengar penjelasannya oleh wanita?",
    optionTranslations: ["Kubis", "Jamur", "Stroberi", "Beras"],
    translation: `Narator: Di penjelasan tentang pertanian di sebuah kota, setelah mendengarkan penjelasan dari pejabat pemerintah, seorang pria dan wanita berbicara.
Pria: Perkenalkan 4 tanaman pertanian unggulan kota ini. Setelah penjelasan, kami juga menerima konsultasi individual untuk masing-masing tanaman.
Pertama, budidaya kubis yang memanfaatkan iklim sejuk dataran tinggi. Dari penyemaian hingga panen memerlukan perawatan, tetapi akhir-akhir ini mulai diakui sebagai daerah produksi, dan memiliki profitabilitas tinggi.
Kedua, jamur dan stroberi. Keduanya dibudidayakan di rumah kaca, perawatannya berat, tetapi pekerjaan fisik lebih ringan dibanding sawah atau ladang. Jamur kaya nutrisi dan baik untuk kesehatan, sehingga permintaannya stabil. Stroberi bekerja sama dalam tur panen untuk wisatawan, dan beberapa bahkan mengubah sebagian kebun menjadi kafe.
Terakhir, beras. Beras kota ini terkenal sejak dulu dengan rasanya yang enak. Investasi peralatan besar, tetapi petani dan pemerintah bersatu untuk membuat beras yang enak.
Pria 2: Berbagai macam ya. Dari mana Anda?
Wanita: Dari Tokyo. Saya ingin terlibat dalam pertanian. Tapi saya tidak terlalu percaya diri dengan kekuatan fisik.
Pria 2: Sepertinya ada yang pekerjaan fisiknya relatif ringan ya.
Wanita: Ya. Saya juga suka berinteraksi dengan orang, jadi selain pekerjaan pertanian, melayani pelanggan juga cocok untuk saya, dan saya ingin mendengar penjelasan itu.
Pria 2: Begitu. Saya ingin menghidupi diri dari pertanian, jadi tentu mengutamakan pendapatan.
Wanita: Ya memang.
Pria 2: Sebenarnya saya orang kota ini, jadi ada kenangan dengan tanaman yang dibuat secara tradisional, tapi lebih dari itu, saya tertarik untuk menjual lebih tanaman yang mulai diakui sebagai produk unggulan daerah baru, dan saya mau mendengar penjelasan itu.

Pertanyaan 1: Tanaman pertanian mana yang ingin didengar penjelasannya oleh wanita?`,
    rationale: "Wanita menjelaskan bahwa ia suka berinteraksi dengan orang dan ingin melayani pelanggan selain bekerja di pertanian. Stroberi adalah tanaman yang terkait dengan tur panen wisatawan dan kafe, sehingga cocok dengan keinginannya. Jawaban C (いちご/stroberi) benar.",
    points: ["農作業だけじゃなく、お客さんの対応もするのが向いてるかな berarti melayani pelanggan cocok untuknya.", "イチゴは観光客向けの収穫体験ツアーにも協力している berarti stroberi terkait pelayanan wisatawan.", "力仕事が少ない juga memenuhi karena ia tidak percaya diri dengan kekuatan fisik."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2022-4934", mondai: 5, number: 3, answer: "A",
    options: ["キャベツ", "きのこ", "いちご", "米"],
    questionJa: "男の人はどの農作物の説明を聞きたいと言っていますか。",
    questionId: "Tanaman pertanian mana yang ingin didengar penjelasannya oleh pria?",
    optionTranslations: ["Kubis", "Jamur", "Stroberi", "Beras"],
    translation: `（Lanjutan dari dialog yang sama）
Pria 2: Saya ingin menghidupi diri dari pertanian, jadi tentu mengutamakan pendapatan.
Wanita: Ya memang.
Pria 2: Sebenarnya saya orang kota ini, jadi ada kenangan dengan tanaman yang dibuat secara tradisional, tapi lebih dari itu, saya tertarik untuk menjual lebih tanaman yang mulai diakui sebagai produk unggulan daerah baru, dan saya mau mendengar penjelasan itu.

Pertanyaan 2: Tanaman pertanian mana yang ingin didengar penjelasannya oleh pria?`,
    rationale: "Pria menjelaskan bahwa ia tertarik dengan tanaman yang mulai diakui sebagai produk unggulan daerah baru (新しい地域の名産として評価され始めたもの). Dari penjelasan, kubis adalah tanaman yang akhir-akhir ini mulai diakui sebagai daerah produksi dengan profitabilitas tinggi. Jawaban A (キャベツ/kubis) benar.",
    points: ["新しい地域の名産として評価され始めたものをこれからもっと売り出す方に興味 berarti tertarik pada produk yang baru diakui.", "近年、産地として評価されるようになり berarti kubis baru-baru ini mulai diakui.", "収益性が高い juga sejalan dengan keinginan mengutamakan pendapatan."],
  },
];

function loadEnvFiles() {
  for (const file of [".env.local", ".env"]) {
    try {
      const content = fs.readFileSync(file, "utf8");
      for (const line of content.split(/\r?\n/)) {
        const m = line.match(/^([^#=]+)=(.*)$/);
        if (m) process.env[m[1].trim()] = m[2].trim();
      }
    } catch {}
  }
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function orderedList(items) {
  return `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
}

function bulletList(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function buildExplanation(config, transcript, _row) {
  return [
    "<h2>Jawaban Benar</h2>",
    `<p><strong>${config.answer}. ${escapeHtml(config.options[config.answer.charCodeAt(0) - 65])}</strong></p>`,
    "<h2>Transkrip Audio</h2>",
    `<p>${escapeHtml(transcript).replace(/\n/g, "<br>")}</p>`,
    "<h2>Terjemahan Indonesia</h2>",
    `<p>${escapeHtml(config.translation).replace(/\n/g, "<br>")}</p>`,
    `<p><strong>Pertanyaan:</strong> ${escapeHtml(config.questionJa)}</p>`,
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
  if (rows.length !== 14 || configs.length !== 14 || transcripts.length !== 14) throw new Error(`Expected exactly 14 targets: rows=${rows.length}, configs=${configs.length}, transcripts=${transcripts.length}`);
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
    // Allow overwriting fallback content (listening-answer-fallback-v1) but block overwriting other complete content
    const isFallback = row.explanation_translation_version === "listening-answer-fallback-v1";
    if (isComplete(row.effective_explanation) && row.effective_explanation !== explanation && !isFallback) throw new Error(`Refusing to overwrite different COMPLETE content: ${config.id}`);
    return { config, row, explanation, changed: row.explanation_id !== explanation || row.explanation_status !== "manual_transcript" || row.explanation_translation_version !== "listening-structured-v1" };
  });

  console.log(JSON.stringify({ mode: apply ? "apply" : "dry-run", package_id: PACKAGE_ID, targets: changes.length, would_change: changes.filter((item) => item.changed).length, before: beforeStats, fields: changes.map((item) => ({ id: item.config.id, mondai: item.config.mondai, number: item.config.number, answer: item.config.answer, chars: item.explanation.length, changed: item.changed })) }, null, 2));

  if (apply && changes.some((item) => item.changed)) {
    await sql.begin(async (tx) => {
      const locked = await loadRows(tx, true);
      for (const item of changes.filter((entry) => entry.changed)) {
        const current = locked.get(item.config.id);
        const currentIsFallback = current.explanation_translation_version === "listening-answer-fallback-v1";
        if (isComplete(current.effective_explanation) && current.effective_explanation !== item.explanation && !currentIsFallback) throw new Error(`Concurrent COMPLETE content: ${item.config.id}`);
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
