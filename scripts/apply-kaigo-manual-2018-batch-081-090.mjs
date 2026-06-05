import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Assessment IADL berguna pada demensia ringan.</strong></p>
  <p>IADL adalah aktivitas harian instrumental, seperti mengatur uang, menggunakan transportasi, belanja, memasak, atau mengatur obat. IADL lebih kompleks daripada ADL dasar, sehingga berguna untuk menilai demensia ringan.</p>
  <p><strong>Pilihan 1 salah:</strong> Skala Hasegawa adalah pemeriksaan skrining fungsi kognitif. Jika nilainya 20 ke bawah dari 30, demensia dicurigai, tetapi diagnosis demensia tidak bisa dibuat hanya dari skala ini.</p>
  <p><strong>Pilihan 2 salah:</strong> FAST digunakan untuk menilai tingkat keparahan Alzheimer, bukan vascular dementia.</p>
  <p><strong>Pilihan 4 salah:</strong> MMSE adalah tes berbasis pertanyaan untuk menilai orientasi, memori, kemampuan berhitung, bahasa, dan pemahaman bentuk, bukan observasi perilaku sehari-hari.</p>
  <p><strong>Pilihan 5 salah:</strong> Jika fungsi bahasa terganggu, evaluasi masih bisa dilakukan dengan menyesuaikan cara, misalnya memakai gambar atau tulisan.</p>
  <p><strong>Intinya:</strong> Untuk demensia ringan, IADL sering menunjukkan penurunan lebih awal daripada ADL dasar.</p>
</section>`],
  ['2018-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Metabolic syndrome.</strong></p>
  <p>Metabolic syndrome adalah kondisi obesitas visceral disertai kelainan pada lemak darah, tekanan darah, atau gula darah. Hipertensi, arteriosklerosis, diabetes, dan hiperlipidemia meningkatkan risiko infark serebral.</p>
  <p>Karena vascular dementia berkaitan dengan gangguan pembuluh darah otak, metabolic syndrome menjadi faktor risiko yang penting.</p>
  <p><strong>Pilihan 1 salah:</strong> Riwayat keluarga demensia lebih sering dibahas sebagai risiko pada beberapa jenis demensia lain, bukan faktor utama vascular dementia.</p>
  <p><strong>Pilihan 2 salah:</strong> Hipotiroidisme dapat menyebabkan gejala mirip demensia, tetapi bukan faktor risiko utama vascular dementia.</p>
  <p><strong>Pilihan 3 salah:</strong> Riwayat cedera kepala bukan faktor risiko paling tepat untuk vascular dementia pada pilihan ini.</p>
  <p><strong>Pilihan 5 salah:</strong> Down syndrome berkaitan dengan risiko Alzheimer, bukan faktor utama vascular dementia.</p>
  <p><strong>Intinya:</strong> Vascular dementia berhubungan kuat dengan faktor risiko pembuluh darah: tekanan darah, gula darah, lemak darah, dan obesitas visceral.</p>
</section>`],
  ['2018-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika orang tidak tahu sedang berada di mana, beri tahu tempatnya setiap kali.</strong></p>
  <p>Bagi orang dengan demensia, tidak tahu sedang berada di mana dapat menimbulkan kecemasan. Memberi tahu tempatnya setiap kali dengan tenang membantu orang tersebut merasa lebih aman.</p>
  <p><strong>Pilihan 1 salah:</strong> Jika orang tidak tahu harus melakukan apa, hanya memberi petunjuk lalu membiarkannya berpikir sendiri bisa membuatnya semakin bingung dan kehilangan percaya diri.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika lupa hari penggunaan day service, cukup dibantu dengan pengingat dari sekitar. Langsung menyarankan masuk fasilitas tidak tepat.</p>
  <p><strong>Pilihan 4 salah:</strong> Pada dressing apraxia, petugas tidak perlu selalu melakukan semuanya. Siapkan pakaian agar mudah dipakai dan bantu bagian yang tidak bisa dilakukan.</p>
  <p><strong>Pilihan 5 salah:</strong> Orang dengan demensia sering masih memiliki memori jangka panjang. Cerita masa lalu justru boleh dan sering bermanfaat untuk diajak bicara.</p>
  <p><strong>Intinya:</strong> Dukungan demensia adalah mengurangi bingung dan cemas, bukan mengambil semua kemampuan orang tersebut.</p>
</section>`],
  ['2018-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dampak psikologis terhadap generasi anak besar.</strong></p>
  <p>Jika seseorang terkena demensia usia muda saat masih bekerja, ia mungkin sulit melanjutkan pekerjaan seperti biasa. Masalah pendapatan, pendidikan anak, dan masa depan keluarga dapat memberi beban psikologis besar pada anak-anak.</p>
  <p><strong>Pilihan 2 salah:</strong> Sebagian besar onset demensia usia muda terjadi sekitar akhir 40-an sampai awal 60-an. Anak tidak otomatis memiliki kemungkinan tinggi mengalaminya.</p>
  <p><strong>Pilihan 3 salah:</strong> Walaupun fungsi fisik tampak tidak bermasalah, perawatan bisa berlangsung lama dan memberi beban besar secara mental maupun praktis pada keluarga.</p>
  <p><strong>Pilihan 4 salah:</strong> Demensia usia muda sering terlambat ditemukan karena gejalanya dikira kelelahan kerja, menopause, atau penyebab lain.</p>
  <p><strong>Pilihan 5 salah:</strong> Penyampaian diagnosis penyakit dilakukan oleh dokter, bukan keluarga.</p>
  <p><strong>Intinya:</strong> Demensia usia muda memengaruhi pekerjaan, ekonomi, pengasuhan anak, dan psikologi keluarga.</p>
</section>`],
  ['2018-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Regional Comprehensive Support Center atau地域包括支援センター.</strong></p>
  <p>地域包括支援センター adalah pusat konsultasi umum untuk membantu lansia dan keluarga agar tetap bisa hidup aman di daerah yang sudah dikenal. Tugasnya mencakup konsultasi介護, pencegahan介護, perlindungan hak, dan pencegahan kekerasan atau penelantaran.</p>
  <p>Dさん berusia 75 tahun, tinggal sendiri, keluarga berada di luar negeri, dan mulai sering mengatakan hal yang tidak sesuai seperti "beras dicuri". Karena itu,相談 ke地域包括支援センター adalah pilihan paling tepat.</p>
  <p><strong>Pilihan 1 salah:</strong> 福祉事務所 menangani bantuan kesejahteraan seperti生活保護, bukan titik konsultasi utama untuk kasus lansia tinggal sendiri dengan dugaan demensia.</p>
  <p><strong>Pilihan 2 salah:</strong> 地域活動支援センター lebih terkait dukungan aktivitas bagi penyandang disabilitas.</p>
  <p><strong>Pilihan 3 salah:</strong> 居宅介護支援事業所 berkaitan dengan care management pengguna layanan介護, tetapi kasus ini pertama-tama perlu konsultasi umum lansia.</p>
  <p><strong>Pilihan 4 salah:</strong> 認知症疾患医療センター adalah pusat medis demensia, tetapi相談 awal sosial dan kehidupan地域 lebih tepat ke地域包括支援センター.</p>
  <p><strong>Intinya:</strong> Untuk lansia di komunitas yang mulai menunjukkan masalah hidup atau dugaan demensia, pintu konsultasi awal adalah地域包括支援センター.</p>
</section>`],
  ['2018-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengamati kehidupan sehari-hari Fさん, lalu mempertimbangkan alasan dan tujuan ia keluar.</strong></p>
  <p>Respons pencegahan yang baik bukan sekadar menghentikan perilaku, tetapi memahami penyebabnya. Dengan mengamati keseharian Fさん, staf dapat mencari alasan ia ingin keluar dan membuat dukungan yang lebih tepat.</p>
  <p><strong>Pilihan 1 salah:</strong> Menghentikan setiap kali ia ingin keluar hanya menekan perilaku dan tidak menyelesaikan penyebabnya.</p>
  <p><strong>Pilihan 2 salah:</strong> Memasang tulisan "dilarang lewat" di pintu masuk umum bisa membingungkan orang lain juga.</p>
  <p><strong>Pilihan 3 salah:</strong> Mengulang "ini rumah Anda" mungkin hanya menghindari masalah sesaat, tetapi tidak menyelesaikan alasan ia ingin keluar.</p>
  <p><strong>Pilihan 4 salah:</strong> Keluar bersama staf lalu menyuruh kembali mungkin tampak menyelesaikan situasi, tetapi sulit menjadi solusi jangka panjang.</p>
  <p><strong>Intinya:</strong> Pada demensia, perilaku berulang harus dipahami maknanya. Cari alasan, tujuan, dan perasaan di balik perilaku.</p>
</section>`],
  ['2018-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Disabilitas diciptakan oleh lingkungan.</strong></p>
  <p>ICF adalah klasifikasi fungsi kehidupan dan disabilitas. ICF tidak melihat kehidupan manusia hanya dari ada atau tidaknya gangguan, tetapi juga dari aktivitas, partisipasi, lingkungan, dan faktor pribadi.</p>
  <p>Menurut social model dalam ICF, disabilitas bukan hanya masalah tubuh individu. Hambatan lingkungan dan sosial dapat menciptakan disabilitas.</p>
  <p><strong>Pilihan 1 salah:</strong> Disabilitas bukan hanya masalah individu. Lingkungan, dukungan sosial, keluarga, dan masyarakat ikut berpengaruh.</p>
  <p><strong>Pilihan 2 salah:</strong> Disabilitas tidak selalu muncul langsung hanya dari penyakit atau cedera.</p>
  <p><strong>Pilihan 3 salah:</strong> Disabilitas tidak selesai hanya dengan terapi individual oleh profesional. Lingkungan sosial yang ramah semua orang juga diperlukan.</p>
  <p><strong>Pilihan 5 salah:</strong> Tujuan dukungan berbeda untuk tiap orang. Tidak selalu hanya adaptasi individu dan perubahan perilaku.</p>
  <p><strong>Intinya:</strong> Social model menekankan bahwa masyarakat dan lingkungan bisa menjadi hambatan atau dukungan.</p>
</section>`],
  ['2018-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Peralihan penghuni fasilitas kesejahteraan ke kehidupan di komunitas.</strong></p>
  <p>Normalisasi adalah gagasan bahwa orang dengan disabilitas dan orang tanpa disabilitas dapat hidup setara dalam masyarakat yang sama. Karena itu, perpindahan dari fasilitas ke kehidupan komunitas sejalan dengan normalisasi.</p>
  <p><strong>Pilihan 1 salah:</strong> Penataan transportasi lebih dekat dengan konsep barrier-free.</p>
  <p><strong>Pilihan 2 salah:</strong> Kemandirian ADL lebih dekat dengan dukungan kemandirian, bukan tujuan khas normalisasi dalam konteks ini.</p>
  <p><strong>Pilihan 3 salah:</strong> Normalisasi bukan menunggu fungsi tubuh pulih baru kembali ke masyarakat. Yang penting adalah menerima kondisi disabilitas saat ini dan tetap hidup di masyarakat.</p>
  <p><strong>Pilihan 4 salah:</strong> Normalisasi bukan tentang manajemen penyakit atau disabilitas semata.</p>
  <p><strong>Intinya:</strong> Normalisasi menekankan hidup bersama secara setara di masyarakat, bukan dipisahkan di fasilitas.</p>
</section>`],
  ['2018-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Hidup bersama dan saling mendukung.</strong></p>
  <p>Social inclusion berarti masyarakat yang menerima semua orang sebagai bagian dari masyarakat. Orang dengan disabilitas juga hidup bersama masyarakat dan saling mendukung.</p>
  <p><strong>Pilihan 1 salah:</strong> Membuat keputusan atas nama orang lain demi kepentingannya disebut代理決定 atau pengambilan keputusan pengganti.</p>
  <p><strong>Pilihan 2 salah:</strong> Pemulihan hak dan martabat manusia secara menyeluruh adalah konsep rehabilitasi.</p>
  <p><strong>Pilihan 4 salah:</strong> Dukungan yang berfokus pada kekuatan atau kelebihan seseorang disebut empowerment.</p>
  <p><strong>Pilihan 5 salah:</strong> Kegiatan membela hak atau menjadi suara pengganti disebut advocacy.</p>
  <p><strong>Intinya:</strong> Social inclusion adalah masyarakat yang tidak mengecualikan, tetapi hidup bersama dan saling menopang.</p>
</section>`],
  ['2018-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Meledakkan emosi karena hal kecil.</strong></p>
  <p>Pada higher brain dysfunction, social behavior disorder dapat muncul karena kemampuan mengendalikan keinginan dan emosi menurun, komunikasi terganggu, motivasi turun, atau muncul ketergantungan, kemunduran, depresi, dan keras kepala.</p>
  <p>Meledakkan emosi karena hal kecil menunjukkan menurunnya kemampuan mengontrol emosi, sehingga termasuk social behavior disorder.</p>
  <p><strong>Pilihan 1 salah:</strong> Tidak bisa menyusun rencana dan menjalankannya adalah ciri executive function disorder.</p>
  <p><strong>Pilihan 2 salah:</strong> Bingung saat melakukan dua hal sekaligus adalah ciri attention disorder.</p>
  <p><strong>Pilihan 3 salah:</strong> Tidak bisa mengingat hal baru dan terus bertanya lebih berkaitan dengan penurunan memori atau pemahaman, bukan social behavior disorder.</p>
  <p><strong>Pilihan 5 salah:</strong> Tidak bisa bergerak tanpa instruksi orang lain juga termasuk ciri executive function disorder.</p>
  <p><strong>Intinya:</strong> Social behavior disorder terutama tampak pada kontrol emosi, dorongan, komunikasi sosial, dan perilaku terhadap orang lain.</p>
</section>`],
]);

let updated = 0;
for (const question of data) {
  const explanation = explanations.get(question.id);
  if (!explanation) continue;
  question.explanationHtml = explanation;
  updated += 1;
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2018 batch 081-090.`);
