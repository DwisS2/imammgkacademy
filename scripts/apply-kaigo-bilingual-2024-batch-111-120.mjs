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
    else if (/^(?:Jadi|Intinya|Kesimpulannya|Kata kuncinya)/i.test(paragraph)) point = paragraph;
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
  "2024-111": {
    overview: [
      "Bさんは新しい組立て作業で何度も手が止まり、不備が生じた直後に大声を出しています。",
      "高次脳機能障害による注意・遂行機能や感情調整の難しさを、組立て作業の状況から解釈します。",
    ],
    overviewId: ["B berteriak setelah beberapa kali berhenti dan hasil rakitannya bermasalah.", "Kesulitan perhatian, fungsi eksekutif, dan pengendalian emosi akibat higher brain dysfunction perlu dipahami dari situasi pekerjaan rakitan."],
    choices: {
      1: "他の利用者との関係は良好であり、大声を出した直接の原因とは考えにくいです。",
      2: "将来の希望は挑戦する動機ですが、その場の感情変化を直接説明する情報ではありません。",
      3: "箱詰め作業は達成できており、今回困難だったのは新しい組立て作業です。",
      4: "手順が進まず完成品に不備が出た状況が、混乱と失敗感を強めたと考えます。",
      5: "作業台は左片麻痺に合わせて調整され、これまでの作業達成を支えていました。",
    },
    choiceId: {},
    point: "行動を解釈するときは、その直前の課題、環境、失敗体験、本人の認知特性を確認します。",
    pointId: "Saat memahami perilaku, periksa tugas tepat sebelumnya, lingkungan, pengalaman gagal, dan karakteristik kognitif pengguna.",
  },
  "2024-112": {
    overview: [
      "Bさんの短期目標は、右手を使って一人で作業を行えるようになることです。",
      "組立て手順を写真や図で順番に示すと、遂行機能障害があっても作業を理解しやすくなります。",
    ],
    overviewId: ["Tujuan jangka pendek B adalah melakukan pekerjaan sendiri menggunakan tangan kanan.", "Urutan gambar atau foto membantu memahami langkah kerja meskipun ada gangguan fungsi eksekutif."],
    choices: {
      1: "不備を責めて反省を求めるのではなく、障害特性に合う方法を整えます。",
      2: "部品は使える右手側に置き、麻痺側へ無理に手を伸ばさないようにします。",
      3: "完成までの手順を見える形で一つずつ示すと、自分で確認しながら進められます。",
      4: "支援員が常に指示すると、本人の自立と集中を妨げる可能性があります。",
      5: "二つの作業を同時に行うと注意が分散し、さらに混乱しやすくなります。",
    },
    choiceId: {},
    point: "高次脳機能障害への支援では、作業を単純化し、順序を可視化し、一度に一つの課題へ集中できるようにします。",
    pointId: "Dukungan higher brain dysfunction menyederhanakan tugas, memvisualkan urutan, dan memusatkan perhatian pada satu pekerjaan.",
  },
  "2024-113": {
    overview: [
      "事例研究では、対象者の尊厳、自己決定、個人情報を守る倫理的配慮が必要です。",
      "研究の目的、方法、利用範囲を説明し、自由意思による同意を得ます。",
    ],
    overviewId: ["Studi kasus harus melindungi martabat, keputusan, dan data pribadi subjek.", "Tujuan, metode, dan penggunaan data dijelaskan lalu persetujuan bebas diperoleh."],
    choices: {
      1: "十分な説明を行い、事例対象者からインフォームド・コンセントを得ます。",
      2: "氏名など個人を特定できる情報は匿名化し、必要以上に記載しません。",
      3: "研究データは定められた期間、安全な方法で保管してから適切に廃棄します。",
      4: "他者の論文を利用するときは、一部であっても引用元を明示します。",
      5: "研究成果のために事実を誇張・改変せず、正確に記録して報告します。",
    },
    choiceId: {},
    point: "研究倫理の基本は、説明と同意、匿名化、安全なデータ管理、正確性、適切な引用です。",
    pointId: "Etika penelitian mencakup penjelasan dan persetujuan, anonimisasi, keamanan data, kejujuran, dan kutipan yang benar.",
  },
  "2024-114": {
    overview: [
      "前頭側頭型認知症では、初期から人格変化、常同行動、社会的ルールを守れない脱抑制がみられます。",
      "代金を払わず商品を持ち去り、悪いことをした認識がない行動は脱抑制に当たります。",
    ],
    overviewId: ["Frontotemporal dementia sering menimbulkan perubahan kepribadian, perilaku berulang, dan disinhibition sejak awal.", "Membawa barang tanpa membayar dan tidak menyadari kesalahannya sesuai dengan disinhibition."],
    choices: {
      1: "社会的な抑制が働かず、規範に反する行動を悪いと思わず行う状態です。",
      2: "記憶障害だけでは、社会的ルールを無視して商品を持ち去る行動を十分に説明できません。",
      3: "感情失禁は、場面に合わず泣く・笑うなど感情表出を制御できない状態です。",
      4: "見当識障害は、時間、場所、人が分からなくなる状態です。",
      5: "遂行機能障害は、計画を立てて順序よく行動することが難しい状態です。",
    },
    choiceId: {},
    point: "前頭側頭型認知症では、記憶低下より先に、性格変化、脱抑制、常同行動、食行動変化が目立つことがあります。",
    pointId: "Pada frontotemporal dementia, perubahan kepribadian, disinhibition, perilaku berulang, dan perubahan makan dapat mendahului gangguan memori.",
  },
  "2024-115": {
    overview: [
      "Cさんは59歳で医療保険に加入する第2号被保険者に当たり、前頭側頭型認知症は特定疾病です。",
      "第2号被保険者が介護保険サービスを利用するときの利用者負担は、原則1割です。",
    ],
    overviewId: ["C berusia 59 tahun sehingga termasuk peserta golongan kedua, dan frontotemporal dementia termasuk penyakit tertentu.", "Beban pengguna layanan介護保険 untuk peserta golongan kedua pada prinsipnya 10%."],
    choices: {
      1: "第2号被保険者の利用者負担は所得にかかわらず原則1割です。",
      2: "第2号被保険者の保険料は、加入している医療保険料と合わせて納付します。",
      3: "認定結果前でも暫定ケアプランによりサービスを利用でき、認定は申請日に遡ります。",
      4: "要介護認定を受けるための負担割合という制度はなく、認定申請自体に2割負担はありません。",
      5: "訪問介護などの費用は、サービス内容と利用量に応じて算定されます。",
    },
    choiceId: {},
    point: "介護保険制度では、年齢で第1号・第2号を判断し、第2号は特定疾病の有無も確認します。",
    pointId: "Dalam介護保険, tentukan golongan berdasarkan usia dan untuk golongan kedua periksa apakah penyakitnya termasuk penyakit tertentu.",
  },
  "2024-116": {
    overview: [
      "Cさんが八百屋へ行くことは、地域で役割やつながりを保つ「参加」に当たります。",
      "店に事情を説明し支払い方法を調整する支援は、環境因子へ働きかけて参加を継続させるものです。",
    ],
    overviewId: ["Pergi ke toko sayur adalah bentuk partisipasi C dalam kehidupan masyarakat.", "Menjelaskan kondisi kepada toko dan mengatur pembayaran berarti mengubah faktor lingkungan agar partisipasi tetap berlangsung."],
    choices: {
      1: "病気そのものを治療して個人因子へ影響させる支援ではありません。",
      2: "心身機能を訓練して健康状態を変える働きかけではありません。",
      3: "身体構造を変えて活動を改善する支援ではありません。",
      4: "八百屋という環境を調整し、Cさんの地域参加を続けられるようにしています。",
      5: "Cさんの性格など個人因子を変えるのではなく、周囲の環境を変えています。",
    },
    choiceId: {},
    point: "ICFでは、本人だけを変えようとせず、環境因子を調整して活動・参加を支える視点が重要です。",
    pointId: "Dalam ICF, dukungan tidak hanya mengubah individu; penyesuaian lingkungan dapat mendukung aktivitas dan partisipasi.",
  },
  "2024-117": {
    overview: [
      "介護老人保健施設は、病状が安定した要介護者にリハビリテーションと介護を提供し、在宅復帰を支援します。",
      "一定期間入所し、リハビリを行いながら住宅改修を進めるDさんの目的に合います。",
    ],
    overviewId: ["介護老人保健施設 menyediakan rehabilitasi dan care untuk pengguna stabil dengan tujuan kembali ke rumah.", "Fasilitas ini sesuai bagi D yang tinggal sementara sambil rehabilitasi dan menyiapkan renovasi rumah."],
    choices: {
      1: "養護老人ホームは、環境上・経済上の理由で在宅生活が難しい高齢者を措置で入所させる施設です。",
      2: "軽費老人ホームは、比較的自立した高齢者へ低額で生活の場を提供します。",
      3: "介護老人福祉施設は、常時介護が必要な人の長期的な生活施設です。",
      4: "介護老人保健施設は、リハビリ専門職を配置し、在宅復帰を目的に支援します。",
      5: "介護医療院は、長期的な医療と介護の両方が必要な人を対象とします。",
    },
    choiceId: {},
    point: "「病院退院後」「一定期間」「リハビリ」「在宅復帰」がそろえば、介護老人保健施設を選びます。",
    pointId: "Jika muncul kata keluar rumah sakit, sementara, rehabilitasi, dan kembali ke rumah, pilih介護老人保健施設.",
  },
  "2024-118": {
    overview: [
      "介護保険の居宅介護住宅改修費は、要支援・要介護の区分にかかわらず支給限度基準額が20万円です。",
      "手すりの取付け、段差解消、床材変更、扉の取替え、便器の取替えなどが対象になります。",
    ],
    overviewId: ["Batas standar biaya renovasi rumah介護保険 adalah 200.000 yen tanpa membedakan要支援 atau要介護.", "Pemasangan pegangan, penghilangan perbedaan tinggi, perubahan lantai, pintu, dan toilet dapat termasuk cakupan."],
    choices: {
      1: "支給限度基準額は10万円ではありません。",
      2: "支給限度基準額は15万円ではありません。",
      3: "住宅改修費の支給限度基準額は20万円です。",
      4: "支給限度基準額は25万円ではありません。",
      5: "支給限度基準額は30万円ではありません。",
    },
    choiceId: {
      1: "Batasnya bukan 100.000 yen.",
      2: "Batasnya bukan 150.000 yen.",
      3: "Batas standar renovasi rumah adalah 200.000 yen.",
      4: "Batasnya bukan 250.000 yen.",
      5: "Batasnya bukan 300.000 yen.",
    },
    point: "原則として一人につき20万円ですが、転居や要介護状態区分が大きく上がった場合には再度利用できることがあります。",
    pointId: "Pada prinsipnya batas per orang 200.000 yen, dengan kemungkinan digunakan kembali setelah pindah atau perubahan besar tingkat介護.",
  },
  "2024-119": {
    overview: [
      "第4胸髄節まで機能が残存しているため、上肢機能は保たれていますが、下肢麻痺と膀胱・直腸障害が考えられます。",
      "外出前に多機能トイレの位置を確認すると、排泄管理への不安を減らして社会参加を支えられます。",
    ],
    overviewId: ["Dengan fungsi tersisa sampai segmen torakal 4, fungsi lengan dipertahankan tetapi dapat terjadi paralisis tungkai dan gangguan kandung kemih-usus.", "Memeriksa toilet multifungsi sebelum keluar mengurangi kecemasan eliminasi dan mendukung partisipasi sosial."],
    choices: {
      1: "上肢機能が保たれているため、スプーンを手に固定する自助具は優先されません。",
      2: "体幹保持の状態を評価して選びますが、必ずリクライニング式が必要とは限りません。",
      3: "褥瘡予防は重要ですが、本人の状態を評価せず一律にエアーマットを選びません。",
      4: "手指機能が保たれているため、ボタンエイドが必要とは考えにくいです。",
      5: "膀胱・直腸障害に備えて多機能トイレを確認すると、安心して外出できます。",
    },
    choiceId: {},
    point: "脊髄損傷では損傷高位から残存機能を考え、移動、褥瘡、体温調節、排泄、社会参加を支援します。",
    pointId: "Pada cedera medula spinalis, tentukan fungsi tersisa dari level cedera lalu dukung mobilitas, dekubitus, suhu, eliminasi, dan partisipasi.",
  },
  "2024-120": {
    overview: [
      "アテトーゼ型脳性麻痺では、不随意運動による頚部の反復運動が長年続きます。",
      "首の痛みとしびれは、頚椎の変形で脊髄が圧迫される頚椎症性脊髄症の兆候と考えます。",
    ],
    overviewId: ["Pada cerebral palsy tipe athetosis, gerakan leher tidak sadar dan berulang berlangsung lama.", "Nyeri dan kebas leher mengarah pada cervical spondylotic myelopathy akibat perubahan tulang leher menekan medula spinalis."],
    choices: {
      1: "変形性股関節症は股関節の痛みや可動域制限が中心で、首の症状とは合いません。",
      2: "廃用症候群は活動低下によって生じますが、Eさんは活動を継続しています。",
      3: "起立性低血圧は立ち上がったときの血圧低下で、めまいや失神が中心です。",
      4: "脊柱側弯症は脊柱が側方へ曲がる状態で、首の痛みとしびれの直接的説明ではありません。",
      5: "強い頚部不随意運動で頚椎が変性し、脊髄圧迫による痛みやしびれが起こります。",
    },
    choiceId: {},
    point: "アテトーゼ型脳性麻痺の成人では、頚椎症性脊髄症など加齢と反復運動による二次障害を早期に発見します。",
    pointId: "Pada orang dewasa dengan athetosis, deteksi dini gangguan sekunder akibat penuaan dan gerakan berulang seperti cervical myelopathy.",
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
if (updated !== 10) throw new Error(`Expected 10 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
