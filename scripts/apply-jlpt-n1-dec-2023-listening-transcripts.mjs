import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-december-2023";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2023/";
const TRANSCRIPT_SOURCE = "http://aixinjp.com/a/lianxifangshi/zhentidaan/2023/1205/1109.html";
const DATA_PATH = "scripts/data/jlpt-n1-dec-2023-listening-transcripts.json";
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
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3939", mondai: 1, number: 1, answer: "C",
    options: ["けいやくしょをかくにんする", "山下やました食品しょくひんに納品のうひんに行いく", "工場こうばに納品のうひん日びの変更へんこうを依頼いらいする", "山下やました食品しょくひんと打うち合あわせをする"],
    questionJa: "男の人はこの後まず、何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan pria pertama-tama setelah ini?",
    optionTranslations: ["Mengonfirmasi surat kontrak", "Pergi mengirim ke Yamashita Foods", "Meminta perubahan tanggal pengiriman ke pabrik", "Berdiskusi dengan Yamashita Foods"],
    translation: `Narator: Di departemen penjualan perusahaan jam, seorang atasan dan pria berbicara. Apa yang harus dilakukan pria pertama-tama setelah ini?
Wanita: Tanaka-san, tadi ada telepon dari Yamashita Foods. Mereka meminta agar100 jam meja untuk peringatan pendirian perusahaan mereka bisa dikirim lebih cepat.
Pria: Batas waktu pengirimannya Selasa minggu depan kan?
Wanita: Ya, batas waktu yang tertulis di kontrak pihak sana juga tahu, tapi sepertinya ada sesuatu.
Pria: Oh begitu. Produknya sesuai jadwal akan dikirim langsung dari pabrik kita ke pihak sana pada Selasa minggu depan...
Wanita: Ya. Coba minta pabrik untuk memajukan batas waktunya. Pabrik biasanya menyelesaikan2-3 hari lebih awal, jadi minggu ini pasti sudah sampai. Setelah mengonfirmasi jadwal pengiriman, lebih baik bicara dengan Yamashita Foods.
Pria: Baik, saya mengerti.

Apa yang harus dilakukan pria pertama-tama setelah ini?`,
    rationale: "Atasan mengatakan 'coba minta pabrik untuk memajukan batas waktu pengiriman'. Setelah mengonfirmasi jadwal pengiriman, baru berbicara dengan Yamashita Foods. Jadi yang pertama harus dilakukan pria adalah meminta perubahan tanggal pengiriman ke pabrik. Jawaban C benar.",
    points: ["工場に納期の前倒しを頼んでみて berarti minta pabrik memajukan batas waktu.", "納品の日程を確認した上で、山下食品さんと話したほうがいい berarti konfirmasi dulu jadwal, baru bicara dengan klien.", "まず最初にすべきことは工場への依頼 berarti langkah pertama adalah permintaan ke pabrik."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3940", mondai: 1, number: 2, answer: "C",
    options: ["のせる写真しゃしんを増ふやす", "鳥とりの説明せつめいを加くわえる", "見出みだしの表現ひょうげんを変かえる", "目次もくじを入いれる"],
    questionJa: "男の職員は来月号の表紙をどのように修正しますか。",
    questionId: "Bagaimana pegawai pria akan memperbaiki sampul edisi bulan depan?",
    optionTranslations: ["Menambah jumlah foto yang dimuat", "Menambahkan penjelasan tentang burung", "Mengubah ekspresi judul", "Memasukkan daftar isi"],
    translation: `Narator: Di kantor pemerintah kota, pegawai wanita dan pria berbicara tentang majalah informasi kota. Bagaimana pegawai pria akan memperbaiki sampul edisi bulan depan?
Wanita: Sato-san, saya sudah melihat rancangan sampul majalah edisi bulan depan.
Pria: Ya.
Wanita: Edisi bulan depan temanya pengenalan berbagai burung liar yang bisa dilihat di Kota Hikari, jadi ada satu foto close-up burung yang dimuat besar ya.
Pria: Ya, saya pikir bisa menunjukkan kejutan bahwa di Kota Hikari juga bisa melihat burung secantik ini.
Wanita: Saya kira akan dimuat beberapa foto burung, tapi ini juga punya daya tarik tersendiri dan tidak buruk.
Pria: Terima kasih. Oh, apakah penjelasan singkat tentang burung ini diletakkan di bagian bawah sampul?
Wanita: Hmm, tolong masukkan itu ke halaman fitur. Lalu, soal judul sampul 'Burung Indah Kota Hikari'...
Pria: Ya.
Wanita: Ekspresi seperti 'Mari Mencari Burung Kota Hikari' lebih menarik perhatian bukan? Bulan ini daftar isi sudah dimasukkan di pojok sampul. Itu menurut saya bagus.
Pria: Baik, saya akan memperbaiki poin-poin yang Anda sebutkan.

Bagaimana pegawai pria akan memperbaiki sampul edisi bulan depan?`,
    rationale: "Wanita menyarankan untuk mengubah judul dari 'Burung Indah Kota Hikari' menjadi ekspresi seperti 'Mari Mencari Burung Kota Hikari' agar lebih menarik perhatian. Penjelasan burung dimasukkan ke halaman fitur (bukan dihapus), dan daftar isi tetap di pojok sampul. Yang perlu diperbaiki adalah mengubah ekspresi judul. Jawaban C benar.",
    points: ["「光市の野鳥を探そう」のような表現の方が目を引くんじゃないでしょうか berarti ekspresi yang lebih menarik perhatian.", "説明は特集ページに入れて berarti penjelasan dipindah ke halaman fitur.", "目次を表紙の隅に入れたのはいい berarti daftar isi tetap dipertahankan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3941", mondai: 1, number: 3, answer: "B",
    options: ["大学だいがく時代じだいの同級生どうきゅうせいに声こえをかける", "大学院だいがくいんのこうはいに連絡れんらくを取とる", "大学だいがくの学生がくせい課かに求人きゅうじんを出だす", "大学だいがくの先生せんせいに紹介しょうかいを頼たのむ"],
    questionJa: "女の人はアルバイトの人を探すために何をしますか。",
    questionId: "Apa yang akan dilakukan wanita untuk mencari pekerja paruh waktu?",
    optionTranslations: ["Menghubungi teman seangkatan kuliah", "Menghubungi junior dari pascasarjana", "Mengirim lamaran ke bagian mahasiswa universitas", "Meminta dosen untuk merekomendasikan"],
    translation: `Narator: Di perusahaan IT, seorang pria dan wanita berbicara. Apa yang akan dilakukan wanita untuk mencari pekerja paruh waktu?
Pria: Suzuki-san, sekarang di proyek pengembangan software yang saya tangani, saya ingin mempekerjakan paruh waktu. Ada yang tahu orang bagus? Suzuki-san, tahun lalu baru lulus pascasarjana kan?
Wanita: Eh, ada teman seangkatan kuliah saya yang sedang mencari kerja paruh waktu, mau saya hubungi?
Pria: Orang itu jurusannya sama dengan Suzuki-san? Saya butuh yang punya pengetahuan spesialis, apakah ada junior pascasarjana yang menjanjikan?
Wanita: Oh, ada satu orang. Saya akan tanyakan. Tapi, apakah dia bisa atau tidak... Hmm, kalau melalui bagian mahasiswa universitas juga bisa, tapi...
Pria: Dulu, saya pernah mengirim lamaran ke bagian mahasiswa universitas, tapi pendaftar membludak dan proses seleksinya merepotkan. Lagipula, rekomendasi dari kenalan lebih meyakinkan. Kalau orang itu tidak bersedia, saya akan minta bantuan dosen kenalan saya.
Wanita: Baik, saya mengerti.

Apa yang akan dilakukan wanita untuk mencari pekerja paruh waktu?`,
    rationale: "Pria menyarankan untuk mencari junior pascasarjana, dan wanita menjawab 'ada satu orang, saya akan tanyakan'. Lamaran ke bagian mahasiswa ditolak karena 'pendaftar membludak dan merepotkan'. Jadi yang akan dilakukan wanita adalah menghubungi junior pascasarjana. Jawaban B benar.",
    points: ["大学院の後輩で目ぼしい人いないかな berarti tanya junior pascasarjana.", "1人いるので聞いてみます berarti wanita akan menghubungi junior tersebut.", "学生課に求人を出すことは却下された berarti lamaran ke bagian mahasiswa ditolak."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3942", mondai: 1, number: 4, answer: "C",
    options: ["観光かんこうスポットの解説かいせつの要点ようてん", "案内あんないする道順みちじゅん", "交通こうつう安全あんぜん上じょう、気きをつける場所ばしょ", "きゅうけいできる場所ばしょ"],
    questionJa: "受講生は今日の研修で地図に何を描かなければなりませんか。",
    questionId: "Apa yang harus digambar peserta pelatihan di peta hari ini?",
    optionTranslations: ["Poin-poin penjelasan tempat wisata", "Rute yang akan dipandu", "Tempat-tempat yang harus diwaspadai untuk keselamatan lalu lintas", "Tempat-tempat yang bisa istirahat"],
    translation: `Narator: Di kursus pelatihan pemandu wisata relawan, instruktur berbicara. Apa yang harus digambar peserta pelatihan di peta hari ini?
Wanita: Semuanya, hari ini adalah pelatihan lapangan pemandu wisata relawan yang akan berjalan mengantar di Kota Yamada. Kursus minggu lalu sudah memeriksa poin-poin penjelasan tempat wisata dan berlatih menjelaskan. Hari ini kita akan berjalan sambil melihat peta yang sudah dibagikan. Rute jalan sudah dicatat di peta. Di perjalanan akan melewati perempatan tanpa lampu lalu lintas, area dengan lalu lintas ramai, dan tempat-tempat yang pernah terjadi kecelakaan. Saya akan memberitahu tempat-tempat yang perlu diwaspadai, jadi tolong gambarkan di peta. Di peta ada2 tempat istirahat, tapi karena perkiraan selesai dalam2 jam, kita akan langsung jalan tanpa istirahat.

Apa yang harus digambar peserta pelatihan di peta hari ini?`,
    rationale: "Instruktur mengatakan 'saya akan memberitahu tempat-tempat yang perlu diwaspadai (留意すべき場所), jadi tolong gambarkan di peta'. Tempat-tempat yang perlu diwaspadai adalah perempatan tanpa lampu, area lalu lintas ramai, dan tempat bekas kecelakaan — semuanya berkaitan dengan keselamatan lalu lintas. Jawaban C benar.",
    points: ["信号のない交差点や交通量の多い区域 berarti perempatan tanpa lampu dan area ramai.", "過去に事故が起きたところ berarti tempat bekas kecelakaan.", "留意すべき場所をお伝えしますから描き込んでください berarti gambar tempat yang perlu diwaspadai."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3943", mondai: 1, number: 5, answer: "D",
    options: ["食品しょくひんの賞味しょうみ期限きげんを確たしかめる", "箱はこの隙間すきまに新聞紙しんぶんしを詰つめる", "寄付きふする物ものの一覧いちらんを作成さくせいする", "申込もうしこみフォームに入力にゅうりょくする"],
    questionJa: "男の学生はこれからまず、何をしますか。",
    questionId: "Apa yang akan dilakukan mahasiswa pria pertama-tama setelah ini?",
    optionTranslations: ["Mengonfirmasi tanggal kedaluwarsa makanan", "Mengisi celah kertas koran di dalam kotak", "Membuat daftar barang yang akan disumbangkan", "Mengisi formulir pendaftaran online"],
    translation: `Narator: Di telepon, petugas pusat dukungan kehidupan dan mahasiswa pria berbicara. Apa yang akan dilakukan mahasiswa pria pertama-tama setelah ini?
Wanita: Ya, Pusat Dukungan Kehidupan Kota Midori.
Pria: Saya Nakayama dari Universitas Midori. Karena acara klub kami menyisakan banyak kue, saya ingin mengirimkannya sebagai sumbangan...
Wanita: Terima kasih. Untuk makanan, kami hanya menerima yang memiliki sisa masa berlaku minimal3 bulan. Selain itu, tolong kemas dengan rapat agar isinya tidak hancur selama pengiriman.
Pria: Oh, ya. Masa berlaku sudah saya konfirmasi, dan sudah dikemas seperti saat dibawa ke acara, dengan kertas koran di dalamnya, jadi tidak masalah. Oh, apakah lebih baik kalau saya membuat daftar barang sumbangan dan menyertakannya?
Wanita: Di situs web pusat kami ada formulir pendaftaran sumbangan, jadi cukup masukkan 'makanan' di kolom barang saja. Daftarnya kami yang buat.
Pria: Oh, begitu. Baik, saya mengerti.

Apa yang akan dilakukan mahasiswa pria pertama-tama setelah ini?`,
    rationale: "Petugas pusat mengatakan 'di situs web kami ada formulir pendaftaran sumbangan, jadi cukup masukkan 'makanan' di kolom barang saja'. Daftar barang akan dibuat oleh pusat, bukan oleh mahasiswa. Jadi yang harus dilakukan mahasiswa pertama-tama adalah mengisi formulir pendaftaran online. Jawaban D benar.",
    points: ["寄付申込フォームがありますので berarti ada formulir pendaftaran sumbangan.", "物品の項目に食品とだけ入力していただければ結構です berarti cukup masukkan 'makanan'.", "リストはこちらで作成します berarti daftar dibuat oleh pusat, bukan mahasiswa."],
  },
  // ─── 問題2 (6 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3944", mondai: 2, number: 1, answer: "D",
    options: ["地元じもとで取とれる大豆だいずと米こめを使つかう点てん", "10年ねんかけてじっくり作つくる点てん", "チーズと同おなじかびを使つかってじゅくせいさせる点てん", "はっこうさせるときに音楽おんがくを流ながす点てん"],
    questionJa: "社長はこの会社で新しく始めた味噌の作り方の特徴は何だと言っていますか。",
    questionId: "Apa ciri khas metode pembuatan miso baru yang dimulai perusahaan ini menurut direktur?",
    optionTranslations: ["Menggunakan kedelai dan beras dari daerah setempat", "Membuat dengan teliti selama10 tahun", "Menggunakan kapang yang sama dengan keju untuk pematangan", "Memutar musik saat proses fermentasi"],
    translation: `Narator: Di TV, reporter wanita mewawancarai direktur perusahaan pembuat miso. Apa ciri khas metode pembuatan miso baru menurut direktur?
Wanita: Saya dengar Yamakawa Miso sudah memulai pembuatan miso baru ya.
Pria: Miso dibuat dengan mengukus bahan, menumbuknya, lalu memasukkannya ke dalam tong untuk difermentasi dan dimatangkan. Sejak dulu bahan-bahannya menggunakan kedelai dan beras pilihan dari daerah setempat.
Wanita: Oh begitu.
Pria: Ada perusahaan yang menghabiskan10 tahun untuk pematangan, tapi kami juga berpikir untuk melakukan diferensiasi dalam proses fermentasi-pematangan.
Wanita: Ya.
Pria: Saya tahu metode pematangan menggunakan kapang yang sama dengan keju, dan sudah mencobanya, tapi tidak berhasil... Saat sedang mencari-cari, universitas setempat menyarankan metode memasukkan speaker ke dalam tong dan memutar musik24 jam, jadi kami mencobanya.
Wanita: Menarik sekali.
Pria: Proses fermentasi-pematangan berjalan2 kali lebih cepat. Rasanya lebih manis dari biasanya dan mendapat sambutan baik.
Wanita: Begitu ya.

Apa ciri khas metode pembuatan miso baru menurut direktur?`,
    rationale: "Metode kapang keju gagal. Sebagai gantinya, direktur menggunakan metode 'memasukkan speaker ke dalam tong dan memutar musik24 jam' yang diusulkan universitas setempat. Ini mempercepat fermentasi2 kali lipat dan menghasilkan rasa manis. Jawaban D benar.",
    points: ["チーズと同じカビを使って熟成させる方法を試したが上手くいかなかった berarti metode kapang keju gagal.", "桶にスピーカーを入れて24時間音楽を聴かせる方法 berarti metode musik dalam tong.", "発酵・熟成が2倍の速度で進む berarti fermentasi2x lebih cepat."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3945", mondai: 2, number: 2, answer: "C",
    options: ["いろいろな職業しょくぎょうの人ひとに出会であえること", "子供こどもと交流こうりゅうができること", "めずらしいおもちゃの修理しゅうりの方法ほうほうを考かんがえること", "人ひとの役やくに立たてること"],
    questionJa: "男の人はこの活動のどんなところに最も魅力を感じると言っていますか。",
    questionId: "Aspek kegiatan ini yang paling menarik menurut pria?",
    optionTranslations: ["Bisa bertemu orang dari berbagai profesi", "Bisa berinteraksi dengan anak-anak", "Memikirkan cara memperbaiki mainan yang langka", "Bisa bermanfaat bagi orang lain"],
    translation: `Narator: Di kuliah umum, seorang pria berbicara tentang kegiatan relawan. Aspek apa yang paling menarik menurut pria?
Pria: Hari ini saya akan memperkenalkan kegiatan relawan bernama 'Dokter Mainan'. Ini adalah relawan yang memperbaiki mainan rusak secara gratis. Banyak yang melakukannya sebagai hobi setelah pensiun, profesi saat aktif beragam, tapi kebanyakan dari bidang teknis. Banyak yang mengatakan melihat wajah senang anak saat mainan yang sudah diperbaiki diserahkan itu menyenangkan. Setiap orang punya daya tarik masing-masing, tapi bagi saya, ketika mainan yang belum pernah saya lihat sebelumnya dibawa, saya merasa bersemangat. Membayangkan mekanisme mainan itu dan memikirkan cara memperbaikinya — proses itulah yang paling menarik bagi saya. Ini kegiatan yang bermanfaat bagi masyarakat, jadi bagi yang berminat silakan bergabung.

Aspek kegiatan ini yang paling menarik menurut pria?`,
    rationale: "Pria mengatakan 'ketika mainan yang belum pernah saya lihat sebelumnya dibawa, saya bersemangat. Membayangkan mekanismenya dan memikirkan cara memperbaikinya — proses itulah yang paling menarik'. Artinya, memikirkan cara memperbaiki mainan langka adalah daya tarik utama baginya. Jawaban C benar.",
    points: ["見たこともないようなおもちゃが持ち込まれるとわくわくします berarti mainan langka membuat bersemangat.", "仕組みを想像し、直し方をあれこれ考える過程に惹かれる berarti proses memikirkan cara memperbaiki yang menarik.", "人それぞれ berarti setiap orang berbeda-beda daya tariknya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3946", mondai: 2, number: 3, answer: "B",
    options: ["宅配たくはいサービスの導入どうにゅう", "ゆっくり会計かいけいできるレジの設置せっち", "注文ちゅうもんを受うけた商品しょうひんを店頭てんとうで渡わたすサービスの導入どうにゅう", "セルフレジの台数だいすうを増ふやすこと"],
    questionJa: "店長は来週の会議でどんな提案をすることにしましたか。",
    questionId: "Proposal apa yang akan disampaikan kepala toko di rapat minggu depan?",
    optionTranslations: ["Pengenalan layanan pengiriman", "Pemasangan mesin kasir yang bisa bayar santai", "Pengenalan layanan pengambilan barang di toko", "Penambahan jumlah mesin kasir mandiri"],
    translation: `Narator: Di supermarket, kepala toko wanita dan pegawai pria berbicara. Proposal apa yang akan disampaikan kepala toko di rapat minggu depan?
Wanita: Mori-san, saya akan membawa proposal layanan baru ke rapat kantor pusat minggu depan, tolong beri pendapat. Layanan pemesanan via telepon dan pengiriman yang populer sekarang juga usulanmu kan.
Pria: Ya.
Wanita: Kali ini saya memikirkan2 proposal. Yang satu pemasangan slow register, yang satunya lagi layanan pembelian online terlebih dahulu dan pengambilan di toko. Bagaimana menurutmu?
Pria: Maaf, slow register itu apa?
Wanita: Mesin kasir khusus untuk pelanggan yang ingin menyelesaikan pembayaran dengan santai tanpa terburu-buru. Ada keluhan pelanggan yang merasa gelisah karena orang di belakangnya saat membayar.
Pria: Itu pasti disukai pelanggan. Kalau barang banyak kadang butuh waktu lama kan. Lalu soal pengambilan barang di toko, apakah untuk penambahan personel yang menyiapkan barang tidak masalah?
Wanita: Masalah itu ya. Selain soal anggaran, kali ini saya ingin menundanya.
Pria: Kepala toko, apakah penambahan mesin kasir mandiri yang pernah dibahas sebelumnya sulit?
Wanita: Oh, itu karena banyak permintaan dari setiap toko, sedang dipertimbangkan secara terpisah.

Proposal apa yang akan disampaikan kepala toko di rapat minggu depan?`,
    rationale: "Dari2 proposal, layanan pengambilan barang di toko ditunda karena masalah anggaran. Mesin kasir mandiri sedang dipertimbangkan terpisah. Yang akan dibawa ke rapat adalah pemasangan slow register (mesin kasir untuk pelanggan yang ingin bayar santai). Jawaban B benar.",
    points: ["スローレジの設置 berarti pemasangan slow register.", "商品の店頭受け取りは今回は見送る berarti pengambilan barang di toko ditunda.", "セルフレジは別途検討 berarti mesin kasir mandiri dipertimbangkan terpisah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3947", mondai: 2, number: 4, answer: "C",
    options: ["人物じんぶつの表情ひょうじょうが生いき生いきとえがかれている点てん", "細部さいぶがていねいに書かかれている点てん", "風景ふうけいにおくゆきや広ひろがりが感かんじられる点てん", "鮮あざやかな色使いろづかいで表現ひょうげんされている点てん"],
    questionJa: "審査員は最優秀作品が特に評価された点は何だと言っていますか。",
    questionId: "Poin yang dinilai tinggi pada karya terbaik menurut juri?",
    optionTranslations: ["Ekspresi wajah tokoh yang digambarkan dengan hidup", "Detail yang digambar dengan teliti", "Kesan kedalaman dan keluasan dalam pemandangan", "Ekspresi dengan warna-warna yang cerah"],
    translation: `Narator: Di TV, penyiar pria dan juri lomba lukisan berbicara. Poin yang dinilai tinggi pada karya terbaik menurut juri?
Pria: Hari ini kami berbicara dengan ketua juri, Nakayama-san, tentang karya pemenang Lomba Lukisan Anak Seluruh Jepang. Nakayama-san, tahun ini temanya 'Pemandangan dengan Air' dan ada sekitar6.000 karya yang masuk, karya seperti apa yang banyak?
Wanita: Banyak karya yang menggambarkan suasana berenang di laut atau berkemah. Sekitar setengah dari karya pemenang juga bertema ini.
Pria: Oh begitu.
Wanita: Semua karya memiliki ekspresi wajah tokoh yang hidup. Ada juga yang menggambar kerang di pantai dengan detail dan teliti, menarik perhatian. Ada juga lukisan pemandangan kapal pesiar atau perahu. Karya terbaik juga tentang kapal loh.
Pria: Oh ya?
Wanita:2 kapal yang berlabuh di pelabuhan, garis cakrawala yang membentang di belakang, dan susunan burung — cara menggambarnya memiliki kesan kedalaman dan keluasan. Poin itu yang sangat dihargai. Hadiah khusus adalah karya burung yang hinggap di pohon di tepi air. Ekspresi warna sayap burung yang cerah dan penggambaran detail yang dinilai.

Poin yang dinilai tinggi pada karya terbaik menurut juri?`,
    rationale: "Juri mengatakan tentang karya terbaik: '2 kapal berlabuh di pelabuhan, cakrawala membentang, susunan burung — cara menggambarnya memiliki kesan kedalaman dan keluasan (奥行きや広がり). Poin itu yang sangat dihargai.' Jawaban C benar.",
    points: ["港に泊まる2隻の船、水平線と鳥の配置 berarti susunan elemen dalam lukisan.", "奥行きや広がりがあります berarti ada kesan kedalaman dan keluasan.", "その点が高く認められました berarti poin itu yang sangat dihargai."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3948", mondai: 2, number: 5, answer: "A",
    options: ["畑はたけのひりょうにすること", "かだんに生はえる雑草ざっそうを防ふせぐこと", "牛うしのえさを作つくること", "牛うしの小屋こやのにおいを消けすこと"],
    questionJa: "店長は自分の店で使用したコーヒーの粉が何に使われていると言っていますか。",
    questionId: "Apa yang dilakukan dengan bubuk bekas kopi di tokonya menurut kepala toko?",
    optionTranslations: ["Sebagai pupuk kebun", "Mencegah rumput liar taman kota", "Sebagai pakan sapi", "Menghilangkan bau kandang sapi"],
    translation: `Narator: Di kafe, seorang wanita dan kepala toko berbicara. Apa yang dilakukan dengan bubuk bekas kopi di tokonya menurut kepala toko?
Wanita: Kopi hari ini juga enak ya. Oh, kopi kan ampasnya banyak ya? Bubuk bekas kopi bagaimana?
Pria: Di toko kami, ampas dikeringkan lalu diberikan ke petani. Digunakan sebagai pupuk kebun. Ampas kering mengandung komponen yang memperbaiki tanah, jadi sayuran bisa tumbuh subur.
Wanita: Oh, saya pernah dengar taman kota kantor pemerintah menggunakan bubuk bekas untuk mencegah rumput liar tumbuh.
Pria: Sepertinya begitu. Di peternakan sapi daerah sini juga ada upaya memasukkan bubuk kopi ke pakan sapi untuk mengurangi gas metana dan mengurangi emisi CO2. Bubuk kopi juga efektif menghilangkan bau kandang sapi.
Wanita: Oh begitu. Ternyata dimanfaatkan secara beragam ya.

Apa yang dilakukan dengan bubuk bekas kopi di tokonya menurut kepala toko?`,
    rationale: "Kepala toko mengatakan 'Di toko kami, ampas dikeringkan lalu diberikan ke petani. Digunakan sebagai pupuk kebun (畑の肥料)'. Penggunaan di taman kota dan peternakan sapi adalah informasi dari sumber lain, bukan di tokonya sendiri. Jawaban A benar.",
    points: ["うちはカスを乾燥させて、農家さんに提供しています berarti di tokonya, ampas dikeringkan untuk petani.", "畑の肥料にしてもらってるんですよ berarti digunakan sebagai pupuk kebun.", "市役所や酪農家の話は他の地域の情報 berarti info taman kota dan peternakan dari sumber lain."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3949", mondai: 2, number: 6, answer: "C",
    options: ["制作費せいさくひがおさえられること", "作品さくひんを作つくる時間じかんが節約せつやくできること", "一定いっていの観客数かんきゃくすうが期待きたいできること", "原作げんさくまんがのファンが新あらたにかくとくできること"],
    questionJa: "評論家は漫画を原作にした映画を制作する一番の利点は何だと言っていますか。",
    questionId: "Keuntungan utama membuat film berdasarkan manga menurut kritikus?",
    optionTranslations: ["Biaya produksi bisa ditekan", "Waktu pembuatan karya bisa dihemat", "Jumlah penonton tertentu bisa diharapkan", "Bisa mendapatkan penggemar baru manga asli"],
    translation: `Narator: Di seminar, seorang kritikus berbicara tentang produksi film Jepang. Keuntungan utama membuat film berdasarkan manga menurut kritikus?
Pria: Akhir-akhir ini banyak film yang diproduksi berdasarkan manga. Ada orang yang bilang kalau berdasarkan manga, karena ada cerita asli, biaya produksi bisa ditekan, atau bisa diselesaikan dalam waktu singkat. Tapi, biaya hak cipta dll juga bertambah, dan sebenarnya tidak semudah itu. Kekuatan terbesar film berbasis manga adalah penggemar manga asli pasti akan datang ke bioskop. Kalau membuat karya orisinal dari nol, tidak tahu akan laku atau tidak, tapi manga sudah punya sejumlah penggemar, jadi risikonya bisa ditekan. Selain itu, keuntungan lainnya adalah orang yang tidak tahu manga asli bisa menjadi penggemar setelah menonton filmnya.

Keuntungan utama membuat film berdasarkan manga menurut kritikus?`,
    rationale: "Kritikus mengatakan 'kekuatan terbesar film berbasis manga adalah penggemar manga asli pasti akan datang ke bioskop. Manga sudah punya sejumlah penggemar, jadi risikonya bisa ditekan.' Artinya, jumlah penonton yang pasti (ファンベース) bisa diharapkan. Jawaban C benar.",
    points: ["原作のファンが確実に映画館に足を運ぶことが見込めること berarti penggemar pasti datang ke bioskop.", "漫画にはある程度の数のファンがいますから berarti manga sudah punya basis penggemar.", "リスクが抑えられる berarti risiko bisa ditekan karena ada penonton tetap."],
  },
  // ─── 問題5 (3 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3966", mondai: 5, number: 1, answer: "C",
    options: ["1", "2", "3", "4"],
    questionJa: "来年度はどの講座を開くことになりましたか。",
    questionId: "Kursus mana yang akan dibuka tahun depan?",
    optionTranslations: ["1", "2", "3", "4"],
    translation: `Narator: Di kantor pemerintah kota,3 orang staf berbicara tentang kursus budaya yang akan diadakan kota. Kursus mana yang akan dibuka tahun depan?
Pria1: Soal kursus budaya kota, tahun depan akan membuka satu kelas baru kan? Bagaimana?
Pria2: Ya. Saya pikir yang baik adalah sesuatu yang peserta nikmati sambil memuaskan rasa ingin tahu intelektual. Misalnya, seperti 'Belajar Sejarah Kuno' yang populer di kalangan lansia tahun ini. Kali ini dengan fokus sejarah modern, bagaimana kalau 'Belajar Sejarah Modern'?
Wanita: Kalau begitu, lagi-lagi pesertanya akan didominasi lansia kan? Saya ingin mengundang generasi yang lebih luas, jadi saya memikirkan kursus 'Mengenal Industri Kota'. Anak-anak dan orang tua bisa mengalami berbagai profesi dan bersama belajar tentang industri lokal dari hal-hal yang dekat.
Pria1: Oh, kalau begitu sepertinya banyak orang bisa datang. Bagus.
Pria2: Tapi, kalau anak-anak dan orang tuanya, bukan berarti rentang usia yang luas kan? Kalau tidak baik mengulang tema sejarah2 tahun berturut-turut, bagaimana kalau 'Mempertimbangkan Masalah Sosial Sekitar'? Diskusi tentang masalah yang sebenarnya terjadi di sekitar tapi jarang disadari.
Wanita: Hmm, meskipun orang tertarik pada tema seperti itu, kalau harus diskusi saya rasa tidak banyak yang datang... Kalau proposal saya tadi, orang tua bisa menemani anak sambil belajar hal-hal yang tidak diketahui secara natural. Menurut saya bagus.
Pria1: Memang. Bukan hanya orang tua-anak, lansia yang membawa cucu juga bisa kan. Oke, kita pakai itu.

Kursus mana yang akan dibuka tahun depan?`,
    rationale: "Setelah perdebatan antara3 staf, Pria1 memutuskan 'Oke, kita pakai itu' merujuk pada proposal wanita yaitu 'Mengenal Industri Kota' (町の産業を知ろう). Kelebihannya adalah bisa menjangkau berbagai generasi — orang tua dengan anak, maupun lansia dengan cucu. Jawaban C (3) benar.",
    points: ["「町の産業を知ろう」という講座 berarti kursus 'Mengenal Industri Kota'.", "子供と親が一緒に学べる berarti anak dan orang tua belajar bersama.", "高齢の方がお孫さんも連れてきてもいい berarti lansia bisa bawa cucu juga."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3967", mondai: 5, number: 2, answer: "A",
    options: ["ひかり", "つき", "ほしぞら", "あさひ"],
    questionJa: "女の人はどの梨を選びましたか。",
    questionId: "Pir mana yang dipilih wanita?",
    optionTranslations: ["Hikari (Cahaya)", "Tsuki (Bulan)", "Hoshizora (Langit Bintang)", "Asahi (Matahari Pagi)"],
    translation: `Narator: Di radio, produser pir berbicara. Setelah mendengarkan, suami-istri berbicara. Pir mana yang dipilih wanita?
Wanita (radio): Kota Yamakawa terkenal dengan budidaya pir dan menanam berbagai varietas. Pertama, varietas 'Hikari' mulai dipanen dari Juli, puncaknya Agustus. Ciri khasnya rasa manis yang kuat. Selanjutnya, 'Tsuki' mulai beredar di toko mulai September. Kesegarannya populer, rasanya ringan. 'Hikari' adalah pir yang cukup besar, dijual dari Oktober hingga November. Rasanya enak, dan karena tampilannya yang bagus sering digunakan sebagai hadiah. Dan 'Asahi', varietas yang dipanen dari akhir November. Karena bisa disimpan dan dinikmati saat Tahun Baru, popularitasnya meningkat. Semua varietas bisa dipesan melalui situs web Koperasi Pertanian Kota Yamakawa.
Pria: Oh, pir ternyata bisa dinikmati dalam jangka waktu lama ya. Ayo kita masing-masing pilih satu dan pesan.
Wanita2: Aku juga mau. Makan buah yang didinginkan di musim panas itu enak banget.
Pria: Kalau begitu, yang 'segar' (月) bagaimana? Sepertinya banyak air, bisa melegakan tenggorokan.
Wanita2: Pir rasa ringan? Hmm, aku lebih suka yang katanya manis kuat. Ayo pilih itu saja.

Pir mana yang dipilih wanita?`,
    rationale: "Wanita (istri) mengatakan 'aku lebih suka yang katanya manis kuat (甘みが強い). Ayo pilih itu saja.' Yang manis kuat adalah 'Hikari', jadi pilihan wanita adalah 'Hikari'. Jawaban A benar.",
    points: ["甘みが強いって言ってたのがいいな berarti suka yang manis kuat.", "甘みが強いのが特徴 — それは「光」 berarti 'Hikari' yang manis kuat.", "一つはそれにしようよ berarti memilih itu."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2023-3968", mondai: 5, number: 3, answer: "C",
    options: ["ひかり", "つき", "ほしぞら", "あさひ"],
    questionJa: "男の人はどの梨を選びましたか。",
    questionId: "Pir mana yang dipilih pria?",
    optionTranslations: ["Hikari (Cahaya)", "Tsuki (Bulan)", "Hoshizora (Langit Bintang)", "Asahi (Matahari Pagi)"],
    translation: `（Dialog yang sama seperti soal sebelumnya）

Pir mana yang dipilih pria?`,
    rationale: "Pria (suami) awalnya menyukai 'Asahi' yang bisa dimakan saat Tahun Baru, tapi kemudian berkata 'tapi yang tampilannya bagus itu tetap menarik ya. Memesan barang yang biasa dijadikan hadiah untuk diri sendiri itu terasa mewah.' Yang tampilannya bagus dan sering digunakan sebagai hadiah adalah 'Hoshizora'. Jadi pilihan pria adalah 'Hoshizora'. Jawaban C benar.",
    points: ["お正月に食べられるっていうのもいいけど berarti 'Asahi' menarik tapi bukan pilihan utama.", "見た目にも立派っていうのがやっぱりいいな berarti tampilan bagus lebih menarik.", "贈り物にするようなものを自分で注文する berarti 'Hoshizora' yang sering dijadikan hadiah."],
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
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    const source = transcripts.find((item) => item.subsection === config.mondai - 1 && item.number === config.number);
    const explanation = buildExplanation(config, source.transcript, row);
    if (!isComplete(explanation)) throw new Error(`Incomplete generated explanation: ${config.id}`);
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
