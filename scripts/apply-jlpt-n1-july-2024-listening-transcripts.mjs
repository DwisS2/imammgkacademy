import postgres from "postgres";

const SOURCE_URL = "https://www.scribd.com/document/948635831/JLPT-N1-2024-July-Script";

const entries = [
  {
    sourceId: "3816",
    answer: "C. パンに値引きシールをはる",
    transcript: `スーパーでアルバイトの男の人と店長が話しています。アルバイトの男の人は、この後まず何をしなければなりませんか。

男：店長、おはようございます。
女：あ、リーさん、お疲れ様。今日は加藤さんと一緒に日用品売り場に夏に向けての商品を並べてもらいたいんだ。日焼け止めクリームとか仕入れて倉庫に積んであるから、それを棚に並べてね。
男：わかりました。
女：えっと、加藤さんには今、パンの消費期限のチェックをして値引きシールを貼る作業をやってもらってて。
男：はい。
女：加藤さんも今の作業が終わったら始めてもらいたいから、リーさんは加藤さんを手伝って早く終わらせて。
男：はい。
女：あ、今、日用品売り場の棚に並んでる商品は、新しい商品を並べる時に倉庫に片付けてくださいね。よろしくお願いします。
男：はい、わかりました。`,
    translation: `Di supermarket, seorang pegawai paruh waktu laki-laki berbicara dengan manajer toko. Apa yang pertama-tama harus dilakukan pegawai itu setelah percakapan ini?

Pria: Selamat pagi, Bu Manajer.
Wanita: Oh, Lee, terima kasih sudah bekerja. Hari ini saya ingin kamu bersama Kato menata barang-barang untuk musim panas di bagian kebutuhan sehari-hari. Krim tabir surya dan barang lainnya sudah dibeli dan ditumpuk di gudang, jadi tolong tata di rak.
Pria: Baik.
Wanita: Sekarang Kato sedang memeriksa tanggal kedaluwarsa roti dan menempelkan stiker diskon.
Pria: Ya.
Wanita: Kato akan mulai menata barang setelah pekerjaan itu selesai. Jadi, bantu Kato agar pekerjaan itu cepat selesai.
Pria: Baik.
Wanita: Saat menata barang baru, simpan dahulu barang yang sekarang ada di rak bagian kebutuhan sehari-hari ke gudang. Terima kasih.
Pria: Baik, saya mengerti.`,
    rationale: "Manajer meminta Lee membantu Kato menyelesaikan pekerjaan yang sedang berlangsung terlebih dahulu, yaitu menempelkan stiker diskon pada roti. Menata barang musim panas dilakukan sesudahnya.",
  },
  {
    sourceId: "3817",
    answer: "B. すべてのデザイン案のサイズをそろえる",
    transcript: `お菓子の会社で女の人と課長が話しています。女の人は会議の資料をどのように直しますか。

女：課長、明日の会議の資料、新商品「やわらかせんべい」のパッケージのデザイン案を表紙に載せました。こちらは高齢者を主なターゲットにした商品です。
男：ああ、資料の表紙に候補のデザイン案を三つ並べてくれたんだね。同じデザインで赤、青、茶の色違いの三種類。赤を大きくしているのはどうして？
女：はい。先週の会議でご報告した通り、ネットで消費者へアンケートをした結果、総合的に赤を基調にしたものが一番好評だったということで。
男：そうだったね。総合的には赤が一番好評だったけど、確か年代によって好みがけっこう分かれてたよね。今回の会議資料、年代別の回答のデータはどこに載せてある？
女：商品説明の後です。
男：ああ、グラフも載せてあるね。グラフの色ははっきりしてて見やすいと思うよ。パッケージはターゲットの高齢者には赤より茶色が人気なんだ。会議でもみんなの意見を聞く必要があるから、そうだな、この最初の三つのデザイン案、大きさに差をつけないでおいてもらえるかな？
女：わかりました。
男：年代別の回答のデータは資料の順を入れ替えて、商品説明の前に見せてもよさそうだけど、とりあえずはこのままで。`,
    translation: `Di perusahaan makanan ringan, seorang pegawai wanita berbicara dengan kepala bagian. Bagaimana wanita itu akan memperbaiki materi rapat?

Wanita: Pak, untuk materi rapat besok saya sudah menaruh rancangan kemasan produk baru "Yawaraka Senbei" di sampul. Produk ini terutama ditujukan untuk lansia.
Pria: Ada tiga rancangan dengan desain sama dalam warna merah, biru, dan cokelat. Mengapa yang merah dibuat lebih besar?
Wanita: Seperti laporan minggu lalu, hasil survei konsumen lewat internet menunjukkan bahwa secara keseluruhan warna dasar merah paling disukai.
Pria: Benar, tetapi selera cukup berbeda menurut kelompok usia. Di mana data jawaban berdasarkan usia diletakkan?
Wanita: Setelah penjelasan produk.
Pria: Grafiknya jelas dan mudah dilihat. Namun, di kalangan lansia warna cokelat lebih populer daripada merah. Kita juga perlu mendengar pendapat semua orang dalam rapat, jadi jangan bedakan ukuran ketiga rancangan pertama itu.
Wanita: Baik.
Pria: Data berdasarkan usia mungkin bisa dipindahkan ke depan penjelasan produk, tetapi untuk sementara biarkan seperti sekarang.`,
    rationale: "Perubahan yang benar-benar diminta adalah menghilangkan perbedaan ukuran antara tiga rancangan. Warna grafik dan posisi data hanya dibahas, lalu diputuskan tetap seperti semula.",
  },
  {
    sourceId: "3818",
    answer: "A. 井上さんに納品日をかくにんする",
    transcript: `かばんの会社で男の社長と女の人が話しています。女の人はこの後、まず何をしますか。

男：村田さん、職人の井上さんから連絡あった？ 製作をお願いしている革バッグの納期が遅れてるよね？
女：はい、先週お電話ありましたけど、指先を怪我してしまって作業に時間がかかるって。
男：そう、早く良くなるといいね。あのデザインのバッグ、人気が出て予約がかなり増えてきてて、井上さんだけじゃ追いつかないから他の職人さんにも作業を依頼するって話も出てたけど、どうなってる？
女：職人さんをリストアップして三人まで絞ったので、サンプルの作成を頼んだところです。
男：そう、それはよかった。
女：ただ、実際に作ったものを見ないと何とも言えませんし、三人のサンプルがそろったらお持ちしますね。早めに確保したいですよね。
男：そうだね。この件は村田さんに任せるから、どんどん進めて。とはいえ、納期が遅れてる分、どのぐらいでできそうか、まずそこを聞いといて。新しい人にどれくらい頼むかにも関わるし、場合によっては予約受付を止めないといけなくなるから。
女：はい、わかりました。`,
    translation: `Di perusahaan tas, direktur laki-laki berbicara dengan seorang pegawai wanita. Apa yang pertama-tama akan dilakukan wanita itu setelah percakapan ini?

Pria: Murata, apakah ada kabar dari perajin Inoue? Tenggat penyerahan tas kulit yang kita minta buat sedang terlambat, bukan?
Wanita: Ya, beliau menelepon minggu lalu. Katanya ujung jarinya terluka sehingga pekerjaannya memakan waktu lebih lama.
Pria: Semoga cepat sembuh. Tas dengan desain itu semakin populer dan pemesanannya bertambah banyak. Ada pembicaraan untuk meminta perajin lain karena Inoue saja tidak akan sanggup mengejar. Bagaimana perkembangannya?
Wanita: Saya sudah membuat daftar perajin, menyaringnya menjadi tiga orang, dan meminta mereka membuat sampel.
Pria: Bagus.
Wanita: Tetapi kita belum bisa memutuskan sebelum melihat hasilnya. Setelah ketiga sampel lengkap, akan saya bawa. Kita ingin segera memastikan perajinnya, ya.
Pria: Benar. Saya serahkan urusan ini kepadamu, jadi lanjutkan. Namun karena tenggatnya sudah terlambat, pertama-tama tanyakan kepada Inoue kira-kira kapan bisa selesai. Itu menentukan seberapa banyak pekerjaan yang diberikan kepada perajin baru. Bergantung pada keadaannya, kita mungkin harus menghentikan penerimaan pesanan.
Wanita: Baik, saya mengerti.`,
    rationale: "Kata kuncinya adalah 「まず、そこを聞いといて」. Yang harus ditanyakan terlebih dahulu ialah kapan Inoue dapat menyelesaikan pesanan, sehingga jawaban A paling tepat.",
  },
  {
    sourceId: "3819",
    answer: "B. 費用を詳しく書く",
    transcript: `大学で大学祭の実行委員の女の学生とサークルの部長が話しています。サークルの部長は企画書をどのように修正しますか。

女：すみません、大学祭実行委員の加藤です。このサークルはお祭りにラーメン屋を出しますよね。ご提出いただいた出店の企画書ですが、修正のお願いに来ました。
男：はい、私が部長の吉田です。
女：吉田さん、企画書、責任者のお名前が抜けてました。こちらでお名前を記入しておきました。
男：すみません。
女：それから、費用のところを確認してください。
男：あ、はい。
女：材料費の詳細、肉とか野菜とか、もう少し具体的に書いてください。そうしないと大学から補助金が出ませんよ。調理方法の説明はそのままで結構です。あ、それと当日の第一希望の場所は正門の近くになっていますが、希望が多いと抽選になります。場合によっては第二希望に回ってもらいますが、よろしくお願いします。
男：はい、わかりました。
女：今週末までに出してください。
男：はい。`,
    translation: `Di universitas, mahasiswi panitia festival berbicara dengan ketua sebuah klub. Bagaimana ketua klub akan memperbaiki proposalnya?

Wanita: Saya Kato dari panitia festival. Klub ini akan membuka kedai ramen, bukan? Saya datang untuk meminta perbaikan proposal stan yang diajukan.
Pria: Ya, saya Yoshida, ketua klub.
Wanita: Nama penanggung jawab belum tertulis, jadi sudah saya isi di sini.
Pria: Maaf.
Wanita: Lalu, periksa bagian biaya.
Pria: Baik.
Wanita: Tolong tulis rincian biaya bahan, seperti daging dan sayuran, dengan lebih konkret. Kalau tidak, universitas tidak bisa memberikan subsidi. Penjelasan cara memasaknya boleh tetap seperti itu. Pilihan lokasi pertama adalah dekat gerbang utama, tetapi jika peminatnya banyak akan diundi dan mungkin dialihkan ke pilihan kedua.
Pria: Baik, saya mengerti.
Wanita: Serahkan sebelum akhir minggu ini.
Pria: Baik.`,
    rationale: "Nama penanggung jawab sudah diisi oleh panitia, penjelasan memasak tidak perlu diubah, dan lokasi kedua hanya kemungkinan. Ketua klub diminta merinci biaya bahan.",
  },
  {
    sourceId: "3820",
    answer: "C. 海辺の生き物の観察会",
    transcript: `海の体験学習のイベントで係の人が話しています。参加者はこの後、まず何に参加しますか。

女：皆さん、「海を楽しもう体験」にご参加ありがとうございます。各種体験に先立って、屋内で海辺の生き物についてのセミナーを行う予定でしたが、本日は潮の流れを考慮し、屋外での活動三つを先に行います。午前中に浜辺から網で魚を捕る漁業体験を行います。漁業体験の準備が整うまでの間、海辺の生き物の観察会を開催します。午後はヨットの操縦体験から始めます。`,
    translation: `Pada acara pembelajaran pengalaman laut, petugas memberikan pengumuman. Kegiatan apa yang pertama-tama akan diikuti peserta setelah ini?

Wanita: Terima kasih sudah mengikuti acara "Mari Menikmati Laut". Semula, sebelum berbagai kegiatan praktik, kami berencana mengadakan seminar dalam ruangan tentang makhluk hidup di tepi laut. Namun hari ini, dengan mempertimbangkan arus pasang, tiga kegiatan luar ruangan akan dilakukan lebih dahulu. Pada pagi hari akan ada pengalaman menangkap ikan dengan jaring dari pantai. Sambil menunggu persiapannya selesai, kami akan mengadakan kegiatan pengamatan makhluk hidup di tepi laut. Sore hari akan dimulai dengan pengalaman mengemudikan kapal layar.`,
    rationale: "Urutannya diubah. Sambil menunggu persiapan kegiatan menangkap ikan, peserta langsung mengikuti pengamatan makhluk hidup di tepi laut.",
  },
  {
    sourceId: "3821",
    answer: "D. 自分自身が面白いと感じる絵本",
    transcript: `ラジオでアナウンサーの男の人が本屋の店長にインタビューをしています。店長はどんな絵本を子供に読んであげるといいと言っていますか。

男：絵本専門店のあおい書店の店長、高橋さんにお話を伺います。絵本といってもいろいろなものがありますが、どんな絵本を子供に読んであげたらいいでしょうか。
女：そうですね。子供の年齢や好みを考えたり、何がいいか悩みますよね。教育効果が高い絵本や長い間読まれている名作の絵本を読んであげるという方も多いと思います。私は、親自身が読んで面白いかどうかということに尽きると思います。親が楽しみながら絵本を読んで聞かせることで、子供自身も本に興味、関心を持つようになるのではないでしょうか。
男：そうですね。`,
    translation: `Di radio, penyiar laki-laki mewawancarai pengelola toko buku. Buku cerita seperti apa yang menurut pengelola sebaiknya dibacakan kepada anak?

Pria: Kita berbincang dengan Takahashi, pengelola Toko Buku Aoi yang khusus menjual buku cerita. Ada berbagai macam buku cerita. Buku seperti apa yang sebaiknya dibacakan kepada anak?
Wanita: Orang tua tentu mempertimbangkan usia dan kesukaan anak. Banyak pula yang memilih buku dengan nilai pendidikan tinggi atau karya klasik yang telah lama dibaca. Namun menurut saya, hal terpenting adalah apakah orang tua sendiri merasa buku itu menarik. Ketika orang tua membacakan buku sambil menikmatinya, anak juga akan mulai tertarik pada buku.
Pria: Benar juga.`,
    rationale: "Pengelola menyimpulkan dengan 「親自身が読んで面白いかどうかということに尽きる」, yaitu buku yang menurut orang tua sendiri menarik.",
  },
  {
    sourceId: "3822",
    answer: "C. ふた付きの容器にする",
    transcript: `会社で女の人と部長が話しています。部長は試作品をどのように変えたほうがいいと言っていますか。

女：部長、健康ドリンクの試作品、飲んでいただけましたでしょうか。
男：飲みました。試作品の説明も読みましたよ。今まで若い人をターゲットにしたドリンク商品は多かったけど、高齢者向けに開発したっていう点、斬新でよかったと思うよ。
女：ありがとうございます。高齢者が手軽に栄養が取れるよう、飲むタイプにしました。
男：うん、クッキーのような固形タイプは高齢の方だと食べづらかったりするからいいと思うんだけど、一回で飲む量にしては少し多い気がしたんだけど、どうかな？
女：そうですね。一日で必要な栄養を摂取できるよう、他社の製品と比べると容量が多くなっています。
男：一度に飲みきれない場合があるかもしれないから、キャップで閉められる容器に変えたらどうかな？
女：確かに、そうですね。
男：もう少し甘いほうが好きな人もいるかもしれないけど、個人的にはこれぐらいの甘さのほうが飲みやすかったし、いい商品になると思うから頑張ってね。`,
    translation: `Di perusahaan, seorang pegawai wanita berbicara dengan kepala bagian. Menurut kepala bagian, bagaimana prototipe sebaiknya diubah?

Wanita: Pak, apakah Anda sudah mencoba prototipe minuman kesehatan ini?
Pria: Sudah. Saya juga membaca penjelasannya. Selama ini banyak minuman yang menyasar anak muda, jadi gagasan mengembangkannya untuk lansia terasa baru dan bagus.
Wanita: Terima kasih. Kami membuatnya dalam bentuk minuman agar lansia mudah memperoleh nutrisi.
Pria: Bentuk minuman memang baik karena makanan padat seperti kukis bisa sulit dimakan lansia. Namun, jumlahnya terasa agak banyak untuk diminum sekali.
Wanita: Kapasitasnya lebih besar daripada produk perusahaan lain agar kebutuhan nutrisi sehari terpenuhi.
Pria: Mungkin ada yang tidak mampu menghabiskannya sekaligus. Bagaimana kalau wadahnya diubah menjadi wadah yang dapat ditutup dengan tutup botol?
Wanita: Benar juga.
Pria: Mungkin ada yang suka lebih manis, tetapi menurut saya tingkat kemanisan ini mudah diminum. Semoga menjadi produk yang bagus.`,
    rationale: "Masalahnya bukan bentuk, kapasitas, atau rasa, melainkan kemungkinan minuman tidak habis sekaligus. Solusinya adalah wadah yang bisa ditutup kembali.",
  },
  {
    sourceId: "3823",
    answer: "A. パソコンでイラストをえがく講座",
    transcript: `カルチャーセンターで男の人と受付の女の人が話しています。男の人はどの講座を見学しますか。

男：すみません、絵を習いたいんですが、水曜日、絵の講座は何かやっていますか？
女：水曜日ですね。イラストや油絵の講座などがあります。油絵の講座は油絵専用の道具を使って風景を描くんですが、皆さんかなり本格的に取り組んでいらっしゃいます。
男：はあ。初心者ですし、道具も持っていないので、気軽にできるものがいいんですが。
女：そうですね。気軽なのは色鉛筆で犬とか猫とか動物の絵を専門に描く講座があるんですけど、あいにく先生のご都合で今は開講していないんです。パソコンでイラストを描く講座はどうですか？ 人気ありますよ。
男：パソコンで絵を描くなんてやったことないんですが、大丈夫でしょうか。
女：絵を描くソフトウェアの使い方から始めるので大丈夫だと思います。パソコンやペンタブレットなどの道具は教室に準備してありますので、次の回から始められますよ。今開講している中で一番気軽に始められるのは、はがき絵の講座ですけど、はがきに季節の花を描くんですが、ほかの曜日しかないんです。
男：そうですか、わかりました。じゃ、すぐに始められる講座を一度見学させてもらえますか？`,
    translation: `Di pusat kebudayaan, seorang pria berbicara dengan resepsionis wanita. Kelas mana yang akan diamati pria itu?

Pria: Saya ingin belajar menggambar. Apakah ada kelas menggambar pada hari Rabu?
Wanita: Ada kelas ilustrasi dan lukisan cat minyak. Kelas cat minyak memakai peralatan khusus untuk melukis pemandangan dan para pesertanya menekuninya dengan serius.
Pria: Saya pemula dan tidak punya peralatan, jadi saya ingin yang mudah dimulai.
Wanita: Ada kelas menggambar hewan dengan pensil warna, tetapi sekarang tidak dibuka karena keadaan pengajarnya. Bagaimana dengan kelas ilustrasi menggunakan komputer? Kelas itu populer.
Pria: Saya belum pernah menggambar dengan komputer. Apakah tidak masalah?
Wanita: Dimulai dari cara memakai perangkat lunak, jadi tidak masalah. Komputer dan pen tablet tersedia di kelas sehingga Anda bisa mulai pada pertemuan berikutnya. Kelas melukis kartu pos juga mudah dimulai, tetapi hanya ada pada hari lain.
Pria: Baik. Kalau begitu, boleh saya mengamati sekali kelas yang bisa segera saya mulai?`,
    rationale: "Syaratnya hari Rabu, cocok untuk pemula, peralatan tersedia, dan dapat segera dimulai. Semua itu hanya dipenuhi kelas ilustrasi dengan komputer.",
  },
  {
    sourceId: "3824",
    answer: "A. 設計変更の依頼に応じたこと",
    transcript: `ばねの工場で男の人と女の人が話しています。男の人は仕事の相手に何を高く評価してもらえたと言っていますか。

男：北山工業にソファのばね、納品してきました。
女：お疲れ様です。反応どうでした？
男：北山工業さんの急な要望に対応できたこと、高く評価してもらえましたよ。おかげで、ほかの部品の試作品も作ってほしいって言ってもらえたんです。
女：それはよかったです。加工開始日のぎりぎりで設計を変更して苦労しましたよね。ただ、うちの工場、デジタル化が進んだから加工にかかる時間は前よりも短くなりましたね。
男：ええ、本当に。予定より早く納品できてよかったですよね。北山工業での品質検査、結果は明後日出るそうです。品質についても評価が高いといいですけど。
女：そうですね。`,
    translation: `Di pabrik pegas, seorang pria berbicara dengan seorang wanita. Menurut pria itu, hal apa yang sangat dihargai oleh mitra kerjanya?

Pria: Saya sudah mengirim pegas sofa ke Industri Kitayama.
Wanita: Terima kasih. Bagaimana tanggapan mereka?
Pria: Mereka sangat menghargai bahwa kita mampu memenuhi permintaan mendadak mereka. Karena itu, mereka juga meminta kita membuat prototipe komponen lain.
Wanita: Syukurlah. Kita kesulitan karena desain diubah tepat menjelang hari mulai produksi. Namun digitalisasi pabrik membuat waktu pemrosesan lebih singkat daripada sebelumnya.
Pria: Benar. Syukurlah kita bisa mengirim lebih cepat dari jadwal. Hasil pemeriksaan kualitas di Industri Kitayama baru keluar lusa. Semoga kualitasnya juga dinilai tinggi.
Wanita: Semoga.`,
    rationale: "Yang sudah dinilai tinggi adalah kemampuan menanggapi permintaan perubahan desain yang mendadak. Pengiriman cepat dan kualitas disebutkan, tetapi bukan sebagai penilaian yang sudah diterima.",
  },
  {
    sourceId: "3825",
    answer: "A. ターゲットにした人が動画を見たか",
    transcript: `会社で男の人と部長がある宣伝動画について話しています。部長がこの宣伝動画についての分析で一番重視しているのは何ですか。

男：部長、インターネットで流している新しい化粧品の宣伝用の動画なんですが、視聴状況の分析結果、来週には出せると思います。
女：ああ、あの十代、二十代の男性をターゲットにした化粧品ね。
男：はい。
女：この商品、動画の制作に力を入れた分、再生回数はやっぱり気になるね。目標に達しているといいけど。あ、それから動画に多言語の字幕も付けてたよね？ 今後の戦略の参考にもなるから、念のため海外での再生についても分析お願いね。
男：はい、視聴者の国別の再生数ですね。あとは年齢や性別も分析します。
女：ええ。それから、ちゃんとみんな最後まで見てくれてるのかわかる？ 商品が最後に出てくるから、最後まで見てほしいんだ。
男：それも重要ですよね。調べます。
女：いろんな分析項目あるけど、狙い通りの人たちが見てくれたかどうかがこの商品の運命を決めると思ってるんで、よろしくね。
男：はい。`,
    translation: `Di perusahaan, seorang pria dan kepala bagian membicarakan video iklan. Apa yang paling dipentingkan kepala bagian dalam analisis video tersebut?

Pria: Hasil analisis penayangan video iklan kosmetik baru di internet sepertinya bisa saya serahkan minggu depan.
Wanita: Kosmetik yang menyasar pria usia belasan dan dua puluhan itu, ya.
Pria: Ya.
Wanita: Karena banyak tenaga dicurahkan untuk membuat videonya, jumlah pemutaran tentu menarik perhatian. Semoga mencapai target. Videonya juga diberi teks dalam berbagai bahasa. Untuk strategi berikutnya, analisis juga pemutaran dari luar negeri.
Pria: Baik, jumlah pemutaran menurut negara. Saya juga akan menganalisis usia dan jenis kelamin.
Wanita: Apakah kita bisa mengetahui apakah orang menonton sampai akhir? Produk baru muncul di bagian akhir, jadi saya ingin mereka menontonnya sampai selesai.
Pria: Itu juga penting. Akan saya periksa.
Wanita: Ada banyak unsur analisis, tetapi menurut saya nasib produk ini ditentukan oleh apakah orang yang kita sasar benar-benar menontonnya.
Pria: Baik.`,
    rationale: "Walaupun jumlah pemutaran, negara, dan durasi tonton dibahas, kalimat penutup menegaskan prioritas utama: apakah penontonnya sesuai dengan target usia dan jenis kelamin.",
  },
  {
    sourceId: "3826",
    answer: "C. 一般にあまり知られていない魚",
    transcript: `テレビで漁師が話しています。漁師は、釣っても市場に出ない魚の中で最も多いのはどんな魚だと言っていますか。

男：魚を取っても、すべてが市場に出るわけではありません。いわゆる未利用魚というものです。サイズが規格外で食べにくいので市場では不人気なんです。それから、漁獲量が十分でないと流通に乗せにくく、反対に多く取れすぎて売れ残る可能性が高いものも敬遠されがちです。あと、知名度が低い魚。占める割合はこれが何より大きいんですね。姿形に馴染みのあるもののほうにお客さんの手は伸びやすいんです。また、棘があって調理が面倒なものも避けられることが多いです。`,
    translation: `Di televisi, seorang nelayan berbicara. Menurut nelayan itu, jenis ikan apa yang paling banyak di antara ikan yang tertangkap tetapi tidak masuk ke pasar?

Pria: Tidak semua ikan yang ditangkap masuk ke pasar. Ikan seperti itu disebut ikan yang belum dimanfaatkan. Ada ikan yang ukurannya tidak sesuai standar dan sulit dimakan sehingga tidak populer di pasar. Jika jumlah tangkapannya tidak cukup, ikan juga sulit dimasukkan ke jalur distribusi. Sebaliknya, ikan yang tertangkap terlalu banyak dan berisiko tidak terjual juga cenderung dihindari. Selain itu ada ikan yang kurang dikenal. Kelompok inilah yang proporsinya paling besar. Pembeli lebih mudah memilih ikan dengan bentuk yang sudah akrab. Ikan yang berduri dan merepotkan untuk dimasak juga sering dihindari.`,
    rationale: "Penutur menyatakan secara langsung bahwa bagian terbesar adalah 「知名度が低い魚」, yaitu ikan yang kurang dikenal masyarakat umum.",
  },
  {
    sourceId: "3856",
    answer: "D. 講座4番",
    transcript: `ラジオでアナウンサーが夏の夜空を楽しむ講座について話しています。

女1：山川市にある科学館では来月、夏の夜空を楽しむための四つの講座を開くそうです。講座一番はオリジナルの星座作り。星空の写真を見ながら自分たちで星をつなぎ合わせて自由に形を作り、名前を付けたり星座の物語を作ったりします。講座二番は星空の撮影。露出時間を長く設定できるカメラと三脚さえあれば、意外と簡単に星空を撮影できるそうですよ。講座三番は流れ星の観察です。来月中旬は深夜の夜空に星が降り注ぐ数年に一度の貴重な機会です。ゆっくり眺めながら星に願い事をするのも素敵ですね。最後、講座四番は地球を回る国際宇宙ステーションの観察です。国際宇宙ステーションは、実は日没後のある時間、ある方角に肉眼で見ることができるんだそうですよ。
男：どれか一緒に参加しようよ。参加したいのあった？
女2：うーん、星座を作るよりは実際に見るほうがいいかな。あと、星空の写真は自分でも時々撮るから、違うのがいいな。
男：すごいね。国際宇宙ステーションも撮ったことある？
女2：ううん、まだ見たこともないの。だから、この講座に参加して見てみたいな。
男：そっか。でも、そっちより星をメインで見るやつのほうがいいな。
女2：そうだね。めったにないチャンスだもんね。それにしよう！

質問1：女の人が最初に参加してみたいと思ったのは、どの講座ですか。`,
    translation: `Di radio, penyiar menjelaskan kelas-kelas untuk menikmati langit malam musim panas.

Wanita 1: Bulan depan, museum sains di Kota Yamakawa akan membuka empat kelas. Kelas 1 membuat rasi bintang orisinal dengan menghubungkan bintang pada foto, memberi nama, dan membuat ceritanya. Kelas 2 memotret langit berbintang dengan kamera yang bisa memakai waktu pencahayaan panjang dan tripod. Kelas 3 mengamati meteor. Pertengahan bulan depan merupakan kesempatan langka yang hanya terjadi beberapa tahun sekali untuk melihat meteor berjatuhan di langit tengah malam. Kelas 4 mengamati Stasiun Luar Angkasa Internasional yang mengorbit bumi. Pada waktu dan arah tertentu setelah matahari terbenam, stasiun itu dapat dilihat dengan mata telanjang.
Pria: Mari ikut salah satunya bersama. Ada yang ingin kamu ikuti?
Wanita 2: Daripada membuat rasi, aku lebih ingin melihat sesuatu secara langsung. Aku juga kadang memotret langit berbintang, jadi ingin kegiatan yang berbeda.
Pria: Hebat. Pernah memotret Stasiun Luar Angkasa Internasional?
Wanita 2: Belum, bahkan belum pernah melihatnya. Karena itu, aku ingin mengikuti kelas ini dan melihatnya.
Pria: Begitu. Tetapi daripada itu, aku lebih ingin kelas yang berfokus pada bintang.
Wanita 2: Benar. Kesempatannya jarang. Mari pilih itu.

Pertanyaan 1: Kelas mana yang pada awalnya ingin diikuti oleh wanita itu?`,
    rationale: "Sebelum berdiskusi dengan pria, wanita mengatakan belum pernah melihat Stasiun Luar Angkasa Internasional dan ingin mengikuti kelas tersebut. Itu adalah kelas 4.",
  },
  {
    sourceId: "3857",
    answer: "C. 講座3番",
    transcript: `ラジオでアナウンサーが夏の夜空を楽しむ講座について話しています。

女1：山川市にある科学館では来月、夏の夜空を楽しむための四つの講座を開くそうです。講座一番はオリジナルの星座作り。星空の写真を見ながら自分たちで星をつなぎ合わせて自由に形を作り、名前を付けたり星座の物語を作ったりします。講座二番は星空の撮影。露出時間を長く設定できるカメラと三脚さえあれば、意外と簡単に星空を撮影できるそうですよ。講座三番は流れ星の観察です。来月中旬は深夜の夜空に星が降り注ぐ数年に一度の貴重な機会です。ゆっくり眺めながら星に願い事をするのも素敵ですね。最後、講座四番は地球を回る国際宇宙ステーションの観察です。国際宇宙ステーションは、実は日没後のある時間、ある方角に肉眼で見ることができるんだそうですよ。
男：どれか一緒に参加しようよ。参加したいのあった？
女2：うーん、星座を作るよりは実際に見るほうがいいかな。あと、星空の写真は自分でも時々撮るから、違うのがいいな。
男：すごいね。国際宇宙ステーションも撮ったことある？
女2：ううん、まだ見たこともないの。だから、この講座に参加して見てみたいな。
男：そっか。でも、そっちより星をメインで見るやつのほうがいいな。
女2：そうだね。めったにないチャンスだもんね。それにしよう！

質問2：二人はどの講座に参加することにしましたか。`,
    translation: `Di radio, penyiar menjelaskan kelas-kelas untuk menikmati langit malam musim panas.

Wanita 1: Bulan depan, museum sains di Kota Yamakawa akan membuka empat kelas. Kelas 1 membuat rasi bintang orisinal. Kelas 2 memotret langit berbintang. Kelas 3 mengamati meteor; pertengahan bulan depan merupakan kesempatan langka yang hanya terjadi beberapa tahun sekali untuk melihat meteor berjatuhan di langit tengah malam. Kelas 4 mengamati Stasiun Luar Angkasa Internasional yang dapat dilihat dengan mata telanjang setelah matahari terbenam.
Pria: Mari ikut salah satunya bersama. Ada yang ingin kamu ikuti?
Wanita 2: Daripada membuat rasi, aku lebih ingin melihat sesuatu secara langsung. Aku juga kadang memotret langit berbintang, jadi ingin kegiatan yang berbeda.
Pria: Pernah memotret Stasiun Luar Angkasa Internasional?
Wanita 2: Belum, bahkan belum pernah melihatnya. Karena itu, aku ingin mengikuti kelas ini.
Pria: Begitu. Tetapi daripada itu, aku lebih ingin kelas yang berfokus pada bintang.
Wanita 2: Benar. Kesempatannya jarang. Mari pilih itu.

Pertanyaan 2: Kelas mana yang akhirnya mereka putuskan untuk diikuti bersama?`,
    rationale: "Mereka akhirnya memilih kegiatan yang berfokus pada bintang dan merupakan kesempatan langka, yaitu pengamatan meteor pada kelas 3.",
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphs(value) {
  return value
    .trim()
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br />")}</p>`)
    .join("");
}

function explanationHtml(entry) {
  return [
    "<h2>Jawaban yang Benar</h2>",
    `<p><strong>${escapeHtml(entry.answer)}</strong></p>`,
    "<h2>Transkrip Audio (Jepang)</h2>",
    paragraphs(entry.transcript),
    "<h2>Terjemahan (Indonesia)</h2>",
    paragraphs(entry.translation),
    "<h2>Pembahasan</h2>",
    `<p>${escapeHtml(entry.rationale)}</p>`,
  ].join("");
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const sql = postgres(process.env.DATABASE_URL, { max: 1 });

try {
  const result = await sql.begin(async (tx) => {
    let sourceUpdated = 0;
    let snapshotsUpdated = 0;

    for (const entry of entries) {
      const id = `nihonez-n1-jlpt-n1-mock-test-july-2024-${entry.sourceId}`;
      const explanation = explanationHtml(entry);
      const sourceRows = await tx`
        update nihonez_questions
        set explanation_id = ${explanation},
            explanation_status = 'manual_transcript',
            explanation_source = ${SOURCE_URL},
            explanation_translated_at = now(),
            explanation_translation_version = 'manual-listening-transcript-id-v1',
            explanation_translation_provider = 'manual-transcription-id'
        where id = ${id}
          and level = 'N1'
          and section_code = 'listening'
        returning id
      `;

      if (sourceRows.length !== 1) {
        throw new Error(`Expected one source row for ${id}, got ${sourceRows.length}`);
      }

      sourceUpdated += sourceRows.length;
      const snapshotRows = await tx`
        update jlpt_mock_exam_attempt_questions
        set explanation = ${explanation}
        where source_question_id = ${id}
        returning id
      `;
      snapshotsUpdated += snapshotRows.length;
    }

    return { sourceUpdated, snapshotsUpdated };
  });

  const verification = await sql`
    select
      count(*)::int as total,
      count(*) filter (
        where explanation_id like '%<h2>Transkrip Audio (Jepang)</h2>%'
          and explanation_id like '%<h2>Terjemahan (Indonesia)</h2>%'
      )::int as complete
    from nihonez_questions
    where level = 'N1'
      and section_code = 'listening'
      and test_name ilike '%July 2024%'
  `;

  console.log(JSON.stringify({ ...result, verification: verification[0] }, null, 2));
} finally {
  await sql.end();
}
