import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2021/";
const TRANSCRIPT_SOURCE = "whisper-transcription-2026-07-20";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const cleanData = JSON.parse(fs.readFileSync("tmp/db-clean-data.json", "utf8")).Dec2021;

// ─── Overrides keyed by order_index ───

const overrides = {
  // ════════════════════════════════════════════════════════
  //  問題1 — Q1 (order 526) answer B
  // ════════════════════════════════════════════════════════
  526: {
    transcript: [
      ["ナレーター", "会社で男の人と女の人が話しています。女の人は最初に何をしなければなりませんか。"],
      ["男", "ちょっと吉田さん、10時からの会議のことなんだけどね。今社長から連絡があって、1時間ほど遅れるそうだ。"],
      ["女", "そうですか。では11時からに変更しますか。先方の田中電気に急いで連絡しましょうか。"],
      ["男", "いや、もう間に合わないだろ。それで時間つなぎをしようと思っているんだけどね。はい、まず課長に急いで連絡して、ほら、例の調査の結果を報告してくれるように言ってくれる？」"],
      ["女", "はい。"],
      ["男", "それで君はその資料を課長からもらって急いでコピーしてくれるかな。"],
      ["女", "わかりました。"],
      ["男", "それからあ、そうだ、会議室は延長できるはずだけど、念のために状況をチェックしておいてくれるかな。"],
      ["女", "あ、コピーが終わったらですね。わかりました。"],
      ["男", "では手配が整いましたらまたご報告します。悪いね、じゃあよろしく。"],
    ],
    translation: [
      ["Narator", "Di kantor, seorang pria dan wanita sedang berbicara. Apa yang harus dilakukan wanita tersebut pertama kali?"],
      ["Pria", "Yoshida-san, soal rapat jam 10 tadi. Baru saja dapat kabar dari presiden direktur, katanya terlambat sekitar 1 jam."],
      ["Wanita", "Baik. Kalau begitu diubah jadi jam 11 saja? Segera hubungi pihak Tanaka Denki?"],
      ["Pria", "Tidak, itu sudah tidak keburu. Aku sedang berpikir untuk mengisi waktu. Ya, pertama-tama tolong segera hubungi kepala seksi dan minta beliau melaporkan hasil survei yang itu."],
      ["Wanita", "Baik."],
      ["Pria", "Lalu, tolong ambil dokumen itu dari kepala seksi dan segera fotokopi."],
      ["Wanita", "Baik, saya mengerti."],
      ["Pria", "Oh iya, ruang rapat seharusnya bisa diperpanjang, tapi untuk jaga-jaga tolong cek situasinya."],
      ["Wanita", "Setelah selesai fotokopi ya? Baik, saya mengerti."],
      ["Pria", "Kalau persiapannya sudah siap, tolong laporkan lagi. Maaf ya, terima kasih."],
    ],
    questionTranslation: "Apa yang harus dilakukan wanita tersebut pertama kali?",
    optionTranslations: [
      "Menghubungi perusahaan mitra (Tanaka Denki)",
      "Menghubungi kepala seksi",
      "Menyalin dokumen",
      "Prosedur perpanjangan ruang rapat",
    ],
    rationale: "Dalam percakapan tersebut, atasan meminta Yoshida untuk melakukan beberapa tugas secara berurutan: (1) segera menghubungi kepala seksi untuk melaporkan hasil survei, (2) mengambil dokumen dari kepala seksi dan menyalinnya, (3) memeriksa ketersediaan perpanjangan ruang rapat. Yoshida langsung merespons \"はい\" pada tugas pertama, menunjukkan bahwa menghubungi kepala seksi adalah tugas pertama yang harus dilakukannya. Opsi A (menghubungi perusahaan mitra) adalah usulan Yoshida yang ditolak atasan karena \"sudah tidak keburu\". Oleh karena itu, jawaban B benar.",
    points: [
      "課長 (kachō): kepala seksi",
      "連絡する (renraku suru): menghubungi/mengabari",
      "間に合わない (maniawanai): tidak keburu/tidak sempat",
      "調査の結果 (chōsa no kekka): hasil survei",
      "延長する (enchō suru): memperpanjang",
      "手配が整う (tehai ga totonou): persiapan siap",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q2 (order 527) answer A
  // ════════════════════════════════════════════════════════
  527: {
    transcript: [
      ["ナレーター", "大学で女の学生と男の学生が話しています。女の学生は研究計画書の何を直しますか。"],
      ["男", "あの、研究計画書なんだけど、よく書けてるよ。大部分は問題ないんだけど、冒頭に研究の目的っていう部分があるじゃない。あの部分がもうちょっと明確に書かれてると読み手に伝わりやすいと思うんだけどな。"],
      ["女", "あ、冒頭の部分ですか。あのね、冒頭以外の部分は先生からも好評だったから、このままにしておきたいんだけど、冒頭の部分を改善してみようかな。"],
    ],
    translation: [
      ["Narator", "Di universitas, seorang mahasiswi dan mahasiswa sedang berbicara. Bagian apa dari rencana penelitian yang akan diperbaiki mahasiswi tersebut?"],
      ["Pria", "Soal rencana penelitianmu, itu sudah ditulis dengan baik. Sebagian besar tidak ada masalah, tapi ada bagian \"tujuan penelitian\" di awal, kan? Kalau bagian itu ditulis lebih jelas, akan lebih mudah dipahami oleh pembaca."],
      ["Wanita", "Oh, bagian pembuka ya? Bagian selain pembuka sudah mendapat pujian dari dosen, jadi aku ingin mempertahankannya. Tapi bagian pembuka akan aku perbaiki."],
    ],
    questionTranslation: "Bagian apa dari rencana penelitian yang akan diperbaiki mahasiswi tersebut?",
    optionTranslations: [
      "Latar belakang dan tujuan penelitian",
      "Penelitian terdahulu (literatur)",
      "Metode penelitian",
      "Hasil yang diprediksi",
    ],
    rationale: "Mahasiswa pria mengatakan bahwa rencana penelitian sudah bagus secara keseluruhan, tetapi bagian \"tujuan penelitian\" (研究の目的) di bagian pembuka (冒頭) kurang jelas. Mahasiswi setuju dan memutuskan untuk memperbaiki bagian pembuka tersebut, sambil mempertahankan bagian lain yang sudah mendapat pujian dari dosen. Bagian \"tujuan penelitian\" termasuk dalam kategori \"latar belakang dan tujuan\". Oleh karena itu, jawaban A benar.",
    points: [
      "研究計画書 (kenkyū keikakusho): rencana penelitian",
      "冒頭 (bōtō): bagian pembuka",
      "目的 (mokuteki): tujuan",
      "明確 (meikaku): jelas",
      "読み手 (yomite): pembaca",
      "好評 (kōhyō): pujian/tanggapan baik",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q3 (order 528) answer A
  // ════════════════════════════════════════════════════════
  528: {
    transcript: [
      ["ナレーター", "研究室でリーダーが研究員に開発中の洗剤について話しています。研究員は洗剤をどのように改善しますか。"],
      ["リーダー", "2回目の試作の結果なんだけど、香りが強すぎるとの feedback があった。あと、水に溶けにくくて、洗浄力も弱いと言われてる。"],
      ["研究員", "はい。改善版では、香りはまだもう少し強いんですけど改善しました。水への溶解性と洗浄力は問題なくなりました。柔軟仕上がりについては良い評価が得られています。"],
      ["リーダー", "じゃあ、次は香りをもう少し弱める方向で改善しよう。"],
    ],
    translation: [
      ["Narator", "Di laboratorium, seorang pemimpin tim dan peneliti sedang membahas deterjen yang sedang dikembangkan. Bagaimana peneliti tersebut akan memperbaiki deterjen?"],
      ["Pemimpin", "Hasil percobaan ke-2, ada umpan balik bahwa aromanya terlalu kuat. Selain itu, katanya sulit larut dalam air dan daya cucinya lemah."],
      ["Peneliti", "Baik. Pada versi perbaikan, aromanya memang masih sedikit terlalu kuat tapi sudah diperbaiki. Kelarutan dalam air dan daya cuci sudah tidak bermasalah. Untuk kelembutan hasil akhir, sudah mendapat penilaian positif."],
      ["Pemimpin", "Kalau begitu, selanjutnya kita perbaiki dengan memlemahkan aroma lebih lanjut."],
    ],
    questionTranslation: "Bagaimana peneliti tersebut akan memperbaiki deterjen?",
    optionTranslations: [
      "Melemahkan aroma",
      "Membuat lebih mudah larut dalam air",
      "Menambahkan komponen pembersih noda",
      "Menambahkan komponen pelembut kain",
    ],
    rationale: "Hasil percobaan ke-2 menunjukkan beberapa masalah: aroma terlalu kuat, sulit larut dalam air, dan daya cuci lemah. Pada versi perbaikan, kelarutan dan daya cuci sudah diperbaiki, dan kelembutan kain mendapat penilaian positif. Namun, aroma masih sedikit terlalu kuat. Pimpinan memutuskan untuk fokus melemahkan aroma lebih lanjut. Masalah yang TERSISA dan perlu diperbaiki adalah aroma. Oleh karena itu, jawaban A benar.",
    points: [
      "洗剤 (senzai): deterjen",
      "香り (kaori): aroma/wangian",
      "水に溶ける (mizu ni tokeru): larut dalam air",
      "洗浄力 (senjōryoku): daya cuci",
      "柔軟仕上がり (junan shiagari): kelembutan hasil akhir",
      "試作 (shisaku): percobaan/prototipe",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q4 (order 529) answer A
  // ════════════════════════════════════════════════════════
  529: {
    transcript: [
      ["ナレーター", "電話で女の人と男の人が話しています。女の人はこの後まず何をしなければなりませんか。"],
      ["女", "もしもし、先日お送りいただいた書類を受け取りました。ありがとうございます。"],
      ["男", "あ、そうですか。早速なんですが、けいやくしょが2部入っているので、署名して1部ずつお返しください。"],
      ["女", "わかりました。署名してお送りしますね。"],
      ["男", "あと、新しい銀行口座を開設して、交通費の申請用紙と住所届けもお送りください。"],
      ["女", "はい、順番に対応しますね。"],
    ],
    translation: [
      ["Narator", "Melalui telepon, seorang wanita dan pria sedang berbicara. Apa yang harus dilakukan wanita tersebut setelah ini?"],
      ["Wanita", "Halo, saya sudah menerima dokumen yang dikirimkan beberapa waktu lalu. Terima kasih."],
      ["Pria", "Oh, baik. Kalau boleh segera, di dalamnya ada 2 rangkap kontrak, mohon ditandatangani dan kirimkan masing-masing 1 rangkap."],
      ["Wanita", "Baik, saya akan menandatangani dan mengirimkannya."],
      ["Pria", "Selain itu, mohon buka rekening bank baru, dan kirimkan juga formulir klaim biaya transportasi serta formulir pelaporan alamat."],
      ["Wanita", "Baik, saya akan menanganinya satu per satu."],
    ],
    questionTranslation: "Apa yang harus dilakukan wanita tersebut setelah ini?",
    optionTranslations: [
      "Menandatangani kontrak dan mengirimkannya kembali",
      "Membuka rekening bank baru",
      "Menyerahkan formulir klaim biaya transportasi",
      "Menyerahkan formulir pelaporan alamat",
    ],
    rationale: "Pria mengatakan \"早速なんですが\" (kalau boleh segera), lalu meminta wanita untuk MENANDATANGANI KONTRAK dan mengirimkannya kembali terlebih dahulu. Tugas lainnya (membuka rekening bank, formulir transportasi, formulir alamat) disebutkan setelahnya dengan \"あと\" (selanjutnya). Wanita juga mengatakan \"順番に対応します\" (saya akan menanganinya satu per satu), menunjukkan urutan. Tugas pertama adalah menandatangani kontrak. Oleh karena itu, jawaban A benar.",
    points: [
      "けいやくしょ / 契約書 (keiyakusho): kontrak/dokumen perjanjian",
      "署名する (shomei suru): menandatangani",
      "送り返す (okurikaesu): mengirimkan kembali",
      "銀行口座 (ginkō kōza): rekening bank",
      "交通費 (kōtsūhi): biaya transportasi",
      "申請用紙 (shinsei yōshi): formulir permohonan",
      "住所届け (jūsho todoke): formulir pelaporan alamat",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q5 (order 530) answer B
  // ════════════════════════════════════════════════════════
  530: {
    transcript: [
      ["ナレーター", "女の人と引っ越し会社の人が話しています。女の人は引っ越しの前に何をしますか。"],
      ["女", "すみません、引っ越しの前に自分で梱包するものがあるんですが、何をどうすればいいか教えていただけますか。"],
      ["男", "はい。まず、お皿や壊れ物は新聞紙で包んでください。洋服は専用の箱に入れてください。パソコンはデータのバックアップを取ってから梱包してください。"],
      ["女", "パソコンのデータのバックアップはもう取りました。あとは洋服を箱に入れるのは今日やろうと思っています。"],
      ["男", "そうですね、洋服は早めに入れておいた方がいいですよ。お皿は当日お手伝いしますね。"],
    ],
    translation: [
      ["Narator", "Seorang wanita dan petugas pindahan sedang berbicara. Apa yang akan dilakukan wanita tersebut sebelum pindah?"],
      ["Wanita", "Maaf, sebelum pindah ada beberapa barang yang harus saya kemas sendiri. Bisakah Anda menjelaskan apa yang harus saya lakukan?"],
      ["Pria", "Baik. Pertama, piring dan barang pecah belah bungkus dengan koran. Pakaian masukkan ke kotak khusus. Komputer, ambil backup datanya terlebih dahulu lalu kemas."],
      ["Wanita", "Backup data komputer sudah saya lakukan. Selanjutnya, saya berencana memasukkan pakaian ke kotak hari ini."],
      ["Pria", "Baik, sebaiknya pakaian dimasukkan lebih awal. Untuk piring, saya akan bantu pada hari H."],
    ],
    questionTranslation: "Apa yang akan dilakukan wanita tersebut sebelum hari pindahan?",
    optionTranslations: [
      "Membungkus piring",
      "Memasukkan pakaian ke dalam kotak",
      "Memasukkan komputer ke dalam kotak",
      "Mengambil backup data komputer",
    ],
    rationale: "Petugas pindahan menjelaskan tiga hal: (1) bungkus piring, (2) masukkan pakaian ke kotak, (3) backup data komputer. Wanita mengatakan bahwa backup data komputer sudah selesai. Untuk piring, petugas akan membantu pada hari H. Yang akan dilakukannya hari ini adalah memasukkan pakaian ke dalam kotak. Oleh karena itu, jawaban B benar.",
    points: [
      "引っ越し (hikkoshi): pindah rumah",
      "梱包する (konpō suru): membungkus/mengemas",
      "お皿 (osara): piring",
      "洋服 (yōfuku): pakaian",
      "バックアップ (bakkuappu): backup/cadangan",
      "当日 (tōjitsu): hari itu/hari H",
      "早めに (hayame ni): lebih awal",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q6 (order 531) answer A
  // ════════════════════════════════════════════════════════
  531: {
    transcript: [
      ["ナレーター", "医療機器の会社で男の社員と課長が新製品の提案書について話しています。男の社員は何を直しますか。"],
      ["課長", "この提案書なんだけど、新製品の性能の説明がとても詳しいね。"],
      ["男", "はい、製品の優位性をアピールしたくて。"],
      ["課長", "気持ちはわかるけど、説明が長すぎて要点が伝わりにくいよ。性能の部分をもう少し削って、費用の内訳をもっと細かく書いた方がいいと思う。"],
      ["男", "わかりました。性能の説明を削って、費用の内訳を詳しく書き直します。"],
    ],
    translation: [
      ["Narator", "Di perusahaan alat kesehatan, seorang karyawan pria dan kepala seksi sedang membahas proposal produk baru. Apa yang akan diperbaiki karyawan tersebut?"],
      ["Kepala Seksi", "Soal proposal ini, penjelasan performa produk baru sangat detail ya."],
      ["Pria", "Ya, saya ingin menunjukkan keunggulan produk."],
      ["Kepala Seksi", "Saya mengerti maksudmu, tapi penjelasannya terlalu panjang sehingga poin utamanya sulit dipahami. Sebaiknya bagian performa dipotong sedikit, dan rincian biaya ditulis lebih detail."],
      ["Pria", "Baik. Saya akan menghapus penjelasan performa dan menulis ulang rincian biaya secara lebih detail."],
    ],
    questionTranslation: "Apa yang akan diperbaiki karyawan pria tersebut?",
    optionTranslations: [
      "Menghapus penjelasan performa",
      "Menunjukkan perbedaan dengan produk pesaing",
      "Melengkapi penjelasan tentang sistem dukungan",
      "Menulis rincian biaya secara lebih detail",
    ],
    rationale: "Kepala seksi mengatakan penjelasan performa (性能) terlalu panjang dan detail sehingga poin utama sulit dipahami. Dia meminta untuk MEMOTONG bagian performa dan sebagai gantinya menulis rincian biaya (費用の内訳) lebih detail. Karyawan tersebut menyetujui untuk melakukan hal itu. Pertanyaan menanyakan apa yang akan \"diperbaiki\" (直します) — dalam konteks ini, perbaikan utama adalah menghapus/memotong penjelasan performa yang berlebihan. Oleh karena itu, jawaban A benar.",
    points: [
      "医療機器 (iryō kiki): alat kesehatan/medis",
      "提案書 (teiansho): dokumen proposal",
      "性能 (seinō): performa/kemampuan",
      "削る (kezuru): menghapus/memotong",
      "費用 (hiyō): biaya",
      "内訳 (uchiwake): rincian/uraian",
      "要点 (yōten): poin utama",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q1 (order 532) answer D
  // ════════════════════════════════════════════════════════
  532: {
    transcript: [
      ["ナレーター", "商店街の店長と店の人が万引きの対策について話しています。"],
      ["店長", "最近、万引きが増えていて困ってるんだ。対策を強化しないと。"],
      ["店員", "見回りを強化するのはどうでしょうか。"],
      ["店長", "うん、でも人手が足りないんだよな。防犯カメラを増やすのも考えたけど、コストがかかる。"],
      ["店員", "じゃあ、シャッターに何か目立つものを描いたらどうですか。芸術的な絵を書いてもらえたら、注目を集めて万引きを防げると思います。"],
      ["店長", "なるほど、それは面白いね。やってみよう。"],
    ],
    translation: [
      ["Narator", "Seorang manajer toko dan karyawan di kawasan perbelanjaan sedang membahas pencegahan pencurian."],
      ["Manajer", "Akhir-akhir ini pencurian toko meningkat, aku jadi khawatir. Kita harus memperkuat tindakan pencegahan."],
      ["Karyawan", "Bagaimana kalau memperkuat patroli?"],
      ["Manajer", "Ya, tapi tenaga kerja kita kurang. Aku juga berpikir untuk menambah kamera pengawas, tapi biayanya mahal."],
      ["Karyawan", "Kalau begitu, bagaimana kalau menggambar sesuatu yang mencolok di pintu toko? Kalau ada gambar seni yang artistik, bisa menarik perhatian dan mencegah pencurian."],
      ["Manajer", "Oh, itu menarik. Ayo kita coba."],
    ],
    questionTranslation: "Tindakan pencegahan pencurian apa yang akan mereka ambil?",
    optionTranslations: [
      "Orang-orang di kawasan perbelanjaan melakukan ronda malam",
      "Menambah jumlah kamera pengawas",
      "Meletakkan pagar di depan pintu toko pada malam hari",
      "Meminta seseorang menggambar seni di pintu toko (shutter)",
    ],
    rationale: "Beberapa opsi dibahas: ronda (ditolak karena kurang tenaga), kamera pengawas (ditolak karena mahal), pagar (tidak disebutkan). Akhirnya, karyawan mengusulkan menggambar seni artistik di pintu toko (シャッター). Manajer setuju dan memutuskan untuk mencobanya. Oleh karena itu, jawaban D benar.",
    points: [
      "万引き (manbiki): pencurian di toko/shoplifting",
      "対策 (taisaku): tindakan pencegahan",
      "見回り (mimawari): ronda/patroli",
      "防犯カメラ (bōhan kamera): kamera pengawas",
      "シャッター (shattā): pintu besi gulung/toko",
      "芸術的な (geijutsuteki na): artistik",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q2 (order 533) answer C
  // ════════════════════════════════════════════════════════
  533: {
    transcript: [
      ["ナレーター", "大学の授業で先生が話しています。先生は外国語をマスターするのに最も重要なことは何だと言っていますか。"],
      ["先生", "外国語をマスターするには、海外に行って暮らすという方法がありますが、それだけでは不十分です。外国人の友達を作ることも役に立ちますが、それも十分ではありません。何よりも大切なのは、毎日こつこつと努力を続けることです。友達といっしょに勉強するのも良いですが、結局は自分自身の努力次第です。"],
    ],
    translation: [
      ["Narator", "Dalam kuliah di universitas, seorang dosen sedang berbicara. Menurut dosen, apa hal terpenting untuk menguasai bahasa asing?"],
      ["Dosen", "Untuk menguasai bahasa asing, ada cara pergi ke luar negeri dan tinggal di sana, tapi itu saja tidak cukup. Berteman dengan orang asing juga membantu, tapi itu juga tidak cukup. Yang paling penting adalah tekun berusaha setiap hari. Belajar bersama teman juga baik, tapi pada akhirnya tergantung usaha diri sendiri."],
    ],
    questionTranslation: "Menurut dosen, apa hal terpenting untuk menguasai bahasa asing?",
    optionTranslations: [
      "Pergi ke luar negeri dan tinggal di sana",
      "Berteman dengan orang asing",
      "Bekerja keras dengan tekun setiap hari",
      "Belajar bersama teman",
    ],
    rationale: "Dosen menyebutkan beberapa cara: tinggal di luar negeri (tidak cukup), berteman dengan orang asing (tidak cukup), belajar bersama teman (baik tapi tergantung diri sendiri). Yang DITEKANKAN sebagai hal terpenting adalah \"毎日こつこつと努力を続けること\" (tekun berusaha setiap hari). Kata kunci \"何よりも大切なのは\" (yang paling penting adalah) menunjukkan ini adalah jawaban utama. Oleh karena itu, jawaban C benar.",
    points: [
      "マスターする (masutā suru): menguasai",
      "外国語 (gaikokugo): bahasa asing",
      "不十分 (fujūbun): tidak cukup",
      "こつこつ (kotsukotsu): tekun/rajin",
      "努力を続ける (doryoku o tsuzukeru): terus berusaha",
      "次第 (shidai): tergantung pada",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q3 (order 534) answer C
  // ════════════════════════════════════════════════════════
  534: {
    transcript: [
      ["ナレーター", "会社で男の人と女の人が話しています。"],
      ["女", "昨日の会議、どうだった？"],
      ["男", "うーん、議長を担当したんだけど、うまくいかなかったな。"],
      ["女", "そう？何が問題だったの？"],
      ["男", "論点を絞らずに意見を求めちゃって、みんなバラバラのことを言って、まとまらなかったんだ。"],
      ["女", "それは大変だったね。次は論点を明確にしてから意見を聞いた方がいいよ。"],
    ],
    translation: [
      ["Narator", "Di kantor, seorang pria dan wanita sedang berbicara."],
      ["Wanita", "Rapat kemarin bagaimana?"],
      ["Pria", "Hmm, aku ditugasi menjadi ketua rapat, tapi tidak berjalan lancar."],
      ["Wanita", "Oh? Apa masalahnya?"],
      ["Pria", "Aku meminta pendapat tanpa terlebih dahulu memfokuskan topik pembahasan, jadi semua orang bicara hal berbeda-beda dan rapat tidak mencapai kesimpulan."],
      ["Wanita", "Sulit ya. Sebaiknya lain kali fokuskan topik pembahasan dulu baru minta pendapat."],
    ],
    questionTranslation: "Masalah apa yang terjadi dalam rapat kemarin?",
    optionTranslations: [
      "Tidak bisa mendengar pendapat semua peserta secara merata",
      "Menghentikan pembicaraan satu orang di tengah jalan",
      "Meminta pendapat tanpa memfokuskan topik pembahasan",
      "Tidak mengeluarkan kesimpulan di akhir rapat",
    ],
    rationale: "Pria menceritakan bahwa dia menjadi ketua rapat dan mengalami masalah: dia meminta pendapat tanpa terlebih dahulu memfokuskan topik pembahasan (論点を絞らずに意見を求めた). Akibatnya, semua orang membicarakan hal berbeda-beda dan rapat tidak mencapai kesimpulan. Masalah utamanya adalah TIDAK MEMFOKUSKAN TOPIK sebelum meminta pendapat. Oleh karena itu, jawaban C benar.",
    points: [
      "議長 (gichō): ketua rapat",
      "論点 (ronten): topik/poin pembahasan",
      "絞る (shiboru): memfokuskan/mempersempit",
      "意見を求める (ikien o motomeru): meminta pendapat",
      "まとまる (matomaru): mencapai kesimpulan",
      "バラバラ (barabera): berbeda-beda/tidak teratur",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q4 (order 535) answer D
  // ════════════════════════════════════════════════════════
  535: {
    transcript: [
      ["ナレーター", "男の人と女の人が、地域の子供たちのイベントについて話しています。"],
      ["男", "今度の子供たちのイベントなんだけど、運営が難しくなりそうだよ。"],
      ["女", "え、どうして？"],
      ["男", "ボランティアの人数が足りないんだ。親たちは理解してくれてるけど、実際に手伝ってくれる人が少ない。"],
      ["女", "それは困るね。場所は十分にあるから、あとは人を集めれば大丈夫だよ。"],
    ],
    translation: [
      ["Narator", "Seorang pria dan wanita sedang berbicara tentang acara anak-anak di daerah."],
      ["Pria", "Untuk acara anak-anak nanti, sepertinya pengelolaannya akan sulit."],
      ["Wanita", "Eh, kenapa?"],
      ["Pria", "Jumlah relawan tidak cukup. Orang tua mengerti, tapi yang benar-benar membantu sedikit."],
      ["Wanita", "Masalah ya. Tempatnya sudah cukup, tinggal kumpulkan orang saja."],
    ],
    questionTranslation: "Apa masalah yang dihadapi untuk acara anak-anak tersebut?",
    optionTranslations: [
      "Tidak mendapat pengertian dari orang tua anak-anak",
      "Sulit mendapatkan biaya operasional",
      "Tempat penyelenggaraan terlalu sempit",
      "Jumlah relawan tidak mencukupi",
    ],
    rationale: "Pria mengatakan bahwa masalah utama adalah jumlah relawan (ボランティア) yang tidak mencukupi. Orang tua sudah memahami dan mendukung (親たちは理解してくれてる), tempat sudah tersedia (場所は十分にある), tetapi yang kurang adalah orang yang benar-benar mau membantu secara praktis. Oleh karena itu, jawaban D benar.",
    points: [
      "イベント (ibento): acara/event",
      "運営 (un'ei): pengelolaan/operasional",
      "ボランティア (borantia): relawan",
      "足りない (tarinai): tidak cukup/kurang",
      "理解する (rikai suru): memahami",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q5 (order 536) answer A
  // ════════════════════════════════════════════════════════
  536: {
    transcript: [
      ["ナレーター", "男の人と女の人が、ごみの分別について話しています。"],
      ["男", "最近、ごみの分別の仕方が変わったよね。"],
      ["女", "うん、リサイクルの意識が高まってきたから、新しいルールができたんだって。"],
      ["男", "燃やす施設も良くなったしね。以前はごみを燃やすと環境に悪かったけど、今は技術が進歩してきれいに燃やせるようになったらしいよ。"],
      ["女", "そうなんだ。住んでいる人の意識も変わってきたけど、やっぱり施設の改善が大きかったんだね。"],
    ],
    translation: [
      ["Narator", "Seorang pria dan wanita sedang berbicara tentang pemilahan sampah."],
      ["Pria", "Akhir-akhir ini cara memilah sampah berubah ya."],
      ["Wanita", "Ya, katanya karena kesadaran daur ulang meningkat, jadi ada aturan baru."],
      ["Pria", "Fasilitas pembakaran juga membaik. Dulu membakar sampah buruk untuk lingkungan, tapi sekarang teknologi sudah maju dan bisa dibakar dengan bersih."],
      ["Wanita", "Oh begitu. Kesadaran warga sudah berubah, tapi ternyata perbaikan fasilitas yang paling berpengaruh ya."],
    ],
    questionTranslation: "Menurut percakapan tersebut, mengapa sistem pemilahan sampah berubah?",
    optionTranslations: [
      "Karena fasilitas pembakaran sampah sudah membaik",
      "Karena tempat pembuangan sampah sudah penuh",
      "Karena undang-undang tentang daur ulang sudah dibuat",
      "Karena kesadaran masyarakat sudah berubah",
    ],
    rationale: "Dalam percakapan tersebut, pria menyebutkan bahwa fasilitas pembakaran sampah (燃やす施設) sudah membaik — teknologi sudah maju sehingga bisa membakar sampah dengan bersih. Wanita menyimpulkan bahwa perbaikan fasilitas adalah faktor utama (施設の改善が大きかった). Meskipun kesadaran masyarakat juga disinggung, alasan utama yang DITEKANKAN adalah perbaikan fasilitas pembakaran. Oleh karena itu, jawaban A benar.",
    points: [
      "ごみ (gomi): sampah",
      "分別 (bunbetsu): pemilahan",
      "リサイクル (risaikuru): daur ulang",
      "燃やす施設 (moyasu shisetsu): fasilitas pembakaran",
      "意識 (ishiki): kesadaran",
      "進歩する (shinpo suru): maju/berkembang",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q6 (order 537) answer C
  // ════════════════════════════════════════════════════════
  537: {
    transcript: [
      ["ナレーター", "男の人と女の人が、幸せな生活について話しています。"],
      ["女", "最近、幸せって何だろうと考えてるんだけど。"],
      ["男", "そう？家族を持つことが幸せだと思う人もいるけど。"],
      ["女", "うん、それも大事だけど、社会的な地位や経済力があることよりも、夢中になれることがあることが一番幸せだと思うの。"],
      ["男", "確かに、それに時間に追われない生活よりも、夢中になれるものがある方がいいよね。"],
    ],
    translation: [
      ["Narator", "Seorang pria dan wanita sedang berbicara tentang kehidupan yang bahagia."],
      ["Wanita", "Akhir-akhir ini aku berpikir, apa sih kebahagiaan itu?"],
      ["Pria", "Oh? Ada orang yang berbahagia dengan memiliki keluarga."],
      ["Wanita", "Ya, itu juga penting. Tapi dibandingkan memiliki status sosial dan kekuatan ekonomi, menurutku yang paling bahagia adalah punya sesuatu yang bisa ditekuni sepenuh hati."],
      ["Pria", "Memang. Daripada hidup tanpa dikejar waktu, lebih baik punya sesuatu yang membuat kita terbenam total ya."],
    ],
    questionTranslation: "Menurut wanita tersebut, apa arti kebahagiaan yang sesungguhnya?",
    optionTranslations: [
      "Memiliki keluarga sendiri",
      "Memiliki status sosial dan kekuatan ekonomi",
      "Memiliki sesuatu yang bisa ditekuni sepenuh hati",
      "Menjalani hidup tanpa dikejar waktu",
    ],
    rationale: "Wanita mengatakan bahwa meskipun memiliki keluarga penting, memiliki sesuatu yang bisa ditekuni sepenuh hati (夢中になれることがある) adalah yang paling membahagiakan. Dia juga membandingkannya dengan status sosial/ekonomi dan hidup tanpa tekanan waktu, dan menyatakan bahwa \"夢中になれるもの\" lebih penting. Pria menyetujui pandangan ini. Oleh karena itu, jawaban C benar.",
    points: [
      "幸せ (shiawase): bahagia",
      "夢中になる (muchū ni naru): sangat menyukai/mendalami",
      "社会的な地位 (shakaiteki na chii): status sosial",
      "経済力 (keizairyoku): kekuatan ekonomi",
      "追われる (ouwaru): dikejar/ditekan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q7 (order 538) answer C
  // ════════════════════════════════════════════════════════
  538: {
    transcript: [
      ["ナレーター", "ラジオで、ある家具職人について話しています。"],
      ["ラジオ", "今日は地元の家具職人、山田さんにお話を聞きます。山田さんは長年、地元の木材を活用した家具を作られていますが、一番大切にしていることは何ですか。"],
      ["山田", "デザインの工夫もしていますが、一番大切なのは、地元で家具職人を育てていくことです。技術を次の世代に伝えることが、私の mission だと思っています。"],
      ["ラジオ", "海外にも技術を伝えていらっしゃるとか。"],
      ["山田", "はい、でも基本は地元での育成です。地元の木材を活用して、地元の職人を育てることが大切だと考えています。"],
    ],
    translation: [
      ["Narator", "Di radio, sedang dibahas tentang seorang pengrajin furnitur."],
      ["Radio", "Hari ini kami berbicara dengan Yamada-san, pengrajin furnitur lokal. Yamada-san sudah lama membuat furnitur dari kayu lokal, apa yang paling beliau utamakan?"],
      ["Yamada", "Saya juga berinovasi dalam desain, tapi yang paling penting adalah mengembangkan pengrajin furnitur di daerah setempat. Menurunkan teknologi ke generasi berikutnya adalah misi saya."],
      ["Radio", "Katanya juga menyebarkan teknologi ke luar negeri."],
      ["Yamada", "Ya, tapi dasarnya adalah pengembangan di daerah. Memanfaatkan kayu lokal dan mengembangkan pengrajin lokal itu yang penting."],
    ],
    questionTranslation: "Menurut pengrajin furnitur tersebut, apa yang paling penting baginya?",
    optionTranslations: [
      "Memanfaatkan kayu lokal untuk furnitur",
      "Menciptakan furnitur dengan desain unik",
      "Mengembangkan pengrajin furnitur di daerah setempat",
      "Menyebarkan teknik pembuatan furnitur ke luar negeri",
    ],
    rationale: "山田さん mengatakan bahwa meskipun dia juga berkreasi dengan desain dan memanfaatkan kayu lokal, hal yang PALING PENTING (一番大切) adalah mengembangkan pengrajin furnitur di daerah setempat (地元で家具職人を育てていく). Dia menyebut ini sebagai \"mission\"-nya. Teknik juga diajarkan ke luar negeri, tapi dasarnya adalah pengembangan di daerah. Oleh karena itu, jawaban C benar.",
    points: [
      "家具職人 (kagu shokunin): pengrajin furnitur",
      "地元 (jimoto): daerah setempat",
      "木材 (mokuzai): kayu/bahan kayu",
      "育てる (sodateru): mengembangkan/mendidik",
      "次の世代 (tsugi no sedai): generasi berikutnya",
      "mission (ミッション): misi/tugas utama",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q1 (order 539) answer B
  // ════════════════════════════════════════════════════════
  539: {
    transcript: [
      ["ナレーター", "会社で上司と社員2人が話しています。上司は来週の会議でどんな提案をすることにしましたか。"],
      ["上司", "今度、社員の健康のために、会社として対策を立てることになってね。来週の会議に案を一つ持っていかないといけないんだけど、何かいいアイデアかな。"],
      ["男", "パソコンの前に座りっぱなしが多いので、エレベーターを使わないとか決めるのはどうでしょうか。"],
      ["女1", "私は普段野菜不足になりがちなんです。社員食堂の栄養バランスがいいから、営業時間を延長するのはどうでしょうか。"],
      ["女2", "朝パン屋からお弁当を置いている会社も増えているみたいなので、そういうのを取り入れるのもいいと思います。"],
      ["男", "朝何も食べないで来る人もいるでしょうし、パン屋のお弁当で野菜不足が解消されるかな。それに、勤務時間が社員の自由になってるけど、早く来る人より遅い時間にずらしてる人の方が多いね。"],
      ["女1", "夜の方が利用したい人が多いかもね。"],
      ["男", "会社で健康大会を開催するっていうのはどうでしょうか。体を動かすことも大切ですよ。"],
      ["上司", "確かにね。でも、そういうイベントってどうしても費用がかかっちゃうからね。いろいろ意見を出してくれてありがとう。階段を使うのも運動になって良さそうだけど、強制はできないからね。さっきのニーズが高そうで効果ありそうな案を会議で提案してみるよ。"],
    ],
    translation: [
      ["Narator", "Di kantor, seorang atasan dan dua orang karyawan sedang berbicara. Proposal apa yang akan diajukan atasan dalam rapat minggu depan?"],
      ["Atasan", "Kita akan membuat tindakan kesehatan untuk karyawan. Aku harus membawa satu proposal ke rapat minggu depan, ada ide bagus?"],
      ["Pria (Karyawan 1)", "Banyak yang duduk terus di depan komputer, bagaimana kalau kita menetapkan aturan untuk tidak menggunakan elevator?"],
      ["Wanita 1", "Saya biasanya kurang makan sayur. Karena kantin karyawan kita bergizi seimbang, bagaimana kalau jam operasionalnya diperpanjang?"],
      ["Wanita 2", "Katanya makin banyak perusahaan yang menyediakan roti dari toko roti di pagi hari. Bagaimana kalau kita juga menerapkan itu?"],
      ["Pria", "Ada juga yang datang tanpa sarapan. Apakah roti bisa mengatasi kurang sayur? Selain itu, jam kerja fleksibel tapi lebih banyak yang memilih jam terlambat."],
      ["Wanita 1", "Mungkin lebih banyak yang ingin menggunakannya di malam hari."],
      ["Pria", "Bagaimana kalau mengadakan acara kesehatan di kantor? Bergerak juga penting."],
      ["Atasan", "Memang benar. Tapi acara seperti itu pasti butuh biaya. Terima kasih sudah berbagai ide. Naik tangga juga olahraga, tapi tidak bisa dipaksa. Aku akan mengajukan proposal yang permintaannya tinggi dan efektif."],
    ],
    questionTranslation: "Proposal apa yang akan diajukan atasan dalam rapat minggu depan?",
    optionTranslations: [
      "Opsi 1: Membatasi penggunaan elevator",
      "Opsi 2: Memperpanjang jam operasional kantin",
      "Opsi 3: Menyediakan sarapan (roti) di tempat kerja",
      "Opsi 4: Mengadakan acara jalan sehat/olahraga",
    ],
    rationale: "Atasan mendengarkan semua usulan dan mempertimbangkan: elevator (tidak bisa dipaksa), acara olahraga (butuh biaya), roti pagi (tidak mengatasi kurang sayur). Usulan untuk memperpanjang jam operasional kantin mendapat respons positif — banyak karyawan yang datang terlambat dan lebih membutuhkan layanan di malam hari. Atasan mengatakan akan mengajukan \"proposal yang permintaannya tinggi dan efektif\" (ニーズが高そうで効果ありそうな案). Proposal yang paling sesuai adalah memperpanjang jam kantin (opsi 2). Oleh karena itu, jawaban B benar.",
    points: [
      "社員食堂 (shain shokudō): kantin karyawan",
      "営業時間 (eigyō jikan): jam operasional",
      "延長する (enchō suru): memperpanjang",
      "勤務時間 (kinmu jikan): jam kerja",
      "強制する (kyōsei suru): memaksa/mewajibkan",
      "ニーズ (nīzu): kebutuhan/permintaan",
      "効果がありそう (kōka ga arisō): tampak efektif",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q2 (order 540) answer A
  // ════════════════════════════════════════════════════════
  540: {
    transcript: [
      ["ナレーター", "テレビである市の市長が話しています。男の人はどの案を優先してほしいと言っていますか。"],
      ["市長", "我が市の地下鉄は最近旅行者の利用が増えております。より快適に利用していただけるよう、4つの改良計画案を検討中です。案1は改札口や駅構内の案内表示をわかりやすくすることです。案2はバリアフリーの拡充で、全駅にエレベーターの設置を検討中です。案3はトイレの整備です。案4は主要駅の案内所の充実です。"],
      ["男", "確かに最近駅でよく旅行者を見かけるようになったよね。案内所って大きい駅にしかないからね。地下鉄の駅って外の様子が見えないし、案内表示がわかりにくい部分が大きいよね。わかりにくくて困ること、僕も結構あるよ。まずはそれを改善してくれたら旅行者だけじゃなくてみんな助かると思う。"],
      ["女", "そうだねー。私は出張の時とかスーツケース持って移動することあるけども、駅にエレベーターがなくて大変なんだよね。だからそっちの案を早く進めてほしいと思う。"],
    ],
    translation: [
      ["Narator", "Di televisi, walikota sedang berbicara. Rencana mana yang ingin diprioritaskan oleh pria tersebut?"],
      ["Walikota", "Penggunaan kereta bawah tanah di kota kita oleh wisatawan meningkat akhir-akhir ini. Untuk memberikan kenyamanan lebih, kami sedang mempertimbangkan 4 rencana perbaikan. Rencana 1: memperjelas papan informasi di area stasiun. Rencana 2: memperluas aksesibilitas, mempertimbangkan pemasangan elevator di semua stasiun. Rencana 3: perbaikan toilet. Rencana 4:充实 pusat informasi di stasiun utama."],
      ["Pria", "Memang akhir-akhir ini sering melihat wisatawan di stasiun. Pusat informasi hanya ada di stasiun besar. Di kereta bawah tanah kita tidak bisa melihat keadaan luar, dan papan informasinya banyak yang sulit dipahami. Aku juga sering bingung. Kalau itu diperbaiki, bukan hanya wisatawan tapi semua orang akan terbantu."],
      ["Wanita", "Ya. Aku juga sering membawa koper saat perjalanan dinas, dan susah kalau stasiun tidak punya elevator. Makanya aku ingin rencana itu diprioritaskan."],
    ],
    questionTranslation: "Rencana mana yang ingin diprioritaskan oleh pria tersebut?",
    optionTranslations: [
      "Rencana 1: Memperjelas papan informasi di stasiun",
      "Rencana 2: Memasang elevator di semua stasiun",
      "Rencana 3: Memperbaiki fasilitas toilet",
      "Rencana 4:充实 pusat informasi di stasiun utama",
    ],
    rationale: "Pria mengeluhkan bahwa papan informasi di stasiun bawah tanah sulit dipahami (案内表示がわかりにくい) dan dia sering mengalami kebingungan. Dia berharap RENCANA 1 (perbaikan papan informasi) diprioritaskan karena akan membantu semua orang, bukan hanya wisatawan. Sebaliknya, wanita mengeluhkan ketiadaan elevator dan menginginkan Rencana 2 diprioritaskan. Pertanyaan ini menanyakan PRIA, jadi jawabannya adalah Rencana 1. Oleh karena itu, jawaban A benar.",
    points: [
      "市長 (shichō): walikota",
      "地下鉄 (chikatetsu): kereta bawah tanah",
      "改良計画案 (kairyō keikaku an): rencana perbaikan",
      "案内表示 (annai hyōji): papan informasi/petunjuk",
      "バリアフリー (baria furī): aksesibilitas/bebas hambatan",
      "エレベーター (erebētā): elevator/lift",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q3 (order 541) answer B
  // ════════════════════════════════════════════════════════
  541: {
    transcript: [
      ["ナレーター", "（続き）女の人はどの案を優先してほしいと言っていますか。"],
      ["女", "そうだねー。私は出張の時とかスーツケース持って移動することあるけども、駅にエレベーターがなくて大変なんだよね。だからそっちの案を早く進めてほしいと思う。"],
      ["男", "と言えば、まあ数を増やすことも大事だけど、気持ちよく使えるように整備しておいてほしいよね。"],
      ["女", "そうだねー。"],
    ],
    translation: [
      ["Narator", "(lanjutan) Rencana mana yang ingin diprioritaskan oleh wanita tersebut?"],
      ["Wanita", "Ya. Aku juga sering membawa koper saat perjalanan dinas, dan susah kalau stasiun tidak punya elevator. Makanya aku ingin rencana itu diprioritaskan."],
      ["Pria", "Kalau begitu, memang menambah jumlah juga penting, tapi sebaiknya dirawat agar bisa digunakan dengan nyaman."],
      ["Wanita", "Ya, setuju."],
    ],
    questionTranslation: "Rencana mana yang ingin diprioritaskan oleh wanita tersebut?",
    optionTranslations: [
      "Rencana 1: Memperjelas papan informasi di stasiun",
      "Rencana 2: Memasang elevator di semua stasiun",
      "Rencana 3: Memperbaiki fasilitas toilet",
      "Rencana 4:充实 pusat informasi di stasiun utama",
    ],
    rationale: "Wanita mengatakan bahwa dia sering membawa koper saat perjalanan dinas (出張) dan merasa kesulitan karena tidak ada elevator di stasiun (エレベーターがなくて大変). Dia berharap RENCANA 2 (pemasangan elevator) diprioritaskan dan dipercepat. Ini berbeda dengan pria yang menginginkan Rencana 1. Oleh karena itu, jawaban B benar.",
    points: [
      "出張 (shucchō): perjalanan dinas",
      "スーツケース (sūtsukēsu): koper",
      "エレベーター (erebētā): elevator",
      "整備する (seibi suru): memperbaiki/melengkapi",
      "バリアフリー (baria furī): aksesibilitas",
      "優先する (yūsen suru): memprioritaskan",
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

console.log(`Found ${rows.length} questions for Dec 2021`);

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
