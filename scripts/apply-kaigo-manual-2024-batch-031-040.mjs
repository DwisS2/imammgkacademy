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
  "2024-031": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("スキャモンの発育曲線は、体の組織ごとに発達の時期が違うことを示したものです。", "Kurva pertumbuhan Scammon menunjukkan bahwa tiap jenis jaringan tubuh berkembang cepat pada waktu yang berbeda."),
    sentence("分類は、一般型、神経型、生殖型、リンパ型の4つです。", "Klasifikasinya terdiri dari tipe umum, tipe saraf, tipe reproduksi, dan tipe limfatik."),
    sentence("生殖器系は思春期ごろ、つまり12歳ごろから急速に発達します。", "Sistem reproduksi berkembang pesat sekitar masa pubertas, yaitu sekitar usia 12 tahun.")
  ])}
  ${choice("Pilihan 1", "神経系は4歳ごろから急速に発達", "is-wrong", [
    sentence("神経系は、生まれてから早い時期に急速に発達します。", "Sistem saraf berkembang sangat cepat sejak awal setelah lahir."),
    sentence("4歳ごろから急速に発達するという説明は正確ではありません。", "Pernyataan bahwa perkembangannya baru cepat sekitar usia 4 tahun tidak tepat.")
  ])}
  ${choice("Pilihan 2", "筋骨格系は4歳ごろから急速に発達", "is-wrong", [
    sentence("筋骨格系は、スキャモンの分類では一般型に含まれます。", "Sistem muskuloskeletal termasuk tipe umum dalam klasifikasi Scammon."),
    sentence("一般型は乳幼児期と思春期に伸びますが、4歳ごろから急速に発達するという説明は不適切です。", "Tipe umum tumbuh pada masa awal anak dan masa pubertas, tetapi tidak tepat disebut mulai berkembang pesat sekitar usia 4 tahun.")
  ])}
  ${choice("Pilihan 3", "生殖器系は12歳ごろから急速に発達", "is-correct", [
    sentence("生殖器系は、思春期に入る12歳ごろから急速に発達します。", "Sistem reproduksi berkembang pesat mulai sekitar usia 12 tahun saat memasuki pubertas."),
    sentence("スキャモンの発育曲線の生殖型に合う説明です。", "Ini sesuai dengan tipe reproduksi pada kurva pertumbuhan Scammon."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "循環器系は20歳ごろから急速に発達", "is-wrong", [
    sentence("循環器系が20歳ごろから急速に発達するという説明は適切ではありません。", "Tidak tepat menyatakan sistem peredaran darah berkembang pesat mulai sekitar usia 20 tahun."),
    sentence("成人期に入ってから急に発達するものではありません。", "Sistem ini bukan baru berkembang pesat setelah masuk usia dewasa.")
  ])}
  ${choice("Pilihan 5", "リンパ系は20歳ごろから急速に発達", "is-wrong", [
    sentence("リンパ系は、子どもの時期に大きく発達し、12歳ごろにピークを迎えます。", "Sistem limfatik berkembang besar pada masa anak-anak dan mencapai puncak sekitar usia 12 tahun."),
    sentence("20歳ごろから急速に発達するという説明は誤りです。", "Pernyataan bahwa sistem ini berkembang pesat mulai sekitar usia 20 tahun salah.")
  ])}
  `),

  "2024-032": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("広汎性発達障害のある子どもには、予定変更が苦手で、突然の変化で混乱しやすい人がいます。", "Anak dengan gangguan perkembangan pervasif dapat sulit menghadapi perubahan rencana dan mudah bingung bila perubahan terjadi tiba-tiba."),
    sentence("また、遠回しな表現や比喩よりも、具体的で直接的な説明のほうが伝わりやすいです。", "Penjelasan yang konkret dan langsung lebih mudah dipahami daripada ungkapan tidak langsung atau kiasan."),
    sentence("そのため、前日に『台風が来るので砂場は使えない』と具体的に伝えるのが適切です。", "Karena itu, tepat jika sehari sebelumnya guru mengatakan secara jelas: karena besok ada topan, kotak pasir tidak bisa digunakan.")
  ])}
  ${choice("Pilihan 1", "台風が来るよとだけ伝える", "is-wrong", [
    sentence("台風が来ることだけでは、砂場が使えないことまで分かりにくいです。", "Hanya mengatakan bahwa topan akan datang belum tentu membuat J memahami bahwa kotak pasir tidak bisa dipakai."),
    sentence("Jさんには、結果として何が変わるのかを具体的に伝える必要があります。", "Kepada J perlu dijelaskan secara konkret apa yang akan berubah sebagai akibatnya.")
  ])}
  ${choice("Pilihan 2", "前日に砂場が使えないと伝える", "is-correct", [
    sentence("前もって伝えることで、Jさんは予定変更を理解しやすくなります。", "Dengan diberi tahu sebelumnya, J lebih mudah memahami perubahan rencana."),
    sentence("『台風が来るので砂場は使えない』という説明は、理由と結果が具体的で分かりやすいです。", "Penjelasan 'karena ada topan, kotak pasir tidak bisa digunakan' jelas karena memuat alasan dan akibat."),
    sentence("この選択肢が最も適切です。", "Pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 3", "おだんご屋さんは閉店ですと伝える", "is-wrong", [
    sentence("『おだんご屋さんは閉店』という表現は比喩的で抽象的です。", "Ungkapan 'toko dango tutup' bersifat kiasan dan abstrak."),
    sentence("Jさんには、砂場が使えないことが直接伝わらない可能性があります。", "Ada kemungkinan J tidak langsung memahami bahwa maksudnya kotak pasir tidak bisa digunakan.")
  ])}
  ${choice("Pilihan 4", "その場で砂場が使えないと伝える", "is-wrong", [
    sentence("その場で急に伝えると、Jさんは予定変更に対応しにくくなります。", "Jika diberi tahu mendadak di tempat, J lebih sulit menyesuaikan diri dengan perubahan."),
    sentence("また、理由を含めて前もって説明することが大切です。", "Selain itu, penting untuk menjelaskan alasannya sejak sebelumnya.")
  ])}
  ${choice("Pilihan 5", "その場で閉店ですと伝える", "is-wrong", [
    sentence("当日に伝えること自体が遅く、さらに表現も抽象的です。", "Memberi tahu pada hari itu sudah terlambat, dan ungkapannya juga abstrak."),
    sentence("混乱を防ぐには、前日に具体的に説明する必要があります。", "Untuk mencegah kebingungan, perlu penjelasan konkret sehari sebelumnya.")
  ])}
  `),

  "2024-033": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生理的老化とは、誰にでも起こる自然な老化のことです。", "Penuaan fisiologis adalah penuaan alami yang terjadi pada semua orang."),
    sentence("これは環境だけで起こるものではなく、体の内側にある遺伝的な仕組みにも関係します。", "Penuaan ini bukan hanya terjadi karena lingkungan, tetapi juga berkaitan dengan mekanisme genetik dari dalam tubuh."),
    sentence("シュトレーラーの4原則では、普遍性、内在性、進行性、有害性が示されます。", "Dalam empat prinsip Strehler, penuaan dijelaskan memiliki universalitas, intrinsik, progresif, dan merugikan."),
    sentence("内在性の考え方から、遺伝的にプログラムされた現象と理解できます。", "Dari prinsip intrinsik, penuaan dapat dipahami sebagai fenomena yang diprogram secara genetik.")
  ])}
  ${choice("Pilihan 1", "環境によって起こる", "is-wrong", [
    sentence("環境は老化の進み方に影響することがあります。", "Lingkungan dapat memengaruhi kecepatan penuaan."),
    sentence("しかし、生理的老化そのものは環境だけで起こる現象ではありません。", "Namun penuaan fisiologis itu sendiri bukan fenomena yang terjadi hanya karena lingkungan.")
  ])}
  ${choice("Pilihan 2", "訓練によって回復できる", "is-wrong", [
    sentence("訓練によって機能低下を補ったり、維持したりすることはできます。", "Latihan dapat membantu mengompensasi atau mempertahankan fungsi."),
    sentence("しかし、生理的老化そのものを元に戻すことはできません。", "Namun penuaan fisiologis itu sendiri tidak dapat dikembalikan sepenuhnya.")
  ])}
  ${choice("Pilihan 3", "生命活動に有利に働く", "is-wrong", [
    sentence("生理的老化は、身体機能の低下など有害な変化を伴います。", "Penuaan fisiologis disertai perubahan merugikan seperti penurunan fungsi tubuh."),
    sentence("生命活動に有利に働く現象とはいえません。", "Ini tidak dapat disebut fenomena yang menguntungkan aktivitas hidup.")
  ])}
  ${choice("Pilihan 4", "人間固有の現象", "is-wrong", [
    sentence("老化は人間だけでなく、生物に広くみられる現象です。", "Penuaan tidak hanya terjadi pada manusia, tetapi juga luas terjadi pada makhluk hidup."),
    sentence("人間固有の現象ではありません。", "Ini bukan fenomena khusus manusia.")
  ])}
  ${choice("Pilihan 5", "遺伝的にプログラムされた現象", "is-correct", [
    sentence("生理的老化は、体の内側にある遺伝的な仕組みによって進むと考えられます。", "Penuaan fisiologis dianggap berjalan melalui mekanisme genetik dari dalam tubuh."),
    sentence("シュトレーラーの4原則の内在性に合う説明です。", "Ini sesuai dengan prinsip intrinsik dalam empat prinsip Strehler."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-034": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("エイジズムとは、年齢を理由にした偏見や差別のことです。", "Ageism adalah prasangka atau diskriminasi berdasarkan usia."),
    sentence("介護や福祉の場面では、特に高齢者に対して『高齢だからできない』などと決めつける態度が問題になります。", "Dalam konteks介護 dan kesejahteraan, sikap seperti menganggap lansia tidak mampu hanya karena usianya menjadi masalah."),
    sentence("したがって、高齢を理由に偏見をもったり差別したりすることが正しい説明です。", "Jadi penjelasan yang benar adalah memiliki prasangka atau melakukan diskriminasi karena usia lanjut.")
  ])}
  ${choice("Pilihan 1", "高齢を理由に偏見や差別をする", "is-correct", [
    sentence("年齢を理由にした偏見や差別がエイジズムです。", "Prasangka dan diskriminasi karena usia disebut ageism."),
    sentence("高齢者を一律に弱い、役に立たない、理解できないなどと決めつけることも含まれます。", "Termasuk juga menggeneralisasi lansia sebagai lemah, tidak berguna, atau tidak mampu memahami."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "高齢でも生産的な活動を行う", "is-wrong", [
    sentence("高齢になっても生産的な活動を行うことは、肯定的な活動参加の説明です。", "Tetap melakukan aktivitas produktif di usia lanjut adalah penjelasan tentang partisipasi aktif yang positif."),
    sentence("偏見や差別を意味するエイジズムではありません。", "Ini bukan ageism yang berarti prasangka atau diskriminasi.")
  ])}
  ${choice("Pilihan 3", "高齢になることを嫌悪する心理", "is-wrong", [
    sentence("高齢になることへの不安や嫌悪は、エイジズムと関係する場合があります。", "Rasa takut atau tidak suka menjadi tua bisa berhubungan dengan ageism."),
    sentence("しかし、エイジズムの定義そのものは年齢による偏見や差別です。", "Namun definisi ageism sendiri adalah prasangka dan diskriminasi berdasarkan usia.")
  ])}
  ${choice("Pilihan 4", "加齢に抵抗して健康的に生きる", "is-wrong", [
    sentence("健康的に生きようとすることは、健康づくりやアンチエイジングの考え方に近いです。", "Berusaha hidup sehat dan melawan penuaan lebih dekat dengan konsep menjaga kesehatan atau anti-aging."),
    sentence("エイジズムの説明ではありません。", "Ini bukan penjelasan ageism.")
  ])}
  ${choice("Pilihan 5", "加齢を受容して活動的に生きる", "is-wrong", [
    sentence("加齢を受け入れて活動的に生きることは、前向きな老いの受け止め方です。", "Menerima penuaan dan tetap aktif adalah cara positif memandang usia lanjut."),
    sentence("偏見や差別を意味するエイジズムとは異なります。", "Ini berbeda dari ageism yang berarti prasangka atau diskriminasi.")
  ])}
  `),

  "2024-035": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Kさんには高血圧と高コレステロール血症があり、動脈硬化や心臓病のリスクがあります。", "K memiliki hipertensi dan hiperkolesterolemia, sehingga berisiko mengalami aterosklerosis dan penyakit jantung."),
    sentence("階段で胸痛が出て休むと軽くなるという経過は、狭心症のような前兆として考えられます。", "Nyeri dada saat naik tangga yang membaik setelah istirahat dapat dipahami sebagai tanda awal seperti angina."),
    sentence("今朝は冷や汗を伴う激しい胸痛が30分以上続いているため、心筋梗塞が強く疑われます。", "Pagi ini nyeri dada berat disertai keringat dingin berlangsung lebih dari 30 menit, sehingga infark miokard sangat dicurigai.")
  ])}
  ${choice("Pilihan 1", "喘息", "is-wrong", [
    sentence("喘息では、呼吸困難、喘鳴、咳などが中心になります。", "Pada asma, gejala utama adalah sesak napas, mengi, dan batuk."),
    sentence("今回の中心症状は冷や汗を伴う強い胸痛です。", "Gejala utama pada kasus ini adalah nyeri dada berat disertai keringat dingin."),
    sentence("喘息として考えるより、心筋梗塞を疑います。", "Daripada asma, lebih tepat mencurigai infark miokard.")
  ])}
  ${choice("Pilihan 2", "肺炎", "is-wrong", [
    sentence("肺炎では、発熱、咳、痰、呼吸苦などがみられます。", "Pada pneumonia, sering terlihat demam, batuk, dahak, dan sesak napas."),
    sentence("問題文ではそのような症状は示されていません。", "Gejala seperti itu tidak ditunjukkan dalam soal.")
  ])}
  ${choice("Pilihan 3", "脳梗塞", "is-wrong", [
    sentence("脳梗塞では、麻痺、言語障害、意識障害などが問題になります。", "Pada stroke iskemik, masalah yang muncul dapat berupa kelumpuhan, gangguan bicara, atau gangguan kesadaran."),
    sentence("Kさんの症状は胸痛が中心であり、脳梗塞とは合いません。", "Gejala K berpusat pada nyeri dada, sehingga tidak sesuai dengan stroke iskemik.")
  ])}
  ${choice("Pilihan 4", "心筋梗塞", "is-correct", [
    sentence("心筋梗塞は、心臓の血管が詰まり、心筋が障害される病気です。", "Infark miokard adalah penyakit ketika pembuluh darah jantung tersumbat dan otot jantung rusak."),
    sentence("高血圧や高コレステロール血症は、心筋梗塞のリスクになります。", "Hipertensi dan hiperkolesterolemia menjadi faktor risiko infark miokard."),
    sentence("冷や汗を伴う激しい胸痛が長く続いているため、この選択肢が最も適切です。", "Karena nyeri dada berat disertai keringat dingin berlangsung lama, pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "逆流性食道炎", "is-wrong", [
    sentence("逆流性食道炎では、胸やけ、酸っぱいものが上がる感じ、嚥下時の違和感などがみられます。", "Pada refluks esofagitis, gejala seperti heartburn, rasa asam naik, atau ketidaknyamanan saat menelan dapat muncul."),
    sentence("問題文では喉の違和感や嚥下痛はないとされています。", "Dalam soal disebutkan tidak ada rasa tidak nyaman di tenggorokan atau nyeri saat menelan."),
    sentence("冷や汗を伴う強い胸痛からは心筋梗塞を優先して考えます。", "Dari nyeri dada berat disertai keringat dingin, infark miokard harus dipikirkan lebih dulu.")
  ])}
  `),

  "2024-036": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("健康寿命とは、健康上の問題で日常生活が制限されずに生活できる期間のことです。", "Usia harapan hidup sehat adalah masa seseorang dapat hidup tanpa dibatasi oleh masalah kesehatan dalam kehidupan sehari-hari."),
    sentence("単なる平均寿命や平均余命とは違います。", "Ini berbeda dari usia harapan hidup biasa atau sisa harapan hidup."),
    sentence("介護が必要になる前の、自立した生活期間を考えると理解しやすいです。", "Mudah dipahami sebagai masa hidup mandiri sebelum membutuhkan perawatan.")
  ])}
  ${choice("Pilihan 1", "0歳児の平均余命", "is-wrong", [
    sentence("0歳児の平均余命は、平均寿命に近い指標です。", "Sisa harapan hidup bayi usia 0 tahun adalah indikator yang dekat dengan usia harapan hidup rata-rata."),
    sentence("健康寿命の定義ではありません。", "Ini bukan definisi usia harapan hidup sehat.")
  ])}
  ${choice("Pilihan 2", "65歳時の平均余命", "is-wrong", [
    sentence("65歳時の平均余命は、65歳から平均であと何年生きるかを示すものです。", "Sisa harapan hidup pada usia 65 tahun menunjukkan rata-rata berapa tahun lagi seseorang hidup sejak usia 65."),
    sentence("健康上の問題で生活が制限されない期間を示すものではありません。", "Ini tidak menunjukkan masa hidup tanpa pembatasan aktivitas karena masalah kesehatan.")
  ])}
  ${choice("Pilihan 3", "65歳時の平均余命から介護期間を差し引いたもの", "is-wrong", [
    sentence("考え方として健康寿命に近く見える表現です。", "Secara konsep, ini tampak dekat dengan usia harapan hidup sehat."),
    sentence("しかし、健康寿命の定義としては『健康上の問題で日常生活が制限されない期間』と覚えるのが正確です。", "Namun definisi yang tepat adalah masa tanpa pembatasan aktivitas sehari-hari karena masalah kesehatan."),
    sentence("設問では定義そのものを問われているため、選択肢5が適切です。", "Karena soal menanyakan definisi langsung, pilihan 5 lebih tepat.")
  ])}
  ${choice("Pilihan 4", "介護状態に至らずに死亡する人の平均寿命", "is-wrong", [
    sentence("介護状態に至らず死亡する人だけを対象にした平均寿命ではありません。", "Usia harapan hidup sehat bukan rata-rata umur orang yang meninggal tanpa pernah masuk kondisi membutuhkan介護."),
    sentence("健康寿命の定義としては不適切です。", "Ini tidak tepat sebagai definisi usia harapan hidup sehat.")
  ])}
  ${choice("Pilihan 5", "健康問題で日常生活が制限されない期間", "is-correct", [
    sentence("健康上の問題で日常生活が制限されることなく生活できる期間を健康寿命といいます。", "Masa seseorang dapat hidup tanpa aktivitas sehari-hari dibatasi oleh masalah kesehatan disebut usia harapan hidup sehat."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-037": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("前立腺肥大症は、男性の前立腺が大きくなり、尿道を圧迫することで排尿症状が出る病気です。", "Pembesaran prostat adalah penyakit ketika prostat laki-laki membesar dan menekan uretra sehingga muncul gejala berkemih."),
    sentence("初期には、尿が近い、夜間に何度もトイレに行くなどの頻尿が出やすいです。", "Pada tahap awal, sering muncul frekuensi berkemih meningkat, termasuk sering ke toilet pada malam hari."),
    sentence("したがって、初期には頻尿が出現するという記述が適切です。", "Karena itu, pernyataan bahwa frekuensi berkemih muncul pada tahap awal adalah tepat.")
  ])}
  ${choice("Pilihan 1", "抗利尿ホルモンが関与", "is-wrong", [
    sentence("抗利尿ホルモンは、体内の水分量や尿量の調整に関係します。", "Hormon antidiuretik berkaitan dengan pengaturan cairan tubuh dan jumlah urine."),
    sentence("前立腺肥大症の主な原因として説明するのは適切ではありません。", "Tidak tepat menjelaskannya sebagai penyebab utama pembesaran prostat.")
  ])}
  ${choice("Pilihan 2", "進むと無尿になる", "is-wrong", [
    sentence("前立腺肥大症が進むと、尿が出にくい、残尿がある、尿閉になるなどが起こることがあります。", "Jika pembesaran prostat memburuk, dapat terjadi sulit berkemih, sisa urine, atau retensi urine."),
    sentence("無尿と断定するのは適切ではありません。", "Tidak tepat menyebutnya menjadi anuria secara langsung.")
  ])}
  ${choice("Pilihan 3", "初期には頻尿が出現", "is-correct", [
    sentence("前立腺が大きくなると尿道が圧迫され、排尿に影響が出ます。", "Saat prostat membesar, uretra tertekan dan proses berkemih terganggu."),
    sentence("初期症状として頻尿がみられることがあります。", "Frekuensi berkemih meningkat dapat terlihat sebagai gejala awal."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "進行すると透析対象", "is-wrong", [
    sentence("透析は腎不全などで腎臓の働きが著しく低下した場合に行われます。", "Dialisis dilakukan saat fungsi ginjal sangat menurun, misalnya pada gagal ginjal."),
    sentence("前立腺肥大症が進行しただけで透析の対象になるわけではありません。", "Pembesaran prostat yang memburuk saja tidak otomatis menjadi indikasi dialisis.")
  ])}
  ${choice("Pilihan 5", "骨盤底筋訓練で回復", "is-wrong", [
    sentence("骨盤底筋訓練は、尿失禁の改善などに使われる訓練です。", "Latihan otot dasar panggul digunakan antara lain untuk memperbaiki inkontinensia urine."),
    sentence("前立腺肥大症そのものを回復させる方法としては適切ではありません。", "Ini tidak tepat sebagai cara memulihkan pembesaran prostat itu sendiri.")
  ])}
  `),

  "2024-038": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高齢期には、骨、関節、筋肉、脊柱に関する疾患が増えます。", "Pada usia lanjut, penyakit yang berkaitan dengan tulang, sendi, otot, dan tulang belakang meningkat."),
    sentence("腰部脊柱管狭窄症は、腰の脊柱管が狭くなり、神経が圧迫される病気です。", "Stenosis kanal spinal lumbal adalah penyakit ketika kanal tulang belakang di pinggang menyempit dan menekan saraf."),
    sentence("神経が圧迫されるため、下肢のしびれや痛みがみられます。", "Karena saraf tertekan, dapat muncul kebas dan nyeri pada tungkai bawah.")
  ])}
  ${choice("Pilihan 1", "骨粗鬆症は男性に多い", "is-wrong", [
    sentence("骨粗鬆症は女性に多く、特に閉経後に起こりやすいです。", "Osteoporosis lebih sering pada perempuan, terutama setelah menopause."),
    sentence("男性に多いという説明は誤りです。", "Pernyataan bahwa lebih banyak pada laki-laki salah.")
  ])}
  ${choice("Pilihan 2", "変形性膝関節症ではX脚になる", "is-wrong", [
    sentence("変形性膝関節症では、一般にO脚変形が問題になりやすいです。", "Pada osteoartritis lutut, deformitas O-leg lebih sering menjadi masalah."),
    sentence("X脚に変形するとする説明は適切ではありません。", "Pernyataan bahwa berubah menjadi X-leg tidak tepat.")
  ])}
  ${choice("Pilihan 3", "関節リウマチは軟骨の老化で起こる", "is-wrong", [
    sentence("関節リウマチは、免疫異常が関係する炎症性の病気です。", "Rheumatoid arthritis adalah penyakit inflamasi yang berkaitan dengan kelainan sistem imun."),
    sentence("軟骨の老化だけで起こる病気ではありません。", "Penyakit ini bukan terjadi hanya karena penuaan tulang rawan.")
  ])}
  ${choice("Pilihan 4", "腰部脊柱管狭窄症では下肢のしびれ", "is-correct", [
    sentence("腰部脊柱管狭窄症では、脊柱管が狭くなり神経が圧迫されます。", "Pada stenosis kanal spinal lumbal, kanal spinal menyempit dan menekan saraf."),
    sentence("そのため、下肢のしびれ、痛み、歩きにくさなどがみられます。", "Karena itu, dapat muncul kebas, nyeri, dan kesulitan berjalan pada tungkai bawah."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "サルコペニアは骨量低下", "is-wrong", [
    sentence("サルコペニアは、骨量ではなく筋肉量や筋力の低下が特徴です。", "Sarkopenia ditandai oleh penurunan massa dan kekuatan otot, bukan penurunan massa tulang."),
    sentence("骨量の低下は骨粗鬆症で重要な特徴です。", "Penurunan massa tulang merupakan ciri penting osteoporosis.")
  ])}
  `),

  "2024-039": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高齢者の運転免許更新では、認知機能や運転技能への確認が重要になります。", "Dalam perpanjangan SIM lansia, pemeriksaan fungsi kognitif dan kemampuan mengemudi menjadi penting."),
    sentence("75歳以上の人は、免許更新時に認知機能検査を受けることが義務づけられています。", "Orang berusia 75 tahun ke atas wajib menjalani tes fungsi kognitif saat memperpanjang SIM."),
    sentence("一方、運転技能検査はすべての80歳以上に無条件で行われるものではありません。", "Sebaliknya, tes keterampilan mengemudi tidak otomatis diwajibkan bagi semua orang usia 80 tahun ke atas.")
  ])}
  ${choice("Pilihan 1", "75歳から認知機能検査が義務", "is-correct", [
    sentence("75歳以上の免許更新希望者には、認知機能検査が義務づけられています。", "Pemohon perpanjangan SIM berusia 75 tahun ke atas wajib mengikuti tes fungsi kognitif."),
    sentence("高齢者の認知機能低下による事故を防ぐための仕組みです。", "Ini adalah mekanisme untuk mencegah kecelakaan akibat penurunan fungsi kognitif pada lansia."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "80歳から運転技能検査が義務", "is-wrong", [
    sentence("運転技能検査は、一定の違反歴がある75歳以上の人などに実施されます。", "Tes keterampilan mengemudi dilakukan antara lain pada orang usia 75 tahun ke atas yang memiliki riwayat pelanggaran tertentu."),
    sentence("80歳以上全員に無条件で義務づけられるものではありません。", "Tes ini tidak diwajibkan tanpa syarat untuk semua orang berusia 80 tahun ke atas.")
  ])}
  ${choice("Pilihan 3", "軽度認知障害で免許取消し", "is-wrong", [
    sentence("軽度認知障害は、認知症の前段階として扱われることがあります。", "Mild cognitive impairment sering dipahami sebagai tahap sebelum demensia."),
    sentence("軽度認知障害と診断されただけで、直ちに免許取消しになるわけではありません。", "Diagnosis MCI saja tidak langsung membuat SIM dicabut.")
  ])}
  ${choice("Pilihan 4", "認知症でもサポートカー限定なら運転可能", "is-wrong", [
    sentence("認知症と診断された場合、運転は認められません。", "Jika seseorang didiagnosis demensia, ia tidak diperbolehkan mengemudi."),
    sentence("サポートカー限定免許であっても、認知症の人が運転可能になるわけではありません。", "SIM terbatas support car tidak membuat orang dengan demensia boleh mengemudi.")
  ])}
  ${choice("Pilihan 5", "認知症による取消し後に運転経歴証明書交付", "is-wrong", [
    sentence("運転経歴証明書は、主に運転免許を自主返納した人が対象です。", "Surat riwayat mengemudi terutama diberikan kepada orang yang mengembalikan SIM secara sukarela."),
    sentence("認知症による免許取消し後に交付されるという説明は適切ではありません。", "Tidak tepat menyatakan bahwa surat ini diberikan setelah SIM dicabut karena demensia.")
  ])}
  `),

  "2024-040": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("アパシーとは、意欲や関心が低下した無気力の状態です。", "Apathy adalah kondisi menurunnya motivasi dan minat, sehingga tampak tidak bersemangat."),
    sentence("認知症の行動・心理症状（BPSD）の一つとしてみられます。", "Ini dapat muncul sebagai salah satu gejala perilaku dan psikologis demensia, yaitu BPSD."),
    sentence("感情の起伏が少なくなる、反応が乏しくなるなどが特徴です。", "Ciri-cirinya antara lain emosi menjadi datar dan respons menjadi sedikit.")
  ])}
  ${choice("Pilihan 1", "感情の起伏がみられない", "is-correct", [
    sentence("アパシーでは、意欲や感情表出が低下します。", "Pada apathy, motivasi dan ekspresi emosi menurun."),
    sentence("そのため、感情の起伏がみられない状態として現れることがあります。", "Karena itu, dapat tampak sebagai kondisi tanpa naik-turun emosi."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "将来に希望がもてない", "is-wrong", [
    sentence("将来に希望がもてないことは、抑うつ的な考えとしてみられることがあります。", "Tidak memiliki harapan masa depan dapat terlihat sebagai pikiran depresif."),
    sentence("アパシーの中心である無気力や感情低下とは少し異なります。", "Ini sedikit berbeda dari inti apathy, yaitu apatis dan penurunan emosi.")
  ])}
  ${choice("Pilihan 3", "気持ちが落ち込む", "is-wrong", [
    sentence("気持ちが落ち込むことは、抑うつに近い症状です。", "Perasaan sedih atau tertekan lebih dekat dengan depresi."),
    sentence("アパシーは悲しみよりも、意欲や関心が乏しくなる状態です。", "Apathy lebih berupa berkurangnya motivasi dan minat daripada rasa sedih.")
  ])}
  ${choice("Pilihan 4", "理想どおりにいかず悩む", "is-wrong", [
    sentence("理想どおりにいかず悩むことは、葛藤や不安に近い状態です。", "Merasa terganggu karena sesuatu tidak sesuai harapan lebih dekat dengan konflik atau kecemasan."),
    sentence("アパシーの説明としては適切ではありません。", "Ini tidak tepat sebagai penjelasan apathy.")
  ])}
  ${choice("Pilihan 5", "自分を責める", "is-wrong", [
    sentence("自分を責めることは、抑うつや罪責感に関係します。", "Menyalahkan diri sendiri berkaitan dengan depresi atau rasa bersalah."),
    sentence("アパシーの中心症状ではありません。", "Ini bukan gejala utama apathy.")
  ])}
  `),
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated++;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2024 explanations.`);
