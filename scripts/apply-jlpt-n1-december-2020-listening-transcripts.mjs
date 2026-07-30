import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-december-2020";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2020/";
const TRANSCRIPT_SOURCE = "https://www.tiengnhatdongian.com/wp-content/uploads/2023/04/Dap-anScript-N1-12-2020.pdf";
const DATA_PATH = "scripts/data/jlpt-n1-december-2020-listening-transcripts.json";
const apply = process.argv.includes("--apply");
const dryRun = process.argv.includes("--dry-run");
if (apply === dryRun) throw new Error("Pass exactly one mode: --dry-run or --apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const transcripts = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const integratedTranslation = `Narator: Di universitas, seorang mahasiswi dan mahasiswa berbicara setelah mendengarkan penjelasan dosen.
Dosen: Di Fakultas Ilmu Sosial Terpadu ini, mulai tahun kedua mahasiswa dibagi menjadi empat program peminatan. Hari ini dan besok, mulai pukul dua siang, penjelasan tiap program diadakan di empat ruang. Ruang 1 untuk program manajemen, yang berfokus pada ekonomi dan manajemen. Ruang 2 untuk program kebijakan publik, yang mempelajari hukum terkait administrasi dan pelaksanaan kebijakan. Ruang 3 untuk program desain pariwisata, yang mempelajari cara menghidupkan daerah melalui pariwisata dan juga memiliki praktik kerja di industri pariwisata. Ruang 4 untuk program informasi media, yang mempelajari potensi serta dampak sosial media dan kemampuan menyampaikan informasi kepada masyarakat. Gunakan penjelasan ini sebagai bahan memilih program.
Wanita: Semuanya tampak menarik. Setelah lulus, aku ingin pulang ke daerah asal dan kalau bisa bekerja di kantor pemerintah kota.
Pria: Jadi kamu akan mendengarkan penjelasan program kebijakan publik?
Wanita: Daerah asalku kota bersejarah, tetapi sekarang kurang dikenal. Aku ingin lebih banyak wisatawan datang agar seluruh kota kembali hidup. Karena itu, aku ingin belajar dari sudut pandang tersebut, bukan dari sisi hukum. Hari ini aku akan mendengarkan penjelasan program itu.
Pria: Kamu sudah memikirkan masa depan dengan baik. Belakangan ini aku mulai tertarik pada pekerjaan media massa.
Wanita: Bukankah kamu akan meneruskan perusahaan keluargamu? Kukira kamu akan belajar manajemen perusahaan.
Pria: Orang tuaku memang mengatakan begitu, tetapi aku ingin mempelajari hal yang benar-benar menarik bagiku. Kemampuan menyampaikan informasi akan berguna dalam pekerjaan apa pun. Hari ini aku akan mendengarkan penjelasan program itu.
Wanita: Begitu.
Pertanyaan 1: Hari ini mahasiswi itu akan pergi ke ruang nomor berapa untuk mendengarkan penjelasan?
Pertanyaan 2: Hari ini mahasiswa itu akan pergi ke ruang nomor berapa untuk mendengarkan penjelasan?`;

const configs = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8989", mondai: 1, number: 1, answer: "C",
    options: ["煙が出ていないか確かめる", "レンジの上のものを動かす", "レンジの内側をふく", "使用を中止して修理に出す"],
    questionJa: "女の人は最初に何をしなければなりませんか。",
    questionId: "Apa yang pertama-tama harus dilakukan wanita itu?",
    optionTranslations: ["Memeriksa apakah ada asap", "Memindahkan benda di atas microwave", "Membersihkan bagian dalam microwave", "Berhenti memakai microwave dan membawanya untuk diperbaiki"],
    translation: `Narator: Seorang wanita menelepon pusat perbaikan. Apa yang pertama-tama harus dilakukan wanita itu?
Wanita: Saya ingin bertanya tentang microwave yang saya beli tiga bulan lalu.
Pria: Ya, ada masalah apa?
Wanita: Saat digunakan, muncul bau aneh, seperti bau hangus.
Pria: Apakah bersama bau itu juga keluar sesuatu seperti asap?
Wanita: Asap? Tidak ada.
Pria: Apakah ada benda yang diletakkan di atas microwave?
Wanita: Tidak ada benda khusus.
Pria: Kalau begitu, mungkin ada sisa makanan atau minyak menempel di bagian dalam lalu memunculkan bau ketika dipanaskan. Jika kotorannya dibersihkan, saya rasa baunya akan hilang.
Wanita: Baik, akan saya coba.
Pria: Jika itu belum menyelesaikan masalah, silakan kirim untuk diperbaiki. Petugas akan mengambilnya, jadi mohon telepon kami kembali.
Wanita: Baik.
Pria: Terima kasih.
Narator: Apa yang pertama-tama harus dilakukan wanita itu?`,
    rationale: "Petugas terlebih dahulu meminta wanita itu membersihkan sisa makanan atau minyak di bagian dalam microwave. Perbaikan baru dilakukan jika langkah tersebut tidak menyelesaikan masalah, sehingga jawaban C benar.",
    points: ["汚れを拭き取る berarti membersihkan kotoran dengan mengelap.", "もしそれでも menandai langkah lanjutan, bukan tindakan pertama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8990", mondai: 1, number: 2, answer: "B",
    options: ["荷物をもう一度送る", "運送会社に連絡する", "資料をメールで送る", "荷物を支社に持っていく"],
    questionJa: "男の人はこの後まず、何をしますか。", questionId: "Apa yang pertama-tama akan dilakukan pria itu setelah ini?",
    optionTranslations: ["Mengirim ulang paket", "Menghubungi perusahaan pengiriman", "Mengirim materi melalui surel", "Membawa paket ke kantor cabang"],
    translation: `Narator: Di sebuah perusahaan, kepala bagian dan seorang pria sedang berbicara. Apa yang pertama-tama akan dilakukan pria itu setelah ini?
Wanita: Hayashi, kantor cabang Osaka baru saja menelepon. Paket yang seharusnya tiba kemarin masih belum sampai.
Pria: Apa? Sampel produk baru dan materi pengenalan produk itu, bukan? Saya sudah mengirimnya agar tiba kemarin.
Wanita: Barang itu akan dipakai pada pameran peralatan elektronik lusa, jadi harus tiba hari ini.
Pria: Apakah saya segera mengirim barang cadangan?
Wanita: Tunggu. Pertama kita harus mengetahui keadaan paketnya. Tolong tanyakan kepada perusahaan pengiriman.
Pria: Baik.
Wanita: Materinya sudah dikirim sebagai data elektronik, jadi masalahnya sampelnya. Jika sampai tidak ditemukan, membawanya langsung mungkin lebih cepat.
Pria: Benar.
Wanita: Saya akan menghubungi kantor cabang Osaka. Waktunya sudah dekat, jadi segera bertindak.
Pria: Baik.
Narator: Apa yang pertama-tama akan dilakukan pria itu setelah ini?`,
    rationale: "Kepala bagian menghentikan usulan mengirim ulang dan meminta pria itu terlebih dahulu memastikan posisi paket kepada perusahaan pengiriman. Karena itu jawaban B benar.",
    points: ["とにかく荷物の状況を把握しないと menunjukkan prioritas pertama.", "万が一 menandai tindakan cadangan jika paket tidak ditemukan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8991", mondai: 1, number: 3, answer: "A",
    options: ["申込者の情報をまとめる", "料理で使う道具を準備する", "自己紹介のゲームを考える", "当日のスケジュール表を作る"],
    questionJa: "男の学生はこの後、何をしなければなりませんか。", questionId: "Apa yang harus dilakukan mahasiswa itu setelah ini?",
    optionTranslations: ["Merangkum informasi pendaftar", "Menyiapkan peralatan memasak", "Memikirkan permainan perkenalan", "Membuat jadwal acara"],
    translation: `Narator: Seorang mahasiswa dan mahasiswi klub pertukaran internasional sedang berbicara. Apa yang harus dilakukan mahasiswa itu setelah ini?
Pria: Untuk acara pertukaran dengan mahasiswa asing, sudah ada 50 pendaftar. Mungkin rencana membuat dan makan okonomiyaki bersama menarik. Mahasiswa asing dan Jepang jumlahnya kira-kira setengah-setengah.
Wanita: Lima puluh orang, lebih banyak dari perkiraan. Kita perlu merangkum kewarganegaraan, fakultas, dan informasi lain untuk membagi kelompok, lalu membuat daftar.
Pria: Apakah peralatan memasaknya perlu ditambah?
Wanita: Peralatan sudah disiapkan lebih. Yang perlu dipikirkan adalah jalannya acara. Perkenalan satu per satu akan memakan waktu, jadi mungkin lebih baik memakai permainan singkat.
Pria: Sebagai kesempatan untuk saling mengenal, ya.
Wanita: Aku akan memikirkannya sebelum rapat minggu depan. Kita juga ingin membagi kelompok minggu depan, jadi bisakah kamu menyiapkan daftarnya sebelum itu?
Pria: Baik.
Wanita: Aku akan membuat rancangan jadwal acara, lalu kita periksa saat rapat.
Narator: Apa yang harus dilakukan mahasiswa itu setelah ini?`,
    rationale: "Mahasiswi secara langsung meminta mahasiswa membuat daftar informasi pendaftar sebelum rapat minggu depan. Peralatan sudah tersedia, sedangkan permainan dan jadwal dikerjakan mahasiswi, sehingga A benar.",
    points: ["リスト、お願いしてもいい adalah permintaan langsung kepada mahasiswa.", "Perhatikan siapa pelaku setiap tugas, bukan hanya tugas yang disebut."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8992", mondai: 1, number: 4, answer: "B",
    options: ["社内アンケートを行う", "パソコンの機能のテストを受ける", "パソコン操作のマニュアルを作る", "講師の派遣を依頼する"],
    questionJa: "男の人はこれからまず、何をしなければなりませんか。", questionId: "Apa yang pertama-tama harus dilakukan pria itu?",
    optionTranslations: ["Mengadakan survei internal", "Mengikuti tes kemampuan komputer", "Membuat panduan penggunaan komputer", "Meminta pengiriman instruktur"],
    translation: `Narator: Seorang wanita dan pria di perusahaan membicarakan pelatihan pegawai baru. Apa yang pertama-tama harus dilakukan pria itu?
Wanita: Kato, tolong koordinasikan keseluruhan pelatihan pegawai baru tahun depan.
Pria: Pada survei internal tahun lalu ada usulan perbaikan, bukan?
Wanita: Banyak yang meminta pelatihan dasar komputer. Karena ponsel pintar semakin umum, cukup banyak orang yang tidak terbiasa dengan papan ketik dan pengoperasian komputer.
Pria: Tetapi ada juga yang sudah mampu.
Wanita: Karena itu, sebaiknya kemampuan komputer mereka diperiksa sebelum pelatihan. Aku menemukan tes gratis di internet yang mengukur kemampuan komputer melalui soal praktik dan pengetahuan. Tolong coba tes itu untuk memastikan apakah isinya sesuai. Nanti kuberikan situsnya.
Pria: Baik. Kalau digunakan dan ada yang kemampuannya rendah, apakah kita membuat panduan?
Wanita: Panduan saja mungkin sulit.
Pria: Benar.
Wanita: Setelah melihat hasilnya, kita tentukan isi pelatihan. Kita juga bisa meminta instruktur dari luar.
Pria: Baik.
Narator: Apa yang pertama-tama harus dilakukan pria itu?`,
    rationale: "Survei sudah dilakukan tahun lalu. Tugas langsung pria adalah mencoba tes kemampuan komputer untuk menilai kelayakan isinya; panduan dan instruktur baru dipertimbangkan setelah hasil tes. Jawaban B benar.",
    points: ["試しにやってみてくれる adalah permintaan untuk mencoba tes.", "結果を見てから menempatkan keputusan lain setelah tes."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8993", mondai: 1, number: 5, answer: "D",
    options: ["追加でインタビューする", "インタビューした内容を要約する", "録音したインタビューの音声を文字にする", "インタビューから引用できる発言を探す"],
    questionJa: "記者はこの後、何をしなければなりませんか。", questionId: "Apa yang harus dilakukan wartawan itu setelah ini?",
    optionTranslations: ["Melakukan wawancara tambahan", "Merangkum isi wawancara", "Menyalin seluruh rekaman wawancara", "Mencari pernyataan wawancara yang dapat dikutip"],
    translation: `Narator: Seorang wartawan majalah dan pemimpin redaksi sedang berbicara di penerbit. Apa yang harus dilakukan wartawan itu setelah ini?
Pria: Apakah Anda sudah memeriksa naskah artikel khusus yang saya serahkan?
Wanita: Sudah. Temanya pindah pekerjaan setelah usia 40 tahun. Susunannya baik, tetapi cerita orang yang pernah pindah pekerjaan didasarkan pada wawancara, bukan?
Pria: Ya, saya merangkum wawancara dengan lima orang.
Wanita: Jumlahnya cukup. Untuk merangkum, kamu mungkin mengubah kata-kata mereka, tetapi sebaiknya masukkan ungkapan asli mereka. Kata-kata langsung jauh lebih kuat.
Pria: Baik.
Wanita: Apakah rekamannya sudah ditulis?
Pria: Tidak semuanya, tetapi bagian penting sudah.
Wanita: Kalau begitu, cari di antaranya pernyataan yang dapat langsung digunakan dalam artikel. Manfaatkan wawancara itu semaksimal mungkin.
Pria: Baik.
Narator: Apa yang harus dilakukan wartawan itu setelah ini?`,
    rationale: "Wawancara dan rangkuman sudah selesai, dan bagian penting rekaman sudah ditulis. Pemimpin redaksi meminta wartawan mencari ucapan asli yang bisa langsung dikutip, sehingga D benar.",
    points: ["そのまま使えそう menandai kutipan yang dapat dipakai tanpa parafrasa.", "Bedakan pekerjaan yang sudah selesai dari revisi berikutnya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8994", mondai: 1, number: 6, answer: "B",
    options: ["品物に値段のシールを張る", "品物を種類別に分ける", "品物を新品と中古品に分ける", "品物を販売する場所に運ぶ"],
    questionJa: "ボランティアの人たちはこれからまず、何をしなければなりませんか。", questionId: "Apa yang pertama-tama harus dilakukan para relawan?",
    optionTranslations: ["Menempelkan label harga", "Memisahkan barang berdasarkan jenis", "Memisahkan barang baru dan bekas", "Membawa barang ke tempat penjualan"],
    translation: `Narator: Seorang wanita berbicara di lokasi bazar. Apa yang pertama-tama harus dilakukan para relawan?
Wanita: Para relawan, mohon menyortir barang untuk bazar besok dan menempelkan label harga berdasarkan daftar harga. Agar efisien, pertama pisahkan berdasarkan jenis seperti pakaian dan mainan, lalu masukkan ke kotak yang sudah disediakan. Tahun lalu barang juga dipisahkan menjadi baru dan bekas, tetapi tahun ini tidak perlu karena terlalu rumit. Setelah pemberian harga selesai, bawa barang ke tiap sudut penjualan. Lokasi penjualannya sudah ditempel di dalam ruangan.
Narator: Apa yang pertama-tama harus dilakukan para relawan?`,
    rationale: "Wanita menyatakan bahwa agar pekerjaan efisien, relawan harus terlebih dahulu memisahkan barang berdasarkan jenis. Label harga dan pemindahan ke lokasi penjualan dilakukan setelahnya, sehingga B benar.",
    points: ["先にそれをお願いします menunjukkan tugas yang harus didahulukan.", "今年はその区別はしません menolak pilihan pemisahan baru dan bekas."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8995", mondai: 2, number: 1, answer: "B",
    options: ["新しい製品の開発をしないこと", "昔から製品を作らなくなったこと", "製品の質よりデザインを重視していること", "製品の販売方針がよく変わること"],
    questionJa: "女の人は何が残念だと言っていますか。", questionId: "Apa yang menurut wanita itu disayangkan?",
    optionTranslations: ["Perusahaan tidak mengembangkan produk baru", "Perusahaan berhenti membuat produk lama", "Perusahaan lebih mementingkan desain daripada mutu", "Kebijakan penjualan sering berubah"],
    translation: `Narator: Seorang wanita dan pria berbicara di perusahaan. Apa yang menurut wanita itu disayangkan?
Wanita: Sejak direktur utama berganti, banyak hal berubah.
Pria: Suasana kantor menjadi lebih cerah. Mungkin karena seri panci baru laris.
Wanita: Ya.
Pria: Ada apa?
Wanita: Seri panci lama dihentikan produksinya, bukan? Aku sangat menyukainya dan berharap produk itu dipertahankan. Padahal itu produk unggulan sejak perusahaan berdiri.
Pria: Aku juga menyukai seri baru. Desainnya bergaya dan mutunya lebih baik.
Wanita: Benar, kabarnya juga mudah digunakan.
Pria: Penghentian seri lama dilakukan untuk menata lini produksi, jadi tidak bisa dihindari.
Wanita: Ya, itu kebijakan direktur. Aku hanya merasa sayang.
Narator: Apa yang menurut wanita itu disayangkan?`,
    rationale: "Wanita secara eksplisit menyesalkan penghentian produksi seri panci lama yang telah dibuat sejak perusahaan berdiri. Ia tidak mengkritik produk baru, mutu, atau kebijakan penjualan, sehingga B benar.",
    points: ["製造中止 berarti penghentian produksi.", "ただ残念なだけ menegaskan inti perasaan wanita."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8996", mondai: 2, number: 2, answer: "C",
    options: ["今年加入した選手が活躍しそうだから", "怪我をしていた中心選手が復帰するから", "若手選手の力が伸びてきているから", "選手が監督の考えをよく理解しているから"],
    questionJa: "男の人はどうしてこのチームに注目していますか。", questionId: "Mengapa pria itu memperhatikan tim ini?",
    optionTranslations: ["Pemain yang bergabung tahun ini tampaknya akan berprestasi", "Pemain inti yang cedera akan kembali", "Kemampuan pemain muda terus berkembang", "Para pemain sudah memahami strategi pelatih"],
    translation: `Narator: Di televisi, penyiar dan seorang pria membicarakan tim sepak bola. Mengapa pria itu memperhatikan tim ini?
Wanita: Hari ini komentator Sato akan memprediksi juara tahun ini. Tim mana yang Anda perhatikan?
Pria: Tidak ada tim yang sangat menonjol, tetapi saya memperhatikan Big Tokyo.
Wanita: Penilaian orang lain tidak terlalu tinggi.
Pria: Tim tidak punya dana untuk merekrut pemain baru dan Suzuki, pemain inti, tampaknya tidak bisa bermain karena cedera.
Wanita: Ya.
Pria: Namun, sejak paruh kedua tahun lalu, banyak pemain awal usia dua puluhan mulai menjadi pemain reguler. Pemain muda seperti mereka mencakup separuh tim, dan mutu permainan mereka meningkat setiap pertandingan.
Wanita: Memang benar.
Pria: Jika musim ini cara bermain pelatih semakin dipahami para pemain, mungkin mereka bisa membuat kejutan.
Wanita: Kalau begitu, mereka patut diharapkan.
Narator: Mengapa pria itu memperhatikan tim ini?`,
    rationale: "Alasan yang sudah terjadi dan menjadi dasar perhatian pria adalah perkembangan kemampuan pemain muda. Pemahaman strategi pelatih masih dinyatakan sebagai syarat di masa depan, sedangkan pemain inti belum pulih. Jadi C benar.",
    points: ["試合を重ねるごとに berarti setiap kali pertandingan bertambah.", "浸透していったら adalah kondisi, bukan fakta yang sudah terpenuhi."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8997", mondai: 2, number: 3, answer: "C",
    options: ["文字の基本的な入力方法", "文章を保存する方法", "図表や画像を入れる方法", "レイアウトを整える方法"],
    questionJa: "今日これから勉強する内容は何ですか。", questionId: "Apa yang akan dipelajari mulai sekarang?",
    optionTranslations: ["Cara dasar memasukkan teks", "Cara menyimpan dokumen", "Cara memasukkan tabel, diagram, dan gambar", "Cara menata tata letak"],
    translation: `Narator: Seorang pengajar berbicara dalam kursus komputer. Apa yang akan dipelajari mulai sekarang?
Pria: Hari ini kita melanjutkan belajar membuat dokumen. Sebelum itu, apakah ada pertanyaan? Jika tidak ada, kita masuk ke penyisipan tabel, diagram, dan gambar. Pada pertemuan sebelumnya kita mempelajari input teks dasar dan cara menyimpan dokumen. Berdasarkan hal itu, hari ini kita mulai materi berikutnya. Ada yang sejak awal memikirkan tata letak, tetapi itu akan dipelajari nanti. Untuk hari ini, abaikan dahulu tampilannya. Mari kita mulai.
Narator: Apa yang akan dipelajari mulai sekarang?`,
    rationale: "Pengajar mengatakan bahwa materi hari ini adalah memasukkan tabel, diagram, dan gambar. Input teks dan penyimpanan sudah dipelajari, sedangkan tata letak baru akan dibahas nanti. Jawaban C benar.",
    points: ["図表や画像の挿入 berarti penyisipan tabel/diagram dan gambar.", "前回 dan もう少し先 membedakan materi lama dan materi mendatang."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8998", mondai: 2, number: 4, answer: "A",
    options: ["店内の壁の色を変える", "店内の照明を暗くする", "テーブルの間隔をあげる", "店内に植物を置く"],
    questionJa: "女の人はこの店の売り上げを伸ばすためにどんなアドバイスをしていますか。", questionId: "Saran apa yang diberikan wanita itu untuk meningkatkan penjualan?",
    optionTranslations: ["Mengubah warna dinding", "Meredupkan pencahayaan", "Memperlebar jarak meja", "Menaruh tanaman di dalam restoran"],
    translation: `Narator: Seorang konsultan interior dan pemilik restoran sedang berbicara. Saran apa yang diberikan wanita itu untuk meningkatkan penjualan?
Wanita: Anda ingin berkonsultasi tentang renovasi restoran ini.
Pria: Bangunannya sudah tua dan penjualan tidak meningkat. Saya berharap renovasi bisa menambah pelanggan.
Wanita: Dindingnya seragam berwarna biru. Biru memberi kesan bersih, tetapi merah atau jingga membuat orang lebih aktif sehingga waktu tinggal pelanggan lebih pendek.
Pria: Artinya perputaran pelanggan meningkat. Itu bagus.
Wanita: Kalau begitu, sebaiknya bagian ini diperbaiki. Pencahayaan sudah cukup terang. Tempat yang terang bisa menarik lebih banyak pelanggan.
Pria: Saya pernah mendengar restoran sebaiknya tidak terlalu terang.
Wanita: Jika jarak meja sempit, cahaya terang membuat pelanggan tidak nyaman karena mudah melihat meja sebelah. Tetapi jarak meja di sini sudah cukup, jadi tidak masalah.
Pria: Begitu.
Wanita: Tanaman biasanya saya sarankan untuk restoran yang ingin pelanggan bersantai lebih lama.
Pria: Baik, akan saya pertimbangkan.
Narator: Saran apa yang diberikan wanita itu untuk meningkatkan penjualan?`,
    rationale: "Konsultan menyarankan mengganti warna biru dengan warna hangat agar perputaran pelanggan meningkat. Pencahayaan dan jarak meja sudah sesuai, sedangkan tanaman cocok untuk tujuan yang berbeda. Jawaban A benar.",
    points: ["この点を改善 refers pada warna dinding yang baru dibahas.", "回転率 adalah tingkat perputaran pelanggan atau meja."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-8999", mondai: 2, number: 5, answer: "B",
    options: ["再利用できる金属が少ししかないから", "思い出の詰まった携帯電話だから", "再利用の手続きが面倒だから", "個人情報が流出する心配があるから"],
    questionJa: "男の人が携帯電話の部品の再利用に協力していないのはどうしてですか。", questionId: "Mengapa pria itu belum menyerahkan teleponnya untuk didaur ulang?",
    optionTranslations: ["Logam yang dapat didaur ulang hanya sedikit", "Telepon itu penuh kenangan", "Prosedur daur ulang merepotkan", "Ia khawatir data pribadinya bocor"],
    translation: `Narator: Seorang wanita dan pria membicarakan telepon yang sudah tidak digunakan. Mengapa pria itu belum menyerahkannya untuk didaur ulang?
Wanita: Murata, apa yang kamu lakukan dengan telepon lamamu?
Pria: Kusimpan di laci. Kenapa?
Wanita: Logam berharga dari peralatan dan telepon bekas dapat diambil dan digunakan kembali.
Pria: Aku tahu. Jumlah dari tiap produk kecil, tetapi totalnya sangat besar.
Wanita: Aku sudah membawa telepon lamaku ke toko. Kamu juga sebaiknya menyerahkannya.
Pria: Itu telepon pertama yang kubeli dan datanya masih ada.
Wanita: Toko yang menghapus data dengan pasti tidak perlu dikhawatirkan. Hindari toko yang prosedurnya tidak jelas.
Pria: Kurasa kebocoran data bisa dicegah, tetapi ada banyak kenangan di telepon itu sehingga aku tidak mudah melepaskannya.
Wanita: Padahal itu sumber daya berharga.
Pria: Ya.
Narator: Mengapa pria itu belum menyerahkannya untuk didaur ulang?`,
    rationale: "Pria menyatakan bahwa masalah privasi dapat ditangani, tetapi ia sulit melepaskan telepon pertamanya karena banyak kenangan. Karena itu alasan sebenarnya adalah pilihan B.",
    points: ["思い出もあるから簡単には手放せない adalah alasan penentu.", "Pernyataan tentang data pribadi justru disangkal sebagai kekhawatiran utama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-9000", mondai: 2, number: 6, answer: "A",
    options: ["新商品の開発", "技術力の向上", "顧客心理の理解", "海外での商品の売上向上"],
    questionJa: "漫画は社長にとって何に役立っていると言っていますか。", questionId: "Menurut direktur, untuk apa manga berguna baginya?",
    optionTranslations: ["Mengembangkan produk baru", "Meningkatkan kemampuan teknologi", "Memahami psikologi pelanggan", "Meningkatkan penjualan produk di luar negeri"],
    translation: `Narator: Penyiar radio dan seorang direktur sedang berbicara. Menurut direktur, untuk apa manga berguna baginya?
Wanita: Direktur Yoshida, saya dengar Anda membaca seluruh 30 jilid manga Samurai Monogatari.
Pria: Ya, dan manga itu menjadi pemicu pengembangan produk kami. Manga adalah gudang gagasan. Ada produk lain yang juga dibuat berdasarkan petunjuk dari manga.
Wanita: Begitu.
Pria: Pembaca manga bertambah di dalam dan luar negeri. Karyanya luas dan mendalam, dari prediksi teknologi masa depan hingga psikologi manusia. Banyak orang menjadi tertarik pada budaya dan teknologi Jepang melalui manga.
Wanita: Manga kini turut menyebarkan budaya Jepang.
Pria: Saya berharap semakin banyak orang memahami Jepang sehingga kelak produk Jepang populer dan wilayah penjualan kami di luar negeri meluas.
Narator: Menurut direktur, untuk apa manga berguna baginya?`,
    rationale: "Direktur memberi contoh langsung bahwa manga memicu pengembangan produk dan menjadi sumber gagasan. Penjualan luar negeri hanya disebut sebagai harapan masa depan, sehingga A benar.",
    points: ["きっかけで商品開発に繋がった menunjukkan hubungan langsung yang sudah terjadi.", "期待しています menandai harapan, bukan manfaat yang telah terwujud."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-9001", mondai: 2, number: 7, answer: "C",
    options: ["食料品を自宅まで届けること", "弁当を自宅まで届けること", "車で移動販売を行うこと", "店への移動手段を増やすこと"],
    questionJa: "アナウンサーはどんな対応策が一番喜ばれていると言っていますか。", questionId: "Langkah penanganan apa yang menurut penyiar paling disukai?",
    optionTranslations: ["Mengantarkan bahan makanan ke rumah", "Mengantarkan bento ke rumah", "Melakukan penjualan keliling dengan mobil", "Menambah sarana transportasi menuju toko"],
    translation: `Narator: Seorang penyiar radio membicarakan masalah di sebuah kota. Langkah penanganan apa yang menurut penyiar paling disukai?
Wanita: Di Kota Sakura, supermarket besar dibangun di pinggiran kota sehingga toko dekat permukiman berkurang. Orang yang tidak dapat mengemudi, terutama lansia, kesulitan membeli kebutuhan sehari-hari. Pemerintah kota bekerja sama dengan perusahaan untuk menjalankan berbagai langkah. Supermarket mengantarkan sayuran dan bahan makanan ke rumah, dan ada pula layanan pengantaran bento. Namun, yang paling mendapat sambutan baik adalah mobil bermuatan barang yang berkeliling secara berkala di kawasan permukiman. Warga senang karena dapat berbelanja di dekat rumah. Untuk warga yang ingin pergi ke toko, penambahan bus menuju supermarket pinggiran kota juga sedang dipertimbangkan.
Narator: Langkah penanganan apa yang menurut penyiar paling disukai?`,
    rationale: "Frasa 中でも評判がいいのは langsung menunjuk mobil bermuatan barang yang berkeliling di kawasan permukiman. Pengantaran bahan makanan dan bento hanya contoh langkah lain, sedangkan penambahan bus masih direncanakan. Jadi C benar.",
    points: ["中でも評判がいい berarti yang paling mendapat sambutan baik di antara pilihan yang ada.", "Opsi C telah dikoreksi agar kembali sesuai urutan sumber dan kunci PDF."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-9020", mondai: 5, number: 1, answer: "C",
    options: ["1", "2", "3", "4"],
    questionJa: "問題を改善するために今回はどうすることにしましたか。", questionId: "Apa yang diputuskan kali ini untuk memperbaiki masalah?",
    optionTranslations: ["Meninjau kembali gaji staf", "Mengadakan wawancara rutin di setiap fasilitas", "Mengadakan pelatihan agar staf dapat berinteraksi dengan staf fasilitas lain", "Mendukung penggunaan robot perawatan"],
    translation: `Narator: Tiga pegawai kantor pemerintah kota sedang berbicara.
Wanita 1: Beberapa tahun terakhir fasilitas lansia kekurangan tenaga perawatan. Kita harus bertindak.
Pria: Banyak orang berhenti sebelum tiga tahun. Apakah karena pekerjaan fisiknya berat?
Wanita 1: Mungkin. Memperbaiki kondisi kerja adalah jalan terdekat, tetapi itu keputusan tiap fasilitas.
Wanita 2: Banyak orang mengatakan sulit karena tidak ada tempat untuk mencurahkan masalah.
Wanita 1: Kalau begitu, apakah kita mengarahkan setiap fasilitas untuk mengadakan wawancara rutin antara pengelola dan pegawai baru?
Wanita 2: Menurut saya mereka membutuhkan hubungan horizontal. Sering kali hanya ada satu pegawai baru di sebuah fasilitas. Mereka perlu tempat berbicara dengan orang sebaya atau seangkatan, termasuk hal yang sulit disampaikan kepada atasan.
Pria: Maksudnya pegawai dari beberapa fasilitas berkumpul? Penjadwalannya sulit.
Wanita 2: Jika dibuat sebagai pelatihan, mereka bisa ikut dalam jam kerja. Bagaimana kalau dimulai dengan diskusi santai?
Pria: Apakah bicara saja menyelesaikan masalah? Kita juga bisa membuat subsidi robot perawatan untuk mengurangi beban kerja.
Wanita 1: Membuat sistem itu sulit dilakukan tahun anggaran ini. Kali ini mari kita konkretkan usulan yang menekankan hubungan antarfasilitas.
Narator: Apa yang diputuskan kali ini untuk memperbaiki masalah?
Pilihan 1: Meninjau kembali gaji staf.
Pilihan 2: Mengadakan wawancara rutin di setiap fasilitas.
Pilihan 3: Mengadakan pelatihan agar staf dapat berinteraksi dengan staf fasilitas lain.
Pilihan 4: Mendukung penggunaan robot perawatan.`,
    rationale: "Keputusan akhir adalah mengembangkan usulan hubungan horizontal antarfasilitas melalui pelatihan bersama. Wawancara dengan atasan tidak memenuhi kebutuhan itu, sedangkan subsidi robot belum dapat dilakukan tahun ini. Jawaban C atau pilihan 3 benar.",
    points: ["横の繋がり berarti hubungan antarrekan pada tingkat yang setara.", "今回は...案を具体化 menandai keputusan akhir rapat."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-9021", mondai: 5, number: 2, answer: "C",
    options: ["一番教室", "二番教室", "三番教室", "四番教室"],
    questionJa: "女の学生は今日、何番の教室に説明を聞きに行きますか。", questionId: "Mahasiswi itu pergi ke ruang nomor berapa?",
    optionTranslations: ["Ruang 1", "Ruang 2", "Ruang 3", "Ruang 4"], translation: integratedTranslation,
    rationale: "Mahasiswi ingin mempelajari cara menghidupkan kota bersejarahnya melalui pariwisata. Program tersebut adalah desain pariwisata yang dijelaskan di ruang 3, sehingga C benar.",
    points: ["観光によって地域を活性化 sesuai dengan tujuan mahasiswi.", "Jangan memilih kebijakan publik hanya karena ia menyebut pekerjaan di kantor pemerintah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2020-9022", mondai: 5, number: 3, answer: "D",
    options: ["一番教室", "二番教室", "三番教室", "四番教室"],
    questionJa: "男の学生は今日、何番の教室に説明を聞きに行きますか。", questionId: "Mahasiswa itu pergi ke ruang nomor berapa?",
    optionTranslations: ["Ruang 1", "Ruang 2", "Ruang 3", "Ruang 4"], translation: integratedTranslation,
    rationale: "Mahasiswa tertarik pada media massa dan kemampuan menyampaikan informasi. Itu merupakan program informasi media di ruang 4, sehingga D benar. Rencana meneruskan perusahaan keluarga adalah keinginan orang tuanya, bukan pilihannya hari ini.",
    points: ["自分が興味のあることを勉強したい menunjukkan pilihan pribadinya.", "情報発信力 menghubungkan minatnya dengan program informasi media."],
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
    if (!row.audio_url?.startsWith("r2://jlpt-exam/media/") || !row.source_audio_url?.includes("december-2020-real-exam")) throw new Error(`Audio mapping mismatch: ${config.id}`);
    const source = transcripts.find((item) => item.mondai === config.mondai && item.number === config.number);
    if (!source || source.answer !== "ABCD".indexOf(config.answer) + 1 || !source.transcript.includes(config.questionJa)) throw new Error(`Transcript mapping mismatch: ${config.id}`);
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
