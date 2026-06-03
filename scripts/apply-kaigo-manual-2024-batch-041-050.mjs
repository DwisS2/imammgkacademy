import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  "2024-041": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("せん妄は、急に起こる一時的な意識や注意の障害です。", "Delirium adalah gangguan sementara pada kesadaran dan perhatian yang muncul secara mendadak."),
    sentence("認知症そのものはゆっくり進むことが多いですが、せん妄は急に出ることが多いです。", "Demensia biasanya berkembang perlahan, tetapi delirium sering muncul tiba-tiba."),
    sentence("体調不良、脱水、感染、薬の影響、環境変化などが誘因になります。", "Pemicu delirium dapat berupa kondisi tubuh yang memburuk, dehidrasi, infeksi, pengaruh obat, atau perubahan lingkungan.")
  ])}
  ${choice("Pilihan 1", "ゆっくり発症する", "is-wrong", [
    sentence("せん妄は、ゆっくりではなく急に症状が出ることが多いです。", "Delirium sering muncul tiba-tiba, bukan perlahan."),
    sentence("この記述は認知症の進行とは混同しないようにします。", "Pernyataan ini perlu dibedakan dari perjalanan demensia.")
  ])}
  ${choice("Pilihan 2", "意識は清明", "is-wrong", [
    sentence("せん妄では意識がぼんやりしたり、周囲の状況が分かりにくくなったりします。", "Pada delirium, kesadaran dapat menurun atau orang sulit memahami situasi sekitar."),
    sentence("意識が清明であるとはいえません。", "Jadi tidak tepat mengatakan kesadarannya jernih.")
  ])}
  ${choice("Pilihan 3", "注意機能は保たれる", "is-wrong", [
    sentence("せん妄では注意力が低下します。", "Pada delirium, kemampuan perhatian menurun."),
    sentence("会話に集中できない、刺激に反応しすぎるなどがみられます。", "Dapat terlihat sulit fokus pada percakapan atau terlalu bereaksi terhadap rangsangan.")
  ])}
  ${choice("Pilihan 4", "体調変化が誘因になる", "is-correct", [
    sentence("せん妄は、体調の変化によって起こることがあります。", "Delirium dapat dipicu oleh perubahan kondisi tubuh."),
    sentence("感染、脱水、発熱、痛み、薬の変化などは重要なきっかけになります。", "Infeksi, dehidrasi, demam, nyeri, atau perubahan obat dapat menjadi pemicu penting."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "日中に多くみられる", "is-wrong", [
    sentence("せん妄は日中よりも夜間に目立つことがあります。", "Delirium sering lebih tampak pada malam hari daripada siang."),
    sentence("日中に多いとする説明は適切ではありません。", "Pernyataan bahwa lebih sering pada siang hari tidak tepat.")
  ])}
  `),

  "2024-042": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("レビー小体型認知症では、認知症症状だけでなくパーキンソン症状がみられることがあります。", "Pada demensia Lewy body, selain gejala demensia, dapat muncul gejala parkinsonisme."),
    sentence("パーキンソン症状には、動作が遅い、筋肉がこわばる、小刻み歩行、すくみ足などがあります。", "Gejala parkinsonisme meliputi gerakan lambat, kekakuan otot, langkah kecil-kecil, dan sulit memulai langkah."),
    sentence("そのため、最初の一歩が出にくく小刻みに歩く状態が適切です。", "Karena itu, sulit memulai langkah pertama dan berjalan dengan langkah kecil adalah jawaban yang tepat.")
  ])}
  ${choice("Pilihan 1", "足が痛くて休みながら歩く", "is-wrong", [
    sentence("歩くと足が痛くなり休む歩き方は、間欠性跛行などでみられます。", "Nyeri kaki saat berjalan lalu perlu istirahat dapat terlihat pada klaudikasio intermiten."),
    sentence("レビー小体型認知症に特徴的な歩行障害ではありません。", "Ini bukan gangguan berjalan khas demensia Lewy body.")
  ])}
  ${choice("Pilihan 2", "一歩目が出にくく小刻みに歩く", "is-correct", [
    sentence("レビー小体型認知症では、パーキンソン症状としてすくみ足や小刻み歩行がみられます。", "Pada demensia Lewy body, freezing gait dan langkah kecil dapat muncul sebagai gejala parkinsonisme."),
    sentence("最初の一歩が出にくいことも特徴的です。", "Sulit mengeluarkan langkah pertama juga merupakan ciri khas."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "酔っぱらったように歩く", "is-wrong", [
    sentence("酔ったような歩き方は、小脳障害など別の原因でみられることがあります。", "Gaya berjalan seperti mabuk dapat terlihat pada gangguan serebelum atau penyebab lain."),
    sentence("レビー小体型認知症に最も特徴的とはいえません。", "Ini bukan yang paling khas untuk demensia Lewy body.")
  ])}
  ${choice("Pilihan 4", "つま先を引きずる", "is-wrong", [
    sentence("下肢を伸ばしてつま先を引きずる歩き方は、痙性歩行などで考えます。", "Berjalan dengan tungkai kaku dan menyeret ujung kaki lebih mengarah ke gaya berjalan spastik."),
    sentence("レビー小体型認知症の典型的な歩行ではありません。", "Ini bukan gaya berjalan tipikal demensia Lewy body.")
  ])}
  ${choice("Pilihan 5", "腰を左右に振って歩く", "is-wrong", [
    sentence("腰を左右に振る歩き方は、筋力低下や股関節周囲の問題などでみられます。", "Gaya berjalan dengan pinggul bergoyang dapat terlihat pada kelemahan otot atau masalah sekitar panggul."),
    sentence("レビー小体型認知症に特徴的な説明ではありません。", "Ini bukan penjelasan khas demensia Lewy body.")
  ])}
  `),

  "2024-043": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("若年性認知症は、65歳未満で発症する認知症です。", "Demensia onset muda adalah demensia yang muncul sebelum usia 65 tahun."),
    sentence("働き盛りの年代で発症するため、仕事、家計、家族の役割に大きな影響が出ます。", "Karena muncul pada usia produktif, dampaknya besar pada pekerjaan, ekonomi keluarga, dan peran dalam keluarga."),
    sentence("そのため、高齢の認知症に比べて就労支援が必要になることが多いです。", "Karena itu, dibanding demensia lansia, dukungan kerja lebih sering dibutuhkan.")
  ])}
  ${choice("Pilihan 1", "進行は緩やかなことが多い", "is-wrong", [
    sentence("若年性認知症は、高齢者の認知症より進行が早い場合があります。", "Demensia onset muda dapat berkembang lebih cepat daripada demensia pada lansia."),
    sentence("進行が緩やかなことが多いという説明は適切ではありません。", "Tidak tepat mengatakan perkembangannya umumnya lebih lambat.")
  ])}
  ${choice("Pilihan 2", "女性の発症者が多い", "is-wrong", [
    sentence("若年性認知症では、男性の発症が比較的多いとされています。", "Pada demensia onset muda, kasus pada laki-laki relatif lebih banyak."),
    sentence("男性より女性が多いという説明は適切ではありません。", "Pernyataan bahwa perempuan lebih banyak daripada laki-laki tidak tepat.")
  ])}
  ${choice("Pilihan 3", "30歳代の有病率が高い", "is-wrong", [
    sentence("若年性認知症は、30歳代より50歳代で多くなります。", "Demensia onset muda lebih banyak pada usia 50-an daripada 30-an."),
    sentence("50歳代より30歳代の有病率が高いという説明は誤りです。", "Pernyataan bahwa prevalensi usia 30-an lebih tinggi daripada 50-an salah.")
  ])}
  ${choice("Pilihan 4", "特定健康診査で発見されることが多い", "is-wrong", [
    sentence("若年性認知症は、初期には物忘れや性格変化などとして見え、発見が遅れることがあります。", "Pada awalnya demensia onset muda dapat tampak sebagai lupa atau perubahan kepribadian, sehingga penemuan bisa terlambat."),
    sentence("特定健康診査で多く発見されるとはいえません。", "Tidak tepat mengatakan banyak ditemukan lewat pemeriksaan kesehatan khusus.")
  ])}
  ${choice("Pilihan 5", "就労支援が必要になることが多い", "is-correct", [
    sentence("若年性認知症は、仕事をしている年代で発症することがあります。", "Demensia onset muda dapat muncul pada usia ketika seseorang masih bekerja."),
    sentence("仕事の継続、退職後の生活、収入の問題などへの支援が必要になります。", "Dibutuhkan dukungan terkait kelanjutan kerja, kehidupan setelah berhenti kerja, dan masalah penghasilan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-044": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Lさんは、夫が外出すると『外で女性に会っている』と思い込んで興奮しています。", "L menjadi gelisah karena meyakini suaminya bertemu perempuan di luar saat suaminya pergi."),
    sentence("事実とは異なる内容を強く信じ込むことを妄想といいます。", "Meyakini kuat sesuatu yang tidak sesuai fakta disebut delusi."),
    sentence("配偶者の浮気を疑う妄想は、嫉妬妄想です。", "Delusi yang mencurigai pasangan berselingkuh disebut delusi cemburu.")
  ])}
  ${choice("Pilihan 1", "誤認", "is-wrong", [
    sentence("誤認は、物や人、状況を誤って認識することです。", "Misidentifikasi berarti salah mengenali benda, orang, atau situasi."),
    sentence("今回のように夫の不貞を思い込む状態とは違います。", "Ini berbeda dari kondisi meyakini suami berselingkuh.")
  ])}
  ${choice("Pilihan 2", "観念失行", "is-wrong", [
    sentence("観念失行は、目的に合った一連の動作ができなくなる状態です。", "Apraxia ideasional adalah kondisi sulit melakukan rangkaian gerakan sesuai tujuan."),
    sentence("例として、道具の使い方が分からなくなるなどがあります。", "Contohnya adalah tidak dapat menggunakan alat dengan benar."),
    sentence("夫の外出を浮気と思い込む症状ではありません。", "Ini bukan gejala meyakini kepergian suami sebagai perselingkuhan.")
  ])}
  ${choice("Pilihan 3", "嫉妬妄想", "is-correct", [
    sentence("嫉妬妄想は、配偶者や恋人が浮気していると思い込む妄想です。", "Delusi cemburu adalah delusi bahwa pasangan atau kekasih berselingkuh."),
    sentence("Lさんは、夫が外で女性に会っていると思い込んでいます。", "L meyakini suaminya bertemu perempuan di luar."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "視覚失認", "is-wrong", [
    sentence("視覚失認は、視力に大きな問題がなくても、見たものを認識できない状態です。", "Agnosia visual adalah kondisi tidak mampu mengenali sesuatu yang dilihat walaupun penglihatan relatif ada."),
    sentence("今回の症状とは合いません。", "Ini tidak sesuai dengan gejala pada kasus ini.")
  ])}
  ${choice("Pilihan 5", "幻視", "is-wrong", [
    sentence("幻視は、実際にはないものが見える症状です。", "Halusinasi visual adalah melihat sesuatu yang sebenarnya tidak ada."),
    sentence("Lさんは何かを見ているのではなく、夫の浮気を思い込んでいます。", "L bukan sedang melihat sesuatu, tetapi meyakini suaminya berselingkuh."),
    sentence("そのため幻視ではありません。", "Karena itu, ini bukan halusinasi visual.")
  ])}
  `),

  "2024-045": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("認知機能障害には、記憶障害、遂行機能障害、失認、視空間認知障害などがあります。", "Gangguan fungsi kognitif mencakup gangguan memori, gangguan fungsi eksekutif, agnosia, gangguan visuospasial, dan lainnya."),
    sentence("相貌失認は、顔を見ても誰なのか分かりにくくなる症状です。", "Prosopagnosia adalah gejala ketika seseorang sulit mengenali siapa orangnya walaupun melihat wajah."),
    sentence("そのため、目の前の家族が分からないという生活への影響につながります。", "Karena itu, dampaknya bisa berupa tidak mengenali anggota keluarga yang ada di depan mata.")
  ])}
  ${choice("Pilihan 1", "遂行機能障害で自宅が分からない", "is-wrong", [
    sentence("遂行機能障害は、計画を立てて順序よく実行することが難しくなる障害です。", "Gangguan fungsi eksekutif adalah kesulitan membuat rencana dan melaksanakan langkah-langkah secara teratur."),
    sentence("自宅が分からないことは、見当識障害などで考えます。", "Tidak tahu rumah sendiri lebih mengarah ke gangguan orientasi.")
  ])}
  ${choice("Pilihan 2", "記憶障害で食事を食べない", "is-wrong", [
    sentence("記憶障害は、覚える、思い出すことが難しくなる障害です。", "Gangguan memori adalah kesulitan mengingat atau memanggil kembali informasi."),
    sentence("出された食事を食べないことを、記憶障害だけで説明するのは適切ではありません。", "Tidak tepat menjelaskan tidak makan makanan yang disajikan hanya sebagai gangguan memori.")
  ])}
  ${choice("Pilihan 3", "相貌失認で家族が分からない", "is-correct", [
    sentence("相貌失認では、顔の特徴を認識しにくくなります。", "Pada prosopagnosia, seseorang sulit mengenali ciri wajah."),
    sentence("そのため、目の前にいる家族の顔が分からないことがあります。", "Karena itu, ia bisa tidak mengenali wajah keluarga yang berada di depannya."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "視空間認知障害で日付が分からない", "is-wrong", [
    sentence("視空間認知障害は、空間や位置関係を把握しにくくなる障害です。", "Gangguan visuospasial adalah kesulitan memahami ruang dan hubungan posisi."),
    sentence("今日の日付が分からないことは、見当識障害に近い症状です。", "Tidak tahu tanggal hari ini lebih dekat dengan gangguan orientasi.")
  ])}
  ${choice("Pilihan 5", "病識低下でうつ状態になりやすい", "is-wrong", [
    sentence("病識低下は、自分の病気や症状を十分に理解しにくくなることです。", "Penurunan insight berarti sulit memahami penyakit atau gejala diri sendiri."),
    sentence("うつ状態になりやすいことを、病識低下だけで説明するのは適切ではありません。", "Tidak tepat menjelaskan kecenderungan depresi hanya dari penurunan insight.")
  ])}
  `),

  "2024-046": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("バリデーションは、認知症の人の言葉や行動を意味あるものとして受け止め、感情に寄り添うコミュニケーション方法です。", "Validation adalah metode komunikasi yang menerima kata dan perilaku orang dengan demensia sebagai sesuatu yang bermakna dan mendekati perasaannya."),
    sentence("相手の動きや感情に合わせる技法としては、ミラーリングとカリブレーションが該当します。", "Teknik yang menyesuaikan diri dengan gerakan dan emosi orang tersebut adalah mirroring dan calibration."),
    sentence("この問題は2つ選ぶ形式なので、4と5が正解です。", "Soal ini meminta dua jawaban, jadi pilihan 4 dan 5 benar.")
  ])}
  ${choice("Pilihan 1", "センタリング", "is-wrong", [
    sentence("センタリングは、介護する側が気持ちを落ち着け、精神を集中させることです。", "Centering adalah ketika pemberi介護 menenangkan diri dan memusatkan perhatian."),
    sentence("相手の動きや感情に合わせる技法ではありません。", "Ini bukan teknik menyesuaikan diri dengan gerakan dan emosi lawan.")
  ])}
  ${choice("Pilihan 2", "リフレージング", "is-wrong", [
    sentence("リフレージングは、相手が言った重要な言葉を繰り返す技法です。", "Rephrasing adalah teknik mengulang kata penting yang diucapkan lawan."),
    sentence("言葉への対応であり、動きや感情に合わせる技法ではありません。", "Ini respons terhadap kata-kata, bukan teknik menyesuaikan gerak atau emosi.")
  ])}
  ${choice("Pilihan 3", "レミニシング", "is-wrong", [
    sentence("レミニシングは、昔の話を思い出して語る回想法です。", "Reminiscing adalah metode mengenang dan membicarakan masa lalu."),
    sentence("相手の動きや感情に合わせる技法ではありません。", "Ini bukan teknik menyesuaikan diri dengan gerakan dan emosi lawan.")
  ])}
  ${choice("Pilihan 4", "ミラーリング", "is-correct", [
    sentence("ミラーリングは、相手の表情や動作を鏡のように合わせる技法です。", "Mirroring adalah teknik menyamakan ekspresi dan gerakan seperti cermin."),
    sentence("相手の感情を分かち合う効果が期待されます。", "Teknik ini diharapkan membantu berbagi dan memahami emosi lawan."),
    sentence("この選択肢は正解です。", "Pilihan ini benar.")
  ])}
  ${choice("Pilihan 5", "カリブレーション", "is-correct", [
    sentence("カリブレーションは、相手の表情、呼吸、姿勢などから感情を読み取り、合わせていく技法です。", "Calibration adalah teknik mengamati ekspresi, napas, postur, dan tanda tubuh lain untuk membaca serta menyesuaikan diri dengan emosi lawan."),
    sentence("認知症の人の動きや感情に合わせる技法として適切です。", "Ini tepat sebagai teknik menyesuaikan diri dengan gerakan dan emosi orang dengan demensia."),
    sentence("この選択肢も正解です。", "Pilihan ini juga benar.")
  ])}
  `),

  "2024-047": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Mさんは入居して3日目で、新しい環境にまだ慣れていません。", "M baru tiga hari masuk group home dan belum terbiasa dengan lingkungan baru."),
    sentence("夕食後に『家に帰ります』と訴える背景には、生活歴、不安、役割意識などの理由がある可能性があります。", "Di balik ucapan 'saya mau pulang' setelah makan malam, mungkin ada alasan seperti riwayat hidup, rasa cemas, atau perasaan memiliki peran di rumah."),
    sentence("介護を検討するときは、まず本人が何を訴えているのかを丁寧に見ることが優先です。", "Saat mempertimbangkan perawatan, prioritas pertama adalah memahami dengan cermat apa yang sedang ia keluhkan.")
  ])}
  ${choice("Pilihan 1", "Mさんが訴えている内容", "is-correct", [
    sentence("認知症の人の訴えには、本人なりの意味や理由があります。", "Keluhan orang dengan demensia memiliki makna dan alasan menurut dirinya."),
    sentence("『帰りたい』という言葉の背景を、生活歴や不安からアセスメントすることが大切です。", "Penting mengasesmen latar belakang ucapan 'ingin pulang' dari riwayat hidup dan kecemasannya."),
    sentence("この選択肢が最も適切です。", "Pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 2", "日中の過ごし方", "is-wrong", [
    sentence("日中の過ごし方も情報としては大切です。", "Cara M menghabiskan siang hari juga penting sebagai informasi."),
    sentence("しかし、この場面で最優先するのは、Mさんが訴えている内容とその理由です。", "Namun dalam situasi ini, yang paling diprioritaskan adalah isi keluhan M dan alasannya.")
  ])}
  ${choice("Pilihan 3", "ほかの利用者が落ち着かないこと", "is-wrong", [
    sentence("ほかの利用者が落ち着かなくなったことも対応上の問題です。", "Pengguna layanan lain menjadi gelisah juga merupakan masalah dalam penanganan."),
    sentence("しかし、まずMさん本人がなぜ落ち着かないのかを考える必要があります。", "Namun pertama-tama perlu dipahami mengapa M sendiri menjadi tidak tenang.")
  ])}
  ${choice("Pilihan 4", "対応に困ったこと", "is-wrong", [
    sentence("職員が対応に困ったことだけを中心にすると、支援者側の都合に偏ります。", "Jika hanya berfokus pada kesulitan staf, pendekatan menjadi terlalu berpusat pada pemberi bantuan."),
    sentence("本人の訴えと背景を優先して考えることが必要です。", "Yang perlu diprioritaskan adalah keluhan dan latar belakang orangnya.")
  ])}
  ${choice("Pilihan 5", "薬が効かなかったこと", "is-wrong", [
    sentence("薬の効果も医療職と確認する必要はあります。", "Efek obat memang perlu dikonfirmasi bersama tenaga medis."),
    sentence("しかし、まず薬で抑えるより、本人の訴えを理解し介護方法を考えることが優先です。", "Namun sebelum menekan gejala dengan obat, prioritasnya adalah memahami keluhan orang tersebut dan memikirkan cara perawatan.")
  ])}
  `),

  "2024-048": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんの妻は在宅介護を続けたいが、数日間入院する必要があります。", "Istri A ingin melanjutkan perawatan di rumah, tetapi ia perlu dirawat di rumah sakit selama beberapa hari."),
    sentence("その間、主な介護者が不在になるため、短期間だけ泊まりで利用できるサービスが必要です。", "Selama itu, pengasuh utama tidak ada, sehingga dibutuhkan layanan menginap sementara untuk waktu singkat."),
    sentence("この場合は、短期入所生活介護（ショートステイ）が最も適切です。", "Dalam kasus ini, short stay atau短期入所生活介護 adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "認知症対応型デイサービス", "is-wrong", [
    sentence("認知症対応型通所介護は、日中に通って利用するサービスです。", "Day service khusus demensia adalah layanan yang digunakan dengan datang pada siang hari."),
    sentence("夕方には自宅へ戻るため、妻の入院中の夜間介護には対応できません。", "Karena pulang ke rumah pada sore hari, layanan ini tidak mencukupi untuk perawatan malam saat istri dirawat.")
  ])}
  ${choice("Pilihan 2", "短期入所生活介護", "is-correct", [
    sentence("短期入所生活介護は、短期間施設に泊まって介護を受けるサービスです。", "短期入所生活介護 adalah layanan tinggal sementara di fasilitas untuk menerima perawatan."),
    sentence("介護者が入院する数日間の支援に合っています。", "Layanan ini sesuai untuk beberapa hari ketika pengasuh utama dirawat."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "認知症高齢者グループホーム", "is-wrong", [
    sentence("認知症対応型共同生活介護は、グループホームで継続的に生活する入居サービスです。", "Group home demensia adalah layanan hunian untuk tinggal secara berkelanjutan."),
    sentence("数日間だけ介護者不在を補う目的には合いません。", "Ini tidak cocok untuk menggantikan pengasuh hanya selama beberapa hari.")
  ])}
  ${choice("Pilihan 4", "特定施設入居者生活介護", "is-wrong", [
    sentence("特定施設入居者生活介護は、有料老人ホームなどに入居して受けるサービスです。", "特定施設入居者生活介護 adalah layanan bagi penghuni fasilitas seperti panti lansia berbayar."),
    sentence("短期間の泊まり支援ではなく、入居を前提としたサービスです。", "Ini layanan berbasis tinggal di fasilitas, bukan short stay sementara.")
  ])}
  ${choice("Pilihan 5", "介護老人福祉施設", "is-wrong", [
    sentence("介護老人福祉施設は、いわゆる特別養護老人ホームなどの長期入所施設です。", "介護老人福祉施設 adalah fasilitas hunian jangka panjang seperti特別養護老人ホーム."),
    sentence("妻の数日間の入院に対応するサービスとしては、ショートステイのほうが適切です。", "Untuk menangani rawat inap istri selama beberapa hari, short stay lebih tepat.")
  ])}
  `),

  "2024-049": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ノーマライゼーションは、障害があっても普通の生活を地域で送れるようにする考え方です。", "Normalisasi adalah gagasan agar orang dengan disabilitas tetap dapat menjalani kehidupan normal di masyarakat."),
    sentence("いわゆる1959年法は、デンマークで制定された知的障害者福祉法を指します。", "Yang disebut hukum 1959 merujuk pada undang-undang kesejahteraan penyandang disabilitas intelektual yang dibuat di Denmark."),
    sentence("この法律にノーマライゼーションの原理が盛り込まれました。", "Prinsip normalisasi dimasukkan dalam undang-undang ini."),
    sentence("したがって、最初の国はデンマークです。", "Karena itu, negara pertama yang benar adalah Denmark.")
  ])}
  ${choice("Pilihan 1", "デンマーク", "is-correct", [
    sentence("1959年法は、デンマークで成立しました。", "Hukum 1959 disahkan di Denmark."),
    sentence("バンク・ミケルセンがノーマライゼーションの考え方を提唱したことでも知られます。", "Denmark juga dikenal melalui Bank-Mikkelsen yang mengemukakan gagasan normalisasi."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "イギリス", "is-wrong", [
    sentence("イギリスにもノーマライゼーションの考え方は広がりました。", "Gagasan normalisasi juga menyebar ke Inggris."),
    sentence("しかし、1959年法を最初に制定した国ではありません。", "Namun Inggris bukan negara pertama yang menetapkan hukum 1959 tersebut.")
  ])}
  ${choice("Pilihan 3", "アメリカ", "is-wrong", [
    sentence("アメリカでは、ヴォルフェンスベルガーがノーマライゼーションの考え方を広めました。", "Di Amerika, Wolfensberger menyebarkan gagasan normalisasi."),
    sentence("しかし、1959年法の最初の国ではありません。", "Namun Amerika bukan negara pertama dari hukum 1959.")
  ])}
  ${choice("Pilihan 4", "スウェーデン", "is-wrong", [
    sentence("スウェーデンでは、ニィリエがノーマライゼーションの8つの原理を示しました。", "Di Swedia, Nirje menjelaskan delapan prinsip normalisasi."),
    sentence("ただし、1959年法を制定した最初の国はデンマークです。", "Tetapi negara pertama yang menetapkan hukum 1959 adalah Denmark.")
  ])}
  ${choice("Pilihan 5", "ノルウェー", "is-wrong", [
    sentence("ノルウェーにもノーマライゼーションの考え方は広がりました。", "Gagasan normalisasi juga menyebar ke Norwegia."),
    sentence("しかし、1959年法を制定した国ではありません。", "Namun Norwegia bukan negara yang menetapkan hukum 1959 tersebut.")
  ])}
  `),

  "2024-050": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("法定後見制度では、判断能力が不十分な人を支援するために成年後見人等が選任されます。", "Dalam sistem perwalian hukum, wali dewasa dan sejenisnya dipilih untuk mendukung orang yang kemampuan menilainya tidak memadai."),
    sentence("成年後見人等を選任する機関は家庭裁判所です。", "Lembaga yang memilih wali dewasa adalah家庭裁判所."),
    sentence("市町村長は申立てを行うことがありますが、選任する立場ではありません。", "Kepala pemerintah kota/desa dapat mengajukan permohonan, tetapi bukan pihak yang memilih wali.")
  ])}
  ${choice("Pilihan 1", "法務局", "is-wrong", [
    sentence("法務局は、登記や人権擁護などを扱う機関です。", "法務局 menangani pendaftaran hukum dan perlindungan hak asasi, antara lain."),
    sentence("成年後見人等を選任する機関ではありません。", "Ini bukan lembaga yang memilih wali dewasa.")
  ])}
  ${choice("Pilihan 2", "家庭裁判所", "is-correct", [
    sentence("家庭裁判所は、後見開始の審判を行い、成年後見人等を選任します。", "Pengadilan keluarga memutus mulai perwalian dan memilih wali dewasa."),
    sentence("法定後見制度では、この役割を家庭裁判所が担います。", "Dalam sistem perwalian hukum, peran ini dipegang oleh pengadilan keluarga."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "都道府県知事", "is-wrong", [
    sentence("都道府県知事は、成年後見人等を選任する機関ではありません。", "Gubernur prefektur bukan lembaga yang memilih wali dewasa."),
    sentence("後見人の選任は家庭裁判所が行います。", "Pemilihan wali dilakukan oleh pengadilan keluarga.")
  ])}
  ${choice("Pilihan 4", "市町村長", "is-wrong", [
    sentence("市町村長は、必要に応じて後見開始の申立てを行うことがあります。", "Kepala市町村 dapat mengajukan permohonan perwalian bila diperlukan."),
    sentence("しかし、成年後見人等を選任するのは家庭裁判所です。", "Namun yang memilih wali dewasa adalah pengadilan keluarga.")
  ])}
  ${choice("Pilihan 5", "福祉事務所", "is-wrong", [
    sentence("福祉事務所は、生活保護など生活福祉に関する相談や支援を行う機関です。", "福祉事務所 menangani konsultasi dan dukungan kesejahteraan hidup seperti生活保護."),
    sentence("成年後見人等を選任する機関ではありません。", "Ini bukan lembaga yang memilih wali dewasa.")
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
