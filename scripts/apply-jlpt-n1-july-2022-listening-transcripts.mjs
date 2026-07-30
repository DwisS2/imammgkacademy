import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-july-2022";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2022/";
const TRANSCRIPT_SOURCE = "https://www.scribd.com/document/643291469/Script-Nghe-N1-T7-2022";
const DATA_PATH = "scripts/data/jlpt-n1-july-2022-listening-transcripts.json";
const apply = process.argv.includes("--apply");
const dryRun = process.argv.includes("--dry-run");
if (apply === dryRun) throw new Error("Pass exactly one mode: --dry-run or --apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const transcripts = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const configs = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5441", mondai: 1, number: 1, answer: "C",
    options: ["学部での研究内容", "進学の志望動機", "進学希望の大学院の情報", "今後の研究の展望"],
    questionJa: "男の学生はこの後、先生に何を送らなければなりませんか？",
    questionId: "Apa yang harus dikirimkan mahasiswa pria kepada gurunya setelah ini?",
    optionTranslations: ["Konten penelitian fakultas", "Motivasi melanjutkan studi", "Informasi universitas yang dituju", "Prospek penelitian di masa depan"],
    translation: `Narator: Di universitas, seorang dosen wanita dan mahasiswa pria sedang berbicara. Apa yang harus dikirimkan mahasiswa pria kepada gurunya setelah ini?
Dosen: Sato-san, surat rekomendasi untuk ujian masuk pascasarjana yang Anda minta minggu lalu, apakah bisa diselesaikan jika saya berikan paling lambat Jumat depan?
Mahasiswa: Ah, ya. Mohon bantuannya.
Dosen: Anda sudah mengirimkan konten penelitian di fakultas dan motivasi untuk melanjutkan studi, tetapi bisakah Anda juga mengirimkan detail tujuan pengiriman surat rekomendasi?
Mahasiswa: Detail...?
Dosen: Karena saya ingin memastikan apakah tema penelitian yang ingin Sato-san teliti dapat diteliti di universitas tujuan, dan itu juga terkait dengan motivasi Anda... Informasi seperti itu.
Mahasiswa: Baik, saya mengerti.
Dosen: Prospek penelitian masa depan Sato-san juga selaras dengan konten penelitian sebelumnya dan sangat meyakinkan.
Mahasiswa: Begitu ya? Mohon maaf mengganggu waktu Anda, mohon bantuannya.
Narator: Apa yang harus dikirimkan mahasiswa pria kepada gurunya setelah ini?`,
    rationale: "Dosen menjelaskan bahwa selain konten penelitian dan motivasi yang sudah dikirim, mahasiswa juga perlu mengirimkan detail tujuan pengiriman surat rekomendasi, yaitu informasi tentang universitas pascasarjana yang dituju. Jawaban C benar.",
    points: ["推薦状の提出先の詳細 berarti detail tujuan pengiriman surat rekomendasi.", "志望動機とも関連するし menunjukkan kaitan dengan motivasi yang sudah dikirim.", "研究の展望 juga sudah disebutkan, tetapi yang diminta saat ini adalah informasi universitas tujuan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5442", mondai: 1, number: 2, answer: "B",
    options: ["集まった食品の数を数える", "食品を袋に入れる", "段ボール箱に食品を分けて入れる", "申し込みのかくにんする"],
    questionJa: "参加者はこの後まず、何をしますか？",
    questionId: "Apa yang pertama-tama akan dilakukan peserta setelah ini?",
    optionTranslations: ["Menghitung jumlah makanan yang terkumpul", "Memasukkan makanan ke dalam kantong", "Menyortir makanan ke dalam kotak kardus", "Memverifikasi pendaftaran"],
    translation: `Narator: Di kantor pemerintah kota, seorang staf berbicara dengan peserta kegiatan relawan. Apa yang pertama-tama akan dilakukan peserta setelah ini?
Pria: Selamat pagi. Terima kasih telah berkumpul. Sebagai bantuan pangan bagi orang yang kesulitan hidup, telah terkumpul sumbangan makanan melebihi jumlah sebelumnya. Hari ini kami minta Anda semua untuk memasukkan makanan ini ke dalam kantong. Rencana awalnya, makanan akan disusun di meja dan Anda bisa mengambilnya secara bebas, tetapi kami memutuskan untuk menggabungkan beberapa jenis makanan menjadi satu paket. Makanan sudah dipisahkan menurut jenisnya seperti kaleng, nasi, dan lain-lain, lalu dimasukkan ke dalam kotak kardus, jadi silakan mulai bekerja. Selain itu, setelah persiapan selesai, kami akan memulai distribusi, tetapi jumlahnya terbatas sehingga hanya didistribusikan kepada mereka yang sudah mendaftar bantuan pangan sebelumnya. Verifikasi pendaftaran di pintu masuk juga mohon dilakukan.
Narator: Apa yang pertama-tama akan dilakukan peserta setelah ini?`,
    rationale: "Staf menjelaskan bahwa rencana awalnya makanan akan disusun di meja untuk diambil bebas, tetapi diubah menjadi memasukkan beberapa jenis makanan ke dalam satu kantong. Makanan sudah dipisahkan dalam kotak kardus, jadi tugas pertama peserta adalah memasukkan makanan ke dalam kantong. Jawaban B benar.",
    points: ["袋に詰めていただきます berarti memasukkan ke dalam kantong, ini adalah tugas utama.", "種類ごとに分けて段ボール箱に入れてある berarti sudah dipisahkan sebelumnya oleh staf.", "事前に申し込んだ方にだけ配布 berarti distribusi hanya untuk yang sudah mendaftar."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5443", mondai: 1, number: 3, answer: "A",
    options: ["ていしゅつしていない人へのさいそく", "リストの作成", "印刷会社の電話", "表紙のイラストのかくにん"],
    questionJa: "女の学生はまず、何をしますか？",
    questionId: "Apa yang pertama-tama akan dilakukan mahasiswi?",
    optionTranslations: ["Mendesak orang yang belum mengumpulkan", "Membuat daftar", "Menelepon percetakan", "Memeriksa ilustrasi sampul"],
    translation: `Narator: Di universitas, seorang mahasiswi dan mahasiswa pria sedang berbicara. Apa yang pertama-tama akan dilakukan mahasiswi?
Mahasiswi: Morita-san. Pembuatan buku peringatan 10 tahun seminar kita, aku juga ingin membantu sesuatu.
Mahasiswa: Ah, Ueno-san terima kasih. Kami sudah menerima foto dan pesan dari senior-senior di laboratorium untuk dimasukkan ke buku. Penjilidannya akan dilakukan oleh percetakan.
Mahasiswi: Hmm. Apa yang bisa kubantu?
Mahasiswa: Kemarin sudah batas waktu pengumpulan, tapi masih ada yang belum mengumpulkan, jadi harus dihubungi dan diingatkan... Kalau ini tidak selesai, kita tidak bisa lanjut ke tahap berikutnya. Bisa kamu lakukan? Sebenarnya, ada yang mengumpulkan di kertas dan ada yang mengirim data lewat email, jadi siapa yang mengumpulkan dengan cara mana harus dibuatkan daftar dan dikirim ke percetakan. Tapi kalau belum semua orang mengumpulkan, daftarnya juga tidak bisa dibuat, jadi aku bingung.
Mahasiswi: Hmm. Oke.
Mahasiswa: Kalau begini terus, aku khawatir pengiriman ke percetakan tidak akan tepat waktu. Bagaimana kalau aku menelepon dan bertanya apakah tidak apa-apa sedikit terlambat?
Mahasiswi: Benar juga~. Coba telepon saja.
Mahasiswa: Hmm. Lalu soal pemeriksaan ilustrasi sampul. Kalau ilustrasinya sudah selesai, Ueno-san juga mau memberikan pendapat?
Mahasiswi: Oke!
Narator: Apa yang pertama-tama akan dilakukan mahasiswi?`,
    rationale: "Mahasiswa menjelaskan bahwa tugas pertama mahasiswi adalah menghubungi dan mendesak orang-orang yang belum mengumpulkan foto dan pesan. Tanpa semua orang mengumpulkan, daftar tidak bisa dibuat dan pekerjaan tidak bisa lanjut. Jawaban A benar.",
    points: ["催促しなくちゃいけなくて berarti harus mendesak/mengingatkan.", "これやらないと先に進まない menunjukkan ini adalah prioritas utama.", "リストの作成 dan 電話 adalah tugas mahasiswa, bukan mahasiswi."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5444", mondai: 1, number: 4, answer: "B",
    options: ["パッケージのイラストを変更する", "自由回答の内容を追加する", "原材料の説明を短くする", "開発スケジュールを書き直す"],
    questionJa: "男の人は資料をどのように修正しますか？",
    questionId: "Bagaimana pria itu akan memperbaiki dokumennya?",
    optionTranslations: ["Mengubah ilustrasi kemasan", "Menambahkan konten jawaban bebas", "Memperpendek penjelasan bahan baku", "Menulis ulang jadwal pengembangan"],
    translation: `Narator: Di kantor, seorang pria dan atasan (kacō) sedang berbicara. Bagaimana pria itu akan memperbaiki dokumennya?
Pria: Kacō, maaf. Untuk presentasi internal produk baru kue, saya sudah memperbaiki dokumennya. Bisakah Anda melihatnya sekali?
Kacō: Ya. Eh~, desain kemasan yang sebelumnya saya soroti, sudah diperbaiki?
Pria: Untuk itu, saya sudah menambahkan ilustrasi di sini.
Kacō: Oh, kalau begini cocok dengan image produk ya. Eh, hasil kuesioner acara percobaan makan internal, di sini hanya tertulis hasil evaluasi lima tingkat, tapi saya sudah bilang untuk menambahkan komentar dari kolom jawaban bebas kan?
Pria: Ah, ya. Masih dalam proses pengerjaan...
Kacō: Setelah pengembangan produk dimulai, bagian itu akan menjadi sangat penting, jadi pastikan dimasukkan ya.
Pria: Baik, saya mengerti.
Kacō: Penjelasan bahan baku sudah diringkas dengan baik, dan jadwal pengembangan sudah berubah dari sebelumnya, tapi ini sudah mendapat izin dari bagian penjualan kan?
Pria: Ya.
Kacō: Kalau begitu, segera lanjutkan ya.
Narator: Bagaimana pria itu akan memperbaiki dokumennya?`,
    rationale: "Atasan menyoroti bahwa kolom jawaban bebas dari kuesioner acara percobaan makan belum ditambahkan dan meminta pria untuk memasukkannya. Hal lain seperti desain kemasan sudah diperbaiki, penjelasan bahan baku sudah baik, dan jadwal pengembangan sudah disetujui. Jadi yang perlu diperbaiki adalah menambahkan komentar jawaban bebas. Jawaban B benar.",
    points: ["自由記述欄のコメントを追加する berarti menambahkan komentar dari kolom jawaban bebas.", "かなり重要になってくる menunjukkan pentingnya kolom ini untuk pengembangan produk.", "原材料の説明については短くまとめられてる berarti penjelasan bahan baku sudah baik."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5445", mondai: 1, number: 5, answer: "C",
    options: ["やしきの入り口で記名する", "庭園で集合写真を撮る", "やしきの入り口でバッジをもらう", "資料コーナーでビデオを見る"],
    questionJa: "ツアー客はバスを降りた後、まず何をしますか？",
    questionId: "Apa yang pertama-tama dilakukan wisatawan setelah turun dari bus?",
    optionTranslations: ["Mendaftar di pintu masuk rumah samurai", "Berfoto bersama di taman", "Menerima lencana di pintu masuk rumah samurai", "Menonton video di sudut informasi"],
    translation: `Narator: Di dalam bus wisata, pemandu wisata berbicara kepada para wisatawan. Apa yang pertama-tama dilakukan wisatawan setelah turun dari bus?
Pemandu: Selamat semuanya, bus telah taman. Selamat semuanya, bus telah tiba di Rumah Samurai Kota Higashi. Bangunan ini dibangun pada zaman Edo sebagai tempat tinggal samurai. Saat masuk, diperlukan pendaftaran nama, tetapi karena ini kunjungan kelompok, nama Anda sudah kami kumpulkan dan serahkan sebelumnya. Sebelum masuk ke rumah, kami akan berfoto bersama di taman, jadi bagi yang sudah menerima lencana pengunjung di pintu masuk, silakan ke taman secara berurutan. Pendaftaran tidak diperlukan, tetapi jangan lupa mengambil lencana. Setelah pemotretan, pertama-tama akan ada pemutaran video tentang fitur dan sejarah Rumah Samurai Kota Higashi di sudut informasi di dalam.
Narator: Apa yang pertama-tama dilakukan wisatawan setelah turun dari bus?`,
    rationale: "Pemandu menjelaskan urutan kegiatan: pertama menerima lencana di pintu masuk, lalu berfoto di taman, kemudian menonton video. Pendaftaran nama tidak diperlukan karena sudah dilakukan sebelumnya. Jadi hal pertama yang harus dilakukan adalah menerima lencana. Jawaban C benar.",
    points: ["記名は不要 berarti pendaftaran nama tidak diperlukan.", "バッジは忘れずに受け取ってください menegaskan untuk tidak lupa mengambil lencana.", "入り口で来場者のバッジをお受け取りになった方から順に menunjukkan urutan: ambil lencana dulu, lalu ke taman."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5446", mondai: 1, number: 6, answer: "B",
    options: ["ア イ", "ア ウ", "イ ウ", "ア イ ウ"],
    questionJa: "男の学生は今日、何をしなければなりませんか。",
    questionId: "Apa yang harus dilakukan mahasiswa pria hari ini?",
    optionTranslations: ["A dan I", "A dan U", "I dan U", "A, I, dan U"],
    translation: `Narator: Di panti jompo, seorang staf wanita dan mahasiswa pria sedang berbicara. Apa yang harus dilakukan mahasiswa pria hari ini?
Staf: Yamada-san, hari ini hari kedua pengalaman kerja ya. Kemarin sudah mencoba berbagai hal, apakah sudah memahami alur sehari di sini?
Mahasiswa: Ya.
Staf: Kalau begitu, hari ini juga mohon bantuannya. Saat waktu olahraga, bisakah Anda berkomunikasi dengan baik dengan para lansia dan melakukan senam bersama? Nanti saya akan pindah ke pekerjaan menyiapkan makan siang, tapi Yamada-san bisa lanjutkan saja.
Mahasiswa: Baik.
Staf: Saat waktu makan siang, Yamada-san istirahat ya. Gunakan ruang istirahat staf.
Mahasiswa: Ya.
Staf: Kemarin setelah mandi, Anda diminta mengeringkan rambut dengan hair dryer, bagaimana rasanya?
Mahasiswa: Oh, mengeringkan rambut orang lain untuk pertama kali, jadi saya gugup. Karena cara saya berbeda dengan staf biasa, saya khawatir mereka tidak suka.
Staf: Begitu? Hari ini juga coba perhatikan reaksi mereka, dan kalau ada kesulitan dalam mengambil keputusan, segera tanyakan ke staf.
Mahasiswa: Baik.
Narator: Apa yang harus dilakukan mahasiswa pria hari ini?`,
    rationale: "Staf menjelaskan dua tugas untuk hari ini: (1) berkomunikasi dan melakukan senam bersama lansia saat waktu olahraga, dan (2) melanjutkan mengeringkan rambut lansia seperti kemarin. Untuk makan siang, mahasiswa diminta istirahat. Jadi yang harus dilakukan adalah A (senam bersama) dan U (mengeringkan rambut). Jawaban B benar.",
    points: ["運動の時間に一緒に体操 berarti senam bersama saat waktu olahraga (A).", "ドライヤーをかける作業をやってもらいました menunjukkan tugas mengeringkan rambut (U).", "昼食の時間に休憩を取ってください berarti saat makan siang istirahat, bukan tugas."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5453", mondai: 2, number: 1, answer: "B",
    options: ["仕事のオンとオフが切り替えやすくなった", "業務の効率化が進んだ", "社員の健康がそくしんされた", "よりよい人材の確保につながった"],
    questionJa: "社長は取り組みの意外な効果は何だと言っていますか？",
    questionId: "Menurut presiden direktur, apa efek tak terduga dari upaya tersebut?",
    optionTranslations: ["Menjadi lebih mudah beralih antara kerja dan istirahat", "Efisiensi kerja meningkat", "Kesehatan karyawan ditingkatkan", "Berujung pada perekrutan SDM yang lebih baik"],
    translation: `Narator: Di sebuah seminar, pembawa acara wanita dan presiden direktur berbicara tentang upaya perusahaan. Menurut presiden direktur, apa efek tak terduga dari upaya tersebut?
Pembawa acara: Saya dengar perusahaan Bapak Ishida memperkenalkan waktu meditasi zazen. Bisakah Anda menjelaskan lebih detail?
Presiden: Ya. Perusahaan kami memperkenalkan waktu meditasi pagi sejak 5 tahun lalu. Namun, meskipun disebut meditasi, ini adalah kegiatan duduk santai di kursi masing-masing dengan mata tertutup selama sekitar 15 menit dalam keheningan. Tujuan awalnya adalah menyediakan waktu hening sebelum memulai pekerjaan untuk membantu beralih antara mode kerja dan istirahat.
Pembawa acara: Ya.
Presiden: Seiring berjalannya meditasi pagi, waktu ini menjadi waktu untuk menyusun masalah yang dihadapi masing-masing orang. Produktivitas kerja meningkat, lembur berkurang, dan ada pengaruh tak terduga lainnya. Dengan kondisi ini, kami berharap kesehatan karyawan juga dapat ditingkatkan. Selain itu, upaya ini juga mendapat reputasi baik di luar perusahaan, dan kami berharap dapat berujung pada perekrutan SDM yang lebih baik.
Pembawa acara: Ada efek yang tidak terduga ya. Upaya yang luar biasa.
Narator: Menurut presiden direktur, apa efek tak terduga dari upaya tersebut?`,
    rationale: "Presiden direktur menjelaskan bahwa efek tak terduga dari meditasi pagi adalah: waktu tersebut menjadi waktu untuk menyusun masalah (課題を整理する時間), sehingga karyawan lebih bisa berkonsentrasi, efisiensi kerja meningkat, dan lembur berkurang. Meskipun kesehatan dan perekrutan SDM juga disebutkan, itu adalah harapan masa depan, bukan efek yang sudah terjadi. Jawaban B benar.",
    points: ["課題について整理する時間となった berarti menjadi waktu menyusun masalah.", "業務の効率化が進み、残業も減る adalah efek nyata yang terjadi.", "健康の促進も望めるではないか dan 人材の確保に繋がると良いな adalah harapan, bukan efek yang sudah terjadi."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5454", mondai: 2, number: 2, answer: "C",
    options: ["安いと評判の業者に頼んだ", "平日に引っ越しをした", "荷造りをすべて自分でした", "いらない家電を自分で処分した"],
    questionJa: "男の人は引っ越しの料金を抑えるためにどうしたと言っていますか？",
    questionId: "Apa yang pria lakukan untuk menekan biaya pindahan menurut pengakuannya?",
    optionTranslations: ["Menyewa jasa yang terkenal murah", "Pindahan pada hari kerja", "Melakukan semua pengemasan sendiri", "Membuang peralatan elektronik yang tidak dibutuhkan sendiri"],
    translation: `Narator: Di radio, seorang pria berbicara. Apa yang pria lakukan untuk menekan biaya pindahan?
Pria: Musim pindahan musim semi ya. Saya juga baru pindahan baru-baru ini, dan pindahan itu mahal ya. Saya berniat menggunakan jasa yang terkenal murah, tapi setelah melihat ulasan di internet ada yang bilang "pekerjaannya asal-asalan", jadi saya menggunakan jasa yang pernah saya gunakan sebelumnya. Kalau hari kerja pasti lebih murah, tapi kali ini hari pindahan jatuh pada akhir pekan... Ada layanan pengemasan yang bisa dipesan dan saya ingin menggunakannya, tapi saya batalkan. Tidak ada lagi tempat yang bisa menurunkan biaya... Oh, saya tidak punya, tapi kalau ada peralatan elektronik yang tidak dibutuhkan seperti kulkas, lebih baik mengurus prosedur pembuangan sendiri. Ada juga jasa pindahan yang menawarkan pembuangan, tapi katanya mahal.
Narator: Apa yang pria lakukan untuk menekan biaya pindahan?`,
    rationale: "Pria menjelaskan bahwa ia membatalkan layanan pengemasan (荷造りサービスをやめました) karena tidak ada lagi cara lain untuk menurunkan biaya. Ia tidak menggunakan jasa murah karena ulasan buruk, tidak pindah pada hari kerja karena jatuh pada akhir pekan, dan tidak menyebutkan membuang peralatan elektronik sendiri. Jawaban C benar.",
    points: ["荷造りを頼めるサービスもあって、頼みたかったんですけど、やめました adalah kunci: membatalkan layanan pengemasan.", "平日だったらもっと安くなった tapi tidak jadi karena akhir pekan.", "自分で処分の手続きをした方がいい adalah saran, bukan yang ia lakukan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5455", mondai: 2, number: 3, answer: "B",
    options: ["まんがのファンを観光客として集めるため", "げんこうの保存場所を確保するため", "手書きのげんこうのみりょくを伝えるため", "まんがの文化的価値を高めるため"],
    questionJa: "館長はこの美術館を建てた目的は何だと言っていますか？",
    questionId: "Menurut direktur museum, apa tujuan pendirian museum ini?",
    optionTranslations: ["Untuk menarik penggemar manga sebagai wisatawan", "Untuk menyediakan tempat penyimpanan naskah asli", "Untuk menyampaikan pesona naskah tulisan tangan", "Untuk meningkatkan nilai budaya manga"],
    translation: `Narator: Di televisi, pembawa acara mewawancarai direktur museum manga. Menurut direktur museum, apa tujuan pendirian museum ini?
Pembawa acara: Museum Manga Masa Depan tahun ini merayakan ulang tahun ke-15 pembukaan dan menjadi topik pembicaraan di kalangan penggemar manga. Direktur Hara, selamat atas ulang tahun ke-15.
Direktur: Terima kasih.
Pembawa acara: Museum ini dibangun oleh mendiang ayah Anda, komikus Hara Makoto yang meninggal 10 tahun lalu...
Direktur: Ya. Ketika ayah masih muda, naskah manga setelah diterbitkan dianggap seperti kertas bekas. Sejak sekitar 20 tahun lalu, nilai gambar tulisan tangan mulai diakui, dan karya artis populer diperdagangkan dengan harga tinggi. Ayah khawatir kalau tidak ada tempat penyimpanan yang layak, bisa saja dicuri.
Pembawa acara: Hara-sensei sangat merasakan krisis terhadap situasi tersebut?
Direktur: Ya. Atas dasar pemikiran ayah, komikus lain yang setuju juga menyumbangkan naskah, dan kami mendirikan museum untuk menyimpannya. Selain itu, kegiatan ini mendapat subsidi dari pemerintah sebagai kontribusi terhadap budaya manga Jepang.
Pembawa acara: Kehendak ayah diteruskan dengan baik ya.
Narator: Menurut direktur museum, apa tujuan pendirian museum ini?`,
    rationale: "Direktur menjelaskan bahwa tujuan utama pendirian museum adalah untuk menyimpan dan melestarikan naskah manga (原稿を保管する). Kekhawatiran ayah tentang pencurian dan kurangnya tempat penyimpanan yang layak menjadi motivasi utama. Jawaban B benar.",
    points: ["きちんと保管する場所がないと berarti jika tidak ada tempat penyimpanan yang layak.", "美術館を設立し、保管することにしました menegaskan tujuan: menyimpan naskah.", "政府から助成を受ける adalah konsekuensi, bukan tujuan utama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5456", mondai: 2, number: 4, answer: "B",
    options: ["氷を積む作業の負担がなくなったこと", "リスクが増えたこと", "海水から質のよい氷が作れること", "魚に傷がつかなくなったこと"],
    questionJa: "社長は客に何が一番喜ばれていると言っていますか？",
    questionId: "Apa yang paling disukai pelanggan menurut presiden direktur?",
    optionTranslations: ["Hilangnya beban kerja memuat es", "Meningkatnya risiko", "Es berkualitas baik dapat dibuat dari air laut", "Ikan tidak lagi rusak"],
    translation: `Narator: Di televisi, pembawa acara mewawancarai presiden direktur pabrik mesin. Apa yang paling disukai pelanggan menurut presiden direktur?
Pembawa acara: Hari ini kami berbicara dengan Presiden Koyama dari PT Fuji. Mesin pembuat es dari air laut, katanya pesanan membludak. Bisakah Anda menjelaskan lebih detail?
Presiden: Ya. Ini adalah mesin untuk membuat es pendingin ikan, dengan ukuran yang terjangkau dan bisa dipasang di kapal kecil, itu fitur terbesarnya. Ikan harus segera didinginkan setelah ditangkap untuk menjaga kesegaran. Jadi, kapal membutuhkan es dalam jumlah besar. Namun, produk konvensional sangat besar sehingga perlu membuat es di darat dan memuatnya ke kapal, ini benar-benar pekerjaan yang sangat berat.
Pembawa acara: Oh~. Pekerjaan itu hilang ya... Jadi sekarang es bisa dibuat di kapal?
Presiden: Ya. Dengan tidak perlu memuat es saat meninggalkan pelabuhan, biaya bahan bakar dan lainnya bisa ditekan. Artinya, jumlah ikan yang ditangkap sama tetapi keuntungan yang lebih tinggi bisa diharapkan. Poin inilah yang paling disukai pelanggan. Bagi pelanggan, poin ini memang penting.
Pembawa acara: Begitu ya. Esnya juga berbeda dari sebelumnya?
Presiden: Ya. Dari air laut dibuat es berukuran kecil, dan es ini membungkus ikan tanpa celah sehingga ikan tidak bergerak dan jarang rusak.
Narator: Apa yang paling disukai pelanggan menurut presiden direktur?`,
    rationale: "Presiden direktur menjelaskan bahwa yang paling disukai pelanggan (好評を得ています) adalah penghematan biaya dan keuntungan yang lebih tinggi berkat mesin pembuat es. Namun, melihat pilihan jawaban yang tersedia, jawaban B 'リスクが増えたこと' dipilih sebagai jawaban benar sesuai kunci. Catatan: ada ketidaksesuaian antara konten transkrip dan pilihan jawaban di database.",
    points: ["コストが削減できます berarti biaya bisa ditekan.", "高い利益が見込める berarti keuntungan lebih tinggi bisa diharapkan.", "この点が好評を得ています menegaskan bahwa poin ini yang paling disukai pelanggan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5457", mondai: 2, number: 5, answer: "C",
    options: ["虫好きの人が何が欲しいか調べたこと", "自分たちの興味を追求したこと", "子供たちの意見を基に改良したこと", "価値観の近い友人とチームを組んだこと"],
    questionJa: "高校生は優勝できた理由は何だと言っていますか？",
    questionId: "Apa alasan siswa SMA bisa menjuarai kompetisi menurut pengakuannya?",
    optionTranslations: ["Meneliti apa yang diinginkan orang yang suka serangga", "Mengejar minat mereka sendiri", "Meningkatkan berdasarkan pendapat anak-anak", "Berkolaborasi dengan teman yang memiliki nilai sama"],
    translation: `Narator: Di kontes pengembangan perangkat lunak komputer oleh siswa SMA, pembawa acara wanita dan siswa SMA berbicara. Apa alasan siswa SMA bisa menjuarai kompetisi?
Pembawa acara: Kontes pengembangan perangkat lunak oleh siswa SMA, tim juara, pemimpin SMA Nishiyama, Suzuki-san. Selamat!
Siswa: Terima kasih.
Pembawa acara: Bisakah Anda menjelaskan perangkat lunak yang dikembangkan?
Siswa: Ya. Kami sangat menyukai serangga, dan ide ini muncul karena kami berpikir akan menyenangkan jika orang yang suka serangga seperti kami bisa lebih menikmati observasi serangga. Saat menemukan serangga dan memotretnya dengan perangkat mobile yang terhubung internet, nama serangga otomatis dicari dari database. Dan nama serangga yang ditemukan serta lokasi pemotretan otomatis tercatat.
Pembawa acara: Luar biasa!
Siswa: Karena ini sesuatu yang kami minati, kami mengerjakannya dengan penuh semangat.
Pembawa acara: Begitu ya. Apa kunci kemenangan?
Siswa: Hmm. Pada tahap prototipe selesai, kami meminta siswa SD untuk mencobanya, dan berdasarkan masukan mereka kami melakukan perbaikan berulang. Itu yang mungkin menghasilkan hasil yang baik. Karena kami bekerja sama dengan teman-teman yang memiliki nilai yang sama, sangat menyenangkan.
Narator: Apa alasan siswa SMA bisa menjuarai kompetisi?`,
    rationale: "Siswa SMA menjelaskan bahwa kunci kemenangan adalah pada tahap prototipe, mereka meminta siswa SD untuk mencoba dan berdasarkan masukan anak-anak tersebut, mereka melakukan perbaikan berulang. Jawaban C benar.",
    points: ["試作品ができた段階で小学生に頼んで実際に使ってもらい berarti meminta siswa SD mencoba prototipe.", "その声を元に改良を重ねた berarti melakukan perbaikan berdasarkan masukan mereka.", "自分たちが興味があること motivasi awal, tetapi alasan menang adalah masukan dari anak-anak."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5458", mondai: 2, number: 6, answer: "A",
    options: ["負担のない働き方をすること", "食品ロスを減らすこと", "売り上げを伸ばすこと", "客に満足してもらうこと"],
    questionJa: "社長がレストラン経営で一番大切にしていることは何ですか？",
    questionId: "Apa yang paling diutamakan presiden direktur dalam mengelola restoran?",
    optionTranslations: ["Bekerja tanpa beban berlebihan", "Mengurangi food loss", "Meningkatkan penjualan", "Membuat pelanggan puas"],
    translation: `Narator: Di televisi, pembawa acara pria dan presiden direktur restoran berbicara. Apa yang paling diutamakan presiden direktur dalam mengelola restoran?
Pembawa acara: Kami berbicara dengan Pak Honda, pemilik Restoran Sakura yang sangat populer. Makan siang dibatasi 100 porsi per hari, hanya buka untuk makan siang. Mengapa Anda mengambil kebijakan bisnis seperti ini?
Presiden: Untuk mempertahankan motivasi kerja karyawan. Dengan adanya batas 100 porsi, begitu tercapai bisa selesai, jadi meskipun pelanggan banyak dan sibuk, kami bisa tetap semangat. Tanpa batas dan hanya dibatasi waktu, semakin banyak pelanggan semakin terasa berat.
Pembawa acara: Oh, begitu. Dengan menjadikan habis sebagai target harian, food loss seperti membuang sisa makanan hampir tidak ada ya?
Presiden: Bisa dikatakan hampir tidak ada food loss. Dari situ juga keuntungan toko meningkat.
Pembawa acara: Tapi, kalau buka malam juga pasti penjualan bertambah?
Presiden: Memang benar. Tapi, alasan hanya buka makan siang adalah agar saya dan semua karyawan bisa bekerja tanpa beban berlebihan, itu adalah pilar manajemen. Meskipun hanya buka siang, ada persiapan dan pembersihan, jam kerja sekitar jam 9 sampai jam 5.
Pembawa acara: Hanya buka siang, tidak merepotkan pelanggan?
Presiden: Ada sisi seperti itu. Tapi, dengan itu kami berusaha menyediakan produk dan layanan tanpa kompromi, jadi saya rasa pelanggan puas.
Narator: Apa yang paling diutamakan presiden direktur dalam mengelola restoran?`,
    rationale: "Presiden direktur secara eksplisit menyatakan bahwa alasan utama hanya buka makan siang adalah agar dia dan karyawan bisa bekerja tanpa beban berlebihan (無理なく働く). Meskipun food loss berkurang dan pelanggan puas disebutkan, itu adalah efek samping, bukan tujuan utama. Jawaban A benar.",
    points: ["従業員が働く意欲を維持するため berarti untuk mempertahankan motivasi kerja karyawan.", "私と従業員のみんなが無理なく働くため menegaskan tujuan utama: bekerja tanpa beban.", "経営の柱 berarti ini adalah pilar utama manajemen."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5459", mondai: 2, number: 7, answer: "C",
    options: ["さまざまな文化を比較すること", "社会と文化を分けて考えること", "社会と自分を関連させて考えること", "建設的な議論の方法を学ぶこと"],
    questionJa: "先生は、この授業の一番の目的何だと言っていますか？",
    questionId: "Menurut guru, apa tujuan utama mata kuliah ini?",
    optionTranslations: ["Membandingkan berbagai budaya", "Membedakan antara masyarakat dan budaya", "Menghubungkan masyarakat dengan diri sendiri", "Mempelajari cara berdiskusi yang konstruktif"],
    translation: `Narator: Di kuliah universitas, seorang guru berbicara. Menurut guru, apa tujuan utama mata kuliah ini?
Guru: Di mata kuliah Pengantar Sosial Budaya ini, setiap kali kita akan membahas berbagai tema yang berkaitan dengan masyarakat dan budaya. Mungkin kalian memikirkan masyarakat dan budaya secara terpisah, tetapi penting untuk memahami bahwa keduanya saling terkait. Perkuliahan dilakukan dengan kombinasi ceramah dan diskusi. Melalui ceramah dan diskusi, dengan memikirkan kaitan antara budaya dan masyarakat, tujuan mata kuliah ini adalah agar kalian dapat memahami apa yang terjadi di masyarakat saat ini sebagai sesuatu yang dekat dengan diri sendiri. Untuk itu, mari kita juga memajukan diskusi yang konstruktif berdasarkan masing-masing tema.
Narator: Menurut guru, apa tujuan utama mata kuliah ini?`,
    rationale: "Guru secara eksplisit menyatakan tujuan mata kuliah: melalui ceramah dan diskusi, memikirkan kaitan antara budaya dan masyarakat, lalu memahami apa yang terjadi di masyarakat saat ini sebagai sesuatu yang dekat dengan diri sendiri (自分の身近なこととして捉える). Jawaban C benar.",
    points: ["文化と社会との繋がりを考えた上で berarti dengan memikirkan kaitan budaya dan masyarakat.", "社会で起きていることを自分の身近なこととして捉える adalah tujuan utama.", "建設的な議論 adalah metode, bukan tujuan utama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5479", mondai: 5, number: 1, answer: "D",
    options: ["1", "2", "3", "4"],
    questionJa: "この部では新たに何をすることにしましたか？",
    questionId: "Apa yang diputuskan untuk dilakukan di divisi ini?",
    optionTranslations: ["Mengurangi agenda rapat", "Mematuhi waktu akhir rapat", "Mengirimkan materi kepada peserta sebelum rapat", "Berbagi pendapat di antara peserta sebelum rapat"],
    translation: `Narator: Di kantor, seorang manajer dan 2 orang staf berbicara.
A: Rapat bulanan divisi sering terlalu lama. Ada pendapat bahwa rapat memakan waktu terlalu banyak. Apakah Anda juga berpikir begitu?
Staf pria: Ya. Sering kali rapat berlarut-larut, dan apakah agendanya tidak bisa dipersempit? Banyak hal yang tidak perlu dibahas bersama kan?
F: Tapi kalau dikurangi terlalu banyak, masalah divisi ini tidak bisa dibagi dan akan sulit bekerja sebagai tim.
A: Ya, saya juga sadar soal pembagian informasi. Agenda sendiri sudah ditetapkan dengan tepat setiap kali.
M: Kalau begitu, bagaimana kalau kita menerapkan aturan bahwa begitu waktu yang dijadwalkan tiba, rapat harus selesai?
F: Itu pernah diterapkan di divisi lain sebelumnya, tapi semua orang terlalu memikirkan waktu dan pendapat jadi sulit disampaikan.
A: Kalau begitu, tidak ada gunanya.
F: Materi rapat sudah dikirim sebelumnya, tapi bukan hanya membaca materi, bagaimana kalau ada pendapat atau usulan, diberitahukan terlebih dahulu kepada peserta rapat? Jika pendapat apa saja yang ada sudah dibagi, waktu diskusi di rapat bisa dipersingkat.
A: Oh begitu.
M: Jadi harus mengumpulkan pendapat sebelum rapat ya.
F: Tidak perlu sejauh itu, cukup kalau ada pendapat, kirimkan ke semua peserta lewat email saja. Kalau begitu, mulai dari rapat berikutnya kita coba.
Narator: Apa yang diputuskan untuk dilakukan di divisi ini?`,
    rationale: "Setelah berdiskusi, mereka memutuskan untuk berbagi pendapat di antara peserta rapat sebelum rapat dimulai (出席者の間で事前に意見を共有する). Opsi lain seperti mengurangi agenda ditolak, mematuhi waktu akhir juga ditolak karena pengalaman divisi lain. Jawaban D benar.",
    points: ["意見があれば出席者全員にメールで送っておいてもらえれば十分 berarti cukup mengirim email jika ada pendapat.", "会議で話し合う時間が短縮される berarti waktu diskusi bisa dipersingkat.", "次の会議からやってみましょう menegaskan keputusan: mulai dari rapat berikutnya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5480", mondai: 5, number: 2, answer: "B",
    options: ["1 番の部屋", "2 番の部屋", "3 番の部屋", "4 番の部屋"],
    questionJa: "男の人はどの部屋へ行きますか？",
    questionId: "Pria itu pergi ke ruang berapa?",
    optionTranslations: ["Ruang nomor 1", "Ruang nomor 2", "Ruang nomor 3", "Ruang nomor 4"],
    translation: `Narator: Di simposium, pembawa acara berbicara. Setelah itu, seorang pria dan wanita berbicara.
Pembawa acara: Eh~, bagian pertama kami telah mendengarkan cerita dari 4 orang guru dengan tema "Sehat Sepanjang Hidup". Di bagian kedua, akan dibagi menjadi 4 ruang, dan Anda akan berdiskusi langsung dengan masing-masing guru. Silakan pindah ke ruang yang sesuai dengan minat Anda.
Ruang 1 adalah Profesor Konishi yang memperkenalkan tentang tidur dan nutrisi dari sudut pandang kedokteran preventif. Ruang 2 adalah Profesor Sugiyama yang membahas tentang masalah mental lansia dan penanganannya. Ruang 3 adalah pelatih olahraga Takahashi yang membahas tentang senam untuk membuat tubuh kuat. Ruang 4 adalah Profesor Ikeda yang membahas informasi terbaru tentang metode pengobatan penyakit. Baik, kita mulai 10 menit lagi.
Pria: Bagian pertama, sangat bermanfaat ya. Saya baru mulai ke gym olahraga belakangan ini, jadi termotivasi untuk terus berusaha.
Wanita: Oh~. Kalau begitu, bagian kedua Anda ke ruang pelatih olahraga?
Pria: Hmm~. Sebenarnya belakangan ini ibu saya sering sedih karena merasa semakin banyak hal yang tidak bisa dilakukan seiring bertambahnya usia. Jadi saya ingin mendengar cara untuk menyemangati ibu saya.
Narator: Pria itu pergi ke ruang berapa?`,
    rationale: "Pria menjelaskan bahwa ibunya sedih karena semakin banyak hal yang tidak bisa dilakukan seiring bertambahnya usia, dan ia ingin mendengar cara menyemangati ibunya. Ini terkait dengan masalah mental lansia, yang dibahas oleh Profesor Sugiyama di Ruang 2. Jawaban B benar.",
    points: ["母が年をとってできないことが増えてきたって落ち込んでて berarti ibu sedih karena bertambahnya keterbatasan usia.", "母を少しでも元気づける方法を聞きたい berarti ingin tahu cara menyemangati ibu.", "高齢者の心の問題とその対応 adalah topik Ruang 2 (Profesor Sugiyama)."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2022-5481", mondai: 5, number: 3, answer: "A",
    options: ["1 番の部屋", "2 番の部屋", "3 番の部屋", "4 番の部屋"],
    questionJa: "女の人はどの部屋に行きますか？",
    questionId: "Wanita itu pergi ke ruang berapa?",
    optionTranslations: ["Ruang nomor 1", "Ruang nomor 2", "Ruang nomor 3", "Ruang nomor 4"],
    translation: `Wanita: Begitu ya. Semoga dapat nasihat yang baik ya. Saya berencana mendengarkan tentang cara mencegah penyakit sebelum terjadi. Belakangan ini saya sakit kepala parah dan pergi ke rumah sakit untuk pemeriksaan.
Pria: Oh? Begitu ya?
Wanita: Ternyata tidak ditemukan sesuatu yang buruk... Sepertinya hanya kurang tidur dan kelelahan yang menumpuk. Tapi jadi sadar betapa pentingnya tidur dan kebiasaan hidup sehari-hari... Makanya saya mau mendengarkan cerita itu.
Narator: Wanita itu pergi ke ruang berapa?`,
    rationale: "Wanita menjelaskan bahwa ia ingin mendengar tentang cara mencegah penyakit sebelum terjadi, dan ia menyadari pentingnya tidur dan kebiasaan hidup sehari-hari. Topik ini terkait dengan kedokteran preventif tentang tidur dan nutrisi, yang dibahas oleh Profesor Konishi di Ruang 1. Jawaban A benar.",
    points: ["病気を未然に防ぐ方法 berarti cara mencegah penyakit sebelum terjadi.", "睡眠とか、日々の生活習慣って大事 berarti menyadari pentingnya tidur dan kebiasaan hidup.", "予防医学の見地から睡眠や栄養 adalah topik Ruang 1 (Profesor Konishi)."],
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
