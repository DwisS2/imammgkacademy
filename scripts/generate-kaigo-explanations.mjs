import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions.json";

const jpToIdTerms = [
  ["介護福祉職", "tenaga care worker / pekerja kesejahteraan perawatan"],
  ["介護福祉士", "care worker bersertifikat"],
  ["利用者", "pengguna layanan"],
  ["高齢者", "lansia"],
  ["障害者", "penyandang disabilitas"],
  ["障害のある児童", "anak dengan disabilitas"],
  ["認知症", "demensia"],
  ["要介護認定", "penetapan tingkat kebutuhan perawatan"],
  ["要支援認定", "penetapan kebutuhan dukungan"],
  ["介護保険制度", "sistem asuransi perawatan jangka panjang"],
  ["医療保険制度", "sistem asuransi kesehatan"],
  ["地域包括支援センター", "pusat dukungan terpadu masyarakat"],
  ["地域ケア会議", "rapat care masyarakat"],
  ["地域移行支援", "dukungan transisi kembali ke masyarakat"],
  ["地域定着支援", "dukungan menetap di masyarakat"],
  ["居宅介護", "perawatan di rumah"],
  ["訪問介護", "home help / kunjungan perawatan"],
  ["訪問看護", "kunjungan keperawatan"],
  ["通所介護", "day service / layanan harian"],
  ["短期入所", "short stay / tinggal jangka pendek"],
  ["施設入所支援", "dukungan tinggal di fasilitas"],
  ["生活介護", "perawatan kehidupan sehari-hari"],
  ["共同生活援助", "group home / bantuan hidup bersama"],
  ["就労継続支援", "dukungan kerja berkelanjutan"],
  ["相談支援", "dukungan konsultasi"],
  ["個別支援計画", "rencana dukungan individual"],
  ["介護計画", "rencana perawatan"],
  ["ケアプラン", "care plan / rencana layanan"],
  ["自立支援", "dukungan kemandirian"],
  ["自己決定", "pengambilan keputusan sendiri"],
  ["意思決定支援", "dukungan pengambilan keputusan"],
  ["アドボカシー", "advokasi / membela hak dan keinginan pengguna"],
  ["尊厳", "martabat"],
  ["権利擁護", "perlindungan hak"],
  ["虐待", "kekerasan / penganiayaan"],
  ["身体拘束", "pembatasan fisik"],
  ["意思", "kehendak / kemauan"],
  ["希望", "keinginan / harapan"],
  ["同意", "persetujuan"],
  ["説明", "penjelasan"],
  ["多職種連携", "kolaborasi antarprofesi"],
  ["他職種", "profesi lain"],
  ["看護師", "perawat"],
  ["医師", "dokter"],
  ["理学療法士", "fisioterapis"],
  ["作業療法士", "terapis okupasi"],
  ["言語聴覚士", "terapis wicara dan pendengaran"],
  ["社会福祉士", "pekerja sosial"],
  ["精神保健福祉士", "pekerja sosial kesehatan jiwa"],
  ["介護支援専門員", "care manager"],
  ["民生委員", "komisioner kesejahteraan masyarakat"],
  ["成年後見制度", "sistem perwalian orang dewasa"],
  ["生活保護", "bantuan sosial kehidupan"],
  ["生存権", "hak untuk hidup layak"],
  ["社会福祉法人", "badan hukum kesejahteraan sosial"],
  ["評議員会", "dewan penilai / council"],
  ["保険者", "penanggung asuransi"],
  ["被保険者", "peserta asuransi"],
  ["財源", "sumber dana"],
  ["保険料", "premi asuransi"],
  ["公費", "dana publik"],
  ["自己負担", "biaya tanggungan sendiri"],
  ["身体障害", "disabilitas fisik"],
  ["知的障害", "disabilitas intelektual"],
  ["精神障害", "disabilitas mental"],
  ["発達障害", "gangguan perkembangan"],
  ["高次脳機能障害", "gangguan fungsi otak tingkat tinggi"],
  ["難病", "penyakit sulit disembuhkan"],
  ["片麻痺", "hemiplegia / lumpuh satu sisi"],
  ["脳梗塞", "infark serebral / stroke sumbatan"],
  ["脳血管疾患", "penyakit pembuluh darah otak"],
  ["骨粗鬆症", "osteoporosis"],
  ["廃用症候群", "sindrom penurunan fungsi karena tidak digunakan"],
  ["褥瘡", "luka tekan"],
  ["脱水", "dehidrasi"],
  ["誤嚥", "aspirasi / makanan masuk ke saluran napas"],
  ["嚥下", "menelan"],
  ["咀嚼", "mengunyah"],
  ["口腔ケア", "perawatan mulut"],
  ["排泄", "eliminasi / buang air"],
  ["排尿", "buang air kecil"],
  ["排便", "buang air besar"],
  ["入浴", "mandi"],
  ["清潔", "kebersihan"],
  ["更衣", "ganti pakaian"],
  ["移乗", "transfer posisi"],
  ["移動", "mobilitas / berpindah"],
  ["歩行", "berjalan"],
  ["車いす", "kursi roda"],
  ["杖", "tongkat"],
  ["福祉用具", "alat bantu kesejahteraan"],
  ["住宅改修", "modifikasi rumah"],
  ["感染予防", "pencegahan infeksi"],
  ["手洗い", "cuci tangan"],
  ["標準予防策", "standard precautions / kewaspadaan standar"],
  ["終末期", "akhir hayat"],
  ["看取り", "pendampingan akhir hayat"],
  ["緩和ケア", "perawatan paliatif"],
  ["医療的ケア", "perawatan medis tertentu"],
  ["喀痰吸引", "pengisapan dahak"],
  ["経管栄養", "nutrisi lewat selang"],
  ["コミュニケーション", "komunikasi"],
  ["傾聴", "mendengarkan aktif"],
  ["受容", "menerima tanpa menghakimi"],
  ["共感", "empati"],
  ["沈黙", "diam / jeda komunikasi"],
  ["非言語的", "nonverbal"],
  ["記録", "pencatatan"],
  ["報告", "pelaporan"],
  ["観察", "observasi"],
  ["アセスメント", "asesmen"],
  ["介護過程", "proses perawatan"],
  ["課題", "masalah / kebutuhan"],
  ["目標", "tujuan"],
  ["評価", "evaluasi"],
  ["睡眠", "tidur"],
  ["記憶", "memori"],
  ["見当識", "orientasi waktu, tempat, dan orang"],
  ["幻視", "halusinasi visual"],
  ["妄想", "waham"],
  ["中核症状", "gejala inti"],
  ["行動・心理症状", "gejala perilaku dan psikologis"],
  ["アルツハイマー型認知症", "demensia Alzheimer"],
  ["レビー小体型認知症", "demensia Lewy body"],
  ["血管性認知症", "demensia vaskular"],
  ["前頭側頭型認知症", "demensia frontotemporal"],
  ["発達", "perkembangan"],
  ["老化", "penuaan"],
  ["加齢", "bertambah usia"],
  ["自己同一性", "identitas diri"],
  ["自己覚知", "kesadaran diri"],
  ["自己開示", "membuka diri"],
  ["自己中心性", "egosentrisme"],
  ["防衛機制", "mekanisme pertahanan diri"],
  ["家族", "keluarga"],
  ["社会参加", "partisipasi sosial"],
  ["共生", "hidup berdampingan"],
  ["予防", "pencegahan"],
  ["最も適切", "yang paling tepat"],
  ["適切", "tepat"],
  ["不適切", "tidak tepat"],
  ["選びなさい", "pilihlah"],
  ["正しい", "benar"],
  ["誤っている", "salah"],
  ["含まれる", "termasuk"],
  ["行う", "melakukan"],
  ["支援", "dukungan"],
  ["介護", "perawatan"],
  ["生活", "kehidupan"],
  ["社会", "masyarakat"],
  ["制度", "sistem"],
  ["法律", "undang-undang"],
  ["状態", "kondisi"],
  ["症状", "gejala"],
  ["原因", "penyebab"],
  ["対応", "respons / tindakan"],
  ["方法", "cara"],
  ["必要", "perlu"],
  ["安全", "aman / keselamatan"],
  ["環境", "lingkungan"],
  ["情報", "informasi"],
  ["専門的", "profesional / khusus"],
  ["役割", "peran"],
  ["業務", "tugas kerja"],
  ["連携", "berkolaborasi"],
  ["確認", "memastikan"],
  ["相談", "berkonsultasi"],
  ["理由", "alasan"],
];

const subjectKeywords = {
  "人間の尊厳と自立": "martabat, hak, kehendak pengguna, dan kemandirian",
  "人間関係とコミュニケーション": "hubungan manusia, empati, mendengarkan, dan komunikasi dua arah",
  "社会の理解": "sistem kesejahteraan, asuransi, hukum, lembaga, dan layanan masyarakat",
  "こころとからだのしくみ": "fungsi tubuh, psikologi, gejala, observasi, dan keselamatan fisik",
  "発達と老化の理解": "tahap perkembangan, perubahan akibat penuaan, dan adaptasi lansia",
  "認知症の理解": "gejala demensia, respons yang menenangkan, dan dukungan berpusat pada orangnya",
  "障害の理解": "jenis disabilitas, hambatan hidup, dukungan sosial, dan kemandirian",
  "医療的ケア": "prosedur perawatan medis, keselamatan, kebersihan, dan batas kewenangan",
  "介護の基本": "prinsip dasar care, keselamatan, hak pengguna, dan kerja tim",
  "コミュニケーション技術": "cara berbicara, mendengar, mencatat, dan memahami perasaan pengguna",
  "生活支援技術": "bantuan aktivitas sehari-hari, keamanan gerak, makan, mandi, eliminasi, dan lingkungan",
  "介護過程": "asesmen, rencana, pelaksanaan, evaluasi, dan kebutuhan individual",
  "総合問題": "membaca kasus, menangkap kebutuhan utama, dan memilih dukungan paling sesuai",
};

function stripHtml(value = "") {
  return value
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<ruby>|<\/ruby>|<rt>[\s\S]*?<\/rt>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function textToHtml(value = "") {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function normalizeForMeaning(value) {
  return stripHtml(value)
    .replace(/[（）()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function termBasedTranslation(value) {
  const text = normalizeForMeaning(value);
  const hits = [];

  for (const [jp, id] of jpToIdTerms) {
    if (text.includes(jp)) {
      hits.push(`${jp} = ${id}`);
    }
  }

  const exact = exactMeaning(text);
  if (exact) return exact;

  const action = inferActionMeaning(text);
  const terms = hits.slice(0, 4).map((hit) => hit.split(" = ")[1]);

  if (terms.length > 0) {
    return `${action} Intinya berkaitan dengan ${terms.join(", ")}.`;
  }

  return `${action} Intinya pilihan ini harus dipahami dari konteks kalimat Jepang pada soal.`;
}

function exactMeaning(text) {
  const exactMap = new Map([
    ["地域移行支援", "Dukungan transisi kembali ke masyarakat."],
    ["地域定着支援", "Dukungan agar seseorang dapat tetap tinggal stabil di masyarakat."],
    ["計画相談支援", "Dukungan konsultasi untuk membuat dan meninjau rencana layanan."],
    ["居宅介護", "Layanan bantuan perawatan di rumah."],
    ["生活介護", "Layanan perawatan aktivitas sehari-hari bagi penyandang disabilitas."],
    ["短期入所", "Layanan tinggal sementara atau short stay."],
    ["共同生活援助", "Bantuan hidup bersama di group home."],
    ["自立訓練", "Pelatihan untuk meningkatkan kemandirian."],
    ["就労継続支援", "Dukungan agar seseorang dapat terus bekerja sesuai kemampuan."],
    ["生存権", "Hak untuk hidup layak."],
    ["扁桃体", "Amigdala, bagian otak yang berkaitan dengan emosi."],
    ["三叉神経", "Saraf trigeminal."],
    ["小腸", "Usus halus."],
    ["延髄", "Medula oblongata, bagian otak yang mengatur fungsi vital seperti napas."],
  ]);

  return exactMap.get(text);
}

function inferActionMeaning(text) {
  if (/選びなさい|どれ|もの/.test(text)) return "Memilih satu pernyataan yang paling sesuai.";
  if (/行う|実施|提供/.test(text)) return "Melakukan atau memberikan tindakan/layanan.";
  if (/確認|把握|観察/.test(text)) return "Memastikan, memahami, atau mengamati kondisi.";
  if (/相談|連携|助言/.test(text)) return "Berkonsultasi, bekerja sama, atau meminta/memberi nasihat.";
  if (/支援|援助|介助/.test(text)) return "Memberikan dukungan atau bantuan.";
  if (/説明|同意/.test(text)) return "Memberi penjelasan dan mendapatkan persetujuan.";
  if (/痛|症状|障害|疾患|病/.test(text)) return "Menjelaskan kondisi, gejala, penyakit, atau gangguan.";
  if (/制度|法律|保険|給付/.test(text)) return "Menjelaskan sistem, aturan hukum, asuransi, atau manfaat layanan.";
  if (/必要|大切|重要/.test(text)) return "Menunjukkan hal yang perlu atau penting dilakukan.";
  if (/ない|禁止|避け/.test(text)) return "Menunjukkan hal yang tidak dilakukan atau perlu dihindari.";
  return "Arti ringkas:";
}

function questionMeaning(question) {
  const prompt = normalizeForMeaning(question.promptHtml);
  const subject = subjectKeywords[question.subjectName] || "materi ujian kaigo";

  if (prompt.includes("最も適切")) {
    return `Manakah satu jawaban yang paling tepat berdasarkan konteks soal. Fokusnya adalah ${subject}.`;
  }
  if (prompt.includes("適切")) {
    return `Manakah pernyataan atau tindakan yang tepat. Fokusnya adalah ${subject}.`;
  }
  if (prompt.includes("正しい")) {
    return `Manakah pernyataan yang benar tentang ${subject}.`;
  }
  if (prompt.includes("誤っている") || prompt.includes("不適切")) {
    return `Manakah pernyataan yang salah atau tidak tepat tentang ${subject}.`;
  }

  return `Soal ini meminta memilih jawaban terbaik dengan memahami konteks ${subject}.`;
}

function extractImportantTerms(question, correctChoice) {
  const combined = `${stripHtml(question.promptHtml)} ${stripHtml(correctChoice?.html || "")}`;
  const terms = jpToIdTerms
    .filter(([jp]) => combined.includes(jp))
    .slice(0, 4)
    .map(([jp, id]) => `${jp} = ${id}`);

  if (terms.length > 0) return terms.join("、");
  return subjectKeywords[question.subjectName] || "baca kata kunci soal, kondisi pengguna, dan tujuan dukungan";
}

function shortJapaneseExplanation(isCorrect, question, choice) {
  if (isCorrect) {
    return "正しい。";
  }

  const prompt = stripHtml(question.promptHtml);
  if (prompt.includes("誤っている") || prompt.includes("不適切")) {
    return "この選択肢は、設問で問われている誤りとしては最も適切ではない。";
  }

  return "適切ではない。";
}

function indonesiaExplanation(isCorrect, question, choice, correctChoice) {
  const subject = subjectKeywords[question.subjectName] || question.subjectName;
  const correctText = stripHtml(correctChoice?.html || "");
  const choiceText = stripHtml(choice.html);
  const important = extractImportantTerms(question, correctChoice);

  if (isCorrect) {
    return [
      `Benar: Pilihan ini paling sesuai dengan inti soal karena langsung menjawab kebutuhan utama yang ditanyakan, bukan hanya informasi tambahan.`,
      `Dalam materi ${question.subjectName}, cara cepatnya adalah mencari kata kunci: ${important}.`,
      `Jawaban 「${correctText}」 menunjukkan konsep yang harus diprioritaskan, bukan hanya hal yang terlihat benar secara umum. Pada ujian, pilih opsi yang paling dekat dengan tujuan dukungan, keselamatan, hak pengguna, dan konteks kasus.`
    ].join(" ");
  }

  return [
    `Salah: Pilihan ini berbunyi 「${choiceText}」, tetapi belum menjadi jawaban paling tepat untuk pertanyaan ini.`,
    `Opsi ini bisa saja berhubungan dengan ${subject}, tetapi fokusnya bergeser dari inti pertanyaan atau hanya menjelaskan bagian sampingan.`,
    `Soal meminta kita menangkap prioritas utama. Jawaban yang benar adalah 「${correctText}」 karena lebih langsung sesuai dengan kata kunci, kondisi kasus, dan tujuan dukungan yang diminta.`
  ].join(" ");
}

function buildExplanation(question) {
  const correctChoice = question.choices.find((choice) => choice.id === question.correctChoiceId);
  const blocks = [
    `<p><strong>問題${question.number}</strong></p>`,
    `<p>${question.promptHtml}</p>`,
    `<p>「答え：${question.correctChoiceId}」</p>`,
    `<p><strong>【解説】</strong><br />Arti soal: ${textToHtml(questionMeaning(question))}</p>`,
  ];

  for (const choice of question.choices) {
    const isCorrect = choice.id === question.correctChoiceId;
    const mark = isCorrect ? "○" : "×";
    blocks.push(
      [
        `<p><strong>${choice.label}．${choice.html}</strong>`,
        `→ ${textToHtml(termBasedTranslation(choice.html))}`,
        `${mark} ${shortJapaneseExplanation(isCorrect, question, choice)}`,
        textToHtml(indonesiaExplanation(isCorrect, question, choice, correctChoice)),
        `</p>`,
      ].join("<br />")
    );
  }

  blocks.push(
    `<p><strong>ポイント：</strong><br />${textToHtml(`Keyword ujian: ${extractImportantTerms(question, correctChoice)}. Jangan hanya memilih jawaban yang terdengar baik; cocokkan selalu dengan frasa pertanyaan, kondisi kasus, dan pilihan yang paling langsung menjawab soal.`)}</p>`
  );

  return blocks.join("\n");
}

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));

for (const question of questions) {
  question.explanationHtml = buildExplanation(question);
}

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log(`Updated ${questions.length} explanationHtml fields in ${INPUT_PATH}`);
