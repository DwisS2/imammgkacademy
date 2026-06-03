import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html = "") {
  const marker = '<details class="kaigo-id-original">';
  const start = html.indexOf(marker);
  if (start === -1) return html;
  const summaryEnd = html.indexOf("</summary>", start);
  const end = html.lastIndexOf("</details>");
  if (summaryEnd === -1 || end === -1) return html;
  return html.slice(summaryEnd + "</summary>".length, end).trim();
}

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `
  <section class="${className}">
    <p><strong>${escapeHtml(title)}</strong></p>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return `
  <section class="kaigo-id-choice ${status === "BENAR" ? "is-correct" : "is-wrong"}">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">${status}</span>
      <strong>Pilihan ${escapeHtml(label)}. ${escapeHtml(heading)}</strong>
    </div>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml || "");
  const correct = question.choices.find((item) => item.id === question.correctChoiceId);

  return `
<div class="kaigo-id-explanation kaigo-id-manual">
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> ${escapeHtml(question.correctChoiceId)}. ${escapeHtml(correct?.html || "")}</p>
  </section>

  ${bodyHtml}

  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2025-002": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「Aさんが依頼する理由を、まず考えてみることが大切です」です。", "Jawaban yang benar adalah “penting untuk terlebih dahulu memikirkan alasan mengapa Aさん meminta hal itu.”"],
  ["介護の現場では、利用者の言葉や行動の背景にある「思い」や「理由」に目を向けることがとても大切です。", "Dalam praktik kaigo, sangat penting memperhatikan “perasaan” dan “alasan” yang ada di balik ucapan atau tindakan pengguna layanan."],
  ["今回のように、実習生が利用者からの依頼に戸惑っている場面では、頭ごなしに指示するのではなく、なぜそう言ったのかを一緒に考える姿勢が求められます。", "Dalam situasi seperti ini, ketika siswa praktik bingung karena permintaan pengguna layanan, yang dibutuhkan bukan langsung memberi perintah, tetapi sikap untuk bersama-sama memikirkan mengapa pengguna layanan mengatakan hal itu."],
  ["特に実習の場では、気づきや視点の広がりを促す助言が、成長につながるポイントになります。", "Khususnya dalam praktik lapangan, nasihat yang mendorong siswa menyadari sesuatu dan memperluas sudut pandang akan menjadi poin penting untuk pertumbuhan."],
  ["「自立支援」とは、やみくもに「やらせる」ことではなく、その人の状態に応じた「今できること」を大切にすることだと覚えておきましょう。", "Ingatlah bahwa “dukungan kemandirian” bukan berarti memaksa orang melakukan sesuatu begitu saja, tetapi menghargai “hal yang saat ini bisa dilakukan” sesuai kondisi orang tersebut."],
])}
${choice("1", "「Aさんの腕は痛くないので、気にしないでください」", "SALAH", [
  ["本人が「痛い」と言っているのに、それを否定するのは尊厳や信頼関係を損なう対応です。", "Ketika orangnya sendiri mengatakan “sakit”, menyangkal hal itu adalah respons yang merusak martabat dan hubungan saling percaya."],
  ["まずは訴えを受け止めることが基本です。", "Dasarnya adalah menerima terlebih dahulu keluhan yang disampaikan."],
])}
${choice("2", "「どのようなときも、Aさん自身で行ってもらうことが必要です」", "SALAH", [
  ["自立支援は重要ですが、「どのようなときも」という表現は柔軟性を欠いています。", "Dukungan kemandirian memang penting, tetapi ungkapan “dalam keadaan apa pun” kurang fleksibel."],
  ["その日の体調や気持ちをふまえた対応が必要です。", "Respons perlu mempertimbangkan kondisi fisik dan perasaan orang tersebut pada hari itu."],
])}
${choice("3", "「ご家族から自分で行うように、言われています」", "SALAH", [
  ["ご家族の意向も大切ですが、介護の中心はあくまで本人です。", "Keinginan keluarga juga penting, tetapi pusat kaigo tetaplah orangnya sendiri."],
  ["本人の意思や状態を優先する視点が求められます。", "Dibutuhkan sudut pandang yang memprioritaskan keinginan dan kondisi orang tersebut."],
])}
${choice("4", "「それは自立につながらないので、車いすを押さないでください」", "SALAH", [
  ["一見正しそうですが、体調の変化や訴えを無視してまで自立を優先するのは本末転倒です。", "Sekilas terlihat benar, tetapi memprioritaskan kemandirian sampai mengabaikan perubahan kondisi tubuh atau keluhan adalah kebalikan dari tujuan sebenarnya."],
  ["支援には安全や安心の視点も欠かせません。", "Dalam dukungan, sudut pandang keselamatan dan rasa aman juga tidak boleh diabaikan."],
])}
${choice("5", "「Aさんが依頼する理由を、まず考えてみることが大切です」", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["利用者の言動の背景にある理由を見つめる視点は、支援の質を高めるうえでとても重要です。", "Sudut pandang untuk melihat alasan di balik ucapan dan tindakan pengguna layanan sangat penting untuk meningkatkan kualitas dukungan."],
  ["実習生にもその視点を育てる声かけが必要ですね。", "Siswa praktik juga perlu diberi arahan agar sudut pandang seperti itu berkembang."],
])}
${section("Kesimpulan", [
  ["利用者の行動には、必ず何らかの理由があります。", "Tindakan pengguna layanan selalu memiliki alasan tertentu."],
  ["その理由に気づかず、「やるべきことだから」「本人のためだから」と決めつけてしまうと、本当の支援からは離れてしまいます。", "Jika kita tidak menyadari alasan itu lalu memutuskan sendiri “karena ini harus dilakukan” atau “karena ini demi orangnya”, kita justru menjauh dari dukungan yang sebenarnya."],
  ["この問題では、実習指導者の立場からの助言が問われています。", "Dalam soal ini, yang ditanyakan adalah nasihat dari posisi pembimbing praktik."],
  ["答えを与えるより「考えるきっかけ」を与えることが正解につながるポイントです。", "Poin yang mengarah pada jawaban benar adalah memberi “pemicu untuk berpikir”, bukan sekadar memberi jawaban."],
  ["「この人はなぜ、そうしたのか？」", "“Mengapa orang ini melakukan hal itu?”"],
  ["そんな問いを忘れずに持っておきたいですね。", "Pertanyaan seperti itu perlu selalu kita ingat."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-003": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「 自己同一性の確立とは、自分とは何かという認識をもつことである」です。", "Jawaban yang benar adalah “pembentukan identitas diri berarti memiliki pemahaman tentang siapa diri sendiri.”"],
  ["自己同一性（アイデンティティ）とは、「自分は何者なのか」「自分らしさとは何か」といった自分自身への一貫した認識をもつことを指します。", "Identitas diri berarti memiliki pemahaman yang konsisten tentang diri sendiri, seperti “siapa saya” dan “apa yang membuat saya menjadi diri saya.”"],
  ["心理学者エリクソンは、これを思春期の重要な発達課題として位置づけており、介護福祉士試験でもよく出題されるキーワードです。", "Psikolog Erikson menempatkan hal ini sebagai tugas perkembangan penting pada masa remaja, dan ini adalah kata kunci yang sering muncul dalam ujian介護福祉士."],
  ["似たような言葉が多いテーマだからこそ、定義をしっかり理解し、言葉の意味を取り違えないことが大切です。", "Karena tema ini memiliki banyak istilah yang mirip, penting untuk memahami definisinya dengan baik dan tidak keliru menangkap arti kata."],
  ["特に「自己覚知」や「自我」などは、イメージしやすいので、正確な理解を問われやすいですよ。", "Terutama istilah seperti “kesadaran diri” dan “ego” mudah dibayangkan secara umum, sehingga pemahaman yang tepat sering diuji."],
])}
${choice("1", "自己愛とは、自分という存在を、他人と区別して意識することである。", "SALAH", [
  ["これは自己認識に近い説明です。", "Ini lebih dekat dengan penjelasan tentang pengenalan diri."],
  ["自己愛は、自分自身を大切に思い、受け入れる感情のことを意味します。", "Self-love berarti perasaan menghargai dan menerima diri sendiri."],
])}
${choice("2", "自己同一性の確立とは、自分とは何かという認識をもつことである。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["これは、自分自身に対する一貫した理解をもち、それを確立していく過程を表しています。", "Ini menunjukkan proses memiliki pemahaman yang konsisten tentang diri sendiri dan membentuknya."],
  ["エリクソンの理論でも非常に重要な概念です。", "Dalam teori Erikson, ini juga merupakan konsep yang sangat penting."],
])}
${choice("3", "自我とは、日常行動に影響を与える、表面化していない意識のことである。", "SALAH", [
  ["この説明は、無意識の特徴を表しています。", "Penjelasan ini menggambarkan ciri-ciri ketidaksadaran."],
  ["自我（エゴ）は、意識的に行動を調整し、現実と折り合いをつける働きをする領域です。", "Ego adalah bagian yang secara sadar mengatur tindakan dan menyesuaikannya dengan realitas."],
])}
${choice("4", "自己覚知とは、コミュニケーションにおいて自分について話すことである。", "SALAH", [
  ["自己覚知とは、自分の感情や価値観、思考の癖を理解していることを指します。", "Kesadaran diri berarti memahami perasaan, nilai, dan pola pikir diri sendiri."],
  ["話すことではなく、「自分を知ること」が本質です。", "Intinya bukan berbicara tentang diri sendiri, tetapi “mengenal diri sendiri.”"],
])}
${choice("5", "自己中心性とは、自分の意思で自分の行動をコントロールすることである。", "SALAH", [
  ["これは自己決定や自己統制に関する説明に近いですね。", "Ini lebih dekat dengan penjelasan tentang keputusan diri atau pengendalian diri."],
  ["自己中心性とは、他者の視点を考慮できず、自分本位に行動してしまう傾向を指します。", "Egosentrisme berarti kecenderungan bertindak berdasarkan diri sendiri tanpa mampu mempertimbangkan sudut pandang orang lain."],
])}
${section("Kesimpulan", [
  ["心理系の用語は、日常語の印象に引っ張られやすいのが特徴です。", "Istilah psikologi mudah dipengaruhi oleh kesan bahasa sehari-hari."],
  ["「なんとなくそれっぽい」選択肢に惑わされないためにも、言葉の意味を正確に覚えておくことがとても大切です。", "Agar tidak tertipu oleh pilihan yang “terdengar benar”, sangat penting mengingat arti istilah secara tepat."],
  ["特に「自己○○」という語句はたくさん出てきますが、その言葉が「何を指しているのか」をイメージしながら読むことで、選びやすくなりますよ。", "Khususnya banyak istilah yang dimulai dengan “自己...”, jadi akan lebih mudah memilih jawaban jika membaca sambil membayangkan apa yang ditunjuk oleh istilah itu."],
  ["焦らず、意味の本質を捉えていきましょう。", "Jangan terburu-buru; pahami inti maknanya."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-004": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「双方向のやり取り」です。", "Jawaban yang benar adalah “interaksi dua arah.”"],
  ["介護福祉職に求められるコミュニケーションは、一方的に話しかけることではなく、相手の反応を受け止めながら「やり取り」を重ねることが基本です。", "Komunikasi yang dibutuhkan dari tenaga kaigo bukan berbicara sepihak, tetapi membangun pertukaran sambil menerima respons lawan bicara."],
  ["今回のように、あいづちを打ちながら話を引き出そうとする対応は、まさに双方向のやり取り＝対話を意識した関わりといえます。", "Respons seperti dalam soal, yaitu memberi tanggapan kecil sambil menarik pembicaraan dari Aさん, dapat disebut interaksi dua arah atau keterlibatan yang sadar akan dialog."],
  ["特に、初対面や緊張している利用者との関係づくりでは、無理に話させるのではなく、安心して話せる雰囲気づくりが何より大切です。", "Terutama saat membangun hubungan dengan pengguna layanan yang baru pertama bertemu atau sedang tegang, yang paling penting adalah menciptakan suasana aman untuk berbicara, bukan memaksa orang berbicara."],
  ["あいづちやうなずきには、「ちゃんと聞いていますよ」というメッセージが込められているのです。", "Aizuchi dan anggukan mengandung pesan “saya mendengarkan dengan baik.”"],
])}
${choice("1", "互いの自己開示", "SALAH", [
  ["自己開示とは、自分の内面を相手に伝えることです。", "Membuka diri berarti menyampaikan isi batin diri sendiri kepada orang lain."],
  ["今回は、Aさんの話を引き出すことが目的であり、「互いの」という状況ではありません。", "Dalam soal ini, tujuannya adalah menarik pembicaraan dari Aさん, bukan situasi saling membuka diri."],
])}
${choice("2", "コミュニケーション能力の評価", "SALAH", [
  ["評価するための会話ではなく、信頼関係を築くための会話です。", "Ini bukan percakapan untuk menilai kemampuan komunikasi, melainkan percakapan untuk membangun hubungan saling percaya."],
  ["Aさんの様子を見ながら、無理なく対話を広げようとしています。", "Tenaga kaigo berusaha memperluas dialog secara wajar sambil melihat kondisi Aさん."],
])}
${choice("3", "感覚機能の低下への配慮", "SALAH", [
  ["Aさんが戸惑っている様子は見られますが、感覚機能の低下（視覚・聴覚の障害）についての記載はありません。", "Memang terlihat Aさん kebingungan, tetapi tidak ada keterangan tentang penurunan fungsi sensorik seperti gangguan penglihatan atau pendengaran."],
  ["状況と合いません。", "Jadi ini tidak sesuai dengan situasinya."],
])}
${choice("4", "認知機能の改善", "SALAH", [
  ["認知症や記憶障害などの問題には触れられておらず、会話を通して関係を築くことが主な目的です。", "Soal tidak menyebut masalah seperti demensia atau gangguan memori; tujuan utamanya adalah membangun hubungan melalui percakapan."],
])}
${choice("5", "双方向のやり取り", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["あいづちを打ちながら、相手の話を引き出す姿勢は、まさに「対話」を意識した双方向のコミュニケーションです。", "Sikap memberi aizuchi sambil menarik pembicaraan dari lawan bicara adalah komunikasi dua arah yang benar-benar memperhatikan dialog."],
  ["これは介護の現場で非常に重視される基本姿勢です。", "Ini adalah sikap dasar yang sangat ditekankan di lapangan kaigo."],
])}
${section("Kesimpulan", [
  ["介護におけるコミュニケーションは、「話す力」よりも「聴く力」や「引き出す力」が大切です。", "Dalam komunikasi kaigo, yang penting bukan hanya kemampuan berbicara, tetapi kemampuan mendengarkan dan menarik cerita dari lawan bicara."],
  ["特に新しい環境に入ったばかりの方には、無理に話をさせるのではなく、相手のペースを大切にする対応が求められます。", "Terutama untuk orang yang baru masuk ke lingkungan baru, respons yang dibutuhkan adalah menghargai ritme orang tersebut, bukan memaksanya berbicara."],
  ["選択肢で迷ったら、「一方的になっていないか？ 相手の気持ちに寄り添えているか？」を考えてみてください。", "Jika bingung memilih, pikirkan: “Apakah ini sepihak?” dan “Apakah ini mendekati perasaan lawan bicara?”"],
  ["やり取りのキャッチボールができているかどうかが、答えを導くヒントになりますよ。", "Apakah ada saling lempar-tangkap dalam komunikasi menjadi petunjuk untuk menemukan jawabannya."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-005": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「介護福祉職として必要な能力や経験を明確にする」です。", "Jawaban yang benar adalah “memperjelas kemampuan dan pengalaman yang diperlukan sebagai tenaga kaigo.”"],
  ["キャリアパスとは、仕事を通じてどのように成長していくか、その道すじを描いたものです。", "Career path adalah gambaran jalur tentang bagaimana seseorang berkembang melalui pekerjaannya."],
  ["介護職においては、「どんな力を身につけていくか」「どんな経験を重ねていくか」を明確にすることが、キャリア形成の土台となります。", "Dalam pekerjaan kaigo, memperjelas “kemampuan apa yang perlu dipelajari” dan “pengalaman apa yang perlu dikumpulkan” menjadi dasar pembentukan karier."],
  ["たとえば、初任者研修から実務者研修、介護福祉士、認定介護福祉士と、段階的にスキルアップしていく流れが、キャリアパスの代表例です。", "Contohnya, alur peningkatan keterampilan secara bertahap dari pelatihan pemula, pelatihan praktisi,介護福祉士, sampai認定介護福祉士 adalah contoh umum career path."],
  ["つまり、「今の自分」から「なりたい自分」へつなげる「成長の設計図」ともいえますね。", "Dengan kata lain, career path dapat disebut “rancangan pertumbuhan” yang menghubungkan “diri saat ini” dengan “diri yang ingin dicapai.”"],
])}
${choice("1", "介護計画を作成するときのポイントを明確にする。", "SALAH", [
  ["これはケアの実施に関する技術的な内容であり、キャリアパスの「成長」や「経験の積み重ね」とは関係がありません。", "Ini adalah isi teknis tentang pelaksanaan care, sehingga tidak berkaitan dengan “pertumbuhan” atau “penumpukan pengalaman” dalam career path."],
])}
${choice("2", "介護福祉職の業務マニュアルを具体化する。", "SALAH", [
  ["マニュアルは業務の手順を統一するためのものです。", "Manual dibuat untuk menyamakan prosedur kerja."],
  ["職業人生の流れを示すキャリアパスとは別のものです。", "Itu berbeda dari career path yang menunjukkan alur perjalanan karier seseorang."],
])}
${choice("3", "利用サービスに応じて求められる関係書類を検討する。", "SALAH", [
  ["これは制度やサービスに関する事務的な対応を示すもので、キャリア形成とは結びつきません。", "Ini menunjukkan respons administratif terkait sistem atau layanan, sehingga tidak berhubungan dengan pembentukan karier."],
])}
${choice("4", "介護施設に必要な設備基準について確認する。", "SALAH", [
  ["設備基準は施設運営や法令遵守に関する内容です。", "Standar fasilitas berkaitan dengan operasional fasilitas dan kepatuhan hukum."],
  ["職員の成長やキャリアの流れには直接関係しません。", "Ini tidak berhubungan langsung dengan pertumbuhan staf atau alur karier."],
])}
${choice("5", "介護福祉職として必要な能力や経験を明確にする。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["まさにこれがキャリアパスの考え方そのものです。", "Inilah tepatnya cara berpikir career path."],
  ["どんな力が求められ、それをどう積み重ねていくかを明確にすることが、スキルアップや将来の目標につながります。", "Memperjelas kemampuan apa yang dibutuhkan dan bagaimana mengumpulkannya akan mengarah pada peningkatan keterampilan dan tujuan masa depan."],
])}
${section("Kesimpulan", [
  ["キャリアパスは、「人としてどう成長するか」「仕事を通じて何を積み重ねるか」を示すものです。", "Career path menunjukkan “bagaimana seseorang bertumbuh” dan “apa yang dikumpulkan melalui pekerjaan.”"],
  ["選択肢を見たときに、「仕事内容の話か」「人の成長の話か」を見極めると、迷わず選べるようになりますよ。", "Saat melihat pilihan, bedakan apakah itu berbicara tentang isi pekerjaan atau tentang pertumbuhan seseorang; ini membuat pilihan lebih mudah."],
  ["キーワードは、「能力・経験・段階的な成長」です。", "Kata kuncinya adalah “kemampuan, pengalaman, dan pertumbuhan bertahap.”"],
  ["これが見えたら、キャリアパスの話だと気づけます。", "Jika poin ini terlihat, kita bisa sadar bahwa itu adalah pembahasan career path."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-006": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「ユニットリーダーが気になっていることを詳しく聞く」です。", "Jawaban yang benar adalah “menanyakan secara rinci hal yang dikhawatirkan oleh unit leader.”"],
  ["この問題のテーマは「フォロワーシップ」です。", "Tema soal ini adalah followership."],
  ["フォロワーシップとは、リーダーにただ従うのではなく、その思いや意図をくみ取りながら、チームを支える積極的な姿勢のことです。", "Followership adalah sikap aktif mendukung tim sambil memahami pikiran dan maksud pemimpin, bukan sekadar mengikuti pemimpin."],
  ["今回の場面では、リーダーがC介護福祉職の変化に気づき、不安を感じています。", "Dalam situasi ini, leader menyadari perubahan pada C介護福祉職 dan merasa khawatir."],
  ["そんなとき、まず大切なのは、リーダーの視点にしっかり耳を傾け、状況を丁寧に把握することです。", "Pada saat seperti itu, yang pertama penting adalah mendengarkan sudut pandang leader dengan baik dan memahami situasi secara teliti."],
  ["「何が気になっているのか」「いつから様子が違うのか」など、情報を集めることが、次の行動につながります。", "Mengumpulkan informasi seperti “apa yang dikhawatirkan” dan “sejak kapan kondisinya berbeda” akan mengarah pada tindakan berikutnya."],
])}
${choice("1", "C介護福祉職に対して、元気を出すように励ます。", "SALAH", [
  ["励ましの気持ちは大切ですが、理由もわからず声をかけるのは逆効果になることもあります。", "Niat menyemangati memang penting, tetapi berbicara tanpa mengetahui alasannya bisa saja memberi efek sebaliknya."],
  ["まずは様子を見守り、背景を探ることが先です。", "Yang lebih dulu dilakukan adalah memperhatikan keadaan dan mencari latar belakangnya."],
])}
${choice("2", "ユニットリーダーが気になっていることを詳しく聞く。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["これがフォロワーとしての基本姿勢です。", "Inilah sikap dasar sebagai follower."],
  ["リーダーの気づきを尊重し、状況を理解しようとする行動が、信頼関係と適切な対応につながります。", "Tindakan menghargai perhatian leader dan berusaha memahami situasi akan mengarah pada hubungan saling percaya dan respons yang tepat."],
])}
${choice("3", "C介護福祉職の状況をユニット内のほかのメンバーと速やかに共有する。", "SALAH", [
  ["まだ情報が不十分な段階で共有すると、誤解や不安を招く可能性があります。", "Jika informasi dibagikan saat masih belum cukup, hal itu dapat menimbulkan salah paham atau kecemasan."],
  ["事実確認が先です。", "Konfirmasi fakta harus dilakukan lebih dulu."],
])}
${choice("4", "施設長に対して、何か指示を出すようにお願いする。", "SALAH", [
  ["いきなり上層部に動いてもらうのは段階を飛ばしすぎた対応です。", "Langsung meminta atasan tertinggi bergerak adalah respons yang melompati tahap terlalu jauh."],
  ["まずはチーム内での確認と対応が優先です。", "Yang diprioritaskan pertama adalah konfirmasi dan respons di dalam tim."],
])}
${choice("5", "C介護福祉職に対して、介助方法について教える。", "SALAH", [
  ["問題の焦点は介助技術ではなく、Cさんの精神的な変化や表情の変化への対応です。", "Fokus masalah bukan teknik bantuan, melainkan respons terhadap perubahan mental dan ekspresi Cさん."],
  ["支援の方向性がずれています。", "Arah dukungannya tidak sesuai."],
])}
${section("Kesimpulan", [
  ["フォロワーシップ＝受け身ではなく、気づきと行動のチカラです。", "Followership bukan sikap pasif, tetapi kekuatan untuk menyadari dan bertindak."],
  ["リーダーの発言にしっかり耳を傾け、その意図や背景を理解しようとする姿勢が、チームの信頼と連携につながります。", "Sikap mendengarkan ucapan leader dengan baik dan berusaha memahami maksud serta latar belakangnya akan mengarah pada kepercayaan dan kerja sama tim."],
  ["選択肢に迷ったときは、「まず何を把握すべきか？」「誰の視点を丁寧に受け止めているか？」を意識してみてくださいね。", "Saat bingung memilih, perhatikan “apa yang harus dipahami terlebih dahulu?” dan “sudut pandang siapa yang diterima dengan teliti?”"],
  ["それが、チームの中で「今、自分にできること」を見つけるヒントになりますよ。", "Itu menjadi petunjuk untuk menemukan “apa yang bisa saya lakukan sekarang” di dalam tim."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-007": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「評議員会を置く必要がある」です。", "Jawaban yang benar adalah “perlu membentuk dewan評議員会.”"],
  ["社会福祉法人は、社会福祉法に基づいて運営される公共性の高い非営利組織です。", "Badan hukum kesejahteraan sosial adalah organisasi nirlaba dengan sifat publik yang tinggi dan dijalankan berdasarkan Undang-Undang Kesejahteraan Sosial."],
  ["「公益性が高いからこそ、きちんと運営のチェック機能が必要だよね」という考え方のもと、平成28年の法改正でいろいろと制度が見直されました。", "Berdasarkan pemikiran bahwa karena sifat publiknya tinggi maka fungsi pemeriksaan operasional harus jelas, berbagai sistem ditinjau ulang melalui revisi hukum tahun Heisei 28."],
  ["その中でも大きな変更のひとつが、評議員会の設置が義務づけられたことです。", "Salah satu perubahan besar di antaranya adalah diwajibkannya pembentukan評議員会."],
  ["評議員会は、理事会の決定をただ追認するのではなく、しっかりと中立の立場から確認・承認する役割があります。", "評議員会 tidak hanya menyetujui keputusan dewan direksi begitu saja, tetapi berperan memeriksa dan menyetujui dari posisi yang netral."],
  ["いわば、「法人を外からも中からも健全に見守る目」として機能する存在なんですね。", "Dengan kata lain, lembaga ini berfungsi sebagai “mata yang menjaga kesehatan organisasi dari luar maupun dari dalam.”"],
])}
${choice("1", "収益事業は禁止されている。", "SALAH", [
  ["社会福祉法人も、本来の事業に支障がなければ収益事業を行うことができます。", "Badan hukum kesejahteraan sosial juga dapat menjalankan usaha berpenghasilan selama tidak mengganggu kegiatan utamanya."],
  ["ただし、得た利益は福祉サービスの充実などに適切に使われることが前提です。", "Namun, syaratnya keuntungan yang diperoleh digunakan dengan tepat, misalnya untuk meningkatkan layanan kesejahteraan."],
])}
${choice("2", "所轄庁は内閣府である。", "SALAH", [
  ["所轄庁は原則として、都道府県知事または市町村長です。", "Otoritas pengawas pada prinsipnya adalah gubernur prefektur atau kepala pemerintah kota/desa."],
  ["内閣府が所轄することはありません。", "Cabinet Office bukan otoritas pengawasnya."],
])}
${choice("3", "設立時に所轄庁の認可は不要である。", "SALAH", [
  ["社会福祉法人の設立には、所轄庁の認可が必要です。", "Untuk mendirikan badan hukum kesejahteraan sosial, diperlukan izin dari otoritas pengawas."],
  ["これは法律で定められており、認可なしでは法人として成立しません。", "Hal ini ditetapkan oleh hukum, dan tanpa izin tersebut badan hukum tidak terbentuk."],
])}
${choice("4", "評議員会を置く必要がある。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["すべての社会福祉法人に、評議員会の設置が義務づけられています。", "Semua badan hukum kesejahteraan sosial wajib membentuk評議員会."],
  ["法人の重要な意思決定に関わる機関であり、運営の透明性を保つためにも欠かせない存在です。", "Ini adalah organ yang berkaitan dengan pengambilan keputusan penting badan hukum dan sangat diperlukan untuk menjaga transparansi operasional."],
])}
${choice("5", "解散は禁止されている。", "SALAH", [
  ["社会福祉法人も、法律に定められた手続きに従えば解散することができます。", "Badan hukum kesejahteraan sosial juga dapat dibubarkan jika mengikuti prosedur yang ditetapkan oleh hukum."],
  ["ただし、残った財産の扱いなどには厳しいルールがあるので、勝手に終わりにすることはできません。", "Namun, ada aturan ketat mengenai penanganan aset yang tersisa, sehingga tidak bisa dibubarkan seenaknya."],
])}
${section("Kesimpulan", [
  ["この分野では、「公的＝制限されている」「非営利＝お金を稼いではいけない」という先入観が、意外と迷いやすいポイントになりがちです。", "Dalam bidang ini, prasangka seperti “publik berarti dibatasi” atau “nirlaba berarti tidak boleh menghasilkan uang” sering membuat bingung."],
  ["特に、評議員会の設置義務は法改正以降の重要ポイントなので、しっかり押さえておきましょう。", "Khususnya kewajiban pembentukan評議員会 adalah poin penting setelah revisi hukum, jadi perlu dikuasai dengan baik."],
  ["迷ったときは、「法人の運営ルールに関する話かどうか？」という視点で選ぶと、正解にたどりやすくなりますよ。", "Saat bingung, pilih dengan sudut pandang “apakah ini tentang aturan operasional badan hukum?” agar lebih mudah sampai pada jawaban benar."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-008": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「日中・夜間を通じて、提供するサービスである」です。", "Jawaban yang benar adalah “layanan yang diberikan sepanjang siang dan malam.”"],
  ["定期巡回・随時対応型訪問介護看護は、少し名前は長いですが、考え方はシンプルです。", "定期巡回・随時対応型訪問介護看護 namanya agak panjang, tetapi konsepnya sederhana."],
  ["これは、「自宅で安心して暮らし続けるための、24時間体制の訪問型サービス」のこと。", "Ini adalah “layanan kunjungan 24 jam agar seseorang dapat terus hidup dengan aman di rumah.”"],
  ["日中だけでなく夜間も含めて、定期的な訪問に加えて、必要に応じて「そのとき対応」ができる体制が整えられています。", "Sistemnya disiapkan agar selain kunjungan rutin, layanan juga bisa merespons saat dibutuhkan, bukan hanya siang hari tetapi juga malam hari."],
  ["さらに、介護だけでなく、看護（医療）との連携が可能なことも大きな特徴です。", "Selain itu, ciri besarnya adalah bukan hanya kaigo, tetapi juga dapat bekerja sama dengan keperawatan atau layanan medis."],
  ["たとえば、夜中にトイレ介助が必要になったときや、体調に不安を感じたときなど。", "Misalnya saat membutuhkan bantuan toilet pada tengah malam atau saat merasa khawatir dengan kondisi tubuh."],
  ["そんなときでも、「呼べば来てくれる」仕組みがあるのは、本当に心強いですよね。", "Pada saat seperti itu, adanya sistem “kalau dipanggil akan datang” benar-benar memberi rasa aman."],
  ["高齢の一人暮らしや、慢性疾患を抱える方の在宅生活を支えるサービスとして、いま注目されています。", "Layanan ini kini diperhatikan sebagai layanan yang mendukung kehidupan di rumah bagi lansia yang tinggal sendiri atau orang yang memiliki penyakit kronis."],
])}
${choice("1", "利用定員は、9人以下と定められている。", "SALAH", [
  ["この定員の上限は、認知症グループホームの基準です。", "Batas kapasitas ini adalah standar untuk group home demensia."],
  ["定期巡回・随時対応型には、こうした人数の制限はありません。", "Pada layanan定期巡回・随時対応型, tidak ada pembatasan jumlah seperti itu."],
])}
${choice("2", "日中・夜間を通じて、提供するサービスである。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["このサービスのいちばんの特徴は、時間帯を問わず、24時間365日対応できることです。", "Ciri utama layanan ini adalah dapat merespons 24 jam 365 hari tanpa dibatasi waktu."],
  ["定期的な訪問と、随時の呼び出しに応じた支援を組み合わせ、自宅での暮らしをしっかりと支えます。", "Layanan ini menggabungkan kunjungan rutin dan dukungan sesuai panggilan sewaktu-waktu untuk menopang kehidupan di rumah dengan kuat."],
])}
${choice("3", "認知症対応型共同生活介護（認知症高齢者グループホーム）に入居する利用者に対して、機能訓練を行うサービスである。", "SALAH", [
  ["これはグループホームの中で行われる支援の話です。", "Ini adalah pembahasan dukungan yang dilakukan di dalam group home."],
  ["定期巡回・随時対応型は、施設ではなく「在宅で暮らしている人」が対象となります。", "定期巡回・随時対応型 ditujukan bukan untuk penghuni fasilitas, tetapi untuk orang yang tinggal di rumah."],
])}
${choice("4", "通い、泊まり、看護の3種類の組合せによるサービスである。", "SALAH", [
  ["これは看護小規模多機能型居宅介護（通称：看多機）の仕組みです。", "Ini adalah sistem看護小規模多機能型居宅介護, yang biasa disebut看多機."],
  ["定期巡回・随時対応型は、あくまで訪問を軸にしたサービスなので、通いや宿泊は含まれません。", "定期巡回・随時対応型 adalah layanan yang berpusat pada kunjungan, sehingga tidak mencakup datang ke tempat layanan atau menginap."],
])}
${choice("5", "都道府県が事業者の指定、指導、監督を行うサービスである。", "SALAH", [
  ["このサービスは地域密着型サービスに分類されており、市町村が指定・監督の役割を担います。", "Layanan ini termasuk layanan berbasis masyarakat, dan pemerintah kota/desa memegang peran penunjukan serta pengawasan."],
  ["都道府県ではない点に注意が必要です。", "Perlu diperhatikan bahwa bukan prefektur yang memegang peran itu."],
])}
${section("Kesimpulan", [
  ["この問題では、「似たサービスとどう違うか？」を見極める力が求められます。", "Dalam soal ini, dibutuhkan kemampuan membedakan “apa bedanya dengan layanan yang mirip?”"],
  ["特に混同しやすいのが、グループホームや看多機といった他の在宅サービスです。", "Yang mudah tertukar terutama adalah group home dan看多機 serta layanan rumah lainnya."],
  ["ポイントは、訪問型かどうか、通いや泊まりが含まれるかどうか、誰が対象か（在宅？施設入居者？）", "Poinnya adalah apakah layanan berbentuk kunjungan, apakah mencakup datang/menginap, dan siapa sasarannya, apakah orang yang tinggal di rumah atau penghuni fasilitas."],
  ["こうした視点で整理していくと、迷いがぐっと減ります。", "Jika dirapikan dengan sudut pandang seperti ini, kebingungan akan jauh berkurang."],
  ["「24時間対応」「訪問型」「介護と看護がセット」", "“Respons 24 jam”, “berbentuk kunjungan”, dan “kaigo bersama keperawatan.”"],
  ["この3つがそろえば、それは定期巡回・随時対応型訪問介護看護です。", "Jika tiga hal ini ada, itu adalah定期巡回・随時対応型訪問介護看護."],
  ["名前に圧倒されず、しくみの本質をつかんでおきましょう。", "Jangan terintimidasi oleh namanya; pahami inti sistemnya."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-009": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「生存権」です。", "Jawaban yang benar adalah “hak untuk hidup layak.”"],
  ["この問題のキーワードは、「生活保護」と「憲法」です。", "Kata kunci soal ini adalah “bantuan sosial kehidupan” dan “konstitusi.”"],
  ["生活保護は、単なる制度ではありません。", "Bantuan sosial kehidupan bukan sekadar sistem."],
  ["その背景には、すべての人が人間らしく生きるために最低限の生活を保障するという、憲法上の大きな柱があるのです。", "Di baliknya ada pilar besar dalam konstitusi, yaitu menjamin kehidupan minimum agar semua orang dapat hidup secara manusiawi."],
  ["日本国憲法第25条では、こう書かれています。", "Dalam Pasal 25 Konstitusi Jepang, tertulis sebagai berikut."],
  ["「すべて国民は、健康で文化的な最低限度の生活を営む権利を有する。」", "“Semua warga negara memiliki hak untuk menjalani kehidupan minimum yang sehat dan berbudaya.”"],
  ["これが、いわゆる生存権です。", "Inilah yang disebut hak untuk hidup layak."],
  ["つまり、Aさんが生活保護を受けられたのは、「困ったときは、国がちゃんと支える」という憲法の考え方に守られているからなんですね。", "Dengan kata lain, Aさん dapat menerima生活保護 karena dilindungi oleh pemikiran konstitusi bahwa ketika seseorang kesulitan, negara harus menopangnya dengan benar."],
])}
${choice("1", "団体交渉権", "SALAH", [
  ["これは労働者が団結して、雇用主と交渉する権利のこと。", "Ini adalah hak pekerja untuk bersatu dan bernegosiasi dengan pemberi kerja."],
  ["たとえば、労働組合を通じて待遇改善を求める場面などで登場します。", "Misalnya, hak ini muncul dalam situasi meminta perbaikan kondisi kerja melalui serikat pekerja."],
  ["生活保護とは直接関係ありません。", "Ini tidak berhubungan langsung dengan bantuan sosial kehidupan."],
])}
${choice("2", "平等権", "SALAH", [
  ["すべての人が、法の下で平等に扱われる権利のことです。", "Ini adalah hak semua orang untuk diperlakukan setara di bawah hukum."],
  ["大切な権利ですが、今回のように「最低限の生活ができないときの支援」とは趣旨が異なります。", "Ini hak yang penting, tetapi berbeda maksud dari dukungan saat seseorang tidak dapat menjalani kehidupan minimum seperti dalam kasus ini."],
])}
${choice("3", "財産権", "SALAH", [
  ["これは、自分の財産を自由に持ち、使うことができるという権利です。", "Ini adalah hak untuk memiliki dan menggunakan harta sendiri secara bebas."],
  ["むしろ生活保護では、一定額以上の資産を持っていると受給が難しくなるため、逆の側面があります。", "Justru dalam生活保護, jika memiliki aset di atas jumlah tertentu, penerimaan bantuan menjadi sulit, sehingga arahnya berbeda."],
])}
${choice("4", "思想の自由", "SALAH", [
  ["自分の考えを自由に持つことができるという権利です。", "Ini adalah hak untuk memiliki pemikiran sendiri secara bebas."],
  ["これも非常に重要な人権のひとつですが、今回の状況とは直接つながりません。", "Ini juga salah satu hak asasi yang sangat penting, tetapi tidak berhubungan langsung dengan situasi soal ini."],
])}
${choice("5", "生存権", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["まさにこのケースで問われているのがこの権利です。", "Hak inilah yang tepat ditanyakan dalam kasus ini."],
  ["生活保護は、生存権に基づいて制度として実現されているものなんです。", "生活保護 adalah sistem yang diwujudkan berdasarkan hak untuk hidup layak."],
])}
${section("Kesimpulan", [
  ["この問題で伝えたいのは、「生活に困ったとき、支えを求めることは恥ずかしいことではない」ということ。", "Hal yang ingin disampaikan soal ini adalah: ketika kesulitan hidup, meminta dukungan bukanlah hal yang memalukan."],
  ["それは、憲法が認める「誰もが持つ当たり前の権利」だからです。", "Karena itu adalah “hak wajar yang dimiliki semua orang” dan diakui oleh konstitusi."],
  ["生活保護をめぐるニュースや誤解も多いですが、生存権はすべての人に共通する「生きることの土台」です。", "Memang ada banyak berita dan salah paham tentang生活保護, tetapi hak untuk hidup layak adalah “fondasi untuk hidup” yang berlaku bagi semua orang."],
  ["試験対策としてはもちろん、福祉の原点を再確認するうえでも、大切にしたいテーマですね。", "Ini tema yang penting bukan hanya untuk persiapan ujian, tetapi juga untuk menegaskan kembali titik awal kesejahteraan sosial."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-010": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「業務には精神保健に関する事項が含まれている」です。", "Jawaban yang benar adalah “tugasnya mencakup hal-hal yang berkaitan dengan kesehatan jiwa.”"],
  ["保健所というと、なんとなく「感染症の対応をする場所」というイメージが強いかもしれません。", "Ketika mendengar保健所, mungkin banyak orang membayangkan tempat yang menangani penyakit menular."],
  ["しかし、実際にはそれだけではなく、地域の健康を幅広く支える拠点として、さまざまな役割を担っています。", "Namun sebenarnya bukan hanya itu;保健所 memiliki berbagai peran sebagai pusat yang mendukung kesehatan masyarakat secara luas."],
  ["その中には、精神保健に関する支援も含まれています。", "Di dalamnya juga termasuk dukungan terkait kesehatan jiwa."],
  ["心の病や悩みを抱える人への相談、地域での支援体制の構築、家族へのサポートなど。", "Contohnya konsultasi bagi orang yang memiliki penyakit atau kekhawatiran mental, membangun sistem dukungan di masyarakat, dan mendukung keluarga."],
  ["目に見えにくいけれど、とても大切な「こころの健康」を支える場所でもあるんです。", "保健所 juga merupakan tempat yang mendukung “kesehatan hati/mental” yang tidak mudah terlihat tetapi sangat penting."],
])}
${choice("1", "保健師助産師看護師法に基づいて設置されている。", "SALAH", [
  ["保健所の設置根拠は「地域保健法」です。", "Dasar pendirian保健所 adalah Undang-Undang Kesehatan Masyarakat Daerah."],
  ["職種に関する法律と混同しやすいですが、施設の設置基準とは別ものです。", "Ini mudah tertukar dengan hukum tentang profesi, tetapi berbeda dari dasar pendirian fasilitas."],
])}
${choice("2", "すべての市町村に設置の義務がある。", "SALAH", [
  ["保健所は、都道府県や政令指定都市、中核市などに設置される施設です。", "保健所 adalah fasilitas yang didirikan di prefektur, kota yang ditunjuk oleh peraturan pemerintah, kota inti, dan sejenisnya."],
  ["小さな市町村すべてにあるわけではありません。", "Tidak berarti semua kota/desa kecil wajib memilikinya."],
])}
${choice("3", "業務には精神保健に関する事項が含まれている。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["保健所は、感染症や衛生管理だけでなく、精神的な健康に関する相談や支援も行っています。", "保健所 tidak hanya menangani penyakit menular dan manajemen kebersihan, tetapi juga melakukan konsultasi dan dukungan terkait kesehatan mental."],
  ["心の健康を地域で支えるうえで、欠かせない存在なんですね。", "保健所 adalah keberadaan yang sangat diperlukan untuk menopang kesehatan mental di masyarakat."],
])}
${choice("4", "歯科衛生士を置かなくてはならない。", "SALAH", [
  ["歯科衛生士の配置は義務ではなく、必要に応じて任意で配置される場合があります。", "Penempatan dental hygienist bukan kewajiban; dapat ditempatkan secara opsional sesuai kebutuhan."],
  ["すべての保健所に必ずいるわけではありません。", "Tidak berarti semua保健所 pasti memiliki dental hygienist."],
])}
${choice("5", "児童の一時保護を行う。", "SALAH", [
  ["児童の一時保護を担っているのは、児童相談所です。", "Yang menangani perlindungan sementara anak adalah児童相談所."],
  ["保健所では対応していません。", "保健所 tidak menangani hal itu."],
])}
${section("Kesimpulan", [
  ["保健所は、「地域の公衆衛生の中枢」として、体の健康だけでなく、こころのケアも含めた「生活のまるごと」を支える機関です。", "Sebagai “pusat kesehatan masyarakat daerah”,保健所 mendukung kehidupan secara menyeluruh, termasuk kesehatan tubuh dan perawatan mental."],
  ["ただし、何でもかんでも担当しているわけではなく、児童福祉や福祉サービスの一部は別の機関の管轄になります。", "Namun,保健所 tidak menangani semuanya; sebagian urusan kesejahteraan anak dan layanan kesejahteraan berada di bawah lembaga lain."],
  ["迷ったときは、「それは健康に関わることか？」という視点で見てみると、正しい選択肢が見えてきますよ。", "Saat bingung, lihat dari sudut pandang “apakah ini berkaitan dengan kesehatan?” maka pilihan yang benar akan lebih terlihat."],
  ["そして、精神保健も「健康」のひとつです。", "Dan kesehatan jiwa juga merupakan salah satu bentuk kesehatan."],
  ["そのことを、試験だけでなく日々の支援にも生かしていきたいですね。", "Hal ini sebaiknya dimanfaatkan bukan hanya untuk ujian, tetapi juga dalam dukungan sehari-hari."],
], "kaigo-id-card kaigo-id-point")}
`),
};

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
let updated = 0;

for (const question of questions) {
  const build = manual[question.id];
  if (!build) continue;
  question.explanationHtml = build(question);
  updated += 1;
}

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log(`Updated ${updated} manual sentence-by-sentence explanations.`);
