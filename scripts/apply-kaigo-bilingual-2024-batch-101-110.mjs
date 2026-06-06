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
  "2024-101": {
    overview: [
      "大きないびきが途中で止まり、夜間覚醒や起床時の倦怠感があることから、睡眠時無呼吸症候群が疑われます。",
      "生命に関わる呼吸の停止を確認するため、睡眠中の呼吸状態を最優先で観察します。",
    ],
    overviewId: ["Dengkuran keras yang terputus, terbangun malam hari, dan lemas saat bangun mengarah pada sleep apnea.", "Karena henti napas dapat mengancam keselamatan, kondisi napas saat tidur menjadi prioritas observasi."],
    choices: {
      1: "枕の高さは睡眠環境の調整に関係しますが、まず無呼吸の有無を確認します。",
      2: "マットレスの硬さは寝心地に関係しますが、呼吸停止の疑いより優先度は低いです。",
      3: "掛け布団の重さも快適性の情報ですが、生命に関わる呼吸状態が優先です。",
      4: "睡眠中の足の動きはむずむず脚症候群などで確認しますが、この症状の中心ではありません。",
      5: "いびきが途切れる時間、胸腹部の動き、呼吸再開時の様子などを観察します。",
    },
    choiceId: {},
    point: "「大きないびき」「いびきが止まる」「日中や起床時の眠気・だるさ」は睡眠時無呼吸症候群の重要な手がかりです。",
    pointId: "Dengkuran keras, dengkuran berhenti, serta kantuk atau lemas adalah petunjuk penting sleep apnea.",
  },
  "2024-102": {
    overview: [
      "終末期でも、本人の尊厳と自己決定を最優先にして支援します。",
      "誤嚥性肺炎を繰り返しているMさんについて、経口摂取をどのように希望するか本人の意向を確認します。",
    ],
    overviewId: ["Pada fase terminal, martabat dan keputusan pengguna tetap menjadi prioritas.", "Karena M berulang kali mengalami pneumonia aspirasi, keinginannya tentang makan melalui mulut perlu dikonfirmasi."],
    choices: {
      1: "主治医の見通しは支援を考えるために必要ですが、本人の意思確認より先ではありません。",
      2: "再入院先の確認も必要ですが、まず本人がどのような最期を望むかを確認します。",
      3: "食べることの意味や危険性を説明したうえで、経口摂取に対する本人の意向を尊重します。",
      4: "家族の意向も大切ですが、本人が意思を示せる場合は本人の意向を優先します。",
      5: "延命治療についても、家族だけでなく本人の意思を中心に検討します。",
    },
    choiceId: {},
    point: "ACPでは、本人を中心に家族と多職種が繰り返し話し合い、意思が変化した場合にも対応します。",
    pointId: "Dalam ACP, pengguna menjadi pusat diskusi berulang bersama keluarga dan tim, termasuk bila keinginannya berubah.",
  },
  "2024-103": {
    overview: [
      "デスカンファレンスは、利用者が亡くなった後に看取りの経過と支援を振り返る会議です。",
      "よかった点と改善点をチームで共有し、今後の終末期介護の質を高めます。",
    ],
    overviewId: ["Death conference adalah rapat setelah pengguna meninggal untuk meninjau proses pendampingan akhir hayat.", "Tim berbagi hal yang baik dan yang perlu diperbaiki untuk meningkatkan kualitas perawatan berikutnya."],
    choices: {
      1: "一般的な死の受容過程を学ぶ研修ではなく、実際に亡くなった利用者の事例を振り返ります。",
      2: "終末期を迎えている利用者の介護を検討するのは、生前のカンファレンスです。",
      3: "家族への説明は看取り期の家族支援であり、デスカンファレンスの目的ではありません。",
      4: "亡くなった利用者への支援を振り返り、その学びを次の介護へ生かします。",
      5: "死生観は個人によって異なるため、職員間で一つに統一しません。",
    },
    choiceId: {},
    point: "デスカンファレンスには、介護の質の向上だけでなく、職員の悲嘆を整理するグリーフケアの側面もあります。",
    pointId: "Death conference juga dapat membantu staf memproses dukacita selain meningkatkan kualitas care.",
  },
  "2024-104": {
    overview: [
      "福祉用具は、本人の身体機能、生活動作、住環境、介護者の状況に合わせて選びます。",
      "複数の用具を使う場合は、互いの機能を妨げず生活全体を支えられる組合せを検討します。",
    ],
    overviewId: ["Alat bantu dipilih sesuai fungsi tubuh, aktivitas hidup, lingkungan rumah, dan kondisi caregiver.", "Jika memakai beberapa alat, kombinasinya harus saling mendukung dan tidak mengganggu fungsi satu sama lain."],
    choices: {
      1: "福祉用具だけで解決できない段差や動線には、住宅改修も合わせて検討します。",
      2: "移乗、移動、排泄など一連の生活動作に合うよう、用具の組合せを調整します。",
      3: "選定は福祉用具専門相談員、PT、OTなどの専門職と本人が協働して行います。",
      4: "家族の負担軽減だけでなく、本人の安全、自立、希望を中心に選びます。",
      5: "身体状態や環境は変化するため、使用状況と適合性を継続的にモニタリングします。",
    },
    choiceId: {},
    point: "福祉用具は「選んで終わり」ではなく、導入後の使い方、安全性、効果を評価して調整します。",
    pointId: "Alat bantu tidak selesai saat dipilih; cara penggunaan, keamanan, dan manfaatnya harus terus dievaluasi.",
  },
  "2024-105": {
    overview: [
      "握力が低下した人には、手だけでなく前腕でも体重を支えられる杖が適しています。",
      "ロフストランドクラッチは前腕カフがあり、握りに頼る負担を減らせます。",
    ],
    overviewId: ["Untuk kekuatan genggam menurun, pilih tongkat yang dapat menopang berat melalui lengan bawah, bukan hanya tangan.", "Lofstrand crutch memiliki cuff lengan bawah sehingga mengurangi ketergantungan pada genggaman."],
    choices: {
      1: "T字杖は主に手の握りで荷重するため、握力低下が強い人には不向きです。",
      2: "L字型の杖もグリップを保持する力が必要です。",
      3: "前腕カフで腕を支えられるロフストランドクラッチが最も適しています。",
      4: "多脚杖は安定性がありますが、グリップを握って荷重する必要があります。",
      5: "歩行器型の杖は両手で握って前へ操作する力が必要です。",
    },
    choiceId: {},
    point: "杖は、握力だけでなく、上肢筋力、バランス、歩行能力、使用環境に合わせて選びます。",
    pointId: "Pemilihan tongkat mempertimbangkan genggaman, kekuatan lengan, keseimbangan, kemampuan berjalan, dan lingkungan.",
  },
  "2024-106": {
    overview: [
      "初回面談では、介護過程に必要な情報を集める目的を意識しながら、本人の話を丁寧に聴きます。",
      "質問項目を機械的に聞くのではなく、信頼関係、プライバシー、本人中心を重視します。",
    ],
    overviewId: ["Pada wawancara awal, dengarkan pengguna sambil memahami tujuan pengumpulan informasi untuk proses care.", "Jangan bertanya secara mekanis; utamakan kepercayaan, privasi, dan pendekatan berpusat pada pengguna."],
    choices: {
      1: "質問を次々に行うと尋問のようになり、本人が自由に話しにくくなります。",
      2: "何を知る必要があるかを意識しながら、本人の語りを傾聴します。",
      3: "他の利用者が同席する場所では、個人情報とプライバシーを守れません。",
      4: "経済状態は配慮が必要な個人情報であり、関係形成前に最初から尋ねません。",
      5: "家族の要望も聴きますが、面談の中心は利用者本人です。",
    },
    choiceId: {},
    point: "初回面談では、説明と同意、安心できる環境、開かれた質問、傾聴、秘密保持を確認します。",
    pointId: "Wawancara awal memerlukan penjelasan dan persetujuan, lingkungan aman, pertanyaan terbuka, mendengarkan, dan kerahasiaan.",
  },
  "2024-107": {
    overview: [
      "介護過程の評価では、設定した目標の達成度と、援助が本人の望む生活につながったかを確認します。",
      "利用者の主観的な満足度も重要な評価情報です。",
    ],
    overviewId: ["Evaluasi proses care memeriksa pencapaian tujuan dan apakah dukungan membantu kehidupan yang diinginkan pengguna.", "Kepuasan subjektif pengguna juga merupakan informasi evaluasi penting."],
    choices: {
      1: "生活状況が変化したときは、予定日を待たずに評価し計画を見直します。",
      2: "サービス担当者会議だけで行うのではなく、日常の介護実践の中で継続的に評価します。",
      3: "介護福祉職が作成・実施した介護計画は、介護福祉職が中心となって評価します。",
      4: "目標達成だけでなく、利用者が援助をどう感じているかを踏まえて評価します。",
      5: "評価基準は、介護計画を立案して目標を設定するときに明確にします。",
    },
    choiceId: {},
    point: "評価結果に応じて再アセスメントを行い、計画を修正することで介護過程は循環します。",
    pointId: "Hasil evaluasi digunakan untuk assessment ulang dan revisi rencana sehingga proses care terus berputar.",
  },
  "2024-108": {
    overview: [
      "介護福祉職は、利用者の日常生活に継続して関わり、小さな変化を観察できる専門職です。",
      "食事、排泄、睡眠、活動、表情など生活状況の変化を多職種へ提供します。",
    ],
    overviewId: ["Care worker terlibat terus-menerus dalam kehidupan harian dan dapat mengamati perubahan kecil.", "Perubahan makan, eliminasi, tidur, aktivitas, dan ekspresi dibagikan kepada profesi lain."],
    choices: {
      1: "生活の場で得た具体的な情報を提供することが、介護福祉職の重要な役割です。",
      2: "総合的な支援方針は、一職種だけでなくチームで協議して決定します。",
      3: "サービス担当者会議の開催は、通常は介護支援専門員が調整します。",
      4: "検査の指示は医師の役割であり、介護福祉職の権限ではありません。",
      5: "他職種の貢献度を評価するのではなく、互いの専門性を尊重して連携します。",
    },
    choiceId: {},
    point: "多職種連携では、各職種が専門情報を持ち寄り、共通目標と役割分担を確認します。",
    pointId: "Dalam kolaborasi, setiap profesi membawa informasi keahliannya lalu menyepakati tujuan bersama dan pembagian peran.",
  },
  "2024-109": {
    overview: [
      "Aさんの「子どもたちに大正琴を教えていた」という生活歴が、現在の行動を理解する重要な手がかりです。",
      "「あの子たちが待っているの」という発言には、過去の役割や思いが表れています。",
    ],
    overviewId: ["Riwayat A mengajar taishogoto kepada anak-anak adalah petunjuk penting untuk memahami perilakunya.", "Ucapan 'anak-anak itu menunggu' menunjukkan peran dan perasaan dari masa lalunya."],
    choices: {
      1: "声かけのタイミングよりも、Aさん自身が語った言葉の意味を優先して考えます。",
      2: "演奏時間だけでは、エレベーター前で待つ行動の意味を説明できません。",
      3: "発言を生活歴と結びつけることで、Aさんが子どもたちのもとへ戻ろうとしている思いを理解できます。",
      4: "参加人数は、Aさんの発言や行動の背景を理解する中心情報ではありません。",
      5: "位置関係よりも、本人の言葉と過去の役割が行動の意味を示しています。",
    },
    choiceId: {},
    point: "認知症の行動を問題として止める前に、本人の言葉、生活歴、習慣、感情から意味を解釈します。",
    pointId: "Sebelum menghentikan perilaku orang dengan demensia, pahami maknanya melalui ucapan, riwayat hidup, kebiasaan, dan perasaan.",
  },
  "2024-110": {
    overview: [
      "Aさんは大正琴を演奏する能力だけでなく、人に教えるという大切な役割を長年もっていました。",
      "施設でも大正琴を教える役割をもつことで、生活歴、能力、自己効力感を現在の生活に生かせます。",
    ],
    overviewId: ["A tidak hanya mampu memainkan taishogoto, tetapi selama bertahun-tahun memiliki peran penting sebagai pengajar.", "Memberinya peran mengajar di fasilitas menghubungkan riwayat hidup, kemampuan, dan kepercayaan dirinya dengan kehidupan sekarang."],
    choices: {
      1: "介護職員との関係悪化を示す情報はなく、支援の中心課題ではありません。",
      2: "身体機能に問題はないため、身体機能改善を目標にする必要はありません。",
      3: "Aさんは自ら参加し笑顔で演奏しているため、演奏への自信を失っていません。",
      4: "座る場所を作るだけでは、「教える人」というAさんの役割と希望に応えられません。",
      5: "大正琴を教える役割は、得意なことを生かし、安心と生きがいにつながります。",
    },
    choiceId: {},
    point: "認知症ケアでは、できないことだけでなく、生活歴に基づく強みと役割を支援計画へ取り入れます。",
    pointId: "Dalam care demensia, masukkan kekuatan dan peran berdasarkan riwayat hidup, bukan hanya melihat kekurangan.",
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
