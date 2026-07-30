import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-practice-workbook-vol-2-published-2018-n1/";
const TRANSCRIPT_SOURCE = "whisper-transcription-2026-07-20";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const cleanData = JSON.parse(fs.readFileSync("tmp/db-clean-data.json", "utf8")).WorkbookVol2;

// ─── Overrides keyed by order_index ───

const overrides = {
  // ════════════════════════════════════════════════════════
  //  問題1 — Q1 (order 990) answer A
  // ════════════════════════════════════════════════════════
  990: {
    transcript: [
      ["ナレーター", "洋服の店で店長と女の店員が話しています。女の店員はまず何をしますか。"],
      ["店長", "森さん、僕これからちょっと出かけないといけないんだ。その間、店の方よろしくね。"],
      ["店員", "はい。"],
      ["店長", "今お客さん少ないから、接客の方は最前さんに任せて。森さんは売れた商品を倉庫から持ってきて売り場に並べて。"],
      ["店員", "わかりました。"],
      ["店長", "あ、その前に桜店に送ることになっている商品を、いつものように送っておいてくれる？"],
      ["店員", "はい、それならさっきしておきました。"],
      ["店長", "ああ、ありがとう。あと手が空いたらダイレクトメールの発送の準備もよろしくね。"],
      ["店員", "はい、今度のバーゲンのですね。"],
      ["店長", "あ、それで思い出した。バーゲンの時に店で使う飾りはまだ作らなくていいですか？"],
      ["店員", "うん、それも急いで進めないとまずいんだ。僕が戻ってきてから指示するから、すぐ取りかかろう。じゃあ行ってくるよ。"],
      ["店員", "わかりました。"],
    ],
    translation: [
      ["Narator", "Di toko pakaian, manajer dan karyawan wanita sedang berbicara. Apa yang akan dilakukan karyawan wanita tersebut pertama kali?"],
      ["Manajer", "Mori-san, aku harus keluar sebentar. Sementara itu, tolong jaga toko ya."],
      ["Karyawan", "Baik."],
      ["Manajer", "Sekarang pelanggan sedang sedikit, jadi layanan pelanggan serahkan pada Saizen-san. Mori-san, tolong ambil barang yang terjual dari gudang dan susun di lantai penjualan."],
      ["Karyawan", "Baik, saya mengerti."],
      ["Manajer", "Oh, sebelum itu, tolong kirim barang yang harus dikirim ke toko Sakura seperti biasa."],
      ["Karyawan", "Baik, itu tadi sudah saya lakukan."],
      ["Manajer", "Oh, terima kasih. Kalau ada waktu luang, tolong siapkan juga pengiriman direct mail ya."],
      ["Karyawan", "Baik, untuk obral kali ini ya."],
      ["Manajer", "Oh, jadi ingat. Hiasan yang dipakai di toko saat obral, belum perlu dibuat kan?"],
      ["Karyawan", "Ya, itu juga harus segera dikerjakan. Setelah saya kembali, saya akan beri instruksi, langsung kita mulai. Baik, saya pergi dulu."],
      ["Karyawan", "Baik."],
    ],
    questionTranslation: "Apa yang akan dilakukan karyawan wanita tersebut pertama kali?",
    optionTranslations: [
      "Menambah stok barang (mengambil dari gudang)",
      "Mengirim barang ke toko Sakura",
      "Menyiapkan pengiriman direct mail",
      "Membuat hiasan yang digunakan di toko",
    ],
    rationale: "Manajer menyebutkan beberapa tugas: (1) melayani pelanggan (diserahkan ke Saizen), (2) mengambil barang dari gudang dan menyusunnya, (3) mengirim barang ke Sakura (sudah selesai), (4) menyiapkan direct mail (nanti kalau ada waktu), (5) membuat hiasan (nanti setelah manajer kembali). Tugas yang SUDAH SELESAI adalah pengiriman ke Sakura. Tugas yang harus dilakukan PERTAMA oleh Mori adalah mengambil barang dari gudang (商品を補充する). Oleh karena itu, jawaban A benar.",
    points: [
      "売り場 (uriba): lantai penjualan",
      "倉庫 (sōko): gudang",
      "補充する (hojū suru): menambah stok",
      "接客 (sekkyaku): pelayanan pelanggan",
      "ダイレクトメール (dairekuto mēru): surat langsung/direct mail",
      "発送 (hassō): pengiriman",
      "飾り (kazari): hiasan/dekorasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q2 (order 991) answer D
  // ════════════════════════════════════════════════════════
  991: {
    transcript: [
      ["ナレーター", "大学の就職支援センターで男の学生と職員が話しています。男の学生はこの後まず何をしますか。"],
      ["学生", "すみません、インターンシップに参加したいんですけど。"],
      ["職員", "そうですか。インターンシップのイメージを持ってもらうために、申し込む前に先輩たちの体験談のビデオを見ることをお勧めしているんですけど。"],
      ["学生", "はい、それは拝見しました。それで川村商事という会社に申し込みたいんです。あの、指導教員の推薦状とかって必要なんですか。"],
      ["職員", "はい。実際の業務をするので保険にも加入する必要があります。"],
      ["学生", "そうですか。あと、グローバル系という科目はもう取りましたか。この科目の成績がよくないと申し込めないんですよ。成績が有化以上であることが申し込みの条件になっています。"],
      ["学生", "ああ、その科目は去年単位は取得していて、確か丙だったと思うんですけどどうだったかな。打ちに帰ればわかるんですけど。"],
      ["職員", "じゃあ、それを確かめることからですね。申し込みの締切自体はまだ先なので、書類や具体的な手続きといったことはそれからで。"],
      ["学生", "はい、ありがとうございます。"],
    ],
    translation: [
      ["Narator", "Di pusat dukungan karir universitas, seorang mahasiswa dan staf sedang berbicara. Apa yang akan dilakukan mahasiswa tersebut pertama kali?"],
      ["Mahasiswa", "Maaf, saya ingin mengikuti program magang."],
      ["Staf", "Baik. Untuk memberikan gambaran tentang magang, kami menyarankan untuk menonton video testimoni senior sebelum mendaftar."],
      ["Mahasiswa", "Ya, saya sudah menontonnya. Saya ingin mendaftar ke perusahaan Kawamura Shōji. Apakah saya memerlukan surat rekomendasi dari dosen pembimbing?"],
      ["Staf", "Ya. Karena akan melakukan pekerjaan nyata, Anda juga perlu mendaftar asuransi."],
      ["Mahasiswa", "Baik. Selain itu, apakah Anda sudah mengambil mata kuliah \"Global\"? Jika nilai mata kuliah itu kurang baik, Anda tidak bisa mendaftar. Nilai harus B ke atas sebagai syarat pendaftaran."],
      ["Mahasiswa", "Oh, mata kuliah itu tahun lalu saya sudah mendapatkan SKS-nya, sepertinya nilainya C. Kalau saya pulang dan cek, baru tahu pasti."],
      ["Staf", "Kalau begitu, silakan cek itu terlebih dahulu. Batas pendaftaran masih lama, jadi dokumen dan prosedur konkret bisa dibicarakan setelah itu."],
      ["Mahasiswa", "Baik, terima kasih."],
    ],
    questionTranslation: "Apa yang akan dilakukan mahasiswa tersebut pertama kali?",
    optionTranslations: [
      "Menonton video testimoni peserta magang",
      "Meminta surat rekomendasi kepada dosen",
      "Melakukan prosedur pendaftaran asuransi",
      "Memeriksa nilai mata kuliah yang ditentukan",
    ],
    rationale: "Staf merekomendasikan menonton video (sudah dilakukan), lalu menyebutkan syarat: surat rekomendasi, asuransi, dan nilai mata kuliah \"Global\" minimal B. Mahasiswa mengatakan nilainya mungkin C (丙), dan perlu memeriksa. Staf mengatakan \"それを確かめることからですね\" (silakan cek itu dulu). Jadi langkah pertama yang harus dilakukan adalah memeriksa nilai mata kuliah yang ditentukan. Oleh karena itu, jawaban D benar.",
    points: [
      "就職支援センター (shūshoku shien sentā): pusat dukungan karir",
      "インターンシップ (intānshippu): magang",
      "推薦状 (suisenjō): surat rekomendasi",
      "保険 (hoken): asuransi",
      "科目 (kamoku): mata kuliah",
      "成績 (seiseki): nilai/rapor",
      "締切 (shimekiri): batas waktu",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q3 (order 992) answer B
  // ════════════════════════════════════════════════════════
  992: {
    transcript: [
      ["ナレーター", "旅行会社で女の人と課長が社員旅行の見積もりについて話しています。女の人はこの後まず何をしなければなりませんか。"],
      ["課長", "海山産業の社員旅行の見積もりを作成したので、ちょっと目を通していただけないでしょうか。"],
      ["女", "見積もりの合計金額は、まあだとかえ数千円かな。これで良さそうだね。"],
      ["課長", "でも、金額の提示が大雑把っていうか、情報不足というか、わかりにくいね。"],
      ["女", "どうおっしゃいますと？"],
      ["課長", "何にいくら掛かるかというところをもう少し細かく書かないと、先方が検討しようがないんじゃない。"],
      ["女", "はい。"],
      ["課長", "それからバスは2台ってなってるけど、確保できてる？"],
      ["女", "見積もりを出す以上は当日移動手段がなかったなんてわけには行かないから、バス会社の方からは可能との報告を受けております。"],
      ["課長", "そう、仮予約取れてるなら安心だね。あ、見積もりの有効期限抜けてるよ。"],
      ["女", "すみません。最終的に納品の決定をいただいてからと思っていましたが。"],
      ["課長", "そうか。じゃあ、さっきのことだけ直していて。"],
    ],
    translation: [
      ["Narator", "Di perusahaan travel, seorang wanita dan kepala seksi sedang membahas estimasi perjalanan karyawan. Apa yang harus dilakukan wanita tersebut pertama kali?"],
      ["Kepala Seksi", "Saya sudah membuat estimasi perjalanan karyawan Kaizan Sangyō. Tolong lihat sebentar."],
      ["Wanita", "Total estimasi sekitar sekian ribu yen ya? Sepertinya sudah baik."],
      ["Kepala Seksi", "Tapi penyajian angkanya terlalu kasar, kurang informasi, sulit dipahami."],
      ["Wanita", "Maksudnya?"],
      ["Kepala Seksi", "Berapa biaya untuk apa, itu harus ditulis lebih detail. Kalau tidak, pihak sana tidak bisa mempertimbangkan."],
      ["Wanita", "Baik."],
      ["Kepala Seksi", "Lalu, bus tertulis 2 unit, sudah diamankan?"],
      ["Wanita", "Karena sudah mengirim estimasi, tidak mungkin tidak ada transportasi. Pihak bus melaporkan bahwa bisa."],
      ["Kepala Seksi", "Oh, kalau sudah ada pemesanan sementara, tenang. Oh, masa berlaku estimasi belum ditulis."],
      ["Wanita", "Maaf. Saya pikir setelah ada keputusan pemesanan final."],
      ["Kepala Seksi", "Oh begitu. Ya sudah, perbaiki yang tadi saja."],
    ],
    questionTranslation: "Apa yang harus dilakukan wanita tersebut pertama kali?",
    optionTranslations: [
      "Meninjau ulang total estimasi biaya",
      "Menulis rincian biaya estimasi secara lebih detail",
      "Memastikan bus sudah diamankan",
      "Menulis masa berlaku dokumen estimasi",
    ],
    rationale: "Kepala seksi menyebutkan beberapa masalah: (1) rincian biaya kurang detail, (2) bus perlu dipastikan, (3) masa berlaku estimasi belum ditulis. Untuk bus, sudah aman (仮予約取れてる). Kepala seksi mengatakan \"さっきのことだけ直していて\" (perbaiki yang tadi saja), merujuk pada masalah pertama yang disebutkan: rincian biaya yang kurang detail. Masalah utama yang ditekankan adalah \"何にいくら掛かるかをもう少し細かく書く\". Oleh karena itu, jawaban B benar.",
    points: [
      "見積もり (mitsumori): estimasi/perkiraan biaya",
      "内訳 (uchiwake): rincian/uraian",
      "大雑把 (ōzaba): kasar/tidak detail",
      "先方 (senpō): pihak lawan/mitra",
      "確保する (kakuho suru): mengamankan",
      "有効期限 (yūkō kigen): masa berlaku",
      "仮予約 (kari yoyaku): pemesanan sementara",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q4 (order 993) answer A
  // ════════════════════════════════════════════════════════
  993: {
    transcript: [
      ["ナレーター", "会社で女の社員と課長が企画書について話しています。"],
      ["課長", "明日の会議の企画書見ていただけたでしょうか。"],
      ["女", "うん、分かりやすく出来上がってるね。"],
      ["課長", "ありがとうございます。ただ、実は製品の説明がちょっと弱いかなって気になってるんですけど。"],
      ["女", "うん、そうだね。でもまあこの部分は良いかな。でえっと、このページのグラフ、これずいぶん前のだね。"],
      ["課長", "あ、すみません。じゃあそのグラフは変えて。"],
      ["女", "あ、それから会議室のパソコンやマイクの準備ができてる？"],
      ["課長", "あそちらは大丈夫です。"],
    ],
    translation: [
      ["Narator", "Di kantor, seorang karyawan wanita dan kepala seksi sedang membahas dokumen proposal."],
      ["Kepala Seksi", "Apakah Anda sudah melihat proposal untuk rapat besok?"],
      ["Wanita", "Ya, sudah dibuat dengan jelas."],
      ["Kepala Seksi", "Terima kasih. Sebenarnya, saya merasa penjelasan produknya agak lemah."],
      ["Wanita", "Ya, memang. Tapi bagian itu sudah lumayan. Oh, grafik di halaman ini, ini data dari lama ya."],
      ["Kepala Seksi", "Oh, maaf. Kalau begitu grafiknya akan saya ganti."],
      ["Wanita", "Oh, selain itu, komputer dan mikrofon di ruang rapat sudah disiapkan?"],
      ["Kepala Seksi", "Oh, itu sudah aman."],
    ],
    questionTranslation: "Apa yang akan dilakukan kepala seksi setelah ini?",
    optionTranslations: [
      "Memperbaiki dokumen proposal",
      "Membuat dokumen untuk perjalanan dinas",
      "Membatalkan reservasi toko",
      "Mencari toko untuk jamuan makan",
    ],
    rationale: "Kepala seksi (課長) mengakui bahwa penjelasan produk dalam proposal kurang kuat. Atasan wanita juga menunjukkan grafik yang sudah usang. Kepala seksi memutuskan untuk mengganti grafik tersebut (そのグラフは変えて). Ini berarti kepala seksi akan MEMPERBAIKI DOKUMEN PROPOSAL. Oleh karena itu, jawaban A benar.",
    points: [
      "企画書 (kikakusho): dokumen proposal/perencanaan",
      "修正する (shūsei suru): memperbaiki",
      "グラフ (gurafu): grafik",
      "製品 (seihin): produk",
      "会議室 (kaigishitsu): ruang rapat",
      "パソコン (pasokon): komputer",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q5 (order 994) answer B
  // ════════════════════════════════════════════════════════
  994: {
    transcript: [
      ["ナレーター", "飲食店で店長と新しいアルバイトの人が話しています。"],
      ["店長", "研修期間が終わりましたが、どうでしたか。"],
      ["アルバイト", "はい、業務の流れはだいたい理解できました。"],
      ["店長", "そうですね。ただ、技術的なことよりも、うちの店の経営理念をスタッフ全員が理解していることが大切なんです。お客様に最高のサービスを提供するために。"],
      ["アルバイト", "はい、もう少し理念について学びたいです。"],
      ["店長", "じゃあ、研修期間をもう少し延長して、理念を中心に学んでいただけますか。"],
      ["アルバイト", "はい、お願いします。"],
    ],
    translation: [
      ["Narator", "Di restoran, manajer dan karyawan baru sedang berbicara."],
      ["Manajer", "Masa pelatihan sudah selesai, bagaimana?"],
      ["Karyawan", "Baik, alur kerja sudah saya pahami sebagian besar."],
      ["Manajer", "Baik. Tapi yang lebih penting dari hal teknis adalah semua staf memahami filosofi manajemen toko kami. Untuk memberikan layanan terbaik kepada pelanggan."],
      ["Karyawan", "Baik, saya ingin belajar lebih banyak tentang filosofi tersebut."],
      ["Manajer", "Kalau begitu, mohon perpanjang masa pelatihan sedikit dan pelajari filosofi sebagai fokus utama."],
      ["Karyawan", "Baik, mohon bimbingannya."],
    ],
    questionTranslation: "Apa yang akan mereka lakukan selanjutnya?",
    optionTranslations: [
      "Memperpanjang masa pelatihan",
      "Mempelajari filosofi manajemen toko",
      "Menaikkan upah per jam",
      "Mengevaluasi tingkat keterampilan dalam pekerjaan",
    ],
    rationale: "Manajer mengatakan bahwa yang lebih penting dari keterampilan teknis adalah pemahaman terhadap filosofi manajemen toko (経営理念). Karyawan setuju untuk mempelajarinya lebih lanjut. Meskipun masa pelatihan juga diperpanjang, tujuan utamanya adalah MEMPELAJARI FILOSOFI MANAJEMEN. Jawaban A (memperpanjang pelatihan) adalah CARA, bukan TUJUAN. Jawaban B adalah tujuan utamanya. Oleh karena itu, jawaban B benar.",
    points: [
      "研修期間 (kenshū kikan): masa pelatihan",
      "経営理念 (keiei rinen): filosofi manajemen",
      "アルバイト (arubaito): pekerja paruh waktu",
      "業務 (gyōmu): pekerjaan/tugas",
      "サービス (sābisu): layanan",
      "提供する (teikyō suru): menyediakan/memberikan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q6 (order 995) answer B
  // ════════════════════════════════════════════════════════
  995: {
    transcript: [
      ["ナレーター", "新聞の編集について男の人と女の人が話しています。"],
      ["女", "最近、新聞の政策に関する記事が読みにくいって読者から feedback が来てるんだけど。"],
      ["男", "うん、文字だけで説明すると、複雑な政策は理解しづらいよね。"],
      ["女", "そうなんだ。그래서、政策関連の記事には、図やグラフを用いて視覚的にわかりやすくする工夫をしようと思うんだけど。"],
      ["男", "なるほど、それはいいね。数字の比較なんかもグラフにすると一目瞭然だもんね。"],
      ["女", "うん、投書欄の設置とかイベント記事の増加も考えたけど、まずは読みやすさを改善することが優先だと思って。"],
    ],
    translation: [
      ["Narator", "Tentang penyuntingan koran, seorang pria dan wanita sedang berbicara."],
      ["Wanita", "Akhir-akhir ini, ada umpan balik dari pembaca bahwa artikel kebijakan sulit dipahami."],
      ["Pria", "Ya, kalau hanya dijelaskan dengan teks, kebijakan yang kompleks memang sulit dipahami."],
      ["Wanita", "Oleh karena itu, untuk artikel terkait kebijakan, saya berpikir untuk menggunakan diagram dan grafik agar lebih mudah dipahami secara visual."],
      ["Pria", "Oh, itu bagus ya. Perbandingan angka juga kalau pakai grafik jadi sekali lihat langsung jelas."],
      ["Wanita", "Ya, saya juga berpikir untuk menambah kolom surat pembaca dan artikel event, tapi yang prioritas adalah meningkatkan kemudahan membaca."],
    ],
    questionTranslation: "Apa yang akan mereka lakukan untuk meningkatkan kualitas koran?",
    optionTranslations: [
      "Menambah kolom surat pembaca",
      "Menggunakan diagram dalam artikel terkait kebijakan",
      "Menambah artikel informasi event",
      "Menambah artikel terkait pengasuhan anak",
    ],
    rationale: "Wanita mengatakan bahwa pembaca mengeluhkan artikel kebijakan sulit dipahami. Solusi yang dipilih adalah menggunakan diagram dan grafik (図やグラフを用いる) dalam artikel kebijakan agar lebih mudah dipahami secara visual. Meskipun ada ide lain (kolom surat pembaca, artikel event), yang diprioritaskan adalah meningkatkan keterbacaan artikel kebijakan. Oleh karena itu, jawaban B benar.",
    points: [
      "新聞 (shinbun): koran",
      "編集 (henshū): penyuntingan",
      "政策 (seisaku): kebijakan",
      "記事 (kiji): artikel",
      "図 (zu): diagram/gambar",
      "グラフ (gurafu): grafik",
      "一目瞭然 (ichimoku ryōzen): sekali lihat langsung jelas",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q1 (order 996) answer B
  // ════════════════════════════════════════════════════════
  996: {
    transcript: [
      ["ナレーター", "テレビでレポーターが陶器職人にインタビューをしています。職人は、この地域で作られるなべが特に人気なのは、どうしてだと言っていますか。"],
      ["レポーター", "今日は、当時の陶器を作っている職人の青木さんにお話を伺います。"],
      ["青木", "ご存知のように、当時の陶器の特徴は丈夫なことです。元々、この地域で取れる土は、粘性が弱くて、なべには向いてないんですが、海外から輸入した原料を加えることで、非常に粘性の高いなべを作り出すことに成功したんです。"],
      ["レポーター", "なるほど。丈夫さん、長く使えるとご愛好いただいてますね。"],
      ["青木", "はい。ただ、ここ最近は、海外からの製品に押されて。安くて見た目が華やかな製品というのは、やはり人気ですから。"],
      ["レポーター", "そうですよね。"],
      ["青木", "強みをつけるためにも、今後は、揚げ物や蒸し焼きといった色々な調理に使えるよう、機能性を高めるなどの、より一層の工夫が必要だと考えています。"],
    ],
    translation: [
      ["Narator", "Di televisi, reporter sedang mewawancarai pengrajin tembikar. Menurut pengrajin, mengapa panci yang dibuat di daerah ini sangat populer?"],
      ["Reporter", "Hari ini, kami berbicara dengan Aoki-san, pengrajin tembikar tradisional."],
      ["Aoki", "Seperti yang Anda ketahui, ciri khas tembikar tradisional adalah ketahanannya. Awalnya, tanah di daerah ini memiliki viskositas rendah dan tidak cocok untuk panci. Tapi dengan menambahkan bahan yang diimpor dari luar negeri, kami berhasil membuat panci dengan viskositas sangat tinggi."],
      ["Reporter", "Oh, jadi karena kuat dan tahan lama ya."],
      ["Aoki", "Ya. Tapi akhir-akhir ini, produk dari luar negeri lebih diminati. Produk yang murah dan tampilannya menarik memang populer."],
      ["Reporter", "Memang begitu."],
      ["Aoki", "Untuk memperkuat daya saing, kami perlu lebih berinovasi, misalnya meningkatkan fungsionalitas agar bisa digunakan untuk berbagai jenis masakan seperti menggoreng dan memanggang."],
    ],
    questionTranslation: "Menurut pengrajin tembikar, mengapa panci buatan daerah ini sangat populer?",
    optionTranslations: [
      "Karena masakan tidak mudah dingin",
      "Karena kuat dan tahan lama",
      "Karena murah dan tampilannya indah",
      "Karena bisa digunakan untuk berbagai jenis masakan",
    ],
    rationale: "青木さん menjelaskan bahwa ciri khas tembikar tradisional (当時の陶器) adalah KETAHANANNYA (丈夫). Meskipun tanah lokal memiliki kelemahan (粘性が弱い), dengan menambahkan bahan impor, mereka berhasil membuat panci yang sangat kuat. Responden juga mengatakan \"長く使える\" (tahan lama). Popularitasnya berasal dari ketangguhan dan daya tahan produk. Oleh karena itu, jawaban B benar.",
    points: [
      "陶器 (tōki): tembikar/keramik",
      "職人 (shokunin): pengrajin",
      "丈夫 (jōbu): kuat/tahan lama",
      "粘性 (nensei): kekenyalan/viskositas",
      "輸入する (yunyū suru): mengimpor",
      "原料 (genryō): bahan baku",
      "愛好 (aikō): kegemaran/kesukaan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q2 (order 997) answer D
  // ════════════════════════════════════════════════════════
  997: {
    transcript: [
      ["ナレーター", "会社で男の人と女の人が話しています。男の人は、新しい部署の人材募集に応募するに当たり、何が心配だと言っていますか。"],
      ["男", "今後、うちの会社、商品開発の新しい部署の立ち上げで、他の部署から広く人材を募集することになったんだ。いつか開発の仕事やってみたいと思ってたから、応募してみようと思って。"],
      ["女", "そうなんだ。勇気を出して受けてみたら？"],
      ["男", "うん、心配なんだよな。開発の仕事は人気ありそうだから、競争率高いだろうね。"],
      ["女", "そういうんじゃなくて？"],
      ["男", "僕は開発の仕事の経験もないし、すごい自信があるわけでもないから、落ちたとしても、まあ仕方ないというか、そんなに気にはしないんだけど。落ちた時、今の部署でこれまでと同じように過ごせるかなって。だって、新しい部署を希望するってことは、今の部署に不満があるってとらえられる可能性があるだろう？"],
      ["女", "うん、でもそれ、ちょっと考えすぎじゃない？"],
    ],
    translation: [
      ["Narator", "Di kantor, seorang pria dan wanita sedang berbicara. Apa yang dikhawatirkan pria saat melamar ke divisi baru?"],
      ["Pria", "Ke depan, perusahaan kita akan membentuk divisi baru pengembangan produk dan membuka rekrutmen dari semua divisi. Aku sudah lama ingin mencoba pekerjaan pengembangan, jadi mau melamar."],
      ["Wanita", "Oh begitu. Ayo coba saja, beranikan diri!"],
      ["Pria", "Ya, tapi khawatir. Pekerjaan pengembangan pasti populer, persaingannya ketat."],
      ["Wanita", "Bukan itu yang kamu khawatirkan?"],
      ["Pria", "Aku tidak punya pengalaman pengembangan dan tidak terlalu percaya diri. Kalau tidak diterima, ya sudah, aku tidak terlalu memikirkannya. Tapi yang aku khawatirkan adalah apakah aku bisa bekerja seperti biasa di divisi saat ini setelah ditolak. Karena berharap masuk divisi baru bisa diartikan aku tidak puas dengan divisi saat ini."],
      ["Wanita", "Ya, tapi itu berlebihan bukan?"],
    ],
    questionTranslation: "Apa yang dikhawatirkan pria saat melamar ke divisi baru?",
    optionTranslations: [
      "Atasan tidak senang dengan lamarannya",
      "Kemungkinan diterima di divisi baru rendah",
      "Tidak punya pengalaman kerja pengembangan produk",
      "Jika tidak diterima, akan sulit bertahan di divisi saat ini",
    ],
    rationale: "Pria menjelaskan bahwa kekhawatirannya BUKAN persaingan ketat atau kurang pengalaman. Yang dia khawatirkan adalah jika ditolak, hubungannya dengan rekan di divisi saat ini akan memburuk karena mereka mungkin mengira dia tidak puas dengan divisi saat ini (今の部署に不満があるととらえられる). Ini membuatnya sulit \"bertahan\" di divisi saat ini. Oleh karena itu, jawaban D benar.",
    points: [
      "部署 (busho): divisi/bagian",
      "人材募集 (jinzai boshū): rekrutmen SDM",
      "応募する (ōbo suru): melamar",
      "競争率 (kyōsōritsu): tingkat persaingan",
      "不満 (fuman): ketidakpuasan",
      "とらえられる (toraeraru): diinterpretasikan/dipahami",
      "いづらくなる (izuruku naru): menjadi sulit/terganggu",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q3 (order 998) answer D
  // ════════════════════════════════════════════════════════
  998: {
    transcript: [
      ["ナレーター", "テレビでアナウンサーが男の人に、小学生の時の不登校の経験について、インタビューしています。男の人が学校に行けるようになったきっかけは、何ですか。"],
      ["アナウンサー", "最近、夏休みの後で学校に行けずにそのまま不登校になってしまう子どもが増えております。今日は小学校教師の佐藤先生にお話を伺います。実は先生ご自身が小学生の時に不登校であったと。"],
      ["佐藤", "はい。5年生の時、夏休みが残り一週間なのに宿題が全然終わってなくて。せっかくのに急にやる気がなくなって、学校に行くきっかけがなくなってしまったんです。"],
      ["アナウンサー", "親は学校で何かあったんじゃないかって心配させようとしたんですが？"],
      ["佐藤", "いえ、別にそういうことじゃないんです。友達もうちに迎えに来てくれましたし、先生も熱心な方で何度も話をしに来てくれました。今でも感謝の気持ちでいっぱいです。"],
      ["アナウンサー", "不登校には至りませんでしたけどね。"],
      ["佐藤", "そんな時、市の子ども支援センターで小学生の頃、不登校だった大学生と出会って、自分の気持ちを打ち明けたら理解してもらえて。何度か話していて、6年生から学校に戻ることができました。"],
    ],
    translation: [
      ["Narator", "Di televisi, pembawa acara mewawancarai seorang pria tentang pengalaman bolos sekolah saat SD. Apa yang menjadi titik balik pria tersebut bisa kembali ke sekolah?"],
      ["Pembawa Acara", "Akhir-akhir ini, anak yang tidak bisa masuk sekolah setelah liburan musim panas dan menjadi bolos meningkat. Hari ini kami berbicara dengan Guru Satō yang merupakan guru SD. Ternyata beliau sendiri pernah bolos saat SD."],
      ["Satō", "Ya. Saat kelas 5, tinggal seminggu sebelum liburan musim panas berakhir tapi PR belum selesai sama sekali. Tiba-tiba keinginan hilang dan tidak ada motivasi untuk ke sekolah."],
      ["Pembawa Acara", "Orang tua khawatir ada sesuatu di sekolah?"],
      ["Satō", "Tidak, bukan begitu. Teman-teman datang menjemput ke rumah, guru juga orang yang rajin datang berbicara berkali-kali. Sampai sekarang saya sangat bersyukur."],
      ["Pembawa Acara", "Tidak sampai berlarut-larut ya."],
      ["Satō", "Saat itu, di pusat dukungan anak kota, saya bertemu dengan mahasiswa yang juga pernah bolos saat SD. Saya mengungkapkan perasaan saya dan dipahami. Setelah beberapa kali bicara, saya bisa kembali ke sekolah dari kelas 6."],
    ],
    questionTranslation: "Apa yang menjadi titik balik pria tersebut bisa kembali ke sekolah?",
    optionTranslations: [
      "Pindah ke sekolah lain",
      "Teman datang menjemput",
      "Guru memberikan konsultasi",
      "Bisa berbicara dengan orang yang memiliki pengalaman serupa",
    ],
    rationale: "Meskipun teman datang menjemput dan guru berbicara berkali-kali, yang menjadi TITIK BALIK adalah bertemu dengan mahasiswa yang juga pernah mengalami bolos sekolah (不登校だった大学生) di pusat dukungan anak. Dengan berbicara kepada orang yang memiliki pengalaman serupa, ia merasa dipahami dan akhirnya bisa kembali ke sekolah. Kata kunci \"出会って、自分の気持ちを打ち明けたら理解してもらえて\" menunjukkan ini adalah momen krusial. Oleh karena itu, jawaban D benar.",
    points: [
      "不登校 (futōkō): bolos sekolah/tidak masuk sekolah",
      "きっかけ (kikkake): pemicu/titik balik",
      "支援センター (shien sentā): pusat dukungan",
      "打ち明ける (uchiakeru): mengungkapkan",
      "理解する (rikai suru): memahami",
      "熱心な (nesshin na): rajin/sungguh-sungguh",
      "宿題 (shukudai): PR/tugas rumah",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q4 (order 999) answer C
  // ════════════════════════════════════════════════════════
  999: {
    transcript: [
      ["ナレーター", "大学で教授がロボットについて講義をしています。"],
      ["教授", "ロボットという言葉はチェコの作家カレル・チャペックが1920年に使い始めました。ロボットの定義については諸説ありますが、今日の講義で最もお伝えしたいのは、ロボットの社会的使命についてです。ロボットは単なる道具ではなく、社会の中で人々の暮らしを支える存在として設計されるべきです。世界初のロボットの誕生や情報処理の技術も重要ですが、まずロボットが社会で果たすべき役割を理解することが大切です。"],
    ],
    translation: [
      ["Narator", "Di universitas, seorang profesor sedang memberikan kuliah tentang robot."],
      ["Profesor", "Kata \"robot\" pertama kali digunakan oleh penulis Ceko Karel Čapek pada tahun 1920. Tentang definisi robot ada berbagai pendapat, tapi yang paling ingin saya sampaikan dalam kuliah hari ini adalah tentang MISI SOSIAL ROBOT. Robot bukan sekadar alat, melainkan harus dirancang sebagai entitas yang mendukung kehidupan masyarakat. Kelahiran robot pertama di dunia dan teknologi pemrosesan informasi juga penting, tapi yang terpenting adalah memahami peran yang harus dimainkan robot dalam masyarakat."],
    ],
    questionTranslation: "Apa yang paling ingin disampaikan profesor dalam kuliah ini?",
    optionTranslations: [
      "Kelahiran robot pertama di dunia",
      "Definisi robot",
      "Misi sosial robot",
      "Teknologi informasi yang diperlukan untuk membuat robot",
    ],
    rationale: "Profesor menyebutkan beberapa topik: definisi robot, kelahiran robot pertama, teknologi informasi. Namun, dia menekankan dengan \"最もお伝えしたいのは\" (yang paling ingin disampaikan) adalah MISI SOSIAL ROBOT (ロボットの社会的使命). Robot harus dirancang sebagai pendukung kehidupan masyarakat, bukan sekadar alat. Oleh karena itu, jawaban C benar.",
    points: [
      "ロボット (robotto): robot",
      "定義 (teigi): definisi",
      "社会的使命 (shakaiteki shimei): misi sosial",
      "道具 (dōgu): alat",
      "設計する (sekkei suru): merancang",
      "果たすべき役割 (hatasubeki yakuwari): peran yang harus dimainkan",
      "情報処理 (jōhō shori): pemrosesan informasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q5 (order 1000) answer D
  // ════════════════════════════════════════════════════════
  1000: {
    transcript: [
      ["ナレーター", "ラジオである考古学者が遺跡の発見について話しています。"],
      ["考古学者", "今回の発見で特筆すべきは、食料として作物を育てていたことがわかったことです。この遺跡は集落の跡として国内最古のものではありませんし、国内の遺跡の中で規模が最も大きいわけでもありません。また、高度な技術で作られた道具が見つかったわけでもないんです。しかし、作物を栽培していた痕跡が見つかったことで、この地域の農業の歴史が大きく書き換えられることになりました。"],
    ],
    translation: [
      ["Narator", "Di radio, seorang arkeolog sedang berbicara tentang penemuan situs."],
      ["Arkeolog", "Yang patut dicatat dari penemuan kali ini adalah ditemukannya bukti bahwa mereka menanam tanaman sebagai bahan makanan. Situs ini bukan yang tertua sebagai permukiman, bukan yang terbesar, dan juga tidak ditemukan alat yang dibuat dengan teknologi tinggi. Namun, dengan ditemukannya jejak budidaya tanaman, sejarah pertanian di daerah ini ditulis ulang secara besar-besaran."],
    ],
    questionTranslation: "Apa yang istimewa dari penemuan situs ini?",
    optionTranslations: [
      "Sebagai permukiman, ini adalah yang tertua di dalam negeri",
      "Di antara situs dalam negeri, ini yang paling besar",
      "Ditemukan alat yang dibuat dengan teknologi tinggi",
      "Ditemukan bukti bahwa mereka menanam tanaman sebagai bahan makanan",
    ],
    rationale: "Arkeolog menjelaskan bahwa situs ini BUKAN yang tertua, BUKAN yang terbesar, dan TIDAK ditemukan alat berteknologi tinggi. Yang ISTIMEWA (特筆すべき) adalah ditemukannya bukti bahwa mereka MENANAM TANAMAN SEBAGAI BAHAN MAKANAN (食料として作物を育てていた). Penemuan ini menulis ulang sejarah pertanian di daerah tersebut. Oleh karena itu, jawaban D benar.",
    points: [
      "遺跡 (iseki): situs/peninggalan",
      "考古学者 (kōkogakusha): arkeolog",
      "発見 (hakken): penemuan",
      "作物 (sakumotsu): tanaman/pertanian",
      "栽培する (saibai suru): menanam/membudidayakan",
      "痕跡 (konseki): jejak/bukti",
      "特筆すべき (tokuhitsu subeki): yang patut dicatat/istimewa",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q6 (order 1001) answer A
  // ════════════════════════════════════════════════════════
  1001: {
    transcript: [
      ["ナレーター", "大学の授業で先生が地域のまちづくりについて話しています。"],
      ["先生", "まちづくりにおいて、住民が交流できる施設を作ることや、災害時の避難場所を確保することも大切です。また、防犯のために街灯の数を増やすことも重要ですね。しかし、何よりも優先すべきは、安全性を確保した通学路を作ることです。子どもたちが安全に学校に通える環境がないと、家族が安心して住めません。通学路の安全が確保されて初めて、他のまちづくりの取り組みも意味を持つのです。"],
    ],
    translation: [
      ["Narator", "Di kelas universitas, seorang dosen sedang membahas tentang pembangunan kota."],
      ["Dosen", "Dalam pembangunan kota, membangun fasilitas interaksi warga dan mengamankan tempat evakuasi bencana juga penting. Menambah lampu jalan untuk pencegahan kejahatan juga penting. Namun, yang harus diprioritaskan di atas segalanya adalah mewujudkan rute ke sekolah yang aman. Tanpa lingkungan di mana anak-anak bisa pergi ke sekolah dengan aman, keluarga tidak bisa tinggal dengan tenang. Baru setelah keamanan rute sekolah terjamin, inisiatif pembangunan kota lainnya memiliki makna."],
    ],
    questionTranslation: "Menurut dosen, apa yang paling diprioritaskan dalam pembangunan kota?",
    optionTranslations: [
      "Mewujudkan rute ke sekolah yang aman",
      "Menambah jumlah lampu jalan untuk pencegahan kejahatan",
      "Membangun fasilitas warga untuk berinteraksi",
      "Membuat tempat perlindungan saat bencana",
    ],
    rationale: "Dosen menyebutkan beberapa hal penting: fasilitas interaksi warga, tempat evakuasi bencana, lampu jalan. Namun, yang PALING DIUTAMAKAN (何よりも優先すべき) adalah MEWUJUDKAN RUTE KE SEKOLAH YANG AMAN (安全性を確保した通学路). Tanpa rute sekolah yang aman, keluarga tidak bisa tinggal dengan tenang, dan inisiatif lain kehilangan makna. Oleh karena itu, jawaban A benar.",
    points: [
      "まちづくり (machizukuri): pembangunan kota",
      "通学路 (tsūgakuro): rute ke sekolah",
      "安全性 (anzen-sei): keamanan",
      "避難場所 (hinan basho): tempat evakuasi",
      "防犯 (bōhan): pencegahan kejahatan",
      "街灯 (gaitō): lampu jalan",
      "優先する (yūsen suru): memprioritaskan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q7 (order 1002) answer B
  // ════════════════════════════════════════════════════════
  1002: {
    transcript: [
      ["ナレーター", "ラジオである評論家が先日の知事選挙について話しています。"],
      ["評論家", "先日の知事選挙の投票率が過去最低を記録しました。その理由について考えてみます。政治に関心をもたない人が増えたという意見もありますが、私はそれだけが理由ではないと思います。候補者間の主張の違いが不明確だったことが最大の原因ではないでしょうか。有権者が候補者の違いを理解できなかったから、投票する意味を見出せなかったのです。現職の知事の勝利が確実だったというわけでもありませんし、年末で忙しいという理由でもないでしょう。"],
    ],
    translation: [
      ["Narator", "Di radio, seorang komentator sedang membahas pemilihan gubernur baru-baru ini."],
      ["Komentator", "Tingkat pemungutan suara pemilihan gubernur baru-baru ini mencatat rekor terendah. Mari kita pikirkan alasannya. Ada pendapat bahwa semakin banyak orang yang tidak tertarik pada politik, tapi menurut saya itu bukan satu-satunya alasan. Alasan terbesarnya adalah karena perbedaan klaim antar kandidat tidak jelas, bukan? Karena pemilih tidak bisa membedakan kandidat, mereka tidak menemukan arti dalam memilih. Bukan berarti kemenangan gubernur petahana sudah pasti, dan juga bukan karena kesibukan akhir tahun."],
    ],
    questionTranslation: "Menurut komentator, apa alasan utama rendahnya tingkat pemungutan suara dalam pemilihan gubernur?",
    optionTranslations: [
      "Karena semakin banyak orang yang tidak peduli politik",
      "Karena perbedaan klaim antar kandidat tidak jelas",
      "Karena kemenangan gubernur petahana sudah pasti",
      "Karena musim pemungutan suara bertepatan akhir tahun dan banyak yang sibuk",
    ],
    rationale: "Komentator mengatakan bahwa meskipun ada pendapat bahwa orang semakin tidak peduli politik, itu bukan satu-satunya alasan. Alasan TERBESAR (最大の原因) adalah PERBEDAAN KLAIM ANTAR KANDIDAT YANG TIDAK JELAS (候補者間の主張の違いが不明確). Pemilih tidak bisa membedakan kandidat sehingga tidak melihat arti dalam memilih. Komentator juga menepis alasan lain (kemenangan pasti, kesibukan akhir tahun). Oleh karena itu, jawaban B benar.",
    points: [
      "知事選挙 (chiji senkyo): pemilihan gubernur",
      "投票率 (tōhyōritsu): tingkat pemungutan suara",
      "候補者 (kōhosha): kandidat",
      "主張 (shuchō): klaim/pendirian",
      "不明確 (fumeikaku): tidak jelas",
      "有権者 (yūkensha): pemilih",
      "現職 (genshoku): petahana",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q1 (order 1003) answer B
  // ════════════════════════════════════════════════════════
  1003: {
    transcript: [
      ["ナレーター", "男の人と女の人が話しています。男の人はどこに行くことにしましたか。"],
      ["女", "このまま、マッサージのお店を探してたよね。パソコンの使いすぎなのか、肩の痛みに悩まされていて、会社から近いところがいいんだけど。"],
      ["男", "そうだね。6時に会社を出れば、7時までに行けるところがいいんだけど。それで、口コミの感想が分かってると安心できるいいな。あと、できれば料金はあまり高くない方が。"],
      ["女", "そうですか。会社から10分のところに、スッキリという店があります。以前、口コミを見ましたが、料金も手頃ですし、元スポーツトレーナーが理論に基づいてやっています。腕も確かです。ただ、店は6時半までなので、紹介した方がいいかもしれません。"],
      ["男", "中山さんが言ってたところなら安心だな。"],
      ["女", "それから、私の友人が口コミをしていた、さわやか堂という店も昔からの店でいいみたいです。これを応援してもらう時、ちょっと痛いらしいんですが、肩が直ったそうですよ。ここは9時までで会社からは5分です。そうはより若干高いそうですけど。"],
      ["男", "うーん。そういえば、会社から数分のところに、山川クリニックって病院がありますよね。"],
      ["女", "ああ、病院は健康保険が適用されるかもしれないから、治療費は安くすむんじゃないですか。私が6時に帰る時はまだやってますよ。"],
      ["男", "そうか。あと、会社から20分かかりますが、太陽という店があります。リラックスできるとネットで評判がいいんです。整体的なトリートメント床もあって、人気みたいですよ。時間は8時までです。"],
      ["女", "やっぱり口コミの感想がわかってる方がいいな。会社から近くて、6時後にすれば確実に通えることを優先するか。利用金のことはこの際置いといて。"],
      ["男", "ありがとうございます。"],
    ],
    translation: [
      ["Narator", "Seorang pria dan wanita sedang berbicara. Pria memutuskan untuk pergi ke mana?"],
      ["Wanita", "Kita sedang mencari toko pijat, kan? Karena terlalu banyak pakai komputer, aku mengalami sakit bahu. Aku ingin yang dekat dari kantor."],
      ["Pria", "Ya. Kalau keluar kantor jam 6, aku ingin yang bisa sampai sebelum jam 7. Kalau ada ulasan yang bagus, lebih tenang. Kalau bisa, harganya tidak terlalu mahal."],
      ["Wanita", "Baik. Ada toko bernama Sappiri,10 menit dari kantor. Dulu saya baca ulasannya, harganya terjangkau, dikerjakan oleh mantan pelatih olahraga berdasarkan teori. Keahliannya terpercaya. Tapi tokonya tutup jam 6:30, jadi mungkin perlu pergi lebih awal."],
      ["Pria", "Kalau tempat yang dibilang Nakayama-san, tenang."],
      ["Wanita", "Lalu, toko yang direview teman saya, Sawakadō, juga toko lama yang bagus. Saat dipijat, katanya agak sakit, tapi bahunya sembuh. Buka sampai jam 9, hanya 5 menit dari kantor. Harganya sedikit lebih mahal."],
      ["Pria", "Hmm. Oh iya, beberapa menit dari kantor ada Rumah Sakit Yamakawa."],
      ["Wanita", "Oh, rumah sakit mungkin bisa pakai asuransi kesehatan, jadi biaya pengobatan lebih murah. Jam 6 saat saya pulang masih buka."],
      ["Pria", "Ya. Lalu,20 menit dari kantor ada toko bernama Taiyō. Ulasan di internet bilang tempatnya rileks. Ada treatment ala kiropraktik, populer. Buka sampai jam 8."],
      ["Wanita", "Lebih baik yang ada ulasan ya. Prioritas: dekat kantor dan bisa dikunjungi setelah jam 6. Soal biaya, nomor dua."],
      ["Pria", "Terima kasih."],
    ],
    questionTranslation: "Pria memutuskan untuk pergi ke mana?",
    optionTranslations: [
      "Toko 1: Sappiri (スッキリ)",
      "Toko 2: Sawakadō (さわやか堂)",
      "Klinik Yamakawa (山川クリニック)",
      "Toko 4: Taiyō (太陽)",
    ],
    rationale: "Pria menyebutkan preferensi: (1) ada ulasan yang bagus, (2) dekat dari kantor, (3) bisa dikunjungi setelah jam 6, (4) harga terjangkau. Dia mengatakan \"口コミの感想がわかってる方がいいな\" (lebih baik yang ada ulasan). Toko Sawakadō (toko 2) direview oleh teman dekat wanita, buka sampai jam 9 (bisa setelah jam 6), hanya 5 menit dari kantor (sangat dekat). Sappiri tutup jam 6:30 (mepet), klinik tidak ada ulasan langsung, Taiyō butuh 20 menit. Keputusan akhir: \"口コミの感想がわかってる方、会社から近くて、6時後に通えることを優先\" → Toko 2. Oleh karena itu, jawaban B benar.",
    points: [
      "マッサージ (massāji): pijat",
      "口コミ (kuchikomi): ulasan dari mulut ke mulut",
      "肩 (kata): bahu",
      "手頃 (tegoro): terjangkau",
      "スポーツトレーナー (supōtsu torēnā): pelatih olahraga",
      "健康保険 (kenkō hoken): asuransi kesehatan",
      "整体 (seitai): kiropraktik",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q2 (order 1004) answer B
  // ════════════════════════════════════════════════════════
  1004: {
    transcript: [
      ["ナレーター", "食品の会社で上司と社員2人が話しています。売り上げを伸ばすために、何をすることにしましたか。"],
      ["上司", "3年前に発売したトリニックの冷凍揚げ物、売り上げが横ばいだからなんとかしたいんだ。何かいい案ないかな。"],
      ["社員1", "そうですね。発売当初はテレビコマーシャルのおかげで一気に人気出ましたよね。またやってみるという手もあるでしょう。"],
      ["上司", "そうだな。人気の俳優やタレントを起用して、みんなに知ってもらえるし、効果は絶対あるだろうな。ただ、うちぐらいの規模じゃ、新製品でもないのに大規模な効果は高くついて難しいんじゃないですか。"],
      ["社員2", "コンテストを開催するのはどうですか。うちの製品を使ったアレンジのレシピを一般の方から募集して、結果をホームページとかに乗せるんです。すでに味付けしてある商品ですから、いろんなアレンジにも対応できることをアピールできますし、テレビコマーシャルに比べたら経費もグッドを採られると思います。"],
      ["上司", "なるほどね。"],
      ["社員2", "それより僕はこの際商品自体を改善するべきだと思います。味付けは発売当時と同じままですよね。健康志向のお客様も年齢層も増えていますし、塩分量や調味料の配合を見直してみたらいかがですか。"],
      ["上司", "今の味付けになれているお客様も多いと思うけど。"],
      ["社員2", "じゃあ、味のバリエーションを増やすのはどうですか。今は一種類の味ですし。"],
      ["上司", "そうだな。やってみる価値はあると思うけど、真ん中にリスクを伴うからな。やっぱりコストを抑えて、料理の幅の広さを知ってもらう方法が良さそうだな。それで進めよう。"],
    ],
    translation: [
      ["Narator", "Di perusahaan makanan, atasan dan dua karyawan sedang berbicara. Apa yang akan mereka lakukan untuk meningkatkan penjualan?"],
      ["Atasan", "Produk beku gorengan Trinic yang dirilis 3 tahun lalu, penjualannya datar. Aku ingin melakukan sesuatu. Ada ide bagus?"],
      ["Karyawan 1", "Saat pertama rilis berkat TV CM langsung populer. Bisa dicoba lagi."],
      ["Atasan", "Ya, menggunakan aktor/talent terkenal pasti efektif. Tapi skala kita, bukan produk baru, biayanya besar dan sulit."],
      ["Karyawan 2", "Bagaimana mengadakan kontes? Kita minta resep kreasi menggunakan produk kita dari masyarakat, lalu tampilkan di homepage. Karena produk sudah dibumbui, bisa menunjukkan fleksibilitas, dan biayanya lebih murah dari TV CM."],
      ["Atasan", "Oh, menarik."],
      ["Karyawan 2", "Lebih dari itu, saya pikir kita harus memperbaiki produk itu sendiri. Rasanya sama sejak rilis. Pelanggan yang peduli kesehatan dan lapisan usia bertambah, bagaimana kalau meninjau kandungan garam dan bumbu?"],
      ["Atasan", "Tapi banyak pelanggan yang sudah terbiasa dengan rasa saat ini."],
      ["Karyawan 2", "Kalau begitu, tambah variasi rasa? Sekarang kan hanya satu rasa."],
      ["Atasan", "Ya, layak dicoba tapi ada risiko. Lebih baik cara yang menekan biaya dan memperkenalkan fleksibilitas masakan. Ayo lanjutkan."],
    ],
    questionTranslation: "Apa yang akan mereka lakukan untuk meningkatkan penjualan?",
    optionTranslations: [
      "Opsi 1: Menayangkan TV komersial",
      "Opsi 2: Mengadakan kontes resep menggunakan produk",
      "Opsi 3: Mengembangkan robot baru",
      "Opsi 4: Menambah varian rasa produk",
    ],
    rationale: "Tiga opsi dibahas: (1) TV CM — efektif tapi mahal untuk skala mereka, (2) kontes resep — murah, menunjukkan fleksibilitas produk, (3) perbaikan produk/tambah rasa — berisiko. Atasan memutuskan: \"コストを抑えて料理の幅の広さを知ってもらう方法\" (cara yang menekan biaya dan memperkenalkan fleksibilitas masakan). Ini merujuk pada KONTES RESEP (opsi 2). Atasan mengatakan \"それで進めよう\" (ayo lanjutkan). Oleh karena itu, jawaban B benar.",
    points: [
      "売り上げが横ばい (uriage ga yokobai): penjualan datar",
      "コマーシャル (komāsharu): iklan",
      "起用する (kiyō suru): menggunakan/mengangkat",
      "コンテスト (kontesuto): kontes",
      "レシピ (reshipi): resep",
      "募集する (boshū suru): merekrut/membuka pendaftaran",
      "コストを抑える (kosuto o osaeru): menekan biaya",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q3 (order 1005) answer A
  // ════════════════════════════════════════════════════════
  1005: {
    transcript: [
      ["ナレーター", "男の人と女が休みの日に美術館に行くことについて話しています。"],
      ["男", "今度の休み、美術館に行かない？"],
      ["女", "いいね。何か面白い展覧会やってる？"],
      ["男", "うん、いくつかあるよ。富田美術館では impressionist の展覧会をやってて、結構評判がいいらしい。アーク美術館では現代アートの展覧会。秋山美術館は日本画の展覧会で、ポニー美術館は写真の展覧会だよ。"],
      ["女", "へえ、私は impressionist が好きだから、富田美術館がいいな。"],
      ["男", "じゃあ、富田美術館にしよう。"],
    ],
    translation: [
      ["Narator", "Seorang pria dan wanita sedang berbicara tentang pergi ke museum di hari libur."],
      ["Pria", "Liburan nanti, mau ke museum?"],
      ["Wanita", "Bagus. Ada pameran menarik?"],
      ["Pria", "Ya, ada beberapa. Di Museum Tomita ada pameran impresionis, katanya bagus. Museum Ark ada pameran seni kontemporer. Museum Akiyama ada pameran lukisan Jepang, dan Museum Pony ada pameran fotografi."],
      ["Wanita", "Oh, aku suka impresionis, jadi Museum Tomita saja."],
      ["Pria", "Kalau begitu, ayo ke Museum Tomita."],
    ],
    questionTranslation: "Museum mana yang akan mereka kunjungi?",
    optionTranslations: [
      "Museum Tomita (富田美術館)",
      "Museum Ark (アーク美術館)",
      "Museum Akiyama (秋山美術館)",
      "Museum Pony (ポニー美術館)",
    ],
    rationale: "Wanita mengatakan dia menyukai impresionis (impressionist が好き), sehingga memilih Museum Tomita (富田美術館). Pria setuju dan mereka memutuskan pergi ke sana. Jawaban A benar.",
    points: [
      "美術館 (bijutsukan): museum seni",
      "展覧会 (tenrankai): pameran",
      "印象派 (inshōha): impresionis",
      "現代アート (gendai āto): seni kontemporer",
      "日本画 (nihonga): lukisan Jepang",
      "写真 (shashin): fotografi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q4 (order 1006) answer B
  // ════════════════════════════════════════════════════════
  1006: {
    transcript: [
      ["ナレーター", "（続き）翌週、二人はまた美術館に行くことにしました。今度はどこに行くことにしましたか。"],
      ["男", "先週は富田美術館だったね。今度はどこにしよう。"],
      ["女", "うん。今度は modern なものが見てみたいな。アーク美術館の現代アートはどう？"],
      ["男", "いいね。じゃあ今度はアーク美術館にしよう。"],
    ],
    translation: [
      ["Narator", "(lanjutan) Minggu depan, mereka berdua memutuskan pergi ke museum lagi. Kali ini ke mana?"],
      ["Pria", "Minggu lalu ke Museum Tomita ya. Kali ini ke mana?"],
      ["Wanita", "Ya. Kali ini aku ingin lihat yang modern. Bagaimana Museum Ark dengan seni kontemporernya?"],
      ["Pria", "Bagus. Kalau begitu kali ini ke Museum Ark."],
    ],
    questionTranslation: "Museum mana yang akan mereka kunjungi minggu depan?",
    optionTranslations: [
      "Museum Tomita (富田美術館)",
      "Museum Ark (アーク美術館)",
      "Museum Akiyama (秋山美術館)",
      "Museum Pony (ポニー美術館)",
    ],
    rationale: "Setelah minggu lalu mengunjungi Museum Tomita (pameran impresionis), mereka ingin melihat sesuatu yang berbeda. Wanita mengatakan ingin melihat yang \"modern\" dan mengusulkan Museum Ark (アーク美術館) yang mengadakan pameran seni kontemporer. Pria setuju. Oleh karena itu, jawaban B benar.",
    points: [
      "現代アート (gendai āto): seni kontemporer",
      "先週 (senshū): minggu lalu",
      "今度 (kondo): kali ini/minggu depan",
      "印象派 (inshōha): impresionis",
    ],
  },
};

// ── Helper functions ──

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const match = line.match(/^([^#=]+)=(.*)$/);
        if (match) {
          const key = match[1].trim();
          let value = match[2].trim();
          if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
          ) {
            value = value.slice(1, -1);
          }
          process.env[key] = value;
        }
      }
    } catch {}
  }
}

function cleanJapanese(v) {
  return v
    .replace(
      /(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc0-9])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc])/gu,
      ""
    )
    .replace(/\s+([\u3001\u3002\uff1f\uff01])/gu, "$1")
    .replace(/\[([^\]]*)\]/g, "$1")
    .replace(/\|/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function transcriptLines(pairs) {
  return pairs
    .map(
      ([speaker, text]) =>
        `<p><strong>${escapeHtml(speaker)}：</strong>${escapeHtml(text)}</p>`
    )
    .join("\n");
}

function pLines(arr) {
  return arr.map((s) => `<p>${escapeHtml(s)}</p>`).join("\n");
}

function oList(arr) {
  return (
    "<ol>\n" +
    arr.map((s) => `  <li>${escapeHtml(s)}</li>`).join("\n") +
    "\n</ol>"
  );
}

function uList(arr) {
  return (
    "<ul>\n" +
    arr.map((s) => `  <li>${escapeHtml(s)}</li>`).join("\n") +
    "\n</ul>"
  );
}

function buildExplanation(config, ov) {
  const letter = config.answer;
  const correctOpt =
    (config.optionsClean || config.options)[
      "ABCD".indexOf(letter)
    ];
  const qText = cleanJapanese(
    config.question_text_clean || config.question_text || ""
  );

  let html = "";

  // 1. Jawaban Benar
  html += `<h2>Jawaban Benar</h2>\n`;
  html += `<p><strong>${escapeHtml(letter)}. ${escapeHtml(correctOpt)}</strong></p>\n`;

  // 2. Transkrip Audio (Japanese)
  html += `<h2>Transkrip Audio</h2>\n`;
  html += transcriptLines(ov.transcript) + "\n";
  if (qText && qText !== "番") {
    html += `<p><strong>質問：</strong>${escapeHtml(qText)}</p>\n`;
  }
  html += oList(config.optionsClean || config.options) + "\n";

  // 3. Terjemahan Indonesia
  html += `<h2>Terjemahan Indonesia</h2>\n`;
  html += transcriptLines(ov.translation) + "\n";
  html += `<p><strong>Pertanyaan：</strong>${escapeHtml(ov.questionTranslation)}</p>\n`;
  html += oList(ov.optionTranslations) + "\n";

  // 4. Pembahasan Jawaban
  html += `<h2>Pembahasan Jawaban</h2>\n`;
  html += pLines([ov.rationale]) + "\n";

  // 5. Kosakata/Poin Penting
  html += `<h2>Kosakata/Poin Penting</h2>\n`;
  html += uList(ov.points) + "\n";

  return html;
}

// ── Main logic ──

const rows = await sql`
  SELECT id, question_number, options, explanation_id, explanation_status
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N1'
    AND section_name = 'Listening'
  ORDER BY order_index
`;

console.log(`Found ${rows.length} questions for Workbook Vol.2`);

let updated = 0;
let skipped = 0;

for (const row of rows) {
  const config = cleanData.questions.find((q) => q.id === row.id);
  if (!config) {
    console.log(`  [SKIP] id=${row.id} — not in clean data`);
    skipped++;
    continue;
  }

  const ov = overrides[config.order_index];
  if (!ov) {
    console.log(
      `  [SKIP] order=${config.order_index} qn=${config.qn} — no override`
    );
    skipped++;
    continue;
  }

  const explanation = buildExplanation(config, ov);

  if (!APPLY) {
    console.log(
      `  [DRY] order=${config.order_index} qn=${config.qn} ans=${config.answer} — ${explanation.length} chars`
    );
    updated++;
    continue;
  }

  await sql`
    UPDATE nihonez_questions
    SET
      explanation_id = ${explanation},
      explanation_status = 'manual_transcript',
      explanation_source = ${TRANSCRIPT_SOURCE},
      explanation_translated_at = ${new Date().toISOString()},
      explanation_translation_version = 'listening-structured-v1',
      explanation_translation_provider = 'manual-reviewed'
    WHERE id = ${row.id}
  `;
  console.log(
    `  [OK] order=${config.order_index} qn=${config.qn} ans=${config.answer} — updated`
  );
  updated++;
}

console.log(
  `\n${APPLY ? "Applied" : "Dry-run"}: ${updated} updated, ${skipped} skipped`
);
await sql.end();
