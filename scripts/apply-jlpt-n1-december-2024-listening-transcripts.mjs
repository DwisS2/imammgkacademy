import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const PACKAGE_ID = "jlpt-n1-mock-test-december-2024";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2024/";
const TRANSCRIPT_SOURCE = "https://www.tiengnhatdongian.com/wp-content/uploads/2025/07/dap-an-va-script-JLPT-N1-thang-12_2024.pdf";
const TRANSCRIPT_DATA_PATH = path.resolve("scripts/data/jlpt-n1-december-2024-listening-transcripts.json");
const APPLY = process.argv.includes("--apply");
const outputArg = process.argv.find((arg) => arg.startsWith("--output="));
const outputPath = outputArg ? path.resolve(outputArg.slice("--output=".length)) : null;

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
if (!fs.existsSync(TRANSCRIPT_DATA_PATH)) throw new Error(`Transcript data is missing: ${TRANSCRIPT_DATA_PATH}`);

const sourceTranscripts = JSON.parse(fs.readFileSync(TRANSCRIPT_DATA_PATH, "utf8"));
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const configs = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9158", mondai: 1, number: 1, answer: "C",
    translation: [
      ["Narator", "Di klub teater universitas, seorang mahasiswi berbicara dengan mahasiswa yang menjadi ketua klub. Apa yang harus dilakukan mahasiswi itu setelah ini?"],
      ["Wanita", "Suzuki, untuk acara pengalaman klub guna merekrut mahasiswa baru minggu depan, sudah ada pendaftar yang melihat poster."],
      ["Pria", "Ya, kita harus melanjutkan persiapan. Peserta akan mencoba sebagian pementasan, bukan? Bagaimana dengan adegan kandidat dari naskah yang kuminta kamu pilih?"],
      ["Wanita", "Saya sudah memilih tiga adegan yang bisa digunakan meskipun pesertanya banyak."],
      ["Pria", "Kalau begitu, aku akan memilih satu dari tiga itu dan mencetak dialognya. Pada hari acara kita juga perlu bantuan untuk penerimaan dan pengarahan, jadi tolong tentukan siapa menangani tugas apa."],
      ["Wanita", "Baik. Bagaimana dengan brosur informasi keanggotaan yang akan dibagikan?"],
      ["Pria", "Aku akan meminta mahasiswa tahun kedua mencetaknya."],
      ["Wanita", "Baik."],
    ],
    optionTranslations: ["Memilih adegan yang akan digunakan pada acara pengalaman klub", "Mencetak dialog", "Menentukan pembagian tugas pada hari acara", "Mencetak brosur"],
    rationale: "Mahasiswi sudah memilih tiga kandidat adegan. Ketua akan memilih adegan akhir dan mencetak dialog, sedangkan mahasiswa tahun kedua mencetak brosur. Permintaan yang ditujukan kepadanya adalah membagi tugas penerimaan dan pengarahan pada hari acara, sehingga jawaban C benar.",
    points: ["Pisahkan pekerjaan yang sudah selesai dari tugas berikutnya.", "Ungkapan dare ga nani o tantou suru ka wari futte hoshii menunjukkan permintaan pembagian tugas."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9159", mondai: 1, number: 2, answer: "B",
    translation: [
      ["Narator", "Di perusahaan makanan, seorang kepala bagian dan seorang wanita membicarakan yakisoba beku yang sedang dikembangkan. Bagaimana wanita itu akan memperbaikinya?"],
      ["Pria", "Ueda, saya sudah melihat hasil angket uji rasa yakisoba beku yang kamu tangani."],
      ["Wanita", "Ya."],
      ["Pria", "Keunggulan berupa isian yang banyak mendapat penilaian baik. Namun, cukup banyak komentar bahwa rasanya terlalu kuat atau asin. Tolong kurangi kadar garamnya. Ada yang menilai jumlah mi cukup dan ada yang merasa sedikit, tetapi biaya tidak memungkinkan jumlah mi ditambah."],
      ["Wanita", "Benar. Saya sempat berpikir membuat minya lebih tebal agar lebih mengenyangkan."],
      ["Pria", "Tidak ada penilaian negatif tentang ketebalan mi dan harus dijaga keseimbangannya dengan isian, jadi untuk sementara pertahankan seperti sekarang. Tolong perbaiki sebelum uji rasa berikutnya."],
      ["Wanita", "Baik."],
    ],
    optionTranslations: ["Menambah jumlah isian", "Mengurangi kadar garam", "Menambah jumlah mi", "Mengubah ketebalan mi"],
    rationale: "Isian sudah dinilai baik, jumlah mi tidak dapat ditambah karena biaya, dan ketebalan mi diminta tetap. Satu-satunya perubahan yang diperintahkan adalah mengurangi kadar garam, sehingga jawaban B benar.",
    points: ["Komentar negatif utama adalah rasa terlalu kuat dan asin.", "Toriaezu genjou iji de membatalkan usulan perubahan ketebalan mi."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9160", mondai: 1, number: 3, answer: "C",
    translation: [
      ["Narator", "Seorang pemandu berbicara di kelas alam hutan. Apa yang pertama-tama dilakukan peserta tur berjalan di hutan musim dingin setelah ini?"],
      ["Pria", "Terima kasih sudah mengikuti tur. Nanti kita memasang alat bernama snowshoe pada sepatu untuk berjalan di atas salju. Biasanya peserta lebih dahulu menonton video tentang satwa hutan, tetapi cuaca akan memburuk sehingga urutannya diubah dan kita berjalan lebih dahulu. Sekarang kita akan mengambil foto kenang-kenangan, jadi berkumpullah di pintu masuk gedung ini. Setelah itu kita memakai snowshoe. Peta dari meja penerimaan digunakan saat berjalan."],
    ],
    optionTranslations: ["Memasang alat untuk berjalan di atas salju pada sepatu", "Menonton video tentang satwa hutan", "Berpindah ke pintu masuk gedung", "Menerima peta tur"],
    rationale: "Urutan normal diubah karena cuaca. Sebelum memakai snowshoe dan memulai tur, peserta diminta berkumpul di pintu masuk untuk berfoto. Karena itu tindakan pertama adalah berpindah ke pintu masuk gedung, yaitu C.",
    points: ["Junban o irekae menandai perubahan urutan kegiatan.", "Kore kara kinen shashin o toru node menunjukkan tindakan yang dilakukan segera."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9161", mondai: 1, number: 4, answer: "B",
    translation: [
      ["Narator", "Melalui telepon, manajer kafe dan seorang pria dari perusahaan konstruksi membicarakan renovasi toko. Bagian apa yang akan diperbaiki pria itu dalam rancangan kali ini?"],
      ["Wanita", "Saya Honda dari Cafe Cherry. Saya sudah melihat rancangan revisi yang dikirim lewat surel."],
      ["Pria", "Berdasarkan permintaan sebelumnya, bahan lantai sudah diganti menjadi kayu. Bagaimana gambar visualisasinya?"],
      ["Wanita", "Terasa lebih hangat, tetapi bagian dalam tampak lebih gelap. Dinding dan lampunya sama seperti sebelumnya, bukan?"],
      ["Pria", "Dinding tetap berwarna bata dan lampunya sama. Lantainya juga bisa diganti ke warna yang lebih terang."],
      ["Wanita", "Lantainya sudah baik. Bisakah dibuat rancangan dengan tingkat kecerahan warna dinding yang berbeda? Setelah melihatnya, mungkin saya mempertimbangkan mengganti lampu."],
      ["Pria", "Baik, saya akan menaikkan tingkat kecerahannya dan mengirim revisi. Bagaimana desain konter yang juga sudah diubah?"],
      ["Wanita", "Saya menyukainya. Gunakan yang itu."],
    ],
    optionTranslations: ["Bahan lantai", "Kecerahan warna dinding", "Perangkat lampu", "Desain konter"],
    rationale: "Manajer menerima lantai dan desain konter. Lampu baru mungkin dipertimbangkan setelah melihat revisi. Permintaan langsung saat ini adalah menaikkan kecerahan warna dinding, sehingga jawaban B benar.",
    points: ["Tokoro wa kore de ii menutup kemungkinan perubahan pada bagian tersebut.", "Baai ni yotte wa menunjukkan lampu baru belum menjadi keputusan saat ini."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9162", mondai: 1, number: 5, answer: "A",
    translation: [
      ["Narator", "Di perusahaan pembuat perlengkapan perawatan lansia, seorang kepala bagian berbicara dengan pegawai pria. Apa yang harus dilakukan pria itu hari ini?"],
      ["Wanita", "Tanaka, saya ingin membicarakan pameran perlengkapan perawatan lansia bulan depan."],
      ["Pria", "Baik."],
      ["Wanita", "Tugasmu adalah memesan sewa perlengkapan venue, mengirim surat pemberitahuan kepada klien, dan menyiapkan katalog."],
      ["Pria", "Kemarin saya sudah mengirim draf surat dan formulir pesanan untuk perusahaan penyewaan."],
      ["Wanita", "Suratnya sudah baik, kirim minggu ini. Jumlah panel dan meja pada formulir masih sama dengan tahun lalu, padahal ruang negosiasi bertambah tiga. Tambahkan jumlahnya."],
      ["Pria", "Baik."],
      ["Wanita", "Sebelum pesanan dikirim, saya harus mendapat persetujuan bagian akuntansi, jadi tolong revisi hari ini. Katalog terbaru akan dikirim dan tinggal dibawa pada hari acara."],
    ],
    optionTranslations: ["Memperbaiki formulir pesanan perlengkapan", "Mengirim surat pemberitahuan kepada mitra bisnis", "Memesan katalog", "Menghubungi bagian akuntansi"],
    rationale: "Surat cukup dikirim minggu ini, katalog akan datang otomatis, dan kepala bagian yang meminta persetujuan akuntansi. Tugas yang secara tegas harus selesai hari ini adalah memperbaiki jumlah perlengkapan pada formulir pesanan, yaitu A.",
    points: ["Kyoujuu ni shuusei onegaishimasu menetapkan tenggat hari ini.", "Perhatikan siapa pelaku tugas: persetujuan akuntansi dilakukan kepala bagian."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9163", mondai: 2, number: 1, answer: "A",
    translation: [
      ["Narator", "Di radio, penyiar berbicara dengan pria yang bekerja di perusahaan kembang api. Apa yang membuat pria itu ingin menjadi perajin kembang api?"],
      ["Wanita", "Hari ini kita berbincang dengan Morita yang membuat dan meluncurkan kembang api. Banyak orang di bidang ini mewarisi usaha keluarga, bukan?"],
      ["Pria", "Ya, tetapi kasus saya berbeda."],
      ["Wanita", "Begitu?"],
      ["Pria", "Saat kuliah saya pertama kali melihat kembang api dari dekat di lokasi festival. Suaranya menggema di perut dan kekuatannya luar biasa; saya benar-benar terpikat. Saya ingin membuat dan meluncurkan kembang api seperti itu, lalu memohon kepada teman yang keluarganya memiliki perusahaan kembang api agar saya bisa masuk ke bidang ini."],
      ["Wanita", "Bagaimana setelah menjalani pekerjaan ini?"],
      ["Pria", "Bahan disusun dalam belahan bola. Sedikit pergeseran saja membuat bentuknya sangat terdistorsi di langit. Sulit menyusunnya dengan tepat, sehingga keberhasilan memberi kepuasan yang tak tergantikan."],
    ],
    optionTranslations: ["Terpesona oleh kekuatan kembang api", "Temannya mulai bekerja di bidang kembang api", "Tertarik pada proses pembuatan kembang api", "Menganggap pekerjaan itu memberi rasa pencapaian"],
    rationale: "Pemicu awalnya adalah pengalaman melihat kembang api dari dekat dan terpikat oleh suara serta kekuatannya. Teman hanya membantunya masuk ke bidang tersebut, sedangkan proses pembuatan dan rasa pencapaian baru ia ketahui setelah bekerja. Jawaban A benar.",
    points: ["Kokoro o ubawareta menyatakan ia sangat terpikat.", "Bedakan kikkake atau pemicu awal dari kesan setelah menjalani pekerjaan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9164", mondai: 2, number: 2, answer: "D",
    translation: [
      ["Narator", "Dalam kontes di museum sains antariksa, pembawa acara berbicara dengan seorang wanita. Menurut wanita itu, apa bagian tersulit dalam pengembangan makanan antariksa?"],
      ["Pria", "Ini Nakayama, pemimpin tim pemenang kontes. Selamat. Tim Anda mengembangkan ikan kaleng. Pasti sulit, bukan?"],
      ["Wanita", "Ya. Sulit membuatnya tetap enak dimakan di luar angkasa dan menjaga nutrisinya."],
      ["Pria", "Rasanya cukup kuat."],
      ["Wanita", "Indra perasa melemah di luar angkasa, jadi rasanya dibuat kuat. Sausnya juga dikentalkan agar tidak berhamburan."],
      ["Pria", "Teksturnya pas dan mudah dimakan."],
      ["Wanita", "Itulah kendala terbesar. Karena di luar angkasa hanya memakai sendok, ikan dibuat lunak, tetapi kami juga ingin teksturnya tetap terasa. Kami terus mencoba sampai akhirnya menemukan tingkat kelunakan sekarang."],
    ],
    optionTranslations: ["Memproses ikan agar nutrisinya terjaga", "Mengatur kekuatan rasa", "Mencegah saus berhamburan", "Menyesuaikan kekerasan daging ikan"],
    rationale: "Nutrisi, rasa, dan kekentalan saus memang dibahas, tetapi wanita secara eksplisit menyebut penyesuaian tekstur sebagai kendala terbesar dan bagian yang membutuhkan percobaan sampai akhir. Karena itu D benar.",
    points: ["Soko ga saidai no nankan deshita adalah penanda eksplisit bagian tersulit.", "Saigo made shikousakugo shita memperkuat bahwa tekstur merupakan fokus utama."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9165", mondai: 2, number: 3, answer: "D",
    translation: [
      ["Narator", "Dalam pelatihan pemimpin perusahaan, seorang instruktur berbicara. Hal apa yang ia usahakan agar tidak terlupa saat berinteraksi dengan bawahan?"],
      ["Pria", "Kunci keberhasilan kerja tim adalah pemimpin membangun hubungan baik dengan bawahan. Kita sering mendengar pentingnya rasa terima kasih dan senyum. Namun saya sendiri kadang harus memberi kritik keras dan tidak selalu bisa hanya mendengar alasan bawahan. Bahkan saat seperti itu, saya berusaha menutup pembicaraan dengan kata-kata yang mengarahkan kesadaran bawahan menjadi positif, seperti 'jadikan ini pelajaran dan berusahalah lagi berikutnya'. Cara membangun hubungan tidak hanya satu; temukan cara Anda sendiri melalui pelatihan ini."],
    ],
    optionTranslations: ["Memiliki rasa terima kasih kepada bawahan", "Berinteraksi dengan bawahan sambil tersenyum", "Mendengarkan bawahan dengan baik", "Mengakhiri pembicaraan dengan kata-kata positif"],
    rationale: "Rasa terima kasih dan senyum disebut sebagai nasihat umum. Pengalaman pribadi instruktur ditandai dengan kokorogakete imashita: bahkan saat memberi kritik, ia selalu mengakhiri pembicaraan dengan kata-kata yang positif. Jadi D benar.",
    points: ["Tada atau tada sonna toki demo mengarahkan perhatian ke kebiasaan nyata pembicara.", "Kokorogakeru berarti mengusahakan atau membiasakan diri melakukan sesuatu."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9166", mondai: 2, number: 4, answer: "A",
    translation: [
      ["Narator", "Di televisi, penyiar pria berbicara dengan manajer toko bunga. Menurut manajer, bagian mana dari layanan pengiriman bunga yang paling disukai pelanggan?"],
      ["Pria", "Layanan pengiriman bunga secara berkala di toko ini populer, ya?"],
      ["Wanita", "Ya. Kami membuat buket dengan kelompok warna yang diminta pelanggan. Bunganya diproses dengan teliti agar mekar lebih lama."],
      ["Pria", "Seberapa sering bunga dikirim?"],
      ["Wanita", "Pelanggan bisa memilih bulanan, mingguan, atau dua minggu sekali."],
      ["Pria", "Apakah ukuran buket juga bisa dipilih?"],
      ["Wanita", "Ukurannya tetap dan cocok untuk meja kecil. Menurut saya, hal yang paling dinilai tinggi adalah pelanggan dapat memilih warna kesukaan setiap kali."],
    ],
    optionTranslations: ["Dapat memilih nuansa warna bunga", "Bunga diproses agar dapat dinikmati lebih lama", "Dapat memilih frekuensi pengiriman", "Buket bunganya bervolume besar"],
    rationale: "Layanan juga menawarkan bunga tahan lama dan pilihan frekuensi, tetapi manajer mengatakan nani yori takai hyouka atau yang paling dinilai tinggi adalah memilih warna kesukaan setiap kali. Jawaban A benar.",
    points: ["Nani yori menandai aspek yang lebih utama daripada semua keunggulan lain.", "Ukuran buket justru tetap, sehingga D tidak sesuai."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9167", mondai: 2, number: 5, answer: "B",
    translation: [
      ["Narator", "Dalam turnamen sepak bola sekolah menengah, seorang penyiar mewawancarai pelatih. Mengapa menurut pelatih mereka bisa memenangkan pertandingan hari ini?"],
      ["Wanita", "Selamat, Pelatih. Bagaimana pertandingan hari ini?"],
      ["Pria", "Para pemain bekerja keras. Lawannya juara tahun lalu dan kami kebobolan lebih dulu, sehingga pada babak pertama tidak bisa bermain seperti latihan. Namun dalam keadaan tertinggal, mereka tidak mengendurkan serangan dan berjuang gigih sampai akhir; itulah yang membawa kemenangan. Saya berharap pertandingan seperti ini mengembangkan teknik dan mental mereka. Untuk strategi, masih ada hal yang harus diperbaiki seperti waktu pergantian pemain."],
    ],
    optionTranslations: ["Sejak babak pertama dapat bermain seperti latihan", "Terus menyerang tanpa menyerah", "Teknik setiap pemain meningkat", "Dapat mengganti pemain pada waktu yang tepat"],
    rationale: "Mereka tidak bermain sesuai latihan pada babak pertama dan waktu pergantian pemain masih perlu diperbaiki. Peningkatan teknik adalah harapan untuk masa depan. Penyebab kemenangan yang disebut langsung adalah terus menyerang dan berjuang sampai akhir, yaitu B.",
    points: ["Kougeki no te o yurumezu berarti tidak mengendurkan serangan.", "Shouri ni tsunagatta menunjukkan hubungan sebab langsung dengan kemenangan."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9168", mondai: 2, number: 6, answer: "B",
    translation: [
      ["Narator", "Di balai kota, atasan wanita dan pegawai pria membicarakan seminar bagi warga. Usulan apa yang mereka putuskan akan diajukan dalam rapat untuk seminar berikutnya?"],
      ["Wanita", "Ito, saya ingin membawa rencana seminar untuk calon pengusaha ke rapat minggu depan. Sudah memikirkan ide berdasarkan angket tahun lalu?"],
      ["Pria", "Tahun lalu kita mengundang pengusaha terkenal, tetapi banyak peserta ingin pengetahuan yang lebih konkret. Bagaimana kalau mengundang orang dari lembaga keuangan untuk menjelaskan modal dan pembiayaan?"],
      ["Wanita", "Baik."],
      ["Pria", "Bisa juga mengundang pengacara untuk prosedur hukum pendirian perusahaan. Ada pula usulan diskusi kelompok menurut industri dengan pengusaha berpengalaman."],
      ["Wanita", "Diskusi kelompok memerlukan peninjauan venue, jadi lakukan lain kali."],
      ["Wanita", "Kami ingin mengundang ahli dari kedua bidang, tetapi anggaran terbatas. Komentar mana yang lebih banyak?"],
      ["Pria", "Ada komentar tentang prosedur hukum, tetapi komentar mengenai pengadaan modal lebih menonjol."],
      ["Wanita", "Kalau begitu, mari ajukan mengundang ahli di bidang itu sebagai rencana berikutnya."],
    ],
    optionTranslations: ["Mengadakan ceramah dengan pengusaha terkenal", "Mengadakan ceramah dengan ahli keuangan", "Mengadakan ceramah dengan pengacara", "Mengadakan diskusi kelompok menurut industri"],
    rationale: "Diskusi kelompok ditunda dan anggaran tidak cukup untuk dua ahli. Karena angket lebih banyak menyoroti pengadaan modal, mereka memilih ahli bidang keuangan. Jawaban B benar.",
    points: ["Hou ga me ni tsukimashita membandingkan jumlah atau dominasi komentar.", "Sono houmen no senmonka merujuk kembali pada bidang pengadaan modal."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9185", mondai: 5, number: 1, answer: "D",
    questionTranslation: "Apa yang diputuskan akan dilakukan terlebih dahulu untuk memulihkan penjualan toko buku?",
    translation: [
      ["Narator", "Di toko buku, manajer dan dua pegawai berbicara."],
      ["Pria 1", "Pelanggan dan penjualan menurun, terlebih ada toko buku baru dekat stasiun. Adakah ide untuk memulihkan penjualan?"],
      ["Wanita", "Buku peringkat atas nasional sekarang berada dekat pintu masuk. Bagaimana kalau dipindah dekat kasir agar lebih terlihat?"],
      ["Pria 1", "Buku desain sejak dulu laku karena banyak perusahaan desain di sekitar sini. Bagaimana kalau diberi kartu rekomendasi pegawai? Kita pernah melakukannya, tetapi memakan waktu."],
      ["Wanita", "Atau memperbanyak jenis majalah untuk menarik pelanggan baru?"],
      ["Pria 2", "Menurut saya sebaiknya tetap menargetkan pelanggan lama. Bagaimana kalau semua buku terkait desain, termasuk buku foto dan majalah, dikumpulkan menjadi satu pojok? Itu dapat menjadi kekuatan toko kita."],
      ["Wanita", "Pojok baru? Di mana tempatnya?"],
      ["Pria 1", "Mari tambah rak di area baca yang ada sofanya dan kumpulkan semuanya di sana. Mengumpulkannya di satu tempat akan lebih menonjol. Kartu rekomendasi dipertimbangkan setelah melihat hasilnya."],
    ],
    optionTranslations: ["Meletakkan buku terlaris dekat kasir", "Memberi kartu rekomendasi pada buku desain", "Memperluas pojok majalah", "Membuat pojok khusus buku terkait desain"],
    rationale: "Keputusan akhir adalah menambah rak di area baca dan mengumpulkan semua buku terkait desain menjadi satu pojok. Kartu rekomendasi ditunda, sedangkan usulan kasir dan perluasan majalah tidak dipilih. Jawaban D benar.",
    points: ["Ja dan sou shiyou menunjukkan keputusan yang disepakati.", "Yousu o mite kara berarti tindakan tersebut ditunda sampai hasil awal terlihat."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9186", mondai: 5, number: 2, answer: "A",
    questionTranslation: "Pabrik mana yang ingin dikunjungi pria itu?",
    translation: [
      ["Narator", "Suami istri berbicara sambil menonton televisi. Acara memperkenalkan empat pabrik yang dapat dikunjungi masyarakat."],
      ["Wanita 1", "Di Higashiya, pengunjung melihat produksi sup gelas lalu membuat sup orisinal dengan isian dan bubuk pilihan untuk dibawa pulang. Di Nishimaru, ahli pengecap menjelaskan pemeriksaan rasa susu. Di Minami, pengunjung melihat pembuatan bola sepak, mewarnai bola kecil, dan membawanya pulang. Di Kitaya, pengunjung melihat pembuatan mainan kendaraan serta dapat membeli produk khusus pabrik."],
      ["Wanita 2", "Menarik. Bagaimana kalau kita pergi bersama anak kita?"],
      ["Pria", "Aku tertarik pada pemeriksaan susu oleh manusia, tetapi karena membawa anak, tempat yang bisa membuat sesuatu lebih baik."],
      ["Wanita 2", "Yang membuat bola?"],
      ["Pria", "Bukan. Menarik jika sup yang biasa kita minum bisa dibuat dengan rasa berbeda. Aku memilih tempat itu. Kamu memilih yang mana? Tempat mainan kendaraan kesukaan Ryota?"],
      ["Wanita 2", "Di sana dia mungkin meminta dibelikan produk. Tempat yang memberi oleh-oleh lebih baik karena kita tidak perlu membelinya dan bisa dimainkan di rumah."],
      ["Pria", "Baik, kita tanyakan juga kepada Ryota sebelum memutuskan."],
    ],
    optionTranslations: ["Pabrik Higashiya", "Pabrik Nishimaru", "Pabrik Minami", "Pabrik Kitaya"],
    rationale: "Pria menginginkan tempat yang memungkinkan pengunjung membuat sesuatu. Ia menolak tebakan pabrik bola dan mengatakan ingin membuat rasa sup yang berbeda. Itu adalah pabrik Higashiya, sehingga jawaban A benar.",
    points: ["Socchi janakute membatalkan tebakan lawan bicara.", "Itsumo nonderu no o chotto chigau aji ni menunjuk sup gelas di Higashiya."],
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2024-9187", mondai: 5, number: 3, answer: "C",
    questionTranslation: "Pabrik mana yang ingin dikunjungi wanita itu?",
    translation: [
      ["Narator", "Suami istri berbicara sambil menonton televisi. Acara memperkenalkan empat pabrik yang dapat dikunjungi masyarakat."],
      ["Wanita 1", "Di Higashiya, pengunjung melihat produksi sup gelas lalu membuat sup orisinal dengan isian dan bubuk pilihan untuk dibawa pulang. Di Nishimaru, ahli pengecap menjelaskan pemeriksaan rasa susu. Di Minami, pengunjung melihat pembuatan bola sepak, mewarnai bola kecil, dan membawanya pulang. Di Kitaya, pengunjung melihat pembuatan mainan kendaraan serta dapat membeli produk khusus pabrik."],
      ["Wanita 2", "Menarik. Bagaimana kalau kita pergi bersama anak kita?"],
      ["Pria", "Aku tertarik pada pemeriksaan susu oleh manusia, tetapi karena membawa anak, tempat yang bisa membuat sesuatu lebih baik."],
      ["Wanita 2", "Yang membuat bola?"],
      ["Pria", "Bukan. Menarik jika sup yang biasa kita minum bisa dibuat dengan rasa berbeda. Aku memilih tempat itu. Kamu memilih yang mana? Tempat mainan kendaraan kesukaan Ryota?"],
      ["Wanita 2", "Di sana dia mungkin meminta dibelikan produk. Tempat yang memberi oleh-oleh lebih baik karena kita tidak perlu membelinya dan bisa dimainkan di rumah."],
      ["Pria", "Baik, kita tanyakan juga kepada Ryota sebelum memutuskan."],
    ],
    optionTranslations: ["Pabrik Higashiya", "Pabrik Nishimaru", "Pabrik Minami", "Pabrik Kitaya"],
    rationale: "Wanita menghindari pabrik mainan karena anaknya mungkin meminta dibelikan produk. Ia memilih tempat yang memberi hasil kegiatan sebagai oleh-oleh dan dapat dimainkan di rumah. Ciri ini sesuai dengan bola kecil dari pabrik Minami, sehingga jawaban C benar.",
    points: ["Omiyage o moraeru tokoro menandai syarat utama pilihan wanita.", "Uchi ni kaette kara asoberu memperjelas bahwa oleh-olehnya adalah bola, bukan sup."],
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

function cleanJapanese(value) {
  return value
    .replace(/(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc0-9])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc])/gu, "")
    .replace(/\s+([\u3001\u3002\uff1f\uff01])/gu, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function transcriptLines(raw) {
  const text = cleanJapanese(raw);
  const speakerPattern = /(\u75371|\u75372|\u59731|\u59732|\u7537|\u5973)\uff1a/g;
  const matches = [...text.matchAll(speakerPattern)];
  const lines = [];
  const narrator = "\u30ca\u30ec\u30fc\u30bf\u30fc";
  if (matches.length === 0) return [[narrator, text]];
  const intro = text.slice(0, matches[0].index).trim();
  if (intro) lines.push([narrator, intro]);
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    lines.push([match[1], text.slice((match.index ?? 0) + match[0].length, matches[index + 1]?.index ?? text.length).trim()]);
  }
  const final = lines.at(-1);
  const tailStart = final?.[1].search(/(?:\u66f8\u5e97\u306e\u58f2\u308a\u4e0a\u3052\u3092\u56de\u5fa9|\u8cea\u554f1\uff1a)/) ?? -1;
  if (final && tailStart > 0) {
    const tail = final[1].slice(tailStart);
    final[1] = final[1].slice(0, tailStart).trim();
    lines.push([narrator, tail]);
  }
  return lines.filter(([, line]) => line);
}

function paragraphLines(lines) {
  return lines.map(([speaker, text]) => `<p><strong>${escapeHtml(speaker)}:</strong> ${escapeHtml(text)}</p>`).join("");
}

function list(items) {
  return `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
}

function bulletList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function extractQuestionJa(transcript, config) {
  transcript = cleanJapanese(transcript);
  if (config.mondai === 5 && config.number === 1) {
    return transcript.match(/(\u66f8\u5e97\u306e\u58f2\u308a\u4e0a\u3052\u3092\u56de\u5fa9\u3059\u308b\u305f\u3081\u306b[^\u3002]+\u3002)/)?.[1] ?? "";
  }
  if (config.mondai === 5) {
    const label = config.number === 2 ? "\u8cea\u554f1\uff1a" : "\u8cea\u554f2\uff1a";
    const start = transcript.indexOf(label);
    return start >= 0 ? transcript.slice(start + label.length).split(/\u6b63\u89e3\uff1a|\u8cea\u554f[12]\uff1a/)[0].trim() : "";
  }
  const intro = transcript.split(/(?:\u75371|\u75372|\u59731|\u59732|\u7537|\u5973)\uff1a/)[0];
  return intro.match(/([^\u3002\uff1f\uff01]+[\u3002\uff1f\uff01])\s*$/)?.[1] ?? intro;
}

function extractQuestionTranslation(config) {
  return (config.questionTranslation ?? config.translation[0][1].match(/([^.!?]+[?])\s*$/)?.[1] ?? config.translation[0][1]).trim();
}

function buildExplanation(config, transcript, row) {
  const answerIndex = "ABCD".indexOf(config.answer);
  const questionJa = extractQuestionJa(transcript, config) || row.question_text || `${config.number}`;
  return [
    "<h2>Jawaban Benar</h2>",
    `<p><strong>${config.answer}. ${escapeHtml(row.options[answerIndex])}</strong></p>`,
    "<h2>Transkrip Audio</h2>",
    paragraphLines(transcriptLines(transcript)),
    "<h3>Pertanyaan</h3>",
    `<p>${escapeHtml(questionJa)}</p>`,
    "<h3>Pilihan Jawaban</h3>",
    list(row.options),
    "<h2>Terjemahan Indonesia</h2>",
    paragraphLines(config.translation),
    "<h3>Pertanyaan</h3>",
    `<p>${escapeHtml(extractQuestionTranslation(config))}</p>`,
    "<h3>Pilihan Jawaban</h3>",
    list(config.optionTranslations),
    "<h2>Pembahasan Jawaban</h2>",
    `<p>${escapeHtml(config.rationale)}</p>`,
    "<h2>Kosakata/Poin Penting</h2>",
    bulletList(config.points),
  ].join("");
}

function isComplete(content) {
  return [
    /<h2>Jawaban (?:yang )?Benar<\/h2>/i,
    /<h2>Transkrip Audio(?: \(Jepang\))?<\/h2>/i,
    /<h2>Terjemahan(?: \(Indonesia\)| Indonesia)<\/h2>/i,
    /<h2>Pembahasan(?: Jawaban)?<\/h2>/i,
  ].every((pattern) => pattern.test(content));
}

async function fingerprintSnapshots(db) {
  const [row] = await db.unsafe(`
    select
      (select count(*)::int from jlpt_mock_exam_attempt_questions) as snapshot_count,
      (select md5(coalesce(string_agg(concat_ws('|', id, attempt_id, source_question_id, correct_answer, coalesce(explanation, '')), '||' order by id), '')) from jlpt_mock_exam_attempt_questions) as snapshot_hash,
      (select count(*)::int from jlpt_mock_exam_answers) as answer_count,
      (select md5(coalesce(string_agg(concat_ws('|', id, attempt_id, attempt_question_id, coalesce(chosen_answer, ''), is_correct), '||' order by id), '')) from jlpt_mock_exam_answers) as answer_hash,
      (select md5(coalesce(string_agg(concat_ws('|', id, status, answered, correct, score_percent, coalesce(completed_at::text, '')), '||' order by id), '')) from jlpt_mock_exam_attempts) as attempt_hash
  `);
  return row;
}

async function packageStats(db) {
  const [row] = await db`
    select count(*)::int as total,
      count(*) filter (where explanation_status='fallback_answer_only')::int as fallback,
      count(*) filter (where explanation_status='manual_transcript')::int as manual_transcript
    from nihonez_questions
    where test_url=${PACKAGE_URL} and lower(section_name)='listening'
  `;
  return row;
}

async function loadAndValidateRows(db, lock = false) {
  const ids = configs.map((entry) => entry.id);
  const rows = await db.unsafe(`
    select q.id, q.test_url, q.test_name, q.level, q.section_name, q.question_number,
      q.subsection_order, q.question_text, q.options, q.correct_answer,
      coalesce(o.explanation, q.explanation_id, q.explanation, '') as effective_explanation,
      q.explanation_id, q.explanation_status, e.id as package_id
    from nihonez_questions q
    left join jlpt_mock_exam_question_overrides o on o.question_id=q.id
    left join jlpt_mock_exams e on e.source_url=q.test_url
    where q.id in (${ids.map((_, index) => `$${index + 1}`).join(",")})
    order by q.order_index
    ${lock ? "for update of q" : ""}
  `, ids);

  if (rows.length !== 14 || configs.length !== 14 || sourceTranscripts.length !== 14) throw new Error(`Expected exactly 14 targets, got rows=${rows.length}, configs=${configs.length}, transcripts=${sourceTranscripts.length}`);
  const rowMap = new Map(rows.map((row) => [row.id, row]));
  for (const config of configs) {
    const row = rowMap.get(config.id);
    if (!row) throw new Error(`Question is missing: ${config.id}`);
    if (row.package_id !== PACKAGE_ID || row.test_url !== PACKAGE_URL || row.level !== "N1" || row.section_name.toLowerCase() !== "listening") throw new Error(`Package identity mismatch: ${config.id}`);
    if (row.subsection_order + 1 !== config.mondai || row.question_number !== config.number) throw new Error(`Mondai or question number mismatch: ${config.id}`);
    if (row.correct_answer !== config.answer) throw new Error(`Stored key mismatch for ${config.id}: expected ${config.answer}, got ${row.correct_answer}`);
    if (!Array.isArray(row.options) || row.options.length !== 4) throw new Error(`Expected four options: ${config.id}`);
  }
  return rowMap;
}

async function main() {
  const beforeSnapshots = await fingerprintSnapshots(sql);
  const beforeStats = await packageStats(sql);
  const rows = await loadAndValidateRows(sql);
  const changes = configs.map((config) => {
    const row = rows.get(config.id);
    const source = sourceTranscripts.find((item) => item.mondai === config.mondai && item.number === config.number);
    if (!source || String(source.answer) !== String("ABCD".indexOf(config.answer) + 1)) throw new Error(`Transcript source key mismatch: ${config.id}`);
    const explanation = buildExplanation(config, source.transcript, row);
    if (isComplete(row.effective_explanation) && row.effective_explanation !== explanation) throw new Error(`Refusing to overwrite a different COMPLETE explanation: ${config.id}`);
    return { config, row, explanation, changed: row.explanation_id !== explanation || row.explanation_status !== "manual_transcript" };
  });

  console.log(JSON.stringify({
    mode: APPLY ? "apply" : "dry-run",
    package_id: PACKAGE_ID,
    targets: changes.length,
    would_change: changes.filter((item) => item.changed).length,
    before: beforeStats,
    fields: changes.map((item) => ({
      id: item.config.id,
      mondai: item.config.mondai,
      question_number: item.config.number,
      answer: item.config.answer,
      status_from: item.row.explanation_status,
      status_to: "manual_transcript",
      chars_from: item.row.explanation_id?.length ?? 0,
      chars_to: item.explanation.length,
      changed: item.changed,
    })),
  }, null, 2));

  if (outputPath) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, `${JSON.stringify(changes.map((item) => ({
      id: item.config.id,
      mondai: item.config.mondai,
      question_number: item.config.number,
      answer: item.config.answer,
      explanation: item.explanation,
    })), null, 2)}\n`, "utf8");
  }

  if (APPLY && changes.some((item) => item.changed)) {
    await sql.begin(async (tx) => {
      const lockedRows = await loadAndValidateRows(tx, true);
      for (const item of changes.filter((entry) => entry.changed)) {
        const locked = lockedRows.get(item.config.id);
        if (isComplete(locked.effective_explanation) && locked.effective_explanation !== item.explanation) throw new Error(`Concurrent COMPLETE content detected: ${item.config.id}`);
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

  const afterSnapshots = await fingerprintSnapshots(sql);
  const afterStats = await packageStats(sql);
  if (JSON.stringify(beforeSnapshots) !== JSON.stringify(afterSnapshots)) throw new Error("Historical attempt fingerprint changed; abort and investigate");

  console.log(JSON.stringify({
    result: APPLY ? "applied" : "dry-run-only",
    changed: APPLY ? changes.filter((item) => item.changed).length : 0,
    before: beforeStats,
    after: afterStats,
    snapshots_unchanged: true,
    snapshot_fingerprint: afterSnapshots,
  }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
