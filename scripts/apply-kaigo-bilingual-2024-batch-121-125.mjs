import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function textFromHtml(value) {
  return String(value).replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}

function sourceParts(html) {
  const paragraphs = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => textFromHtml(match[1]));
  const overview = [];
  const choices = {};
  let point = "";
  for (const paragraph of paragraphs) {
    const choice = paragraph.match(/^Pilihan\s+([1-5])\s*(?:salah|benar)?\s*(?:karena|:|,)?\s*(.*)$/i);
    if (choice) choices[choice[1]] = choice[2];
    else if (/^(?:Jadi|Intinya|Kesimpulannya|Kata kuncinya|Bedakan|Ringkasnya)/i.test(paragraph)) point = paragraph;
    else if (!/^Jawaban benar:|^Kenapa pilihan/i.test(paragraph)) overview.push(paragraph);
  }
  return { overview, choices, point };
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.join("\n    ")}
  </section>`;
}

function build(question, content) {
  const source = sourceParts(question.explanationHtml);
  const overview = content.overview.map((jp, index) => sentence(jp, source.overview[index] || content.overviewId[index]));
  const choices = question.choices.map((choice) =>
    section(
      `Pilihan ${choice.id}. ${escapeHtml(choice.html)}`,
      [sentence(content.choices[choice.id], source.choices[choice.id] || content.choiceId[choice.id])],
      `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`,
    ),
  );
  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", overview)}
  ${choices.join("\n  ")}
  ${section("Poin Ujian", [sentence(content.point, source.point || content.pointId)])}
</div>`;
}

const explanations = {
  "2024-121": {
    overview: [
      "Eさんは自分で飲みたいという意思と上肢機能をもっていますが、不随意運動でコップを口元へ運ぶ間にこぼれます。",
      "ストローつきコップなら、コップを大きく持ち上げずに飲めるため、自立を保ちながらこぼれを減らせます。",
    ],
    overviewId: ["E ingin minum sendiri dan masih memiliki fungsi lengan, tetapi gerakan tidak sadar membuat teh tumpah saat gelas dibawa ke mulut.", "Gelas bersedotan mengurangi kebutuhan mengangkat gelas tinggi sehingga kemandirian tetap terjaga dan tumpahan berkurang."],
    choices: {
      1: "吸い飲みは頭頚部を傾ける必要があり、頚部の不随意運動と痛みがあるEさんには適しません。",
      2: "ストローを使うと、コップを口元まで運ばずに自分のペースで飲めます。",
      3: "重いコップは上肢への負担を増やし、運ぶ動作をさらに難しくします。",
      4: "両手で持つだけでは、頚部の不随意運動と口元への位置合わせの問題を解決できません。",
      5: "全介助はEさんの残存能力と自分で行いたい意思を奪います。",
    },
    choiceId: {},
    point: "自助具は、本人の能力と希望を生かし、最小限の介助で安全に行えるものを選びます。",
    pointId: "Pilih alat bantu yang memanfaatkan kemampuan dan keinginan pengguna agar aman dengan bantuan minimal.",
  },
  "2024-122": {
    overview: [
      "Eさんは油絵教室へ通うという社会参加のために、外出時の移動介助を必要としています。",
      "地域生活支援事業の移動支援は、屋外での移動が困難な障害者の外出を支援します。",
    ],
    overviewId: ["E membutuhkan bantuan mobilitas untuk partisipasi sosial berupa pergi ke kelas melukis.", "移動支援 dalam layanan dukungan masyarakat membantu penyandang disabilitas yang kesulitan bergerak di luar rumah."],
    choices: {
      1: "自立生活援助は、一人暮らしなどの地域生活を定期訪問や相談で支えるサービスです。",
      2: "療養介護は、医療と常時介護を必要とする重度障害者へ入院中の支援を行います。",
      3: "移動支援は、余暇活動や社会参加のための外出を介助する目的に合います。",
      4: "自立訓練は身体機能や生活能力を高める訓練で、外出時の直接介助ではありません。",
      5: "同行援護は、視覚障害によって移動が著しく困難な人を対象とします。",
    },
    choiceId: {},
    point: "移動支援は地域生活支援事業であり、自治体によって対象や利用範囲が異なるため確認が必要です。",
    pointId: "移動支援 merupakan layanan dukungan masyarakat dan cakupannya dapat berbeda menurut pemerintah daerah.",
  },
  "2024-123": {
    overview: [
      "強度行動障害は、自傷、他害、破壊、著しいこだわりなどが高い頻度と強さで現れ、特別な支援が必要な状態です。",
      "Fさんには、かみつき、頭突き、自分の頭をたたく行為があり、家族だけでは安全を保つことが難しくなっています。",
    ],
    overviewId: ["強度行動障害 adalah kondisi perilaku menyakiti diri, orang lain, merusak, atau keterikatan berat yang sering dan kuat sehingga memerlukan dukungan khusus.", "F menggigit, menanduk, dan memukul kepalanya sendiri sampai keluarga kesulitan menjaga keselamatan."],
    choices: {
      1: "学習障害は、知的発達全体に遅れがない中で読み書きや計算など特定の学習が難しい状態です。",
      2: "注意欠如・多動症の中心症状は不注意、多動性、衝動性であり、この重い自傷・他害の説明ではありません。",
      3: "高次脳機能障害は、脳損傷後に記憶、注意、遂行機能などが障害される状態です。",
      4: "頻回で強い自傷・他害が本人と家族の生活を著しく困難にしており、強度行動障害に当たります。",
      5: "気分障害はうつ病や双極性障害など気分の変化を中心とする病気です。",
    },
    choiceId: {},
    point: "強度行動障害では、行動だけを止めるのではなく、感覚特性、伝達手段、見通し、環境、行動の機能を分析します。",
    pointId: "Pada強度行動障害, jangan hanya menghentikan perilaku; analisis sensorik, komunikasi, prediktabilitas, lingkungan, dan fungsi perilaku.",
  },
  "2024-124": {
    overview: [
      "姉は子どもの頃からヤングケアラーとして弟の介護を担い、施設入所後も罪悪感を抱えています。",
      "まず長年の経験と負担を言葉にして受け止め、共感的に聴くことが必要です。",
    ],
    overviewId: ["Kakak telah menjadi young carer sejak kecil dan masih merasa bersalah setelah adiknya masuk fasilitas.", "Langkah pertama adalah mengakui pengalaman serta beban panjangnya dan mendengarkan secara empatik."],
    choices: {
      1: "今後も介護を求める言葉は、姉の長年の負担と罪悪感をさらに強めます。",
      2: "施設で落ち着いて見えることだけで、これまでの自傷・他害や家族の苦労を否定できません。",
      3: "母親の代わりをしてきた経験を言葉にして返すことで、姉の思いを理解していると伝えられます。",
      4: "訪問回数を決める前に、姉が訪問に込めている思いと罪悪感を聴きます。",
      5: "施設入所を後悔していると決めつけず、在宅復帰を急いで提案しません。",
    },
    choiceId: {},
    point: "家族支援では、助言や解決策の前に、家族の語りを受容し、役割負担と感情を理解します。",
    pointId: "Dalam dukungan keluarga, terima ceritanya dan pahami beban peran serta perasaannya sebelum memberi saran.",
  },
  "2024-125": {
    overview: [
      "計画相談支援は、障害福祉サービス等利用計画を作成し、利用状況をモニタリングして計画を見直す支援です。",
      "Fさんの施設生活と支援を振り返り、今後のサービス内容を修正する場面に適しています。",
    ],
    overviewId: ["計画相談支援 membuat rencana penggunaan layanan kesejahteraan disabilitas, memonitor pelaksanaan, dan meninjau rencana.", "Layanan ini sesuai untuk meninjau kehidupan F di fasilitas dan memperbaiki dukungan berikutnya."],
    choices: {
      1: "地域定着支援は、地域で単身生活する障害者などへ連絡体制と緊急時支援を提供します。",
      2: "計画相談支援の継続サービス利用支援でモニタリングを行い、利用計画を修正します。",
      3: "地域移行支援は、施設や病院から地域生活へ移るための住居確保や相談を支援します。",
      4: "基幹相談支援センターは地域の相談支援の中核機関であり、個別の給付サービス名ではありません。",
      5: "基本相談支援は一般的な相談や情報提供であり、サービス等利用計画の作成・修正とは異なります。",
    },
    choiceId: {},
    point: "サービス等利用計画の作成はサービス利用支援、定期的な確認と修正は継続サービス利用支援で、どちらも計画相談支援に含まれます。",
    pointId: "Pembuatan rencana disebut layanan dukungan penggunaan; monitoring dan revisinya disebut dukungan penggunaan berkelanjutan, keduanya bagian dari計画相談支援.",
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const content = explanations[question.id];
  if (!content) continue;
  question.explanationHtml = build(question, content);
  updated += 1;
}
if (updated !== 5) throw new Error(`Expected 5 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
