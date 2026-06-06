import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(japanese, indonesian) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(japanese)}</span><br />${escapeHtml(indonesian)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function buildExplanation(question, content) {
  const choiceSections = question.choices.map((choice) => {
    const note = content.choices[choice.id];
    if (!note) {
      throw new Error(`Missing explanation for ${question.id} choice ${choice.id}`);
    }

    const status = choice.id === question.correctChoiceId ? "is-correct" : "is-wrong";
    return section(
      `Pilihan ${choice.id}. ${escapeHtml(choice.html)}`,
      note,
      `kaigo-id-choice ${status}`,
    );
  });

  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${choiceSections.join("\n  ")}
  ${section("Poin Ujian", content.point)}
</div>`;
}

const explanations = {
  "2024-071": {
    overview: [
      ["この問題は、洪水に関する警戒レベル3が発令されたときの対応を問うています。", "Soal ini menanyakan tindakan ketika peringatan level 3 terkait banjir dikeluarkan."],
      ["警戒レベル3では、高齢者など避難に時間がかかる人は避難を開始します。", "Pada level 3, lansia dan orang yang membutuhkan waktu lebih lama harus mulai mengungsi."],
      ["3階建ての施設では、上の階へ移動する垂直避難が適切です。", "Di fasilitas tiga lantai, evakuasi vertikal menuju lantai yang lebih tinggi adalah tindakan yang tepat."],
    ],
    choices: {
      1: [["玄関のドアを開けたままにすることは、洪水時の安全確保にはつながりません。", "Membiarkan pintu masuk terbuka tidak melindungi penghuni saat banjir."]],
      2: [["消火器による初期消火は、火災が発生したときの対応です。", "Pemadaman awal dengan alat pemadam adalah tindakan untuk kebakaran."]],
      3: [["利用者を上の階へ誘導することで、浸水から安全を確保できます。", "Mengarahkan pengguna ke lantai atas dapat melindungi mereka dari genangan banjir."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      4: [["家族への連絡も必要ですが、まず利用者の安全を確保することが優先です。", "Menghubungi keluarga penting, tetapi keselamatan pengguna harus diprioritaskan terlebih dahulu."]],
      5: [["転倒しやすい物の固定は、主に地震への備えです。", "Mengamankan benda yang mudah jatuh terutama merupakan persiapan menghadapi gempa."]],
    },
    point: [["「洪水」「警戒レベル3」「高齢者」「建物の上階」という語から、早期の垂直避難を判断します。", "Kata kuncinya adalah banjir, level 3, lansia, dan lantai atas bangunan: pilih evakuasi vertikal lebih awal."]],
  },
  "2024-072": {
    overview: [
      ["感染症対策の基本は、すべての血液や体液などを感染の可能性があるものとして扱う標準予防策です。", "Dasar pencegahan infeksi adalah standard precautions: darah dan cairan tubuh dianggap berpotensi menularkan infeksi."],
      ["排泄介助では、利用者ごとに手袋を交換し、交差感染を防ぎます。", "Dalam bantuan eliminasi, sarung tangan diganti untuk setiap pengguna guna mencegah infeksi silang."],
    ],
    choices: {
      1: [["施設では、衛生的に管理しやすい液体石鹸を使用します。", "Di fasilitas digunakan sabun cair karena lebih mudah dikelola secara higienis."]],
      2: [["くしゃみを手で押さえた後は、配膳を続ける前に手指衛生を行います。", "Setelah menutup bersin dengan tangan, kebersihan tangan harus dilakukan sebelum melanjutkan penyajian makanan."]],
      3: [["嘔吐物には病原体が含まれる可能性があるため、手袋などの防護具を使用します。", "Muntahan dapat mengandung patogen sehingga harus ditangani dengan sarung tangan dan alat pelindung."]],
      4: [["利用者が変わるたびに手袋を交換することで、病原体の伝播を防ぎます。", "Mengganti sarung tangan setiap berganti pengguna mencegah perpindahan patogen."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      5: [["うがい用のコップを共用すると、唾液を介して感染が広がるおそれがあります。", "Berbagi gelas berkumur dapat menularkan infeksi melalui air liur."]],
    },
    point: [["感染源をなくすこと、感染経路を遮断すること、抵抗力を高めることが感染対策の基本です。", "Prinsipnya adalah menghilangkan sumber infeksi, memutus jalur penularan, dan meningkatkan daya tahan tubuh."]],
  },
  "2024-073": {
    overview: [
      ["介護福祉職は、医師や薬剤師の指示に従って服薬を介助します。", "Care worker membantu pemberian obat sesuai instruksi dokter dan apoteker."],
      ["薬の時間や量を自己判断で変更せず、効果や副作用を理解して利用者の状態を観察します。", "Waktu dan dosis tidak boleh diubah sendiri; efek serta efek samping perlu dipahami untuk mengamati kondisi pengguna."],
    ],
    choices: {
      1: [["服薬時間は薬によって異なるため、すべて食後に統一することはできません。", "Waktu minum berbeda menurut obat sehingga tidak dapat disamakan semuanya setelah makan."]],
      2: [["残った薬を介護福祉職の判断で処分してはいけません。医療職に報告します。", "Obat sisa tidak boleh dibuang berdasarkan keputusan care worker; harus dilaporkan kepada tenaga medis."]],
      3: [["薬の一包化は、医師の処方に基づいて薬剤師が行います。", "Pengemasan beberapa obat menjadi satu dilakukan apoteker berdasarkan resep dokter."]],
      4: [["その日の体調を見て介護福祉職が用量を変更することはできません。", "Care worker tidak boleh mengubah dosis berdasarkan kondisi pengguna pada hari itu."]],
      5: [["副作用を理解していれば、服薬前後の変化を観察し、早く報告できます。", "Dengan memahami efek samping, perubahan sebelum dan sesudah minum obat dapat diamati dan segera dilaporkan."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
    },
    point: [["介護福祉職の役割は、指示どおりに介助し、観察し、異常を報告することです。", "Peran care worker adalah membantu sesuai instruksi, mengamati, dan melaporkan kelainan."]],
  },
  "2024-074": {
    overview: [
      ["非言語コミュニケーションには、表情、視線、うなずき、身ぶりなどがあります。", "Komunikasi nonverbal meliputi ekspresi wajah, tatapan, anggukan, dan gerakan tubuh."],
      ["マスクで口元が見えないため、目元の笑顔と大きなうなずきで共感を示します。", "Karena mulut tertutup masker, empati ditunjukkan melalui senyum pada mata dan anggukan yang jelas."],
    ],
    choices: {
      1: [["紙に文字を書いて伝える方法は、文字を使った言語コミュニケーションです。", "Menulis pada kertas adalah komunikasi verbal menggunakan tulisan."]],
      2: [["目元の表情とうなずきは、言葉を使わずに喜びへの共感を伝えられます。", "Ekspresi mata dan anggukan dapat menyampaikan empati terhadap kebahagiaan tanpa kata-kata."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      3: [["耳元で話すことは言語コミュニケーションであり、感染対策上も距離に配慮が必要です。", "Berbicara di dekat telinga tetap merupakan komunikasi verbal dan jarak juga perlu diperhatikan untuk pencegahan infeksi."]],
      4: [["ゆっくり話しても、言葉を使っているため非言語コミュニケーションではありません。", "Walaupun berbicara perlahan, tetap bukan komunikasi nonverbal karena menggunakan kata-kata."]],
      5: [["五十音表も文字を用いて意味を伝える言語的な方法です。", "Papan kana juga merupakan metode verbal karena menyampaikan makna melalui tulisan."]],
    },
    point: [["設問に「非言語」とあるときは、表情、視線、姿勢、身ぶり、接触などに注目します。", "Jika soal menyebut nonverbal, fokus pada ekspresi, tatapan, postur, gerakan, dan sentuhan."]],
  },
  "2024-075": {
    overview: [
      ["家族との信頼関係を築くには、まず家族の経験や気持ちを受容的・共感的に聴くことが大切です。", "Untuk membangun kepercayaan dengan keluarga, langkah awal adalah mendengarkan pengalaman dan perasaannya secara menerima dan empatik."],
      ["助言や情報提供を急ぐ前に、家族が理解されたと感じられる関係をつくります。", "Sebelum terburu-buru memberi saran atau informasi, bangun hubungan yang membuat keluarga merasa dipahami."],
    ],
    choices: {
      1: [["介護技術を教えることは支援になりますが、信頼関係を築く最初の対応ではありません。", "Mengajarkan teknik perawatan bermanfaat, tetapi bukan respons awal untuk membangun kepercayaan."]],
      2: [["当事者の会を提案することは情報提供であり、家族の思いを聴くことが先です。", "Menyarankan kelompok pendukung adalah pemberian informasi; mendengarkan perasaan keluarga perlu dilakukan terlebih dahulu."]],
      3: [["介護体験を共感的に聴くことで、家族は自分の苦労や気持ちを理解してもらえたと感じます。", "Mendengarkan pengalaman merawat dengan empati membuat keluarga merasa kesulitan dan perasaannya dipahami."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      4: [["介護を続ける強い気持ちを直接確認すると、家族に圧力を与える可能性があります。", "Menanyakan langsung tekad untuk terus merawat dapat memberi tekanan kepada keluarga."]],
      5: [["介護保険の説明は必要に応じて行いますが、信頼形成の中心は共感的な傾聴です。", "Penjelasan asuransi perawatan diberikan bila perlu, tetapi inti pembentukan kepercayaan adalah mendengarkan secara empatik."]],
    },
    point: [["信頼関係を問う問題では、「傾聴」「受容」「共感」を優先します。", "Pada soal tentang hubungan kepercayaan, prioritaskan mendengarkan, menerima, dan berempati."]],
  },
  "2024-076": {
    overview: [
      ["Eさんは単語を理解できますが、単語がつながった長い文の理解が難しい状態です。", "E dapat memahami kata, tetapi sulit memahami kalimat panjang yang menghubungkan beberapa kata."],
      ["重要な語だけを使い、短く分かりやすく伝えることが適切です。", "Informasi sebaiknya disampaikan secara singkat dan jelas dengan kata-kata penting saja."],
    ],
    choices: {
      1: [["何が分からないかを説明してもらう質問は、Eさんにさらに言語的な負担をかけます。", "Meminta E menjelaskan bagian yang tidak dipahami menambah beban bahasa."]],
      2: [["「お風呂」「あした」という重要な単語だけにすると、意味を理解しやすくなります。", "Menggunakan hanya kata kunci 'mandi' dan 'besok' membuat makna lebih mudah dipahami."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      3: [["本人が今日入りたいと決めつけて確認すると、混乱を強める可能性があります。", "Menganggap bahwa ia ingin mandi hari ini dapat menambah kebingungan."]],
      4: [["言い換えても文が長いため、Eさんには理解しにくいままです。", "Walaupun diubah susunannya, kalimat tetap panjang dan sulit dipahami E."]],
      5: [["一音ずつ区切ると単語全体の意味が捉えにくくなります。", "Memisahkan setiap bunyi membuat makna kata secara keseluruhan lebih sulit ditangkap."]],
    },
    point: [["失語症への対応では、短い文、具体的な語、十分な待ち時間を意識します。", "Untuk afasia, gunakan kalimat pendek, kata konkret, dan berikan waktu yang cukup."]],
  },
  "2024-077": {
    overview: [
      ["抑うつ状態の人のつらさを否定したり、安易に励ましたりしてはいけません。", "Penderitaan orang dengan depresi tidak boleh disangkal atau langsung dibalas dengan semangat yang dangkal."],
      ["まず本人の言葉を受け止め、つらい気持ちに共感することが大切です。", "Pertama, terima ucapannya dan tunjukkan empati terhadap perasaan berat yang dialami."],
    ],
    choices: {
      1: [["「落ちこんだらだめ」と言うことは、本人の感情を否定する対応です。", "Mengatakan 'jangan murung' menyangkal perasaan orang tersebut."]],
      2: [["「とてもつらいのですね」は、本人の苦しさを受け止める共感的な言葉です。", "Kalimat 'rasanya sangat berat, ya' menerima penderitaan orang tersebut secara empatik."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      3: [["理由を責めるように質問すると、本人をさらに追い詰める可能性があります。", "Pertanyaan yang terdengar menyalahkan dapat semakin menekan orang tersebut."]],
      4: [["気持ちを受け止めずに活動へ誘うことは、最初の対応として適切ではありません。", "Mengajak beraktivitas tanpa menerima perasaannya terlebih dahulu bukan respons awal yang tepat."]],
      5: [["「頑張って」という励ましは、抑うつ状態の人には負担になることがあります。", "Ucapan 'berusahalah' dapat menjadi beban bagi orang yang sedang depresi."]],
    },
    point: [["死にたいという発言は軽視せず、共感的に聴いたうえで速やかに専門職へ報告します。", "Ucapan ingin mati tidak boleh dianggap ringan; dengarkan secara empatik dan segera laporkan kepada tenaga profesional."]],
  },
  "2024-078": {
    overview: [
      ["網膜色素変性症では、暗い場所で見えにくくなる夜盲がみられます。", "Pada retinitis pigmentosa dapat terjadi rabun senja, yaitu sulit melihat di tempat gelap."],
      ["Gさんの驚きと不安を受け止めたうえで、安全に歩けるよう援助を申し出ます。", "Setelah menerima rasa terkejut dan cemas G, tawarkan bantuan agar ia dapat berjalan dengan aman."],
    ],
    choices: {
      1: [["驚かせたことを認め、気持ちを受け止めてから一緒に歩くことを提案しています。", "Respons ini mengakui bahwa G terkejut, menerima perasaannya, lalu menawarkan berjalan bersama."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      2: [["明るくする助言だけでは、Gさんの驚きや不安を受け止めていません。", "Hanya memberi saran tentang pencahayaan tidak menerima rasa terkejut dan cemas G."]],
      3: [["点字の練習は、今この場での不安と安全への対応にはなりません。", "Latihan braille tidak menjawab kecemasan dan kebutuhan keselamatan pada saat itu."]],
      4: [["白杖の使用を一方的に勧める前に、本人の状態と希望を確認する必要があります。", "Sebelum menyarankan tongkat putih secara sepihak, kondisi dan keinginan pengguna perlu diperiksa."]],
      5: [["暗い表情を否定して励ますことは、受容的な対応ではありません。", "Menyangkal ekspresi sedih lalu menyemangati bukan respons yang menerima."]],
    },
    point: [["受容的対応では、まず感情を言葉で受け止め、その後に必要な援助を提案します。", "Dalam respons menerima, akui perasaannya terlebih dahulu, kemudian tawarkan bantuan yang diperlukan."]],
  },
  "2024-079": {
    overview: [
      ["事例検討は、実際の事例についてチームで課題を共有し、よりよい解決策を考えるために行います。", "Pembahasan kasus dilakukan untuk berbagi masalah kasus nyata dalam tim dan mencari solusi yang lebih baik."],
      ["複数の視点から事例を検討することで、支援方法を改善できます。", "Meninjau kasus dari berbagai sudut pandang membantu memperbaiki metode dukungan."],
    ],
    choices: {
      1: [["家族への説明と同意は介護計画の過程で必要ですが、事例検討そのものの目的ではありません。", "Penjelasan dan persetujuan keluarga diperlukan dalam proses care plan, tetapi bukan tujuan utama pembahasan kasus."]],
      2: [["上司への報告と了解だけでは、チームで課題を検討することになりません。", "Sekadar melapor dan meminta persetujuan atasan bukan pembahasan masalah oleh tim."]],
      3: [["チームの交流を深めることは副次的な効果であり、主な目的ではありません。", "Mempererat interaksi tim mungkin menjadi efek tambahan, tetapi bukan tujuan utamanya."]],
      4: [["チームで課題を共有し、複数の意見から解決策を見いだすことが事例検討の中心です。", "Inti pembahasan kasus adalah berbagi masalah dalam tim dan menemukan solusi dari berbagai pendapat."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      5: [["各職種の悩みを共有するだけでは、特定の事例の解決にはつながりません。", "Hanya berbagi kekhawatiran tiap profesi tidak langsung menyelesaikan kasus tertentu."]],
    },
    point: [["事例検討のキーワードは、「課題の共有」「多角的な検討」「解決策」です。", "Kata kuncinya adalah berbagi masalah, meninjau dari banyak sudut, dan menemukan solusi."]],
  },
  "2024-080": {
    overview: [
      ["介護施設のレクリエーションは、単なる娯楽ではなく、生活機能や意欲、社会参加を支える活動です。", "Rekreasi di fasilitas bukan sekadar hiburan, tetapi mendukung fungsi hidup, motivasi, dan partisipasi sosial."],
      ["買い物や調理など生活に結びついた活動は、身体機能や認知機能を使う機会になります。", "Kegiatan yang terkait kehidupan seperti berbelanja dan memasak memberi kesempatan menggunakan fungsi fisik dan kognitif."],
    ],
    choices: {
      1: [["参加を全員に強制せず、利用者一人ひとりの意思や体調を尊重します。", "Partisipasi tidak boleh dipaksakan; keinginan dan kondisi setiap pengguna harus dihormati."]],
      2: [["毎回違う内容にする必要はなく、本人の興味や目的に合うことが重要です。", "Program tidak harus selalu berbeda; yang penting sesuai minat dan tujuan pengguna."]],
      3: [["買い物や調理は、日常生活に必要な能力を活用できる意味のある活動です。", "Berbelanja dan memasak adalah kegiatan bermakna yang menggunakan kemampuan kehidupan sehari-hari."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      4: [["過去の趣味は本人らしさや記憶に結びつくため、積極的に取り入れます。", "Hobi masa lalu berkaitan dengan identitas dan ingatan sehingga justru dapat dimasukkan dalam program."]],
      5: [["地域ボランティアとの交流は、社会とのつながりを保つ機会になります。", "Interaksi dengan relawan masyarakat membantu menjaga hubungan sosial."]],
    },
    point: [["本人の選択を尊重し、生活歴や興味に合った意味のある活動を選びます。", "Hormati pilihan pengguna dan pilih kegiatan bermakna yang sesuai riwayat hidup serta minatnya."]],
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const content = explanations[question.id];
  if (!content) continue;

  question.explanationHtml = buildExplanation(question, content);
  updated += 1;
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, received ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
