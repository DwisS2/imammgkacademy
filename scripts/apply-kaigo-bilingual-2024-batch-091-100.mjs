import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function textFromHtml(value) {
  return String(value)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function sourceParts(html) {
  const paragraphs = [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => textFromHtml(match[1]));
  const overview = [];
  const choices = {};
  let point = "";

  for (const paragraph of paragraphs) {
    const choice = paragraph.match(/^Pilihan\s+([1-5])\s+(?:salah|benar)?\s*(?:karena|:)?\s*(.*)$/i);
    if (choice) {
      choices[choice[1]] = choice[2];
    } else if (/^(?:Jadi|Intinya|Kesimpulannya|Kata kuncinya)/i.test(paragraph)) {
      point = paragraph;
    } else if (!/^Jawaban benar:|^Kenapa pilihan/i.test(paragraph)) {
      overview.push(paragraph);
    }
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
  const overview = content.overview.map((jp, index) =>
    sentence(jp, source.overview[index] || content.overviewId[index]),
  );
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
  "2024-091": {
    overview: [
      "右片麻痺では右側が麻痺側であり、浴槽へ入るときは健側の左足から入ります。",
      "浴槽内では浮力で身体が不安定になるため、足で浴槽の壁を押して姿勢を安定させます。",
    ],
    overviewId: ["Pada hemiplegia kanan, sisi kanan adalah sisi lumpuh dan masuk ke bak dilakukan dari kaki kiri yang sehat.", "Di dalam air, gaya apung membuat tubuh tidak stabil sehingga kaki digunakan untuk menekan dinding bak."],
    choices: {
      1: "麻痺側の右足から入ると姿勢が不安定になります。健側の左足から入ります。",
      2: "左膝に手をつくのではなく、手すりを持って安全に身体を下ろします。",
      3: "足で浴槽の壁を押すと、身体が滑ることを防ぎ安定した姿勢を保てます。",
      4: "後ろの壁に寄りかかって足を伸ばすと、身体が前へ滑って沈む危険があります。",
      5: "浴槽から出るときは、手すりを使って重心を前へ移しながら立ち上がります。",
    },
    choiceId: {},
    point: "入浴介助では、健側からの出入り、手すりの使用、浮力による滑りへの対策を確認します。",
    pointId: "Perhatikan sisi sehat, penggunaan pegangan, dan risiko tubuh tergelincir akibat gaya apung.",
  },
  "2024-092": {
    overview: [
      "椅子に座って行う足浴では、利用者の姿勢を安定させ、プライバシーと保温に配慮します。",
      "足底が容器の底についていると、下肢と座位が安定します。",
    ],
    overviewId: ["Pada foot bath posisi duduk, jaga kestabilan, privasi, dan kehangatan pengguna.", "Telapak kaki yang menyentuh dasar wadah membuat tungkai dan posisi duduk lebih stabil."],
    choices: {
      1: "ズボンは脱がず、濡れない位置までまくって羞恥心と保温に配慮します。",
      2: "介護福祉職が先に湯温を確認し、その後に利用者にも確認してもらいます。",
      3: "足底が容器の底面についていることを確認すると、安全で安定した姿勢になります。",
      4: "石鹸が残ると皮膚刺激になるため、泡は十分に洗い流します。",
      5: "足浴後は自然乾燥ではなく、趾間までタオルで丁寧に拭きます。",
    },
    choiceId: {},
    point: "足浴は、湯温、安定した座位、十分なすすぎ、趾間の乾燥までを一連の介助として行います。",
    pointId: "Foot bath mencakup pemeriksaan suhu, posisi stabil, pembilasan, dan pengeringan sela jari.",
  },
  "2024-093": {
    overview: [
      "ストレッチャー浴は座位保持が難しい人に用いるため、転落と身体のずれを防ぐ必要があります。",
      "仰臥位では背部が洗えないため、介護者側へ側臥位にして洗います。",
    ],
    overviewId: ["Stretcher bath digunakan bagi orang yang sulit mempertahankan posisi duduk sehingga risiko jatuh dan pergeseran tubuh harus dicegah.", "Punggung dicuci dengan memiringkan pengguna ke arah petugas."],
    choices: {
      1: "洗髪と洗身を同時に進めると、利用者の状態変化を観察しにくくなります。",
      2: "背部を洗うときは、転落を防げるよう介護者側へ側臥位にします。",
      3: "固定ベルトは両腕の上から強く装着せず、身体を安全に保持できる位置で使用します。",
      4: "首までつかると水圧と浮力の影響が大きくなり、呼吸や循環にも負担がかかります。",
      5: "長時間の入浴は循環器への負担が大きいため、20分程度の入浴は適切ではありません。",
    },
    choiceId: {},
    point: "特殊浴槽でも、一般浴と同じく転落予防、呼吸・循環への負担、湯温、入浴時間を観察します。",
    pointId: "Pada bak khusus tetap perhatikan pencegahan jatuh, beban napas-sirkulasi, suhu, dan lama berendam.",
  },
  "2024-094": {
    overview: [
      "Jさんには尿意が残っているため、その能力を生かしてトイレで排泄できるように支援します。",
      "おむつの常用は陰部の湿潤と細菌増殖につながり、尿路感染症の危険を高めます。",
    ],
    overviewId: ["J masih memiliki rasa ingin berkemih sehingga kemampuan itu digunakan untuk mendukung eliminasi di toilet.", "Pemakaian popok terus-menerus membuat area genital lembap dan meningkatkan risiko infeksi saluran kemih."],
    choices: {
      1: "尿の性状観察は感染の早期発見に役立ちますが、感染を予防する直接的な介助ではありません。",
      2: "体温観察は感染徴候の把握であり、予防の中心ではありません。",
      3: "陰部洗浄だけでなく、おむつの常用を見直して排泄方法を改善する必要があります。",
      4: "尿意に合わせてトイレへ誘導すると、陰部の清潔と排泄の自立を保てます。",
      5: "膀胱留置カテーテルは尿路感染症の危険を高めるため、安易に使用しません。",
    },
    choiceId: {},
    point: "排泄介助では、おむつを当然とせず、尿意、移動能力、排泄動作など残存能力を評価します。",
    pointId: "Jangan menganggap popok sebagai pilihan otomatis; nilai rasa ingin berkemih, mobilitas, dan kemampuan eliminasi.",
  },
  "2024-095": {
    overview: [
      "夜間にトイレまで間に合わない原因として、移動能力の低下や寝室からの距離が考えられます。",
      "ベッドの近くにポータブルトイレを置くと、移動距離を短くして排泄の自立を支援できます。",
    ],
    overviewId: ["Tidak sempat ke toilet malam hari dapat disebabkan penurunan mobilitas atau jarak dari kamar tidur.", "Portable toilet di dekat bed memperpendek jarak dan mendukung kemandirian eliminasi."],
    choices: {
      1: "水分を一律に減らすと、脱水や便秘の危険があります。",
      2: "失敗が夜間だけなら、終日のリハビリパンツは必要以上に自立を妨げます。",
      3: "睡眠薬は排泄問題を解決せず、ふらつきや転倒の危険を高めます。",
      4: "まず生活環境と移動方法を調整し、症状がある場合に医療機関へ相談します。",
      5: "夜間にポータブルトイレを使うと、短い移動で安全に排泄できます。",
    },
    choiceId: {},
    point: "機能性尿失禁では、排泄機能だけでなく、移動、衣服、照明、トイレまでの距離を調整します。",
    pointId: "Pada inkontinensia fungsional, atur mobilitas, pakaian, pencahayaan, dan jarak menuju toilet.",
  },
  "2024-096": {
    overview: [
      "市販のディスポーザブルグリセリン浣腸は、定められた手順と医師・看護職の指示に従って実施します。",
      "浣腸液は39～40℃程度に温めると、直腸への刺激を抑えながら排便反射を促せます。",
    ],
    overviewId: ["Enema gliserin sekali pakai dilakukan sesuai prosedur dan instruksi tenaga medis.", "Cairan sekitar 39-40°C membantu refleks buang air sambil mengurangi rangsangan yang tidak nyaman pada rektum."],
    choices: {
      1: "浣腸液を39～40℃に温めることは、適切な温度管理です。",
      2: "立位では肛門周囲が緊張し危険なため、原則として左側臥位で行います。",
      3: "急速に注入すると腹痛や早い排便反射を起こすため、ゆっくり注入します。",
      4: "注入後はすぐ排便せず、可能な範囲で数分間保持します。",
      5: "排便がなくても自己判断で再注入せず、看護職や医師へ報告します。",
    },
    choiceId: {},
    point: "浣腸は、温度、左側臥位、ゆっくりした注入、注入後の保持、異常時の報告が重要です。",
    pointId: "Enema memerlukan suhu tepat, posisi miring kiri, pemberian perlahan, penahanan sesaat, dan pelaporan bila bermasalah.",
  },
  "2024-097": {
    overview: [
      "見守り的援助は、利用者ができる活動を介護職が代行せず、声かけや安全確認で自立を支える援助です。",
      "ゴミの分別ができるよう声をかけることは、本人の生活行為を継続させる支援です。",
    ],
    overviewId: ["Bantuan pengawasan mendukung pengguna melakukan aktivitas yang masih mampu dilakukan melalui arahan dan pemeriksaan keselamatan, bukan mengambil alih.", "Memberi arahan agar pengguna memilah sampah menjaga aktivitas hidupnya tetap dilakukan sendiri."],
    choices: {
      1: "本人が分別を行い、訪問介護員が声かけで支えるため、見守り的援助に当たります。",
      2: "利用者がテレビを見ている間に介護員が洗濯物を干すことは、単なる代行です。",
      3: "衣服の作り直しは、日常生活動作を見守りながら支援する行為ではありません。",
      4: "盛り付けて提供するだけでは、利用者の参加と自立を支えていません。",
      5: "食品を勝手に捨てず、利用者と確認しながら一緒に整理します。",
    },
    choiceId: {},
    point: "見守り的援助では、「本人が行う」「必要時だけ介助する」「安全を確認する」の三点を確認します。",
    pointId: "Prinsipnya: pengguna melakukan sendiri, bantuan diberikan hanya bila perlu, dan keselamatan tetap diawasi.",
  },
  "2024-098": {
    overview: [
      "高齢者の靴は、つまずきにくく、足を安定して保持し、指先を圧迫しないものを選びます。",
      "つま先には0.5～1cm程度の余裕があることが適切です。",
    ],
    overviewId: ["Sepatu lansia harus mengurangi risiko tersandung, menahan kaki dengan stabil, dan tidak menekan jari.", "Bagian ujung sepatu sebaiknya memiliki ruang sekitar 0,5-1 cm."],
    choices: {
      1: "きつい靴下は血行を妨げ、浮腫や皮膚障害につながります。",
      2: "足底の強い滑り止めは、すり足の人では床に引っかかり転倒原因になることがあります。",
      3: "つま先の反り上がりが小さい靴は、床に引っかかりやすくなります。",
      4: "踵のない靴は脱げやすく、足を安定して保持できません。",
      5: "つま先に0.5～1cmの余裕があると、指を圧迫せず安全に歩けます。",
    },
    choiceId: {},
    point: "靴は、つま先の余裕、踵の固定、適切な幅、軽さ、滑りにくい靴底を確認します。",
    pointId: "Periksa ruang ujung, kestabilan tumit, lebar yang sesuai, berat ringan, dan sol yang tidak licin.",
  },
  "2024-099": {
    overview: [
      "テレビショッピングは通信販売に当たり、訪問販売のようなクーリング・オフ制度は原則として適用されません。",
      "まず契約内容、返品条件、定期購入の停止方法を本人たちと一緒に確認します。",
    ],
    overviewId: ["TV shopping termasuk penjualan jarak jauh dan pada prinsipnya tidak memakai sistem cooling-off seperti penjualan kunjungan.", "Pertama periksa bersama isi kontrak, ketentuan pengembalian, dan cara menghentikan pembelian berkala."],
    choices: {
      1: "商品を処分しても契約と毎月の請求は止まりません。また本人の所有物を勝手に処分できません。",
      2: "通信販売には原則としてクーリング・オフが適用されないため、販売者の返品条件を確認します。",
      3: "買い物をすべて夫に任せると、Kさんの自己決定と残存能力を奪います。",
      4: "契約内容を一緒に確認することで、本人の意思を尊重しながら解決方法を探せます。",
      5: "テレビショッピングを一方的に禁止せず、問題となった契約と再発防止策を一緒に検討します。",
    },
    choiceId: {},
    point: "消費者問題では、本人を責めたり禁止したりせず、契約を確認し、必要に応じて消費生活センターへつなぎます。",
    pointId: "Dalam masalah konsumen, jangan langsung menyalahkan atau melarang; periksa kontrak dan hubungkan ke pusat konsultasi konsumen bila perlu.",
  },
  "2024-100": {
    overview: [
      "消化管ストーマのある人が安眠するためには、就寝前にパウチの内容量と装具の状態を確認します。",
      "便がたまっている場合は排出し、重みによる装具の剥離や漏れを予防します。",
    ],
    overviewId: ["Agar pengguna stoma dapat tidur nyaman, periksa jumlah isi pouch dan kondisi alat sebelum tidur.", "Jika feses terkumpul, kosongkan untuk mencegah alat terlepas atau bocor karena berat."],
    choices: {
      1: "ストーマからの出血は原因を観察して医療職へ報告し、自己判断で軟膏を塗りません。",
      2: "就寝前に便を捨てると、夜間の膨張、重み、漏れを予防できます。",
      3: "装具は決められた時期や漏れがあるときに交換し、毎晩交換する必要はありません。",
      4: "パウチの上から強く圧迫すると、ストーマを傷つけたり漏れを起こしたりします。",
      5: "睡眠を妨げないよう配慮しながらも、漏れや皮膚障害を防ぐため観察は必要です。",
    },
    choiceId: {},
    point: "パウチは容量の3分の1から2分の1程度で排出し、漏れ、皮膚、ストーマの色を観察します。",
    pointId: "Kosongkan pouch saat sekitar sepertiga hingga setengah penuh dan amati kebocoran, kulit, serta warna stoma.",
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
