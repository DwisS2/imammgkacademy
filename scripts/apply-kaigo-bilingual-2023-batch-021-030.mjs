import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const sentence = ([jp, id]) => `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
const section = (title, lines, className = "kaigo-id-card") => `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(sentence).join("\n    ")}
  </section>`;
const build = (question, content) => `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${question.choices.map((choice) => section(`Pilihan ${choice.id}. ${escapeHtml(choice.html)}`, [content.choices[choice.id]], `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`)).join("\n  ")}
  ${section("Poin Ujian", [content.point], "kaigo-id-card kaigo-id-point")}
</div>`;

const explanations = {
  "2023-021": {
    overview: [
      ["抗重力筋は、重力に対抗して立位姿勢を保つために働く筋肉です。", "Otot antigravitasi bekerja melawan gravitasi untuk mempertahankan posisi berdiri."],
      ["大腿四頭筋は膝関節を伸展し、下肢を安定させて身体を支えます。", "Quadriceps meluruskan lutut, menstabilkan tungkai, dan menopang tubuh."],
    ],
    choices: {
      1: ["上腕二頭筋は肘を曲げる上肢の筋で、立位保持の主働筋ではありません。", "Biceps brachii membengkokkan siku dan bukan otot utama untuk berdiri."],
      2: ["大胸筋は肩や上腕を動かす胸部の筋です。", "Pectoralis major adalah otot dada yang menggerakkan bahu dan lengan."],
      3: ["大腿四頭筋は膝を伸ばして下肢を支える代表的な抗重力筋です。", "Quadriceps adalah otot antigravitasi utama yang meluruskan lutut dan menopang tungkai."],
      4: ["僧帽筋は頸部や肩甲骨の運動に関わる筋です。", "Trapezius terutama berperan dalam gerak leher dan tulang belikat."],
      5: ["三角筋は肩関節で上腕を挙げる筋です。", "Deltoid mengangkat lengan atas pada sendi bahu."],
    },
    point: ["立位保持では、大腿四頭筋、殿筋群、下腿三頭筋など下肢の抗重力筋が重要です。", "Untuk berdiri, otot antigravitasi tungkai seperti quadriceps, gluteal, dan triceps surae sangat penting."],
  },
  "2023-022": {
    overview: [
      ["廃用症候群は、長期間の安静や活動量低下によって心身の機能が低下する状態です。", "Disuse syndrome adalah penurunan fungsi fisik dan mental akibat istirahat lama atau aktivitas yang sangat berkurang."],
      ["身体機能だけでなく、交流や刺激の減少によってうつ状態が生じることもあります。", "Bukan hanya fungsi tubuh; berkurangnya interaksi dan rangsangan juga dapat menimbulkan keadaan depresi."],
    ],
    choices: {
      1: ["活動と交流の減少から意欲低下や抑うつが起こることがあります。", "Berkurangnya aktivitas dan interaksi dapat menyebabkan kehilangan motivasi dan depresi."],
      2: ["廃用では高血圧よりも、起立性低血圧が問題になりやすいです。", "Pada disuse, hipotensi ortostatik lebih khas daripada hipertensi."],
      3: ["関節炎ではなく、関節を動かさないことによる拘縮が起こりやすくなります。", "Yang sering terjadi bukan arthritis, tetapi kontraktur akibat sendi tidak digerakkan."],
      4: ["徘徊は主に認知症の行動・心理症状としてみられます。", "Wandering terutama ditemukan sebagai gejala perilaku dan psikologis demensia."],
      5: ["下痢は廃用症候群の代表的な症状ではありません。", "Diare bukan gejala khas disuse syndrome."],
    },
    point: ["廃用症候群では筋萎縮、拘縮、骨粗鬆症、起立性低血圧、褥瘡、抑うつなどが起こります。", "Disuse syndrome dapat menyebabkan atrofi otot, kontraktur, osteoporosis, hipotensi ortostatik, luka tekan, dan depresi."],
  },
  "2023-023": {
    overview: [
      ["褥瘡は、骨が突出した部位に長時間圧力が加わり、血流が障害されて生じます。", "Luka tekan terjadi ketika tonjolan tulang mendapat tekanan lama sehingga aliran darah terganggu."],
      ["仰臥位では仙骨部、後頭部、踵部が代表的な好発部位です。", "Pada posisi telentang, lokasi yang sering terkena adalah sakrum, belakang kepala, dan tumit."],
    ],
    choices: {
      1: ["頭部では側頭部より、仰臥位で接触する後頭部に生じやすいです。", "Pada kepala, belakang kepala lebih sering terkena daripada sisi kepala."],
      2: ["頸部は一般的な褥瘡の好発部位ではありません。", "Leher bukan lokasi umum luka tekan."],
      3: ["腹部は骨突出部ではなく、通常は持続的圧迫を受けにくい部位です。", "Perut bukan tonjolan tulang dan biasanya tidak menerima tekanan terus-menerus."],
      4: ["仙骨部は仰臥位で体重が集中するため、褥瘡が生じやすい部位です。", "Sakrum mudah mengalami luka tekan karena menanggung berat tubuh saat telentang."],
      5: ["足部では足趾より、踵部や外果部に褥瘡が生じやすいです。", "Pada kaki, tumit dan mata kaki luar lebih sering terkena daripada jari."],
    },
    point: ["体位ごとに骨突出部を確認し、除圧、体位変換、皮膚観察を行います。", "Periksa tonjolan tulang sesuai posisi lalu lakukan pengurangan tekanan, perubahan posisi, dan observasi kulit."],
  },
  "2023-024": {
    overview: [
      ["口臭の多くは、口腔内の細菌が食べかすやたんぱく質を分解して生じるガスが原因です。", "Sebagian besar bau mulut berasal dari gas saat bakteri mulut menguraikan sisa makanan dan protein."],
      ["歯周病では歯と歯肉の間で細菌が増殖するため、口臭が起こりやすくなります。", "Pada penyakit periodontal, bakteri berkembang di antara gigi dan gusi sehingga bau mulut mudah muncul."],
    ],
    choices: {
      1: ["唾液は口腔内を洗浄し、細菌の増殖を抑えるため、減少したときに口臭が起こりやすくなります。", "Air liur membersihkan mulut dan menekan bakteri; bau lebih mudah muncul saat air liur berkurang."],
      2: ["義歯の装着自体ではなく、清掃不良による汚れが口臭の原因になります。", "Bukan pemakaian gigi palsu itu sendiri, tetapi kebersihan yang buruk dapat menimbulkan bau."],
      3: ["歯周病による細菌増殖と炎症は、口臭の代表的な原因です。", "Pertumbuhan bakteri dan peradangan pada penyakit periodontal merupakan penyebab utama bau mulut."],
      4: ["顎関節症は口臭の直接的な原因ではありません。", "Gangguan sendi rahang bukan penyebab langsung bau mulut."],
      5: ["低栄養は、この設問で示す口臭の直接的で代表的な原因ではありません。", "Malnutrisi bukan penyebab langsung dan khas bau mulut dalam konteks soal ini."],
    },
    point: ["口臭予防には、歯磨き、舌清掃、義歯清掃、唾液分泌の維持、歯周病治療が重要です。", "Pencegahan bau mulut mencakup sikat gigi, membersihkan lidah dan gigi palsu, menjaga air liur, serta merawat penyakit gusi."],
  },
  "2023-025": {
    overview: [
      ["Jさんは食事動作や摂取量ではなく、車いす上でずり落ち、頸部が後屈していることに問題があります。", "Masalah J bukan gerakan atau jumlah makan, tetapi tubuh melorot di kursi roda dan leher menengadah."],
      ["安全な嚥下には、安定した座位と軽く顎を引いた姿勢が必要です。", "Menelan dengan aman memerlukan posisi duduk stabil dan dagu sedikit ditarik."],
    ],
    choices: {
      1: ["食事回数を変えても、頸部後屈による誤嚥リスクは改善しません。", "Mengubah frekuensi makan tidak memperbaiki risiko aspirasi akibat leher menengadah."],
      2: ["車いすの座位と頸部の位置を整えることが、最初に行うべき対応です。", "Mengatur posisi duduk dan leher di kursi roda adalah tindakan pertama."],
      3: ["Jさんは箸やスプーンを使えており、食器が主な問題ではありません。", "J dapat memakai sumpit dan sendok sehingga alat makan bukan masalah utama."],
      4: ["全量摂取できているため、食事量より姿勢を優先して調整します。", "Karena makanan habis, perbaikan postur lebih prioritas daripada jumlah makanan."],
      5: ["集中困難を示す情報はなく、食事場所の変更より姿勢調整が必要です。", "Tidak ada tanda gangguan konsentrasi sehingga postur lebih penting daripada mengganti tempat."],
    },
    point: ["むせが増えたときは、食形態を変える前に姿勢、覚醒、食べ方、口腔状態を確認します。", "Saat tersedak meningkat, periksa postur, kesadaran, cara makan, dan kondisi mulut sebelum mengubah tekstur makanan."],
  },
  "2023-026": {
    overview: [
      ["誤嚥しやすい高齢者では、水分を安全に摂取できなければ脱水につながります。", "Pada lansia yang mudah aspirasi, ketidakmampuan minum dengan aman dapat menyebabkan dehidrasi."],
      ["さらさらした液体は咽頭を速く通るため、嚥下機能に合った水分形態を確認します。", "Cairan encer melewati faring dengan cepat sehingga teksturnya harus disesuaikan dengan fungsi menelan."],
    ],
    choices: {
      1: ["義歯の状態は咀嚼に関係しますが、水分摂取の最優先確認ではありません。", "Kondisi gigi palsu berkaitan dengan mengunyah, bukan prioritas utama saat minum."],
      2: ["上肢の可動域は自力摂取に関係しても、嚥下の安全性を直接示しません。", "Rentang gerak lengan dapat memengaruhi makan mandiri, tetapi tidak langsung menunjukkan keamanan menelan."],
      3: ["睡眠時間より、実際に摂取する水分の安全性を優先します。", "Keamanan cairan yang diminum lebih prioritas daripada waktu tidur."],
      4: ["夜間の咳は嚥下低下の手がかりですが、脱水予防には水分形態の確認がより直接的です。", "Batuk malam adalah petunjuk gangguan menelan, tetapi bentuk cairan lebih langsung untuk mencegah dehidrasi."],
      5: ["とろみの必要性など、摂取している水分の形状を最優先で確認します。", "Periksa terutama bentuk cairan, termasuk apakah memerlukan pengental."],
    },
    point: ["嚥下機能に応じて適切なとろみをつけ、安全性と十分な水分量の両方を確保します。", "Sesuaikan kekentalan dengan fungsi menelan agar keamanan dan jumlah cairan yang cukup sama-sama terjaga."],
  },
  "2023-027": {
    overview: [
      ["大腸の内容物は、盲腸から上行結腸、横行結腸、下行結腸へ進みます。", "Isi usus besar bergerak dari sekum ke kolon asendens, transversum, lalu desendens."],
      ["したがって、上行結腸の次に通過するのは横行結腸です。", "Karena itu, setelah kolon asendens isi usus melewati kolon transversum."],
    ],
    choices: {
      1: ["S状結腸は下行結腸の後、直腸の前にあります。", "Kolon sigmoid berada setelah kolon desendens dan sebelum rektum."],
      2: ["回腸は小腸の末端で、盲腸より前にあります。", "Ileum adalah ujung usus halus dan berada sebelum sekum."],
      3: ["直腸はS状結腸の後、肛門の前にあります。", "Rektum berada setelah kolon sigmoid dan sebelum anus."],
      4: ["下行結腸は横行結腸の次に通過する部位です。", "Kolon desendens dilewati setelah kolon transversum."],
      5: ["横行結腸は上行結腸の次に内容物が通過する部位です。", "Kolon transversum adalah bagian yang dilewati setelah kolon asendens."],
    },
    point: ["大腸の順序は、盲腸、上行、横行、下行、S状、直腸です。", "Urutan usus besar adalah sekum, asendens, transversum, desendens, sigmoid, dan rektum."],
  },
  "2023-028": {
    overview: [
      ["高齢者は肝臓や腎臓の機能が低下し、薬物の代謝と排泄が遅くなることがあります。", "Pada lansia, fungsi hati dan ginjal menurun sehingga metabolisme dan pembuangan obat dapat melambat."],
      ["そのため、睡眠薬の作用が翌朝まで残り、眠気やふらつきが生じる場合があります。", "Akibatnya, efek obat tidur dapat tersisa sampai pagi dan menyebabkan kantuk atau sempoyongan."],
    ],
    choices: {
      1: ["睡眠薬には依存や耐性が生じることがあり、長期使用には注意が必要です。", "Obat tidur dapat menimbulkan ketergantungan dan toleransi sehingga penggunaan lama perlu hati-hati."],
      2: ["高齢者では薬の作用が長引き、翌朝まで残ることがあります。", "Pada lansia efek obat dapat berlangsung lama dan tersisa hingga pagi."],
      3: ["服用時刻は医師の指示に従い、通常は就寝直前に服用します。", "Waktu minum mengikuti instruksi dokter dan biasanya tepat sebelum tidur."],
      4: ["アルコールは睡眠薬の作用を強め、意識障害などの危険を高めます。", "Alkohol memperkuat efek obat tidur dan meningkatkan risiko gangguan kesadaran."],
      5: ["眠気やふらつきは、夜間や翌朝の転倒原因になります。", "Kantuk dan sempoyongan dapat menyebabkan jatuh pada malam atau pagi hari."],
    },
    point: ["睡眠薬は自己判断で増減せず、持ち越し効果、転倒、依存、アルコール併用に注意します。", "Jangan mengubah dosis sendiri; perhatikan efek sisa, jatuh, ketergantungan, dan penggunaan bersama alkohol."],
  },
  "2023-029": {
    overview: [
      ["グリーフは、大切な人や存在を失った後に生じる悲嘆反応です。", "Grief adalah reaksi duka setelah kehilangan orang atau sosok yang penting."],
      ["寂しさや無力感などの精神反応だけでなく、不眠、食欲低下、疲労など身体反応も現れます。", "Selain kesepian dan rasa tidak berdaya, dapat muncul insomnia, penurunan nafsu makan, dan kelelahan."],
    ],
    choices: {
      1: ["認知症は脳の機能低下によって日常生活に支障が生じる状態です。", "Demensia adalah penurunan fungsi otak yang mengganggu kehidupan sehari-hari."],
      2: ["喪失後に現れる心身の反応はグリーフと呼ばれます。", "Reaksi fisik dan mental setelah kehilangan disebut grief."],
      3: ["リビングウィルは、将来の医療や延命治療について本人が示す事前の意思です。", "Living will adalah pernyataan keinginan sebelumnya tentang perawatan medis atau perpanjangan hidup."],
      4: ["スピリチュアルは生きる意味や価値に関わる概念で、喪失反応そのものではありません。", "Spiritual berkaitan dengan makna dan nilai hidup, bukan istilah khusus reaksi kehilangan."],
      5: ["パニック障害は、突然の強い不安と動悸、呼吸困難などを繰り返す障害です。", "Panic disorder adalah serangan berulang berupa kecemasan kuat, berdebar, dan sulit bernapas."],
    },
    point: ["悲嘆の現れ方と期間には個人差があり、否定せずに寄り添うグリーフケアが必要です。", "Bentuk dan lamanya duka berbeda tiap orang sehingga diperlukan grief care yang mendampingi tanpa menyangkal."],
  },
  "2023-030": {
    overview: [
      ["死が近づくと、嚥下や咳の力が低下し、気道内に分泌物がたまりやすくなります。", "Menjelang kematian, kemampuan menelan dan batuk menurun sehingga sekret mudah menumpuk di jalan napas."],
      ["分泌物が呼吸で振動して生じる音は、死前喘鳴と呼ばれます。", "Bunyi akibat sekret yang bergetar saat bernapas disebut death rattle."],
    ],
    choices: {
      1: ["死が確認されるときは瞳孔散大がみられ、縮小ではありません。", "Saat kematian dikonfirmasi, pupil melebar, bukan mengecil."],
      2: ["死後硬直は死亡後に起こり、死が近い時期は筋力低下や弛緩がみられます。", "Kaku mayat terjadi setelah kematian; menjelang kematian otot melemah dan relaks."],
      3: ["発汗は死が近づいたときの代表的な変化ではありません。", "Berkeringat bukan perubahan khas menjelang kematian."],
      4: ["結膜充血は感染やアレルギーなどでみられ、死前の代表的変化ではありません。", "Konjungtiva merah lebih terkait infeksi atau alergi, bukan perubahan khas menjelang kematian."],
      5: ["気道分泌物による喘鳴は、死が近づいたときにみられる変化です。", "Napas berbunyi akibat sekret jalan napas dapat muncul menjelang kematian."],
    },
    point: ["死前には呼吸様式、意識、循環、尿量、皮膚色なども変化するため、家族へ丁寧に説明します。", "Menjelang kematian, pola napas, kesadaran, sirkulasi, urine, dan warna kulit juga berubah sehingga keluarga perlu diberi penjelasan."],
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
