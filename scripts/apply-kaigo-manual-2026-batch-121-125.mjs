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
    <h4>${title}</h4>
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
  "2026-121": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("AさんはS状結腸ストーマがあり、便のにおいを気にしています。", "A memiliki stoma kolon sigmoid dan khawatir tentang bau feses."),
    sentence("便臭をやわらげる食品として、腸内環境を整えるヨーグルトが勧められます。", "Sebagai makanan yang membantu mengurangi bau feses, yogurt yang mendukung flora usus dapat dianjurkan."),
    sentence("たまねぎ、にら、アスパラガスなどはにおいを強くしやすい食品です。", "Bawang bombai, kucai, asparagus, dan sejenisnya cenderung memperkuat bau.")
  ])}
  ${choice("Pilihan 1", "Keju", "is-wrong", [
    sentence("チーズは便臭を軽減する食品として最も適切とはいえません。", "Keju bukan makanan yang paling tepat untuk mengurangi bau feses."),
    sentence("便臭対策ではヨーグルトが選びやすい食品です。", "Untuk mengatasi bau feses, yogurt lebih tepat dipilih.")
  ])}
  ${choice("Pilihan 2", "Bawang bombai", "is-wrong", [
    sentence("たまねぎはにおいの強い食品で、便やガスのにおいを強くすることがあります。", "Bawang bombai adalah makanan berbau kuat dan dapat memperkuat bau feses atau gas."),
    sentence("温泉に行く前の便臭対策としては適切ではありません。", "Ini tidak tepat sebagai langkah mengurangi bau sebelum pergi ke onsen.")
  ])}
  ${choice("Pilihan 3", "Yogurt", "is-correct", [
    sentence("ヨーグルトは腸内環境を整え、便臭の軽減に役立つことがあります。", "Yogurt dapat membantu memperbaiki lingkungan usus dan mengurangi bau feses."),
    sentence("Aさんに勧める食品として最も適切です。", "Ini paling tepat sebagai makanan yang dianjurkan untuk A.")
  ])}
  ${choice("Pilihan 4", "Kucai", "is-wrong", [
    sentence("にらはにおいが強く、便臭やガス臭を強めることがあります。", "Kucai berbau kuat dan dapat memperkuat bau feses atau gas."),
    sentence("便のにおいが気になるAさんには勧めにくい食品です。", "Ini kurang tepat dianjurkan untuk A yang khawatir bau feses.")
  ])}
  ${choice("Pilihan 5", "Asparagus", "is-wrong", [
    sentence("アスパラガスもにおいに影響することがある食品です。", "Asparagus juga dapat memengaruhi bau."),
    sentence("便臭を軽減する目的ではヨーグルトが適切です。", "Untuk tujuan mengurangi bau feses, yogurt lebih tepat.")
  ])}
  `),

  "2026-122": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("この地域では、知的障害やストーマ管理が必要な人の災害時対応、個別避難計画の遅れが地域課題になっています。", "Di wilayah ini, respons bencana untuk orang dengan disabilitas intelektual dan kebutuhan pengelolaan stoma serta keterlambatan rencana evakuasi individual menjadi masalah komunitas."),
    sentence("障害福祉の地域課題を関係者で協議する場として、協議会があります。", "Sebagai forum untuk membahas masalah komunitas dalam kesejahteraan disabilitas bersama para pihak terkait, ada 協議会."),
    sentence("個別の苦情処理や介護保険の審査とは異なります。", "Ini berbeda dari penanganan keluhan individual atau pemeriksaan asuransi perawatan.")
  ])}
  ${choice("Pilihan 1", "協議会", "is-correct", [
    sentence("協議会は、障害者の地域生活を支えるために関係機関が課題を共有し協議する場です。", "協議会 adalah forum tempat lembaga terkait berbagi dan membahas masalah untuk mendukung kehidupan komunitas penyandang disabilitas."),
    sentence("地域課題である個別避難計画の遅れを検討する場として最も適切です。", "Ini paling tepat untuk membahas masalah komunitas berupa keterlambatan rencana evakuasi individual.")
  ])}
  ${choice("Pilihan 2", "Komite penyelesaian operasional yang tepat", "is-wrong", [
    sentence("運営適正化委員会は、福祉サービスに関する苦情解決などを扱います。", "運営適正化委員会 menangani penyelesaian keluhan terkait layanan kesejahteraan."),
    sentence("地域の障害福祉課題を協議する中心の場ではありません。", "Ini bukan forum utama untuk membahas masalah komunitas disabilitas.")
  ])}
  ${choice("Pilihan 3", "Komite pemeriksaan asuransi perawatan", "is-wrong", [
    sentence("介護保険審査会は、介護保険に関する不服申立てなどを扱います。", "介護保険審査会 menangani keberatan terkait asuransi perawatan."),
    sentence("障害者の地域課題の検討には適していません。", "Ini tidak cocok untuk membahas masalah komunitas penyandang disabilitas.")
  ])}
  ${choice("Pilihan 4", "Komite kebijakan disabilitas", "is-wrong", [
    sentence("障害者政策委員会は国の障害者政策に関する審議などを行う場です。", "Komite kebijakan disabilitas membahas kebijakan disabilitas tingkat nasional."),
    sentence("地域の具体的な個別避難計画の課題を扱う場としては協議会が適切です。", "Untuk masalah konkret rencana evakuasi individual di daerah, 協議会 lebih tepat.")
  ])}
  ${choice("Pilihan 5", "Komite rehabilitasi perlindungan daerah", "is-wrong", [
    sentence("地方更生保護委員会は更生保護に関する機関です。", "地方更生保護委員会 adalah lembaga terkait rehabilitasi/probasi."),
    sentence("障害福祉の地域課題とは関係しません。", "Tidak berkaitan dengan masalah komunitas kesejahteraan disabilitas.")
  ])}
  `),

  "2026-123": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("C介護主任は、B介護福祉職に答えを一方的に教えるのではなく、問いかけを通して振り返りを促しました。", "C tidak mengajari B secara satu arah, tetapi melalui pertanyaan mendorong B melakukan refleksi."),
    sentence("B介護福祉職は、自分の焦りや口調に気づき、行動を変えることができました。", "B menyadari rasa terburu-buru dan cara bicaranya sendiri lalu bisa mengubah tindakan."),
    sentence("このように相手の気づきや成長を引き出す手法はコーチングです。", "Metode yang menarik kesadaran dan perkembangan orang seperti ini adalah coaching.")
  ])}
  ${choice("Pilihan 1", "Consultation", "is-wrong", [
    sentence("コンサルテーションは、専門的な助言を受けて課題解決を図る関わりです。", "Consultation adalah hubungan untuk menyelesaikan masalah dengan menerima nasihat profesional."),
    sentence("今回の中心は、問いかけによる自己理解の促進です。", "Fokus kasus ini adalah mendorong pemahaman diri melalui pertanyaan.")
  ])}
  ${choice("Pilihan 2", "Coaching", "is-correct", [
    sentence("コーチングは、問いかけなどを通して相手の気づきや行動変容を促します。", "Coaching mendorong kesadaran dan perubahan perilaku melalui pertanyaan dan cara sejenis."),
    sentence("C介護主任の対応に最も合っています。", "Ini paling sesuai dengan respons C.")
  ])}
  ${choice("Pilihan 3", "Followership", "is-wrong", [
    sentence("フォロワーシップは、チームの一員としてリーダーを支え主体的に行動する姿勢です。", "Followership adalah sikap sebagai anggota tim yang mendukung pemimpin dan bertindak aktif."),
    sentence("今回のC主任の問いかけの手法ではありません。", "Ini bukan metode pertanyaan yang dipakai C.")
  ])}
  ${choice("Pilihan 4", "Teaching", "is-wrong", [
    sentence("ティーチングは、知識や方法を教える関わりです。", "Teaching adalah hubungan mengajarkan pengetahuan atau metode."),
    sentence("C主任は一方的に教えるのではなく、Bさんの振り返りを促しました。", "C tidak mengajar sepihak, tetapi mendorong refleksi B.")
  ])}
  ${choice("Pilihan 5", "Membership", "is-wrong", [
    sentence("メンバーシップは、チームの一員として役割を果たす姿勢です。", "Membership adalah sikap menjalankan peran sebagai anggota tim."),
    sentence("今回の支援手法を表す言葉ではありません。", "Ini bukan istilah untuk metode dukungan pada kasus ini.")
  ])}
  `),

  "2026-124": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは右片麻痺があり、車いす上で右肩が下がり、上半身が右へ傾きます。", "A memiliki hemiplegia kanan; saat di kursi roda bahu kanan turun dan tubuh bagian atas miring ke kanan."),
    sentence("良肢位を保つには、麻痺側の右上肢を支えて、肩の下がりや体幹の傾きを防ぎます。", "Untuk mempertahankan posisi baik, lengan kanan sisi lumpuh perlu disangga agar bahu tidak turun dan tubuh tidak miring."),
    sentence("そのため、右上肢と右アームサポートの間にクッションを入れるのが適切です。", "Karena itu, bantal diletakkan di antara lengan kanan dan arm support kanan.")
  ])}
  ${choice("Pilihan 1", "Antara punggung dan back support", "is-wrong", [
    sentence("背中とバックサポートの間に入れるだけでは、右上肢の支持や右肩の下がりを十分に防げません。", "Meletakkan di antara punggung dan back support saja tidak cukup menyangga lengan kanan atau mencegah bahu kanan turun.")
  ])}
  ${choice("Pilihan 2", "Antara paha kiri dan dudukan", "is-wrong", [
    sentence("左大腿部を支える位置は、右肩が下がる問題への直接的な対応ではありません。", "Menyangga paha kiri bukan respons langsung terhadap masalah bahu kanan yang turun.")
  ])}
  ${choice("Pilihan 3", "Antara kedua tungkai bawah dan leg support", "is-wrong", [
    sentence("両下腿とレッグサポートの間は、下肢の支持に関係します。", "Antara kedua tungkai bawah dan leg support berkaitan dengan dukungan tungkai."),
    sentence("右上肢や右肩の位置調整にはつながりにくいです。", "Ini kurang berkaitan dengan pengaturan posisi lengan atau bahu kanan.")
  ])}
  ${choice("Pilihan 4", "Antara paha kanan dan paha kiri", "is-wrong", [
    sentence("両大腿部の間に入れることは、膝や下肢の位置調整に近い対応です。", "Meletakkan di antara kedua paha lebih dekat dengan pengaturan lutut atau tungkai."),
    sentence("右肩の下がりを支える位置ではありません。", "Ini bukan posisi untuk menyangga bahu kanan yang turun.")
  ])}
  ${choice("Pilihan 5", "Antara lengan kanan dan arm support kanan", "is-correct", [
    sentence("麻痺側の右上肢をクッションで支えると、右肩の下がりや体幹の傾きを防ぎやすくなります。", "Menyangga lengan kanan sisi lumpuh dengan bantal membantu mencegah bahu kanan turun dan tubuh miring."),
    sentence("良肢位保持のために最も適切な位置です。", "Ini posisi paling tepat untuk mempertahankan postur baik.")
  ])}
  `),

  "2026-125": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("妻は、夫の障害について情報交換や勉強ができる場所を求めています。", "Istri mencari tempat untuk bertukar informasi dan belajar tentang disabilitas suaminya."),
    sentence("同じような立場の家族が集まり、情報交換や支え合いを行う社会資源は家族会です。", "Sumber sosial tempat keluarga dengan situasi serupa berkumpul untuk bertukar informasi dan saling mendukung adalah family association atau 家族会."),
    sentence("不安を抱える家族には、専門職だけでなく同じ立場の人とのつながりも支えになります。", "Bagi keluarga yang cemas, hubungan dengan orang yang berada pada posisi serupa juga bisa menjadi dukungan, selain dukungan profesional.")
  ])}
  ${choice("Pilihan 1", "Kantor kesejahteraan", "is-wrong", [
    sentence("福祉事務所は生活保護など福祉行政の相談窓口です。", "Kantor kesejahteraan adalah loket konsultasi administrasi kesejahteraan seperti bantuan hidup."),
    sentence("障害について家族同士で情報交換する場としては家族会が適切です。", "Untuk bertukar informasi antar keluarga tentang disabilitas, family association lebih tepat.")
  ])}
  ${choice("Pilihan 2", "Hello Work", "is-wrong", [
    sentence("公共職業安定所は就労や雇用に関する機関です。", "Hello Work adalah lembaga terkait pekerjaan dan ketenagakerjaan."),
    sentence("妻の希望である情報交換や勉強の場とは合いません。", "Ini tidak sesuai dengan harapan istri untuk bertukar informasi dan belajar.")
  ])}
  ${choice("Pilihan 3", "Family association", "is-correct", [
    sentence("家族会では、同じような障害のある人を支える家族が情報交換や学習を行えます。", "Dalam family association, keluarga yang mendukung orang dengan disabilitas serupa dapat bertukar informasi dan belajar."),
    sentence("妻に紹介する社会資源として最も適切です。", "Ini sumber sosial yang paling tepat untuk diperkenalkan kepada istri.")
  ])}
  ${choice("Pilihan 4", "Pusat dukungan komprehensif komunitas", "is-wrong", [
    sentence("地域包括支援センターは主に高齢者の総合相談や支援を担います。", "Pusat dukungan komprehensif komunitas terutama menangani konsultasi dan dukungan lansia."),
    sentence("今回の障害に関する家族の情報交換の場としては家族会が適切です。", "Untuk tempat keluarga bertukar informasi tentang disabilitas pada kasus ini, family association lebih tepat.")
  ])}
  ${choice("Pilihan 5", "Pusat pekerjaan disabilitas daerah", "is-wrong", [
    sentence("地域障害者職業センターは、障害者の職業リハビリテーションや就労支援に関する機関です。", "Pusat pekerjaan disabilitas daerah berkaitan dengan rehabilitasi vokasional dan dukungan kerja penyandang disabilitas."),
    sentence("妻の相談内容は就労ではなく、障害についての情報交換と学習です。", "Isi konsultasi istri bukan pekerjaan, tetapi pertukaran informasi dan belajar tentang disabilitas.")
  ])}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated += 1;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2026 explanations.`);
