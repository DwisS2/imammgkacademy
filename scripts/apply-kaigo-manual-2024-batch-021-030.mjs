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
  "2024-021": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("骨粗鬆症は、骨密度が低下し、骨折しやすくなる状態です。", "Osteoporosis adalah kondisi ketika kepadatan tulang menurun sehingga tulang mudah patah."),
    sentence("予防には、運動、カルシウム、ビタミンDなどが関係します。", "Pencegahannya berkaitan dengan olahraga, kalsium, vitamin D, dan kebiasaan hidup yang mendukung tulang."),
    sentence("日光を浴びると体内でビタミンDが作られ、カルシウムの働きを助けます。", "Saat terkena sinar matahari, tubuh membentuk vitamin D yang membantu kerja kalsium."),
    sentence("そのため、日光浴を日課に取り入れる支援が最も適切です。", "Karena itu, memasukkan berjemur sebagai rutinitas harian adalah dukungan yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "リハビリを週1日に減らす", "is-wrong", [
    sentence("骨を強く保つためには、適度な運動が必要です。", "Untuk menjaga tulang tetap kuat, aktivitas fisik yang sesuai tetap diperlukan."),
    sentence("歩行訓練を週3日から週1日に減らすことは、骨粗鬆症の進行予防にはなりません。", "Mengurangi latihan berjalan dari tiga kali seminggu menjadi satu kali seminggu tidak membantu mencegah perkembangan osteoporosis.")
  ])}
  ${choice("Pilihan 2", "繊維質の多い食事を勧める", "is-wrong", [
    sentence("繊維質の多い食事は、便秘予防には役立ちます。", "Makanan tinggi serat bermanfaat untuk mencegah konstipasi."),
    sentence("しかし、骨粗鬆症の進行予防として中心になる支援ではありません。", "Namun, ini bukan dukungan utama untuk mencegah perkembangan osteoporosis.")
  ])}
  ${choice("Pilihan 3", "日光浴を日課に取り入れる", "is-correct", [
    sentence("日光を浴びることで、体内でビタミンDが作られます。", "Dengan berjemur, tubuh dapat membentuk vitamin D."),
    sentence("ビタミンDはカルシウムの吸収や骨形成を助けます。", "Vitamin D membantu penyerapan kalsium dan pembentukan tulang."),
    sentence("Fさんは昼間に自室で横になっていることが多いため、日光浴を取り入れる支援は適切です。", "Karena F sering berada di kamar dan berbaring pada siang hari, memasukkan kegiatan berjemur adalah dukungan yang tepat.")
  ])}
  ${choice("Pilihan 4", "車いす移動に変更する", "is-wrong", [
    sentence("Fさんは、ゆっくりであれば自立歩行ができます。", "F masih dapat berjalan mandiri secara perlahan."),
    sentence("骨を保つには体重をかける運動も大切なので、安易に車いす中心へ変えるのは適切ではありません。", "Untuk menjaga tulang, aktivitas menumpu berat badan juga penting, sehingga tidak tepat langsung mengubah mobilitas menjadi kursi roda.")
  ])}
  ${choice("Pilihan 5", "ビタミンAの摂取を勧める", "is-wrong", [
    sentence("骨粗鬆症の予防で重要なのは、ビタミンAではなくビタミンDです。", "Dalam pencegahan osteoporosis, yang penting adalah vitamin D, bukan vitamin A."),
    sentence("そのため、この選択肢は不適切です。", "Karena itu, pilihan ini tidak tepat.")
  ])}
  `),

  "2024-022": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("中耳には、音を内耳へ伝える小さな骨があります。", "Di telinga tengah terdapat tulang-tulang kecil yang meneruskan suara ke telinga dalam."),
    sentence("これを耳小骨といい、ツチ骨、キヌタ骨、アブミ骨の3つで構成されます。", "Tulang kecil ini disebut ossicles, terdiri dari tulang martil, landasan, dan sanggurdi."),
    sentence("選択肢の中で耳小骨に当たるのはツチ骨です。", "Di antara pilihan yang ada, yang termasuk tulang pendengaran adalahツチ骨.")
  ])}
  ${choice("Pilihan 1", "ツチ骨", "is-correct", [
    sentence("ツチ骨は、中耳にある耳小骨の一つです。", "ツチ骨 adalah salah satu tulang kecil di telinga tengah."),
    sentence("音の振動を伝える働きに関係します。", "Tulang ini berperan dalam meneruskan getaran suara."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "蝶形骨", "is-wrong", [
    sentence("蝶形骨は、頭蓋骨を構成する骨の一つです。", "蝶形骨 adalah salah satu tulang penyusun tengkorak."),
    sentence("中耳の耳小骨ではありません。", "Ini bukan tulang kecil di telinga tengah.")
  ])}
  ${choice("Pilihan 3", "前頭骨", "is-wrong", [
    sentence("前頭骨は、額の部分にある頭蓋骨です。", "前頭骨 adalah tulang tengkorak di bagian dahi."),
    sentence("耳小骨ではありません。", "Ini bukan tulang pendengaran.")
  ])}
  ${choice("Pilihan 4", "頬骨", "is-wrong", [
    sentence("頬骨は、ほほの部分をつくる顔面の骨です。", "頬骨 adalah tulang wajah yang membentuk bagian pipi."),
    sentence("中耳にある骨ではありません。", "Ini bukan tulang yang berada di telinga tengah.")
  ])}
  ${choice("Pilihan 5", "上顎骨", "is-wrong", [
    sentence("上顎骨は、上あごを構成する骨です。", "上顎骨 adalah tulang yang membentuk rahang atas."),
    sentence("耳小骨ではありません。", "Ini bukan tulang pendengaran.")
  ])}
  `),

  "2024-023": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("爪は、主にケラチンというタンパク質でできています。", "Kuku terutama tersusun dari keratin, yaitu salah satu jenis protein."),
    sentence("正常な爪は薄いピンク色に見え、1日に約0.1mm程度伸びます。", "Kuku normal tampak merah muda pucat dan rata-rata tumbuh sekitar 0,1 mm per hari."),
    sentence("したがって、主成分はタンパク質であるという記述が正しいです。", "Jadi pernyataan bahwa komponen utamanya adalah protein adalah benar.")
  ])}
  ${choice("Pilihan 1", "主成分はタンパク質", "is-correct", [
    sentence("爪の主成分はケラチンです。", "Komponen utama kuku adalah keratin."),
    sentence("ケラチンはタンパク質の一種です。", "Keratin adalah salah satu jenis protein."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "1日に1mm程度伸びる", "is-wrong", [
    sentence("成人の爪は、平均して1日に約0.1mm程度伸びます。", "Kuku orang dewasa rata-rata tumbuh sekitar 0,1 mm per hari."),
    sentence("1日に1mmは伸びすぎであり、正しい記述ではありません。", "Satu milimeter per hari terlalu banyak, sehingga pernyataan ini tidak benar.")
  ])}
  ${choice("Pilihan 3", "外表面に爪床がある", "is-wrong", [
    sentence("爪床は、爪甲の下にある組織です。", "爪床 adalah jaringan yang berada di bawah lempeng kuku."),
    sentence("爪の外表面にあるものではありません。", "Ini bukan bagian yang berada di permukaan luar kuku.")
  ])}
  ${choice("Pilihan 4", "正常な爪は全体が白色", "is-wrong", [
    sentence("正常な爪は、全体が白色ではありません。", "Kuku normal tidak seluruhnya berwarna putih."),
    sentence("爪床の血流が透けるため、薄いピンク色に見えます。", "Karena aliran darah di bawah kuku terlihat samar, kuku tampak merah muda pucat.")
  ])}
  ${choice("Pilihan 5", "爪半月は角質化が進んでいる", "is-wrong", [
    sentence("爪半月は、爪の根元に見える白っぽい半月形の部分です。", "爪半月 adalah bagian putih berbentuk bulan sabit di pangkal kuku."),
    sentence("角質化が進んでいる部分という説明は適切ではありません。", "Penjelasan bahwa bagian ini sudah mengalami keratinisasi lanjut tidak tepat.")
  ])}
  `),

  "2024-024": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("誤嚥とは、食べ物や唾液などが本来入るべき食道ではなく、気道側へ入ることです。", "Aspirasi berarti makanan, air liur, atau cairan masuk ke jalur napas, bukan ke esofagus yang seharusnya."),
    sentence("食物が気管に入ると、むせや窒息、誤嚥性肺炎の原因になります。", "Jika makanan masuk ke trakea, dapat menyebabkan tersedak, choking, atau pneumonia aspirasi."),
    sentence("したがって、誤嚥が生じる部位として適切なのは気管です。", "Karena itu, bagian yang tepat sebagai tempat terjadinya aspirasi adalah気管.")
  ])}
  ${choice("Pilihan 1", "扁桃", "is-wrong", [
    sentence("扁桃は、のどにあるリンパ組織です。", "扁桃 adalah jaringan limfoid di tenggorokan."),
    sentence("食物が入って誤嚥が生じる部位ではありません。", "Ini bukan bagian tempat makanan masuk sehingga terjadi aspirasi.")
  ])}
  ${choice("Pilihan 2", "食道", "is-wrong", [
    sentence("食道は、食べ物を胃へ送る本来の通り道です。", "Esofagus adalah jalur normal yang membawa makanan ke lambung."),
    sentence("食べ物が食道に入ることは誤嚥ではありません。", "Makanan masuk ke esofagus bukan disebut aspirasi.")
  ])}
  ${choice("Pilihan 3", "耳管", "is-wrong", [
    sentence("耳管は、耳と鼻の奥をつなぐ管です。", "耳管 adalah saluran yang menghubungkan telinga dengan bagian belakang hidung."),
    sentence("誤嚥が生じる部位ではありません。", "Ini bukan bagian tempat terjadinya aspirasi.")
  ])}
  ${choice("Pilihan 4", "気管", "is-correct", [
    sentence("気管は、空気が肺へ向かう通り道です。", "Trakea adalah jalur udara menuju paru-paru."),
    sentence("食物や唾液が気管に入ると誤嚥になります。", "Jika makanan atau air liur masuk ke trakea, itu disebut aspirasi."),
    sentence("高齢者では、これが誤嚥性肺炎につながることがあります。", "Pada lansia, hal ini dapat berujung pada pneumonia aspirasi."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "咽頭", "is-wrong", [
    sentence("咽頭は、鼻や口の奥から食道・気管につながる部分です。", "Faring adalah bagian belakang mulut dan hidung yang menuju esofagus dan trakea."),
    sentence("誤嚥で問題になるのは、食物が気管側へ入ることです。", "Dalam aspirasi, inti masalahnya adalah makanan masuk ke sisi trakea."),
    sentence("そのため、最も適切な部位は気管です。", "Karena itu, bagian yang paling tepat adalah trakea.")
  ])}
  `),

  "2024-025": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Gさんは唐揚げを口に入れたあと、喉をつかむようなしぐさをし、苦しそうな表情になっています。", "Setelah memasukkan karaage ke mulut, G memegang lehernya dan tampak kesakitan/tercekik."),
    sentence("これは、食べ物が喉や気道に詰まって呼吸が妨げられている状態を考えます。", "Ini menunjukkan kemungkinan makanan tersangkut di tenggorokan atau jalan napas sehingga pernapasan terganggu."),
    sentence("この状態は窒息です。", "Kondisi ini disebut choking atau窒息.")
  ])}
  ${choice("Pilihan 1", "心筋梗塞", "is-wrong", [
    sentence("心筋梗塞は、心臓の血管が詰まり、心筋に血液が届きにくくなる病気です。", "Infark miokard adalah penyakit ketika pembuluh darah jantung tersumbat sehingga darah sulit mencapai otot jantung."),
    sentence("今回のように食べ物を口に入れた直後に喉をつかむ状況とは合いません。", "Ini tidak cocok dengan keadaan memegang leher tepat setelah memasukkan makanan.")
  ])}
  ${choice("Pilihan 2", "蕁麻疹", "is-wrong", [
    sentence("蕁麻疹は、皮膚にかゆみや膨疹が出るアレルギー反応などです。", "Urtikaria adalah reaksi seperti alergi yang menimbulkan gatal dan bentol pada kulit."),
    sentence("Gさんの喉が詰まったような様子とは合いません。", "Ini tidak sesuai dengan keadaan G yang tampak seperti tersangkut di tenggorokan.")
  ])}
  ${choice("Pilihan 3", "誤嚥性肺炎", "is-wrong", [
    sentence("誤嚥性肺炎は、誤嚥した食物や唾液などが原因で肺に炎症が起きる状態です。", "Pneumonia aspirasi adalah peradangan paru yang terjadi akibat aspirasi makanan, air liur, dan sebagainya."),
    sentence("Gさんは今まさに食べ物が詰まって苦しそうな急性の状態です。", "G saat ini menunjukkan kondisi akut, yaitu makanan seperti tersangkut dan membuatnya kesulitan."),
    sentence("この場面では窒息を考えます。", "Pada situasi ini yang dipikirkan adalah choking.")
  ])}
  ${choice("Pilihan 4", "食中毒", "is-wrong", [
    sentence("食中毒は、原因となる食品を摂取したあと、腹痛、嘔吐、下痢などが起こる状態です。", "Keracunan makanan menimbulkan gejala seperti nyeri perut, muntah, atau diare setelah makan makanan penyebab."),
    sentence("唐揚げを口に入れた直後に喉をつかむ症状とは合いません。", "Ini tidak cocok dengan gejala memegang leher segera setelah memasukkan karaage.")
  ])}
  ${choice("Pilihan 5", "窒息", "is-correct", [
    sentence("窒息は、食べ物などで気道がふさがり、呼吸ができにくくなる状態です。", "Choking adalah kondisi ketika jalan napas tersumbat oleh makanan atau benda lain sehingga sulit bernapas."),
    sentence("Gさんは食べ物をかきこむように食べ、最近むせることも多くなっています。", "G biasanya makan dengan terburu-buru dan akhir-akhir ini sering tersedak."),
    sentence("唐揚げを口に入れたあとに苦しそうになっているため、窒息が最も適切です。", "Karena ia tampak kesulitan setelah memasukkan karaage, choking adalah jawaban yang paling tepat.")
  ])}
  `),

  "2024-026": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("入浴には、温熱作用、静水圧作用、浮力作用、清潔作用などがあります。", "Mandi berendam memiliki beberapa efek, seperti efek panas, tekanan air, daya apung, dan kebersihan."),
    sentence("Hさんは浴槽につかると体が軽く感じると話しています。", "H mengatakan tubuhnya terasa lebih ringan saat berendam di bak mandi."),
    sentence("水の中で体が軽く感じるのは、浮力作用によるものです。", "Tubuh terasa lebih ringan di dalam air karena efek daya apung.")
  ])}
  ${choice("Pilihan 1", "静水圧作用", "is-wrong", [
    sentence("静水圧作用は、水圧が体にかかり、血液や体液の循環に影響する作用です。", "静水圧作用 adalah efek tekanan air yang memengaruhi sirkulasi darah dan cairan tubuh."),
    sentence("体が軽く感じることを説明する作用ではありません。", "Ini bukan efek yang menjelaskan tubuh terasa lebih ringan.")
  ])}
  ${choice("Pilihan 2", "温熱作用", "is-wrong", [
    sentence("温熱作用は、体が温まることで血行促進やリラックスにつながる作用です。", "温熱作用 adalah efek tubuh menjadi hangat yang membantu sirkulasi darah dan relaksasi."),
    sentence("Hさんの『体が軽く感じる』という訴えには、浮力作用のほうが合います。", "Keluhan H bahwa tubuh terasa ringan lebih cocok dijelaskan dengan efek daya apung.")
  ])}
  ${choice("Pilihan 3", "清潔作用", "is-wrong", [
    sentence("清潔作用は、入浴によって皮膚の汚れを落とし、清潔を保つ作用です。", "清潔作用 adalah efek mandi untuk membersihkan kulit dan menjaga kebersihan."),
    sentence("体重の負担が軽く感じることとは別の作用です。", "Ini berbeda dari efek tubuh terasa lebih ringan.")
  ])}
  ${choice("Pilihan 4", "浮力作用", "is-correct", [
    sentence("浮力作用は、水の中で体が浮き、体重による負担が軽くなる作用です。", "浮力作用 adalah efek ketika tubuh terdorong mengapung di air sehingga beban berat badan terasa berkurang."),
    sentence("Hさんが『体が軽く感じる』と話している内容に最も合います。", "Ini paling sesuai dengan pernyataan H bahwa tubuhnya terasa lebih ringan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "代謝作用", "is-wrong", [
    sentence("代謝作用は、体が温まることで代謝が促される作用です。", "代謝作用 adalah efek ketika tubuh menjadi hangat sehingga metabolisme terdorong."),
    sentence("体が軽く感じることを直接説明する作用ではありません。", "Ini tidak secara langsung menjelaskan tubuh terasa ringan.")
  ])}
  `),

  "2024-027": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("女性は男性に比べて尿路感染症を起こしやすいとされています。", "Perempuan cenderung lebih mudah mengalami infeksi saluran kemih dibanding laki-laki."),
    sentence("大きな理由は、女性の尿道が男性より短く、比較的まっすぐであることです。", "Alasan utamanya adalah uretra perempuan lebih pendek dan relatif lurus dibanding laki-laki."),
    sentence("そのため、細菌が膀胱へ入りやすくなります。", "Karena itu, bakteri lebih mudah masuk ke kandung kemih.")
  ])}
  ${choice("Pilihan 1", "子宮の圧迫がある", "is-wrong", [
    sentence("子宮による圧迫は、尿路感染症が女性に多い主な理由ではありません。", "Tekanan dari rahim bukan alasan utama mengapa infeksi saluran kemih lebih sering terjadi pada perempuan."),
    sentence("この問題では尿道の構造に注目します。", "Pada soal ini, fokusnya adalah struktur uretra.")
  ])}
  ${choice("Pilihan 2", "尿道が短く直線的", "is-correct", [
    sentence("女性の尿道は、男性より短く直線的です。", "Uretra perempuan lebih pendek dan lebih lurus dibanding laki-laki."),
    sentence("そのため、外部から入った細菌が膀胱まで到達しやすくなります。", "Akibatnya, bakteri dari luar lebih mudah mencapai kandung kemih."),
    sentence("このことが尿路感染症を起こしやすい要因になります。", "Hal ini menjadi faktor yang membuat infeksi saluran kemih lebih mudah terjadi.")
  ])}
  ${choice("Pilihan 3", "腹部の筋力が弱い", "is-wrong", [
    sentence("腹部の筋力には個人差があります。", "Kekuatan otot perut berbeda-beda pada tiap orang."),
    sentence("女性に尿路感染症が多い一般的な要因としては適切ではありません。", "Ini tidak tepat sebagai faktor umum mengapa infeksi saluran kemih lebih sering pada perempuan.")
  ])}
  ${choice("Pilihan 4", "女性ホルモンの作用", "is-wrong", [
    sentence("女性ホルモンも体にさまざまな影響を与えます。", "Hormon perempuan memang memiliki berbagai pengaruh pada tubuh."),
    sentence("しかし、この問題で最も直接関係するのは尿道の短さと形です。", "Namun, faktor yang paling langsung pada soal ini adalah pendek dan lurusnya uretra.")
  ])}
  ${choice("Pilihan 5", "尿道括約筋が弛緩している", "is-wrong", [
    sentence("尿道括約筋の状態には個人差があります。", "Kondisi sfingter uretra berbeda-beda pada tiap orang."),
    sentence("女性一般に尿路感染症が起こりやすい理由としては適切ではありません。", "Ini tidak tepat sebagai alasan umum mengapa perempuan lebih mudah mengalami infeksi saluran kemih.")
  ])}
  `),

  "2024-028": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("眠りが浅くなる原因を問う問題です。", "Ini adalah soal tentang penyebab tidur menjadi dangkal."),
    sentence("就寝前の飲酒は、一時的に眠気を感じさせることがあります。", "Minum alkohol sebelum tidur dapat membuat seseorang merasa mengantuk sementara."),
    sentence("しかし、睡眠の質を下げ、夜間覚醒を起こしやすくします。", "Namun, alkohol menurunkan kualitas tidur dan membuat seseorang lebih mudah terbangun pada malam hari."),
    sentence("そのため、就寝前の飲酒が最も適切です。", "Karena itu, minum alkohol sebelum tidur adalah jawaban yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "抗不安薬", "is-wrong", [
    sentence("抗不安薬は、不安を軽減するために使われます。", "Obat antiansietas digunakan untuk mengurangi kecemasan."),
    sentence("不安が原因で眠れない人では、睡眠を助けることがあります。", "Pada orang yang sulit tidur karena cemas, obat ini dapat membantu tidur."),
    sentence("眠りを浅くする原因として最も適切ではありません。", "Ini bukan penyebab paling tepat untuk tidur menjadi dangkal.")
  ])}
  ${choice("Pilihan 2", "就寝前の飲酒", "is-correct", [
    sentence("就寝前の飲酒は、寝つきをよくするように感じることがあります。", "Minum alkohol sebelum tidur kadang terasa membantu cepat tertidur."),
    sentence("しかし、睡眠の途中で目が覚めやすくなり、眠りが浅くなります。", "Namun, tidur menjadi mudah terputus dan lebih dangkal."),
    sentence("利尿作用によって夜間にトイレで起きることもあります。", "Efek diuretik juga dapat membuat seseorang bangun malam untuk buang air kecil."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "抗アレルギー薬", "is-wrong", [
    sentence("抗アレルギー薬は、くしゃみやかゆみなどのアレルギー症状を抑える薬です。", "Obat antialergi digunakan untuk menekan gejala alergi seperti bersin dan gatal."),
    sentence("症状が軽くなることで眠りやすくなることがあります。", "Ketika gejala membaik, tidur justru bisa menjadi lebih mudah."),
    sentence("この問題の答えとしては適切ではありません。", "Ini tidak tepat sebagai jawaban soal ini.")
  ])}
  ${choice("Pilihan 4", "抗うつ薬", "is-wrong", [
    sentence("抗うつ薬は、うつ症状や不安を軽減するために使われます。", "Antidepresan digunakan untuk mengurangi gejala depresi dan kecemasan."),
    sentence("薬の種類によって作用は異なりますが、この問題では就寝前の飲酒がより適切です。", "Efeknya berbeda menurut jenis obat, tetapi pada soal ini minum alkohol sebelum tidur lebih tepat.")
  ])}
  ${choice("Pilihan 5", "足浴", "is-wrong", [
    sentence("足浴は足を温め、リラックスや疲労軽減につながります。", "Merendam kaki menghangatkan kaki dan membantu relaksasi serta mengurangi lelah."),
    sentence("眠りを浅くするより、睡眠を助ける方向に働きやすいです。", "Efeknya lebih cenderung membantu tidur daripada membuat tidur dangkal.")
  ])}
  `),

  "2024-029": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("概日リズム睡眠障害は、体内時計のリズムがずれて、望ましい時間に眠ったり起きたりできない状態です。", "Gangguan tidur ritme sirkadian adalah kondisi ketika jam biologis bergeser sehingga seseorang sulit tidur dan bangun pada waktu yang diharapkan."),
    sentence("いわゆる昼夜逆転のような状態も、この理解に近いです。", "Kondisi seperti siang-malam terbalik dapat dipahami dalam kategori ini."),
    sentence("夕方に強い眠気で眠り、深夜に覚醒する状態は、睡眠リズムのずれを示しています。", "Tidur karena sangat mengantuk pada sore hari lalu terbangun tengah malam menunjukkan pergeseran ritme tidur.")
  ])}
  ${choice("Pilihan 1", "早朝に目が覚める", "is-wrong", [
    sentence("早朝に目が覚めることは、早朝覚醒として説明されます。", "Bangun terlalu pagi dijelaskan sebagai early morning awakening."),
    sentence("概日リズム睡眠障害そのものの説明としては、選択肢5のほうが適切です。", "Sebagai penjelasan gangguan ritme sirkadian, pilihan 5 lebih tepat.")
  ])}
  ${choice("Pilihan 2", "睡眠中に下肢が勝手に動く", "is-wrong", [
    sentence("睡眠中に足がピクピク動く症状は、周期性四肢運動障害などでみられます。", "Kaki bergerak-gerak saat tidur dapat terlihat pada periodic limb movement disorder."),
    sentence("体内時計のずれを示すものではありません。", "Ini bukan tanda pergeseran jam biologis.")
  ])}
  ${choice("Pilihan 3", "睡眠中に呼吸が止まる", "is-wrong", [
    sentence("睡眠中に呼吸が止まるのは、睡眠時無呼吸症候群でみられる症状です。", "Berhenti bernapas saat tidur adalah gejala yang terlihat pada sleep apnea."),
    sentence("概日リズム睡眠障害とは異なります。", "Ini berbeda dari gangguan tidur ritme sirkadian.")
  ])}
  ${choice("Pilihan 4", "睡眠中に大声を出したり体を動かす", "is-wrong", [
    sentence("睡眠中に大声を出したり体を動かしたりする症状は、睡眠時随伴症などでみられます。", "Berteriak atau bergerak tiba-tiba saat tidur dapat terlihat pada parasomnia."),
    sentence("体内時計のずれを中心とする概日リズム睡眠障害とは違います。", "Ini berbeda dari gangguan ritme sirkadian yang berpusat pada pergeseran jam biologis.")
  ])}
  ${choice("Pilihan 5", "夕方に眠り深夜に覚醒する", "is-correct", [
    sentence("夕方に強い眠気で寝てしまい、深夜に目が覚める状態は、睡眠と覚醒のリズムがずれていることを示します。", "Mengantuk berat pada sore hari lalu terbangun tengah malam menunjukkan ritme tidur-bangun yang bergeser."),
    sentence("概日リズム睡眠障害の説明として最も適切です。", "Ini paling tepat sebagai penjelasan gangguan tidur ritme sirkadian."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-030": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("モルヒネは、がんなどの強い痛みを和らげるために使われる鎮痛薬です。", "Morfin adalah obat pereda nyeri yang digunakan untuk nyeri berat, misalnya pada kanker."),
    sentence("重要な副作用として、呼吸抑制があります。", "Salah satu efek samping penting adalah penekanan napas."),
    sentence("そのため、介護職は医療職と連携しながら呼吸状態をよく観察する必要があります。", "Karena itu, petugas介護 perlu bekerja sama dengan tenaga medis dan mengamati kondisi pernapasan dengan cermat.")
  ])}
  ${choice("Pilihan 1", "不眠", "is-wrong", [
    sentence("不眠も利用者の状態として観察する価値はあります。", "Insomnia juga dapat menjadi hal yang perlu diamati pada pengguna layanan."),
    sentence("しかし、モルヒネ使用時に特に優先して注意する観察点は呼吸です。", "Namun, saat menggunakan morfin, pengamatan yang paling diprioritaskan adalah pernapasan.")
  ])}
  ${choice("Pilihan 2", "下痢", "is-wrong", [
    sentence("モルヒネでは、下痢よりも便秘が副作用として問題になりやすいです。", "Pada morfin, konstipasi lebih sering menjadi masalah efek samping daripada diare."),
    sentence("この選択肢は適切ではありません。", "Pilihan ini tidak tepat.")
  ])}
  ${choice("Pilihan 3", "脈拍", "is-wrong", [
    sentence("モルヒネによって脈拍など循環状態に注意が必要な場合もあります。", "Pada penggunaan morfin, kondisi sirkulasi seperti denyut nadi kadang juga perlu diperhatikan."),
    sentence("しかし、この問題で最も重要な観察点は呼吸です。", "Namun, pada soal ini titik observasi paling penting adalah pernapasan.")
  ])}
  ${choice("Pilihan 4", "呼吸", "is-correct", [
    sentence("モルヒネの量が多すぎたり、副作用が強く出たりすると、呼吸が抑制されることがあります。", "Jika dosis morfin terlalu tinggi atau efek sampingnya kuat, pernapasan dapat tertekan."),
    sentence("呼吸が浅い、遅い、苦しそうなどの変化があれば、医療職へ速やかに報告します。", "Jika napas menjadi dangkal, lambat, atau tampak sulit, segera laporkan kepada tenaga medis."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "体温", "is-wrong", [
    sentence("体温は一般的な健康観察として大切です。", "Suhu tubuh penting sebagai observasi kesehatan umum."),
    sentence("しかし、モルヒネ使用時に最も留意すべき観察点としては呼吸が優先されます。", "Namun, saat menggunakan morfin, pengamatan yang paling harus diperhatikan adalah pernapasan.")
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
