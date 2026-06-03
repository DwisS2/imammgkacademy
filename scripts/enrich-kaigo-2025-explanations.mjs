import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";
const TARGET_YEAR = 2025;
const MARKER = "kaigo-id-explanation";

const subjectFocus = new Map([
  ["人間の尊厳と自立", "martabat, hak, keinginan pengguna layanan, dan kemandirian"],
  ["人間関係とコミュニケーション", "hubungan manusia, cara mendengar, cara merespons, dan komunikasi dua arah"],
  ["社会の理解", "hukum, sistem kesejahteraan, asuransi, layanan masyarakat, dan lembaga terkait"],
  ["介護の基本", "prinsip dasar kaigo, keselamatan, hak pengguna, kerja tim, dan etika pelayanan"],
  ["コミュニケーション技術", "teknik komunikasi, pencatatan, observasi, dan hubungan dengan pengguna/keluarga"],
  ["生活支援技術", "bantuan aktivitas sehari-hari seperti makan, mandi, berpindah, berpakaian, tidur, dan lingkungan"],
  ["介護過程", "asesmen, kebutuhan pengguna, rencana kaigo, pelaksanaan, dan evaluasi"],
  ["発達と老化の理解", "perkembangan manusia, perubahan karena penuaan, dan dukungan untuk lansia"],
  ["認知症の理解", "demensia, gejala, respons yang menenangkan, lingkungan, dan person-centered care"],
  ["障害の理解", "jenis disabilitas, hambatan hidup, dukungan kemandirian, dan layanan sosial"],
  ["こころとからだのしくみ", "fungsi tubuh dan pikiran, gejala, observasi, serta keselamatan fisik"],
  ["医療的ケア", "batas kewenangan, keselamatan, kebersihan, pengisapan dahak, dan nutrisi lewat selang"],
  ["総合問題", "membaca kasus secara utuh dan memilih dukungan yang paling sesuai"],
]);

const terms = [
  ["介護福祉職", "tenaga kaigo / care worker"],
  ["介護福祉士", "care worker bersertifikat"],
  ["利用者", "pengguna layanan"],
  ["本人", "orangnya sendiri / pengguna layanan"],
  ["家族", "keluarga"],
  ["高齢者", "lansia"],
  ["障害者", "penyandang disabilitas"],
  ["障害のある児童", "anak dengan disabilitas"],
  ["認知症", "demensia"],
  ["アルツハイマー型認知症", "demensia Alzheimer"],
  ["レビー小体型認知症", "demensia Lewy body"],
  ["行動・心理症状", "gejala perilaku dan psikologis"],
  ["要介護認定", "penetapan tingkat kebutuhan perawatan"],
  ["要支援", "butuh dukungan ringan"],
  ["要介護", "butuh perawatan"],
  ["介護保険", "asuransi kaigo / long-term care insurance"],
  ["介護保険制度", "sistem asuransi kaigo"],
  ["地域包括支援センター", "pusat dukungan terpadu masyarakat"],
  ["地域ケア会議", "rapat care tingkat masyarakat"],
  ["障害者総合支援法", "UU Dukungan Komprehensif bagi Penyandang Disabilitas"],
  ["社会福祉法", "UU Kesejahteraan Sosial"],
  ["生活保護", "bantuan sosial kehidupan"],
  ["生存権", "hak untuk hidup layak"],
  ["成年後見制度", "sistem perwalian orang dewasa"],
  ["自立支援", "dukungan kemandirian"],
  ["自己決定", "keputusan sendiri"],
  ["意思決定支援", "dukungan pengambilan keputusan"],
  ["尊厳", "martabat"],
  ["権利擁護", "perlindungan hak"],
  ["アドボカシー", "advokasi"],
  ["インフォームド・コンセント", "informed consent"],
  ["多職種連携", "kolaborasi antarprofesi"],
  ["他職種", "profesi lain"],
  ["介護支援専門員", "care manager"],
  ["看護師", "perawat"],
  ["医師", "dokter"],
  ["理学療法士", "fisioterapis"],
  ["作業療法士", "terapis okupasi"],
  ["言語聴覚士", "terapis wicara dan pendengaran"],
  ["民生委員", "komisioner kesejahteraan masyarakat"],
  ["共同生活援助", "group home / bantuan hidup bersama"],
  ["居宅介護", "bantuan kaigo di rumah"],
  ["訪問介護", "home help / kunjungan kaigo"],
  ["通所介護", "day service"],
  ["短期入所", "short stay"],
  ["生活介護", "bantuan aktivitas kehidupan sehari-hari"],
  ["就労継続支援", "dukungan kerja berkelanjutan"],
  ["個別支援計画", "rencana dukungan individual"],
  ["介護計画", "rencana kaigo"],
  ["ケアプラン", "care plan"],
  ["アセスメント", "asesmen"],
  ["モニタリング", "monitoring"],
  ["短期目標", "tujuan jangka pendek"],
  ["長期目標", "tujuan jangka panjang"],
  ["傾聴", "mendengarkan aktif"],
  ["受容", "menerima tanpa menghakimi"],
  ["共感", "empati"],
  ["自己開示", "membuka diri"],
  ["要約", "merangkum"],
  ["非言語", "nonverbal"],
  ["ラポール", "hubungan saling percaya"],
  ["フォロワーシップ", "followership / peran aktif anggota tim"],
  ["コーチング", "coaching"],
  ["スーパービジョン", "supervisi"],
  ["記録", "pencatatan"],
  ["報告", "pelaporan"],
  ["観察", "observasi"],
  ["片麻痺", "lumpuh satu sisi"],
  ["左片麻痺", "lumpuh sisi kiri"],
  ["右片麻痺", "lumpuh sisi kanan"],
  ["脳梗塞", "infark serebral / stroke sumbatan"],
  ["脳血管障害", "gangguan pembuluh darah otak"],
  ["高次脳機能障害", "gangguan fungsi otak tingkat tinggi"],
  ["失語症", "afasia / gangguan bahasa"],
  ["知的障害", "disabilitas intelektual"],
  ["発達障害", "gangguan perkembangan"],
  ["精神障害", "disabilitas mental"],
  ["身体障害", "disabilitas fisik"],
  ["ALS", "ALS"],
  ["筋萎縮性側索硬化症", "ALS / amyotrophic lateral sclerosis"],
  ["咀嚼", "mengunyah"],
  ["嚥下", "menelan"],
  ["誤嚥", "aspirasi / makanan masuk ke saluran napas"],
  ["口腔ケア", "perawatan mulut"],
  ["褥瘡", "luka tekan"],
  ["脱水", "dehidrasi"],
  ["排泄", "eliminasi / buang air"],
  ["排尿", "buang air kecil"],
  ["排便", "buang air besar"],
  ["入浴", "mandi"],
  ["清拭", "menyeka tubuh"],
  ["更衣", "ganti pakaian"],
  ["移乗", "transfer posisi"],
  ["移動", "berpindah / mobilitas"],
  ["歩行", "berjalan"],
  ["車いす", "kursi roda"],
  ["杖", "tongkat"],
  ["福祉用具", "alat bantu kesejahteraan"],
  ["住宅改修", "modifikasi rumah"],
  ["感染予防", "pencegahan infeksi"],
  ["終末期", "akhir hayat"],
  ["看取り", "pendampingan akhir hayat"],
  ["医療的ケア", "perawatan medis tertentu"],
  ["喀痰吸引", "pengisapan dahak"],
  ["経管栄養", "nutrisi lewat selang"],
];

const phraseTranslations = [
  ["正解は", "Jawaban yang benar adalah"],
  ["正答です", "Ini jawaban benar."],
  ["正解です", "Ini jawaban benar."],
  ["誤答です", "Ini jawaban salah."],
  ["不適切です", "Ini tidak tepat."],
  ["適切です", "Ini tepat."],
  ["重要です", "ini penting."],
  ["大切です", "ini penting."],
  ["必要です", "ini diperlukan."],
  ["求められます", "dibutuhkan."],
  ["考えられます", "dapat dipahami / dapat dianggap."],
  ["意味します", "berarti."],
  ["指します", "menunjuk pada."],
  ["よって", "Karena itu,"],
  ["しかし", "Namun,"],
  ["また", "Selain itu,"],
  ["まず", "Pertama,"],
  ["この選択肢は", "Pilihan ini"],
  ["選択肢", "Pilihan"],
  ["まとめ", "Kesimpulan"],
  ["ポイント", "Poin penting"],
  ["本人の意思", "keinginan orangnya sendiri"],
  ["本人の意向", "keinginan orangnya sendiri"],
  ["利用者本人", "pengguna layanan itu sendiri"],
  ["信頼関係", "hubungan saling percaya"],
  ["自分らしく", "sesuai jati diri / kebiasaan dirinya"],
  ["生活を続ける", "melanjutkan kehidupan"],
  ["声かけ", "cara menyapa / memberi arahan"],
  ["話し合い", "diskusi / pembicaraan"],
  ["支援につなげる", "menghubungkan ke dukungan"],
  ["確認する", "memastikan"],
  ["相談する", "berkonsultasi"],
  ["説明する", "menjelaskan"],
  ["観察する", "mengobservasi"],
  ["判断する", "menilai / memutuskan"],
  ["優先する", "memprioritaskan"],
  ["避ける", "menghindari"],
];

function stripHtml(html = "") {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<rt>[\s\S]*?<\/rt>/gi, "")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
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

function getChoiceText(question, choiceId = question.correctChoiceId) {
  return stripHtml(question.choices.find((choice) => choice.id === choiceId)?.html || "");
}

function questionIntent(question) {
  const prompt = stripHtml(question.promptHtml);
  const focus = subjectFocus.get(question.subjectName) || "materi ujian kaigo";

  if (prompt.includes("最も適切")) {
    return `Soal ini meminta memilih satu jawaban yang paling tepat. Fokusnya adalah ${focus}.`;
  }
  if (prompt.includes("適切")) {
    return `Soal ini meminta memilih pernyataan atau tindakan yang tepat. Fokusnya adalah ${focus}.`;
  }
  if (prompt.includes("正しい")) {
    return `Soal ini meminta memilih pernyataan yang benar. Fokusnya adalah ${focus}.`;
  }
  if (prompt.includes("誤って") || prompt.includes("不適切")) {
    return `Soal ini meminta menemukan pernyataan yang salah atau tidak tepat. Fokusnya adalah ${focus}.`;
  }

  return `Soal ini harus dibaca dari konteks kasus. Fokusnya adalah ${focus}.`;
}

function importantTerms(...values) {
  const combined = values.join(" ");
  const hits = [];
  for (const [jp, id] of terms) {
    if (combined.includes(jp)) {
      hits.push(`${jp} = ${id}`);
    }
    if (hits.length >= 5) break;
  }
  return hits;
}

function translateLite(text = "") {
  let result = stripHtml(text)
    .replace(/（/g, " (")
    .replace(/）/g, ") ")
    .replace(/。/g, ". ")
    .replace(/、/g, ", ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [jp, id] of phraseTranslations) {
    result = result.split(jp).join(id);
  }

  for (const [jp, id] of terms) {
    result = result.split(jp).join(`${jp} (${id})`);
  }

  result = result
    .replace(/です\.?/g, ".")
    .replace(/ます\.?/g, ".")
    .replace(/ました\.?/g, ".")
    .replace(/ではありません\.?/g, " bukan.")
    .replace(/ではない\.?/g, " bukan.")
    .replace(/といえません\.?/g, " tidak bisa dikatakan demikian.")
    .replace(/といえます\.?/g, " dapat dikatakan demikian.")
    .replace(/こと/g, "hal")
    .replace(/\s+\./g, ".")
    .replace(/\.{2,}/g, ".")
    .replace(/\s+/g, " ")
    .trim();

  return result || "Pembahasan Jepang asli tersedia di bawah sebagai referensi.";
}

function extractSections(html = "") {
  const sections = [];
  const regex = /<div class="(?:expound-top|expound-bottom|expound-\d+)">([\s\S]*?)(?=<div class="(?:expound-top|expound-bottom|expound-\d+)">|<\/div>\s*$)/g;
  let match;

  while ((match = regex.exec(html))) {
    const block = match[0];
    const titleMatch = block.match(/<div class="h_sentakushi">\s*([\s\S]*?)\s*<\/div>/i);
    const classMatch = block.match(/class="(expound-top|expound-bottom|expound-\d+)"/);
    const className = classMatch?.[1] || "";
    const title = titleMatch ? stripHtml(titleMatch[1]) : className === "expound-bottom" ? "まとめ" : "全体説明";
    const text = stripHtml(block.replace(/<div class="h_sentakushi">[\s\S]*?<\/div>/i, ""));

    if (text) {
      sections.push({ className, title, text });
    }
  }

  return sections;
}

function explanationForChoice(question, choice, sourceSection) {
  const choiceText = stripHtml(choice.html);
  const isCorrect = choice.id === question.correctChoiceId;
  const termsText = importantTerms(choiceText, sourceSection?.text || "");
  const reason = sourceSection?.text
    ? translateLite(sourceSection.text)
    : isCorrect
      ? `Pilihan ini benar karena paling sesuai dengan inti soal dan konteks kasus.`
      : `Pilihan ini kurang tepat jika dibandingkan dengan jawaban benar.`;

  return `
    <section class="kaigo-id-choice ${isCorrect ? "is-correct" : "is-wrong"}">
      <div class="kaigo-id-choice-heading">
        <span class="kaigo-id-badge">${isCorrect ? "BENAR" : "SALAH"}</span>
        <strong>Pilihan ${escapeHtml(choice.label)}. ${escapeHtml(choiceText)}</strong>
      </div>
      ${termsText.length ? `<p><strong>Istilah penting:</strong> ${textToHtml(termsText.join(" / "))}</p>` : ""}
      <p><strong>Penjelasan:</strong> ${textToHtml(reason)}</p>
    </section>
  `;
}

function buildIndonesianExplanation(question) {
  const original = question.explanationHtml || "";
  const sections = extractSections(original);
  const top = sections.find((section) => section.className === "expound-top");
  const bottom = sections.find((section) => section.className === "expound-bottom");
  const choiceSections = new Map(
    sections
      .filter((section) => /^expound-\d+$/.test(section.className))
      .map((section) => [section.className.replace("expound-", ""), section])
  );
  const correctText = getChoiceText(question);
  const termsText = importantTerms(stripHtml(question.promptHtml), correctText, top?.text || "");

  const choiceBlocks = question.choices
    .map((choice) => explanationForChoice(question, choice, choiceSections.get(choice.id)))
    .join("\n");

  return `
<div class="${MARKER}">
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Inti soal:</strong> ${textToHtml(questionIntent(question))}</p>
    <p><strong>Jawaban benar:</strong> ${escapeHtml(question.correctChoiceId)}. ${escapeHtml(correctText)}</p>
    ${termsText.length ? `<p><strong>Kata kunci:</strong> ${textToHtml(termsText.join(" / "))}</p>` : ""}
    ${top?.text ? `<p><strong>Penjelasan mudah:</strong> ${textToHtml(translateLite(top.text))}</p>` : ""}
  </section>

  <div class="kaigo-id-choice-list">
    ${choiceBlocks}
  </div>

  <section class="kaigo-id-card kaigo-id-point">
    <p><strong>Kesimpulan belajar:</strong> ${textToHtml(bottom?.text ? translateLite(bottom.text) : `Cocokkan pilihan dengan kata kunci soal, kondisi kasus, dan tujuan dukungan. Jangan memilih hanya karena kalimatnya terdengar baik secara umum.`)}</p>
  </section>

  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
let updated = 0;

for (const question of questions) {
  if (question.year !== TARGET_YEAR) continue;
  if ((question.explanationHtml || "").includes(MARKER)) continue;

  question.explanationHtml = buildIndonesianExplanation(question);
  updated += 1;
}

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log(`Updated ${updated} ${TARGET_YEAR} explanations in ${INPUT_PATH}`);
