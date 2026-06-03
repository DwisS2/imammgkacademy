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
    <p><strong>${title}</strong></p>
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
  "2025-041": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Penting untuk mengidentifikasi faktor yang terlibat.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「関与する因子を特定することが重要である。」です。", "Jawaban yang benar adalah \"Penting untuk mengidentifikasi faktor yang terlibat.\""),
    sentence("せん妄は、高齢者や認知症のある方に多く見られる、急性の意識障害です。", "Delirium adalah gangguan kesadaran akut yang sering terlihat pada lansia dan orang dengan demensia."),
    sentence("最大の特徴は、意識や注意力の障害が時間帯によって変動すること。", "Ciri paling besar adalah gangguan kesadaran dan perhatian dapat berubah-ubah tergantung waktu."),
    sentence("日中は落ち着いていても、夕方から夜間にかけて混乱が強まるというケースも少なくありません。", "Tidak sedikit kasus ketika siang hari tampak tenang, tetapi kebingungan menguat dari sore sampai malam."),
    sentence("そして何より重要なのは、原因となる要因を早期に見つけて対応することです。", "Yang paling penting adalah menemukan faktor penyebab sejak dini dan menanganinya."),
    sentence("これが回復への第一歩となります。", "Ini menjadi langkah pertama menuju pemulihan.")
  ])}
  ${choice("Pilihan 1", "覚醒レベルが重度に低下した状態である。", "is-wrong", [
    sentence("せん妄では、意識が一時的に低下しますが、完全に覚醒できないわけではありません。", "Pada delirium, kesadaran memang dapat menurun sementara, tetapi bukan berarti orang tersebut sama sekali tidak bisa sadar."),
    sentence("つまり、呼びかけに反応できたり、受け答えができる時間帯もあるのが特徴です。", "Artinya, ada waktu ketika ia masih bisa merespons panggilan atau menjawab pertanyaan."),
    sentence("これは、深い昏睡状態とは明確に異なる点として押さえておきましょう。", "Pahami ini sebagai perbedaan jelas dari kondisi koma yang dalam.")
  ])}
  ${choice("Pilihan 2", "症状の変動が少ないことが特徴である。", "is-wrong", [
    sentence("せん妄の大きな特徴は、「症状に波がある」ことです。", "Ciri besar delirium justru gejalanya naik turun."),
    sentence("日中は比較的落ち着いていても、夕方から夜間にかけて不穏になることがあります。", "Walaupun siang hari relatif tenang, dari sore sampai malam bisa menjadi gelisah."),
    sentence("こうした時間帯による変動は、せん妄を見抜く重要なサインです。", "Perubahan berdasarkan waktu seperti ini adalah tanda penting untuk mengenali delirium.")
  ])}
  ${choice("Pilihan 3", "夜間よりも日中に生じやすいことが特徴である。", "is-wrong", [
    sentence("せん妄の症状は、特に夜間に強く現れることが多いです。", "Gejala delirium sering muncul lebih kuat terutama pada malam hari."),
    sentence("まわりが静まり、光や音などの刺激が減る夜は、かえって不安や混乱が増しやすい時間帯になります。", "Pada malam hari, lingkungan menjadi lebih sepi dan rangsangan seperti cahaya atau suara berkurang; justru saat itu kecemasan dan kebingungan mudah meningkat."),
    sentence("そのため、「昼間は穏やかだったのに、夜になると落ち着かなくなる」といった変化が見られたときは、せん妄の可能性を考えて対応することが大切です。", "Karena itu, jika terlihat perubahan seperti siang tenang tetapi malam menjadi tidak tenang, penting untuk mempertimbangkan kemungkinan delirium dan meresponsnya.")
  ])}
  ${choice("Pilihan 4", "認知機能障害がみられることはまれである。", "is-wrong", [
    sentence("せん妄では、注意力や見当識が一時的に低下し、認知機能にも大きな影響が及びます。", "Pada delirium, perhatian dan orientasi dapat menurun sementara, dan fungsi kognitif juga sangat terpengaruh."),
    sentence("「一過性の症状」とは言え、決してまれなものではなく、高齢者や入院中の方に頻繁に見られる現象です。", "Walaupun bersifat sementara, ini sama sekali bukan hal yang jarang; kondisi ini sering terlihat pada lansia atau pasien yang sedang dirawat."),
    sentence("そのため、早期に気づき、適切に対応することが非常に重要です。", "Karena itu, sangat penting untuk menyadarinya sejak awal dan menangani dengan tepat.")
  ])}
  ${choice("Pilihan 5", "関与する因子を特定することが重要である。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("せん妄の原因は、感染症や薬の副作用、脱水、睡眠不足など、さまざまです。", "Penyebab delirium bermacam-macam, misalnya infeksi, efek samping obat, dehidrasi, dan kurang tidur."),
    sentence("だからこそ、「何が引き金になったのか」を見極めることが、適切な対応への第一歩となります。", "Karena itu, mencari tahu apa pemicunya menjadi langkah pertama untuk penanganan yang tepat."),
    sentence("一人ひとりの状態を丁寧に観察し、原因に応じたケアを行う姿勢が求められます。", "Diperlukan sikap mengamati kondisi setiap orang dengan teliti dan memberikan perawatan sesuai penyebabnya.")
  ])}
  ${section("Kesimpulan", [
    sentence("せん妄は、「年齢のせい」や「認知症の進行」と見過ごされやすい症状です。", "Delirium mudah terlewat karena dianggap hanya akibat usia atau perkembangan demensia."),
    sentence("しかし、原因を適切に見つけて対処すれば、回復が見込めるケースも少なくありません。", "Namun, jika penyebabnya ditemukan dan ditangani dengan tepat, tidak sedikit kasus yang dapat membaik."),
    sentence("「なんとなく様子が違う」「今日は反応が鈍い」と感じたときこそ、「もしかして、せん妄かもしれない」という視点を持っておくことが、早期対応につながります。", "Saat merasa orang tersebut agak berbeda atau responsnya hari ini lambat, memiliki sudut pandang \"mungkin delirium\" akan membantu penanganan dini.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-042": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Gangguan memori baru dimulai sejak tahap awal.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「近時記憶（新しい記憶）の障害は、初期から始まる。」です。", "Jawaban yang benar adalah \"Gangguan memori dekat atau memori baru dimulai sejak tahap awal.\""),
    sentence("アルツハイマー型認知症では、「新しいことを覚える力（近時記憶）」が最初に低下するのが特徴です。", "Pada demensia Alzheimer, cirinya adalah kemampuan mengingat hal baru atau memori dekat menurun paling awal."),
    sentence("この変化は、本人よりも家族や周囲の人が先に気づくことが多く、診断の重要な手がかりとなります。", "Perubahan ini sering lebih dulu disadari keluarga atau orang sekitar daripada本人 sendiri, sehingga menjadi petunjuk penting untuk diagnosis."),
    sentence("近時記憶の低下は、他の認知症との鑑別にも欠かせないポイントなので、確実に押さえておきましょう。", "Penurunan memori dekat juga penting untuk membedakan dari jenis demensia lain, jadi pastikan dipahami.")
  ])}
  ${choice("Pilihan 1", "近時記憶（新しい記憶）の障害は、初期から始まる。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("これは、アルツハイマー型認知症における代表的な初期症状です。", "Ini adalah gejala awal yang khas pada demensia Alzheimer."),
    sentence("たとえば、「さっき話したばかりの内容をすぐに忘れる」「約束を繰り返し確認する」といった様子が見られることが多く、新しい出来事を記憶する力（近時記憶）の低下が目立ちます。", "Contohnya, sering terlihat langsung lupa hal yang baru dibicarakan atau berulang kali memastikan janji; penurunan kemampuan mengingat kejadian baru menjadi menonjol."),
    sentence("この段階では、日常会話はスムーズでも、直近の出来事が定着しないというギャップに、周囲が違和感を抱くことがよくあります。", "Pada tahap ini, percakapan sehari-hari mungkin lancar, tetapi kejadian terbaru tidak menetap dalam ingatan; perbedaan ini sering membuat orang sekitar merasa ada yang tidak biasa.")
  ])}
  ${choice("Pilihan 2", "特徴的な症状として幻視がある。", "is-wrong", [
    sentence("幻視は、レビー小体型認知症に特徴的な症状であり、アルツハイマー型認知症ではあまり見られません。", "Halusinasi visual adalah gejala khas demensia Lewy body dan tidak terlalu sering terlihat pada Alzheimer."),
    sentence("たとえば、「そこに人がいる」「虫が見える」など、実際には存在しないものが見える体験が繰り返されるのが、レビー小体型の特徴です。", "Misalnya merasa ada orang di sana atau melihat serangga padahal tidak ada; pengalaman melihat sesuatu yang sebenarnya tidak ada berulang kali adalah ciri Lewy body.")
  ])}
  ${choice("Pilihan 3", "脳にアミロイドβが沈着し始めると、すぐに発症する。", "is-wrong", [
    sentence("アミロイドβの蓄積は、アルツハイマー型認知症の発症より10〜20年も前から静かに進行しているとされています。", "Penumpukan amyloid beta dianggap berlangsung diam-diam sejak 10 sampai 20 tahun sebelum Alzheimer muncul."),
    sentence("この段階では、まだ症状が現れていない（前臨床期）ことが多く、本人も周囲も変化に気づきにくいのが特徴です。", "Pada tahap ini sering belum ada gejala atau masih pra-klinis, sehingga orang tersebut dan sekitarnya sulit menyadari perubahan."),
    sentence("しかし、この長い潜伏期間のうちに、脳内で神経細胞の障害が進行し、やがて記憶障害などの症状として現れてきます。", "Namun selama masa laten yang panjang ini, kerusakan sel saraf di otak terus berkembang dan akhirnya muncul sebagai gejala seperti gangguan memori.")
  ])}
  ${choice("Pilihan 4", "歩行障害が多く現れるのは、初期の段階である。", "is-wrong", [
    sentence("歩行障害や身体機能の低下といった症状は、進行して脳の運動やバランスに関わる領域が影響を受けてから見られるものであり、中期～後期の段階に多いとされています。", "Gangguan berjalan dan penurunan fungsi tubuh biasanya terlihat setelah penyakit berkembang dan area otak yang berkaitan dengan gerak atau keseimbangan terpengaruh, sehingga lebih sering pada tahap tengah sampai akhir.")
  ])}
  ${choice("Pilihan 5", "嚥下障害（えんげしょうがい）が多く現れるのは、初期の段階である。", "is-wrong", [
    sentence("嚥下障害は、アルツハイマー型認知症の後期に多く見られる症状です。", "Gangguan menelan lebih sering terlihat pada tahap akhir demensia Alzheimer."),
    sentence("病状の進行により、脳の広範な部位（特に延髄や運動・感覚を司る領域）が障害され、口腔・咽頭・食道の運動や感覚のコントロールが低下してしまいます。", "Seiring perkembangan penyakit, area otak yang luas, terutama medulla oblongata serta area motorik dan sensorik, dapat terganggu sehingga kontrol gerak dan sensasi mulut, faring, dan esofagus menurun.")
  ])}
  ${section("Kesimpulan", [
    sentence("アルツハイマー型認知症の特徴は、「新しい記憶ができにくくなる」ことが最初に現れる点です。", "Ciri Alzheimer adalah kesulitan membentuk memori baru muncul paling awal."),
    sentence("これを軸にして、他の認知症との違いを理解しておくと、類題にも対応しやすくなりますよ。", "Jika ini dijadikan patokan, akan lebih mudah membedakan dengan demensia lain dan menjawab soal sejenis."),
    sentence("認知症の各タイプを、初期症状・進行段階・特徴的な症状で比較して覚えると、選択肢が絞りやすくなります。", "Ingatlah tiap jenis demensia dengan membandingkan gejala awal, tahap perkembangan, dan gejala khasnya agar pilihan lebih mudah dipersempit."),
    sentence("・アルツハイマー型＝近時記憶の障害", "Alzheimer = gangguan memori dekat."),
    sentence("・レビー小体型＝幻視", "Lewy body = halusinasi visual."),
    sentence("・血管性＝まだら認知", "Vaskular = kognisi yang tidak merata."),
    sentence("・前頭側頭型＝人格変化", "Frontotemporal = perubahan kepribadian."),
    sentence("など、ワンセットで整理しておくと安心ですよ。", "Menyusunnya sebagai satu paket seperti ini akan lebih aman untuk ujian.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-043": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Penurunan fungsi mengunyah akibat kehilangan gigi.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「歯がなくなることによる咀嚼機能（そしゃくきのう）の低下」です。", "Jawaban yang benar adalah \"Penurunan fungsi mengunyah akibat gigi hilang.\""),
    sentence("噛む力が弱くなると、脳への刺激が減り、その結果、認知機能の低下につながる可能性があります。", "Jika kemampuan mengunyah melemah, rangsangan ke otak berkurang dan akibatnya bisa berhubungan dengan penurunan fungsi kognitif."),
    sentence("とくに、歯の喪失や咀嚼機能の低下は、認知症のリスク要因として注目されています。", "Khususnya kehilangan gigi dan penurunan fungsi mengunyah diperhatikan sebagai faktor risiko demensia."),
    sentence("「口腔機能と認知症の関係」は近年、試験でもよく出るテーマです。", "Hubungan fungsi mulut dan demensia belakangan ini sering muncul dalam ujian."),
    sentence("「噛むこと＝脳への刺激」と結びつけて覚えておくと、選択肢の判断がしやすくなりますよ。", "Ingatlah mengunyah sama dengan rangsangan ke otak, maka pilihan akan lebih mudah dinilai.")
  ])}
  ${choice("Pilihan 1", "身体活動", "is-wrong", [
    sentence("身体を動かすことには、脳の働きを活性化させる効果があります。", "Menggerakkan tubuh memiliki efek mengaktifkan kerja otak."),
    sentence("そのため、運動は認知症の予防にも有効とされています。", "Karena itu, olahraga dianggap efektif juga untuk pencegahan demensia."),
    sentence("「動くと疲れるから認知症になりやすい」というのは誤解です。", "Anggapan bahwa bergerak membuat lelah sehingga mudah menjadi demensia adalah salah paham."),
    sentence("むしろ、適度な運動は認知機能の維持に役立つことが科学的にも示されています。", "Sebaliknya, olahraga yang cukup secara ilmiah terbukti membantu mempertahankan fungsi kognitif.")
  ])}
  ${choice("Pilihan 2", "不飽和脂肪酸の摂取", "is-wrong", [
    sentence("青魚に多く含まれるDHAやEPAなどの不飽和脂肪酸は、脳の健康維持に効果的な栄養素です。", "Asam lemak tak jenuh seperti DHA dan EPA yang banyak terdapat pada ikan biru adalah nutrisi yang efektif untuk menjaga kesehatan otak."),
    sentence("これらは、神経細胞の働きをサポートし、認知機能の低下を防ぐとされています。", "Nutrisi ini mendukung kerja sel saraf dan dianggap membantu mencegah penurunan fungsi kognitif."),
    sentence("だからこそ、食事の偏りはリスクにつながる可能性もあります。", "Karena itu, pola makan yang tidak seimbang dapat menjadi risiko."),
    sentence("バランスのとれた食生活を心がけることが、認知症予防への第一歩です。", "Menjaga pola makan seimbang adalah langkah pertama dalam pencegahan demensia.")
  ])}
  ${choice("Pilihan 3", "歯がなくなることによる咀嚼機能（そしゃくきのう）の低下", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("しっかり噛むことは、脳への刺激となり、認知症の予防に効果的です。", "Mengunyah dengan baik menjadi rangsangan bagi otak dan efektif untuk pencegahan demensia."),
    sentence("咀嚼によって得られる感覚刺激は、脳の活性化につながる大切な働きを担っています。", "Rangsangan sensorik dari mengunyah memiliki peran penting dalam aktivasi otak."),
    sentence("一方で、歯の喪失や噛む力の低下は、その刺激を減少させてしまうため、認知機能の低下を招きやすくなるのです。", "Sebaliknya, kehilangan gigi atau menurunnya kemampuan mengunyah mengurangi rangsangan itu sehingga lebih mudah memicu penurunan fungsi kognitif.")
  ])}
  ${choice("Pilihan 4", "難聴による補聴器の使用", "is-wrong", [
    sentence("難聴は、認知症のリスク因子のひとつとして知られています。", "Gangguan pendengaran dikenal sebagai salah satu faktor risiko demensia."),
    sentence("しかし、補聴器を使うことで「聞こえにくさ」を補い、会話や交流を保ちやすくなるため、社会的な孤立を防ぐうえでも大きな意味があります。", "Namun penggunaan alat bantu dengar menutupi kesulitan mendengar, memudahkan percakapan dan interaksi, sehingga penting untuk mencegah isolasi sosial."),
    sentence("つまり、補聴器の使用は認知症予防の一助となる「前向きな対応策」といえるでしょう。", "Jadi, penggunaan alat bantu dengar dapat disebut langkah positif yang membantu pencegahan demensia.")
  ])}
  ${choice("Pilihan 5", "ボランティア活動", "is-wrong", [
    sentence("地域活動やボランティアなどを通じた社会参加は、脳への刺激となり、活性化に役立ちます。", "Partisipasi sosial melalui kegiatan komunitas atau relawan menjadi rangsangan bagi otak dan membantu aktivasi."),
    sentence("また、人とのつながりは、心の安定だけでなく、認知機能の維持にも重要な役割を果たします。", "Selain itu, hubungan dengan orang lain berperan penting bukan hanya untuk kestabilan mental, tetapi juga untuk mempertahankan fungsi kognitif.")
  ])}
  ${section("Kesimpulan", [
    sentence("咀嚼による刺激が、脳の活性化に関わっていることを理解しておくことが大切です。", "Penting memahami bahwa rangsangan dari mengunyah berkaitan dengan aktivasi otak."),
    sentence("「食べること」は栄養補給だけでなく、脳の健康を支える大切な行動でもあるという意識を持ちましょう。", "Sadarilah bahwa makan bukan hanya memenuhi nutrisi, tetapi juga tindakan penting yang menopang kesehatan otak."),
    sentence("さらに、運動・バランスのよい食生活・社会参加・感覚機能のサポートといった日常の取り組みが、認知症予防のカギとなります。", "Selain itu, usaha harian seperti olahraga, pola makan seimbang, partisipasi sosial, dan dukungan fungsi sensorik menjadi kunci pencegahan demensia.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-044": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Revised Hasegawa Dementia Scale (HDS-R).</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「改訂長谷川式認知症スケール（HDS-R）」です。", "Jawaban yang benar adalah \"Skala Demensia Hasegawa Revisi atau HDS-R.\""),
    sentence("HDS-Rは、認知症の有無を見極めるための代表的な評価尺度です。", "HDS-R adalah skala penilaian代表atif untuk menilai ada atau tidaknya demensia."),
    sentence("30点満点で20点以下が認知症の目安とされており、簡便で信頼性の高いツールとして知られています。", "Nilainya maksimal 30, dan 20 ke bawah dianggap patokan kemungkinan demensia; alat ini dikenal sederhana dan dapat dipercaya."),
    sentence("特別な機器や資格がなくても実施できるため、施設や在宅を問わず、幅広い場面で活用されています。", "Karena dapat dilakukan tanpa alat khusus atau kualifikasi khusus, skala ini digunakan luas baik di fasilitas maupun di rumah.")
  ])}
  ${choice("Pilihan 1", "バーセルインデックス（Barthel Index）", "is-wrong", [
    sentence("これは、食事や排泄、移動などの「日常生活動作（ADL）」を評価する尺度です。", "Ini adalah skala untuk menilai ADL seperti makan, buang air, dan berpindah."),
    sentence("認知機能を直接測るものではないことに注意しましょう。", "Perhatikan bahwa ini tidak mengukur fungsi kognitif secara langsung.")
  ])}
  ${choice("Pilihan 2", "改訂長谷川式認知症スケール（HDS−R）", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("高齢者の認知機能全般を評価するための、簡便なスクリーニングツールです。", "Ini adalah alat skrining sederhana untuk menilai fungsi kognitif lansia secara umum."),
    sentence("日付や計算、記憶などに関する質問を通じて得点化され、20点以下の場合は認知症の可能性があると判断されます。", "Skor dibuat melalui pertanyaan tentang tanggal, perhitungan, memori, dan sebagainya; jika 20 ke bawah dinilai ada kemungkinan demensia."),
    sentence("試験では、「30点満点・20点以下が目安」といった数値とともに、質問の内容（見当識・記憶・計算など）も一緒に覚えておくと安心ですよ。", "Untuk ujian, selain angka maksimal 30 dan 20 ke bawah sebagai patokan, ingat juga isi pertanyaannya seperti orientasi, memori, dan perhitungan.")
  ])}
  ${choice("Pilihan 3", "FAST（Functional Assessment Staging）", "is-wrong", [
    sentence("これは、アルツハイマー型認知症の進行を7段階で評価する尺度です。", "Ini adalah skala untuk menilai perkembangan demensia Alzheimer dalam 7 tahap."),
    sentence("HDS-Rのように点数で判断する方式ではなく、認知機能や生活の様子に応じて段階的に評価します。", "Berbeda dari HDS-R, FAST tidak menilai dengan skor, tetapi menilai bertahap berdasarkan fungsi kognitif dan kondisi kehidupan.")
  ])}
  ${choice("Pilihan 4", "認知症高齢者の日常生活自立度判定基準", "is-wrong", [
    sentence("こちらは、認知症が日常生活にどの程度影響しているかを判定するための尺度です。", "Ini adalah skala untuk menilai sejauh mana demensia memengaruhi kehidupan sehari-hari."),
    sentence("主に介護サービスの支給決定や支援の必要度の把握に活用されており、診断やスクリーニングには用いられません。", "Skala ini terutama digunakan untuk keputusan pemberian layanan care dan memahami tingkat kebutuhan dukungan, bukan untuk diagnosis atau skrining.")
  ])}
  ${choice("Pilihan 5", "臨床的認知症尺度（CDR：Clinical Dementia Rating）", "is-wrong", [
    sentence("記憶や判断力など、6つの領域から認知症の重症度を総合的に評価する専門的な尺度です。", "Ini adalah skala profesional untuk menilai tingkat keparahan demensia secara menyeluruh dari 6 area seperti memori dan penilaian."),
    sentence("点数ではなく、各領域の障害の程度をもとに重症度を判断するのが特徴です。", "Ciri skala ini adalah menilai keparahan berdasarkan tingkat gangguan tiap area, bukan sekadar skor."),
    sentence("数値だけではなく、領域ごとの変化に着目している点がポイントです。", "Poinnya adalah memperhatikan perubahan per area, bukan hanya angka."),
    sentence("試験でも、「点数で評価するものではない」といった選択肢に注意しましょう。", "Dalam ujian, berhati-hatilah pada pernyataan seperti bukan dinilai dengan skor.")
  ])}
  ${section("Kesimpulan", [
    sentence("認知症のスクリーニングに使われる代表的な尺度は、HDS-RとMMSEです。", "Skala 대표atif untuk skrining demensia adalah HDS-R dan MMSE."),
    sentence("どちらも点数方式で、認知機能の状態を簡便に評価できるツールとして広く活用されています。", "Keduanya memakai sistem skor dan digunakan luas sebagai alat sederhana untuk menilai kondisi fungsi kognitif."),
    sentence("一方、CDRやFASTは認知症の重症度を評価する尺度です。", "Sebaliknya, CDR dan FAST adalah skala untuk menilai tingkat keparahan demensia."),
    sentence("また、バーセルインデックスや自立度判定基準は生活機能の評価に用いられるなど、尺度ごとに目的が異なります。", "Selain itu, Barthel Index dan standar kemandirian digunakan untuk menilai fungsi生活, sehingga tiap skala memiliki tujuan berbeda."),
    sentence("試験では「何を・どの方法で評価するか」を正確に区別することが重要です。", "Dalam ujian, penting membedakan dengan tepat apa yang dinilai dan dengan cara apa."),
    sentence("「スクリーニング」「重症度」「生活機能」", "Tiga sumbu penting adalah skrining, keparahan, dan fungsi kehidupan."),
    sentence("この3つの軸で知識を整理しておくと、選択肢を絞りやすくなりますよ。", "Jika pengetahuan disusun dengan tiga sumbu ini, pilihan akan lebih mudah dipersempit.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-045": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Berusaha maksimal membaca gerak tubuh dan ekspresi sebagai tanda kehendak.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「身振りや表情の変化も意思表示として読み取る努力を最大限に行う。」です。", "Jawaban yang benar adalah \"Berusaha semaksimal mungkin membaca perubahan gestur dan ekspresi sebagai bentuk penyampaian kehendak.\""),
    sentence("2018年、厚生労働省は「認知症の人の日常生活・社会生活における意思決定支援ガイドライン」を策定しました。", "Pada 2018, Kementerian Kesehatan, Tenaga Kerja, dan Kesejahteraan Jepang menyusun pedoman dukungan pengambilan keputusan dalam kehidupan harian dan sosial bagi orang dengan demensia."),
    sentence("このガイドラインでは、認知症のある「本人の意思を最大限くみ取る姿勢」が支援の基本であると明確にされています。", "Dalam pedoman ini dijelaskan bahwa dasar dukungan adalah sikap memaksimalkan pemahaman terhadap kehendak orang dengan demensia itu sendiri."),
    sentence("とくに、言葉で気持ちを伝えるのが難しい方に対しても、表情やしぐさ、行動などの「非言語的なサイン」に丁寧に耳を傾けることが、支援の出発点であると示されています。", "Khususnya bagi orang yang sulit menyampaikan perasaan dengan kata-kata, titik awal dukungan adalah memperhatikan dengan teliti tanda nonverbal seperti ekspresi, gestur, dan perilaku.")
  ])}
  ${choice("Pilihan 1", "認知症（dementia）の人の家族の意思を支援することである。", "is-wrong", [
    sentence("本人の意思を最優先に尊重することが、支援の基本です。", "Dasar dukungan adalah menghormati kehendak本人 sebagai prioritas utama."),
    sentence("支援の目的は、家族の意思を代わりに叶えることではなく、あくまで本人の思いや選択を支えることにあります。", "Tujuan dukungan bukan mewujudkan kehendak keluarga, tetapi mendukung pikiran dan pilihan orang tersebut.")
  ])}
  ${choice("Pilihan 2", "意思決定支援者は特定の職種に限定される。", "is-wrong", [
    sentence("意思決定支援は、専門職だけの役割ではありません。", "Dukungan pengambilan keputusan bukan hanya tugas profesi ahli."),
    sentence("看護師や介護職に限らず、本人に関わるすべての人が支援者となり得ることが大切です。", "Yang penting, tidak terbatas pada perawat atau care worker; semua orang yang berhubungan dengan本人 dapat menjadi pendukung."),
    sentence("家族、地域の人、ボランティアなど、関係するすべての人が、本人の思いや選択をくみ取る姿勢を持つことが求められています。", "Keluarga, warga sekitar, relawan, dan semua pihak terkait diminta memiliki sikap memahami pikiran dan pilihan本人.")
  ])}
  ${choice("Pilihan 3", "一度、意思決定したら、最後まで同じ内容で支援する。", "is-wrong", [
    sentence("人の気持ちは、状況や体調によって日々変わるものです。", "Perasaan manusia dapat berubah setiap hari tergantung situasi dan kondisi tubuh."),
    sentence("だからこそ、支援は一度決めたら終わりではありません。", "Karena itu, dukungan tidak selesai hanya karena sekali sudah diputuskan."),
    sentence("本人の状態や希望の変化に応じて、柔軟に見直すことが大切だと、ガイドラインでも明記されています。", "Pedoman juga menyebutkan bahwa penting untuk meninjau secara fleksibel sesuai perubahan kondisi dan harapan本人.")
  ])}
  ${choice("Pilihan 4", "看取りの場面になってから支援を開始する。", "is-wrong", [
    sentence("意思決定支援は、看取りなどの特別な場面だけに必要なものではありません。", "Dukungan pengambilan keputusan tidak hanya dibutuhkan pada situasi khusus seperti menjelang akhir hayat."),
    sentence("むしろ、日々の暮らしの中でこそ大切にしたい支援です。", "Justru dukungan ini penting dalam kehidupan sehari-hari."),
    sentence("食事や入浴、外出や趣味といった、生活のあらゆる場面で、本人の思いや選択をくみ取り、継続的に寄り添う姿勢が求められます。", "Dalam semua aspek生活 seperti makan, mandi, keluar rumah, dan hobi, diperlukan sikap memahami pikiran serta pilihan本人 dan mendampingi secara berkelanjutan."),
    sentence("「どんな暮らしをしたいか」「今日、何を選びたいか」", "\"Ingin menjalani生活 seperti apa\" dan \"hari ini ingin memilih apa\" adalah hal yang perlu diperhatikan."),
    sentence("そんな日常の小さな選択が、尊厳ある生活を支えていくのです。", "Pilihan kecil sehari-hari seperti itu menopang kehidupan yang bermartabat.")
  ])}
  ${choice("Pilihan 5", "身振りや表情の変化も意思表示として読み取る努力を最大限に行う。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("言葉にならない想いにも、きちんと耳を傾けましょう。", "Dengarkan juga pikiran yang tidak bisa menjadi kata-kata."),
    sentence("「表情」「しぐさ」「視線の動き」", "Ekspresi, gestur, dan gerakan pandangan adalah tanda penting."),
    sentence("そうした非言語的なサインにも、本人の「意思」はしっかり表れています。", "Dalam tanda nonverbal seperti itu, kehendak本人 tetap tampak dengan jelas."),
    sentence("支援者には、それを大切な声として受け止める姿勢が求められます。", "Pendukung perlu menerima hal itu sebagai suara yang penting."),
    sentence("これはまさに、認知症の方の「声にならない声」に寄り添う支援の原点といえるでしょう。", "Ini dapat disebut titik awal dukungan yang mendampingi suara yang tidak terdengar dari orang dengan demensia.")
  ])}
  ${section("Kesimpulan", [
    sentence("選択肢を読むときのポイントは、「誰の意思が尊重されているか」", "Saat membaca pilihan, poinnya adalah kehendak siapa yang dihormati."),
    sentence("そして、それが柔軟で継続的な支援につながっているかどうかにも注目しましょう。", "Perhatikan juga apakah hal itu terhubung pada dukungan yang fleksibel dan berkelanjutan."),
    sentence("また「特定の職種に限定する」「一度決めたら変更しない」といった断定的な表現には注意が必要です。", "Selain itu, perlu hati-hati pada ungkapan tegas seperti hanya profesi tertentu atau sekali diputuskan tidak diubah."),
    sentence("試験では、本人中心の視点に立てているか、そして相手に寄り添う関わり方を選べているかが問われています。", "Dalam ujian ditanyakan apakah kita berdiri pada sudut pandang berpusat pada本人 dan memilih cara berhubungan yang mendampingi orang tersebut."),
    sentence("ひとつひとつの選択肢に込められた背景まで、丁寧に読み取っていきましょう。", "Bacalah dengan teliti sampai latar belakang yang terkandung dalam tiap pilihan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-046": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Menggunakan foto dan musik lama untuk mengaktifkan ingatan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「昔の写真や音楽を活用して、記憶を活性化する。」です。", "Jawaban yang benar adalah \"Menggunakan foto dan musik lama untuk mengaktifkan ingatan.\""),
    sentence("回想法とは、高齢者が自らの人生を振り返ることで、記憶を刺激し、心の安定を促す心理的なアプローチです。", "Terapi reminiscence adalah pendekatan psikologis yang mendorong lansia meninjau kembali hidupnya, merangsang memori, dan menenangkan batin."),
    sentence("懐かしい写真・音楽・道具などをきっかけに、過去の出来事やそのときの感情がよみがえりやすくなるのが特徴です。", "Ciri metode ini adalah foto, musik, dan alat yang nostalgis menjadi pemicu munculnya kembali kejadian masa lalu dan perasaan saat itu."),
    sentence("この方法は、認知症のある方とのコミュニケーションを深める手段としても有効であり、感情の安定や自己肯定感の向上に役立つとされています。", "Metode ini juga efektif untuk memperdalam komunikasi dengan orang dengan demensia, serta membantu kestabilan emosi dan peningkatan harga diri."),
    sentence("選択肢で「過去」「思い出」「安定」「共感」などのキーワードが出てきたら、回想法を連想できるようにしておきましょう。", "Jika dalam pilihan muncul kata kunci seperti masa lalu, kenangan, stabil, atau empati, hubungkan dengan terapi reminiscence."),
    sentence("「記憶を取り戻すこと」よりも、「心の安定や自己理解を促すこと」が目的という点を忘れずに！", "Jangan lupa, tujuannya bukan sekadar mengembalikan ingatan, tetapi mendorong kestabilan batin dan pemahaman diri.")
  ])}
  ${choice("Pilihan 1", "肩や背中から優しくゆっくりと触れる。", "is-wrong", [
    sentence("これはタクティールケアに関する説明です。", "Ini adalah penjelasan tentang tactile care."),
    sentence("手や体にやさしく触れることで安心感を与える触覚刺激によるケアであり、回想法とは目的も手法も異なります。", "Perawatan ini memberi rasa aman melalui rangsangan sentuhan lembut pada tangan atau tubuh; tujuan dan caranya berbeda dari terapi reminiscence.")
  ])}
  ${choice("Pilihan 2", "共感を通して、認知症（dementia）の人が体験している現実を受け入れる。", "is-wrong", [
    sentence("こちらはバリデーション療法の考え方です。", "Ini adalah pemikiran terapi validasi."),
    sentence("現実の正誤よりも本人の感じている世界に共感し、受け入れることを重視する心理的アプローチです。", "Ini adalah pendekatan psikologis yang lebih menekankan empati dan penerimaan terhadap dunia yang dirasakan本人 daripada benar salahnya realitas."),
    sentence("混乱や不安を抱える高齢者に対し、否定せず、感情に寄り添うことで安心感を与えることが目的です。", "Tujuannya memberi rasa aman kepada lansia yang bingung atau cemas dengan tidak menyangkal dan mendampingi perasaannya."),
    sentence("どちらも「心の安定」を目指しますが、回想法は「過去をたどることで自己肯定感を高める」、バリデーション療法は「現在の感情を受け止めて共感する」という違いを意識しておくと、試験でも迷わず選べますよ。", "Keduanya bertujuan menstabilkan hati, tetapi bedanya: reminiscence meningkatkan harga diri dengan menelusuri masa lalu, sedangkan validasi menerima dan berempati pada perasaan saat ini.")
  ])}
  ${choice("Pilihan 3", "見当識を高めるために、時間や場所、現在の状況を説明する。", "is-wrong", [
    sentence("これはリアリティ・オリエンテーション（RO）と呼ばれる「今・ここ」に意識を向けることを目的とした支援方法です。", "Ini adalah Reality Orientation atau RO, metode dukungan untuk mengarahkan kesadaran pada saat ini dan di sini."),
    sentence("たとえば、「今日は何曜日ですか？」「ここはどこですか？」といった問いかけを通して、見当識の維持を図るアプローチです。", "Contohnya, melalui pertanyaan seperti hari ini hari apa atau ini di mana, metode ini berusaha mempertahankan orientasi."),
    sentence("両者の違いをまとめると、リアリティ・オリエンテーション（RO）は、現実（時間・場所・人物）への見当識を支援、回想法は、過去の記憶をたどって感情の安定や自尊心を支援することです。", "Jika diringkas, RO mendukung orientasi terhadap realitas seperti waktu, tempat, dan orang; reminiscence menelusuri ingatan masa lalu untuk mendukung kestabilan emosi dan harga diri."),
    sentence("試験では、この「時間軸の違い（今 vs 過去）」を意識して選ぶと、選択肢を見極めやすくなりますよ。", "Dalam ujian, sadarilah perbedaan sumbu waktu sekarang vs masa lalu agar pilihan mudah dibedakan.")
  ])}
  ${choice("Pilihan 4", "昔の写真や音楽を活用して、記憶を活性化する。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("回想法では、五感への刺激（視覚・聴覚・嗅覚・触覚・味覚）を上手に使うことで、過去の記憶が呼び起こされやすくなります。", "Dalam terapi reminiscence, penggunaan rangsangan lima indera seperti penglihatan, pendengaran, penciuman, peraba, dan pengecap membuat memori masa lalu lebih mudah muncul."),
    sentence("特に、高齢者にとってなじみ深いものを使うことが、安心感や共感を生み出すきっかけになります。", "Khususnya, menggunakan hal yang akrab bagi lansia menjadi pemicu rasa aman dan empati."),
    sentence("・昔の写真やアルバム → 視覚刺激から思い出を引き出す", "Foto atau album lama menarik kenangan melalui rangsangan visual."),
    sentence("・昭和の流行歌や童謡 → 聴覚刺激で感情が動きやすくなる", "Lagu populer era Showa atau lagu anak membuat emosi mudah bergerak melalui rangsangan pendengaran."),
    sentence("・畳や木の香り、石けんの香り → 嗅覚は記憶と深く結びついている", "Aroma tatami, kayu, atau sabun: penciuman sangat berkaitan dengan ingatan."),
    sentence("・昔使っていた道具や布 → 触覚を通して昔の生活を思い出す", "Alat atau kain yang dulu digunakan membantu mengingat kehidupan lama melalui sentuhan."),
    sentence("・懐かしい料理や味 → 味覚と結びつく記憶も非常に鮮明", "Masakan atau rasa yang nostalgis juga memunculkan ingatan yang sangat jelas melalui pengecap."),
    sentence("こうした感覚的なアプローチが、認知症のある方の感情を安定させ、自尊心を保つ支援にもつながるのが、回想法の大きな魅力です。", "Pendekatan sensorik seperti ini menjadi daya tarik besar reminiscence karena menstabilkan emosi orang dengan demensia dan membantu menjaga harga diri."),
    sentence("試験では、「懐かしさ」「五感」「安心感」「共感」といったキーワードが出てきたら、回想法の可能性を思い浮かべましょう。", "Dalam ujian, jika muncul kata nostalgia, lima indera, rasa aman, atau empati, pikirkan kemungkinan terapi reminiscence.")
  ])}
  ${choice("Pilihan 5", "残存能力を活用し、共同作業を通して仲間をつくる。", "is-wrong", [
    sentence("これは作業療法（OT）やレクリエーション活動の説明に近い内容です。", "Ini lebih dekat pada penjelasan terapi okupasi atau kegiatan rekreasi."),
    sentence("目的が「交流」や「身体機能の維持・向上」である点が、回想法とは異なります。", "Tujuannya adalah interaksi atau mempertahankan dan meningkatkan fungsi tubuh, sehingga berbeda dari reminiscence."),
    sentence("つまり、目的の違いがポイントです。", "Jadi, perbedaan tujuan adalah poinnya."),
    sentence("・回想法は、記憶の喚起や自己肯定感の促進（心理的安定）", "Reminiscence bertujuan memunculkan memori dan meningkatkan harga diri atau kestabilan psikologis."),
    sentence("・作業療法・レクリエーションは、機能の維持や交流（身体・社会的安定）", "Terapi okupasi dan rekreasi bertujuan mempertahankan fungsi dan interaksi atau kestabilan fisik dan sosial."),
    sentence("試験では、「目的」と「アプローチ方法」を読み取ることで、選択肢を正確に見分けられるようになりますよ。", "Dalam ujian, dengan membaca tujuan dan metode pendekatan, pilihan dapat dibedakan dengan tepat.")
  ])}
  ${section("Kesimpulan", [
    sentence("回想法は、懐かしい写真や音楽、昔使っていた道具などをきっかけに過去の記憶を呼び起こし、心の安定や自己理解を促す心理的アプローチです。", "Terapi reminiscence adalah pendekatan psikologis yang memicu ingatan masa lalu melalui foto, musik, atau alat lama yang nostalgis, lalu mendorong kestabilan batin dan pemahaman diri."),
    sentence("高齢者が自分の人生を振り返ることで、感情の安定やコミュニケーションの活性化が期待され、特に認知症のある方への支援としても効果的です。", "Dengan membuat lansia meninjau hidupnya, diharapkan terjadi kestabilan emosi dan komunikasi yang lebih aktif; khususnya efektif sebagai dukungan bagi orang dengan demensia."),
    sentence("他の療法と区別するには、「過去の記憶に働きかける」という視点を持っておくと判断しやすくなりますよ。", "Untuk membedakan dari terapi lain, ingat sudut pandang bahwa reminiscence bekerja pada ingatan masa lalu.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-047": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Melakukan diagnosis banding demensia.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「認知症（dementia）の鑑別診断を行う」です。", "Jawaban yang benar adalah \"Melakukan diagnosis banding demensia.\""),
    sentence("認知症疾患医療センターの中心的な役割は「鑑別診断」であり、「もの忘れがある＝認知症」と安易に判断せず、うつ病やせん妄など他の疾患との区別を正確に行うことが求められます。", "Peran utama Pusat Medis Penyakit Demensia adalah diagnosis banding; tidak boleh mudah menyimpulkan lupa sama dengan demensia, tetapi perlu membedakan dengan tepat dari penyakit lain seperti depresi atau delirium."),
    sentence("また、医療だけでなく、地域の支援機関と連携して、家族への相談支援や地域包括支援センターとの連携も担っています。", "Selain layanan medis, pusat ini juga bekerja sama dengan lembaga dukungan wilayah, memberikan konsultasi kepada keluarga, dan berkoordinasi dengan pusat dukungan komprehensif地域."),
    sentence("試験では、「設置の主体は都道府県」「鑑別診断が中心」「地域支援の中核拠点」という3点をセットで押さえておくと安心です。", "Untuk ujian, ingat tiga hal sebagai satu paket: pihak penyelenggara adalah prefektur, fokusnya diagnosis banding, dan pusat inti dukungan wilayah.")
  ])}
  ${choice("Pilihan 1", "事業の実施主体は、市町村である。", "is-wrong", [
    sentence("認知症疾患医療センターの設置・運営の主体は、都道府県や指定都市であり、市町村ではないという点は、試験でもよく問われるポイントです。", "Poin yang sering ditanyakan adalah bahwa penyelenggara pendirian dan operasional pusat ini adalah prefektur atau kota yang ditunjuk, bukan kota/kabupaten biasa."),
    sentence("これは、認知症の鑑別診断や専門医療の提供には高度な体制と広域的な支援が必要とされるため、地域の中核的な役割を担う自治体レベルで整備されているからです。", "Alasannya, diagnosis banding dan layanan medis khusus untuk demensia memerlukan sistem tingkat tinggi dan dukungan wilayah luas, sehingga disiapkan pada level pemerintah daerah yang berperan sebagai inti wilayah."),
    sentence("市町村は主に、身近な相談窓口や初期支援の調整役（地域包括支援センターなど）を担います。", "Kota/kabupaten terutama berperan sebagai tempat konsultasi terdekat dan pengatur dukungan awal, misalnya melalui pusat dukungan komprehensif地域."),
    sentence("この違いをしっかり区別して覚えておきましょう。", "Bedakan dan ingat perbedaan ini dengan jelas.")
  ])}
  ${choice("Pilihan 2", "都道府県ごとに、1か所の設置が義務づけられている。", "is-wrong", [
    sentence("認知症疾患医療センターの設置については、都道府県に1か所の設置が「義務」とされているわけではありません。", "Pendirian Pusat Medis Penyakit Demensia tidak diwajibkan tepat satu di setiap prefektur."),
    sentence("あくまで努力義務とされており、地域の実情やニーズに応じて柔軟に設置される仕組みになっています。", "Ini merupakan kewajiban upaya dan sistemnya fleksibel sesuai kondisi serta kebutuhan wilayah."),
    sentence("そのため、必要に応じて複数のセンターが設置されることもあります。", "Karena itu, beberapa pusat dapat didirikan bila diperlukan."),
    sentence("「必ず1か所」というような表現が出てきたら、それは誤りだと見抜けるようにしておきましょう。", "Jika muncul ungkapan seperti pasti satu tempat, kenali bahwa itu salah.")
  ])}
  ${choice("Pilihan 3", "認知症（dementia）の鑑別診断を行う。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("認知症疾患医療センターでは、認知症が疑われる方に対して、症状の背景にある原因を明らかにする「鑑別診断」が行われます。", "Di Pusat Medis Penyakit Demensia, orang yang dicurigai demensia menjalani diagnosis banding untuk menjelaskan penyebab di balik gejala."),
    sentence("たとえば、アルツハイマー型なのか、レビー小体型なのかといったタイプを見極めることが目的です。", "Contohnya, tujuannya menentukan apakah tipe Alzheimer atau Lewy body."),
    sentence("この診断によって、その後の適切な支援や治療の方向性が決まるため、非常に重要なステップとなります。", "Diagnosis ini sangat penting karena menentukan arah dukungan dan pengobatan selanjutnya."),
    sentence("「単なる診断」ではなく、「治療や支援の出発点としての診断」という認識がカギになります。", "Kuncinya adalah memahami ini bukan diagnosis biasa, melainkan diagnosis sebagai titik awal pengobatan dan dukungan."),
    sentence("選択肢の中で", "Dalam pilihan jawaban, perhatikan hal berikut."),
    sentence("「何を目的としているか」 を丁寧に読み取る習慣を意識してみてください。", "Biasakan membaca dengan teliti apa tujuannya.")
  ])}
  ${choice("Pilihan 4", "主に認知症（dementia）が進行した人の入院治療を行う。", "is-wrong", [
    sentence("認知症疾患医療センターは、入院治療を目的とした施設ではなく、外来診療を基本としています。", "Pusat ini bukan fasilitas yang bertujuan utama rawat inap, melainkan dasarnya pelayanan rawat jalan."),
    sentence("必要に応じて医療機関との連携はありますが、入院そのものはセンターの機能に含まれていません。", "Jika diperlukan memang bekerja sama dengan institusi medis, tetapi rawat inap itu sendiri tidak termasuk fungsi pusat."),
    sentence("「外来診療が基本」「入院は機能に含まれない」「必要時は他機関と連携」という3点をセットで覚えると、迷わず判断できるようになりますよ。", "Ingat tiga hal: dasarnya rawat jalan, rawat inap bukan fungsi pusat, dan bila perlu bekerja sama dengan lembaga lain.")
  ])}
  ${choice("Pilihan 5", "介護保険法に定められている。", "is-wrong", [
    sentence("認知症疾患医療センターは、「介護保険法」ではなく、「医療制度」の枠組みで位置づけられている施設です。", "Pusat ini diposisikan dalam kerangka sistem medis, bukan Undang-Undang Asuransi Keperawatan."),
    sentence("名前に「介護」が含まれていないことに惑わされず、どの制度に基づいて設置されているのかをしっかり確認しておきましょう。", "Jangan bingung oleh nama; pastikan sistem apa yang menjadi dasar pendiriannya."),
    sentence("認知症疾患医療センターは、医療の中での支援拠点であり、介護保険上の施設とは別枠です。", "Pusat ini adalah basis dukungan dalam bidang medis dan berada di luar fasilitas dalam asuransi keperawatan."),
    sentence("試験では、「どの制度に基づいているのか？」を問う設問がよく出されるので、医療制度に基づく拠点という視点で覚えておくと安心ですよ。", "Dalam ujian sering ditanyakan berdasarkan sistem apa, jadi ingatlah sebagai basis yang berdasarkan sistem medis.")
  ])}
  ${section("Kesimpulan", [
    sentence("試験では、「誰が設置するのか」「どの法律に基づくのか」といった行政的な背景がよく問われます。", "Dalam ujian, latar administrasi seperti siapa yang mendirikan dan berdasarkan hukum apa sering ditanyakan."),
    sentence("こうした選択肢は一見よく似ていますが、細かい違いに注意が必要です。", "Pilihan seperti ini sekilas mirip, tetapi detail perbedaannya penting."),
    sentence("迷ったときは、「主語は誰か」「施設の役割は何か」に立ち返って、丁寧に読み取ることが正答への近道になります。", "Jika bingung, kembali pada siapa subjeknya dan apa peran fasilitasnya; membaca teliti adalah jalan cepat ke jawaban benar."),
    sentence("覚えるときは、「認知症疾患医療センター＝鑑別診断＋地域との連携支援の拠点」というかたちでイメージしてしておくと、記憶に残りやすくなりますよ。", "Saat mengingat, bayangkan Pusat Medis Penyakit Demensia = diagnosis banding + pusat dukungan kerja sama wilayah agar mudah melekat."),
    sentence("・設置主体は、都道府県または指定都市", "Penyelenggaranya adalah prefektur atau kota yang ditunjuk."),
    sentence("・所管法令は、医療制度（介護保険法ではない）", "Kerangka hukumnya adalah sistem medis, bukan Undang-Undang Asuransi Keperawatan."),
    sentence("・主な役割は、鑑別診断と支援体制の連携窓口", "Peran utama adalah diagnosis banding dan pintu koordinasi sistem dukungan."),
    sentence("受験対策では、「制度の主語」と「機能の中身」をペアで覚えておくのが効果的です。", "Untuk persiapan ujian, efektif mengingat subjek sistem dan isi fungsinya sebagai pasangan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-048": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Membahas arah kebijakan dukungan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「支援方針を検討する」です。", "Jawaban yang benar adalah \"Membahas arah kebijakan dukungan.\""),
    sentence("認知症初期集中支援チームは、認知症が疑われる人や診断を受けたばかりの人に対して、多職種が連携しながら、本人と家族に寄り添った支援方針を検討する役割を担っています。", "Tim Dukungan Intensif Tahap Awal Demensia berperan membahas arah dukungan bagi orang yang dicurigai demensia atau baru didiagnosis, dengan kerja sama banyak profesi dan mendampingi本人 serta keluarga."),
    sentence("不安や混乱の大きい「初期」の段階だからこそ、医師・看護師・社会福祉士などの専門職がチームで関わることが大切です。", "Karena tahap awal penuh kecemasan dan kebingungan, penting bagi dokter, perawat, pekerja sosial, dan profesi lain untuk terlibat sebagai tim."),
    sentence("支援は一人で抱え込むのではなく、「誰が、何を、どのように関わるか」をチーム全体で考えていきます。", "Dukungan tidak dipikul sendiri; seluruh tim memikirkan siapa melakukan apa dan bagaimana terlibat."),
    sentence("「初期だからこそチームで支える」ことをイメージすると、試験でも判断しやすくなりますよ。", "Bayangkan karena masih tahap awal maka harus didukung oleh tim; ini membantu penilaian dalam ujian.")
  ])}
  ${choice("Pilihan 1", "金銭管理を行う。", "is-wrong", [
    sentence("金銭管理は、認知症初期集中支援チームの役割には含まれていません。", "Pengelolaan uang tidak termasuk peran tim dukungan intensif tahap awal demensia."),
    sentence("日常生活における金銭の管理や財産の保護については、成年後見制度の利用や、ケアマネジャーによる支援など、別の制度やサービスの活用が必要になります。", "Untuk pengelolaan uang dalam kehidupan sehari-hari atau perlindungan aset, diperlukan penggunaan sistem lain seperti perwalian dewasa atau dukungan care manager."),
    sentence("試験では、それぞれの制度や支援の目的を正しく整理しておくことが大切です。", "Dalam ujian, penting menyusun dengan benar tujuan tiap sistem dan dukungan.")
  ])}
  ${choice("Pilihan 2", "支援方針を検討する。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("認知症初期集中支援チームの中心的な活動は、本人や家族のもとを訪問し、生活状況や認知機能、介護環境などを多職種で丁寧にアセスメントすることにあります。", "Kegiatan utama tim ini adalah mengunjungi本人 dan keluarga, lalu melakukan asesmen teliti oleh banyak profesi terhadap kondisi生活, fungsi kognitif, dan lingkungan perawatan."),
    sentence("保健師や看護師、社会福祉士、医師などが連携し、地域に出向いて早期に状況を把握し、今後どのような医療・介護サービスにつなげていくかを検討します。", "Public health nurse, perawat, pekerja sosial, dokter, dan lainnya bekerja sama, datang ke wilayah, memahami kondisi sejak dini, lalu membahas layanan medis dan care apa yang akan dihubungkan selanjutnya."),
    sentence("認知症が疑われる段階から早めに支援の仕組みを整えることで、本人や家族の不安を軽減し、より良い生活の継続につなげていくことが目的です。", "Tujuannya adalah menyiapkan sistem dukungan sejak tahap dicurigai demensia, mengurangi kecemasan本人 dan keluarga, serta menghubungkan pada keberlanjutan hidup yang lebih baik.")
  ])}
  ${choice("Pilihan 3", "居宅サービス計画書を作成する。", "is-wrong", [
    sentence("これは介護支援専門員（ケアマネジャー）が担う業務に該当します。", "Ini termasuk tugas care manager."),
    sentence("認知症初期集中支援チームは、あくまでも早期発見と初期対応に特化した支援体制であり、個別の介護サービス計画の作成や具体的なケアマネジメントはその範囲外です。", "Tim ini hanya sistem dukungan yang berfokus pada penemuan dini dan respons awal; penyusunan rencana layanan care individual dan care management konkret berada di luar cakupannya."),
    sentence("支援の方向性を整理したあとは、ケアマネジャーなどの専門職へ適切に引き継ぐことが求められます。", "Setelah arah dukungan disusun, perlu dilakukan serah terima yang tepat kepada profesi seperti care manager.")
  ])}
  ${choice("Pilihan 4", "介護保険サービスを契約する。", "is-wrong", [
    sentence("サービスの契約は、利用者本人（または家族）とサービス事業者との間で交わされる法的な合意であり、認知症初期集中支援チームが契約そのものに関与することはありません。", "Kontrak layanan adalah kesepakatan hukum antara pengguna本人 atau keluarga dan penyedia layanan; tim dukungan intensif tidak terlibat dalam kontrak itu sendiri."),
    sentence("支援チームの役割は、あくまでも「早期発見・早期対応」と「支援方針の整理・助言」であり、契約やサービス調整の実務はケアマネジャーなどが担う範囲です。", "Peran tim adalah penemuan dan respons dini serta penyusunan dan saran arah dukungan; praktik kontrak dan penyesuaian layanan adalah ranah care manager dan pihak terkait."),
    sentence("試験では、「誰が何をするのか」という役割の線引きが問われる場面が多いため、この点はしっかり押さえておきましょう。", "Dalam ujian sering ditanyakan batas peran siapa melakukan apa, jadi pahami poin ini.")
  ])}
  ${choice("Pilihan 5", "法定後見を行う。", "is-wrong", [
    sentence("法定後見制度の利用には、家庭裁判所への申し立てが必須であり、後見人は裁判所が選任します。", "Untuk menggunakan sistem perwalian legal, permohonan ke pengadilan keluarga wajib dilakukan, dan wali dipilih oleh pengadilan."),
    sentence("したがって、認知症初期集中支援チームが後見人になることはありません。", "Karena itu, tim dukungan intensif tahap awal demensia tidak menjadi wali."),
    sentence("ただし、本人や家族に対して、後見制度の内容を説明したり、必要に応じて市町村や地域包括支援センターと連携して申立ての支援を行うといった制度利用への橋渡しは、チームの重要な支援のひとつです。", "Namun menjelaskan isi sistem perwalian kepada本人 dan keluarga, atau bila perlu bekerja sama dengan kota/kabupaten dan pusat dukungan地域 untuk membantu permohonan, merupakan salah satu dukungan penting sebagai penghubung ke penggunaan sistem."),
    sentence("試験では、「制度そのものを行うのか」「利用へつなげる支援なのか」の違いを丁寧に見極めてくださいね。", "Dalam ujian, bedakan dengan teliti apakah tim menjalankan sistem itu sendiri atau memberi dukungan untuk menghubungkan ke penggunaannya.")
  ])}
  ${section("Kesimpulan", [
    sentence("認知症初期集中支援チームは、認知症が疑われる人や診断を受けたばかりの人に対して、多職種が連携しながら地域に出向き、本人や家族の状況を丁寧にアセスメントします。", "Tim dukungan intensif tahap awal demensia mendatangi wilayah untuk orang yang dicurigai demensia atau baru didiagnosis, bekerja sama lintas profesi, dan menilai kondisi本人 serta keluarga dengan teliti."),
    sentence("その上で、医療や介護、福祉などの関係機関と協力し、安心して地域で生活を続けられるように支援方針を整理する役割を担います。", "Berdasarkan itu, tim bekerja sama dengan lembaga medis, care, dan kesejahteraan untuk menyusun arah dukungan agar orang tersebut dapat terus hidup di wilayah dengan aman."),
    sentence("支援チーム自身がサービスの契約を結んだり、ケアプランを作成したりすることはありませんが、必要に応じて制度の紹介や関係機関への橋渡しを行うなど、初期の支援につなげる重要な役割を果たします。", "Tim ini tidak membuat kontrak layanan atau menyusun care plan, tetapi berperan penting menghubungkan ke dukungan awal, misalnya memperkenalkan sistem dan menjembatani ke lembaga terkait bila diperlukan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-049": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Partisipasi.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「参加」です。", "Jawaban yang benar adalah \"Partisipasi.\""),
    sentence("ICF（国際生活機能分類）は、人の健康や障害を、3つのレベルで捉える視点をもっています。", "ICF atau Klasifikasi Internasional Fungsi Kehidupan memiliki sudut pandang untuk memahami kesehatan dan disabilitas manusia dalam tiga level."),
    sentence("それぞれが、日常生活や社会的な役割との関わりを整理するための枠組みです。", "Masing-masing adalah kerangka untuk menyusun kaitan dengan kehidupan sehari-hari dan peran sosial."),
    sentence("その3つとは、 心身機能・身体構造（心身レベル） ・活動（生活レベル） ・参加（社会レベル） です。", "Tiga level itu adalah fungsi dan struktur tubuh atau level tubuh-pikiran, aktivitas atau level kehidupan, dan partisipasi atau level sosial."),
    sentence("このうち、「社会（人生）レベル」に該当するのは「参加」です。", "Di antara ini, yang termasuk level sosial atau kehidupan adalah partisipasi."),
    sentence("たとえば、地域の集まりに出る、仕事をする、家庭内の役割を担う、といった社会の中での関わりや役割への参加を指します。", "Contohnya ikut perkumpulan wilayah, bekerja, atau menjalankan peran dalam keluarga; ini menunjuk pada keterlibatan dan peran dalam masyarakat.")
  ])}
  ${choice("Pilihan 1", "心身機能・身体構造", "is-wrong", [
    sentence("「心身機能・身体構造」は、筋力や視力、内臓の働きといった身体そのものの状態や機能を表すもので、ICFでは「心身レベル」に位置づけられます。", "\"Fungsi dan struktur tubuh\" menggambarkan kondisi dan fungsi tubuh itu sendiri, seperti kekuatan otot, penglihatan, dan kerja organ dalam; dalam ICF ini berada pada level tubuh-pikiran."),
    sentence("社会的側面には該当しません。", "Ini tidak termasuk aspek sosial.")
  ])}
  ${choice("Pilihan 2", "活動", "is-wrong", [
    sentence("「活動」は、食事や着替え、歩行など、日常生活の動作や行動が対象となります。", "\"Aktivitas\" mencakup gerakan dan tindakan生活 sehari-hari seperti makan, berpakaian, dan berjalan."),
    sentence("ICFでは「生活レベル」であり、社会参加という視点とは異なります。", "Dalam ICF ini adalah level kehidupan, berbeda dari sudut pandang partisipasi sosial.")
  ])}
  ${choice("Pilihan 3", "参加", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("「参加」は、社会的な場面への関わりを示します。", "\"Partisipasi\" menunjukkan keterlibatan dalam situasi sosial."),
    sentence("地域活動や仕事、家族内の役割を果たすことなどが含まれます。", "Ini mencakup kegiatan wilayah, pekerjaan, dan menjalankan peran dalam keluarga."),
    sentence("ICFにおいては、「社会（人生）レベル」に該当する重要な概念です。", "Dalam ICF, ini adalah konsep penting yang termasuk level sosial atau kehidupan.")
  ])}
  ${choice("Pilihan 4", "機能障害", "is-wrong", [
    sentence("「機能障害」は、心身機能・身体構造のいずれかに支障がある状態のことを表しています。", "\"Gangguan fungsi\" menunjukkan kondisi adanya masalah pada fungsi tubuh-pikiran atau struktur tubuh."),
    sentence("レベルを分類する言葉ではなく、状態を示す用語です。", "Ini bukan istilah untuk mengklasifikasikan level, melainkan istilah yang menunjukkan kondisi.")
  ])}
  ${choice("Pilihan 5", "活動制限", "is-wrong", [
    sentence("これは「活動」レベルにおける障害や制限のことです。", "Ini adalah gangguan atau pembatasan pada level aktivitas."),
    sentence("たとえば、歩行に時間がかかる、衣服の着脱が一人で難しいなどが該当します。", "Contohnya, berjalan membutuhkan waktu lama atau sulit melepas dan memakai pakaian sendiri."),
    sentence("社会的な参加の範囲ではありません。", "Ini bukan cakupan partisipasi sosial.")
  ])}
  ${section("Kesimpulan", [
    sentence("ICFは、介護やリハビリの支援に関わるうえで、「どのレベルの問題なのか」を明確に把握することが大切です。", "Dalam dukungan care dan rehabilitasi, ICF menekankan pentingnya memahami dengan jelas masalahnya berada pada level apa."),
    sentence("「参加」という言葉を見たら、「社会とのつながり」や「人生の役割」と結びつけて覚えておきましょう。", "Jika melihat kata partisipasi, hubungkan dengan hubungan sosial dan peran dalam kehidupan."),
    sentence("また、「活動」と「参加」は混同しやすいので、具体例で区別するクセをつけておくと、本番で迷いにくくなります。", "Aktivitas dan partisipasi mudah tertukar, jadi biasakan membedakannya dengan contoh konkret agar tidak bingung saat ujian."),
    sentence("「活動」と「参加」が迷う選択肢に出たら、「その行動は他者や社会とつながっているか？」を考えてみてください。", "Jika bingung antara aktivitas dan partisipasi, pikirkan apakah tindakan itu terhubung dengan orang lain atau masyarakat."),
    sentence("社会とのかかわりがあれば「参加」、そうでなければ「活動」と見分けましょう。", "Jika ada hubungan dengan masyarakat, itu partisipasi; jika tidak, itu aktivitas."),
    sentence("落ち着いて具体例に当てはめれば、得点源になりますよ。", "Jika tenang dan mencocokkan dengan contoh konkret, bagian ini bisa menjadi sumber nilai.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-050": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Orang dengan disabilitas menyadari kemampuan dan kekuatannya sendiri lalu menghadapi masalah.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「障害のある人が自らの能力や長所に気づき、課題に対応する。」です。", "Jawaban yang benar adalah \"Orang dengan disabilitas menyadari kemampuan dan kelebihannya sendiri, lalu menghadapi masalah.\""),
    sentence("エンパワメントとは、外から力を与えることではなく、本人がもともと持っている力や可能性に気づき、それを活かす力を引き出す支援のあり方を指します。", "Empowerment bukan memberi kekuatan dari luar, tetapi bentuk dukungan untuk membantu本人 menyadari kemampuan dan potensi yang sudah dimiliki, lalu menarik keluar kekuatan untuk memanfaatkannya."),
    sentence("この考え方では、支援者が主導するのではなく、本人の意思決定や主体性を尊重することが基本です。", "Dalam cara pikir ini, dasarnya bukan pendukung yang memimpin, melainkan menghormati pengambilan keputusan dan kemandirian本人."),
    sentence("大切なのは、「できないこと」に注目するのではなく、「できること」や「本人のやりたいこと」に目を向ける姿勢です。", "Yang penting adalah sikap melihat hal yang bisa dilakukan dan hal yang ingin dilakukan本人, bukan berfokus pada hal yang tidak bisa dilakukan."),
    sentence("エンパワメントの選択肢では、「本人の力を引き出す」「主体性を支える」といったキーワードが正答につながりますよ。", "Dalam pilihan tentang empowerment, kata kunci seperti menarik kekuatan本人 dan mendukung kemandirian mengarah pada jawaban benar.")
  ])}
  ${choice("Pilihan 1", "障害のある人が障害のない人と同等に生活し、活動する社会を目指す。", "is-wrong", [
    sentence("これはノーマライゼーションの考え方を示しています。", "Ini menunjukkan pemikiran normalisasi."),
    sentence("ノーマライゼーションは、障害のある人もない人も、同じように普通の生活を送れる社会をつくることを目指す理念です。", "Normalisasi adalah prinsip yang bertujuan menciptakan masyarakat tempat orang dengan dan tanpa disabilitas dapat menjalani kehidupan biasa dengan setara."),
    sentence("社会全体の在り方を示すこの選択肢は、エンパワメントとは視点も目的も異なる点に注意しましょう。", "Pilihan ini menunjukkan bentuk masyarakat secara keseluruhan, sehingga sudut pandang dan tujuannya berbeda dari empowerment.")
  ])}
  ${choice("Pilihan 2", "専門職が主導し、障害がある人は受動的に支援を受ける。", "is-wrong", [
    sentence("この選択肢は、従来型の「保護的な支援」の考え方に近い内容です。", "Pilihan ini dekat dengan cara pikir dukungan protektif model lama."),
    sentence("つまり、「支援者が守る・決める」といった方向性であり、エンパワメントの本質である「本人が自ら選び、行動する」という考え方とは対極にあります。", "Artinya arahnya pendukung melindungi atau memutuskan, dan ini berlawanan dengan inti empowerment yaitu本人 memilih dan bertindak sendiri.")
  ])}
  ${choice("Pilihan 3", "障害のある人が自らの能力や長所に気づき、課題に対応する。", "is-correct", [
    sentence("正解。", "Benar."),
    sentence("この選択肢は、エンパワメントの基本的な定義に最も忠実な内容です。", "Pilihan ini paling sesuai dengan definisi dasar empowerment."),
    sentence("本人が「自分にもできることがある」と実感することで、前向きな行動や人生への姿勢が自然と変わっていきます。", "Ketika本人 merasakan bahwa ia juga memiliki hal yang bisa dilakukan, tindakan positif dan sikap terhadap hidup akan berubah secara alami."),
    sentence("試験では、「支援者が何かをしてあげる」という表現よりも、本人が自ら力を発揮できるように支える視点を選ぶことがポイントですよ。", "Dalam ujian, poinnya adalah memilih sudut pandang yang mendukung本人 agar mampu menggunakan kekuatannya sendiri, bukan ungkapan pendukung melakukan sesuatu untuknya.")
  ])}
  ${choice("Pilihan 4", "障害のある人が、主体性や人権が守られないことに耐える。", "is-wrong", [
    sentence("「耐える」という言葉が使われている時点で、エンパワメントの考え方とは真逆の立場になります。", "Begitu kata bertahan atau menahan digunakan, posisinya sudah berlawanan dengan empowerment."),
    sentence("支援は、本人の尊厳や権利を守ることを出発点とすべきであり、「我慢を求める関わり」は適切ではありません。", "Dukungan harus dimulai dari menjaga martabat dan hak本人; keterlibatan yang meminta orang untuk menahan diri tidak tepat.")
  ])}
  ${choice("Pilihan 5", "障害のある人が、医学的リハビリテーションを受ける。", "is-wrong", [
    sentence("これは医療的なアプローチの説明であり、「生活」「人間関係」「社会参加」といった視点から本人の力を引き出すエンパワメントの考え方とは異なります。", "Ini adalah penjelasan pendekatan medis, berbeda dari empowerment yang menarik kekuatan本人 dari sudut kehidupan, hubungan manusia, dan partisipasi sosial."),
    sentence("たしかにリハビリは大切な支援ですが、それ自体がエンパワメントではなく、「どう関わるか」「本人の思いが活かされているか」が問われます。", "Rehabilitasi memang dukungan penting, tetapi rehabilitasi itu sendiri bukan empowerment; yang ditanyakan adalah bagaimana terlibat dan apakah pikiran本人 dimanfaatkan.")
  ])}
  ${section("Kesimpulan", [
    sentence("選択肢の中に「自己決定」「気づく」「主体的に」「できること」「強み」といった言葉が出てきたら、それはエンパワメントの視点に基づいた内容である可能性が高いといえます。", "Jika dalam pilihan muncul kata seperti penentuan diri, menyadari, secara mandiri, hal yang bisa dilakukan, atau kekuatan, kemungkinan besar itu berdasarkan sudut empowerment."),
    sentence("反対に、「受動的」「従う」「我慢する」「専門職が主導する」といった表現があれば、エンパワメントとは逆の考え方を示していると判断できます。", "Sebaliknya, jika ada ungkapan pasif, mengikuti, menahan diri, atau profesi ahli yang memimpin, itu dapat dinilai sebagai pemikiran kebalikan dari empowerment."),
    sentence("試験では、「誰が主体となっているか」に着目して選ぶことが、正解にたどり着く大きなヒントになりますよ。", "Dalam ujian, memperhatikan siapa yang menjadi subjek utama adalah petunjuk besar untuk mencapai jawaban benar.")
  ], "kaigo-id-card kaigo-id-point")}
  `)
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
console.log(`Updated ${updated} manual 2025 explanations.`);
