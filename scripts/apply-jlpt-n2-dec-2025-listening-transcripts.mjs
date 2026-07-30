import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2025 — listening-structured-v1
//  30 questions total (full test)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2025/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for Dec 2025 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 67–71)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 67) answer B — Glass vase trial class ──
  67: {
    questionTranslation: "Di kelas percobaan membuat vas kaca, seorang wanita dan resepsionis pria sedang berbicara. Apa yang akan dilakukan wanita pertama kali setelah ini?",
    optionTranslations: [
      "Menandatangani formulir persetujuan",
      "Mengenakan celemek (apron)",
      "Memilih warna kaca",
      "Membayar biaya pengiriman vas",
    ],
    rationale: "Wanita sudah menyerahkan formulir persetujuan yang sudah ditandatangani (opsi A sudah selesai sebelum percakapan ini). Resepsionis mengatakan ada celemek di rak sebelah sana dan meminta wanita mengenakan celemek sesuai ukurannya, lalu menunggu. Setelah orang sebelumnya selesai, ia akan diantar ke bengkel untuk berkonsultasi dengan guru dan memilih warna kaca. Biaya pengiriman akan ditagih setelah pengalaman selesai. Jadi yang dilakukan pertama kali adalah mengenakan celemek. Jawaban B benar.",
    points: [
      "同意書 (dōisho): formulir persetujuan",
      "エプロン (epuron): celemek/apron",
      "色 (iro): warna",
      "花瓶 (kabin): vas bunga",
      "送料 (sōryō): biaya pengiriman",
    ],
  },

  // ── Q2 (order 68) answer B — Cafe, help in kitchen first ──
  68: {
    questionTranslation: "Di kafe, seorang karyawan pria dan manajer wanita sedang berbicara. Apa yang harus dilakukan karyawan pria pertama kali?",
    optionTranslations: [
      "Pilihan 1: Membereskan piring dari kursi kosong",
      "Pilihan 2: Membantu di dapur (menyajikan salad ke piring kecil)",
      "Pilihan 3: Membagikan menu kepada pelanggan di luar toko",
      "Pilihan 4: Mengantar pelanggan ke tempat duduk",
    ],
    rationale: "Karyawan awalnya ingin membereskan piring dari kursi kosong agar bisa mengantar pelanggan dengan lancar. Tetapi manajer mengatakan saat ini masakan tidak mengikuti permintaan, jadi meminta karyawan mementingkan bantuan di dapur — menyajikan salad untuk set makan siang ke piring kecil. Manajer sendiri akan membereskan piring sambil mengantar pelanggan. Setelah dapur tenang, baru karyawan diminta membagikan menu ke pelanggan di luar. Jadi yang dilakukan pertama kali adalah membantu di dapur. Jawaban B benar.",
    points: [
      "ランチ (ranchi): makan siang",
      "厨房 (chūbō): dapur",
      "サラダ (sarada): salad",
      "片付ける (katazukeru): membereskan",
      "優先する (yūsen suru): mementingkan/memprioritaskan",
    ],
  },

  // ── Q3 (order 69) answer C — Orchestra pamphlet, ask seniors ──
  69: {
    questionTranslation: "Di klub orkestra universitas, presiden klub dan seorang mahasiswi sedang berbicara tentang pembuatan pamflet. Apa yang akan dilakukan mahasiswi untuk membuat pamflet?",
    optionTranslations: [
      "Mengambil foto latihan",
      "Menulis teks pengenalan repertoar",
      "Meminta naskah pesan dari senior/alumni",
      "Membuat proposal desain sampul",
    ],
    rationale: "Presiden klub membagi tugas pembuatan pamflet konser reguler tahunan. Foto latihan akan disiapkan oleh mahasiswa tahun pertama. Teks pengenalan repertoar akan dibagi oleh ketua bagian alat musik. Desain sampul akan dipilih dari pola yang disediakan oleh percetakan. Mahasiswi (Yoshida, wakil presiden) diminta untuk meminta naskah pesan dari para senior/alumni yang sudah lulus. Presiden akan menangani permintaan dari guru. Oleh karena itu, jawaban C benar.",
    points: [
      "定期演奏会 (teiki ensōkai): konser reguler",
      "パンフレット (panfuretto): pamflet",
      "先輩 (senpai): senior/alumni",
      "原稿 (genkō): naskah/manuskrip",
      "表紙 (hyōshi): sampul",
    ],
  },

  // ── Q4 (order 70) answer A — Summer festival, carry cooking utensils first ──
  70: {
    questionTranslation: "Di balai kota, seorang staf sedang berbicara kepada staf relawan. Apa yang akan dilakukan staf pertama kali?",
    optionTranslations: [
      "Mengangkut peralatan memasak",
      "Mengangkut alat yang digunakan untuk permainan",
      "Mengangkut tempat sampah",
      "Mengangkut meja",
    ],
    rationale: "Staf mengucapkan terima kasih atas bantuan persiapan Festival Musim Panas Aobashi. Semua orang akan mengangkut peralatan memasak, alat permainan, tempat sampah, dll dari gudang ke plaza. Staf menginstruksikan untuk mulai dengan memindahkan alat untuk membuat yakisoba dan yakitori. Kelompok lain sudah menyiapkan meja, jadi letakkan di atas meja tersebut. Setelah itu, angkut balon dan alat pancing mainan, lalu pasang tempat sampah di lokasi yang ditentukan. Jadi yang dilakukan pertama kali adalah mengangkut peralatan memasak. Jawaban A benar.",
    points: [
      "焼きそば (yakisoba): mie goreng Jepang",
      "焼き鳥 (yakitori): sate ayam Jepang",
      "風船 (fūsen): balon",
      "釣り道具 (tsuri dōgu): alat pancing",
      "倉庫 (sōko): gudang",
    ],
  },

  // ── Q5 (order 71) answer A — Seminar, fix materials first ──
  71: {
    questionTranslation: "Di perusahaan, seorang wanita dan pria sedang berbicara tentang persiapan seminar. Apa yang akan dilakukan pria pertama kali setelah ini?",
    optionTranslations: [
      "Memperbaiki data dalam materi yang akan dibagikan",
      "Menambah nama peserta baru ke daftar hadir",
      "Membuat name tag untuk peserta tambahan",
      "Menghubungi toko untuk acara pertemuan/networking",
    ],
    rationale: "Wanita memberitahu bahwa data di halaman kedua materi yang akan dibagikan kepada peserta salah — tabel jumlah orang yang pindah kerja tidak memasukkan data tahun lalu. Pria diminta memperbaiki sebelum mencetak dan menunjukkan kembali. Selain itu, ada4 pelamar tambahan yang disetujui setelah batas waktu, jadi pria juga diminta membuat name tag. Pria bertanya apakah jumlah orang untuk acara networking di toko sebelah juga berubah, dan wanita meminta konfirmasi. Wanita menekankan bahwa pencetakan materi harus selesai hari ini, jadi beri prioritas utama pada perbaikan tabel. Jadi yang dilakukan pertama kali adalah memperbaiki data materi. Jawaban A benar.",
    points: [
      "配布資料 (haifu shiryō): materi yang dibagikan",
      "転職者 (tenshokusha): orang yang pindah kerja",
      "名札 (naふだ): name tag/tanda nama",
      "交流会 (kōryūkai): acara pertemuan/networking",
      "優先 (yūsen): prioritas",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 72–77)
  //  Point-focused listening, 6 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 72) answer C — Art school, teaching experience ──
  72: {
    questionTranslation: "Di sekolah seni, manajer pria dan staf administrasi wanita sedang berbicara. Menurut pria, syarat apa yang paling diperlukan untuk guru baru?",
    optionTranslations: [
      "Bisa bekerja dalam jangka waktu lama",
      "Lulus dari universitas seni",
      "Pengalaman mengajar sebagai guru",
      "Suka berinteraksi dengan anak-anak",
    ],
    rationale: "Manajer mengatakan untuk kelas seni anak SD tahun depan, mereka akan memasang iklan rekrutmen guru paruh waktu. Staf menanyakan apakah guru tidak harus bisa mengajar dalam jangka waktu lama. Manajer menjawab tidak masalah hanya satu semester. Manajer juga tidak mempersoalkan apakah guru tersebut lulus dari universitas seni. Yang paling penting adalah memiliki pengalaman mengajar sebagai guru, karena penting untuk bisa mengajar anak-anak dengan baik. Oleh karena itu, jawaban C benar.",
    points: [
      "非常勤 (hijōkin): paruh waktu/kontrak",
      "美術 (bijutsu): seni rupa",
      "経験 (keiken): pengalaman",
      "小学生 (shōgakseil): siswa SD",
      "担当する (tantō suru): menangani",
    ],
  },

  // ── Q2 (order 73) answer B — Software president, more parent-child time ──
  73: {
    questionTranslation: "Di radio, seorang wanita dan presiden perusahaan software pria sedang berbicara. Apa yang presiden katakan sebagai hal baik dari mulai berkebun sayur di kebun rumah?",
    optionTranslations: [
      "Bisa menikmati nuansa musim",
      "Waktu bersama anak bertambah",
      "Tidak perlu membeli sayur di supermarket",
      "Kekuatan fisik meningkat",
    ],
    rationale: "Presiden Ueda menceritakan bahwa3 tahun lalu ia pindah ke pinggiran kota dan mulai menanam sayur di kebun rumah. Awalnya ia berniat sendirian, tetapi anaknya tertarik dan akhirnya mereka berkebun bersama. Presiden mengatakan yang paling membuatnya senang adalah waktu orangtua-anak bertambah dibanding sebelumnya. Jenis sayur yang ditanam juga bertambah. Wanita bertanya apakah bisa tidak beli sayur di supermarket, tapi presiden menjawab belum sampai sejauh itu karena keterbatasan waktu dan tenaga. Jadi hal baik yang ditekankan adalah bertambahnya waktu bersama anak. Jawaban B benar.",
    points: [
      "家庭菜園 (katei saien): kebun rumah/kebun sayur rumahan",
      "リラックス (rirakkusu): relaksasi",
      "郊外 (kōgai): pinggiran kota",
      "親子 (oyako): orangtua dan anak",
      "体力 (tairyoku): kekuatan fisik",
    ],
  },

  // ── Q3 (order 74) answer A — Marathon runner retires, coaching invitation ──
  74: {
    questionTranslation: "Di TV, seorang pembawa acara pria dan pelari maraton wanita sedang berbicara. Menurut pelari tersebut, apa alasan ia memutuskan untuk pensiun?",
    optionTranslations: [
      "Mendapat kesempatan menjadi pelatih/coach",
      "Lulus ujian masuk pascasarjana",
      "Mencatat prestasi yang memuaskan di turnamen internasional",
      "Kekuatan fisik mulai menurun",
    ],
    rationale: "Pelari Yamashita menjelaskan bahwa ia awalnya ingin menjadi pelatih di masa depan, sehingga tahun lalu masuk pascasarjana dan belajar psikologi olahraga sambil tetap berkompetisi. Saat itu, ia diundang menjadi pelatih tim atletik universitas. Tahun ini adalah musim yang baik karena ia mencatat rekor terbaik di turnamen internasional. Ia ragu karena merasa masih bisa berkompetisi secara fisik, tetapi memutuskan pensiun untuk mengejar jalur kepelatihan lebih awal. Alasan utama pensiun adalah mendapat kesempatan menjadi pelatih. Jawaban A benar.",
    points: [
      "引退 (intai): pensiun",
      "指導者 (shidōsha): pelatih/pemimpin",
      "大学院 (daigakuin): pascasarjana",
      "国際大会 (kokusai taikai): turnamen internasional",
      "スポーツ心理学 (supōtsu shinrigaku): psikologi olahraga",
    ],
  },

  // ── Q4 (order 75) answer B — Job hunting, remote work ──
  75: {
    questionTranslation: "Di universitas, mahasiswa pria dan alumni wanita sedang berbicara. Berdasarkan aspek apa alumni wanita mengatakan ia memilih perusahaan saat ini?",
    optionTranslations: [
      "Apakah gajinya bagus atau tidak",
      "Apakah bisa bekerja dari rumah atau tidak",
      "Apakah ada kesempatan bekerja di luar negeri atau tidak",
      "Apakah mudah mengambil cuti atau tidak",
    ],
    rationale: "Mahasiswa pria bertanya kriteria apa yang digunakan untuk memilih perusahaan. Ia sendiri menginginkan gaji yang tinggi. Alumni wanita mengatakan ia mementingkan apakah ada hari bisa bekerja dari rumah (remote work), karena ia merasa bisa lebih konsentrasi di rumah dan waktu komuter dianggap sia-sia. Temannya memilih berdasarkan kesempatan kerja di luar negeri. Ada juga yang memilih berdasarkan fleksibilitas cuti untuk memperkaya kehidupan di luar kerja. Alumni mengatakan ia puas karena bisa bekerja sesuai ritme yang dibayangkan. Aspek utama pilihannya adalah bisa bekerja dari rumah. Jawaban B benar.",
    points: [
      "就職活動 (shūshoku katsudō): pencarian kerja",
      "基準 (kijun): kriteria",
      "在宅勤務 (zaitaku kinmu): bekerja dari rumah/remote",
      "通勤時間 (tsūkin jikan): waktu komuter",
      "充実感 (jūjitsukan): rasa puas/terpenuhi",
    ],
  },

  // ── Q5 (order 76) answer B — Pizza shop, impactful advertisement ──
  76: {
    questionTranslation: "Di TV, pembawa acara pria dan presiden toko pizza sedang berbicara. Menurut presiden, apa yang ia lakukan untuk meningkatkan penjualan pizza nanas?",
    optionTranslations: [
      "Menambahkan minuman gratis",
      "Membuat iklan yang memberi kesan kuat/dramatis",
      "Menggunakan idol populer di iklan",
      "Menurunkan harga produk sementara waktu",
    ],
    rationale: "Presiden Sato dari South Pizza menceritakan bahwa pizza nanas awalnya terjual paling rendah dari15 jenis pizza. Karena populer di kalangan staf, mereka ingin pelanggan mencobanya terlebih dahulu. Ada berbagai opini seperti menambah minuman gratis, tetapi presiden berpikir tidak akan ada pesanan tanpa iklan yang berdampak kuat. Jadi mereka memasang iklan: \"Bahaya Dihapus! Jika penjualan tidak masuk5 besar, kami tidak akan menjualnya lagi!\" Berkat itu, pesanan meningkat drastis. Ada juga idol populer yang merekam video makan pizza ini, tapi strategi utamanya adalah iklan dramatis. Jawaban B benar.",
    points: [
      "パイナップル (painappuru): nanas",
      "広告 (kōkūku): iklan",
      "印象 (inshō): kesan",
      "消滅 (shōmetsu): penghapusan/kelenyapan",
      "注文 (chūmon): pesanan",
    ],
  },

  // ── Q6 (order 77) answer D — Movies, acquire knowledge ──
  77: {
    questionTranslation: "Di radio, seorang pria sedang berbicara tentang film. Menurut pria, apa daya tarik terbesar film baginya?",
    optionTranslations: [
      "Bisa punya topik pembicaraan yang sama dengan orang lain",
      "Bisa mengubah suasana hati sendiri",
      "Bisa merasakan seolah mengalami kehidupan orang lain",
      "Bisa memperoleh berbagai pengetahuan",
    ],
    rationale: "Pria di radio mengakui beberapa daya tarik film: mudah dijadikan topik obrolan kecil, bisa mengubah suasana hati dengan menonton film sedis dan menangis, dan ada orang yang suka karena bisa merasakan kehidupan karakter. Namun, pria mengatakan daya tarik TERBESAR bukan itu semua, melainkan bisa memperoleh berbagai pengetahuan melalui film — dari isu sosial hingga cara padu-padan baju yang stylish dan cara menangani keadaan darurat. Jawaban D benar.",
    points: [
      "映画 (eiga): film",
      "話題 (wadai): topik pembicaraan",
      "気分転換 (kibun tenkan): mengubah suasana hati",
      "知識 (chishiki): pengetahuan",
      "社会問題 (shakai mondai): isu sosial",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 3 — 概要理解 (orders 78–82)
  //  Main idea comprehension, 5 questions, 4 image options
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 78) answer C — Effects of tidying up ──
  78: {
    questionTranslation: "Seorang pria sedang berbicara di radio. Apa yang sedang dibicarakan pria tersebut?",
    optionTranslations: [
      "Pilihan 1: Cara merapikan yang sesuai dengan kepribadian",
      "Pilihan 2: Alasan mengapa orang merasa tidak pandai merapikan",
      "Pilihan 3: Efek/manfaat dari merapikan ruangan",
      "Pilihan 4: Cara merapikan dengan baik dalam waktu singkat",
    ],
    rationale: "Pria di radio mengatakan banyak orang yang tidak pandai merapikan dan menunda-nunda. Tetapi terkadang saat merapikan, suasana hati menjadi segar. Selain itu, jika barang-barang tertata, bisa lebih konsentrasi bekerja/belajar, mengurangi pemborosan waktu, dan tidak perlu membeli barang yang sama lagi karena tidak bisa menemukan yang dibutuhkan. Inti pembicaraan adalah manfaat/efek dari merapikan — perasaan dan efisiensi kerja berubah hanya dengan merapikan. Jawaban C benar.",
    points: [
      "片付け (katazuke): merapikan",
      "気分 (kibun): suasana hati",
      "集中 (shūchū): konsentrasi",
      "無駄 (muda): sia-sia/pemborosan",
      "効率 (kōritsu): efisiensi",
    ],
  },

  // ── Q2 (order 79) answer D — Training session evaluation ──
  79: {
    questionTranslation: "Di perusahaan, seorang wanita dan pria sedang berbicara tentang sesi pelatihan. Apa yang pria katakan tentang pelatihan yang dihadirinya?",
    optionTranslations: [
      "Pilihan 1: Puas dengan paruh pertama dan paruh kedua",
      "Pilihan 2: Kecewa dengan paruh pertama dan paruh kedua",
      "Pilihan 3: Puas dengan paruh pertama, kecewa dengan paruh kedua",
      "Pilihan 4: Kecewa dengan paruh pertama, puas dengan paruh kedua",
    ],
    rationale: "Pria mengatakan paruh pertama pelatihan kepemimpinan adalah ceramah dengan konten yang cukup umum. Ia mendengar akan ada pengenalan contoh spesifik di akhir ceramah dan menantikannya, tetapi sebagian besar dipotong karena keterbatasan waktu (kecewa dengan paruh pertama). Paruh kedua adalah kerja kelompok — berdiskusi dengan orang dari berbagai departemen, diskusi aktif, dan mendapat berbagai wawasan. Pria merasa sepadan untuk diikuti (puas dengan paruh kedua). Jadi: kecewa paruh pertama, puas paruh kedua. Jawaban D benar.",
    points: [
      "研修 (kenshū): pelatihan",
      "リーダーシップ (rīdāshippu): kepemimpinan",
      "講義 (kōgi): ceramah/kuliah",
      "グループワーク (gurūpu wāku): kerja kelompok",
      "部門 (bumon): departemen/bagian",
    ],
  },

  // ── Q3 (order 80) answer D — Effective way of correcting children ──
  80: {
    questionTranslation: "Seorang ahli sedang berbicara dalam ceramah umum. Apa yang sedang dibicarakan ahli tersebut?",
    optionTranslations: [
      "Pilihan 1: Kebutuhan orangtua dan anak belajar bersama",
      "Pilihan 2: Waktu yang tepat untuk memarahi anak",
      "Pilihan 3: Pentingnya orangtua memuji usaha anak",
      "Pilihan 4: Cara yang efektif untuk mengoreksi perilaku anak",
    ],
    rationale: "Ahli menerima konsultasi dari orangtua anak SD yang mengeluhkan anak tidak mau mengerjakan PR meski sudah diperingatkan. Ahli menyarankan saat memperingatkan, sampaikan juga hal yang anak lakukan dengan baik, lalu arahkan perhatian ke hal yang belum dilakukan. Contoh: fokus pada cara belajar, katakan \"Karena kamu mengerjakan PR dengan baik, kamu bisa melakukan ini sekarang. Ayo kerjakan bagian ini berikutnya.\" Dengan mengakui kerja keras anak saat mengoreksi, anak mendapat rasa afirmasi dan secara bertahap mulai bertindak. Topik utama adalah cara efektif mengoreksi perilaku anak. Jawaban D benar.",
    points: [
      "注意 (chūi): peringatan/memperhatikan",
      "宿題 (shukudai): PR/tugas rumah",
      "褒める (homeru): memuji",
      "行動 (kōdō): perilaku/tindakan",
      "肯定感 (kōteikan): rasa afirmasi/pengakuan positif",
    ],
  },

  // ── Q4 (order 81) answer C — Good points of solid soap ──
  81: {
    questionTranslation: "Seorang wanita sedang berbicara di radio. Apa yang sedang dibicarakan wanita tersebut?",
    optionTranslations: [
      "Pilihan 1: Alasan sabun cair dipilih",
      "Pilihan 2: Jenis-jenis sabun yang populer",
      "Pilihan 3: Kelebihan sabun batang (padat)",
      "Pilihan 4: Cara memilih sabun sesuai tujuan",
    ],
    rationale: "Wanita di radio membahas berbagai jenis sabun: cair, batang, dan busa. Ia dulu menggunakan sabun cair, tetapi sekarang beralih ke sabun batang. Sabun batang memiliki berbagai bentuk dan warna (kotak, bulat, bentuk hewan) sehingga enak dilihat. Sabun batang mengandung banyak bahan sabun murni dan memiliki daya pembersihan yang tinggi. Selain itu, tidak memerlukan wadah plastik sehingga ramah lingkungan. Topik utama adalah kelebihan sabun batang. Jawaban C benar.",
    points: [
      "石鹸 (sekken): sabun",
      "液体 (ekitai): cair",
      "固形 (kokei): batang/padat",
      "洗浄力 (senjōryoku): daya pembersihan",
      "環境に優しい (kankyō ni yasashii): ramah lingkungan",
    ],
  },

  // ── Q5 (order 82) answer B — Purpose of agricultural experience events ──
  82: {
    questionTranslation: "Di televisi, pembawa acara wanita dan petani pria sedang berbicara. Apa yang sedang dibicarakan petani tersebut?",
    optionTranslations: [
      "Pilihan 1: Pentingnya melanjutkan bertani dalam waktu lama",
      "Pilihan 2: Tujuan mengadakan acara pengalaman pertanian",
      "Pilihan 3: Usaha untuk membuat sayuran yang enak",
      "Pilihan 4: Keuntungan tinggal di pedesaan",
    ],
    rationale: "Petani Yamamoto menceritakan bahwa ia mulai bertani di Desa Sakura10 tahun lalu dan kini mengadakan acara pengalaman pertanian yang populer. Peserta utamanya adalah keluarga dengan anak-anak dan kaum muda dari kota. Ia memulai acara ini karena ingin orang merasakan kesenangan bertani dan mempelajari pekerjaan petani. Ia juga mengikuti acara pengalaman pertanian sebelumnya yang menginspirasinya. Yang ia tekankan adalah ingin orang berpartisipasi dengan santai, menyentuh tanah dan sayuran, serta merasakan kekuatan alam. Ia berharap pengalaman ini menjadi gerbang mengenal pertanian. Topik utama adalah tujuan mengadakan acara pengalaman pertanian. Jawaban B benar.",
    points: [
      "農業 (nōgyō): pertanian",
      "体験イベント (taiken ibento): acara pengalaman",
      "畑 (hatake): kebun/ladang",
      "土 (tsuchi): tanah",
      "自然 (shizen): alam",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 4 — 即時応答 (orders 83–93)
  //  Quick response, 11 questions, 3 image options
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 83) answer C — Eating on the way home ──
  83: {
    questionTranslation: "\"Hei, bagaimana kalau kita mampir makan sepulang hari ini sambil pergi ke toko buku?\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Berarti kita mengubah hari ke toko buku ya.",
      "② Hah? Apakah kita tidak perlu ke toko buku lagi?",
      "③ Ya, aku tahu restoran yang enak dekat toko buku.",
    ],
    rationale: "Pernyataan mengajak mampir makan sepulang nanti sambil pergi ke toko buku. Jawaban ① mengubah topik ke perubahan hari. Jawaban ② mempertanyakan kebutuhan ke toko buku, tidak relevan. Jawaban ③ merespons ajakan makan dengan menyatakan tahu restoran enak di dekat toko buku — paling tepat dan kooperatif. Jawaban C (③) benar.",
    points: [
      "帰りに (kaeri ni): sepulang/di perjalanan pulang",
      "寄る (yoru): mampir",
      "本屋 (honya): toko buku",
    ],
  },

  // ── Q2 (order 84) answer C — Project proposal timing ──
  84: {
    questionTranslation: "\"Bagian kepala, ini proposal proyek produk musim semi baru. Bisakah Anda melihatnya?\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Anda akan melihatnya sekarang juga.",
      "② Kalau begitu, saya akan membawanya sekarang.",
      "③ Sampai kapan Anda perlu saya melihatnya?",
    ],
    rationale: "Karyawan menyerahkan proposal produk musim semi baru dan meminta bagian kepala untuk melihatnya. Jawaban ① menggunakan bentuk yang tidak sopan (akan melihat). Jawaban ② salah konteks — yang diminta melihat, bukan membawa. Jawaban ③ menanyakan batas waktu — respons yang tepat dari atasan yang menerima permintaan untuk meninjau dokumen. Jawaban C (③) benar.",
    points: [
      "企画 (kikaku): proposal/perencanaan",
      "春商品 (haru shōhin): produk musim semi",
      "見ていただく (mite itadaku): mohon dilihat (bentuk sopan)",
    ],
  },

  // ── Q3 (order 85) answer B — Tennis match satisfaction ──
  85: {
    questionTranslation: "\"Aku kalah pertandingan tenis kemarin, tapi aku sudah berusaha sebaik mungkin.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Jangan terlalu kecewa.",
      "② Berarti pertandingan yang bisa membuatmu puas ya.",
      "③ Berarti kamu tidak bisa tampil sesuai keinginan ya.",
    ],
    rationale: "Pembicara mengatakan kalah tetapi sudah berusaha sebaik mungkin (gave it my all). Jawaban ① menghibur tentang kekalahan, tetapi pembicara justru menekankan kepuasannya. Jawaban ③ menyimpulkan tidak bisa tampil sesuai keinginan — bertentangan dengan \"berusaha sebaik mungkin.\" Jawaban ② mengakui bahwa meskipun kalah, pertandingan tersebut memuaskan karena sudah berusaha maksimal. Paling tepat. Jawaban B (②) benar.",
    points: [
      "試合 (shiai): pertandingan",
      "ベストを尽くす (besuto o tsukusou): berusaha sebaik mungkin",
      "満足 (manzoku): puas",
    ],
  },

  // ── Q4 (order 86) answer B — Consult about new project ──
  86: {
    questionTranslation: "\"Kimura-san, saya akan senang jika Anda bisa berkonsultasi dengan saya mengenai proyek baru.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Berarti cerita Anda sudah didengar dengan baik.",
      "② Tidak masalah. Kapan waktu yang baik?",
      "③ Senang Anda merasa senang.",
    ],
    rationale: "Seseorang meminta Kimura untuk berkonsultasi mengenai proyek baru. Jawaban ① salah konteks — membahas cerita yang sudah didengar. Jawaban ③ juga salah konteks — merespons kegembiraan. Jawaban ② menerima permintaan konsultasi dan menanyakan waktu yang tepat — respons yang paling natural dan kooperatif. Jawaban B (②) benar.",
    points: [
      "相談に乗る (sōdan ni noru): berkonsultasi/mendengarkan",
      "プロジェクト (purojekuto): proyek",
    ],
  },

  // ── Q5 (order 87) answer A — Bus late, almost missed flight ──
  87: {
    questionTranslation: "\"Dalam perjalanan akhir pekan, bus terlambat dan aku hampir ketinggalan penerbangan pulang.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Syukurlah kamu sempat.",
      "② Berarti kamu akhirnya tidak bisa naik ya.",
      "③ Berarti karena itu kamu pulang lebih awal ya.",
    ],
    rationale: "Pembicara mengatakan bus terlambat dan HAMPIR ketinggalan penerbangan (almost missed). Kata kunci: \"hampir\" — artinya akhirnya sempat. Jawaban ② menyimpulkan tidak bisa naik — salah karena \"hampir\" berarti akhirnya naik. Jawaban ③ menyimpulkan pulang lebih awal — tidak relevan. Jawaban ① mengungkapkan rasa lega karena sempat — paling tepat. Jawaban A (①) benar.",
    points: [
      "飛行機 (hikōki): pesawat terbang",
      "間に合う (ma ni au): sempat/keburu",
      "遅れる (okureru): terlambat",
    ],
  },

  // ── Q6 (order 88) answer B — Game development schedule ──
  88: {
    questionTranslation: "\"Hayashi-san. Apakah pengembangan game yang Anda tangani berjalan sesuai jadwal?\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Apakah kita perlu mengubah jadwal?",
      "② Sejauh ini belum ada keterlambatan.",
      "③ Jadi Anda akan menyusun jadwal mulai sekarang.",
    ],
    rationale: "Atasan menanyakan apakah pengembangan game berjalan sesuai jadwal. Jawaban ① mempertanyakan perubahan jadwal — tidak menjawab pertanyaan langsung. Jawaban ③ salah konteks — yang ditanya adalah status, bukan siapa yang menyusun. Jawaban ② menjawab langsung: sejauh ini belum ada keterlambatan — respons yang tepat dan meyakinkan. Jawaban B (②) benar.",
    points: [
      "開発 (kaihatsu): pengembangan",
      "スケジュール (sukejūru): jadwal",
      "遅延 (chien): keterlambatan",
    ],
  },

  // ── Q7 (order 89) answer A — Thesis deadline ──
  89: {
    questionTranslation: "\"Ono-san. Anda bilang batas waktu skripsi minggu depan. Apakah bisa diselesaikan?\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Pokoknya aku akan menyelesaikannya tepat waktu.",
      "② Itu mengkhawatirkan.",
      "③ Hah? Apakah batas waktunya diperpanjang untukmu?",
    ],
    rationale: "Atasan menanyakan apakah Ono bisa menyelesaikan skripsi yang batas waktunya minggu depan. Jawaban ② mengkhawatirkan — tidak menjawab pertanyaan, dan terkesan menanggapi situasi orang lain. Jawaban ③ menanyakan perpanjangan batas waktu — tidak relevan dan tidak ditanya. Jawaban ① menyatakan tekad untuk menyelesaikan tepat waktu — respons yang paling tepat dan meyakinkan. Jawaban A (①) benar.",
    points: [
      "卒業論文 (sotsugyō ronbun): skripsi",
      "締め切り (shimekiri): batas waktu/deadline",
      "間に合う (ma ni au): sempat/keburu",
    ],
  },

  // ── Q8 (order 90) answer C — Meeting after returning from head office ──
  90: {
    questionTranslation: "\"Aoki-san. Mengenai presentasi produk baru, mari kita rapat sore ini begitu saya kembali dari kantor pusat.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Oh, jadi lebih baik dilakukan sebelum Anda ke kantor pusat.",
      "② Oh, jadi Anda tidak akan kembali ke sini hari ini.",
      "③ Oh, jadi setelah Anda kembali sore ini.",
    ],
    rationale: "Atasan mengatakan ingin mengadakan rapat sore ini setelah kembali dari kantor pusat. Jawaban ① mengusulkan sebelum berangkat — mengubah rencana yang sudah disampaikan. Jawaban ② menyimpulkan tidak kembali hari ini — salah karena atasan jelas mengatakan kembali sore ini. Jawaban ③ mengonfirmasi pemahaman: rapat setelah atasan kembali sore ini — respons yang paling tepat. Jawaban C (③) benar.",
    points: [
      "本社 (honsha): kantor pusat",
      "発表 (happyyō): presentasi/pengumuman",
      "打ち合わせ (uchiawase): rapat/diskusi",
    ],
  },

  // ── Q9 (order 91) answer B — Citizen marathon, any age ──
  91: {
    questionTranslation: "\"Sepertinya siapa saja bisa berpartisipasi dalam maraton warga yang akan datang tanpa memandang usia.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Ah, jadi ada batasan usia.",
      "② Hah? Apakah usia berapa saja boleh?",
      "③ Kalau begitu, orangtua dan anak tidak bisa ikut bersama.",
    ],
    rationale: "Pembicara mengatakan maraton warga terbuka untuk semua usia. Jawaban ① menyimpulkan ada batasan usia — kebalikan dari pernyataan. Jawaban ③ menyimpulkan orangtua dan anak tidak bisa ikut bersama — logikanya terbalik, justru semua usia bisa ikut. Jawaban ② menunjukkan kejutan/klarifikasi: usia berapa saja boleh? — respons yang paling natural untuk informasi yang mengejutkan. Jawaban B (②) benar.",
    points: [
      "市民マラソン (shimin marason): maraton warga",
      "年齢制限 (nenrei seigen): batasan usia",
      "参加 (sanka): partisipasi",
    ],
  },

  // ── Q10 (order 92) answer A — Cheap and delicious set-meal restaurant ──
  92: {
    questionTranslation: "\"Restoran set meal yang dibuka di depan perusahaan, rasanya cukup enak mengingat harganya yang murah.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Kalau murah dan enak, kita bisa ke sana setiap hari.",
      "② Oh, sayang sekali.",
      "③ Jadi harga dan rasanya seimbang ya.",
    ],
    rationale: "Pembicara mengatakan restoran baru di dekat kantor cukup enak untuk harganya yang murah. Jawaban ② \"sayang sekali\" — tidak relevan dengan konteks positif. Jawaban ③ \"harga dan rasa seimbang\" — kurang tepat karena nuansa \"cukup enak mengingat harga murah\" menunjukkan lebih dari sekadar seimbang. Jawaban ① menanggapi dengan antusias: kalau murah dan enak bisa setiap hari — respons yang paling natural dan positif. Jawaban A (①) benar.",
    points: [
      "定食 (teishoku): set meal/nasi lauk",
      "お手頃 (otegoro): terjangkau/murah",
      "美味しい (oishii): enak",
    ],
  },

  // ── Q11 (order 93) answer A — Game popular across age groups ──
  93: {
    questionTranslation: "\"Game baru yang dirilis dengan target remaja, ternyata populer di semua kelompok usia.\" — Pilihlah jawaban yang paling tepat.",
    optionTranslations: [
      "① Itu mengejutkan. Aku penasaran kenapa.",
      "② Jadi kamu sudah memprediksi hasil ini.",
      "③ Jadi lebih sulit dari yang kukira.",
    ],
    rationale: "Pembicara mengatakan game yang ditargetkan untuk remaja ternyata populer di semua kelompok usia — ini di luar ekspektasi. Jawaban ② menyimpulkan sudah diprediksi — bertentangan dengan \"ternyata.\" Jawaban ③ membahas kesulitan — tidak relevan dengan popularitas. Jawaban ① menunjukkan kejutan dan rasa ingin tahu alasan — respons yang paling natural untuk informasi yang tidak terduga. Jawaban A (①) benar.",
    points: [
      "発売 (hatsubai): dirilis/dijual",
      "10代 (jūdai): usia belasan/remaja",
      "年齢層 (nenreisō): kelompok usia",
      "予想外 (yosōgai): di luar dugaan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 94–96)
  //  Integrated understanding, 3 questions, 4 options
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 94) answer B — Bakery: make bread smaller ──
  94: {
    questionTranslation: "Manajer toko roti dan dua karyawan sedang berbicara. Apa yang mereka putuskan untuk diubah di toko ini?",
    optionTranslations: [
      "Harga roti",
      "Ukuran roti",
      "Jam operasional toko",
      "Jenis tepung",
    ],
    rationale: "Manajer mengeluhkan harga tepung naik dan mempertimbangkan menaikkan harga. Karyawan pria setuju karena roti mereka lebih murah dari toko lain. Karyawan wanita mengusulkan mengecilkan ukuran roti — ada cukup banyak pelanggan yang membeli roti kecil karena pas dan mudah dimakan. Manajer setuju bahwa mengecilkan ukuran dengan harga sama akan menimbulkan resistensi lebih kecil dari pelanggan. Karyawan wanita juga mengusulkan mempersingkat jam operasional, tetapi manajer mengatakan toko buka sampai jam9 malam yang diapresiasi pelanggan. Karyawan pria mengusulkan mengganti jenis tepung, tetapi manajer mengatakan tepung berkualitas itu penting untuk rasa khas toko. Keputusan akhir: mengecilkan ukuran roti. Jawaban B benar.",
    points: [
      "小麦粉 (komugiko): tepung terigu",
      "値上げ (neage): kenaikan harga",
      "サイズ (saizu): ukuran",
      "営業時間 (eigyō jikan): jam operasional",
      "抵抗感 (teikōkan): rasa resistensi/penolakan",
    ],
  },

  // ── Q2 (order 95) answer C — Woman buys bicycle #3 (stability) ──
  95: {
    questionTranslation: "Di pusat perbelanjaan, karyawan toko sedang memperkenalkan sepeda baru. Sepeda mana yang akan dibeli wanita?",
    optionTranslations: [
      "Sepeda #1 (ringan, keranjang besar, harga murah, best seller)",
      "Sepeda #2 (bisa dilipat kecil, untuk outdoor)",
      "Sepeda #3 (cocok untuk jarak jauh, stabilitas terbaik)",
      "Sepeda #4 (tahan getaran jalan tidak rata, untuk outdoor)",
    ],
    rationale: "Karyawan memperkenalkan4 sepeda: #1 ringan untuk belanja, #2 bisa dilipat untuk outdoor, #3 untuk jarak jauh dengan stabilitas terbaik, #4 tahan getaran jalan tidak rata untuk gunung/sungai. Wanita ingin menggunakan sepeda untuk komuter (berangkat kerja) dan khawatir kurang olahraga. Ia menginginkan sepeda yang tidak membuat lelah meski dikendarai jarak jauh, dan keranjang besar mungkin praktis untuk supermarket. Pilihan wanita: #3 dengan stabilitas tertinggi agar komuter aman. Jawaban C benar.",
    points: [
      "自転車 (jitensha): sepeda",
      "通勤 (tsūkin): komuter/berangkat kerja",
      "折りたたみ (oritatami): bisa dilipat",
      "安定性 (antaisei): stabilitas",
      "振動 (shindō): getaran",
    ],
  },

  // ── Q3 (order 96) answer B — Man buys bicycle #2 (foldable) ──
  96: {
    questionTranslation: "Dalam percakapan yang sama di pusat perbelanjaan. Sepeda mana yang akan dibeli pria?",
    optionTranslations: [
      "Sepeda #1 (ringan, keranjang besar, harga murah, best seller)",
      "Sepeda #2 (bisa dilipat kecil, untuk outdoor)",
      "Sepeda #3 (cocok untuk jarak jauh, stabilitas terbaik)",
      "Sepeda #4 (tahan getaran jalan tidak rata, untuk outdoor)",
    ],
    rationale: "Pria berbeda dari wanita. Pria suka memancing — temannya bilang ada spot bagus di jalur sempit jauh di belakang. Awalnya pria tertarik pada #4 (tahan jalan tidak rata di sungai), tetapi ia ingin membawa pulang ikan yang dipancing, jadi lebih baik naik mobil dan parkir dekat sungai. Kalau sepeda dilipat (#2), ia bisa masuk ke mobil kecilnya. Pria memutuskan membeli #2 yang bisa dilipat kecil. Jawaban B benar.",
    points: [
      "釣り (tsuri): memancing",
      "折りたたみ (oritatami): bisa dilipat",
      "コンパクト (konpakutu): kompak/kecil",
      "川沿い (kawazoi): tepi sungai",
      "狭い (semai): sempit",
    ],
  },
};

// ── Helper functions ──

function extractJP(html) {
  if (!html) return "";
  const idx = html.indexOf("Terjemahan");
  const jpSection = idx > 0 ? html.substring(0, idx) : html;
  return jpSection
    .replace(/<p><strong>Transkrip Audio \(Jepang\)<\/strong><\/p>/, "")
    .replace(/<p><strong>Transkrip Audio<\/strong><\/p>/, "")
    .trim();
}

function escapeHtml(s) {
  if (!s) return "";
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function buildExplanation(row, ov) {
  const letter = row.correct_answer;
  const opts = row.options || [];
  const correctIdx = "ABCD".indexOf(letter);
  const correctOpt = opts[correctIdx] || "";
  const jpHtml = extractJP(row.explanation);

  let html = "";

  // 1. Jawaban Benar
  html += `<h2>Jawaban Benar</h2>\n`;
  html += `<p><strong>${escapeHtml(letter)}. ${escapeHtml(correctOpt)}</strong></p>\n`;

  // 2. Transkrip Audio (Japanese with ruby tags)
  html += `<h2>Transkrip Audio</h2>\n`;
  html += jpHtml + "\n";

  // 3. Terjemahan Indonesia
  html += `<h2>Terjemahan Indonesia</h2>\n`;
  html += `<p><em>${escapeHtml(ov.questionTranslation)}</em></p>\n`;
  if (ov.optionTranslations && ov.optionTranslations.length > 0) {
    html += "<ol>\n";
    for (const t of ov.optionTranslations) {
      html += `  <li>${escapeHtml(t)}</li>\n`;
    }
    html += "</ol>\n";
  }

  // 4. Pembahasan Jawaban
  html += `<h2>Pembahasan Jawaban</h2>\n`;
  html += `<p>${escapeHtml(ov.rationale)}</p>\n`;

  // 5. Kosakata/Poin Penting
  html += `<h2>Kosakata/Poin Penting</h2>\n`;
  html += "<ul>\n";
  for (const p of (ov.points || [])) {
    html += `  <li>${escapeHtml(p)}</li>\n`;
  }
  html += "</ul>\n";

  return html;
}

// ── Main logic ──

let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`  [SKIP] order=${row.order_index} qn=${row.question_number} — no override`);
    skipped++;
    continue;
  }

  const structured = buildExplanation(row, ov);

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${structured},
        explanation_status = 'manual_transcript',
        explanation_translated_at = NOW(),
        explanation_translation_version = 'listening-structured-v1',
        explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
  }

  console.log(`  [${APPLY ? "OK" : "DRY"}] qn=${row.question_number} order=${row.order_index} ans=${row.correct_answer} len=${structured.length}`);
  updated++;
}

console.log(`\n${APPLY ? "Applied" : "Would apply"}: ${updated}/${rows.length} questions (${skipped} skipped)`);
await sql.end();

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const txt = fs.readFileSync(f, "utf8");
      for (const line of txt.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)$/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim().replace(/^["']|["']$/g, "");
          if (!process.env[key]) process.env[key] = val;
        }
      }
    } catch {}
  }
}
