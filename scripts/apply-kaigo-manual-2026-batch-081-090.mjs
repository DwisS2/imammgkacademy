import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${id}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return section(`${label}. ${heading}`, lines, `kaigo-id-choice ${status}`);
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml);
  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${bodyHtml}
  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2026-081": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("認知症の人には、もの盗られ妄想、嫉妬妄想、心気妄想、カプグラ症候群などがみられることがあります。", "Pada orang dengan demensia dapat muncul waham seperti merasa barang dicuri, cemburu, merasa sakit, atau sindrom Capgras."),
    sentence("身体的な病気がないのに、自分は病気だと思い込むことは心気妄想です。", "Jika tidak ada penyakit fisik tetapi seseorang yakin dirinya sakit, itu disebut waham hipokondriakal atau 心気妄想."),
    sentence("それぞれの妄想の名前と内容を正しく結びつけることがポイントです。", "Poin soal ini adalah mencocokkan nama waham dengan isinya secara tepat.")
  ])}
  ${choice("Pilihan 1", "Barang lupa disimpan lalu merasa dicuri adalah waham cemburu", "is-wrong", [
    sentence("自分でしまい忘れた物を誰かが盗んだと思い込むのは、もの盗られ妄想です。", "Merasa barang dicuri padahal lupa menyimpannya adalah waham barang dicuri."),
    sentence("嫉妬妄想ではありません。", "Ini bukan waham cemburu.")
  ])}
  ${choice("Pilihan 2", "Merasa tidak pernah dipertemukan dengan cucu adalah Capgras", "is-wrong", [
    sentence("カプグラ症候群は、身近な人がそっくりな偽物に入れ替わったと思い込む状態です。", "Sindrom Capgras adalah keyakinan bahwa orang dekat digantikan oleh orang palsu yang mirip."),
    sentence("孫に会わせてもらえていないという訴えとは内容が異なります。", "Ini berbeda dari keluhan merasa tidak dipertemukan dengan cucu.")
  ])}
  ${choice("Pilihan 3", "Mengira care manager pasangan selingkuh adalah penghuni khayalan", "is-wrong", [
    sentence("妻の浮気相手だと思い込むのは嫉妬妄想に近い内容です。", "Mengira seseorang adalah pasangan selingkuh istri lebih dekat dengan waham cemburu."),
    sentence("幻の同居人は、実際にはいない人が同居していると思い込む状態です。", "Penghuni khayalan adalah keyakinan bahwa ada orang yang sebenarnya tidak ada tinggal bersama.")
  ])}
  ${choice("Pilihan 4", "Keluarga diganti orang palsu adalah waham persecutory", "is-wrong", [
    sentence("身近な人が偽物と入れ替わったと思い込むのはカプグラ症候群です。", "Keyakinan bahwa orang dekat diganti orang palsu adalah sindrom Capgras."),
    sentence("被害妄想とは、誰かに害を受けていると思い込む妄想です。", "Waham persecutory adalah keyakinan bahwa dirinya disakiti atau dirugikan oleh orang lain.")
  ])}
  ${choice("Pilihan 5", "Tidak sakit fisik tetapi merasa sakit adalah waham hipokondriakal", "is-correct", [
    sentence("身体的疾患がないにもかかわらず、自分が病気だと思い込むのは心気妄想です。", "Walaupun tidak ada penyakit fisik, yakin dirinya sakit disebut waham hipokondriakal."),
    sentence("説明と用語が正しく対応しているため、正解です。", "Penjelasan dan istilahnya cocok, sehingga ini jawaban benar.")
  ])}
  `),

  "2026-082": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("本人ミーティングは、認知症の本人同士が集まり、思いや経験を語り合う取り組みです。", "Pertemuan orang dengan demensia adalah kegiatan di mana para penyandang demensia berkumpul dan berbagi pikiran serta pengalaman."),
    sentence("本人の声を社会へ発信し、支援や地域づくりに生かす目的もあります。", "Tujuannya juga menyampaikan suara mereka ke masyarakat dan memanfaatkannya untuk dukungan serta pengembangan komunitas."),
    sentence("認知症支援では、本人の意思や発信を大切にする視点が重要です。", "Dalam dukungan demensia, sudut pandang yang menghargai keinginan dan suara orangnya sendiri sangat penting.")
  ])}
  ${choice("Pilihan 1", "本人ミーティングで当事者が語り合い社会に発信する", "is-correct", [
    sentence("本人ミーティングでは、当事者同士が語り合い、本人の思いを社会に発信します。", "Dalam 本人ミーティング, para penyandang demensia berbicara satu sama lain dan menyampaikan suara mereka ke masyarakat."),
    sentence("これは本人主体の取り組みとして適切です。", "Ini tepat sebagai pendekatan yang berpusat pada orangnya sendiri.")
  ])}
  ${choice("Pilihan 2", "Tim dukungan intensif awal melakukan penilaian要介護", "is-wrong", [
    sentence("要介護認定を行うのは市町村の認定調査や介護認定審査会の仕組みです。", "Penilaian要介護 dilakukan melalui sistem penilaian pemerintah kota dan komite penilaian care need."),
    sentence("認知症初期集中支援チームの役割ではありません。", "Itu bukan peran tim dukungan intensif awal demensia.")
  ])}
  ${choice("Pilihan 3", "Koordinator demensia usia muda mendiagnosis demensia", "is-wrong", [
    sentence("認知症の診断は医師が行います。", "Diagnosis demensia dilakukan oleh dokter."),
    sentence("若年性認知症支援コーディネーターは、相談や支援機関との連携を行います。", "Koordinator demensia usia muda membantu konsultasi dan koordinasi dengan lembaga dukungan.")
  ])}
  ${choice("Pilihan 4", "Pusat medis demensia mengadakan地域ケア会議", "is-wrong", [
    sentence("地域ケア会議は主に地域包括支援センターなどが関わる会議です。", "地域ケア会議 terutama berkaitan dengan pusat dukungan komprehensif komunitas dan pihak terkait."),
    sentence("認知症疾患医療センターの主な役割は、専門医療相談や鑑別診断などです。", "Peran utama pusat medis demensia adalah konsultasi medis spesialis, diagnosis diferensial, dan sejenisnya.")
  ])}
  ${choice("Pilihan 5", "認知症カフェ melatih instruktur perawatan demensia", "is-wrong", [
    sentence("認知症カフェは、本人や家族、地域住民、専門職が集い交流する場です。", "Kafe demensia adalah tempat berkumpul dan berinteraksi bagi penyandang, keluarga, warga, dan profesional."),
    sentence("認知症介護指導者を養成する場ではありません。", "Ini bukan tempat melatih instruktur perawatan demensia.")
  ])}
  `),

  "2026-083": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("BPSDは、認知症の行動・心理症状のことです。", "BPSD adalah gejala perilaku dan psikologis pada demensia."),
    sentence("徘徊、不安、興奮、妄想、抑うつなどがBPSDに含まれます。", "BPSD mencakup berjalan mondar-mandir/berkeliling, cemas, agitasi, waham, depresi, dan sejenisnya."),
    sentence("出口を探して歩き回る行動は、BPSDに該当します。", "Berjalan berkeliling mencari pintu keluar termasuk BPSD.")
  ])}
  ${choice("Pilihan 1", "Tidak ingat staf datang 10 menit lalu", "is-wrong", [
    sentence("10分前のことを覚えていないのは記憶障害です。", "Tidak ingat kejadian 10 menit lalu adalah gangguan memori."),
    sentence("中核症状であり、BPSDそのものではありません。", "Ini gejala inti, bukan BPSD itu sendiri.")
  ])}
  ${choice("Pilihan 2", "Di rumah sakit tetapi merasa di rumah", "is-wrong", [
    sentence("病院にいるのに自宅にいると思うのは見当識障害です。", "Merasa berada di rumah padahal di rumah sakit adalah gangguan orientasi."),
    sentence("これも中核症状として考えます。", "Ini juga dipahami sebagai gejala inti.")
  ])}
  ${choice("Pilihan 3", "Saat day service mencari pintu keluar dan berjalan berkeliling", "is-correct", [
    sentence("出口を探して歩き回る行動は徘徊などの行動症状にあたります。", "Berjalan mencari pintu keluar termasuk gejala perilaku seperti wandering."),
    sentence("そのため、BPSDに該当します。", "Karena itu, ini termasuk BPSD.")
  ])}
  ${choice("Pilihan 4", "Tidak bisa mengelola obat", "is-wrong", [
    sentence("服薬管理ができないことは、実行機能や記憶などの認知機能低下に関係します。", "Tidak bisa mengelola obat berkaitan dengan penurunan fungsi kognitif seperti fungsi eksekutif atau memori."),
    sentence("BPSDとして最も適切な例ではありません。", "Ini bukan contoh paling tepat dari BPSD.")
  ])}
  ${choice("Pilihan 5", "Saat diminta mandi hanya berendam lalu keluar", "is-wrong", [
    sentence("入浴手順がうまくできないことは、失行や遂行機能障害などに関係します。", "Tidak dapat menjalankan langkah mandi dengan baik berkaitan dengan apraxia atau gangguan fungsi eksekutif."),
    sentence("BPSDとして選ぶより、中核症状に近い内容です。", "Ini lebih dekat dengan gejala inti daripada BPSD.")
  ])}
  `),

  "2026-084": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("アルツハイマー型認知症では、初期から記憶障害がみられやすいです。", "Pada demensia tipe Alzheimer, gangguan memori mudah terlihat sejak tahap awal."),
    sentence("特に、新しい出来事を覚えにくくなる近時記憶障害が特徴です。", "Ciri khasnya adalah gangguan memori baru, yaitu sulit mengingat kejadian baru."),
    sentence("進行に伴って見当識障害やADLの低下も現れます。", "Seiring progres, gangguan orientasi dan penurunan ADL juga muncul.")
  ])}
  ${choice("Pilihan 1", "Memori lama terganggu dulu, lalu memori baru", "is-wrong", [
    sentence("アルツハイマー型認知症では、新しい記憶から障害されやすいです。", "Pada Alzheimer, memori baru lebih mudah terganggu terlebih dahulu."),
    sentence("古い記憶から障害されるという説明は逆です。", "Penjelasan bahwa memori lama terganggu dulu adalah kebalikannya.")
  ])}
  ${choice("Pilihan 2", "Fluktuasi fungsi kognitif khas", "is-wrong", [
    sentence("認知機能の変動は、レビー小体型認知症で特徴的にみられます。", "Fluktuasi fungsi kognitif khas pada demensia Lewy body."),
    sentence("アルツハイマー型の説明として最も適切ではありません。", "Ini bukan penjelasan paling tepat untuk Alzheimer.")
  ])}
  ${choice("Pilihan 3", "Gangguan ADL muncul sejak fase berat saja", "is-wrong", [
    sentence("ADLの障害は進行に伴って現れますが、重度期以降だけとは限りません。", "Gangguan ADL muncul seiring progres, tetapi tidak terbatas hanya setelah fase berat."),
    sentence("中等度でも生活動作に支援が必要になることがあります。", "Pada fase sedang pun aktivitas hidup sehari-hari bisa membutuhkan bantuan.")
  ])}
  ${choice("Pilihan 4", "Disorientasi muncul setelah fase tengah", "is-wrong", [
    sentence("見当識障害は、比較的早い時期からみられることがあります。", "Gangguan orientasi dapat terlihat sejak fase relatif awal."),
    sentence("中期以降に限定する説明は適切ではありません。", "Membatasinya hanya setelah fase tengah tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Gangguan memori terlihat sejak awal", "is-correct", [
    sentence("記憶障害はアルツハイマー型認知症の初期から認められやすい症状です。", "Gangguan memori adalah gejala yang mudah dikenali sejak awal pada Alzheimer."),
    sentence("この記述が最も適切です。", "Pernyataan ini paling tepat.")
  ])}
  `),

  "2026-085": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("レビー小体型認知症では、幻視、認知機能の変動、パーキンソン症状、自律神経症状などがみられます。", "Pada demensia Lewy body dapat muncul halusinasi visual, fluktuasi kognitif, gejala parkinsonisme, dan gejala saraf otonom."),
    sentence("自律神経症状として、起立性低血圧がみられることがあります。", "Sebagai gejala saraf otonom, dapat terjadi hipotensi ortostatik."),
    sentence("睡眠では、レム睡眠行動障害も関連します。", "Pada aspek tidur, yang berkaitan adalah gangguan perilaku tidur REM.")
  ])}
  ${choice("Pilihan 1", "Suara keras karena gangguan perilaku tidur non-REM", "is-wrong", [
    sentence("レビー小体型認知症で関連するのは、ノンレム睡眠ではなくレム睡眠行動障害です。", "Pada demensia Lewy body, yang terkait adalah gangguan perilaku tidur REM, bukan non-REM."),
    sentence("用語が違うため不適切です。", "Istilahnya keliru, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Hipotensi ortostatik karena gejala otonom", "is-correct", [
    sentence("レビー小体型認知症では自律神経症状が出ることがあります。", "Pada demensia Lewy body dapat muncul gejala saraf otonom."),
    sentence("起立性低血圧はその一つなので、正解です。", "Hipotensi ortostatik adalah salah satunya, sehingga benar.")
  ])}
  ${choice("Pilihan 3", "Halusinasi dengar karena gangguan pengenalan auditori", "is-wrong", [
    sentence("レビー小体型認知症で特徴的なのは、幻聴よりも幻視です。", "Pada demensia Lewy body, yang khas adalah halusinasi visual, bukan halusinasi dengar."),
    sentence("視覚的な幻覚がポイントです。", "Poin pentingnya adalah halusinasi visual.")
  ])}
  ${choice("Pilihan 4", "Afasia semantik karena atrofi lobus temporal", "is-wrong", [
    sentence("意味性失語は、前頭側頭型認知症などでみられることがあります。", "Afasia semantik dapat terlihat pada demensia frontotemporal dan sejenisnya."),
    sentence("レビー小体型認知症の代表的症状ではありません。", "Ini bukan gejala khas demensia Lewy body.")
  ])}
  ${choice("Pilihan 5", "Nafsu makan meningkat karena fungsi menelan membaik", "is-wrong", [
    sentence("嚥下機能が促進して食欲が増えるという説明は、レビー小体型認知症の特徴ではありません。", "Penjelasan nafsu makan meningkat karena fungsi menelan membaik bukan ciri demensia Lewy body."),
    sentence("症状としては不適切です。", "Ini tidak tepat sebagai gejala.")
  ])}
  `),

  "2026-086": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("認知症の人の生活をアセスメントするときは、身体的要因、心理的要因、環境要因、社会的要因などを整理します。", "Saat mengasesmen kehidupan orang dengan demensia, faktor fisik, psikologis, lingkungan, dan sosial perlu dipilah."),
    sentence("IADLは、買い物、調理、金銭管理、服薬管理などの手段的日常生活動作です。", "IADL adalah aktivitas instrumental sehari-hari seperti belanja, memasak, mengelola uang, dan obat."),
    sentence("生活機能をみる項目なので、身体的要因に含めて考えます。", "Karena ini menilai fungsi kehidupan, dapat dipahami sebagai bagian dari faktor fisik/fungsional.")
  ])}
  ${choice("Pilihan 1", "Kepribadian", "is-wrong", [
    sentence("性格は心理的要因に近い項目です。", "Kepribadian lebih dekat dengan faktor psikologis."),
    sentence("身体的要因として最も適切ではありません。", "Ini bukan yang paling tepat sebagai faktor fisik.")
  ])}
  ${choice("Pilihan 2", "Lingkungan tempat tinggal", "is-wrong", [
    sentence("居住環境は環境要因に含まれます。", "Lingkungan tempat tinggal termasuk faktor lingkungan."),
    sentence("身体的要因ではありません。", "Ini bukan faktor fisik.")
  ])}
  ${choice("Pilihan 3", "Lingkungan manusia", "is-wrong", [
    sentence("人的環境は、家族や支援者など周囲の人との関係に関わる環境要因です。", "Lingkungan manusia berkaitan dengan orang sekitar seperti keluarga dan pendukung, sehingga termasuk faktor lingkungan."),
    sentence("身体的要因とは区別します。", "Ini dibedakan dari faktor fisik.")
  ])}
  ${choice("Pilihan 4", "IADL", "is-correct", [
    sentence("IADLは生活機能や動作能力を評価する項目です。", "IADL adalah item untuk menilai fungsi hidup dan kemampuan aktivitas."),
    sentence("認知症の人の生活を身体的・機能的側面からみる項目として適切です。", "Ini tepat untuk melihat kehidupan orang dengan demensia dari sisi fisik/fungsional.")
  ])}
  ${choice("Pilihan 5", "Hubungan dengan masyarakat", "is-wrong", [
    sentence("社会とのつながりは社会的要因に含まれます。", "Hubungan dengan masyarakat termasuk faktor sosial."),
    sentence("身体的要因ではありません。", "Ini bukan faktor fisik.")
  ])}
  `),

  "2026-087": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("認知症の人には、わかりやすく、刺激が強すぎない環境づくりが大切です。", "Untuk orang dengan demensia, lingkungan harus mudah dipahami dan tidak terlalu banyak rangsangan."),
    sentence("手すりに色をつけて目立たせると、視覚的に認識しやすくなります。", "Memberi warna pada pegangan koridor membuatnya lebih mudah dikenali secara visual."),
    sentence("音や光、細かい模様などの刺激は、混乱や不安につながることがあります。", "Rangsangan seperti suara, cahaya, dan pola kecil dapat menyebabkan bingung atau cemas.")
  ])}
  ${choice("Pilihan 1", "Memberi warna pada handrail agar mudah dikenali", "is-correct", [
    sentence("手すりを目立つ色にすると、認知症の人が場所や物を認識しやすくなります。", "Jika handrail diberi warna mencolok, orang dengan demensia lebih mudah mengenali tempat dan benda."),
    sentence("視覚的な手がかりを増やす環境調整として適切です。", "Ini tepat sebagai penyesuaian lingkungan yang menambah petunjuk visual.")
  ])}
  ${choice("Pilihan 2", "Piktogram untuk memengaruhi pendengaran", "is-wrong", [
    sentence("ピクトグラムは視覚情報です。", "Piktogram adalah informasi visual."),
    sentence("聴覚に影響を与えるためという説明は誤りです。", "Penjelasan bahwa ini untuk memengaruhi pendengaran adalah salah.")
  ])}
  ${choice("Pilihan 3", "Membesarkan volume BGM untuk selective hearing", "is-wrong", [
    sentence("BGMの音量が大きいと、認知症の人には刺激が強く、混乱しやすくなります。", "Volume BGM yang keras dapat menjadi rangsangan kuat dan membuat orang dengan demensia bingung."),
    sentence("落ち着いた環境づくりには適していません。", "Ini tidak cocok untuk menciptakan lingkungan yang tenang.")
  ])}
  ${choice("Pilihan 4", "Memperkuat rangsangan cahaya di kamar", "is-wrong", [
    sentence("光の刺激が強すぎると、落ち着きにくくなったり不安を感じたりすることがあります。", "Rangsangan cahaya yang terlalu kuat dapat membuat sulit tenang atau menimbulkan cemas."),
    sentence("穏やかな生活には、適度で自然な明るさが大切です。", "Untuk hidup tenang, pencahayaan yang cukup dan alami lebih penting.")
  ])}
  ${choice("Pilihan 5", "Menyatukan kamar dengan wallpaper bermotif kecil", "is-wrong", [
    sentence("細かい模様は、認知症の人にとって見間違いや混乱の原因になることがあります。", "Motif kecil dapat menyebabkan salah persepsi atau kebingungan pada orang dengan demensia."),
    sentence("落ち着く空間には、わかりやすくシンプルな環境が適しています。", "Ruang yang tenang lebih cocok dibuat sederhana dan mudah dipahami.")
  ])}
  `),

  "2026-088": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("遂行機能障害とは、計画を立て、順序よく物事を進めることが難しくなる状態です。", "Gangguan fungsi eksekutif adalah kesulitan membuat rencana dan melakukan aktivitas secara berurutan."),
    sentence("調理の手順を順序立てて行えないことは、遂行機能障害に当てはまります。", "Tidak bisa menjalankan urutan langkah memasak sesuai urutan adalah contoh gangguan fungsi eksekutif."),
    sentence("記憶障害、失行、半側空間無視、錯視などとは区別して考えます。", "Bedakan dari gangguan memori, apraxia, neglect satu sisi, atau ilusi/persepsi salah.")
  ])}
  ${choice("Pilihan 1", "Lupa sudah makan lalu minta makan", "is-wrong", [
    sentence("ご飯を食べたことを忘れるのは記憶障害です。", "Lupa sudah makan adalah gangguan memori."),
    sentence("遂行機能障害ではありません。", "Ini bukan gangguan fungsi eksekutif.")
  ])}
  ${choice("Pilihan 2", "Lupa cara memakai pisau", "is-wrong", [
    sentence("包丁の使い方がわからないことは、失行に近い症状です。", "Tidak tahu cara memakai pisau lebih dekat dengan apraxia."),
    sentence("手順を組み立てられない遂行機能障害とは異なります。", "Ini berbeda dari fungsi eksekutif yang tidak bisa menyusun langkah.")
  ])}
  ${choice("Pilihan 3", "Makanan di sisi kiri tersisa", "is-wrong", [
    sentence("左側のものを残すことは、左半側空間無視などを考えます。", "Meninggalkan makanan di sisi kiri mengarah pada kemungkinan neglect sisi kiri."),
    sentence("遂行機能障害の説明としては適切ではありません。", "Ini tidak tepat sebagai penjelasan gangguan fungsi eksekutif.")
  ])}
  ${choice("Pilihan 4", "Tidak bisa melakukan urutan memasak", "is-correct", [
    sentence("調理は、材料の準備、加熱、味付けなどを順序立てて行う必要があります。", "Memasak membutuhkan urutan seperti menyiapkan bahan, memanaskan, dan memberi bumbu."),
    sentence("その手順を組み立てて実行できないことは遂行機能障害です。", "Tidak bisa menyusun dan menjalankan urutan itu adalah gangguan fungsi eksekutif.")
  ])}
  ${choice("Pilihan 5", "Mengira motif piring sebagai lauk", "is-wrong", [
    sentence("皿の模様をおかずと間違えることは、錯視や視覚認知の問題に近いです。", "Mengira motif piring sebagai lauk lebih dekat dengan ilusi atau masalah pengenalan visual."),
    sentence("遂行機能障害ではありません。", "Ini bukan gangguan fungsi eksekutif.")
  ])}
  `),

  "2026-089": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("リアリティ・オリエンテーションは、日時、場所、季節、人など現実の情報を確認する技法です。", "Reality orientation adalah teknik untuk membantu memastikan informasi nyata seperti tanggal, tempat, musim, dan orang."),
    sentence("介護福祉職は、あじさい、日付、誕生日などを使って、今日の日付や季節を確認しています。", "Care worker memakai hydrangea, tanggal, dan ulang tahun untuk membantu memastikan tanggal dan musim."),
    sentence("これは現実見当識を支える関わりなので、リアリティ・オリエンテーションです。", "Karena ini membantu orientasi terhadap realitas, tekniknya adalah reality orientation.")
  ])}
  ${choice("Pilihan 1", "Touch care", "is-wrong", [
    sentence("タッチケアは、触れることを通して安心感などを支えるケアです。", "Touch care adalah perawatan yang memberi rasa aman melalui sentuhan."),
    sentence("今回のように日付や季節を確認する技法ではありません。", "Ini bukan teknik untuk mengonfirmasi tanggal atau musim seperti pada soal.")
  ])}
  ${choice("Pilihan 2", "Art therapy", "is-wrong", [
    sentence("アートセラピーは、絵画などの表現活動を治療的に用いる方法です。", "Art therapy memakai aktivitas ekspresi seperti menggambar secara terapeutik."),
    sentence("ホワイトボードに絵を描いていますが、目的は日付や季節の見当識支援です。", "Walaupun ada gambar di papan, tujuannya adalah membantu orientasi tanggal dan musim.")
  ])}
  ${choice("Pilihan 3", "Reality orientation", "is-correct", [
    sentence("日付、季節、誕生日など現実の情報を手がかりにして確認しています。", "Tanggal, musim, dan ulang tahun digunakan sebagai petunjuk informasi realitas."),
    sentence("これはリアリティ・オリエンテーションに該当します。", "Ini termasuk reality orientation.")
  ])}
  ${choice("Pilihan 4", "Life review", "is-wrong", [
    sentence("ライフレビューは、過去の人生を振り返る支援です。", "Life review adalah dukungan untuk meninjau kembali pengalaman hidup masa lalu."),
    sentence("今回の中心は過去の回想ではなく、現在の日付の確認です。", "Fokus kasus ini bukan mengenang masa lalu, tetapi memastikan tanggal saat ini.")
  ])}
  ${choice("Pilihan 5", "Grief care", "is-wrong", [
    sentence("グリーフケアは、喪失や死別による悲嘆への支援です。", "Grief care adalah dukungan terhadap duka akibat kehilangan atau kematian."),
    sentence("今回の場面とは関係しません。", "Ini tidak berkaitan dengan situasi pada soal.")
  ])}
  `),

  "2026-090": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("家族が認知症を受け入れる過程では、ショック期、否認期、混乱期、解決への努力期、受容期などが考えられます。", "Dalam proses keluarga menerima demensia, dapat ada fase shock, penyangkalan, kebingungan, usaha mencari solusi, dan penerimaan."),
    sentence("長男は怒鳴ってしまった後に落ち込み、自分を強く責めています。", "Anak laki-laki tertua merasa jatuh setelah membentak dan sangat menyalahkan diri sendiri."),
    sentence("認知症が続く不安や介護への戸惑いが強く出ているため、混乱期に当てはまります。", "Karena kecemasan terhadap demensia yang terus berlangsung dan kebingungan dalam merawat sangat kuat, ini sesuai dengan fase kebingungan.")
  ])}
  ${choice("Pilihan 1", "Fase shock", "is-wrong", [
    sentence("ショック期は、診断や変化を知った直後に強い衝撃を受ける段階です。", "Fase shock adalah tahap ketika keluarga mengalami guncangan kuat segera setelah mengetahui diagnosis atau perubahan."),
    sentence("Aさんは4年前に診断されており、今回の状態とは合いにくいです。", "A didiagnosis 4 tahun lalu, sehingga tahap ini kurang sesuai dengan kondisi sekarang.")
  ])}
  ${choice("Pilihan 2", "Fase penyangkalan", "is-wrong", [
    sentence("否認期は、認知症であることや介護が必要なことを認めたくない段階です。", "Fase penyangkalan adalah tahap tidak ingin mengakui demensia atau kebutuhan perawatan."),
    sentence("長男は認知症の存在を否定するより、対応に混乱して自分を責めています。", "Anak laki-laki bukan menolak adanya demensia, tetapi bingung menghadapi keadaan dan menyalahkan diri.")
  ])}
  ${choice("Pilihan 3", "Fase kebingungan", "is-correct", [
    sentence("混乱期では、介護への戸惑い、怒り、落ち込み、自責感などがみられます。", "Pada fase kebingungan, dapat muncul kebingungan merawat, marah, sedih, dan rasa menyalahkan diri."),
    sentence("長男の心理状態に最も合っています。", "Ini paling sesuai dengan kondisi psikologis anak laki-laki.")
  ])}
  ${choice("Pilihan 4", "Fase usaha menuju solusi", "is-wrong", [
    sentence("解決への努力期は、対応方法を学び、支援を使いながら工夫し始める段階です。", "Fase usaha menuju solusi adalah tahap mulai belajar cara menangani dan memakai dukungan."),
    sentence("長男はまだ強い混乱と自責感の中にあります。", "Anak laki-laki masih berada dalam kebingungan dan rasa bersalah yang kuat.")
  ])}
  ${choice("Pilihan 5", "Fase penerimaan", "is-wrong", [
    sentence("受容期は、認知症を現実として受け止め、その人らしい生活を支えようとする段階です。", "Fase penerimaan adalah tahap menerima demensia sebagai kenyataan dan mencoba mendukung kehidupan orang tersebut."),
    sentence("今回の長男はまだ受容に至っていません。", "Dalam kasus ini, anak laki-laki belum sampai pada penerimaan.")
  ])}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated += 1;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2026 explanations.`);
