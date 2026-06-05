import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-021': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A dan B.</strong></p>
  <p>Soal ini membahas 地域生活支援事業 dalam Undang-Undang Dukungan Kemandirian Penyandang Disabilitas.</p>
  <p><strong>A benar.</strong> Tujuan program ini adalah memberi layanan secara fleksibel sesuai karakteristik daerah dan kondisi pengguna, agar penyandang disabilitas dan anak penyandang disabilitas dapat menjalani kehidupan sehari-hari atau sosial secara mandiri.</p>
  <p><strong>B benar.</strong> Dalam program市町村 terdapat pemberian alat kehidupan sehari-hari, yaitu <em>日常生活用具給付等事業</em>, untuk mempermudah kehidupan orang dengan disabilitas berat.</p>
  <p>C salah. 地域生活支援事業 tidak hanya dilaksanakan oleh市町村. Ada juga program yang menjadi tanggung jawab都道府県.</p>
  <p>D salah. Group home dan care home adalah layanan共同生活援助/共同生活介護, bukan kategori utama地域生活支援事業. Dalam program opsional terkait tempat tinggal, ada layanan seperti福祉ホーム.</p>
  <p>Jadi, kombinasi yang benar adalah A dan B.</p>
</section>`,
  '2009-022': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. B dan D.</strong></p>
  <p>廃用症候群 adalah penurunan fungsi tubuh karena tubuh tidak digunakan dalam waktu lama, misalnya karena tirah baring atau kurang bergerak.</p>
  <p><strong>B benar.</strong> 褥瘡 atau luka tekan termasuk akibat kurang bergerak dan tekanan terus-menerus pada kulit.</p>
  <p><strong>D benar.</strong> Penurunan kemampuan juga termasuk廃用症候群, karena otot, sendi, jantung-paru, dan fungsi mental dapat menurun akibat tidak aktif.</p>
  <p>A salah. Osteoartritis adalah penyakit sendi degeneratif, bukan gejala khas akibat tidak menggunakan tubuh.</p>
  <p>C salah. Anemia adalah kondisi darah, bukan廃用症候群 yang muncul langsung karena kurang bergerak.</p>
  <p>Contoh廃用症候群 lain adalah kelemahan otot, tulang rapuh, penurunan fungsi jantung-paru, depresi, dan penurunan kognitif.</p>
</section>`,
  '2009-023': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A dan B.</strong></p>
  <p>Soal ini menanyakan hubungan antara kondisi disabilitas dan penyebab gangguan tubuh.</p>
  <p><strong>A benar.</strong> Cedera medula spinalis dapat menyebabkan gangguan saraf otonom, gangguan gerak, gangguan sensasi, serta gangguan buang air kecil dan buang air besar.</p>
  <p><strong>B benar.</strong> Spina bifida adalah kelainan bawaan ketika bagian belakang tulang belakang tidak menutup sempurna. Gejalanya dapat berupa kelumpuhan tungkai, gangguan sensasi, hidrosefalus, dan gangguan berkemih atau buang air besar.</p>
  <p>C salah. Penyakit jantung iskemik dan penyakit serebrovaskular sama-sama berkaitan dengan pembuluh darah, tetapi penyakit jantung iskemik bukan penyebab langsung gangguan serebrovaskular dalam pernyataan ini.</p>
  <p>D salah. Penyebab Parkinson tidak dijelaskan sebagai hipertensi. Parkinson berkaitan dengan degenerasi sel saraf di substansia nigra otak tengah.</p>
  <p>Jadi, kombinasi yang benar adalah A dan B.</p>
</section>`,
  '2009-024': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk membantu pemahaman pendengaran pada afasia, bicara dengan kata yang sederhana, jelas, dan perlahan.</strong></p>
  <p>Afasia adalah gangguan bahasa akibat kerusakan area bahasa di otak, sering karena stroke. Gangguannya dapat muncul pada mendengar, berbicara, membaca, dan menulis.</p>
  <p><strong>Pilihan 2 benar.</strong> Pada orang dengan afasia, komunikasi perlu dilakukan dengan kalimat sederhana, jelas, perlahan, dan tidak terlalu banyak informasi sekaligus.</p>
  <p>Pilihan 1 salah. Salam yang sudah biasa atau kata-kata emosional justru relatif lebih sulit terganggu dibanding bahasa yang lebih kompleks.</p>
  <p>Pilihan 3 salah. Ketidakjelasan bicara akibat gangguan pendengaran bukan afasia, karena afasia berasal dari gangguan bahasa di otak.</p>
  <p>Pilihan 4 salah. Kekakuan mulut karena Parkinson adalah gangguan motorik bicara, bukan afasia.</p>
  <p>Pilihan 5 salah. Alat komunikasi untuk disabilitas berat lebih cocok untuk orang yang pikirannya tetap jelas tetapi gerak tubuhnya sangat terbatas, misalnya ALS. Pada afasia, masalah utamanya adalah fungsi bahasa, sehingga alat tersebut bukan pilihan utama umum.</p>
</section>`,
  '2009-025': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. ICF dikaji dengan melibatkan penyandang disabilitas setelah adanya kritik terhadap ICIDH.</strong></p>
  <p>ICF adalah International Classification of Functioning, Disability and Health. ICF menggantikan cara pandang ICIDH yang sebelumnya terlalu melihat disabilitas secara berurutan dari penyakit menuju kerugian sosial.</p>
  <p><strong>Pilihan 1 benar.</strong> Kritik terhadap ICIDH menjadi dasar pengembangan ICF. Dalam prosesnya, pandangan penyandang disabilitas juga diperhatikan agar klasifikasi lebih sesuai dengan kenyataan hidup.</p>
  <p>Pilihan 2 salah. Tahun Penyandang Disabilitas Internasional adalah 1981, sedangkan ICF disetujui WHO pada 2001.</p>
  <p>Pilihan 3 salah. Dalam ICF, impairment menjadi gangguan fungsi/struktur tubuh, disability menjadi pembatasan aktivitas, dan handicap menjadi pembatasan partisipasi. Pernyataan pilihan menukar urutannya.</p>
  <p>Pilihan 4 salah. ICF menekankan interaksi antara individu dan lingkungan, bukan memprioritaskan mengubah individu daripada lingkungan.</p>
  <p>Pilihan 5 salah. Faktor yang berupa lingkungan fisik, sosial, dan sikap masyarakat adalah faktor lingkungan, bukan faktor personal. Faktor personal adalah latar belakang pribadi seseorang di luar kondisi kesehatan.</p>
</section>`,
  '2009-026': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A benar, B benar, C benar, D salah.</strong></p>
  <p>Soal ini membahas dasar teknik bantuan dalam kesejahteraan sosial.</p>
  <p><strong>A benar.</strong> Teknik bantuan kesejahteraan sosial adalah proses mendukung pengguna agar dapat hidup sebagai dirinya sendiri dan mewujudkan kehidupan yang lebih baik.</p>
  <p><strong>B benar.</strong> Komunikasi sangat penting untuk membangun hubungan bantuan. Tanpa komunikasi yang baik, kebutuhan pengguna sulit dipahami.</p>
  <p><strong>C benar.</strong> Teknik bantuan langsung mencakup casework atau bantuan individual dan groupwork atau bantuan kelompok.</p>
  <p><strong>D salah.</strong> Bantuan tidak langsung bukan pusat utama yang membuat bantuan langsung hanya pelengkap. Keduanya saling berkaitan dan punya peran masing-masing.</p>
  <p>Jadi, kombinasi yang benar adalah A benar, B benar, C benar, D salah.</p>
</section>`,
  '2009-027': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Informasi tentang pengguna pada dasarnya dikumpulkan dari pengguna itu sendiri.</strong></p>
  <p>Dalam bantuan individual, pengguna adalah subjek utama. Karena itu, informasi pertama-tama perlu dikumpulkan dari本人, sambil tetap memperhatikan keluarga, lingkungan, dan profesi lain bila diperlukan.</p>
  <p><strong>Pilihan 5 benar.</strong> Mendengar langsung dari pengguna membantu援助者 memahami keinginan, perasaan, kemampuan, dan masalah yang dialami pengguna.</p>
  <p>Pilihan 1 salah. Lingkungan setiap pengguna berbeda, sehingga kekhususan lingkungan justru harus diperhatikan.</p>
  <p>Pilihan 2 salah. Bantuan tidak boleh berdasarkan nilai pribadi援助者. Yang harus dihormati adalah kehendak dan kepentingan pengguna.</p>
  <p>Pilihan 3 salah. Ketika pengguna sulit mengambil keputusan, dasar bantuan tetap mendukung pengambilan keputusan pengguna, bukan langsung menggantikan dengan keputusan援助者.</p>
  <p>Pilihan 4 salah. Saat pengguna bereaksi emosional,援助者 tidak langsung membujuk agar tenang. Yang utama adalah mendengarkan dan menerima perasaannya.</p>
</section>`,
  '2009-028': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. A = hak asasi dasar, B = berpusat pada pengguna, C = keputusan diri.</strong></p>
  <p>Soal ini mengambil kutipan dari kode etik 日本介護福祉士会.</p>
  <p>介護福祉士 harus melindungi <strong>hak asasi dasar</strong> semua orang. Ini berarti pengguna tidak hanya dilihat sebagai penerima layanan, tetapi sebagai manusia yang memiliki martabat dan hak.</p>
  <p>介護福祉士 juga harus berdiri dari sudut pandang <strong>berpusat pada pengguna</strong> atau 利用者本位. Layanan tidak boleh berpusat pada kenyamanan staf atau fasilitas.</p>
  <p>Selain itu,介護福祉士 harus menghormati <strong>keputusan diri</strong> atau 自己決定 semaksimal mungkin, lalu memberikan layanan介護 menuju kemandirian.</p>
  <p>Karena itu, kombinasi yang tepat adalah 基本的人権, 利用者本位, dan 自己決定.</p>
</section>`,
  '2009-029': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Yokoyama Gennosuke adalah penulis “Nihon no Kaso Shakai”.</strong></p>
  <p>Soal ini menanyakan pasangan tokoh dan pencapaiannya.</p>
  <p><strong>Pilihan 5 benar.</strong> 横山源之助 dikenal sebagai pelopor kesejahteraan sosial Jepang. Ia meneliti kehidupan masyarakat lapisan bawah dan menerbitkan “日本之下層社会” pada tahun 1899.</p>
  <p>Pilihan 1 salah. Jane Addams adalah pelopor social work Amerika dan pendiri Hull House, bukan kepala pertama Toynbee Hall.</p>
  <p>Pilihan 2 salah. Barnett adalah tokoh Toynbee Hall. YMCA berkaitan dengan George Williams.</p>
  <p>Pilihan 3 salah. Newstetter dikenal dalam definisi awal group work, bukan terutama proses penyelesaian kebutuhan seperti tertulis.</p>
  <p>Pilihan 4 salah. Ross dikenal dengan teori community organization, yaitu membangkitkan daya swadaya masyarakat untuk memecahkan masalah地域. Pernyataan tentang tiga bidang model bantuan地域 tidak tepat.</p>
</section>`,
  '2009-030': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2.援助者 selalu berada pada posisi membimbing pengguna.</strong></p>
  <p>Soal ini menanyakan pernyataan yang tidak tepat tentang teknik bantuan individual.</p>
  <p><strong>Pilihan 2 tidak tepat, sehingga menjadi jawaban benar.</strong> Dalam bantuan individual, subjeknya adalah pengguna.援助者 bukan orang yang selalu mengarahkan dari atas, tetapi mendukung agar pengguna dapat melakukan hal yang masih bisa dilakukan dan membantu bagian yang sulit dilakukan.</p>
  <p>Pilihan 1 tepat. Self-awareness atau 自己覚知 diperlukan agar援助者 tidak bekerja berdasarkan prasangka, nilai pribadi, atau asumsi sendiri.</p>
  <p>Pilihan 3 tepat. Proses bantuan mencakup wawancara, asesmen, kontrak, dan intervensi.</p>
  <p>Pilihan 4 tepat.援助者 perlu menyingkirkan prasangka dan memahami pengguna sebagai individu unik.</p>
  <p>Pilihan 5 tepat. Catatan penting untuk supervisi karena proses bantuan dapat dibahas dan dievaluasi berdasarkan catatan yang konkret.</p>
</section>`,
  '2009-031': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Pagi ini juga dingin ya. Bagaimana kondisi Ibu?” sambil menerima ucapan Eさん.</strong></p>
  <p>Eさん mungkin mengalami kebingungan atau gangguan komunikasi. Saat pengguna salah mengenali介護員 sebagai cucu, respons pertama yang penting adalah menerima perasaannya, bukan langsung membantah.</p>
  <p><strong>Pilihan 3 benar.</strong> Kalimat ini menanggapi isi ucapan Eさん tentang cuaca dingin, lalu menanyakan kondisi tubuhnya. Ini membuat Eさん merasa didengar dan tidak disalahkan.</p>
  <p>Pilihan 1 salah. Langsung membetulkan “saya bukan Nori-chan” dapat membuat Eさん bingung atau merasa ditolak.</p>
  <p>Pilihan 2 salah. Bertanya dengan nada menyalahkan tentang kotoran di kamar dapat merusak hubungan percaya.</p>
  <p>Pilihan 4 salah. Pemeriksaan HDS-R bukan tugas yang langsung dilakukan訪問介護員. Pemeriksaan seperti itu dilakukan sesuai arahan tenaga yang berwenang.</p>
  <p>Pilihan 5 salah. Kebersihan memang penting, tetapi mengabaikan sapaan Eさん membuatnya merasa tidak dihargai. Jawab dulu dengan tenang, lalu bantu kebersihan.</p>
</section>`,
  '2009-032': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A dan C.</strong></p>
  <p>Setelah menerima laporan dari訪問介護員, service provider responsibility person harus menilai kondisi Eさん secara menyeluruh dan berkoordinasi denganケアマネジャー.</p>
  <p><strong>A benar.</strong> Mengunjungi rumah Eさん untuk memahami perubahan fisik, psikologis, dan sosial adalah langkah tepat. Kejadian kotoran di lantai bisa berkaitan dengan kondisi tubuh, kognitif, lingkungan, atau suhu.</p>
  <p><strong>C benar.</strong> Perlu berkonsultasi dengan介護支援専門員 yang membuatケアプラン, karena perubahan kondisi pengguna harus dibahas dalam rencana layanan.</p>
  <p>B salah. Menghubungi cucu untuk melaporkan fakta boleh, tetapi menyarankan masuk fasilitas karena staf kesulitan bukan keputusan yang tepat dari posisi service provider. Keputusan harus mempertimbangkan keinginan pengguna, keluarga, dokter, dan tim.</p>
  <p>D salah. Langsung memerintahkan penggunaan popok mulai kunjungan berikutnya tidak tepat. Eさん masih bisa pergi ke toilet dekat kamar. Perlu mencari pilihan lain seperti perubahan lingkungan, portable toilet, atau pola bantuan, dan menjaga martabatnya.</p>
</section>`,
  '2009-033': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat meninjau rencana, tujuan bantuan dibuat dengan memprioritaskan sudut pandang P介護員.</strong></p>
  <p>Soal ini menanyakan tindakan yang tidak tepat dalam proses peninjauan rencana訪問介護.</p>
  <p><strong>Pilihan 2 tidak tepat, sehingga menjadi jawaban benar.</strong> Sudut pandang P介護員 memang penting sebagai informasi lapangan, tetapi tidak boleh menjadi prioritas utama. Rencana harus berpusat pada Eさん, mempertimbangkan keluarga,ケアマネジャー, dan penilaian service provider.</p>
  <p>Pilihan 1 tepat. Rencana訪問介護 perlu ditinjau ulang berdasarkanケアプラン yang sudah dibuat dan hasil asesmen ulang.</p>
  <p>Pilihan 3 tepat. Isi rencana yang direvisi harus dikonfirmasi kembali dengan Eさん dan keluarga.</p>
  <p>Pilihan 4 tepat. Kunjungan bersama dan monitoring perlu dilakukan untuk memastikan isi bantuan sesuai tujuan dan rencana.</p>
  <p>Pilihan 5 tepat. Evaluasi bersama P介護員 yang melakukan bantuan penting untuk memperbaiki dukungan berikutnya.</p>
</section>`,
  '2009-034': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A benar, B benar, C salah, D benar.</strong></p>
  <p>Soal ini membahas perkembangan rekreasi.</p>
  <p><strong>A benar.</strong> Hak atas leisure atau waktu luang dinyatakan dalam Leisure Charter dari International Recreation Association.</p>
  <p><strong>B benar.</strong> Di Amerika, rekreasi berkembang melalui playground movement, yaitu gerakan menyediakan ruang bermain dan pusat kegiatan masyarakat.</p>
  <p><strong>C salah.</strong> Di Inggris, settlement movement muncul lebih dulu, lalu di dalam kegiatan settlement itulah rekreasi berkembang. Pernyataan soal membalik urutannya.</p>
  <p><strong>D benar.</strong> Di Jepang setelah Perang Dunia II, Japan Recreation Association dibentuk dan mengembangkan aktivitas di masyarakat, sekolah, dan tempat kerja.</p>
  <p>Jadi, kombinasi yang benar adalah A benar, B benar, C salah, D benar.</p>
</section>`,
  '2009-035': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Karena sulit memenuhi kebutuhan masing-masing pengguna, dibuat program yang seragam.</strong></p>
  <p>Soal ini menanyakan pernyataan yang tidak tepat dalam perencanaan bantuan aktivitas rekreasi.</p>
  <p><strong>Pilihan 5 tidak tepat.</strong> Rekreasi harus menyenangkan dan bermakna bagi pengguna. Jika program dibuat seragam tanpa melihat kebutuhan masing-masing, pengguna bisa merasa dipaksa ikut, bukan menikmati kegiatan.</p>
  <p>Pilihan 1 tepat. Rencana perlu mencerminkan perasaan dan harapan pengguna.</p>
  <p>Pilihan 2 tepat. Informasi dapat diperoleh melalui wawancara dengan pengguna/keluarga dan observasi perilaku.</p>
  <p>Pilihan 3 tepat. Informasi perlu dikumpulkan dengan sudut pandang peningkatan QOL.</p>
  <p>Pilihan 4 tepat. Tujuan rekreasi adalah membantu pengguna menikmati kegiatan dan menjalani hidup lebih aktif serta bermakna.</p>
  <p>Intinya, rekreasi bukan sekadar mengisi waktu, tetapi mendukung minat, pilihan, dan kualitas hidup pengguna.</p>
</section>`,
  '2009-036': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dulu Fさん menjalani hari yang menyenangkan, dan sekarang ia memiliki peran di fasilitas sebagai sumber makna hidup.</strong></p>
  <p>Soal ini meminta pemahaman kondisi Fさん saat merencanakan bantuan rekreasi.</p>
  <p><strong>Pilihan 4 benar.</strong> Dalam kasus tertulis bahwa sebelum cedera Fさん menikmati hidup, dan sekarang ia merasa bermakna ketika mengumpulkan berbagai informasi lewat komputer lalu menyebarkannya di fasilitas.</p>
  <p>Pilihan 1 salah. Tidak ada informasi bahwa ia sangat mencari pertemuan baru. Ia bahkan belum memberi tahu teman emailnya bahwa ia memiliki disabilitas.</p>
  <p>Pilihan 2 salah. Memang cedera terjadi di kolam renang, tetapi tidak tertulis bahwa ia ingin berenang lagi seperti masa muda.</p>
  <p>Pilihan 3 salah. Ia punya teman email, tetapi karena belum memberi tahu disabilitasnya, tidak bisa disimpulkan bahwa ia berkonsultasi tentang segala hal.</p>
  <p>Pilihan 5 salah. Hubungan dengan ibunya justru terputus setelah ia menolak menghadiri pemakaman ayah. Tidak ada tanda ia sedang mencari hobi bersama ibu.</p>
</section>`,
  '2009-037': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendorong Fさん untuk aktif ikut reuni sekolah.</strong></p>
  <p>Soal ini menanyakan bantuan rekreasi yang tidak tepat untuk mendorong partisipasi sosial Fさん.</p>
  <p><strong>Pilihan 2 tidak tepat.</strong> Dalam kasus tertulis bahwa Fさん tidak ingin bertemu kerabat, teman, dan teman sekolah. Orang-orang yang mengenal dirinya sebelum cedera mungkin membuatnya merasa sakit hati atau malu. Jadi, memaksa atau mendorong aktif ikut reuni terlalu cepat tidak sesuai.</p>
  <p>Pilihan 1 tepat. Mengajak ikut klub atau circle di dalam fasilitas dapat menjadi langkah sosial yang lebih aman dan bertahap.</p>
  <p>Pilihan 3 tepat. Ia suka mengumpulkan informasi, sehingga mencari info acara sekitar lalu membagikannya kepada fasilitas dan pengguna lain cocok dengan kekuatannya.</p>
  <p>Pilihan 4 tepat. Ia dulu suka menonton film, dan membuat undangan dengan komputer memanfaatkan minat serta kemampuannya.</p>
  <p>Pilihan 5 tepat. Pertukaran melalui internet sesuai dengan gaya komunikasi yang sudah ia lakukan.</p>
</section>`,
  '2009-038': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Meminta alamat email agar bisa bertukar email secara pribadi.</strong></p>
  <p>Soal ini menanyakan cara berinteraksi yang tidak tepat dengan Fさん.</p>
  <p><strong>Pilihan 3 tidak tepat.</strong> Bertukar email secara pribadi antara staf dan pengguna dapat melewati batas profesional. Staf harus menjaga hubungan bantuan yang adil, terbuka, dan tidak eksklusif dengan satu pengguna.</p>
  <p>Pilihan 1 tepat. Memiliki banyak kesempatan mendengar perasaan dan harapan Fさん penting untuk memahami kebutuhannya.</p>
  <p>Pilihan 2 tepat. Mengajak bicara tentang ziarah makam pada waktu tertentu dapat menjadi kesempatan memahami hubungan keluarga dan perasaannya, tentu dengan hati-hati.</p>
  <p>Pilihan 4 tepat. Membicarakan kemungkinan bertemu ibu dapat menjadi topik dukungan, selama tidak memaksa.</p>
  <p>Pilihan 5 tepat. Mengajak program keluar dapat memperluas kegiatan sosial, jika sesuai kondisi dan persetujuannya.</p>
</section>`,
  '2009-039': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengimbangi perasaan rendah diri terhadap orang lain dengan perasaan unggul = kompensasi.</strong></p>
  <p>Soal ini membahas mekanisme penyesuaian atau mekanisme pertahanan psikologis.</p>
  <p><strong>Pilihan 1 benar.</strong> Kompensasi adalah usaha menutupi rasa rendah diri atau kekurangan dengan menonjolkan kelebihan atau perasaan unggul pada sisi lain.</p>
  <p>Pilihan 2 salah. Reaksi sebaliknya atau 反動形成 adalah melakukan perilaku yang berlawanan dengan perasaan asli, misalnya bersikap dingin kepada orang yang sebenarnya disukai.</p>
  <p>Pilihan 3 salah. Proyeksi atau 投射 adalah menganggap dorongan atau perasaan yang tidak ingin diakui pada diri sendiri sebagai milik orang lain.</p>
  <p>Pilihan 4 salah. Represi atau 抑圧 adalah menekan dorongan atau perasaan yang sulit diterima ke dalam diri sendiri.</p>
  <p>Pilihan 5 salah. Rasionalisasi adalah memberi alasan yang tampak masuk akal untuk membenarkan diri sendiri. Melarikan diri dari kecemasan lebih dekat dengan逃避.</p>
</section>`,
  '2009-040': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. RO 24 jam dilakukan dalam kelompok dengan tingkat gangguan kognitif yang sama.</strong></p>
  <p>Soal ini menanyakan pernyataan yang tidak tepat tentang Reality Orientation atau RO.</p>
  <p><strong>Pilihan 2 tidak tepat.</strong> RO 24 jam bukan dilakukan sebagai kelompok dengan tingkat gangguan kognitif yang sama. RO 24 jam dilakukan dalam kehidupan sehari-hari, melalui komunikasi staf, terutama untuk orang yang sulit ikut kegiatan kelompok atau mengalami kebingungan berat.</p>
  <p>Pilihan 1 tepat. Tujuan RO adalah memperbaiki disorientasi dan meningkatkan pengenalan terhadap kenyataan.</p>
  <p>Pilihan 3 tepat. RO dapat mengulang informasi dasar seperti nama, usia, tanggal, tempat, atau nama benda.</p>
  <p>Pilihan 4 tepat. Saat terjadi kebingungan atau kesalahan, respons harus positif dan menerima, bukan menyalahkan.</p>
  <p>Pilihan 5 tepat. Dalam classroom RO, permainan dan interaksi antar peserta dapat digunakan agar kegiatan lebih mudah diikuti.</p>
</section>`,
};

let updated = 0;
for (const question of data) {
  if (explanations[question.id]) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${filePath}`);
