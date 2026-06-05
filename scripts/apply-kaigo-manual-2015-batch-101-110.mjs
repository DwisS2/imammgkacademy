import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Epiglottis atau喉頭蓋.</strong></p>
  <p>喉頭蓋 adalah bagian yang menutup jalan napas saat menelan.</p>
  <p>Ketika makanan atau minuman ditelan, epiglottis membantu mencegah makanan masuk ke trakea.</p>
  <p>Inilah mekanisme penting untuk mencegah誤嚥 atau aspirasi.</p>
  <p>甲状軟骨 adalah bagian yang dikenal sebagai jakun; dapat bergerak saat menelan, tetapi bukan penutup jalan napas.</p>
  <p>口蓋垂 atau uvula membantu mencegah makanan naik ke rongga hidung, bukan mencegah aspirasi ke jalan napas.</p>
  <p>口蓋扁桃 berperan dalam pertahanan terhadap kuman.</p>
  <p>食道 adalah saluran makanan menuju lambung, bukan struktur yang mencegah aspirasi.</p>
</section>`],
  ['2015-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Uremia atau尿毒症.</strong></p>
  <p>Uremia terjadi ketika fungsi ginjal menurun sehingga zat sisa metabolisme menumpuk dalam tubuh.</p>
  <p>Protein menghasilkan zat sisa nitrogen yang harus dikeluarkan oleh ginjal.</p>
  <p>Karena itu, pada gangguan ginjal berat seperti尿毒症, pembatasan protein dapat diperlukan untuk mengurangi beban ginjal sesuai instruksi medis.</p>
  <p>Gastric ulcer lebih membutuhkan penghindaran makanan yang mengiritasi lambung, alkohol, rokok, dan pola makan yang membebani lambung.</p>
  <p>Gout lebih berkaitan dengan pembatasan purine dan alkohol serta pengaturan berat badan.</p>
  <p>Dyslipidemia lebih berkaitan dengan pembatasan lemak dan perbaikan pola makan.</p>
  <p>Angina pectoris lebih berkaitan dengan faktor risiko seperti hipertensi, merokok, obesitas, dan arteriosklerosis, bukan pembatasan protein sebagai inti.</p>
</section>`],
  ['2015-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengurangi bengkak pada tungkai bawah.</strong></p>
  <p>静水圧 adalah tekanan air yang bekerja pada tubuh saat berendam.</p>
  <p>Tekanan air membantu menekan pembuluh darah dan jaringan tubuh dari luar.</p>
  <p>Akibatnya, aliran darah dan limfa dari kaki ke arah jantung lebih terbantu.</p>
  <p>Karena itu, efek langsung hydrostatic pressure adalah mengurangi edema tungkai bawah.</p>
  <p>Pilihan 1 lebih berkaitan dengan efek hangat atau温熱作用 yang melebarkan pembuluh darah.</p>
  <p>Pilihan 2 dan 4 lebih berkaitan dengan buoyancy atau浮力 yang mengurangi beban sendi dan berat badan.</p>
  <p>Pilihan 5 dapat terjadi tidak langsung karena sirkulasi membaik, tetapi bukan efek langsung静水圧.</p>
</section>`],
  ['2015-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Penurunan peristaltik usus besar.</strong></p>
  <p>弛緩性便秘 adalah konstipasi karena gerakan usus besar melemah.</p>
  <p>Jika peristaltik usus besar turun, feses bergerak lambat dan air lebih banyak diserap, sehingga feses menjadi keras.</p>
  <p>Pilihan 2 dan 3 lebih berkaitan dengan痙攣性便秘, yaitu konstipasi karena usus terlalu tegang atau spasme, sering bergantian dengan diare.</p>
  <p>Pilihan 4 menyebabkan直腸性便秘, yaitu refleks buang air besar melemah sehingga feses tertahan di rektum.</p>
  <p>Pilihan 5 menyebabkan器質性便秘, yaitu konstipasi karena ada kelainan struktural seperti tumor yang menghambat jalan feses.</p>
</section>`],
  ['2015-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Diabetes mellitus.</strong></p>
  <p>Pada diabetes, kadar gula darah tinggi.</p>
  <p>Ginjal berusaha membuang kelebihan gula melalui urine.</p>
  <p>Gula yang keluar lewat urine menarik air, sehingga volume urine meningkat. Inilah salah satu penyebab多尿 pada diabetes.</p>
  <p>Pilihan 1 salah karena dehidrasi biasanya membuat jumlah urine berkurang.</p>
  <p>Pilihan 2 dapat berkaitan dengan sering ingin buang air kecil, tetapi tidak membuat jumlah urine total meningkat secara khas.</p>
  <p>Pilihan 3 salah karena prostatic hypertrophy membuat aliran urine sulit keluar, bukan menyebabkan volume urine bertambah.</p>
  <p>Pilihan 4 tidak menjadi penyebab khas多尿; konsumsi vitamin C berlebihan lebih sering dibahas terkait risiko batu saluran kemih pada kondisi tertentu.</p>
</section>`],
  ['2015-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tahap tidur paling dalam adalah non-REM sleep.</strong></p>
  <p>Tidur terdiri dari REM sleep dan non-REM sleep.</p>
  <p>Non-REM sleep memiliki tahap tidur dalam, yaitu kondisi tidur paling nyenyak.</p>
  <p>Pilihan 1 salah karena pusat body clock berada di suprachiasmatic nucleus atau視交叉上核, bukan pituitary gland.</p>
  <p>Pilihan 2 salah karena antihistamine tidak memiliki efek membangunkan sebagai ciri utama; justru sering menyebabkan kantuk sebagai efek samping.</p>
  <p>Pilihan 3 salah karena kualitas tidur tidak hanya panjang, tetapi juga kedalaman dan ritme tidur.</p>
  <p>Pilihan 4 salah karena REM sleep muncul berulang kira-kira setiap 90 menit, bukan setiap 30 menit.</p>
</section>`],
  ['2015-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Obesitas dapat menjadi penyebab sleep apnea syndrome.</strong></p>
  <p>Sleep apnea syndrome terjadi ketika napas berhenti berulang saat tidur.</p>
  <p>Obesitas dapat membuat jaringan di sekitar leher dan saluran napas menekan jalan napas, sehingga risiko sleep apnea meningkat.</p>
  <p>Pilihan 1 salah karena入眠障害 adalah sulit mulai tidur, bukan sering terbangun di tengah tidur.</p>
  <p>Pilihan 2 salah karena restless legs syndrome menyebabkan rasa tidak nyaman pada kaki terutama malam hari dan membuat sulit tidur, bukan terutama early morning awakening.</p>
  <p>Pilihan 3 salah karena kurang tidur mengaktifkan sympathetic nervous system, bukan parasympathetic.</p>
  <p>Pilihan 5 salah karena periodic limb movement disorder berupa gerakan kejang singkat pada tangan atau kaki saat tidur. Tidur sambil bicara keras dan gerakan hebat lebih dekat ke REM sleep behavior disorder.</p>
</section>`],
  ['2015-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. "Diagnosis ini pasti ada kesalahan, saya tidak bisa percaya."</strong></p>
  <p>Kubler-Ross menjelaskan proses psikologis menghadapi kematian dalam lima tahap.</p>
  <p>Tahap pertama adalah denial atau否認.</p>
  <p>Pada tahap ini, orang belum dapat menerima kenyataan dan merasa "ini pasti salah" atau "tidak mungkin terjadi pada saya".</p>
  <p>Pilihan 1 adalah bargaining atau取引, yaitu ingin menukar sesuatu agar penyakit sembuh.</p>
  <p>Pilihan 2 adalah anger atau怒り, yaitu merasa tidak adil dan marah karena harus mengalami penyakit.</p>
  <p>Pilihan 3 adalah denial atau否認.</p>
  <p>Pilihan 4 adalah acceptance atau受容, yaitu mulai menerima kematian sebagai bagian alami.</p>
  <p>Pilihan 5 adalah depression atau抑うつ, yaitu merasa putus asa dan tidak ada gunanya melakukan apa pun.</p>
</section>`],
  ['2015-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 認知症コールセンター.</strong></p>
  <p>Istri Gさん sulit meninggalkan rumah karena khawatir terhadap Gさん yang didiagnosis Alzheimer type dementia.</p>
  <p>Ia membutuhkan tempat yang bisa dikonsultasikan dengan mudah dari rumah.</p>
  <p>認知症コールセンター adalah layanan telepon untuk konsultasi tentang demensia bagi keluarga dan orang terkait.</p>
  <p>Karena bisa diakses dari rumah melalui telepon, ini paling sesuai.</p>
  <p>高齢者生活福祉センター lebih terkait dukungan kehidupan atau tempat tinggal bagi lansia yang tidak aman hidup di rumah.</p>
  <p>地域活動支援センター terutama untuk aktivitas siang penyandang disabilitas.</p>
  <p>市町村保健センター menangani kesehatan masyarakat dan konsultasi kesehatan umum, tetapi bukan pilihan paling langsung untuk konsultasi keluarga demensia dari rumah.</p>
  <p>認知症介護研究・研修センター adalah pusat riset dan pelatihan, bukan loket konsultasi keluarga sehari-hari.</p>
</section>`],
  ['2015-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyarankan berkonsultasi ke kantor polisi terdekat.</strong></p>
  <p>Gさん mengalami Alzheimer type dementia dan pernah bingung jalan saat mengemudi.</p>
  <p>Istrinya khawatir terjadi kecelakaan dan ingin Gさん berhenti mengemudi.</p>
  <p>Masalah mengemudi pada orang dengan demensia perlu ditangani melalui jalur yang tepat, bukan dengan tindakan diam-diam yang bisa memicu konflik.</p>
  <p>Polisi atau pusat SIM dapat memberi konsultasi dan pemeriksaan terkait kelayakan mengemudi.</p>
  <p>Pilihan 1 salah karena menyembunyikan kunci tidak menyelesaikan masalah dasar dan dapat membuat Gさん marah atau mencari-cari terus.</p>
  <p>Pilihan 2 salah karena membuang mobil tanpa persetujuan Gさん melanggar martabatnya dan dapat memicu konflik besar.</p>
  <p>Pilihan 3 salah karena berbohong tentang masa perpanjangan SIM dapat membuat Gさん marah dan tidak menyelesaikan risiko.</p>
  <p>Pilihan 5 salah karena ucapan menyalahkan seperti "saya takut naik mobilmu" dapat melukai perasaan dan memicu kemarahan.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 101-110.`);
