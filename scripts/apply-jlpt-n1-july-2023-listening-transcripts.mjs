import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-july-2023";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2023/";
const TRANSCRIPT_SOURCE = "http://aixinjp.com/a/lianxifangshi/zhentidaan/2023/0704/1079.html";
const DATA_PATH = "scripts/data/jlpt-n1-july-2023-listening-transcripts.json";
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
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4488", mondai: 1, number: 1, answer: "A",
    options: ["話し合いの進行をする", "調理器具を借りてくる", "ほかのサークルの情報を集める", "ミーティングの記録をとる"],
    questionJa: "男の学生は明日、何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan mahasiswa pria besok?",
    optionTranslations: ["Memimpin diskusi", "Meminjam alat masak", "Mengumpulkan informasi klub lain", "Mencatat notulen rapat"],
    translation: `Narator: Mahasiswa pria dan mahasiswi berbicara melalui telepon. Apa yang harus dilakukan mahasiswa pria besok?
Wanita: Halo, Ito-kun? Aku Tanaka. Aku tiba-tiba tidak bisa hadir rapat klub besok, bisa tolong gantikan memimpin?
Pria: Oh, begitu. Oke. Jadi, agendanya tentang "kedai yang akan dibuka klub di festival sekolah" kan?
Wanita: Ya, tahun ini sudah diputuskan untuk membuka kedai makanan, tapi aku ingin semua orang berdiskusi dan mengajukan kandidat jenis makanan apa.
Pria: Kandidat makanan ya. Oke.
Wanita: Tolong juga minta mereka memikirkan bahan makanan dan alat masak yang perlu dipinjam. Selain itu, informasi tentang kedai klub lain juga harus dikumpulkan, dan minta seseorang mencatat rapatnya.
Pria: Ya, catatan akan Kumai-san yang buat.
Wanita: Terima kasih. Ya, tolong ya.

Apa yang harus dilakukan mahasiswa pria besok?`,
    rationale: "Mahasiswi meminta mahasiswa pria untuk memimpin rapat klub besok menggantikannya. Ia diminta memimpin diskusi tentang kedai festival, mengumpulkan pendapat tentang kandidat makanan, bahan, dan alat masak, serta mengumpulkan informasi klub lain. Catatan rapat akan diurus oleh Kumai-san, jadi tugas utamanya adalah memimpin diskusi. Jawaban A benar.",
    points: ["代わりに仕切ってくれない berarti tolong gantikan memimpin.", "候補を挙げてもらいたい berarti minta semua mengajukan kandidat.", "記録は山下さんに取ってもらうよ berarti catatan oleh Kumai-san, bukan tugasnya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4489", mondai: 1, number: 2, answer: "C",
    options: ["食事会を計画する", "若い社員の希望を調査する", "アンケートの案を作る", "ベテラン社員の意見を聞く"],
    questionJa: "男の人はこの後まず何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan pria pertama-tama setelah ini?",
    optionTranslations: ["Merencanakan jamuan makan", "Menyurvei keinginan karyawan muda", "Membuat rencana kuesioner", "Mendengar pendapat karyawan senior"],
    translation: `Narator: Di kantor, seorang pria dan kepala divisi wanita berbicara. Apa yang harus dilakukan pria pertama-tama setelah ini?
Pria: Kacō, tentang rencana untuk meningkatkan interaksi karyawan...
Wanita: Oh, soal yang kamu diminta mengajukan pengganti jamuan makan itu ya.
Pria: Ya. Saya pikir kalau hanya ide saya sendiri kurang bervariasi, jadi saya bertanya kepada karyawan muda lain dan banyak ide bermunculan, saya sudah merangkumnya dalam daftar. Ini.
Wanita: Ini bisa digunakan untuk kuesioner ya. Mari kita gunakan ini untuk menyelidiki keinginan semua karyawan.
Pria: Kalau membuat item pertanyaan dari ini, jumlahnya akan cukup banyak tapi...
Wanita: Bukan soal jumlahnya. Tapi kalau keinginan semua orang sudah didengar tapi dari segi biaya dan tenaga tidak mungkin direalisasikan, itu tidak ada gunanya. Jadi tolong teliti bagian itu dan buang yang tidak realistis, lalu buat rencananya.
Pria: Ya. Oh, satu lagi, saya khawatir pendapatnya condong ke generasi saya. Lebih baik kalau pendapat karyawan senior dan rentang usia yang lebih luas juga dimasukkan...
Wanita: Saya sendiri ingin maju dengan ide karyawan muda, jadi jangan khawatir soal itu.
Pria: Baik, saya mengerti.

Apa yang harus dilakukan pria pertama-tama setelah ini?`,
    rationale: "Kepala divisi meminta pria untuk menggunakan daftar ide yang sudah dikumpulkan sebagai dasar kuesioner, lalu meneliti mana yang realistis dari segi biaya dan tenaga, membuang yang tidak mungkin, dan membuat rencana (案を作ってもらえますか). Kepala divisi juga mengatakan tidak perlu menambah pendapat karyawan senior. Jawaban C benar.",
    points: ["これを基に社員全員の希望を調べましょう berarti gunakan ini untuk menyelidiki keinginan.", "検討して無理じゃないと思うものは外して案を作って berarti teliti dan buat rencana.", "そこは気にしないでください berarti tidak perlu khawatir soal karyawan senior."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4490", mondai: 1, number: 3, answer: "B",
    options: ["目線を下げないようにする", "ひじを後ろに引き上げる", "背中が丸まらないようにする", "体の重心の左右のバランスをとる"],
    questionJa: "男の人はこれからは走る時の姿勢をどのように変えなければなりませんか。",
    questionId: "Bagaimana pria harus mengubah postur larinya mulai sekarang?",
    optionTranslations: ["Menjaga agar pandangan tidak turun", "Mengayunkan siku ke belakang", "Menjaga punggung agar tidak bungkuk", "Menjaga keseimbangan berat badan kiri-kanan"],
    translation: `Narator: Di gym, seorang pria dan instruktur wanita berbicara tentang postur saat berlari. Bagaimana pria harus mengubah postur larinya mulai sekarang?
Pria: Sensei, bagaimana cara lari saya?
Wanita: Kerja bagus. Saya sudah merekam form lari Anda, jadi hari ini mari kita lihat bersama sambil fokus pada tubuh bagian atas.
Pria: Ya, tolong.
Wanita: Pertama, garis pandang. Ini juga mempengaruhi postur yang benar, tapi garis pandang Anda tidak turun dan terjaga tinggi. Selanjutnya cara mengayunkan tangan, karena berhubungan dengan gerakan kaki, ini penting. Kalau siku diayunkan lebih besar ke belakang, ke arah punggung, kaki akan lebih mudah terdorong ke depan.
Pria: Oh begitu. Saya mengerti.
Wanita: Punggung tidak bungkuk, rileks dan posturnya bagus. Keseimbangan berat badan kiri-kanan juga sudah terjaga. Kalau keseimbangan kiri-kanan buruk, sepatu satu sisi akan lebih cepat aus loh.
Pria: Ya.

Bagaimana pria harus mengubah postur larinya mulai sekarang?`,
    rationale: "Garis pandang sudah terjaga tinggi (tidak perlu diubah), punggung tidak bungkuk (tidak perlu diubah), keseimbangan kiri-kanan juga sudah baik (tidak perlu diubah). Satu-satunya yang perlu diubah adalah cara mengayunkan tangan: siku harus diayunkan lebih besar ke belakang. Jawaban B benar.",
    points: ["目線が下がらず高く保てています berarti garis pandang sudah baik.", "もう少し肘を後ろ、背中のほうに大きく振る berarti siku perlu diayunkan lebih ke belakang.", "背中は丸まっておらず、リラックスしていい姿勢 berarti punggung sudah baik."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4491", mondai: 1, number: 4, answer: "A",
    options: ["山川駅の利用データを足す", "地域住民の年代を調べる", "売上予測を修正する", "店内のデザインを変更する"],
    questionJa: "女の人はこの後、まず何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan wanita pertama-tama setelah ini?",
    optionTranslations: ["Menambah data pengguna Stasiun Yamakawa", "Meneliti usia penduduk sekitar", "Memperbaiki prediksi penjualan", "Mengubah desain interior toko"],
    translation: `Narator: Di kantor, seorang pria dan wanita berbicara. Apa yang harus dilakukan wanita pertama-tama setelah ini?
Pria: Uchida-san, soal rencana pembukaan toko baru restoran, sebelum rapat perencanaan berikutnya, tolong tambahkan data tentang pengguna Stasiun Yamakawa yang terdekat.
Wanita: Rencana pembukaan toko yang saya kirim via email minggu lalu?
Pria: Ya. Dari data analisis populasi wilayah sekitar sudah jelas bahwa banyak keluarga tinggal di daerah itu, tapi analisis itu saja tidak tahu untuk tujuan apa orang menggunakan stasiun, jadi saya ingin tahu perubahan jumlah pengguna hari kerja dan akhir pekan.
Wanita: Baik. Ada bagian lain yang perlu diperbaiki?
Pria: Ehm, soal prediksi penjualan toko baru, itu kan sebelumnya sudah saya sampaikan untuk ditinjau ulang?
Wanita: Oh, ya. Sudah saya perbaiki.
Pria: Ya. Rencana kali ini sudah mengoreksi angka berdasarkan pendapatan toko sekitar, jadi di rapat berikutnya saya rasa tidak akan ada kekhawatiran.
Wanita: Begitu? Terima kasih.
Pria: Soal desain interior toko baru, itu akan dibahas detail di rapat, jadi kalau mau mengubah juga setelah itu ya.
Wanita: Baik, saya mengerti.

Apa yang harus dilakukan wanita pertama-tama setelah ini?`,
    rationale: "Prediksi penjualan sudah diperbaiki. Desain interior akan dibahas di rapat nanti, belum perlu diubah. Yang diminta pria adalah menambahkan data pengguna Stasiun Yamakawa ke rencana sebelum rapat berikutnya. Jawaban A benar.",
    points: ["山川駅の利用者に関するデータも付け加えてくれるかな berarti diminta menambah data stasiun.", "直しました berarti prediksi penjualan sudah diperbaiki.", "デザイン案については会議で細かく詰めていく berarti desain dibahas nanti di rapat."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4492", mondai: 1, number: 5, answer: "C",
    options: ["炭に火をつける", "かなづちでくぎをたたく", "平らな石を探す", "保護メガネをつける"],
    questionJa: "参加者はこの後、まず何をしますか。",
    questionId: "Apa yang akan dilakukan peserta pertama-tama setelah ini?",
    optionTranslations: ["Menyalakan arang", "Memalu paku dengan palu", "Mencari batu yang datar", "Memakai kacamata pelindung"],
    translation: `Narator: Dalam kegiatan luar ruangan, seorang instruktur menjelaskan cara membuat pisau. Apa yang akan dilakukan peserta pertama-tama setelah ini?
Pria: Hari ini kita akan melakukan kegiatan di sungai ini. Paku terbuat dari besi, jadi kalau dipanaskan bisa diubah bentuknya. Hari ini kita akan membuat pisau dari paku berukuran besar sekitar 15cm. Urutan langkahnya adalah: menyalakan arang, memanaskan paku dengan api itu, memalu berkali-kali dengan palu, mendinginkan, mengasah. Kita akan bekerja dengan urutan itu. Untuk memalu dengan palu, batu yang datar dan stabil sangat diperlukan. Tolong cari yang cocok di sungai. Begitu mulai memanaskan paku, kita tidak bisa jauh dari api, jadi siapkan sebelumnya. Begitu siap, kita nyalakan arang. Oh, sebelum memalu paku, jangan lupa pakai kacamata pelindung.

Apa yang akan dilakukan peserta pertama-tama setelah ini?`,
    rationale: "Urutan kerja adalah menyalakan arang → memanaskan paku → memalu → mendinginkan → mengasah. Namun, untuk memalu diperlukan batu yang datar dan stabil, dan begitu memanaskan paku tidak bisa jauh dari api. Jadi peserta harus terlebih dahulu mencari batu yang datar di sungai sebelum menyalakan arang. Jawaban C benar.",
    points: ["金づちで叩くには安定感のある平らな石が不可欠 berarti batu datar sangat diperlukan.", "事前に用意しておきます berarti siapkan sebelumnya karena tidak bisa jauh dari api.", "準備が出来次第、炭に火をつけます berarti arang dinyalakan setelah siap."],
  },
  // ─── 問題2 (6 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4493", mondai: 2, number: 1, answer: "B",
    options: ["広い場所が確保できるか", "機材の数を十分にそろえられるか", "新しいぼうえんきょうを使いこなせるか", "星座をわかりやすく解説できるか"],
    questionJa: "男の人はこの観賞会について何が心配だと言っていますか。",
    questionId: "Apa yang dikatakan pria tentang kekhawatirannya terhadap acara pengamatan ini?",
    optionTranslations: ["Apakah tempat yang luas bisa diamankan", "Apakah jumlah peralatan cukup tersedia", "Apakah bisa menguasai teleskop baru", "Apakah bisa menjelaskan rasi bintang dengan mudah"],
    translation: `Narator: Seorang wanita dan pria berbicara tentang acara pengamatan bintang. Apa yang dikatakan pria tentang kekhawatirannya?
Wanita: Nomura-san. Acara pengamatan bintang yang Nomura-san rencanakan, hari Sabtu ini kan? Saya akan ikut bersama anak. Mohon ya.
Pria: Sama-sama. Tempatnya Taman Nishiyama, agak jauh tapi bintangnya terlihat jelas. Tapi kali ini, anak-anak dan dewasa sekitar 30 orang akan berkumpul, sedikit lebih banyak dari biasanya...
Wanita: Begitu? Taman Nishiyama itu luas?
Pria: Ya, cukup luas. Saya akan membawa2 teleskop pribadi, tapi agar semua orang bisa melihat secara adil, saya butuh satu lagi. Sudah minta tolong teman tapi belum ada jawaban, jadi khawatir.
Wanita: Kalau peserta bertambah memang berat ya. Teleskop yang baru dibawa?
Pria: Ya, satu unit itu. Saya khawatir bisa menguasainya atau tidak, tapi operasinya hampir sama dengan yang lama.
Wanita: Begitu ya. Saya menantikan penjelasan bintang Nomura-san.
Pria: Ya, kali ini anak-anak banyak, jadi saya akan jelaskan agar anak-anak juga mengerti.

Apa yang dikatakan pria tentang kekhawatirannya terhadap acara pengamatan ini?`,
    rationale: "Pria memiliki 2 teleskop pribadi, tapi agar30 peserta bisa melihat secara adil ia butuh satu lagi. Ia sudah minta tolong teman tapi belum ada jawaban, sehingga khawatir. Tempat luas, teleskop baru bisa dioperasikan. Kekhawatirannya adalah jumlah peralatan (teleskop) yang belum cukup. Jawaban B benar.",
    points: ["みんなが公平に覗けるようにもう１台欲しい berarti butuh satu teleskop lagi.", "仲間に頼んでるんだけど、まだ返事が来なくて berarti teman belum menjawab.", "操作自体は前から持ってるのとほぼ変わりなかった berarti operasi teleskop baru tidak masalah."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4494", mondai: 2, number: 2, answer: "A",
    options: ["商品の開発を任せたこと", "基本的な仕事の大切さを理解してもらったこと", "せんぱいとチームを組ませたこと", "給料を上げたこと"],
    questionJa: "男の人は何をしたことで若い職人の意欲を引き出せたと言っていますか。",
    questionId: "Apa yang dilakukan pria sehingga bisa memotivasi pengrajin muda menurut pengakuannya?",
    optionTranslations: ["Menyerahkan pengembangan produk kepada mereka", "Membuat mereka memahami pentingnya pekerjaan dasar", "Membentuk tim dengan senior", "Menaikkan gaji"],
    translation: `Narator: Di pertemuan pemilik toko di distrik perbelanjaan, seorang wanita dan pria berbicara. Apa yang dilakukan pria sehingga bisa memotivasi pengrajin muda?
Wanita: Honda-san. Kemarin saya beli kue di toko Honda-san, dan terlihat suasana dapurnya. Pengrajin muda bekerja dengan sangat bersemangat ya.
Pria: Oh, terima kasih. Toko kami membuat kue musiman yang berganti setiap bulan kan. Semuanya mulai dari mengajukan ide, pembelian bahan, sampai produksi saya serahkan kepada staf muda.
Wanita: Wah.
Pria: Ternyata itu menjadi motivasi bagi mereka. Selama ini mereka hanya melakukan persiapan bahan dan membereskan peralatan, dan kalau itu-itu saja terasa monoton dan tidak merasa bermakna.
Wanita: Padahal pekerjaan dasar seperti itu sebenarnya penting ya.
Pria: Ya. Nah, sejak menangani pengembangan, rasa tanggung jawab mereka muncul. Untuk menghasilkan kue yang enak, pekerjaan dasar pun dilakukan lebih teliti dari sebelumnya. Kalau tidak tahu, mereka minta saran dari senior.
Wanita: Bagi pengrajin senior juga jadi pembelajaran yang baik ya.
Pria: Ya. Penjualan kue musiman juga sedikit demi sedikit meningkat, dan saya sedang memikirkan untuk merefleksikannya ke gaji semua orang.

Apa yang dilakukan pria sehingga bisa memotivasi pengrajin muda?`,
    rationale: "Pria menyerahkan seluruh proses pengembangan kue musiman (ide, pembelian bahan, produksi) kepada staf muda. Sebelumnya mereka hanya melakukan persiapan bahan dan membereskan peralatan yang monoton. Dengan menangani pengembangan, mereka merasa bermakna dan rasa tanggung jawab muncul. Jawaban A benar.",
    points: ["アイディア出すところから、仕入れ、製造まで全部若手のスタッフにやってもらうようにした berarti semuanya diserahkan ke staf muda.", "そればっかりだと単調すぎてやりがいを感じられなかった berarti pekerjaan lama terasa monoton.", "開発をやるようになって責任感も出てきました berarti tanggung jawab muncul setelah menangani pengembangan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4495", mondai: 2, number: 3, answer: "D",
    options: ["なるべく小さいときから始めさせること", "憧れの選手を目標とさせること", "けがを乗り越えさせること", "体の発達に合った練習をさせること"],
    questionJa: "専門家は子供へのスポーツの指導で大切なことは何だと言っていますか。",
    questionId: "Apa yang dikatakan ahli tentang hal penting dalam melatih olahraga untuk anak-anak?",
    optionTranslations: ["Membiarkan mereka memulai sedini mungkin", "Menjadikan atlet idola sebagai target", "Membiarkan mereka melewati cedera", "Melatih sesuai perkembangan tubuh anak"],
    translation: `Narator: Di ceramah, seorang ahli panduan olahraga berbicara. Apa yang dikatakan ahli tentang hal penting dalam melatih olahraga untuk anak-anak?
Wanita: Di antara atlet profesional, tidak sedikit yang mengatakan mereka telah tekun berolahraga sejak kecil. Dan anak-anak yang memulai baseball atau sepak bola karena mengidolakan atlet profesional juga banyak. Ada anak yang benar-benar bertekad menjadi pro dan berlatih keras sejak kecil. Namun di sisi lain, banyak anak yang cedera dan menderita karena berlatih berlebihan pada tahap tubuh yang belum berkembang. Memang benar bahwa melalui latihan keraslah kita bisa meraih kejayaan, tetapi latihan itu harus sesuai dengan tahap pertumbuhan. Pelatih dan orang dewasa di sekitar dituntut untuk memahami itu dengan baik.

Apa yang dikatakan ahli tentang hal penting dalam melatih olahraga untuk anak-anak?`,
    rationale: "Ahli menjelaskan bahwa banyak anak cedera karena berlatih berlebihan saat tubuh belum berkembang. Latihan keras memang diperlukan untuk meraih kejayaan, TETAPI harus sesuai dengan tahap pertumbuhan (成長に応じたものでなければなりません). Pelatih dan orang dewasa harus memahami ini. Jawaban D benar.",
    points: ["体が未発達の段階で過度な練習を行うことで怪我をし、苦しむ子供も多い berarti banyak anak cedera karena latihan berlebihan.", "練習は成長に応じたものでなければなりません berarti latihan harus sesuai pertumbuhan.", "指導者や周囲の大人たちがそれをよく理解することが求められています berarti pelatih harus memahami."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4496", mondai: 2, number: 4, answer: "A",
    options: ["歴史のある建物の活用", "最新の自動貸し出しシステム", "外の光を広く取り入れられる窓", "段差がない設計"],
    questionJa: "館長はこの図書館にしかない特徴は何だと言っていますか。",
    questionId: "Apa yang dikatakan kepala perpustakaan sebagai ciri khas yang hanya dimiliki perpustakaan ini?",
    optionTranslations: ["Pemanfaatan bangunan bersejarah", "Sistem peminjaman otomatis terbaru", "Jendela yang bisa menyerap cahaya dari luar", "Desain tanpa perbedaan tinggi"],
    translation: `Narator: Di televisi, pembawa acara pria mewawancarai kepala perpustakaan. Apa yang dikatakan kepala perpustakaan sebagai ciri khas yang hanya dimiliki perpustakaan ini?
Pria: Hari ini saya di perpustakaan yang baru dibuka. Kepala perpustakaan Yoshida-san. Dinding batunya megah ya.
Wanita: Ya. Perpustakaan ini menghormati sejarah daerah dan menggunakan dinding bangunan yang memiliki nilai sejarah. Menggunakan bagian bangunan lama untuk perpustakaan baru adalah ciri khas yang belum pernah ada sebelumnya.
Pria: Indah ya. Begitu masuk langsung ada mesin peminjaman ya.
Wanita: Ya, belakangan banyak perpustakaan yang memasang, dan kami juga memasang yang terbaru. Berkat ini, peminjaman dan pengembalian buku menjadi sangat lancar.
Pria: Ngomong-ngomong, di dalam sangat terang ya.
Wanita: Ya, kami membuat banyak jendela kecil di dinding dan mengupayakan cahaya dari luar masuk secara luas. Daerah ini sering turun salju di musim dingin sehingga di dalam cenderung gelap, tapi bahkan di musim dingin di dalam menjadi terang, dan akibatnya penggunaan listrik menjadi sangat sedikit. Sistem jendela ini kami contoh dari perpustakaan di daerah bersalju lainnya.
Pria: Begitu ya.
Wanita: Ya. Selain itu, seperti perpustakaan lain di kota, di dalam dirancang agar bisa dilalui kereta bayi dan kursi roda tanpa perbedaan tinggi, sehingga semua orang mudah menggunakannya.

Apa yang dikatakan kepala perpustakaan sebagai ciri khas yang hanya dimiliki perpustakaan ini?`,
    rationale: "Kepala perpustakaan menjelaskan bahwa sistem peminjaman otomatis sudah banyak dipasang di perpustakaan lain, jendela untuk cahaya diinspirasi dari perpustakaan daerah bersalju lain, dan desain tanpa perbedaan tinggi sama dengan perpustakaan lain di kota. Yang UNIK hanya penggunaan dinding bangunan bersejarah (歴史的価値のある建物の壁を利用) untuk perpustakaan baru. Jawaban A benar.",
    points: ["新しい図書館に古い建物の一部を使うというのはこれまで他にはない特色 berarti ini ciri khas yang unik.", "最近導入している図書館も多い berarti sistem otomatis bukan hal baru.", "他の雪の多い地域の図書館を参考にしました berarti jendela terinspirasi dari tempat lain."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4497", mondai: 2, number: 5, answer: "C",
    options: ["甘さを抑えた味に変えること", "価格を下げること", "商品名を考え直すこと", "せんでんのしかたを変えること"],
    questionJa: "男の人は何を提案していますか。",
    questionId: "Apa yang diusulkan oleh pria?",
    optionTranslations: ["Mengubah rasa agar kurang manis", "Menurunkan harga", "Mempertimbangkan ulang nama produk", "Mengubah cara promosi"],
    translation: `Narator: Di rapat perusahaan, seorang pria berbicara tentang produk yang sedang dikembangkan. Apa yang diusulkan oleh pria?
Pria: Untuk prototipe permen cokelat, minggu lalu kami melakukan survei monitor dan50 orang mencicipi serta memberikan kesan. Soal rasa, yang bilang terlalu manis dan yang bilang ketagihan dengan kemanisannya masing-masing separuh. Karena kemanisan adalah ciri produk, pendapat yang seimbang seperti itu mungkin justru bisa jadi topik pembicaraan. Harga hampir semua yang menilai rasa tinggi mengatakan wajar. Dari segi biaya produksi juga saya rasa tepat. Nama produk "Aaman" ada suara yang mengatakan sulit diingat. Tergantung cara promosinya, tapi sebaiknya dipertimbangkan untuk diubah.

Apa yang diusulkan oleh pria?`,
    rationale: "Soal rasa, kemanisan adalah ciri produk dan pendapat seimbang justru bagus untuk jadi topik. Harga dinilai wajar. Yang menjadi masalah adalah nama produk 'Aaman' yang sulit diingat, dan pria mengusulkan untuk mempertimbangkan ulang perubahan nama. Jawaban C benar.",
    points: ["賛否が拮抗するくらいの方が話題にはなるのかな berarti rasa bukan masalah.", "価格の設定...ほぼ全員が妥当と答えました berarti harga tidak masalah.", "商品名の「アーマン」は記憶に残りにくい...変更を検討した方がよさそうです berarti nama perlu dipertimbangkan ulang."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4498", mondai: 2, number: 6, answer: "D",
    options: ["かへいの役割の変化", "世界全体の経済の動き", "国の政治的判断と経済の関係", "人の心理が消費活動に与える影響"],
    questionJa: "先生はこの授業で何を学ぶと言っていますか。",
    questionId: "Apa yang dikatakan dosen akan dipelajari di kelas ini?",
    optionTranslations: ["Perubahan peran mata uang", "Pergerakan ekonomi seluruh dunia", "Hubungan keputusan politik negara dan ekonomi", "Pengaruh psikologi manusia terhadap aktivitas konsumsi"],
    translation: `Narator: Di universitas, seorang dosen ekonomi berbicara. Apa yang dikatakan dosen akan dipelajari di kelas ini?
Pria: Dalam ekonomi, selain pergerakan uang seperti perubahan nilai mata uang dalam permintaan dan penawaran, juga diteliti hubungannya dengan aspek politis dan sosial. Terutama situasi dunia dan keputusan politis sangat berpengaruh terhadap ekonomi suatu negara, sehingga ini tema yang sangat penting. Di sisi lain, pengaruh tindakan individu terhadap ekonomi juga mulai mendapat perhatian. Apa yang dipikirkan orang saat melakukan aktivitas konsumsi? Kita perlu memikirkan bagaimana dorongan hati seperti keinginan, harapan, dan nilai-nilai yang menjadi motivasi mendasar tindakan berhubungan dengan ekonomi. Di kelas ini, kita akan fokus pada aspek itu dan mempelajarinya.

Apa yang dikatakan dosen akan dipelajari di kelas ini?`,
    rationale: "Dosen menjelaskan bahwa ekonomi mencakup banyak aspek (uang, politik, sosial), TETAPI kelas ini akan fokus pada aspek yang berbeda: pengaruh tindakan individu dan dorongan hati (keinginan, harapan, nilai) terhadap aktivitas konsumsi dan ekonomi. Jawaban D benar.",
    points: ["個人の行動が経済に及ぼす影響についても注目される berarti fokus pada tindakan individu.", "行動の根源的な動機となる欲求や願望、価値観といった心の動きが経済にどう関わるか berarti fokus pada psikologi.", "その点に着目し、勉強していきたい berarti ini yang dipelajari di kelas."],
  },
  // ─── 問題5 (3 questions) ───
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4515", mondai: 5, number: 1, answer: "A",
    options: ["1", "2", "3", "4"],
    questionJa: "このレストランではどうすることにしましたか。",
    questionId: "Apa yang diputuskan di restoran ini?",
    optionTranslations: ["Mengubah sebagian salad di salad bar", "Menghapuskan salad bar", "Menaikkan harga salad bar", "Menaikkan harga seluruh menu"],
    translation: `Narator: Di restoran,2 orang karyawan dan pemilik berbicara. Apa yang diputuskan di restoran ini?
Pria 1: Belakangan harga sayuran melonjak dan sulit melanjutkan salad bar. Bagaimana menurut kalian?
Wanita: Saat ini di salad bar kami menyajikan salad hijau dari sayuran segar, tapi kalau dikurangi dan diganti dengan salad baru menggunakan sayuran beku dan kacang-kacangan yang harganya relatif stabil, pasti jadi topik menarik.
Pria 2: Untuk menu salad yang sebenarnya, perlu diminta kepada koki untuk memikirkannya ya. Hmm, harga sayuran tidak stabil, mungkin kita bisa berpikir untuk menghentikan salad bar saja.
Wanita: Tapi untuk makan siang, hampir semua pelanggan datang karena salad bar, jadi sebaiknya tidak dihapuskan. Kalau dihapus pelanggan akan berkurang. Apakah menaikkan harga salad bar sulit? Menurut saya sebaiknya diteruskan meski harus menaikkan harga...
Pria 1: Saya juga ingin melanjutkan kalau bisa. Tapi menaikkan harga di masa seperti ini...
Pria 2: Kalau begitu, bagaimana kalau menaikkan harga seluruh menu sedikit demi sedikit, bukan hanya salad bar? Kalau begitu, kenaikan masing-masing hanya sedikit...
Pria 1: Kami sudah memasang harga yang lebih tinggi dari pesaing, jadi menaikkan harga seluruh menu...
Wanita: Akan menyebabkan pelanggan pergi ya.
Pria 1: Itu yang ingin dihindari. Hmm, baiklah, mari minta koki untuk memikirkan menu baru. Saat sulit justru perlu kreatif untuk melewatinya.

Apa yang diputuskan di restoran ini?`,
    rationale: "Menghapuskan salad bar ditolak karena pelanggan akan berkurang. Menaikkan harga salad bar atau seluruh menu juga ditolak karena sudah lebih mahal dari pesaing dan bisa menyebabkan pelanggan pergi. Keputusan akhir: minta koki memikirkan menu baru (mengubah sebagian salad). Jawaban A benar.",
    points: ["無くすべきではない berarti salad bar tidak boleh dihapus.", "客離れにつながりますよね berarti menaikkan harga seluruh menu berisiko.", "調理の人に新しいメニューを考えてもらうことにしよう berarti keputusan akhir adalah menu baru."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4516", mondai: 5, number: 2, answer: "A",
    options: ["島田書店", "森山書店", "ミナミブックス", "北川ブックス"],
    questionJa: "男の学生はどの店に行きたいと言っていますか。",
    questionId: "Toko mana yang dikatakan mahasiswa pria ingin dikunjungi?",
    optionTranslations: ["Toko Shimada", "Toko Moriyama", "Minami Books", "Kitakawa Books"],
    translation: `Narator: Di televisi, mahasiswa pria dan mahasiswi berbicara setelah mendengar pengenalan toko buku. Toko mana yang dikatakan mahasiswa pria ingin dikunjungi?
Wanita 1: Hari ini saya akan memperkenalkan Higashi-machi yang disebut "Kota Buku". Di Higashi-machi ada hampir50 toko buku, dan kali ini saya akan memperkenalkan4 toko yang unik.
Pertama Toko Shimada. Toko yang menjual buku tentang hewan dan tumbuhan. Konon ada ensiklopedia berharga yang dicetak di Eropa200 tahun lalu.
Toko Moriyama adalah toko khusus buku anak-anak. Selain buku bergambar dan sastra anak Jepang, karya luar negeri juga lengkap.
Minami Books adalah toko khusus peta. Juga menangani peta tua, dan baru-baru ini mendapatkan bahan berharga berupa gambar kota zaman Edo.
Dan Kitakawa Books menjual buku tentang seni, fashion, fotografi, dan khususnya koleksi buku luar negeri sangat unggul.
Pria: Higashi-machi, sudah pernah dengar desas-desusnya, tapi ternyata banyak toko buku beragam ya. Aku sedang mencari buku, kalau ke toko yang tadi diperkenalkan mungkin ketemu. Akhir pekan ini, mau pergi bersama?
Wanita 2: Ayo. Buku yang dicari Suzuki-san itu buku seni? Suzuki-san kan banyak koleksinya.
Pria: Ya, yang sedang kucari itu buku khusus tanaman. Dibuat pada zaman sebelum ada foto, dan gambar tanaman itu dinilai sebagai seni juga. Katanya ada ensiklopedia tua, jadi aku mau ke toko itu.
Wanita 2: Begitu. Aku juga ada toko yang mau dikunjungi, boleh? Baru-baru ini aku pergi ke Higashi-machi untuk melihat buku anak, tapi waktu itu aku tidak tahu kalau toko peta mendapat bahan zaman Edo, jadi setelah mendengar tadi aku menyesal tidak mampir ke sana.
Pria: Oh begitu. Boleh.

Toko mana yang dikatakan mahasiswa pria ingin dikunjungi?`,
    rationale: "Mahasiswa pria (Suzuki) mencari buku khusus tanaman yang dibuat sebelum zaman foto, dengan gambar tanaman yang dinilai sebagai seni. Ia mendengar bahwa ada ensiklopedia tua di toko tersebut. Toko Shimada menjual buku tentang hewan dan tumbuhan dan memiliki ensiklopedia berharga yang dicetak di Eropa 200 tahun lalu. Jawaban A (Toko Shimada) benar.",
    points: ["草花の専門書なんだ。まだ写真がなかった時代に作られたもの berarti buku khusus tanaman dari zaman sebelum foto.", "古い図鑑があるって言ってた berarti ensiklopedia tua yang disebutkan di Toko Shimada.", "200年も前にヨーロッパで印刷された貴重な図鑑 berarti ensiklopedia Eropa 200 tahun lalu."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2023-4517", mondai: 5, number: 3, answer: "C",
    options: ["島田書店", "森山書店", "ミナミブックス", "北川ブックス"],
    questionJa: "女の学生はどの店に行きたいと言っていますか。",
    questionId: "Toko mana yang dikatakan mahasiswi ingin dikunjungi?",
    optionTranslations: ["Toko Shimada", "Toko Moriyama", "Minami Books", "Kitakawa Books"],
    translation: `（Dialog yang sama seperti soal sebelumnya）

Toko mana yang dikatakan mahasiswi ingin dikunjungi?`,
    rationale: "Mahasiswi mengatakan bahwa baru-baru ini ia pergi ke Higashi-machi untuk melihat buku anak-anak, tapi saat itu ia tidak tahu kalau toko peta (Minami Books) mendapat bahan zaman Edo. Setelah mendengar pengenalan tadi, ia menyesal tidak mampir dan ingin ke Minami Books. Jawaban C (Minami Books) benar.",
    points: ["つい最近、児童図書を見に東町まで行った berarti baru-baru ini pergi melihat buku anak.", "地図の店に江戸時代の資料が入ったなんて知らなかった berarti tidak tahu Minami Books punya bahan Edo.", "そっちにも寄ればよかったって思った berarti menyesal dan ingin ke sana."],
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
    const source = transcripts.find((item) => item.subsection === config.mondai - 1 && item.number === config.number);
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
