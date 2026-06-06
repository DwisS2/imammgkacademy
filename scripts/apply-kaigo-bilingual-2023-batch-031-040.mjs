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
  "2023-031": {
    overview: [
      ["社会的参照とは、乳幼児が不確かな状況で周囲の人の表情や反応を手がかりに行動を決めることです。", "Social referencing adalah ketika anak memakai ekspresi atau reaksi orang lain untuk menentukan tindakan dalam situasi yang tidak pasti."],
      ["Kさんは母親の穏やかな笑顔から安全だと判断し、透明な板を渡りました。", "K menilai situasi aman dari senyum tenang ibunya lalu bergerak melewati papan transparan."],
    ],
    choices: {
      1: ["自己中心性は、他者にも自分と異なる視点があることを理解しにくい特徴です。", "Egosentrisme adalah kesulitan memahami bahwa orang lain memiliki sudut pandang berbeda."],
      2: ["愛着は特定の養育者との情緒的な絆ですが、この場面の中心は反応を判断材料にしたことです。", "Attachment adalah ikatan emosional dengan pengasuh, sedangkan fokus kasus ini adalah memakai reaksi sebagai petunjuk."],
      3: ["向社会的行動は、他者を助けたり慰めたりする行動です。", "Perilaku prososial adalah tindakan membantu atau menghibur orang lain."],
      4: ["母親の表情を参照して次の行動を決めているため、社会的参照です。", "Karena anak melihat ekspresi ibu untuk menentukan tindakan, ini adalah social referencing."],
      5: ["原始反射は刺激によって無意識に生じる生得的な反射です。", "Refleks primitif adalah reaksi bawaan yang muncul tanpa sadar akibat rangsangan."],
    },
    point: ["「迷う、養育者の顔を見る、反応に応じて行動する」が社会的参照の手がかりです。", "Petunjuk social referencing adalah ragu, melihat wajah pengasuh, lalu bertindak menurut reaksinya."],
  },
  "2023-032": {
    overview: [
      ["コールバーグは道徳性の発達を三水準六段階で説明しました。", "Kohlberg menjelaskan perkembangan moral dalam tiga tingkat dan enam tahap."],
      ["最も高い段階では、法や多数意見を超えて普遍的な倫理原則に基づいて判断します。", "Pada tahap tertinggi, penilaian didasarkan pada prinsip etika universal melampaui hukum atau pendapat mayoritas."],
    ],
    choices: {
      1: ["権威への服従は、外的な規則や権威を基準にする低い段階です。", "Patuh pada otoritas adalah tahap lebih rendah yang memakai aturan eksternal sebagai dasar."],
      2: ["罰の回避は、第一段階の罰と服従への志向です。", "Menghindari hukuman termasuk tahap pertama, orientasi hukuman dan kepatuhan."],
      3: ["多数意見を重視する判断は、周囲からよい人と思われたい段階に近いです。", "Mengikuti mayoritas dekat dengan tahap ingin dinilai baik oleh orang sekitar."],
      4: ["損得による判断は、報酬や交換を基準にする第二段階です。", "Menilai untung rugi termasuk tahap kedua yang berorientasi imbalan dan pertukaran."],
      5: ["人権、平等、正義などの普遍的倫理に従う判断が最も高い段階です。", "Menilai berdasarkan hak asasi, kesetaraan, dan keadilan universal adalah tahap tertinggi."],
    },
    point: ["発達は、罰、損得、他者評価、法秩序、社会契約、普遍的倫理の順に進みます。", "Urutannya bergerak dari hukuman, untung rugi, penilaian orang, hukum, kontrak sosial, hingga etika universal."],
  },
  "2023-033": {
    overview: [
      ["健康な乳児の体重は、生後初期に急速に増加します。", "Berat badan bayi sehat meningkat cepat pada bulan-bulan awal."],
      ["標準的には生後3〜4か月で出生時の約2倍になります。", "Secara umum, pada usia 3 sampai 4 bulan berat menjadi sekitar dua kali berat lahir."],
    ],
    choices: {
      1: ["生後3か月は、体重が出生時の約2倍になる時期として最も適切です。", "Usia 3 bulan paling sesuai sebagai waktu berat badan menjadi dua kali berat lahir."],
      2: ["生後6か月では、多くの乳児がすでに出生時の2倍を超えています。", "Pada usia 6 bulan, banyak bayi sudah melampaui dua kali berat lahir."],
      3: ["生後9か月は、2倍になる時期としては遅すぎます。", "Usia 9 bulan terlalu lambat untuk patokan dua kali berat lahir."],
      4: ["1歳頃の体重は、出生時の約3倍が目安です。", "Sekitar usia satu tahun, berat badan menjadi kira-kira tiga kali berat lahir."],
      5: ["2歳は出生時の2倍になる時期ではなく、乳児期後半より増加速度も緩やかです。", "Usia dua tahun bukan patokan dua kali berat lahir dan laju kenaikannya sudah lebih lambat."],
    },
    point: ["発育の目安は、生後3〜4か月で2倍、1歳で3倍です。", "Patokan pertumbuhan: usia 3 sampai 4 bulan dua kali, usia satu tahun tiga kali berat lahir."],
  },
  "2023-034": {
    overview: [
      ["二重過程モデルでは、悲嘆への対処を喪失志向と回復志向に分けます。", "Model proses ganda membagi coping duka menjadi orientasi kehilangan dan orientasi pemulihan."],
      ["喪失志向は、亡くなった人との関係や悲しみそのものに向き合う対処です。", "Orientasi kehilangan berfokus menghadapi hubungan dengan almarhum dan rasa sedih itu sendiri."],
    ],
    choices: {
      1: ["旧友との交流を深めることは、新しい生活を再構築する回復志向です。", "Mempererat hubungan dengan teman lama termasuk orientasi pemulihan kehidupan sosial."],
      2: ["悲しい気持ちを語ることは、喪失の痛みに向き合う喪失志向です。", "Menceritakan kesedihan berarti menghadapi rasa kehilangan sehingga termasuk orientasi kehilangan."],
      3: ["新しいサークルへの参加は、生活を再構築する回復志向です。", "Mengikuti klub baru adalah orientasi pemulihan untuk membangun kembali kehidupan."],
      4: ["ボランティア活動も、新たな役割を得る回復志向に当たります。", "Kegiatan sukarela termasuk orientasi pemulihan dengan memperoleh peran baru."],
      5: ["新しい生活への適応は、回復志向の中心的な対処です。", "Beradaptasi dengan kehidupan baru adalah coping utama orientasi pemulihan."],
    },
    point: ["悲嘆では喪失志向と回復志向の間を行き来することが自然な過程です。", "Dalam duka, bergerak bolak-balik antara orientasi kehilangan dan pemulihan adalah proses alami."],
  },
  "2023-035": {
    overview: [
      ["意味記憶は、言葉の意味、一般的な知識、概念に関する長期記憶です。", "Memori semantik adalah ingatan jangka panjang tentang arti kata, pengetahuan umum, dan konsep."],
      ["経験と学習の蓄積に支えられるため、他の認知機能より加齢の影響を受けにくいです。", "Karena ditopang pengalaman dan pembelajaran, memori ini relatif tahan terhadap penuaan."],
    ],
    choices: {
      1: ["エピソード記憶は個人的な出来事の記憶で、加齢によって低下しやすいです。", "Memori episodik menyimpan peristiwa pribadi dan lebih mudah menurun karena usia."],
      2: ["作業記憶は情報を一時保持して処理する機能で、加齢の影響を受けます。", "Working memory menyimpan dan mengolah informasi sementara serta dipengaruhi penuaan."],
      3: ["選択的注意は必要な刺激を選ぶ機能で、加齢により低下することがあります。", "Selective attention memilih rangsangan penting dan dapat menurun karena usia."],
      4: ["流動性知能は新しい問題を素早く処理する能力で、加齢の影響を受けやすいです。", "Fluid intelligence memproses masalah baru dengan cepat dan mudah dipengaruhi penuaan."],
      5: ["意味記憶は蓄積された知識に関係し、比較的維持されやすい機能です。", "Memori semantik berkaitan dengan pengetahuan yang terkumpul dan relatif terpelihara."],
    },
    point: ["加齢で保たれやすいのは結晶性知能と意味記憶、低下しやすいのは流動性知能や作業記憶です。", "Yang relatif terjaga adalah crystallized intelligence dan memori semantik; yang mudah menurun adalah fluid intelligence dan working memory."],
  },
  "2023-036": {
    overview: [
      ["加齢により糸球体濾過量と尿細管機能が低下し、腎機能は全体として低下します。", "Penuaan menurunkan filtrasi glomerulus dan fungsi tubulus sehingga fungsi ginjal secara umum menurun."],
      ["水分を再吸収して尿を濃くする能力も低下します。", "Kemampuan menyerap kembali air dan memekatkan urine juga menurun."],
    ],
    choices: {
      1: ["高齢者は免疫や排尿機能の低下により、尿路感染症を起こしやすくなります。", "Lansia lebih mudah mengalami infeksi saluran kemih karena imunitas dan fungsi berkemih menurun."],
      2: ["腎盂腎炎では発熱、腰背部痛、排尿痛などがみられ、頭痛が主症状ではありません。", "Pielonefritis menyebabkan demam, nyeri pinggang, dan nyeri berkemih; sakit kepala bukan gejala utama."],
      3: ["尿細管機能の低下により、尿の濃縮力が低下します。", "Penurunan fungsi tubulus menyebabkan kemampuan memekatkan urine menurun."],
      4: ["前立腺肥大症では尿勢低下、排尿困難、残尿感などが中心です。", "Pembesaran prostat terutama menyebabkan aliran urine lemah, sulit kencing, dan rasa tersisa."],
      5: ["腎排泄が遅くなるため、薬物が体外へ排出されるまでの時間は長くなります。", "Ekskresi ginjal melambat sehingga waktu pembuangan obat menjadi lebih panjang."],
    },
    point: ["高齢者では脱水と薬物蓄積に注意し、腎機能に応じた水分管理と服薬管理を行います。", "Pada lansia, perhatikan dehidrasi dan penumpukan obat serta kelola cairan dan obat sesuai fungsi ginjal."],
  },
  "2023-037": {
    overview: [
      ["変形性膝関節症は、関節軟骨の摩耗と変性によって痛みや変形が生じる疾患です。", "Osteoarthritis lutut adalah penyakit akibat aus dan degenerasi tulang rawan yang menimbulkan nyeri dan deformitas."],
      ["高齢者では男性より女性に多くみられます。", "Pada lansia, penyakit ini lebih sering terjadi pada perempuan daripada laki-laki."],
    ],
    choices: {
      1: ["日本人では外反型より、O脚となる内反型が多くみられます。", "Pada orang Jepang, deformitas varus berbentuk kaki O lebih sering daripada valgus."],
      2: ["変形性膝関節症の罹患率は女性のほうが男性より高いです。", "Angka kejadian osteoarthritis lutut lebih tinggi pada perempuan."],
      3: ["慢性期の冷却は血流を低下させるため、一般には保温が痛みの軽減に役立ちます。", "Pendinginan pada fase kronis menurunkan aliran darah; menghangatkan biasanya membantu nyeri."],
      4: ["正座は膝を深く曲げて負担を増やすため、椅子を使う生活が適しています。", "Seiza menekuk lutut dalam dan menambah beban sehingga penggunaan kursi lebih sesuai."],
      5: ["肥満では減量が重要で、階段昇降を積極的に勧めると膝への負担が増えます。", "Pada obesitas, penurunan berat penting; aktif naik tangga justru menambah beban lutut."],
    },
    point: ["体重管理、膝への負担軽減、筋力維持、生活様式の調整が重要です。", "Pengelolaan berat badan, pengurangan beban lutut, menjaga kekuatan otot, dan penyesuaian gaya hidup penting."],
  },
  "2023-038": {
    overview: [
      ["高齢者は体内水分量が少なく、口渇感も低下するため脱水になりやすいです。", "Lansia memiliki lebih sedikit cairan tubuh dan rasa haus menurun sehingga mudah dehidrasi."],
      ["脱水では体内の水分が減るため、短期間に体重が減少することがあります。", "Pada dehidrasi, berkurangnya cairan tubuh dapat menyebabkan penurunan berat badan dalam waktu singkat."],
    ],
    choices: {
      1: ["加齢で口渇中枢の感受性が低下し、若年者より喉の渇きを感じにくくなります。", "Sensitivitas pusat haus menurun sehingga lansia lebih sulit merasa haus."],
      2: ["筋肉量などが減少するため、高齢者の体内水分量は若年者より少ないです。", "Karena massa otot berkurang, cairan tubuh lansia lebih sedikit daripada orang muda."],
      3: ["脱水では循環血液量が減り、起立時に血圧が低下しやすくなります。", "Dehidrasi mengurangi volume darah sehingga tekanan darah mudah turun saat berdiri."],
      4: ["下痢や嘔吐は水分を失わせるため、脱水の代表的な原因です。", "Diare dan muntah menyebabkan kehilangan cairan dan merupakan penyebab umum dehidrasi."],
      5: ["水分喪失によって体重が減るため、体重変化は脱水の評価に使われます。", "Kehilangan cairan menurunkan berat sehingga perubahan berat digunakan menilai dehidrasi."],
    },
    point: ["口渇の訴えだけに頼らず、体重、尿量、皮膚・口腔の乾燥、血圧、意識を観察します。", "Jangan hanya mengandalkan rasa haus; amati berat badan, urine, kekeringan kulit dan mulut, tekanan darah, serta kesadaran."],
  },
  "2023-039": {
    overview: [
      ["2019年の認知症施策推進大綱は、共生と予防を両輪として施策を進めます。", "Rencana kebijakan demensia 2019 menjalankan hidup bersama dan pencegahan sebagai dua arah utama."],
      ["五つの柱の第一は、普及啓発・本人発信支援です。", "Pilar pertama dari lima pilar adalah edukasi publik dan dukungan agar orang dengan demensia menyampaikan suaranya."],
    ],
    choices: {
      1: ["市民後見人の体制整備は関連施策ですが、五つの柱の名称ではありません。", "Pengembangan sistem citizen guardian adalah kebijakan terkait, tetapi bukan nama lima pilar."],
      2: ["普及啓発・本人発信支援は、大綱に示された五つの柱の一つです。", "Edukasi dan dukungan penyampaian suara pengguna merupakan salah satu dari lima pilar."],
      3: ["若年性認知症支援ハンドブックの配布は具体的事業であり、柱の名称ではありません。", "Pembagian handbook demensia usia muda adalah kegiatan konkret, bukan nama pilar."],
      4: ["認知症初期集中支援チームは市町村の具体的支援策です。", "Tim dukungan intensif tahap awal demensia adalah kebijakan dukungan konkret pemerintah kota."],
      5: ["認知症カフェの全市町村普及は新オレンジプランで推進された具体策です。", "Penyebaran dementia cafe ke semua kota adalah langkah konkret New Orange Plan."],
    },
    point: ["五本柱には、普及啓発・本人発信支援、予防、医療・ケア・介護者支援などがあります。", "Lima pilar mencakup edukasi dan suara pengguna, pencegahan, layanan medis dan care, serta dukungan caregiver."],
  },
  "2023-040": {
    overview: [
      ["見当識は、現在の時間、場所、人物、自分の状況を理解する能力です。", "Orientasi adalah kemampuan memahami waktu, tempat, orang, dan situasi diri saat ini."],
      ["「今いるところはどこですか」という質問は、場所の見当識を確認します。", "Pertanyaan 'kita sekarang berada di mana' memeriksa orientasi tempat."],
    ],
    choices: {
      1: ["現在地を答える質問は、場所に関する見当識を評価します。", "Pertanyaan tentang lokasi saat ini menilai orientasi tempat."],
      2: ["100から7を引く課題は、注意力と計算能力を評価します。", "Mengurangi tujuh dari seratus menilai perhatian dan kemampuan berhitung."],
      3: ["覚えた言葉を後で答える課題は、遅延再生を評価します。", "Mengulang kata yang diingat sebelumnya menilai delayed recall."],
      4: ["図形模写は、視空間認知や構成能力を評価します。", "Menyalin gambar menilai kemampuan visuospasial dan konstruksi."],
      5: ["複数段階の指示に従う課題は、理解と遂行能力を評価します。", "Mengikuti instruksi beberapa tahap menilai pemahaman dan kemampuan melaksanakan perintah."],
    },
    point: ["見当識の質問では、年月日、曜日、季節、場所、人物などを確認します。", "Pertanyaan orientasi memeriksa tanggal, hari, musim, tempat, dan orang."],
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
