import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const [yearArg, fromArg, toArg] = process.argv.slice(2);
const year = Number(yearArg);
const from = Number(fromArg);
const to = Number(toArg);
const choiceOverrides = {
  "2009-001": {
    1: "Kombinasi A-B salah karena A keliru tentang isi awal Child Welfare Act dan B keliru mengaitkan home-helper system dengan Physical Disability Welfare Act.",
    2: "Kombinasi A-C masih salah karena hanya C yang tepat; A bukan rumusan sejarah yang benar.",
    3: "Kombinasi B-C salah karena B tidak benar, meskipun C tepat tentang New Public Assistance Act.",
    4: "Kombinasi B-D salah karena B keliru; hanya D tepat mengenai latar enam tuntutan GHQ.",
  },
  "2009-002": {
    1: "A benar, tetapi B salah karena definisi anak penyandang disabilitas tidak dirumuskan umum sebagai usia di bawah 20 tahun.",
    3: "C benar sebagai usia peserta golongan pertama, tetapi B tetap salah.",
    4: "B dan D sama-sama salah; employee pension tidak memiliki batas bawah universal 20 tahun seperti national pension.",
    5: "C benar, tetapi D salah sehingga kombinasi ini tidak tepat.",
  },
  "2009-003": {
    1: "漏給 berarti orang yang seharusnya menerima layanan justru tidak terlayani, bukan penyalahgunaan akibat moral hazard.",
    2: "Selain A salah, public assistance tidak menjadi contoh utama user charge berdasarkan manfaat layanan.",
    3: "Moral hazard tepat untuk A, tetapi B harus応益負担 dan contohnya bukan public assistance.",
    5: "介護保険 tepat sebagai contoh layanan berbayar, tetapi prinsipnya応益負担, bukan応能負担.",
  },
  "2009-004": {
    1: "A dan B salah: Booth menolak penjelasan moral individual, sedangkan Rowntree berfokus pada poverty line minimum.",
    2: "A dan B tetap salah, dan C sebenarnya benar sebagai indirect assistance technique.",
    3: "A salah dan B salah, sehingga kombinasi yang menilai A benar tidak sesuai.",
    4: "A salah dan D benar, tetapi B bukan pernyataan yang tepat dan C seharusnya dinilai benar.",
  },
  "2009-006": {
    1: "B benar, tetapi A salah karena民生委員 diangkat menteri berdasarkan rekomendasi gubernur.",
    2: "A dan C sama-sama salah; NPO bukan pengelola utama first-class social welfare business.",
    3: "B benar tetapi C salah, sehingga pasangan ini tidak tepat.",
    5: "D benar sebagai tujuan社会福祉協議会, tetapi C salah.",
  },
  "2009-007": {
    1: "B benar, tetapi A salah karena operational adequacy committee juga dapat menerima keluhan layanan介護.",
    2: "A dan C salah; komite tidak selalu wajib melapor tanpa menilai dugaan tindakan tidak patut.",
    3: "B benar, tetapi C salah sehingga kombinasi ini tidak tepat.",
    5: "D benar, tetapi C salah; bantuan keluhan termasuk dalam daily life independence support.",
  },
  "2009-008": {
    1: "A dan B terlalu berlebihan bagi N yang masih berjalan mandiri, sedangkan D justru perlu dilakukan.",
    2: "A berlebihan dan C sebenarnya tepat karena tongkat dapat menstabilkan berjalan.",
    3: "A tetap tidak tepat dan D seharusnya benar karena pendapat ahli rehabilitasi diperlukan.",
    4: "B terlalu cepat mengubah kehidupan ke electric bed dan C seharusnya dinilai benar.",
  },
  "2009-009": {
    2: "Bagian C harus日常生活, bukan社会生活, sesuai tujuan long-term care insurance.",
    3: "A bukan economic stability dan B bukan economic activity; rumusan hukum menekankan kesehatan serta social activity.",
    4: "Ketiga istilah tidak sesuai: tujuan Elderly Welfare Act bukan sekadar medical security dan C harus daily life.",
    5: "A tidak lengkap karena rumusan yang benar adalah menjaga kesehatan fisik-mental serta kestabilan hidup.",
  },
  "2009-010": {
    1: "B ditunjuk pemerintah kota, tetapi A preventive care service secara umum ditunjuk prefektur.",
    2: "C benar sebagai community-based service, tetapi A bukan kewenangan penunjukan kota.",
    3: "A dan D sama-sama berada pada penunjukan prefektur, bukan wali kota.",
    5: "B benar, tetapi specified welfare equipment sales ditunjuk oleh gubernur prefektur.",
  },
  "2009-019": {
    1: "B benar, tetapi A salah karena Basic Programme berlangsung 2003-2012, bukan tujuh tahun.",
    2: "C benar, tetapi A tetap salah mengenai periode rencana.",
    4: "B benar, tetapi D salah karena rencana juga membahas layanan fasilitas.",
    5: "C benar, tetapi D salah sehingga pasangan ini tidak tepat.",
  },
  "2009-021": {
    2: "A benar, tetapi C salah karena prefektur juga melaksanakan sebagian community life support programs.",
    3: "B benar sebagai pemberian daily living equipment, tetapi C tetap salah.",
    4: "B benar, tetapi group home dan care home bukan kategori utama program地域生活支援 yang dimaksud.",
    5: "C dan D sama-sama salah sehingga kombinasi ini tidak sesuai.",
  },
  "2009-022": {
    1: "Pressure ulcer dapat termasuk disuse syndrome, tetapi osteoarthritis adalah penyakit degeneratif sendi.",
    2: "Osteoarthritis dan anemia bukan kombinasi akibat khas kurang menggunakan tubuh.",
    3: "Pressure ulcer benar, tetapi anemia bukan manifestasi langsung disuse syndrome.",
    5: "Decline in ability benar, tetapi anemia bukan komponen utama disuse syndrome.",
  },
  "2009-023": {
    2: "A benar, tetapi ischemic heart disease bukan penyebab langsung cerebrovascular disability seperti dinyatakan C.",
    3: "B benar tentang spina bifida dan urinary dysfunction, tetapi C salah.",
    4: "B benar, namun hypertension bukan penyebab langsung Parkinson.",
    5: "C dan D sama-sama tidak tepat mengenai hubungan sebab penyakit.",
  },
  "2009-026": {
    2: "A benar, sedangkan B dan C juga seharusnya benar; D yang harus dinilai salah.",
    3: "B dan C benar, tetapi A juga benar dan D salah.",
    4: "B dan C benar, tetapi A tidak seharusnya dinilai salah.",
    5: "A, B, dan C semuanya benar sehingga kombinasi yang menilainya salah tidak sesuai.",
  },
  "2009-028": {
    1: "Kode etik melindungi basic human rights, bukan hanya right to life, dan sudut pandangnya user-centered.",
    2: "利用者本位 dan自己決定 tepat, tetapi A harus basic human rights.",
    3: "A salah dan C harus self-determination, bukan sekadar self-selection.",
    5: "Basic human rights dan self-determination tepat, tetapi posisi harus user-centered, bukan care-worker-centered.",
  },
  "2009-032": {
    1: "A tepat untuk assessment, tetapi B salah karena fasilitas tidak boleh disarankan hanya demi kemudahan staf.",
    3: "C tepat untuk koordinasi care plan, tetapi B tetap tidak menghormati pilihan E.",
    4: "B dan D sama-sama salah karena keputusan fasilitas maupun popok dibuat tanpa assessment.",
    5: "C benar, tetapi D salah karena penggunaan popok tidak boleh langsung diperintahkan.",
  },
  "2009-034": {
    1: "A dan B benar, tetapi C salah dan D sebenarnya benar.",
    3: "A benar, namun B juga benar dan C salah karena settlement movement mendahului perkembangan recreation di dalamnya.",
    4: "A seharusnya benar mengenai Leisure Charter, sehingga susunan ini keliru.",
    5: "A dan B seharusnya benar, C salah, dan D benar.",
  },
  "2009-043": {
    1: "Sensorimotor harus menjadi tahap pertama, bukan ditempatkan setelah concrete operational.",
    2: "Urutannya terbalik karena sensorimotor bukan tahap terakhir dan formal operational muncul setelah concrete operational.",
    3: "Preoperational harus mendahului concrete operational.",
    4: "Concrete operational harus muncul sebelum formal operational.",
  },
  "2009-044": {
    1: "A dan C benar, tetapi B salah dan D sebenarnya benar karena sesi berlangsung setara serta bergantian.",
    2: "B salah, sedangkan C dan D seharusnya dinilai benar.",
    4: "A seharusnya benar dan B salah; berbagi pengalaman memakai sudut pandang diri sendiri.",
    5: "A seharusnya benar, meskipun B salah serta C-D benar.",
  },
  "2009-046": {
    1: "A benar, tetapi B salah dan D sebenarnya benar mengenai risiko rasa tidak berguna serta isolasi.",
    2: "C salah karena freezing gait bukan sikap manja, dan D seharusnya benar.",
    4: "A seharusnya benar, sedangkan B dan C salah.",
    5: "D benar, tetapi A juga benar dan B tetap salah.",
  },
  "2009-052": {
    1: "A benar, tetapi B salah karena superabsorbent polymer tidak menjamin kulit bebas diaper rash.",
    2: "A benar, namun C salah karena tujuan utama daya serap tinggi adalah kebutuhan pengguna, bukan sekadar mengurangi beban caregiver.",
    4: "D benar, tetapi B salah; kelembapan dan kontak kotoran tetap dapat menyebabkan dermatitis.",
    5: "D benar, tetapi C menempatkan kenyamanan caregiver di atas kebutuhan dan kondisi pengguna.",
  },
  "2009-053": {
    1: "A benar, tetapi C salah karena perbedaan tinggi kecil juga sering menjadi penyebab tersandung dan perlu ditangani.",
    3: "B salah karena lansia membutuhkan pencahayaan cukup terang, dan C juga salah mengenai prioritas level difference.",
    4: "D benar, tetapi B salah karena pencahayaan redup meningkatkan risiko jatuh.",
    5: "D benar, tetapi C salah; tidak hanya undakan besar yang perlu diprioritaskan.",
  },
  "2009-054": {
    1: "B benar, tetapi A salah karena proporsi single-person household melebihi 10 persen.",
    2: "C benar, tetapi A tetap salah mengenai proporsi rumah tangga tunggal.",
    4: "B benar, tetapi D salah karena lebih dari 40 persen rumah tangga lansia menyatakan hidup sulit.",
    5: "C benar, tetapi D salah sehingga kombinasi ini tidak tepat.",
  },
  "2009-070": {
    1: "B benar, tetapi A salah karena adolescent anorexia lebih banyak terjadi pada perempuan.",
    2: "C benar, tetapi A tetap salah.",
    4: "B benar, namun D salah karena kondisi psikologis terminal sering berfluktuasi.",
    5: "C benar, tetapi D salah; kecemasan, marah, depresi, atau denial dapat muncul pada akhir hayat.",
  },
  "2009-074": {
    2: "B seharusnya benar karena kemampuan bergerak menentukan apakah pengguna sempat mencapai toilet.",
    3: "B dan C seharusnya benar; assessment eliminasi harus mencakup mobilitas serta perasaan pengguna.",
    4: "A seharusnya benar dan D salah karena pembatasan cairan meningkatkan risiko dehidrasi.",
    5: "A dan C seharusnya benar, sedangkan D tetap tidak tepat.",
  },
  "2009-078": {
    1: "Mulut kering benar sebagai tanda dehidrasi, tetapi edema kaki menunjukkan penumpukan cairan.",
    2: "A bukan tanda dehidrasi dan kemampuan berkemih saja tidak menunjukkan kekurangan cairan.",
    3: "Mulut kering benar, tetapi masih merasa ingin dan mampu berkemih bukan tanda utama dehidrasi.",
    5: "Lemas benar, tetapi C bukan indikator khas; pada dehidrasi urine justru berkurang dan pekat.",
  },
  "2009-082": {
    1: "Memulai dari lengan sehat bertentangan dengan prinsip memakai pakaian dari sisi yang sakit.",
    2: "Kepala tidak dimasukkan sebelum lengan paretik karena ruang gerak menjadi sempit dan menyulitkan.",
    4: "Memasukkan kepala terlebih dahulu membuat penanganan lengan paretik lebih sulit.",
    5: "Urutan kepala-lengan sehat-lengan sakit paling membebani sisi paretik dan tidak mengikuti脱健着患.",
  },
  "2009-084": {
    1: "Air 80 derajat terlalu panas dan D salah karena area dengan sensory paralysis berisiko luka bakar.",
    2: "Botol tidak boleh menempel langsung ke tubuh, dan D tetap tidak aman.",
    4: "B seharusnya benar karena botol perlu dijauhkan atau dibungkus agar tidak menyebabkan low-temperature burn.",
    5: "B dan C seharusnya benar, sedangkan D salah.",
  },
  "2009-089": {
    1: "Bukan mandi yang menjadi fokus awal; pemeriksaan makanan lebih penting untuk menelusuri sumber norovirus.",
    3: "Sleep condition kurang langsung, sedangkan riwayat makanan perlu dikaji bersama pola diare.",
    4: "Food history benar, tetapi bathing status bukan item konfirmasi utama gejala atau sumber penularan.",
    5: "Food history benar, tetapi sleep status bukan prioritas dibanding bowel movements.",
  },
  "2009-090": {
    1: "Handwashing benar, tetapi mandi setiap hari dapat memperluas kontaminasi fasilitas bersama.",
    2: "Isolasi benar, tetapi daily bathing bukan langkah utama pencegahan penyebaran.",
    4: "Handwashing benar, tetapi inverted soap tidak efektif terhadap norovirus.",
    5: "Isolasi benar, tetapi muntahan harus didisinfeksi dengan sodium hypochlorite, bukan inverted soap.",
  },
  "2009-092": {
    2: "Shower chair tepat, tetapi bed bath oleh home helper belum prioritas karena K masih dapat mandi dengan dukungan.",
    3: "Day-care bathing tepat, tetapi bed bath belum diperlukan sebagai pilihan utama.",
    4: "Day-care bathing tepat, namun home-visit bathing terlalu intensif untuk kemampuan K saat ini.",
    5: "Bed bath dan home-visit bathing sama-sama mengurangi kesempatan memanfaatkan kemampuan mandi yang masih tersisa.",
  },
  "2009-093": {
    1: "A salah karena popok terlalu cepat, dan C seharusnya benar untuk menilai penyebab medis.",
    2: "A tetap salah dan D seharusnya benar untuk memperbaiki akses aman ke toilet.",
    3: "A salah serta B seharusnya benar karena pola berkemih perlu diamati.",
    5: "B dan D seharusnya benar; hanya menilai medis tanpa pola serta lingkungan belum cukup.",
  },
  "2009-094": {
    1: "Latihan tungkai benar, tetapi pergi belanja sendirian tidak aman dan kesempatan bertemu teman justru perlu didukung.",
    3: "C seharusnya benar karena interaksi teman membantu mempertahankan kehidupan sosial.",
    4: "A seharusnya benar dan B salah; meminta anak menambah kunjungan juga dapat membebani keluarga.",
    5: "B salah dan D bukan solusi utama, sementara A serta C seharusnya benar.",
  },
  "2009-095": {
    1: "Risiko jatuh benar, tetapi aspiration risk juga benar dan tidak ada dasar menyatakan homebound.",
    2: "B tidak terbukti karena M masih keluar bersama istri, dan D juga tidak didukung data.",
    4: "A seharusnya benar, sedangkan B dan D tidak dapat disimpulkan.",
    5: "C seharusnya benar karena sering tersedak, sementara B dan D tidak didukung.",
  },
  "2009-104": {
    1: "A dan B salah; pengalaman perawatan perlu didengar dan pengguna perlu diberi ruang menyampaikan keluhan.",
    2: "A salah dan D juga salah karena penghentian obat harus dikonsultasikan dengan dokter.",
    3: "A dan B salah, sedangkan C seharusnya benar sebagai penerimaan terhadap pengalaman subjektif pengguna.",
    4: "B salah dan C seharusnya benar; D tetap tidak boleh menyarankan berhenti obat sendiri.",
  },
  "2009-105": {
    1: "A salah karena beban tersembunyi tetap perlu dinilai, dan D sebenarnya benar dalam pemilihan alat.",
    2: "A dan B salah; korset tidak dapat diberikan sembarangan kepada caregiver, sementara C seharusnya benar.",
    3: "A salah dan D seharusnya benar karena kemudahan penggunaan caregiver perlu dipertimbangkan.",
    5: "C seharusnya benar jika metode keluarga aman dan efektif.",
  },
  "2009-106": {
    2: "C seharusnya benar karena communication aid dapat membantu dysarthria, sedangkan D salah.",
    3: "Written communication efektif pada acquired deafness, sehingga B seharusnya benar.",
    4: "A seharusnya benar untuk congenital hearing impairment dan D tetap salah.",
    5: "A, B, dan C semuanya benar; hanya D yang salah.",
  },
  "2009-110": {
    1: "A salah karena gejala memburuk sore hari, dan compression band bukan penanganan tremor yang tepat.",
    2: "A salah, meskipun communication board dapat dicoba.",
    3: "C benar, tetapi B salah dan D justru efektif untuk freezing gait.",
    4: "D benar, tetapi B tetap salah karena lengan tidak boleh diikat untuk menghentikan tremor.",
  },
  "2009-114": {
    1: "A dan B salah karena mandi lama serta sabun alkali memperburuk beban tubuh dan kulit kering.",
    2: "A salah, walaupun C dan D benar.",
    3: "A salah dan D seharusnya benar karena kulit perlu diamati saat mandi.",
    4: "B salah dan C seharusnya benar untuk mempertahankan kemampuan mandiri.",
  },
  "2009-117": {
    1: "A dan D benar, tetapi B salah karena respons itu mematahkan motivasi S.",
    2: "A benar, tetapi C salah karena menggantikan belanja tidak memenuhi keinginan S untuk keluar.",
    4: "D benar, tetapi A seharusnya benar dan B-C salah.",
    5: "C salah karena S ingin berpartisipasi sendiri, bukan sekadar memperoleh barang.",
  },
  "2011-019": {
    2: "Gangguan penciuman tidak termasuk kategori utama yang memperoleh physical disability certificate.",
    3: "Gangguan fungsi esofagus bukan kategori internal disability yang ditetapkan untuk sertifikat ini.",
    4: "Gangguan tiroid tidak termasuk daftar internal disability seperti jantung, ginjal, pernapasan, atau hati.",
    5: "Gangguan pankreas juga bukan kategori internal disability yang secara khusus menjadi対象 sertifikat.",
  },
  "2011-022": {
    1: "Shower chair merupakan daily living atau welfare equipment untuk membantu mandi, bukan prosthetic device pengganti fungsi tubuh.",
    3: "Special bed membantu perawatan dan posisi tubuh dalam kehidupan sehari-hari, sehingga termasuk welfare equipment.",
    4: "Toilet aid membantu eliminasi tetapi tidak mengganti atau melengkapi fungsi tubuh secara langsung seperti補装具.",
    5: "Pressure-ulcer prevention mattress merupakan alat perawatan untuk mengurangi tekanan, bukan補装具.",
  },
  "2011-049": {
    2: "User charge long-term care insurance adalah pembayaran atas layanan yang dikonsumsi dan termasuk pengeluaran konsumsi.",
    3: "Biaya makanan langsung digunakan untuk kebutuhan hidup sehingga termasuk consumption expenditure.",
    4: "Sewa rumah merupakan biaya konsumsi untuk memperoleh tempat tinggal.",
    5: "Pembayaran utang adalah transaksi keuangan, bukan contoh non-consumption expenditure berupa pajak atau premi sosial.",
  },
  "2011-057": {
    1: "Carotid artery dapat diraba pada sisi leher.",
    2: "Brachial artery dapat diraba di sisi dalam lengan atas atau lipatan siku.",
    3: "Radial artery mudah diraba di pergelangan tangan dan umum digunakan untuk menghitung nadi.",
    5: "Posterior tibial artery dapat diraba di belakang medial malleolus.",
  },
  "2011-058": {
    1: "Calcium penting untuk tulang dan kontraksi otot, tetapi bukan penyebab utama kenaikan tekanan darah dalam konteks ini.",
    2: "Iron diperlukan untuk hemoglobin dan tidak secara langsung menaikkan tekanan darah seperti sodium.",
    4: "Potassium membantu ekskresi sodium dan dapat mendukung pengendalian tekanan darah, meski perlu dibatasi pada gangguan ginjal.",
    5: "Magnesium berperan dalam fungsi saraf dan otot serta bukan mineral utama penyebab hipertensi.",
  },
  "2011-060": {
    2: "Campylobacter jejuni terutama menyebabkan acute gastroenteritis melalui makanan terkontaminasi.",
    3: "Vibrio parahaemolyticus menyebabkan food poisoning yang sering terkait seafood mentah.",
    4: "Norovirus menimbulkan muntah dan diare akut, bukan ulkus lambung atau duodenum kronis.",
    5: "Hepatitis A virus menyerang hati dan tidak menjadi penyebab peptic ulcer.",
  },
  "2011-061": {
    1: "Alcoholic hepatitis dapat berkembang menjadi cirrhosis, tetapi pada konteks epidemiologi soal lama jumlahnya di bawah hepatitis C.",
    2: "Drug-induced hepatitis dapat merusak hati, tetapi bukan penyebab cirrhosis terbanyak.",
    3: "Cholestatic hepatitis dapat menyebabkan fibrosis, namun proporsinya jauh lebih kecil.",
    4: "Hepatitis B merupakan penyebab penting cirrhosis, tetapi pada data Jepang saat itu lebih sedikit daripada hepatitis C.",
  },
  "2011-062": {
    1: "Frequent urination merupakan gejala umum cystitis karena iritasi kandung kemih.",
    3: "Cloudy urine dapat muncul akibat bakteri, sel darah putih, dan debris dalam urine.",
    4: "Painful urination adalah gejala lokal khas acute cystitis.",
    5: "Bacteriuria merupakan temuan yang sesuai dengan infeksi saluran kemih.",
  },
  "2011-063": {
    1: "Depresi dapat berkaitan dengan obesitas secara kompleks, tetapi bukan gangguan metabolik langsung yang ditanyakan.",
    3: "Hepatitis B disebabkan infeksi virus dan tidak disebabkan obesitas.",
    4: "Asthma dapat dipengaruhi obesitas, tetapi bukan kondisi metabolik yang paling langsung dalam pilihan ini.",
    5: "Osteoporosis terutama berkaitan dengan usia, hormon, aktivitas, dan nutrisi tulang, bukan akibat langsung obesitas.",
  },
  "2011-064": {
    1: "Fasting blood glucose hanya menunjukkan kadar gula pada waktu pemeriksaan setelah puasa.",
    2: "Blood insulin level menunjukkan sekresi atau kadar insulin, bukan rata-rata kontrol glukosa.",
    3: "Blood cholesterol menilai metabolisme lipid, bukan kontrol gula darah.",
    5: "Two-hour postprandial glucose menunjukkan respons setelah satu waktu makan tertentu.",
  },
  "2011-079": {
    1: "Handwashing mengurangi virus yang menempel di tangan dan mencegah penularan kontak.",
    2: "Gargling secara tradisional dianjurkan dalam konteks pencegahan infeksi saluran napas di Jepang.",
    5: "Vaccination menurunkan risiko infeksi berat dan komplikasi influenza, khususnya pada kelompok rentan.",
  },
  "2010-053": {
    2: "Nikogori berbentuk gel yang kohesif dan relatif mudah dikendalikan saat menelan dibanding makanan kering beremah.",
  },
  "2010-058": {
    5: "Dyslipidemia merupakan salah satu empat faktor risiko utama karena mempercepat pembentukan plak aterosklerotik.",
  },
  "2010-083": {
    1: "Raised toilet seat bersentuhan langsung dengan tubuh dan termasuk specified welfare equipment purchase.",
    2: "Portable bathtub termasuk alat mandi yang dibeli melalui specified welfare equipment, bukan disewakan.",
    5: "Sling untuk mobile lift dibeli secara individual karena bersentuhan langsung dengan pengguna, sedangkan unit lift dapat disewakan.",
  },
  "2010-108": {
    2: "Lateral malleolus berisiko tertekan saat posisi miring, terutama jika sensasi dan gerak tungkai menurun.",
    3: "Sacrum merupakan lokasi pressure ulcer umum saat berbaring telentang atau duduk lama.",
    4: "Heel mudah mengalami tekanan terus-menerus pada pengguna yang banyak berbaring.",
    5: "Ischial tuberosity menanggung tekanan besar saat duduk di kursi roda.",
  },
  "2012-011": {
    1: "Welfare office menangani administrasi kesejahteraan dan public assistance, tetapi tidak diwajibkan memiliki主任介護支援専門員.",
    3: "Special nursing home mempekerjakan tenaga介護, perawat, dan相談員, tetapi主任介護支援専門員 bukan komposisi wajib khasnya.",
    4: "Geriatric health services facility berfokus pada perawatan medis dan rehabilitasi menuju kembali ke rumah, bukan pusat dukungan komunitas.",
    5: "Visiting nursing station wajib memiliki tenaga keperawatan dan manajemen layanan, bukan tiga profesi inti地域包括支援センター.",
  },
  "2012-035": {
    3: "Braille adalah sistem baca-tulis taktil bagi orang dengan gangguan penglihatan, bukan gangguan pendengaran.",
    4: "Sign language efektif bila telah dipelajari, tetapi lansia yang baru kehilangan pendengaran membutuhkan metode yang langsung familiar.",
    5: "Finger spelling merupakan bagian komunikasi manual yang perlu dipelajari dan kurang praktis sebagai pilihan awal pada late-deafened elderly.",
  },
  "2012-043": {
    1: "Care house menyediakan hunian berbiaya relatif ringan dan dukungan kehidupan bagi lansia yang sulit hidup sendiri tetapi belum membutuhkan perawatan berat.",
    2: "Special nursing home terutama ditujukan bagi orang dengan kebutuhan kaigo tinggi dan bukan pilihan awal bagi L dengan要介護1.",
    3: "Paid nursing home dapat menyediakan dukungan, tetapi biasanya membutuhkan kemampuan biaya lebih besar dan tidak paling sesuai dengan konteks L.",
    4: "Geriatric health services facility adalah tempat rehabilitasi sementara untuk kembali ke rumah, bukan hunian jangka panjang.",
    5: "Dementia group home mensyaratkan diagnosis demensia, sedangkan kasus tidak menyebut L mengalami demensia.",
  },
  "2012-052": {
    1: "Sports drink dapat mengganti cairan dan elektrolit, walaupun kadar gula dan kondisi penyakit pengguna tetap perlu diperhatikan.",
    2: "Miso soup menambah cairan dan natrium, tetapi asupan garam harus disesuaikan bila ada hipertensi atau gagal jantung.",
    4: "Watermelon memiliki kandungan air tinggi dan dapat membantu asupan cairan.",
    5: "Yogurt mengandung cukup air serta mudah dikonsumsi, sehingga dapat ikut mendukung hidrasi.",
  },
  "2012-053": {
    1: "Jumlah asupan makanan menunjukkan apakah energi dan zat gizi yang masuk mencukupi.",
    2: "BMI membantu mengidentifikasi berat badan rendah sebagai salah satu risiko malnutrisi.",
    3: "Penurunan berat badan yang tidak disengaja merupakan indikator penting memburuknya status gizi.",
    4: "Serum albumin dapat menjadi salah satu data pendukung status protein, meskipun dipengaruhi inflamasi dan penyakit lain.",
  },
  "2012-058": {
    2: "Noda kopi terutama larut air dan ditangani dengan air serta deterjen yang sesuai, bukan benzine.",
    3: "Noda sari buah mengandung air, gula, dan pigmen sehingga pendekatan awalnya adalah pembersihan berbasis air.",
    4: "Soy sauce merupakan noda berbasis air yang perlu segera dibilas, bukan dilarutkan dengan benzine.",
    5: "Darah adalah noda protein yang harus ditangani dengan air dingin; panas dapat membuat protein menetap.",
  },
  "2012-063": {
    1: "Etika diperlukan untuk menghormati martabat, privasi, dan penggunaan informasi pengguna secara tepat.",
    2: "Kemampuan observasi diperlukan untuk menangkap perubahan fisik, emosi, perilaku, dan lingkungan.",
    3: "Kemampuan membuat hipotesis membantu mencari kemungkinan penyebab, selama selalu diverifikasi dengan fakta.",
    5: "Kemampuan menilai diperlukan untuk memilah informasi penting dan menentukan kebutuhan serta prioritas dukungan.",
  },
  "2012-067": {
    1: "Ada atau tidaknya rasa ingin berkemih membantu menilai fungsi kandung kemih dan waktu pendampingan ke toilet.",
    2: "Jumlah serta waktu asupan cairan memengaruhi frekuensi dan pola berkemih.",
    3: "Kemampuan mengenali lokasi toilet sangat penting karena A mengalami demensia dan salah menggunakan tempat sampah.",
    4: "Pola tidur malam perlu dinilai karena kejadian berlangsung saat A terbangun dan berjalan pada malam hari.",
  },
  "2012-072": {
    1: "Diabetes dapat menyebabkan kulit kering, infeksi, dan neuropati yang disertai gatal.",
    3: "Chronic renal failure sering menimbulkan uremic pruritus akibat penumpukan zat sisa dan perubahan kulit.",
    4: "Liver disease dapat menyebabkan gatal ketika metabolisme dan aliran empedu terganggu.",
    5: "Biliary tract disease dapat menimbulkan penumpukan bile acids yang menyebabkan gatal kuat.",
  },
  "2012-079": {
    1: "Dementia day care memberi aktivitas dan perawatan khusus demensia pada siang hari sambil mempertahankan kehidupan pengguna di rumah.",
    2: "Dementia group home adalah layanan tempat tinggal, sehingga tidak sesuai dengan tujuan sementara untuk tetap hidup di rumah.",
    3: "Day rehabilitation berfokus pada latihan fungsi, sedangkan kebutuhan utama B adalah dementia care dan respite keluarga.",
    4: "Home medical management guidance memberi arahan medis di rumah dan tidak menyediakan aktivitas siang serta istirahat bagi istri.",
    5: "Specified facility resident care diberikan kepada penghuni fasilitas tertentu, bukan pengguna yang tetap tinggal di rumah.",
  },
  "2012-080": {
    1: "Memory impairment merupakan core symptom yang paling umum pada demensia.",
    3: "Aphasia dapat muncul pada demensia akibat penurunan kemampuan memahami atau menghasilkan bahasa.",
    4: "Disorientation terhadap waktu, tempat, atau orang sering berkembang seiring progres demensia.",
    5: "Penurunan judgment membuat pengguna sulit mengambil keputusan dan mengelola kehidupan sehari-hari.",
  },
  "2012-081": {
    1: "Alzheimer biasanya berkembang perlahan dan tidak memiliki hubungan waktu yang khas beberapa minggu setelah trauma kepala.",
    2: "Vascular dementia berkaitan dengan stroke atau penyakit pembuluh darah, bukan benturan kepala dengan interval tanpa gejala.",
    4: "Creutzfeldt-Jakob disease berkembang cepat tetapi sangat jarang dan tidak disebabkan trauma kepala.",
    5: "Frontotemporal dementia terutama menimbulkan perubahan perilaku atau bahasa secara progresif, bukan gait tidak stabil pascatrauma.",
  },
  "2012-085": {
    2: "Visual hallucination lebih khas pada Lewy body dementia daripada Alzheimer tahap awal.",
    3: "Perilaku antisosial dan disinhibition lebih menonjol pada frontotemporal dementia.",
    4: "Seizure dapat muncul pada kondisi neurologis tertentu atau Alzheimer lanjut, tetapi bukan gejala awal yang representatif.",
    5: "Vertigo bukan gejala awal khas Alzheimer dan lebih mengarah pada gangguan vestibular atau neurologis lain.",
  },
  "2012-089": {
    1: "Aphasia dapat menjelaskan penggunaan tulisan, tetapi tidak menjelaskan short leg brace dan tongkat pada sisi sehat.",
    2: "Tidak ada informasi tentang kesulitan mengingat atau mengelola informasi yang menunjukkan memory impairment.",
    4: "Ataxia menyebabkan koordinasi dan keseimbangan buruk, tetapi pola alat bantu unilateral lebih sesuai dengan hemiplegia.",
    5: "Amputasi paha membutuhkan prosthesis, bukan short leg orthosis pada tungkai yang masih utuh.",
  },
  "2012-098": {
    1: "Escape berarti menghindari situasi atau masalah, bukan kembali menjadi lebih bergantung dan kehilangan kemampuan yang telah dicapai.",
    2: "Identification adalah meniru atau mengadopsi sifat orang lain untuk memperoleh rasa aman.",
    4: "Sublimation menyalurkan dorongan yang sulit diterima ke aktivitas sosial yang konstruktif.",
    5: "Repression menekan pikiran atau pengalaman menyakitkan ke alam tidak sadar.",
  },
  "2012-099": {
    1: "Plasma adalah bagian cair darah yang mengangkut nutrisi, hormon, dan sisa metabolisme; oksigen utama terikat hemoglobin.",
    2: "Platelet berperan dalam hemostasis dan pembentukan bekuan darah.",
    4: "White blood cells melindungi tubuh dari infeksi dan benda asing.",
    5: "Lymphocyte adalah jenis white blood cell yang menjalankan respons imun adaptif.",
  },
  "2012-101": {
    1: "Mencuci muka merupakan personal hygiene dasar dan termasuk ADL.",
    2: "Berpakaian adalah aktivitas perawatan diri dasar dan termasuk ADL.",
    3: "Transfer dari tempat tidur ke kursi merupakan mobilitas dasar dan termasuk ADL.",
    5: "Hubungan dengan teman merupakan partisipasi sosial, bukan item utama dalam skala IADL.",
  },
  "2012-102": {
    1: "Small-step gait lebih khas pada Parkinson akibat langkah pendek dan berkurangnya ayunan lengan.",
    2: "Intermittent claudication menimbulkan nyeri atau berat saat berjalan yang membaik setelah istirahat.",
    4: "Freezing gait adalah kesulitan memulai langkah yang khas pada Parkinson.",
    5: "Festinating gait membuat langkah semakin cepat dan pendek serta juga khas Parkinson.",
  },
  "2012-103": {
    1: "Anuria menunjukkan gangguan ginjal atau sirkulasi berat dan bukan komplikasi langsung yang khas dari bed rest.",
    2: "Fungsi jantung dan toleransi aktivitas cenderung menurun selama imobilisasi, bukan meningkat.",
    3: "Imobilisasi lebih sering memperlambat gerak usus dan menyebabkan konstipasi daripada diare.",
    5: "Anemia tidak menjadi komplikasi paling langsung dan representatif dibanding pneumonia akibat ventilasi serta pengeluaran sputum yang buruk.",
  },
  "2012-108": {
    1: "Pessimism dapat muncul pada terminal illness, tetapi bukan nama salah satu lima tahap Kubler-Ross.",
    3: "Servility atau sikap merendahkan diri bukan tahap resmi dalam model Kubler-Ross.",
    4: "Enlightenment bukan istilah tahap; tahap terakhir disebut acceptance.",
    5: "Peace dapat menyertai acceptance, tetapi bukan nama tahap tersendiri dalam model tersebut.",
  },
  "2012-113": {
    2: "Behavioral support ditujukan bagi orang dengan intellectual atau mental disability yang memiliki risiko perilaku berat saat bergerak.",
    3: "Comprehensive support for severe disabilities diberikan ketika kebutuhan bantuan sangat berat dan mencakup berbagai layanan.",
    4: "Home help menyediakan body care dan household assistance di rumah, bukan pendampingan utama menuju kegiatan olahraga.",
    5: "Communication support membantu melalui sign language interpretation atau transcription, bukan mobilitas keluar rumah.",
  },
  "2012-115": {
    1: "Fungsi kognitif pada ALS umumnya relatif dipertahankan dan bukan masalah utama yang ditunjukkan kasus.",
    2: "Sensasi biasanya tetap terjaga karena ALS terutama menyerang motor neurons.",
    4: "Bladder dan bowel dysfunction bukan gejala utama ALS dan biasanya relatif dipertahankan.",
    5: "Gerakan mata biasanya tetap terjaga sampai tahap lanjut dan tidak dijelaskan sebagai masalah M.",
  },
  "2012-116": {
    2: "Living support program bukan kategori manfaat介護保険 untuk membeli portable bathtub.",
    3: "Daily living equipment provision merupakan program disability welfare, sedangkan kasus diarahkan pada manfaat long-term care insurance.",
    4: "Portable bathtub termasuk alat kebersihan yang bersentuhan langsung dengan tubuh dan umumnya dibeli, bukan disewakan.",
    5: "Home-living support for intractable disease patients bukan skema utama pembelian welfare equipment pada peserta要介護5.",
  },
  "2012-117": {
    3: "Menilai aksesibilitas lokasi dapat berguna, tetapi koordinasi inspeksi lingkungan lebih tepat dipimpin care manager atau rehabilitation professional.",
    4: "Pemilihan dan penyesuaian switch communication device membutuhkan evaluasi occupational therapist atau ahli assistive technology.",
    5: "Instruksi penanganan kecelakaan ventilator harus diberikan tenaga medis yang memahami perangkat dan kondisi pernapasan.",
  },
  "2012-118": {
    1: "Bau mulut penting untuk oral care, tetapi bukan indikator prioritas memburuknya heart failure.",
    3: "Frekuensi buang air besar perlu dipantau, tetapi tidak langsung menunjukkan retensi cairan akibat heart failure.",
    4: "Waktu tidur dapat terganggu oleh sesak, namun perubahan berat badan memberi ukuran lebih objektif terhadap penumpukan cairan.",
    5: "Kemampuan pekerjaan rumah menggambarkan fungsi kehidupan, tetapi laporan medis utama adalah perubahan kondisi fisik seperti berat badan.",
  },
  "2013-001": {
    1: "Social Welfare Act mengatur prinsip dan penyelenggaraan kesejahteraan sosial secara umum, bukan kewajiban khusus profesi介護福祉士.",
    2: "Elder Abuse Prevention Act berfokus pada pencegahan, pelaporan, dan penanganan kekerasan terhadap lansia.",
    4: "Long-Term Care Insurance Act mengatur peserta, manfaat, layanan, dan pembiayaan sistem kaigo, bukan kode kewajiban profesi.",
    5: "Elderly Welfare Act mengatur layanan dan fasilitas kesejahteraan lansia, bukan kewajiban integritas khusus介護福祉士.",
  },
  "2013-002": {
    1: "Tetanus masuk melalui luka dan menyebabkan kekakuan atau kejang otot, tetapi tidak terkait sejarah kebijakan isolasi nasional sampai 1996.",
    2: "Kolera adalah infeksi saluran cerna akut yang menyebar melalui makanan atau air tercemar, bukan penyakit dalam kasus diskriminasi jangka panjang ini.",
    3: "Smallpox adalah penyakit virus yang telah diberantas secara global dan tidak cocok dengan riwayat sanatorium Jepang tersebut.",
    4: "Syphilis merupakan infeksi menular seksual dan bukan penyakit yang menjadi dasar kebijakan isolasi berdasarkan Leprosy Prevention Law.",
  },
  "2013-010": {
    2: "Prefectural Social Welfare Council merupakan organisasi koordinasi kegiatan kesejahteraan, bukan badan pendiri介護保険審査会.",
  },
  "2013-083": {
    1: "Alzheimer adalah penyakit neurodegeneratif progresif dan belum memiliki terapi yang memulihkan penyebabnya secara mendasar.",
    2: "Frontotemporal dementia disebabkan degenerasi lobus frontal dan temporal serta tidak membaik melalui pengangkatan lesi bedah.",
    3: "Vascular dementia dapat dicegah memburuk dengan mengendalikan faktor vaskular, tetapi kerusakan yang telah terjadi tidak khas pulih sepenuhnya.",
    4: "Creutzfeldt-Jakob disease adalah penyakit prion yang berkembang cepat dan belum memiliki pengobatan kuratif.",
  },
  "2013-084": {
    1: "Executive dysfunction adalah core symptom berupa kesulitan merencanakan dan menyelesaikan aktivitas.",
    2: "Aphasia merupakan core symptom yang mengganggu pemahaman atau produksi bahasa.",
    3: "Memory impairment adalah core symptom akibat kerusakan fungsi penyimpanan dan pemanggilan informasi.",
    4: "Agnosia adalah core symptom berupa kesulitan mengenali objek atau orang meskipun fungsi sensorik dasar cukup.",
  },
  "2013-088": {
    1: "Inclusion menekankan penerimaan dan partisipasi bersama dalam masyarakat, tetapi bukan pasangan istilah resmi yang ditanyakan dalam Basic Programme.",
    2: "Mainstreaming terutama digunakan dalam konteks pendidikan dengan menempatkan anak disabilitas di lingkungan pendidikan umum.",
    4: "Integration berarti menyatukan orang dengan disabilitas ke sistem yang ada, berbeda dari konsep dasar rehabilitation dalam rencana tersebut.",
    5: "Barrier-free menghilangkan hambatan fisik, informasi, dan sosial, tetapi cakupannya lebih sempit daripada rehabilitation sebagai prinsip dasar.",
  },
  "2013-092": {
    1: "Infeksi intrauterin dapat menyebabkan kelainan janin, tetapi Down syndrome secara khas disebabkan trisomi kromosom 21.",
    3: "Down syndrome bukan penyakit autosomal resesif yang muncul karena dua gen resesif dari orang tua.",
    4: "Congenital metabolic disorder disebabkan kelainan enzim atau metabolisme, bukan kelebihan kromosom 21.",
    5: "Kernicterus adalah kerusakan otak akibat bilirubin tinggi pada bayi dan bukan penyebab Down syndrome.",
  },
  "2013-101": {
    1: "Fraktur proksimal humerus sering terjadi saat lansia jatuh mengenai bahu atau lengan.",
    2: "Fraktur distal radius sangat umum ketika seseorang menahan jatuh dengan telapak tangan.",
    3: "Compression fracture vertebra sering terjadi pada osteoporosis, bahkan setelah benturan ringan atau jatuh terduduk.",
    4: "Femoral neck fracture merupakan fraktur khas lansia setelah jatuh dan sering menyebabkan kehilangan mobilitas.",
  },
  "2013-103": {
    1: "Alzheimer memerlukan dukungan agar asupan tetap cukup, tetapi tidak selalu memiliki pembatasan zat gizi ketat seperti chronic renal failure.",
    2: "Rheumatoid arthritis membutuhkan diet seimbang dan pengelolaan berat badan, bukan kontrol elektrolit dan protein yang wajib.",
    3: "Chronic gastritis memerlukan makanan yang tidak mengiritasi lambung, tetapi pengelolaannya tidak seketat gagal ginjal kronis.",
    5: "Depresi dapat menurunkan nafsu makan sehingga perlu pemantauan nutrisi, tetapi tidak menuntut pembatasan metabolik khusus.",
  },
  "2013-104": {
    1: "Scabies disebabkan tungau Sarcoptes scabiei dan menimbulkan gatal kuat, terutama pada malam hari.",
    2: "Herpes zoster disebabkan reaktivasi varicella-zoster virus, bukan infeksi jamur.",
    3: "Impetigo disebabkan bakteri seperti Staphylococcus aureus atau Streptococcus.",
    5: "Senile pruritus terutama muncul akibat kulit lansia yang kering dan bukan infeksi fungal.",
  },
  "2013-106": {
    1: "Sports drink tidak secara khas memperlambat motilitas usus dan bukan penyebab utama konstipasi.",
    2: "Enteral nutrition lebih sering menyebabkan diare bila kecepatan, suhu, atau formulasinya tidak sesuai, meski konstipasi juga perlu dipantau.",
    3: "Lemon juice bukan penyebab khas konstipasi dan cairannya justru dapat membantu hidrasi.",
    5: "Insulin mengatur glukosa darah dan tidak memiliki efek samping khas berupa penurunan gerak usus.",
  },
  "2013-108": {
    1: "Isoflavone adalah senyawa kedelai dengan efek menyerupai estrogen dan bukan stimulan penyebab sulit tidur.",
    3: "Calcium berperan dalam tulang, kontraksi otot, dan transmisi saraf, bukan penyebab umum insomnia.",
    4: "Vitamin A mendukung penglihatan, kulit, dan mukosa serta tidak memiliki efek stimulan seperti caffeine.",
    5: "Melatonin membantu mengatur ritme sirkadian dan mempermudah tidur, sehingga berlawanan dengan penyebab insomnia.",
  },
  "2013-114": {
    1: "Portable toilet tidak berkaitan dengan kebutuhan utama J untuk memperoleh minat, peran, dan hubungan sosial.",
    2: "Memindahkan kamar dapat menambah kecemasan karena J masih menyesuaikan diri dengan lingkungan fasilitas.",
    3: "Mengubah posisi tempat tidur tidak langsung mengatasi isolasi sosial dan dapat membuat lingkungan terasa semakin asing.",
  },
  "2013-115": {
    1: "Disability Independence Support Act dapat menyediakan layanan disabilitas, tetapi untuk peserta usia 40-64 dengan specified disease, long-term care insurance diprioritaskan.",
    3: "Intractable Disease Policy menyediakan dukungan medis bagi penyakit tertentu, bukan dasar utama home-visit care pada kasus ini.",
    4: "Basic Act for Persons with Disabilities menetapkan prinsip umum hak dan kebijakan, bukan sistem pemberian layanan individual.",
    5: "Public Assistance Act menjamin kehidupan minimum bagi orang yang memenuhi syarat ekonomi, bukan prioritas berdasarkan rheumatoid arthritis.",
  },
  "2013-116": {
    2: "Ketinggian pertengahan humerus terlalu tinggi dan menuntut elevasi bahu yang sulit bagi K.",
    3: "Ketinggian pertengahan tibia terlalu rendah sehingga K perlu membungkukkan pinggul dan badan secara berlebihan.",
    4: "Ketinggian clavicle terlalu tinggi untuk dijangkau dengan keterbatasan gerak bahu dan siku.",
    5: "Ketinggian pertengahan fibula juga terlalu rendah dan meningkatkan beban pada sendi panggul saat meraih.",
  },
  "2013-120": {
    1: "Independent living training bertujuan melatih fungsi dan keterampilan kehidupan, bukan pendampingan langsung saat pergi ke kolam.",
    2: "同行援護 ditujukan terutama bagi orang dengan gangguan penglihatan yang membutuhkan informasi visual dan bantuan mobilitas.",
    3: "Comprehensive support for persons with severe disabilities ditujukan bagi orang dengan kebutuhan bantuan yang sangat kompleks dan berat.",
    5: "Communication support menyediakan interpreter bahasa isyarat atau bantuan komunikasi, bukan pengelolaan risiko perilaku saat keluar.",
  },
  "2014-034": {
    3: "Informasi near-miss dibagikan secara internal, tetapi keterbukaan informasi bukan tujuan akhirnya; tujuan utamanya adalah mencegah kecelakaan serupa.",
    4: "Penanganan keluhan merespons ketidakpuasan pengguna, sedangkan hiyari-hatto membahas risiko keselamatan sebelum kecelakaan terjadi.",
  },
  "2014-066": {
    1: "Dressing apraxia adalah ketidakmampuan menyusun atau melakukan tindakan berpakaian meski kekuatan tubuh memadai; kasus lebih jelas menunjukkan gangguan artikulasi.",
    3: "Tidak ada gejala atau konteks menopause yang mendukung climacteric disorder.",
    5: "Perubahan emosi setelah stroke dan demensia tidak cukup untuk mendiagnosis personality disorder.",
  },
  "2014-067": {
    4: "Stretching dengan bantuan dapat mendukung aktivitas fisik, tetapi efeknya terhadap konstipasi kurang langsung dibanding pijat abdomen searah kolon.",
  },
  "2014-069": {
    2: "Episodic memory menyimpan pengalaman pribadi yang terikat waktu dan tempat, bukan angka baru untuk digunakan sesaat.",
    3: "Semantic memory menyimpan pengetahuan umum dan arti kata, bukan informasi sementara seperti nomor telepon.",
    4: "Procedural memory adalah ingatan keterampilan otomatis seperti bersepeda atau menggunakan alat.",
    5: "Remote memory adalah ingatan lama dari masa lampau dan biasanya lebih bertahan dibanding informasi baru.",
  },
  "2014-070": {
    1: "Heart disease dapat menurunkan toleransi aktivitas, tetapi dalam survei 2010 bukan penyebab kebutuhan kaigo yang paling banyak.",
    2: "Respiratory disease dapat menyebabkan ketergantungan, namun proporsinya lebih rendah daripada cerebrovascular disease.",
    3: "Fracture dan fall merupakan penyebab penting, terutama pada lansia, tetapi belum menempati urutan pertama pada data tersebut.",
    5: "Dementia juga merupakan penyebab besar kebutuhan kaigo, tetapi jawaban terbanyak dalam survei tahun yang ditanyakan adalah cerebrovascular disease.",
  },
  "2014-073": {
    3: "Hyperactivity bukan ciri Parkinson; penyakit ini justru menimbulkan bradykinesia dan kesulitan memulai gerakan.",
  },
  "2014-077": {
    3: "Polycythemia bukan pemicu delirium yang umum dan langsung dibanding infeksi atau demam tinggi.",
  },
  "2014-080": {
    2: "Hasegawa Dementia Scale-Revised menggunakan pertanyaan lisan, tetapi tidak mencakup tugas menyalin gambar seperti MMSE.",
    4: "Binet intelligence test menilai kemampuan intelektual umum dan bukan screening kognitif demensia dengan format yang dijelaskan.",
  },
  "2014-081": {
    1: "Suicidal ideation lebih berkaitan dengan depresi berat dan tidak identik dengan hilangnya minat pada demensia.",
    2: "Perasaan bersalah merupakan gejala afektif yang sering muncul pada depresi, bukan padanan langsung apathy.",
    3: "Hallucination dapat muncul pada jenis demensia tertentu, tetapi merupakan gangguan persepsi dan bukan penurunan motivasi.",
    4: "Hoarding adalah perilaku mengumpulkan barang dan berbeda dari sikap tidak tertarik terhadap lingkungan.",
  },
  "2014-083": {
    1: "Executive dysfunction menyebabkan kesulitan merencanakan dan menyelesaikan aktivitas, bukan salah mengenali suami yang berada di depan.",
    2: "Apraxia adalah kesulitan melakukan gerakan bertujuan meski fungsi motorik dasar cukup.",
    3: "Clouding of consciousness berarti tingkat kesadaran menurun; kasus tidak menunjukkan kantuk atau respons yang menurun.",
    5: "Gangguan episodic memory memengaruhi ingatan pengalaman, tetapi kesalahan mengenali orang dan situasi saat ini lebih tepat disebut disorientation.",
  },
  "2014-085": {
    1: "Dokter keluarga tepat untuk menilai kondisi medis ibu, tetapi kebutuhan yang diungkap D adalah tempat berbagi dengan caregiver yang memiliki pengalaman serupa.",
  },
  "2014-097": {
    1: "Jantung memompa darah dan tidak memiliki islets of Langerhans.",
    2: "Hati mengatur metabolisme serta menyimpan glikogen, tetapi insulin diproduksi oleh sel beta pankreas.",
    3: "Ginjal menyaring darah dan mengatur cairan tubuh, bukan lokasi pancreatic islets.",
    4: "Limpa berperan dalam sistem imun dan pemrosesan sel darah, bukan produksi insulin dan glukagon.",
  },
  "2014-103": {
    1: "Gastrostomy tube tidak otomatis melarang mandi; area pemasangan dapat dilindungi dan dirawat sesuai instruksi medis.",
    2: "Kebutuhan total assistance berarti staf harus memberi bantuan yang aman, bukan menghindari mandi sama sekali.",
    3: "Pressure ulcer memerlukan perlindungan luka dan koordinasi perawatan, tetapi kebersihan tubuh tetap dapat dipertahankan.",
    5: "Urinary catheter dapat dikelola selama mandi dengan menjaga aliran, posisi kantong, dan pencegahan infeksi.",
  },
  "2014-104": {
    1: "Overflow incontinence terjadi karena retensi membuat kandung kemih penuh lalu urine menetes sedikit demi sedikit.",
    2: "Stress incontinence terjadi ketika batuk, bersin, atau aktivitas meningkatkan tekanan abdomen.",
    3: "Psychogenic frequency adalah sering berkemih akibat kecemasan atau faktor psikologis tanpa gangguan organik utama.",
    4: "Urge incontinence ditandai dorongan berkemih mendadak yang sangat kuat dan sulit ditahan.",
  },
  "2014-106": {
    1: "Rigor mortis atau kekakuan otot berkembang setelah kematian, bukan perubahan menjelang ajal.",
    2: "Livor mortis berupa bercak perubahan warna kulit terjadi setelah sirkulasi berhenti.",
    4: "Kekakuan sendi merupakan bagian dari perubahan postmortem, bukan tanda fisiologis sebelum kematian.",
    5: "Kornea menjadi keruh setelah kematian dan bukan perubahan utama pada fase menjelang ajal.",
  },
  "2014-107": {
    2: "Denial berarti menolak mengakui kematian, sedangkan H melakukan tindakan seperti mencari istrinya melalui benda-benda miliknya.",
    3: "Hostility tampak sebagai kemarahan atau sikap bermusuhan dan tidak terlihat pada perilaku H.",
    4: "Apathy berarti kehilangan minat dan aktivitas, berlawanan dengan tindakan aktif H mendatangi lemari serta menyiapkan peralatan makan.",
    5: "Fear adalah reaksi takut terhadap ancaman dan bukan pola mencari orang yang telah meninggal.",
  },
  "2014-109": {
    1: "同行援護 adalah pendampingan mobilitas bagi orang dengan gangguan penglihatan, bukan layanan aktivitas siang umum di fasilitas.",
    3: "療養介護 diberikan di bawah pengelolaan medis kepada orang yang membutuhkan medical care berkelanjutan.",
    4: "居宅介護 merupakan bantuan tubuh dan rumah tangga di tempat tinggal, sedangkan J berada di disability support facility.",
    5: "短期入所 adalah layanan tinggal sementara untuk memberi perawatan dan respite, bukan program aktivitas siang reguler.",
  },
  "2014-111": {
    1: "Small-scale multifunctional home care menggabungkan kunjungan, datang, dan menginap singkat untuk mempertahankan kehidupan di rumah.",
    2: "Special nursing home berfokus pada kehidupan jangka panjang bagi pengguna dengan kebutuhan kaigo tinggi, bukan rehabilitasi menuju kembali ke rumah.",
    3: "Group home menyediakan kehidupan kelompok kecil bagi orang dengan demensia dan tidak memiliki ciri utama pengelolaan medis serta rehabilitasi.",
    5: "Relief facility berada di bawah Public Assistance Act untuk orang yang sulit hidup karena masalah fisik, mental, atau sosial.",
  },
  "2014-112": {
    2: "Membujuk K agar berhenti melepas pakaian dapat memicu penolakan karena ia mungkin tidak memahami alasan larangan; keselamatan dan privasi lebih dahulu dijaga.",
  },
  "2014-113": {
    1: "Fraktur radius khas terjadi ketika seseorang menahan jatuh dengan tangan, sedangkan K jatuh tanpa menumpu tangan.",
    2: "Clavicle lebih sering patah akibat benturan pada bahu atau jatuh dengan lengan, bukan tekanan aksial saat terduduk.",
    3: "Humerus berisiko jika bahu atau lengan terkena benturan langsung, yang tidak dijelaskan pada kasus.",
    5: "Scapula relatif terlindungi otot dan membutuhkan benturan kuat; mekanisme jatuh terduduk lebih membebani vertebra.",
  },
  "2014-115": {
    1: "Dysphagia dapat berkembang karena penyakit atau kelemahan lanjut, tetapi bukan perubahan pertama yang universal akibat bed rest.",
    2: "Bedridden state adalah hasil lanjutan dari penurunan mobilitas, bukan perubahan fisiologis paling awal.",
    4: "Heart failure bukan konsekuensi awal langsung dari berbaring terus-menerus.",
    5: "Pressure ulcer memerlukan tekanan berkepanjangan dan faktor risiko lain; muscle weakness biasanya mulai lebih cepat.",
  },
  "2014-116": {
    1: "Home-visit rehabilitation membantu latihan fungsi di rumah, tetapi tidak menyediakan fasilitas bak mandi untuk berendam.",
    2: "Home medical management guidance memberikan arahan dari dokter atau tenaga farmasi, bukan bantuan mandi.",
    3: "Visiting nursing memberi perawatan kesehatan di rumah dan tidak terutama menyediakan pengalaman mandi di fasilitas.",
    4: "Specified facility resident care hanya tersedia bagi penghuni fasilitas tertentu dan bertentangan dengan keinginan tetap tinggal di rumah.",
  },
  "2014-118": {
    2: "Mandi memerlukan transfer, stabilitas postur, dan bantuan menyeluruh sehingga lebih cepat kehilangan kemandirian.",
    3: "Toileting membutuhkan transfer serta pengaturan pakaian dan cenderung lebih cepat memerlukan bantuan.",
    4: "Dressing membutuhkan gerakan bahu, lengan, dan batang tubuh yang menjadi semakin sulit saat kelemahan progresif.",
    5: "Transfer memerlukan kekuatan otot proksimal besar dan biasanya menurun lebih awal pada Duchenne muscular dystrophy.",
  },
  "2014-119": {
    3: "Kursi roda attendant-propelled membuat M bergantung pada pendorong dan kurang memanfaatkan kekuatan yang masih dimiliki.",
    4: "Kursi roda elektrik dapat dipertimbangkan saat kekuatan lengan menurun, tetapi saat ini kursi roda manual mandiri lebih mendukung pemeliharaan fungsi.",
  },
  "2015-001": {
    1: "参政権 adalah hak berpartisipasi dalam politik, seperti memilih dan dipilih, sehingga tidak berkaitan dengan standar minimum bantuan hidup.",
    2: "自由権 melindungi kebebasan individu dari campur tangan negara, tetapi sengketa ini membahas jaminan kehidupan minimum.",
    3: "請求権 adalah hak meminta perlindungan atau tindakan tertentu dari negara, bukan hak substantif yang menjadi pokok Asahi lawsuit.",
    5: "平等権 menjamin perlakuan setara, sedangkan inti kasus adalah apakah negara menjamin kehidupan minimum yang sehat dan berbudaya.",
  },
  "2015-007": {
    1: "Rehabilitation bertujuan memulihkan fungsi, martabat, dan partisipasi seseorang, bukan menetapkan standar hidup minimum negara.",
    2: "Empowerment approach membantu orang menggunakan kekuatan dan kemampuannya sendiri untuk menentukan kehidupan.",
    4: "Social inclusion mencegah pengucilan dan memastikan setiap orang tetap berpartisipasi dalam masyarakat.",
    5: "Well-being menggambarkan kondisi hidup yang baik secara fisik, mental, dan sosial, bukan standar minimum yang wajib dijamin negara.",
  },
  "2015-011": {
    1: "社会福祉士 berfokus pada konsultasi, koordinasi, dan advokasi; tindakan medis bukan tugas profesi ini.",
    3: "介護支援専門員 terutama membuat dan mengelola care plan, sedangkan fungsi advokasi komprehensif di community comprehensive support center bukan pasangan tugas yang paling tepat.",
    4: "主任介護支援専門員 mendukung dan menyupervisi care manager; kartu peserta long-term care insurance diterbitkan pemerintah kota.",
    5: "Dokter melakukan diagnosis dan perawatan medis, sedangkan care plan untuk manfaat kaigo dibuat oleh care manager.",
  },
  "2015-017": {
    1: "Jepang melewati aging rate 14 persen dan menjadi aged society sekitar 1994-1995, setelah kualifikasi介護福祉士 dibentuk pada 1987.",
    2: "Long-Term Care Insurance Act ditetapkan pada 1997, sehingga bukan latar langsung pembentukan sistem資格介護福祉士 tahun 1987.",
    4: "Sistem special nursing home telah ada sejak Elderly Welfare Act 1963, tetapi bukan pemicu langsung pengakuan profesional介護福祉士.",
    5: "Gold Plan ditetapkan pada 1989, dua tahun setelah Social Worker and Care Worker Act.",
  },
  "2015-026": {
    1: "Welfare office menangani administrasi kesejahteraan dan public assistance, tetapi bukan pusat koordinasi utama jaringan pencegahan elder abuse.",
    2: "Elderly welfare facility dapat menemukan dan melaporkan abuse sebagai anggota jaringan, bukan menjadi pusat jaringan daerah.",
    3: "Minsei-iin council membantu pemantauan warga dan deteksi dini, tetapi tidak memegang fungsi koordinasi resmi seluruh jaringan.",
    4: "Polisi berperan ketika ada ancaman keselamatan atau tindak pidana, tetapi bukan pusat konsultasi dan koordinasi kesejahteraan lansia.",
  },
  "2015-028": {
    1: "User-centered care memang menjadi dasar tindakan F, tetapi tindakan khusus yang ditanyakan adalah menyampaikan kebutuhan E yang sulit diungkapkan.",
    2: "Privacy tetap dijaga dengan meminta persetujuan E sebelum rapat, tetapi perlindungan privasi bukan tujuan utama penyampaian tersebut.",
    3: "Comprehensive service berarti mengoordinasikan berbagai dukungan secara menyeluruh, bukan mewakili perasaan pengguna kepada tim.",
    5: "Mendidik penerus profesi tidak berkaitan dengan tindakan F menyampaikan isi perasaan E kepada staf lain.",
  },
  "2015-030": {
    1: "Pintu masuk, hall, dan porch memang berisiko karena perbedaan tingkat, tetapi bukan lokasi dengan laporan jatuh terbanyak dalam survei yang dirujuk.",
    2: "Ruang keluarga sering digunakan lansia, namun permukaannya umumnya lebih rata daripada halaman sehingga bukan jawaban data survei.",
    4: "Toilet memiliki ruang sempit dan gerakan duduk-berdiri, tetapi frekuensinya dalam survei berada di bawah halaman.",
    5: "Kamar mandi berisiko licin, tetapi soal menanyakan lokasi yang paling banyak dilaporkan dalam data, yaitu halaman.",
  },
  "2015-048": {
    1: "Bagian A terlalu tinggi atau tidak memberi pegangan stabil untuk membaca gerakan pendamping selama berjalan.",
    2: "Bagian B bukan posisi pegangan standar; pengguna perlu memegang lengan atau siku agar dapat mengikuti perubahan arah.",
    4: "Bagian D terlalu rendah dan membuat postur pengguna tidak stabil saat mengikuti pendamping.",
    5: "Bagian E tidak memungkinkan pengguna merasakan gerak tubuh pendamping secara aman dan langsung.",
  },
  "2015-066": {
    1: "Pengguna memberikan umpan balik penting tentang pencapaian tujuan, tetapi bukan pihak profesional yang bertanggung jawab menjalankan evaluasi介護過程.",
    2: "Keluarga dapat memberi informasi tentang perubahan pengguna, tetapi tanggung jawab evaluasi tetap berada pada介護福祉職.",
    4: "Tenaga medis menilai aspek medis sesuai profesinya, bukan menjadi penanggung jawab utama evaluasi proses介護.",
    5: "Lembaga administrasi mengatur dan mengawasi sistem layanan, tetapi tidak mengevaluasi langsung care process seorang pengguna.",
  },
  "2015-069": {
    1: "Formal operational stage dimulai sekitar usia 11 tahun dan ditandai kemampuan berpikir abstrak serta hipotetis.",
    2: "Sensorimotor stage berlangsung sejak lahir sampai sekitar dua tahun dan berpusat pada pengalaman indera serta gerakan.",
    4: "Rapprochement bukan tahap kognitif dalam teori Piaget, sehingga tidak sesuai dengan kemampuan simbolik dan kegagalan conservation pada kasus.",
    5: "Concrete operational stage sudah memiliki pemahaman conservation, sehingga anak akan mengetahui volume jus tetap sama meskipun gelas berbeda.",
  },
  "2015-070": {
    1: "Productive aging pertama kali dikembangkan oleh Robert Butler, sedangkan Baltes dikenal dengan teori lifespan development dan successful aging melalui seleksi, optimasi, serta kompensasi.",
  },
  "2015-074": {
    1: "Greater trochanter terutama berisiko pada posisi miring, tetapi secara umum frekuensinya tidak setinggi sacrum.",
    2: "Area scapula dapat tertekan saat telentang, tetapi permukaan sacrum menanggung tekanan lebih besar dan lebih sering mengalami ulcer.",
    4: "Tumit merupakan lokasi pressure ulcer yang penting, namun angka kejadian umum tertinggi tetap pada sacrum.",
    5: "Siku dapat mengalami tekanan, tetapi area kontak dan frekuensinya lebih kecil dibanding sacrum pada pengguna yang banyak berbaring.",
  },
  "2015-080": {
    2: "Creutzfeldt-Jakob disease adalah penyakit prion progresif cepat dan belum memiliki terapi yang dapat memulihkan demensia.",
    3: "Frontotemporal dementia merupakan penyakit degeneratif frontal-temporal dan tidak membaik melalui operasi.",
    4: "Vascular dementia dapat dicegah memburuk dengan mengendalikan faktor risiko, tetapi kerusakan otak yang terjadi tidak khas pulih seperti NPH.",
    5: "Lewy body dementia ditangani secara simptomatik dan bukan reversible dementia yang membaik setelah shunt.",
  },
  "2015-090": {
    1: "Down syndrome adalah kondisi kromosom sejak lahir dan termasuk developmental disability, bukan acquired higher brain dysfunction.",
    2: "Alzheimer adalah penyakit neurodegeneratif progresif dan dalam klasifikasi soal tidak menjadi contoh utama acquired higher brain dysfunction.",
    3: "Autism spectrum disorder muncul pada masa perkembangan dan bukan akibat kerusakan otak yang diperoleh kemudian.",
    4: "Schizophrenia adalah gangguan psikiatrik dengan gangguan pikir dan persepsi, bukan kerusakan otak acquired yang menyebabkan higher brain dysfunction.",
  },
  "2015-099": {
    1: "Rambut dapat menunjukkan kebersihan atau kondisi nutrisi, tetapi bukan lokasi prioritas luka diabetes.",
    2: "Daun telinga dapat diamati saat perawatan, tetapi tidak memiliki risiko neuropathic ulcer sebesar kaki.",
    3: "Rongga hidung bukan lokasi khas komplikasi neuropati dan gangguan sirkulasi perifer pada diabetes.",
    4: "Jari tangan juga perlu diperiksa, tetapi luka diabetes paling sering berbahaya pada kaki yang menanggung beban dan tertutup alas kaki.",
  },
  "2015-101": {
    1: "Thyroid cartilage membentuk bagian depan laring dan bergerak saat menelan, tetapi tidak menutup jalan napas.",
    2: "Uvula membantu menutup jalur menuju rongga hidung agar makanan tidak naik ke nasofaring.",
    4: "Palatine tonsil merupakan jaringan limfoid untuk pertahanan tubuh dan bukan katup jalan napas.",
    5: "Esofagus adalah saluran yang membawa bolus ke lambung setelah melewati faring, bukan struktur pencegah aspirasi.",
  },
  "2015-102": {
    1: "Gastric ulcer memerlukan pengaturan makanan yang tidak mengiritasi lambung, bukan pembatasan protein sebagai prinsip utama.",
    3: "Gout berhubungan dengan asam urat sehingga fokus diet adalah purin, alkohol, hidrasi, dan berat badan.",
    4: "Dyslipidemia terutama memerlukan pengaturan lemak jenuh, kolesterol, energi, dan serat.",
    5: "Angina pectoris membutuhkan pengendalian faktor risiko kardiovaskular seperti garam, lemak, merokok, dan tekanan darah.",
  },
  "2015-109": {
    1: "Elderly living welfare center menyediakan dukungan tempat tinggal dan kehidupan, bukan konsultasi telepon khusus demensia dari rumah.",
    2: "Community activity support center terutama mendukung aktivitas sosial penyandang disabilitas dan bukan hotline keluarga demensia.",
    3: "Municipal health center menangani kesehatan masyarakat secara umum, tetapi tidak sepraktis dementia call center untuk konsultasi khusus dari rumah.",
    5: "Dementia care research and training center berfokus pada riset serta pendidikan tenaga profesional, bukan konsultasi harian keluarga.",
  },
  "2015-112": {
    4: "無言 berarti tidak berbicara, sedangkan J justru berbicara dan menjelaskan sosok yang dilihatnya.",
  },
  "2016-001": {
    1: "Jaminan kemandirian ekonomi berkaitan dengan dukungan penghidupan, tetapi bukan inti gagasan Itoga Kazuo tentang menghargai perkembangan manusia.",
    3: "Menjamin taraf hidup minimum merupakan prinsip public assistance, bukan makna ungkapan Itoga Kazuo tentang anak sebagai cahaya masyarakat.",
    4: "Stabilitas pekerjaan penyandang disabilitas adalah tujuan dukungan ketenagakerjaan dan tidak langsung menjelaskan gagasan perkembangan manusia.",
    5: "Larangan pengekangan fisik melindungi kebebasan dan hak pengguna, tetapi bukan konsep yang ditanyakan dari pemikiran Itoga Kazuo.",
  },
  "2016-009": {
    1: "Japan Health Insurance Association mengelola asuransi kesehatan pekerja, bukan menjadi insurer dalam sistem long-term care insurance.",
    2: "Pension insurer mengelola program pensiun dan bukan pihak pengelola long-term care insurance daerah.",
    3: "Negara menetapkan kerangka dan memberi dukungan fiskal, tetapi insurer langsung long-term care insurance bukan pemerintah pusat.",
    4: "Prefektur membina dan mendukung pemerintah daerah, tetapi tidak menjadi insurer utama long-term care insurance.",
  },
  "2016-012": {
    1: "Penilaian medis di rehabilitation consultation center bukan langkah wajib utama untuk menentukan penggunaan home-help dalam kasus ini.",
    3: "Kontrak dengan penyedia layanan belum dapat dibuat sebelum disability support classification dan keputusan pemberian layanan selesai.",
    4: "Surat pendapat dokter dapat menjadi bahan pemeriksaan, tetapi pengguna tidak cukup hanya membawanya langsung ke consultation support office.",
    5: "Care manager pada long-term care insurance bukan pihak utama untuk mengurus layanan berdasarkan Comprehensive Support for Persons with Disabilities Act.",
  },
  "2016-018": {
    2: "Meningkatkan kesehatan, layanan medis, dan kesejahteraan masyarakat merupakan tujuan kebijakan yang luas, bukan isi spesifik kewajiban integritas profesi.",
    3: "Tanggung jawab membina pengguna agar sehat jasmani dan rohani bukan rumusan kewajiban integritas social worker dan care worker.",
    4: "Mengambil tindakan untuk menjaga kesehatan pengguna lebih dekat dengan tanggung jawab pelayanan, bukan definisi bekerja dari posisi pengguna.",
    5: "Mewujudkan komunitas yang aman merupakan tujuan sosial, tetapi bukan isi langsung kewajiban integritas dalam undang-undang profesi.",
  },
  "2016-021": {
    1: "Latihan pemulihan fungsi hanya salah satu metode rehabilitasi dan tidak mencakup pemulihan martabat serta kehidupan manusia secara utuh.",
    2: "Employment transition support berfokus pada persiapan menuju pekerjaan umum, bukan konsep dasar rehabilitasi secara keseluruhan.",
    4: "Community settlement support membantu mempertahankan kehidupan di masyarakat setelah transisi, tetapi bukan tujuan universal rehabilitasi.",
    5: "Special needs education adalah dukungan pendidikan bagi anak berkebutuhan khusus, bukan istilah untuk pemulihan manusia secara utuh.",
  },
  "2016-022": {
    1: "Jenis dan nilai properti dapat relevan untuk urusan ekonomi, tetapi tidak menjadi prioritas untuk memahami kehidupan yang khas bagi pengguna.",
    2: "Skor Hasegawa membantu menilai fungsi kognitif, tetapi tidak menggambarkan nilai, rutinitas, dan cara hidup orang tersebut.",
    3: "Riwayat penyakit penting untuk keselamatan perawatan, tetapi belum cukup menjelaskan bagaimana pengguna selama ini menjalani kehidupannya.",
    4: "Perubahan berat badan setahun terakhir adalah informasi kesehatan, bukan informasi utama tentang identitas dan kebiasaan hidup.",
  },
  "2016-028": {
    2: "JIS mark bukan tanda bahwa produk dirancang khusus untuk mencapai zero physical restraint.",
    3: "JIS mark tidak menunjukkan alat tersebut khusus dipakai care worker untuk melakukan medical care.",
    4: "Sertifikasi standar produk tidak berarti biaya produk otomatis ditanggung penuh oleh long-term care insurance.",
    5: "Produk sasaran program penyebaran welfare equipment atau care robot tidak otomatis memperoleh JIS mark.",
  },
  "2016-048": {
    1: "Rusk bersifat kering dan mudah hancur menjadi remah, sehingga sulit membentuk bolus dan meningkatkan risiko aspirasi.",
    2: "Monaka memiliki kulit kering yang mudah menempel atau berhamburan di mulut, sehingga kurang aman bagi fungsi menelan yang menurun.",
    3: "Ubi panggang dapat kering, berserat, dan memerlukan pengunyahan serta saliva yang cukup agar mudah ditelan.",
    4: "Castella relatif kering dan dapat menyerap saliva, sehingga bolus lebih sulit dikendalikan dibanding jelly.",
  },
  "2016-049": {
    1: "Susu terutama dikenal sebagai sumber kalsium dan protein, bukan sumber vitamin K tertinggi pada pilihan ini.",
    2: "Telur mengandung berbagai zat gizi, tetapi kandungan vitamin K-nya tidak menonjol dibanding natto.",
    3: "Daging babi terutama kaya vitamin B1 dan bukan pilihan utama untuk memenuhi vitamin K.",
    4: "Ikan herring menyediakan protein serta vitamin D dan B, tetapi bukan sumber vitamin K paling kaya pada daftar ini.",
  },
  "2016-050": {
    1: "Susu hangat memberi cairan dan nutrisi, tetapi komposisi elektrolitnya tidak dirancang untuk rehidrasi cepat pada dugaan dehidrasi.",
    2: "Teh dingin dapat menambah cairan, tetapi tidak mengganti natrium dan elektrolit secara seimbang.",
    3: "Banana juice mengandung energi dan kalium, tetapi konsentrasi gula serta elektrolitnya tidak seoptimal oral rehydration solution.",
    5: "Vegetable juice bukan larutan rehidrasi dengan rasio air, gula, dan elektrolit yang sesuai untuk penyerapan cepat.",
  },
  "2016-057": {
    1: "Simbol pada soal menunjukkan cara pengeringan, bukan larangan melakukan spin-drying.",
    2: "Mencuci terpisah digunakan untuk pakaian yang mudah luntur, sedangkan simbol ini tidak menjelaskan ketahanan warna.",
    3: "Instruksi hand wash memakai simbol tangan pada bak cuci dan berbeda dari simbol pengeringan pada soal.",
    5: "Flat drying ditunjukkan dengan garis horizontal di dalam persegi, bukan tanda gantung di tempat teduh.",
  },
  "2016-063": {
    1: "Team approach adalah kerja sama beberapa profesi, bukan proses menganalisis informasi untuk menemukan kebutuhan dan kekuatan pengguna.",
    3: "Monitoring dilakukan setelah rencana berjalan untuk menilai perubahan dan efektivitas layanan.",
    4: "Outreach berarti aktif mendatangi orang yang sulit mengakses bantuan, bukan melakukan analisis kebutuhan.",
    5: "Intake adalah penerimaan dan wawancara awal saat konsultasi dimulai, sebelum analisis assessment yang lebih mendalam.",
  },
  "2016-069": {
    1: "Masa lahir sampai sekitar satu tahun berfokus pada pembentukan basic trust, bukan kemampuan mengontrol tindakan sendiri.",
    3: "Usia sekitar 12-20 tahun berfokus pada pembentukan identity; industry berkembang terutama pada masa sekolah.",
    4: "Dewasa awal berfokus pada intimacy dan pembentukan hubungan dekat, bukan baru memperoleh identitas diri.",
    5: "Usia dewasa pertengahan berfokus pada generativity atau kontribusi kepada generasi berikutnya, bukan basic trust terhadap masyarakat.",
  },
  "2016-071": {
    1: "Activity theory menilai keberlanjutan aktivitas dan peran sosial sebagai unsur penuaan yang baik, sedangkan A justru memilih hubungan yang lebih terbatas.",
    2: "Disengagement theory membahas penarikan diri timbal balik dari peran sosial, tetapi kasus menekankan pemilihan hubungan yang memberi kepuasan emosional.",
    4: "Attachment theory terutama menjelaskan pembentukan ikatan emosional yang memberi rasa aman sejak hubungan awal kehidupan.",
    5: "Theory of mind adalah kemampuan memperkirakan pikiran atau perasaan orang lain, bukan teori pemilihan relasi pada usia lanjut.",
  },
  "2016-074": {
    1: "Stroke berulang biasanya menimbulkan tanda neurologis baru seperti bertambahnya kelumpuhan, gangguan bicara, atau perubahan kesadaran mendadak.",
    2: "Acute colitis lebih khas dengan nyeri perut, diare, dan gangguan saluran cerna, bukan napas cepat setelah sering tersedak.",
    3: "Common cold terutama menimbulkan pilek, nyeri tenggorokan, atau batuk ringan dan kurang menjelaskan riwayat aspirasi berulang.",
    5: "Gastric ulcer biasanya menyebabkan nyeri ulu hati, mual, hematemesis, atau melena, bukan tanda infeksi pernapasan.",
  },
  "2016-078": {
    2: "Jumlah penghuni nursing home lebih sedikit daripada penderita demensia yang masih tinggal di komunitas atau rumah.",
    3: "Geriatric health services facility dan long-term care medical facility menampung kelompok tertentu yang membutuhkan rehabilitasi atau perawatan medis, bukan lokasi mayoritas.",
    4: "Group home merupakan hunian kelompok kecil khusus demensia dan kapasitasnya jauh di bawah jumlah orang yang tinggal di rumah.",
    5: "Institusi medis terutama digunakan saat memerlukan perawatan penyakit akut atau medis, bukan menjadi tempat tinggal terbanyak.",
  },
  "2016-079": {
    1: "Kesulitan memasak, mengelola uang, berbelanja, dan memilih pakaian sudah melampaui perubahan yang sesuai usia.",
    2: "Borderline belum menggambarkan gangguan nyata pada beberapa IADL yang dialami C.",
    3: "Tahap mild umumnya belum sampai kesulitan memilih pakaian sesuai musim seperti pada kasus ini.",
    5: "Tahap moderately severe mencakup bantuan lebih besar saat berpakaian; C masih dapat mengenakan pakaian dengan benar jika telah disiapkan.",
  },
  "2016-080": {
    1: "Mild cognitive impairment tidak khas disertai gangguan berjalan dan inkontinensia urine yang nyata.",
    2: "Alzheimer biasanya diawali gangguan memori progresif dan tidak membentuk triad gait disturbance, dementia, dan urinary incontinence.",
    4: "Frontotemporal dementia lebih menonjolkan perubahan kepribadian, disinhibisi, atau perilaku berulang.",
    5: "Vascular dementia memerlukan petunjuk penyakit serebrovaskular dan sering menunjukkan penurunan bertahap, yang tidak disebutkan pada kasus.",
  },
  "2016-082": {
    1: "Vascular dementia berkaitan dengan kerusakan pembuluh darah otak dan pencegahan stroke berulang, bukan penyakit yang umumnya sembuh melalui operasi hematoma.",
    2: "Creutzfeldt-Jakob disease berkembang sangat cepat dan belum memiliki terapi kuratif berupa operasi.",
    3: "Frontotemporal dementia adalah penyakit neurodegeneratif dan penanganannya berfokus pada gejala serta dukungan kehidupan.",
    4: "Lewy body dementia tidak disembuhkan melalui operasi dan biasanya ditangani dengan pengaturan gejala kognitif, psikiatrik, dan motorik.",
  },
  "2016-084": {
    1: "Tidak ada informasi tentang kurang tidur, dan perubahan emosi mendadak tanpa pemicu lebih langsung menunjukkan gangguan kontrol emosi.",
    2: "Progres demensia tidak biasanya dinilai dari satu episode menangis mendadak yang segera berubah setelah respons empatik.",
    4: "Panas dapat memengaruhi kondisi fisik, tetapi bukan penjelasan khas untuk tangisan mendadak tanpa alasan jelas.",
    5: "E dapat kembali tersenyum ketika diterima staf, sehingga tidak ada dasar bahwa tangisannya merupakan kemarahan kepada petugas.",
  },
  "2016-085": {
    1: "Minsei-iin dapat menerima konsultasi dan menghubungkan layanan, tetapi bukan pelaksana profesional pengelolaan uang sehari-hari.",
    2: "Home helper membantu aktivitas rumah tangga dan perawatan tubuh, tetapi tidak berwenang mengelola pembayaran sewa pengguna.",
    3: "Visiting nurse berfokus pada observasi kesehatan, tindakan keperawatan, dan dukungan medis di rumah.",
    5: "Care worker day service mendukung pengguna selama layanan siang dan bukan pihak utama untuk mengelola transaksi keuangan di rumah.",
  },
  "2016-087": {
    1: "Full participation and equality merupakan tema International Year of Disabled Persons 1981, bukan konsep baru dari konvensi tersebut.",
    2: "Normalization telah berkembang sejak pertengahan abad ke-20, jauh sebelum Convention on the Rights of Persons with Disabilities.",
    3: "Pencegahan disabilitas adalah isu kesehatan dan kebijakan, tetapi bukan konsep hak yang khas diperkenalkan dalam konvensi.",
    4: "Inclusive society adalah tujuan yang luas, sedangkan konsep operasional penting dalam konvensi adalah reasonable accommodation.",
  },
  "2016-088": {
    1: "Arteriosclerosis obliterans memerlukan pengelolaan sirkulasi dan latihan berjalan; short leg brace bukan alat utama untuk penyumbatan arteri.",
    3: "Knee osteoarthritis terutama membutuhkan pengurangan beban dan stabilisasi lutut, bukan koreksi foot drop pada pergelangan kaki.",
    4: "Parkinson ditangani untuk rigidity, tremor, dan gangguan langkah; alat pada gambar lebih spesifik untuk mempertahankan dorsiflexion.",
    5: "Amputasi tungkai bawah membutuhkan prosthesis untuk mengganti anggota gerak, bukan short leg orthosis pada kaki yang masih ada.",
  },
  "2016-090": {
    2: "Down syndrome lebih sering disertai hypotonia atau tonus otot rendah, bukan peningkatan ketegangan otot.",
    3: "Higher brain dysfunction umumnya muncul akibat cedera atau penyakit otak yang didapat, bukan ciri penyerta utama Down syndrome.",
    4: "Hemiplegia menunjukkan kerusakan motorik satu sisi dan bukan komplikasi yang paling sering pada Down syndrome.",
    5: "Gangguan ginjal dapat terjadi pada berbagai kondisi, tetapi tidak sesering masalah pendengaran pada Down syndrome.",
  },
  "2016-092": {
    1: "Ulcerative colitis menyerang kolon dan terutama menyebabkan diare berdarah serta nyeri perut, bukan kelemahan otot menelan.",
    2: "Malignant rheumatoid arthritis dapat merusak sendi dan organ melalui vasculitis, tetapi dysphagia bukan manifestasi paling khas pada pilihan ini.",
    4: "Crohn disease menyebabkan inflamasi saluran cerna dengan nyeri perut dan diare, bukan gangguan neuron motorik penelan.",
    5: "Spinal stenosis terutama menyebabkan nyeri, baal, dan kelemahan ekstremitas sesuai lokasi penekanan, bukan dysphagia progresif.",
  },
  "2016-093": {
    2: "Spinocerebellar degeneration terutama menghasilkan ataxia, langkah melebar, dan gangguan koordinasi.",
    3: "Duchenne muscular dystrophy menimbulkan kelemahan otot progresif dan Gowers sign, bukan freezing gait.",
    4: "Cerebral palsy dapat menyebabkan spastic atau involuntary gait sesuai tipenya, tetapi bukan sukumi-ashi yang khas Parkinson.",
    5: "Spinal cord injury menyebabkan kelumpuhan dan gangguan sensorik di bawah tingkat cedera, bukan kesulitan memulai langkah khas basal ganglia.",
  },
  "2016-096": {
    2: "同行援護 ditujukan bagi orang dengan gangguan penglihatan yang membutuhkan informasi visual dan pendampingan saat bergerak.",
    3: "生活介護 menyediakan perawatan dan aktivitas pada siang hari, bukan pendampingan khusus selama perjalanan ke rumah sakit.",
    4: "療養介護 ditujukan bagi orang yang secara terus-menerus membutuhkan medical care dan perawatan di fasilitas.",
    5: "自立訓練 berfokus meningkatkan kemampuan hidup mandiri, bukan mengatasi risiko perilaku saat aktivitas keluar rumah.",
  },
  "2016-097": {
    1: "Regression adalah kembali ke pola perilaku tahap perkembangan yang lebih awal, bukan kumpulan insomnia dan hyperarousal setelah bencana.",
    2: "Disorientation berarti kebingungan terhadap waktu, tempat, atau orang dan tidak menjelaskan hubungan gejala dengan trauma.",
    3: "Frustration adalah ketegangan karena tujuan terhalang, tetapi tidak mencakup reaksi trauma berulang dan gangguan tidur.",
    4: "Alzheimer berkembang akibat proses neurodegeneratif, bukan muncul mendadak setelah pengalaman bencana yang mengancam.",
  },
  "2016-100": {
    1: "Belanja memerlukan perencanaan, penggunaan uang, dan mobilitas di masyarakat sehingga termasuk IADL.",
    2: "Memasak adalah aktivitas kompleks yang membutuhkan perencanaan dan urutan kerja sehingga termasuk IADL.",
    3: "Mencuci pakaian termasuk pengelolaan rumah tangga dan diklasifikasikan sebagai IADL.",
    4: "Menggunakan transportasi membutuhkan orientasi dan pengelolaan perjalanan sehingga termasuk IADL.",
  },
  "2016-102": {
    1: "Protein menghasilkan sekitar 4 kcal per gram, lebih rendah daripada lemak.",
    2: "Karbohidrat menghasilkan sekitar 4 kcal per gram, sedangkan lemak menghasilkan sekitar 9 kcal.",
    4: "Vitamin mengatur berbagai fungsi tubuh tetapi tidak menghasilkan energi.",
    5: "Mineral diperlukan untuk struktur dan regulasi tubuh, tetapi tidak memiliki nilai kalori.",
  },
  "2016-106": {
    2: "Stress incontinence terjadi saat tekanan perut meningkat karena batuk, bersin, tertawa, atau mengangkat beban.",
    3: "Overflow incontinence terjadi karena retensi membuat kandung kemih terlalu penuh lalu urine menetes.",
    4: "Reflex incontinence terjadi akibat gangguan neurologis sehingga berkemih muncul tanpa kontrol dan sensasi dorongan normal.",
    5: "Complete incontinence berarti urine terus keluar karena fungsi penyimpanan kandung kemih hilang, bukan hanya tidak sempat mencapai toilet.",
  },
  "2016-107": {
    1: "Vasopressin meningkatkan reabsorpsi air di ginjal dan membantu mengurangi produksi urine.",
    2: "Estrogen berperan dalam fungsi reproduksi dan karakteristik seksual perempuan, bukan sebagai pengatur utama tidur.",
    4: "Insulin menurunkan glukosa darah dengan membantu sel menggunakan dan menyimpan glukosa.",
    5: "Cortisol berperan dalam respons stres dan metabolisme; kadarnya justru mengikuti pola harian yang berbeda dari melatonin.",
  },
  "2016-108": {
    2: "Polisi dihubungi untuk kejadian kriminal atau kondisi kematian yang tidak wajar, bukan perubahan yang telah diperkirakan dalam home end-of-life care.",
    3: "Ambulans tidak menjadi kontak pertama ketika keluarga dan dokter telah menyepakati perawatan akhir hayat di rumah, kecuali ada instruksi atau keadaan lain.",
    4: "Care manager mengoordinasikan layanan, tetapi tidak dapat memberi keputusan medis saat kondisi H berubah akut.",
    5: "Service provider supervisor mengatur home-help service, bukan menilai dan mengarahkan kondisi terminal secara medis.",
  },
  "2016-109": {
    1: "重度訪問介護 adalah dukungan luas di rumah dan saat keluar bagi orang dengan disabilitas sangat berat, bukan program aktivitas siang di fasilitas.",
    2: "就労移行支援 ditujukan untuk persiapan memasuki pekerjaan umum, sedangkan J tidak memiliki tujuan kerja tersebut.",
    3: "居宅介護 memberikan bantuan tubuh dan rumah tangga di tempat tinggal, bukan kegiatan kreatif atau produktif di fasilitas.",
    4: "就労継続支援A型 melibatkan hubungan kerja dan upah, sedangkan J ingin beraktivitas santai tanpa tujuan memperoleh penghasilan.",
  },
  "2016-110": {
    2: "Unilateral spatial neglect membuat seseorang tidak menyadari benda atau ruang pada satu sisi, bukan bingung menyusun urutan pekerjaan.",
    3: "Dysarthria adalah kesulitan mengartikulasikan ucapan akibat gangguan kontrol otot bicara.",
    4: "Intellectual disability muncul pada masa perkembangan dan tidak sesuai dengan gangguan baru setelah stroke.",
    5: "Memory impairment memengaruhi penyimpanan atau pemanggilan informasi, sedangkan kasus menekankan perencanaan dan pelaksanaan langkah.",
  },
  "2016-112": {
    1: "Kursi roda manual biasa tidak menyediakan penyesuaian sudut yang cukup untuk mengendalikan postur dan gerakan involunter.",
    2: "Kursi roda elektrik membantu mobilitas mandiri, tetapi tidak otomatis memberi dukungan postural yang dibutuhkan K.",
    3: "Kursi roda penggerak satu tangan ditujukan bagi pengguna yang hanya dapat mendorong dengan satu sisi, bukan untuk athetosis.",
    4: "Kursi roda manual lift mengubah ketinggian duduk, tetapi tidak menjadi solusi utama untuk stabilisasi batang tubuh dan perubahan posisi.",
  },
  "2016-113": {
    1: "Mobility support membantu anak bepergian, tetapi bukan tempat beraktivitas dan berinteraksi selama libur sekolah.",
    2: "Welfare-type residential facility adalah layanan tempat tinggal bagi anak dengan disabilitas, bukan kegiatan siang sementara saat liburan.",
    3: "Nursery and school visiting support mengirim tenaga profesional ke tempat anak beraktivitas untuk membantu adaptasi, bukan menyediakan program liburan.",
    5: "Medical-type residential facility ditujukan bagi anak yang membutuhkan perawatan medis dan tinggal di fasilitas.",
  },
  "2016-115": {
    2: "Assisted living house adalah tempat tinggal dengan dukungan bagi lansia yang sulit hidup sendiri, bukan tempat kunjungan santai bersama keluarga.",
    3: "Community activity support center terutama menyediakan aktivitas sosial bagi penyandang disabilitas, bukan layanan khusus demensia bersama keluarga.",
    4: "Day rehabilitation berfokus pada rehabilitasi fungsi dan biasanya diikuti pengguna sebagai layanan formal, bukan ruang informal yang dapat dihadiri anak bersama M.",
    5: "Continuous employment support type B adalah layanan aktivitas kerja bagi penyandang disabilitas dan tidak sesuai kebutuhan sosialisasi M.",
  },
  "2016-118": {
    1: "Air hangat dapat membersihkan kotoran secara fisik, tetapi tidak cukup menonaktifkan Norovirus pada muntahan.",
    2: "Ethanol efektif untuk banyak mikroorganisme, tetapi efektivitasnya terhadap Norovirus terbatas.",
    3: "Benzalkonium chloride bukan disinfektan utama untuk kontaminasi muntahan yang dicurigai mengandung Norovirus.",
    5: "Chlorhexidine digunakan terutama sebagai antiseptik kulit dan tidak efektif sebagai pilihan utama untuk Norovirus di lingkungan.",
  },
  "2018-047": {
    1: "Bagian A bukan area kaki yang menjadi fokus utama observasi pada diabetes. Risiko luka sulit sembuh dan nekrosis paling perlu diwaspadai pada ekstremitas bawah.",
    2: "Bagian B bukan lokasi yang paling prioritas dibanding kaki. Gangguan sirkulasi perifer dan neuropati diabetes membuat luka pada kaki lebih mudah terlewat dan memburuk.",
    3: "Bagian C bukan jawaban utama. Saat mandi, pemeriksaan khusus perlu diarahkan ke kaki, termasuk perubahan warna, luka, lecet, dan tanda infeksi.",
    4: "Bagian D bukan lokasi yang paling perlu diprioritaskan. Kaki memiliki risiko lebih tinggi mengalami luka yang tidak terasa akibat neuropati dan aliran darah perifer yang buruk.",
    5: "Bagian E menunjukkan area kaki. Pada diabetes, kaki harus diamati teliti karena luka kecil dapat sulit sembuh, terinfeksi, dan berkembang menjadi nekrosis.",
  },
  "2018-115": {
    1: "Rank A1 menggambarkan lansia yang sebagian besar mandiri di dalam rumah dan cukup sering keluar dengan bantuan. Kondisi Bさん lebih berat karena kehidupan siangnya terutama berlangsung di tempat tidur.",
    2: "Rank A2 masih termasuk kategori housebound yang aktivitas dasarnya di dalam rumah relatif mandiri. Bさん membutuhkan bantuan dalam kehidupan di rumah sehingga lebih sesuai dengan kategori B.",
    3: "Rank B1 tepat karena Bさん banyak hidup di tempat tidur, tetapi masih dapat berpindah sendiri dari tempat tidur ke kursi roda dan melakukan makan serta eliminasi di luar tempat tidur.",
    4: "Rank B2 lebih berat karena perpindahan dari tempat tidur ke kursi roda memerlukan bantuan. Bさん masih dapat melakukan transfer tersebut sendiri.",
    5: "Rank C1 digunakan ketika kehidupan berlangsung hampir seluruhnya di tempat tidur, walaupun orang tersebut masih dapat membalikkan badan. Bさん masih dapat berpindah ke kursi roda sehingga belum termasuk kategori C.",
  },
  "2018-121": {
    1: "Bagian A berada pada area dengan sensasi yang masih dipertahankan pada fungsi residual sampai segmen servikal C6, sehingga dapat digunakan untuk mengecek suhu air.",
    2: "Bagian B berada di bawah area sensasi yang dapat diandalkan pada cedera C6. Suhu air tidak boleh dinilai hanya dari bagian ini.",
    3: "Bagian C berada lebih bawah dari tingkat cedera. Sensasi suhu dapat terganggu sehingga berisiko terjadi luka bakar tanpa disadari.",
    4: "Bagian D termasuk area di bawah tingkat fungsi residual C6. Respons terhadap panas atau dingin tidak cukup andal untuk memeriksa suhu air.",
    5: "Bagian E berada jauh di bawah tingkat cedera servikal. Sensasi suhu dapat hilang atau menurun, sehingga bukan lokasi yang tepat untuk mengecek suhu.",
  },
  "2017-038": {
    1: "Membuka jendela A saja hanya menyediakan satu bukaan, sehingga jalur masuk dan keluar udara belum terbentuk dengan baik.",
    2: "Membuka B dan C tidak menghasilkan aliran silang yang paling efektif karena posisi keduanya tidak membentuk jalur udara lurus melintasi ruangan.",
    3: "Membuka jendela E saja tetap hanya menggunakan satu bukaan dan tidak cukup untuk menciptakan pertukaran udara yang efektif.",
    4: "Membuka A dan D menciptakan jalur masuk dan keluar udara dari sisi yang berbeda, sehingga ventilasi silang dapat berlangsung dengan baik.",
    5: "Kombinasi A dan E tidak membentuk jalur aliran udara sebaik A dan D, sehingga pertukaran udara di dalam ruangan kurang efektif.",
  },
  "2017-056": {
    1: "8万円 terlalu kecil karena pengeluaran konsumsi tidak ikut dikurangkan dalam perhitungan disposable income.",
    2: "Disposable income dihitung dari pendapatan riil 12万円 dikurangi pengeluaran non-konsumsi 2万円, sehingga hasilnya 10万円.",
    3: "12万円 adalah jumlah pendapatan riil sebelum pajak dan premi asuransi sosial dikurangkan, bukan disposable income.",
    4: "14万円 lebih besar daripada pendapatan riil dan tidak mungkin menjadi hasil setelah pengeluaran non-konsumsi dikurangkan.",
    5: "16万円 juga melebihi pendapatan riil, sehingga tidak sesuai dengan rumus 可処分所得 = 実収入 - 非消費支出.",
  },
  "2017-057": {
    1: "Kombinasi ini salah karena A bukan tempat sup dan D bukan tempat main dish pada tata letak dasar 一汁三菜.",
    2: "Kombinasi ini menempatkan main dish dan sup pada posisi yang tidak sesuai dengan susunan washoku untuk orang bertangan kanan.",
    3: "Pilihan ini salah karena A bukan posisi main dish dan D seharusnya menjadi posisi sup.",
    4: "Kombinasi ini menukar posisi main dish dan side dish, sehingga tidak sesuai dengan susunan dasar 一汁三菜.",
    5: "Pilihan ini tepat: A dan C adalah side dish, B adalah main dish, dan D adalah sup sesuai tata letak washoku dasar.",
  },
  "2017-061": {
    1: "Mengumpulkan lebih banyak informasi hanyalah salah satu langkah assessment. Tujuan akhirnya bukan jumlah informasi, tetapi memahami kebutuhan pengguna.",
    2: "Peningkatan keterampilan care worker penting untuk mutu layanan, tetapi bukan tujuan utama assessment terhadap seorang pengguna.",
    3: "Assessment bertujuan memperjelas 生活課題 atau masalah kehidupan pengguna berdasarkan informasi yang dikumpulkan dan dianalisis.",
    4: "Mengelompokkan informasi memakai perspektif ICF adalah metode analisis yang berguna, tetapi bukan tujuan akhir assessment.",
    5: "Berfokus hanya pada satu situasi membuat pemahaman terlalu sempit. Assessment harus melihat kehidupan pengguna secara menyeluruh.",
  },
  "2017-064": {
    1: "Kebutuhan hidup secara keseluruhan merupakan bahan pengkajian, bukan isi P yang harus berupa rencana tindakan berikutnya.",
    2: "Hal yang diputuskan oleh介護福祉職 termasuk Assessment (A), yaitu penilaian profesional terhadap informasi yang diperoleh.",
    3: "Reaksi pengguna setelah pelaksanaan dicatat sebagai informasi subjektif atau objektif, bukan sebagai Plan (P).",
    4: "Hal yang diamati oleh介護福祉職 merupakan data Objective (O).",
    5: "Rencana perawatan yang akan dilakukan selanjutnya merupakan Plan (P) dalam pencatatan SOAP.",
  },
  "2017-065": {
    1: "Informed consent adalah persetujuan setelah menerima penjelasan; proses ini sudah dilakukan saat keluarga menyetujui rencana.",
    2: "Screening adalah penyaringan atau pemilihan berdasarkan kriteria tertentu, bukan forum penyamaan pemahaman.",
    3: "Monitoring berarti memantau kondisi dan pelaksanaan layanan secara berkelanjutan.",
    4: "Conference mempertemukan pihak terkait untuk menyamakan pemahaman dan membahas dukungan yang akan diberikan.",
    5: "Intake adalah wawancara atau penerimaan awal ketika pengguna pertama kali mengakses layanan.",
  },
  "2017-067": {
    1: "Menghentikan latihan berpindah justru mengurangi kesempatan Fさん mempertahankan dan meningkatkan kemandiriannya.",
    2: "Mampu melakukan eliminasi di toilet selaras dengan kebutuhan Fさん dan dapat dijadikan sasaran perawatan yang konkret.",
    3: "Menghilangkan hemiplegia bukan sasaran jangka pendek yang realistis karena介護計画 berfokus pada fungsi dan kehidupan sehari-hari.",
    4: "Kembali menggunakan popok bertentangan dengan keinginan Fさん untuk buang air di toilet.",
    5: "Segera pulang ke rumah terlalu luas dan belum menunjukkan tindakan atau kemampuan spesifik yang perlu dicapai.",
  },
  "2017-068": {
    1: "Generativity merupakan tugas perkembangan utama masa dewasa pertengahan.",
    2: "Basic trust berkembang terutama pada masa bayi melalui hubungan yang aman dengan pengasuh.",
    3: "Pembentukan identity merupakan tugas perkembangan utama masa remaja menurut Erikson.",
    4: "Initiative berkembang pada masa kanak-kanak awal ketika anak mulai aktif merencanakan dan mencoba kegiatan.",
    5: "Intimacy menjadi tugas utama masa dewasa muda setelah identitas diri terbentuk.",
  },
  "2017-073": {
    1: "Hipotiroidisme memperlambat metabolisme dan dapat menyebabkan edema, termasuk myxedema.",
    2: "Hipotiroidisme lebih sering menyebabkan konstipasi; diare lebih sesuai dengan peningkatan aktivitas metabolik.",
    3: "Palpitasi lebih khas pada hipertiroidisme karena denyut jantung meningkat.",
    4: "Mudah tersinggung lebih sering muncul pada hipertiroidisme akibat aktivitas sistem saraf yang meningkat.",
    5: "Tremor tangan merupakan tanda khas hipertiroidisme, bukan hipotiroidisme.",
  },
  "2017-074": {
    1: "Penyakit Meniere menimbulkan vertigo berputar disertai gangguan pendengaran atau tinnitus, bukan sekadar rasa melayang saat berdiri.",
    2: "Benign paroxysmal positional vertigo menimbulkan sensasi berputar yang dipicu perubahan posisi kepala.",
    3: "Hipotensi dapat menyebabkan pusing atau hampir pingsan, tetapi tinnitus bukan gejala khas yang menyertainya.",
    4: "Aritmia lebih sering menimbulkan palpitasi, lemas, atau sinkop; sakit kepala bukan ciri penentunya.",
    5: "Infark serebral dapat mengenai sistem keseimbangan dan menimbulkan vertigo, biasanya bersama tanda neurologis lain.",
  },
  "2017-078": {
    1: "Depresi sering menunjukkan variasi harian dengan keluhan lebih berat pada pagi hari, sehingga pola memburuk pada malam hari kurang khas.",
    2: "Pada pseudodementia, pasien biasanya menyadari dan banyak mengeluhkan penurunan kognitifnya.",
    3: "Keluhan daya ingat biasanya menonjol; bukan penurunan penilaian yang selalu lebih berat daripada gangguan memori.",
    4: "Pseudodementia akibat depresi dapat muncul dan memburuk relatif cepat dibandingkan demensia degeneratif.",
    5: "Depresi sering menurunkan nafsu makan, sehingga nafsu makan yang tetap baik bukan ciri yang paling sesuai.",
  },
  "2017-079": {
    1: "Langkah kecil menyeret lebih khas pada penyakit Parkinson daripada Alzheimer tahap ringan.",
    2: "Gangguan menelan biasanya muncul pada tahap demensia yang lebih lanjut.",
    3: "Inkontinensia urine umumnya bukan gejala awal Alzheimer dan lebih sering muncul setelah penyakit berkembang.",
    4: "Kesulitan memasak dapat muncul pada tahap ringan karena gangguan memori, urutan kerja, penilaian, dan fungsi eksekutif.",
    5: "Kesulitan mandi sendiri umumnya menandakan penurunan aktivitas dasar sehari-hari yang lebih lanjut.",
  },
  "2017-090": {
    1: "Fungsi intelektual pada ALS umumnya relatif dipertahankan meskipun kemampuan motorik terus menurun.",
    2: "Kelemahan otot pernapasan dapat menyebabkan gangguan ventilasi dan merupakan komplikasi penting ALS.",
    3: "Gerakan bola mata biasanya relatif dipertahankan sampai tahap lanjut.",
    4: "Fungsi kandung kemih dan usus umumnya relatif dipertahankan karena ALS terutama menyerang neuron motorik.",
    5: "Fungsi sensorik biasanya tetap baik karena ALS bukan penyakit utama saraf sensorik.",
  },
  "2017-091": {
    1: "Pada tahap shock, seseorang belum mampu memahami atau menerima kenyataan kecacatan yang terjadi.",
    2: "Reaksi depresi biasanya muncul setelah individu mulai menyadari kehilangan dan dampak kecacatannya.",
    3: "Menyadari pentingnya usaha sendiri menunjukkan proses adaptasi yang lebih lanjut.",
    4: "Mengarahkan emosi kepada orang lain lebih dekat dengan tahap kebingungan, penolakan, atau kemarahan.",
    5: "Menerima kecacatan sebagai bagian dari diri merupakan tahap penerimaan, bukan tahap shock.",
  },
  "2017-095": {
    1: "Pelatihan suction memang penting, tetapi tidak langsung memberi waktu istirahat kepada ibu yang sudah kelelahan karena perawatan siang dan malam.",
    2: "Tunjangan disabilitas dapat membantu secara finansial, tetapi masalah utama kasus ini adalah beban perawatan dan kurang tidur.",
    3: "Menyarankan berhenti bekerja dapat memperburuk kondisi sosial-ekonomi dan bukan solusi pertama untuk mengurangi beban.",
    4: "Mengganti makanan menjadi cair tidak otomatis sesuai kondisi anak dan tidak menyelesaikan kebutuhan suction pada malam hari.",
    5: "Respite care memberi perawatan sementara sehingga ibu memperoleh waktu tidur, istirahat, dan pemulihan.",
  },
  "2017-096": {
    1: "Medulla oblongata mengatur fungsi vital seperti pernapasan, sirkulasi, dan refleks menelan.",
    2: "Hippocampus berperan penting dalam pembentukan dan konsolidasi memori baru.",
    3: "Thalamus terutama menjadi pusat relay informasi sensorik menuju korteks serebral.",
    4: "Kelenjar pineal menghasilkan melatonin dan berperan dalam pengaturan ritme sirkadian.",
    5: "Cerebellum terutama mengatur koordinasi gerak, keseimbangan, dan ketepatan gerakan.",
  },
  "2017-097": {
    1: "Relaksasi otot bronkus dan pelebaran jalan napas merupakan respons sistem saraf simpatis.",
    2: "Peningkatan glukosa darah mendukung respons fight-or-flight dan merupakan efek simpatis.",
    3: "Sistem parasimpatis meningkatkan sekresi dan gerakan saluran cerna sehingga pencernaan berlangsung aktif.",
    4: "Peningkatan denyut jantung merupakan efek simpatis; parasimpatis justru menurunkannya.",
    5: "Pelebaran pupil merupakan respons simpatis, sedangkan parasimpatis menyebabkan konstriksi pupil.",
  },
  "2017-099": {
    1: "Quadriceps femoris mempertahankan ekstensi lutut dan membantu tubuh tetap tegak melawan gravitasi.",
    2: "Sternocleidomastoid terutama memutar dan menekuk kepala.",
    3: "Trapezius terutama menggerakkan skapula serta membantu posisi leher dan bahu.",
    4: "Deltoid terutama melakukan abduksi lengan pada sendi bahu.",
    5: "Pectoralis major terutama melakukan adduksi, fleksi, dan rotasi internal lengan.",
  },
  "2017-101": {
    1: "600 kcal jauh di bawah kebutuhan basal 980 kcal sehingga tidak sesuai hasil perhitungan.",
    2: "900 kcal masih lebih rendah daripada kebutuhan basal setelah dikalikan faktor aktivitas dan stres.",
    3: "Perhitungannya adalah 980 × 1,2 × 1,0 = 1.176 kcal, lalu dibulatkan ke pilihan terdekat yaitu 1.200 kcal.",
    4: "1.500 kcal lebih tinggi daripada hasil perhitungan 1.176 kcal.",
    5: "1.800 kcal jauh melebihi hasil kebutuhan energi berdasarkan faktor yang diberikan.",
  },
  "2017-102": {
    1: "Fase anticipatory mencakup mengenali makanan, membangkitkan selera, dan mempersiapkan diri untuk makan.",
    2: "Fase preparatory mencakup memasukkan makanan, mengunyah, dan membentuk bolus.",
    3: "Fase oral memindahkan bolus dengan lidah dari rongga mulut menuju faring.",
    4: "Fase pharyngeal melindungi jalan napas dan meneruskan bolus dari faring ke esofagus.",
    5: "Fase esophageal membawa bolus ke lambung melalui gerakan peristaltik.",
  },
  "2017-108": {
    1: "Dasar hukum介護福祉士 melakukan tindakan seperti suction dahak adalah Social Worker and Care Worker Act setelah memenuhi pelatihan dan ketentuan.",
    2: "Social Welfare Act mengatur kerangka umum kesejahteraan sosial, bukan kewenangan khusus suction bagi介護福祉士.",
    3: "Long-Term Care Insurance Act mengatur sistem asuransi dan layanan介護, bukan dasar langsung tindakan suction.",
    4: "Medical Practitioners Act mengatur praktik kedokteran oleh dokter dan bukan dasar kewenangan介護福祉士.",
    5: "Public Health Nurses, Midwives and Nurses Act mengatur profesi keperawatan, bukan dasar khusus介護福祉士 melakukan suction.",
  },
  "2017-112": {
    1: "Memasukkan kembali selang merupakan tindakan medis dan berisiko salah posisi sehingga tidak boleh dilakukan介護福祉職.",
    2: "Mencabut selang tanpa instruksi tenaga medis juga bukan keputusan yang boleh dilakukan介護福祉職.",
    3: "Memasukkan udara dan mendengarkan bunyi bukan metode konfirmasi posisi yang dapat diandalkan serta bukan tindakan yang tepat bagi介護福祉職.",
    4: "Menyuntikkan cairan ketika selang bergeser dapat menyebabkan cairan masuk ke jalan napas.",
    5: "Jika selang keluar 10 cm, pemberian harus dihentikan dan kondisi segera dilaporkan kepada perawat.",
  },
  "2017-114": {
    1: "Overflow incontinence terjadi ketika kandung kemih terlalu penuh akibat retensi lalu urine menetes terus.",
    2: "Stress incontinence dipicu peningkatan tekanan perut seperti batuk, bersin, atau mengangkat beban.",
    3: "Reflex incontinence terjadi akibat gangguan neurologis sehingga berkemih berlangsung tanpa kontrol atau dorongan normal.",
    4: "Urge incontinence ditandai dorongan berkemih yang sangat kuat dan mendadak sehingga tidak sempat mencapai toilet.",
    5: "Kesulitan bergerak dan membuka pakaian akibat hemiplegia membuat pasien terlambat ke toilet, sehingga termasuk functional incontinence.",
  },
  "2017-115": {
    1: "Day service hanya menyediakan layanan kunjungan pada siang hari dan tidak mencakup kunjungan rumah serta menginap dalam satu layanan.",
    2: "Short-term medical care menyediakan masa tinggal sementara dengan dukungan medis, tetapi tidak menggabungkan day service dan home visit.",
    3: "Small-scale multifunctional home care menggabungkan layanan datang, kunjungan rumah, dan menginap secara fleksibel.",
    4: "Community-based specified facility adalah layanan bagi penghuni fasilitas dan bukan kombinasi layanan berbasis rumah.",
    5: "Community-based nursing home adalah fasilitas tempat tinggal jangka panjang, bukan paket day, visit, dan short stay.",
  },
  "2017-118": {
    1: "Mengatakan perusahaan sudah tutup hanya mengoreksi fakta dan dapat meningkatkan kebingungan atau penolakan.",
    2: "Menyuruh tidur tidak menanggapi kecemasan dan rasa tanggung jawab yang sedang dialami.",
    3: "Mengatakan tidak akan dimarahi belum menerima peran kerja yang dianggap nyata oleh pengguna.",
    4: "Membicarakan hari kerja menerima dunia dan identitas pengguna, lalu membantu mengalihkan kecemasannya dengan tenang.",
    5: "Membicarakan anak yang tidak dikenali tidak berkaitan dengan kecemasan tentang pekerjaan dan dapat menambah kebingungan.",
  },
  "2017-120": {
    1: "Merebahkan sandaran kursi roda membantu mengembalikan aliran darah ke otak saat terjadi hipotensi ortostatik.",
    2: "Mendinginkan kepala tidak mengatasi penurunan tekanan darah akibat perubahan posisi.",
    3: "Mengukur suhu dapat dilakukan bila dicurigai demam, tetapi bukan prioritas pada gejala khas hipotensi ortostatik.",
    4: "Merapikan pakaian tidak memperbaiki perfusi otak yang menurun.",
    5: "Memindahkan ke tempat tidur dapat dipertimbangkan setelah kondisi stabil, tetapi tindakan segera yang paling sederhana adalah merebahkan sandaran.",
  },
  "2017-121": {
    1: "同行援護 ditujukan terutama bagi orang dengan gangguan penglihatan yang memerlukan pendampingan mobilitas.",
    2: "行動援護 ditujukan bagi orang dengan disabilitas intelektual atau mental yang memiliki kesulitan perilaku berat.",
    3: "重度訪問介護 menyediakan dukungan komprehensif di rumah dan saat keluar bagi orang dengan disabilitas fisik berat.",
    4: "Pelatihan kemandirian bertujuan meningkatkan kemampuan hidup, tetapi bukan layanan pendampingan mobilitas berkelanjutan yang dibutuhkan kasus ini.",
    5: "Sistem perwalian dewasa membantu keputusan hukum dan pengelolaan hak, bukan mobilitas sehari-hari.",
  },
  "2017-123": {
    1: "Employment transition support memberi pelatihan dan pengalaman kerja untuk menuju pekerjaan umum, pada prinsipnya dengan batas penggunaan sekitar dua tahun.",
    2: "Independent living training melatih aktivitas hidup sehari-hari dan adaptasi sosial, bukan persiapan khusus menuju pekerjaan umum.",
    3: "Continuous employment support type A menyediakan pekerjaan dengan kontrak kerja bagi orang yang sulit masuk pasar kerja umum.",
    4: "Continuous employment support type B menyediakan kesempatan kerja tanpa kontrak kerja dan berfokus pada aktivitas produktif berkelanjutan.",
    5: "Community transition support membantu orang berpindah dari rumah sakit atau fasilitas menuju kehidupan di masyarakat.",
  },
  "2017-110": {
    1: "Posisi A berada di rongga hidung sebelum mencapai faring, sehingga masih termasuk batas area suction yang boleh dilakukan oleh介護福祉士.",
    2: "Posisi B sudah mencapai area faring.介護福祉士 tidak boleh memasukkan suction tube sedalam ini.",
    3: "Posisi C berada lebih dalam daripada batas rongga hidung dan termasuk area yang tidak boleh dijangkau oleh介護福祉士.",
    4: "Posisi D terlalu dalam dan meningkatkan risiko cedera jalan napas, sehingga berada di luar kewenangan suction介護福祉士.",
    5: "Posisi E adalah area paling dalam pada gambar dan jelas melewati batas sebelum faring yang diperbolehkan.",
  },
};

if (
  !Number.isInteger(year) ||
  !Number.isInteger(from) ||
  !Number.isInteger(to) ||
  from < 1 ||
  to > 125 ||
  from > to
) {
  throw new Error(
    "Usage: node scripts/upgrade-kaigo-explanations.mjs <year> <from> <to>",
  );
}

function stripHtml(html) {
  return html
    .replace(/<rt>[\s\S]*?<\/rt>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeParagraph(paragraph) {
  const content = paragraph
    .replace(/^<p(?:\s+class="[^"]*")?>/i, "")
    .replace(/<\/p>$/i, "")
    .trim();
  const bilingual = content.match(
    /^<strong>日本語：<\/strong>([\s\S]*?)<br\s*\/?><strong>Indonesia:<\/strong>\s*([\s\S]*)$/i,
  );

  if (bilingual) {
    return `<p><span class="kaigo-id-jp">${bilingual[1].trim()}</span><br />${bilingual[2].trim()}</p>`;
  }

  return `<p>${content}</p>`;
}

function section(title, paragraphs, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${paragraphs.join("\n    ")}
  </section>`;
}

function choiceHeading(question, choiceId) {
  const choice = question.choices.find((item) => String(item.id) === String(choiceId));
  if (!choice) {
    throw new Error(`${question.id}: choice ${choiceId} was not found`);
  }

  return `Pilihan ${choice.label}. ${stripHtml(choice.html)}`;
}

function upgradeBilingual(question, paragraphs) {
  const overview = [];
  const choices = new Map();
  const conclusion = [];

  for (const paragraph of paragraphs) {
    const classMatch = paragraph.match(/^<p\s+class="([^"]*)">/i);
    const className = classMatch?.[1] ?? "";
    const choiceMatch = paragraph.match(
      /<strong>日本語：<\/strong>\s*(\d+)[．.]\s*/i,
    );

    if (className.includes("kaigo-id-choice") && choiceMatch) {
      choices.set(choiceMatch[1], normalizeParagraph(paragraph));
    } else if (className.includes("kaigo-id-point")) {
      conclusion.push(normalizeParagraph(paragraph));
    } else {
      overview.push(normalizeParagraph(paragraph));
    }
  }

  return buildSections(question, overview, choices, conclusion);
}

function upgradeIndonesian(question, paragraphs) {
  const overview = [];
  const choices = new Map();
  const conclusion = [];

  for (const paragraph of paragraphs) {
    const normalized = normalizeParagraph(paragraph);
    const text = stripHtml(paragraph);
    const choiceMatch = text.match(
      /^(?:Opsi|Pilihan)\s+([\d,\s]+(?:(?:dan|sampai)\s+\d+)?)\s+(?:(?:benar|salah|kurang tepat)\s*)?(?:[.:]\s*)?(.*)$/i,
    );

    if (choiceMatch) {
      const choiceIds = expandChoiceIds(choiceMatch[1]);
      for (const choiceId of choiceIds) {
        choices.set(choiceId, `<p>${choiceMatch[2].trim()}</p>`);
      }
    } else if (/^Intinya:/i.test(text)) {
      conclusion.push(`<p>${text.replace(/^Intinya:\s*/i, "").trim()}</p>`);
    } else {
      overview.push(normalized);
    }
  }

  const correctChoiceId = String(question.correctChoiceId);
  if (!choices.has(correctChoiceId)) {
    const answerHeadingIndex = overview.findIndex((paragraph) =>
      /^<p><strong>Jawaban benar:/i.test(paragraph),
    );
    const explanationParagraphs = overview.filter(
      (_, index) => index !== answerHeadingIndex,
    );
    const fallback = explanationParagraphs.at(-1);
    if (fallback) {
      choices.set(correctChoiceId, fallback);
    }
  }

  const overrides = choiceOverrides[question.id];
  if (overrides) {
    for (const [choiceId, explanation] of Object.entries(overrides)) {
      choices.set(choiceId, `<p>${explanation}</p>`);
    }
  }

  return buildSections(question, overview, choices, conclusion);
}

function expandChoiceIds(value) {
  const numbers = value.match(/\d+/g)?.map(Number) ?? [];
  if (/sampai/i.test(value) && numbers.length === 2) {
    return Array.from(
      { length: numbers[1] - numbers[0] + 1 },
      (_, index) => String(numbers[0] + index),
    );
  }

  return numbers.map(String);
}

function buildSections(question, overview, choices, conclusion) {
  if (choices.size !== question.choices.length) {
    throw new Error(
      `${question.id}: expected ${question.choices.length} choice explanations, found ${choices.size}`,
    );
  }

  if (conclusion.length === 0) {
    const fallbackConclusion = overview.at(-1);
    if (!fallbackConclusion) {
      throw new Error(`${question.id}: conclusion was not found`);
    }
    conclusion.push(fallbackConclusion);
  }

  const choiceSections = question.choices.map((item) => {
    const choiceId = String(item.id);
    const status =
      choiceId === String(question.correctChoiceId) ? "is-correct" : "is-wrong";
    return section(
      choiceHeading(question, choiceId),
      [choices.get(choiceId)],
      `kaigo-id-choice ${status}`,
    );
  });

  return [
    section("Inti Pembahasan", overview),
    ...choiceSections,
    section("Kesimpulan", conclusion, "kaigo-id-card kaigo-id-point"),
  ];
}

function upgradeExplanation(question) {
  const html = question.explanationHtml ?? "";
  if (html.includes("kaigo-id-card")) {
    return html;
  }

  const paragraphs = html.match(/<p(?:\s+class="[^"]*")?>[\s\S]*?<\/p>/gi) ?? [];
  if (paragraphs.length === 0) {
    throw new Error(`${question.id}: explanation has no paragraphs`);
  }

  const isBilingual = paragraphs.some((paragraph) =>
    paragraph.includes("<strong>日本語：</strong>"),
  );
  const sections = isBilingual
    ? upgradeBilingual(question, paragraphs)
    : upgradeIndonesian(question, paragraphs);

  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${sections.join("\n  ")}
</div>`;
}

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
const expectedIds = Array.from(
  { length: to - from + 1 },
  (_, index) => `${year}-${String(from + index).padStart(3, "0")}`,
);
let updated = 0;

for (const id of expectedIds) {
  const question = questions.find((item) => item.id === id);
  if (!question) {
    throw new Error(`Question ${id} was not found`);
  }

  question.explanationHtml = upgradeExplanation(question);
  updated += 1;
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(
  `Upgraded ${updated} explanations for ${year} batch ${String(from).padStart(3, "0")}-${String(to).padStart(3, "0")}.`,
);
