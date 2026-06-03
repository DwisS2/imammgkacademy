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
  "2026-111": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("再アセスメントでは、現在起きている問題に直接関係する情報を重視します。", "Dalam re-assessment, informasi yang langsung berkaitan dengan masalah saat ini harus diutamakan."),
    sentence("Aさんは、デイサービスでBさんから何度も注意されることがつらく、利用を拒否しました。", "A menolak day service karena merasa sedih terus ditegur oleh B saat kegiatan kuis."),
    sentence("そのため、デイサービスでの様子を確認することが最も重要です。", "Karena itu, kondisi A selama di day service adalah informasi paling penting.")
  ])}
  ${choice("Pilihan 1", "Cara menghabiskan hari saat tidak memakai day service", "is-wrong", [
    sentence("利用しない日の過ごし方も生活理解には役立ちます。", "Cara menghabiskan hari tanpa day service memang bisa membantu memahami kehidupan A."),
    sentence("しかし今回の拒否理由はデイサービス内での出来事にあります。", "Namun alasan penolakan kali ini berada pada kejadian di dalam day service.")
  ])}
  ${choice("Pilihan 2", "Kondisi A saat di day service", "is-correct", [
    sentence("Aさんの拒否は、デイサービスでの人間関係や活動中の体験が原因になっています。", "Penolakan A disebabkan oleh hubungan interpersonal dan pengalaman selama kegiatan di day service."),
    sentence("再アセスメントで最も重視すべき情報です。", "Ini informasi yang paling perlu diprioritaskan dalam re-assessment.")
  ])}
  ${choice("Pilihan 3", "Pendapat anak tentang kelanjutan day service", "is-wrong", [
    sentence("娘の意見も参考になりますが、まず本人の状況とデイサービスでの事実を把握します。", "Pendapat anak bisa menjadi referensi, tetapi pertama perlu memahami kondisi A dan fakta di day service."),
    sentence("本人の体験を中心に考える必要があります。", "Pengalaman orangnya sendiri harus menjadi pusat.")
  ])}
  ${choice("Pilihan 4", "Kesan care worker yang menjemput", "is-wrong", [
    sentence("迎えを担当した介護福祉職の印象だけでは、客観的な再アセスメントとして不十分です。", "Kesan care worker penjemput saja tidak cukup untuk re-assessment yang objektif."),
    sentence("デイサービス全体での様子を確認する必要があります。", "Perlu memeriksa keadaan A secara keseluruhan di day service.")
  ])}
  ${choice("Pilihan 5", "Keinginan memakai layanan selain day service", "is-wrong", [
    sentence("問題はすぐに別サービスへ変えることではありません。", "Masalahnya bukan langsung mengganti ke layanan lain."),
    sentence("まず、Aさんが今のデイサービスで何に困っているかを把握します。", "Pertama pahami apa yang membuat A kesulitan di day service saat ini.")
  ])}
  `),

  "2026-112": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは日中活動を休むようになり、自信をなくしている様子でした。", "A mulai absen dari aktivitas siang dan tampak kehilangan percaya diri."),
    sentence("状態を理解するには、なぜ自信をなくしたのかを把握する必要があります。", "Untuk memahami kondisinya, perlu mengetahui mengapa ia kehilangan percaya diri."),
    sentence("居室が散らかったことと友人に笑われたことが、休みにつながった可能性があります。", "Kamar yang berantakan dan ditertawakan teman kemungkinan berkaitan dengan absennya A.")
  ])}
  ${choice("Pilihan 1", "Komposisi keluarga kakak A", "is-wrong", [
    sentence("姉の家族構成は背景情報にはなります。", "Komposisi keluarga kakak bisa menjadi informasi latar."),
    sentence("しかし日中活動を休むようになった直接の理解には結びつきにくいです。", "Namun ini sulit langsung menjelaskan mengapa A mulai absen dari aktivitas siang.")
  ])}
  ${choice("Pilihan 2", "Waktu teman kamar sebelah datang", "is-wrong", [
    sentence("友人が来た時間だけでは、Aさんの気持ちや休む理由は十分にわかりません。", "Waktu teman datang saja tidak cukup menjelaskan perasaan A atau alasan absen."),
    sentence("重要なのは、Aさんが何に傷つき自信をなくしたかです。", "Yang penting adalah apa yang membuat A terluka dan kehilangan percaya diri.")
  ])}
  ${choice("Pilihan 3", "Alasan A kehilangan percaya diri", "is-correct", [
    sentence("Aさんは『前はきれいにできていたのに』と話し、自信をなくしています。", "A berkata 'dulu saya bisa merapikan', menunjukkan kehilangan percaya diri."),
    sentence("日中活動を休むようになった状態を理解するために最も必要な情報です。", "Ini informasi paling dibutuhkan untuk memahami mengapa ia mulai absen dari aktivitas siang.")
  ])}
  ${choice("Pilihan 4", "Perasaan life support worker saat mengunjungi kamar", "is-wrong", [
    sentence("支援員の心情ではなく、Aさん本人の状態や理由を把握することが重要です。", "Yang penting bukan perasaan petugas, tetapi kondisi dan alasan A sendiri.")
  ])}
  ${choice("Pilihan 5", "Alasan A bermain dengan teman kamar sebelah", "is-wrong", [
    sentence("友人と遊ぶ理由よりも、遊びに来た友人に笑われたことでAさんがどう感じたかが重要です。", "Lebih penting bagaimana perasaan A setelah ditertawakan teman daripada alasan mereka bermain.")
  ])}
  `),

  "2026-113": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("短期目標は、現在の生活課題に対応し、具体的で達成可能な内容にします。", "Tujuan jangka pendek harus menjawab masalah kehidupan saat ini, konkret, dan dapat dicapai."),
    sentence("Aさんの課題は、グッズや衣服が増えて自室が散乱し、自信をなくしていることです。", "Masalah A adalah barang koleksi dan pakaian bertambah, kamar berantakan, lalu ia kehilangan percaya diri."),
    sentence("そのため、自室を整理整頓することが見直された短期目標として適切です。", "Karena itu, merapikan kamar sendiri adalah tujuan jangka pendek yang tepat.")
  ])}
  ${choice("Pilihan 1", "Mengubah hobi", "is-wrong", [
    sentence("趣味を変更することは、本人の楽しみや個性を否定する可能性があります。", "Mengubah hobi dapat menyangkal kesenangan dan keunikan A."),
    sentence("課題は趣味そのものではなく、物の整理です。", "Masalahnya bukan hobinya, tetapi pengaturan barang.")
  ])}
  ${choice("Pilihan 2", "Mempertahankan kondisi kamar saat ini", "is-wrong", [
    sentence("現在の自室は散乱しており、Aさんが自信をなくす原因になっています。", "Kamar saat ini berantakan dan menjadi penyebab A kehilangan percaya diri."),
    sentence("その状態を維持することは目標として不適切です。", "Mempertahankan kondisi itu tidak tepat sebagai tujuan.")
  ])}
  ${choice("Pilihan 3", "Memindahkan pakaian ke sudut kamar", "is-wrong", [
    sentence("衣服を隅に寄せるだけでは整理整頓とはいえません。", "Memindahkan pakaian ke sudut saja belum berarti merapikan."),
    sentence("生活課題の解決として不十分です。", "Ini tidak cukup untuk menyelesaikan masalah kehidupan.")
  ])}
  ${choice("Pilihan 4", "Mengubah tempat aktivitas siang", "is-wrong", [
    sentence("日中活動の事業所を変更する前に、休む原因となった自室の整理課題に対応します。", "Sebelum mengubah tempat aktivitas siang, tangani masalah merapikan kamar yang menjadi penyebab absen."),
    sentence("直接の課題から離れています。", "Ini menjauh dari masalah langsung.")
  ])}
  ${choice("Pilihan 5", "Merapikan kamar sendiri", "is-correct", [
    sentence("自室を整理整頓することは、Aさんの現在の生活課題に直接対応しています。", "Merapikan kamar sendiri langsung menjawab masalah kehidupan A saat ini."),
    sentence("短期目標として具体的で適切です。", "Ini konkret dan tepat sebagai tujuan jangka pendek.")
  ])}
  `),

  "2026-114": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("レビー小体型認知症では、パーキンソン症状がみられることがあります。", "Pada demensia Lewy body dapat muncul gejala parkinsonisme."),
    sentence("手足の震え、小刻み歩行、顔のこわばりは、ドーパミンの低下と関係します。", "Tremor, langkah kecil, dan wajah kaku berkaitan dengan penurunan dopamin."),
    sentence("ドーパミンは運動調整に関わる神経伝達物質です。", "Dopamin adalah neurotransmiter yang berkaitan dengan pengaturan gerak.")
  ])}
  ${choice("Pilihan 1", "Melatonin", "is-wrong", [
    sentence("メラトニンは睡眠リズムに関係するホルモンです。", "Melatonin adalah hormon yang berkaitan dengan ritme tidur."),
    sentence("手足の震えの中心物質ではありません。", "Ini bukan zat utama terkait tremor tangan dan kaki.")
  ])}
  ${choice("Pilihan 2", "Dopamin", "is-correct", [
    sentence("ドーパミンの低下は、震えや小刻み歩行などのパーキンソン症状と関係します。", "Penurunan dopamin berkaitan dengan gejala parkinsonisme seperti tremor dan langkah kecil."),
    sentence("Aさんの症状に最も合います。", "Ini paling sesuai dengan gejala A.")
  ])}
  ${choice("Pilihan 3", "Adrenalin", "is-wrong", [
    sentence("アドレナリンは交感神経系の反応に関係します。", "Adrenalin berkaitan dengan respons sistem saraf simpatis."),
    sentence("パーキンソン症状の中心ではありません。", "Ini bukan pusat gejala parkinsonisme.")
  ])}
  ${choice("Pilihan 4", "Kortisol", "is-wrong", [
    sentence("コルチゾールはストレス反応などに関係するホルモンです。", "Kortisol adalah hormon yang berkaitan dengan respons stres."),
    sentence("手足の震えの原因物質としては適切ではありません。", "Ini tidak tepat sebagai zat penyebab tremor tangan dan kaki.")
  ])}
  ${choice("Pilihan 5", "Glukagon", "is-wrong", [
    sentence("グルカゴンは血糖を上げるホルモンです。", "Glukagon adalah hormon yang menaikkan gula darah."),
    sentence("運動症状とは直接関係しません。", "Ini tidak berkaitan langsung dengan gejala motorik.")
  ])}
  `),

  "2026-115": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんはレビー小体型認知症で、カーテンの花柄が動いて怖いと話しています。", "A memiliki demensia Lewy body dan mengatakan motif bunga tirai terlihat bergerak dan menakutkan."),
    sentence("レビー小体型認知症では幻視や視覚認知の影響を受けやすいことがあります。", "Pada demensia Lewy body, halusinasi visual dan pengaruh persepsi visual mudah terjadi."),
    sentence("視覚的刺激を減らすため、カーテンを無地にする助言が適切です。", "Untuk mengurangi rangsangan visual, mengganti tirai menjadi polos adalah saran yang tepat.")
  ])}
  ${choice("Pilihan 1", "Mengganti tirai kamar menjadi polos", "is-correct", [
    sentence("花柄が動いて見えることが不安の原因になっています。", "Motif bunga yang terlihat bergerak menjadi penyebab kecemasan."),
    sentence("無地のカーテンにすることで視覚的刺激を減らせます。", "Tirai polos dapat mengurangi rangsangan visual.")
  ])}
  ${choice("Pilihan 2", "Melakukan olahraga yang sama setiap hari pada jam tetap", "is-wrong", [
    sentence("症状に変動があるため、毎日同じ時間に同じ運動を強いるのは適切ではありません。", "Karena gejala berubah-ubah, memaksakan olahraga yang sama pada waktu sama setiap hari tidak tepat."),
    sentence("その日の状態に合わせる必要があります。", "Aktivitas perlu disesuaikan dengan kondisi hari itu.")
  ])}
  ${choice("Pilihan 3", "Mengurangi kesempatan keluar rumah untuk mencegah jatuh", "is-wrong", [
    sentence("外出機会を減らすだけでは、Aさんの楽しみや生活の質を下げる可能性があります。", "Hanya mengurangi kesempatan keluar dapat menurunkan kesenangan dan kualitas hidup A."),
    sentence("安全に配慮しながら活動を維持する支援が大切です。", "Yang penting adalah mempertahankan aktivitas sambil menjaga keselamatan.")
  ])}
  ${choice("Pilihan 4", "Memakai pencahayaan langsung agar kamar terang pada malam hari", "is-wrong", [
    sentence("直接照明はまぶしさや影を作り、混乱や不安につながることがあります。", "Pencahayaan langsung dapat menimbulkan silau atau bayangan dan menyebabkan bingung/cemas."),
    sentence("夜間は安全を保ちつつ刺激の少ない照明が望ましいです。", "Pada malam hari, pencahayaan yang aman tetapi minim rangsangan lebih baik.")
  ])}
  ${choice("Pilihan 5", "Memakai pakaian berkancing agar mudah dilepas-pakai", "is-wrong", [
    sentence("ボタン止めは、手の震えや動作のしにくさがある人にはかえって難しいことがあります。", "Kancing justru bisa sulit bagi orang dengan tremor atau kesulitan gerak."),
    sentence("着脱しやすさを考えるなら、面ファスナーなどを検討します。", "Jika memikirkan kemudahan berpakaian, velcro dan sejenisnya lebih bisa dipertimbangkan.")
  ])}
  `),

  "2026-116": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは自宅で息子と暮らしながら、ほかの人とも交流したいと話しています。", "A ingin tetap tinggal di rumah bersama anaknya sambil berinteraksi dengan orang lain."),
    sentence("息子は泊まりの出張もあり、リハビリ以外のサービスも使ってほしいと考えています。", "Anaknya akan ada perjalanan dinas menginap dan ingin A memakai layanan selain rehabilitasi."),
    sentence("通い、訪問、泊まりを組み合わせられる介護予防小規模多機能型居宅介護が適切です。", "介護予防小規模多機能型居宅介護 tepat karena dapat menggabungkan layanan datang ke tempat, kunjungan rumah, dan menginap.")
  ])}
  ${choice("Pilihan 1", "介護予防認知症対応型共同生活介護", "is-wrong", [
    sentence("グループホームは入居型サービスです。", "Group home adalah layanan tinggal di fasilitas."),
    sentence("Aさんは自宅で息子と暮らしたいと希望しています。", "A ingin tetap tinggal di rumah bersama anaknya.")
  ])}
  ${choice("Pilihan 2", "日常生活自立支援事業", "is-wrong", [
    sentence("日常生活自立支援事業は、福祉サービス利用援助や金銭管理などを支援します。", "日常生活自立支援事業 membantu penggunaan layanan kesejahteraan dan pengelolaan uang."),
    sentence("交流や泊まりを含む介護サービスの希望には合いません。", "Ini tidak sesuai dengan kebutuhan layanan perawatan yang mencakup interaksi dan menginap.")
  ])}
  ${choice("Pilihan 3", "訪問介護", "is-wrong", [
    sentence("訪問介護は自宅での支援にはなります。", "Home help dapat mendukung di rumah."),
    sentence("しかし交流や泊まりのニーズをまとめて満たすには不十分です。", "Namun tidak cukup untuk sekaligus memenuhi kebutuhan interaksi dan menginap.")
  ])}
  ${choice("Pilihan 4", "介護予防小規模多機能型居宅介護", "is-correct", [
    sentence("介護予防小規模多機能型居宅介護は、通いを中心に訪問や泊まりを組み合わせられます。", "Layanan ini berpusat pada day service dan dapat dikombinasikan dengan kunjungan rumah serta menginap."),
    sentence("Aさんと息子の希望に最も合います。", "Ini paling sesuai dengan harapan A dan anaknya.")
  ])}
  ${choice("Pilihan 5", "介護予防・生活支援サービス事業の通所型サービス", "is-wrong", [
    sentence("通所型サービスは交流には役立ちます。", "Layanan tipe day service membantu interaksi."),
    sentence("しかし泊まりや訪問を組み合わせるニーズには対応しにくいです。", "Namun sulit memenuhi kebutuhan menggabungkan menginap dan kunjungan.")
  ])}
  `),

  "2026-117": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは今は駐車場収入を管理できていますが、今後管理できなくなることを不安に思っています。", "A saat ini masih bisa mengelola pendapatan parkir, tetapi khawatir nantinya tidak bisa mengelolanya."),
    sentence("認知症の進行に備えて財産管理を支援する制度として、成年後見制度があります。", "Untuk mempersiapkan penurunan akibat demensia dan membantu pengelolaan harta, ada sistem guardianship dewasa."),
    sentence("財産管理や契約に関する支援が必要な場面です。", "Ini situasi yang membutuhkan dukungan pengelolaan harta dan kontrak.")
  ])}
  ${choice("Pilihan 1", "成年後見制度", "is-correct", [
    sentence("成年後見制度は、判断能力が不十分な人の財産管理や契約を支援する制度です。", "Sistem guardianship dewasa membantu pengelolaan harta dan kontrak bagi orang dengan kemampuan menilai yang tidak memadai."),
    sentence("駐車場収入の管理への不安に対する提案として適切です。", "Ini tepat sebagai usulan untuk kekhawatiran pengelolaan pendapatan parkir.")
  ])}
  ${choice("Pilihan 2", "生活保護制度", "is-wrong", [
    sentence("生活保護は最低限度の生活を保障する制度です。", "Bantuan hidup adalah sistem untuk menjamin kehidupan minimum."),
    sentence("Aさんには駐車場収入があり、今回の課題は財産管理です。", "A memiliki pendapatan parkir, dan masalahnya adalah pengelolaan harta.")
  ])}
  ${choice("Pilihan 3", "老齢年金制度", "is-wrong", [
    sentence("老齢年金は高齢期の所得保障制度です。", "Pensiun lansia adalah sistem jaminan pendapatan pada usia tua."),
    sentence("駐車場収入の管理を支援する制度ではありません。", "Ini bukan sistem untuk membantu mengelola pendapatan parkir.")
  ])}
  ${choice("Pilihan 4", "継続雇用制度", "is-wrong", [
    sentence("継続雇用制度は高年齢者の雇用継続に関する制度です。", "Sistem lanjut kerja berkaitan dengan kelanjutan pekerjaan bagi lansia."),
    sentence("認知症による財産管理の不安とは関係しません。", "Tidak berkaitan dengan kekhawatiran pengelolaan harta akibat demensia.")
  ])}
  ${choice("Pilihan 5", "後期高齢者医療制度", "is-wrong", [
    sentence("後期高齢者医療制度は医療保険の制度です。", "Sistem medis lansia tahap akhir adalah sistem asuransi kesehatan."),
    sentence("財産管理を支援する制度ではありません。", "Ini bukan sistem untuk mendukung pengelolaan harta.")
  ])}
  `),

  "2026-118": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("認知症高齢者の日常生活自立度ランクⅢaは、日中を中心に介護を必要とする状態です。", "Rank IIIa pada skala kemandirian harian lansia dengan demensia adalah kondisi yang membutuhkan perawatan terutama pada siang hari."),
    sentence("意思疎通の困難さや問題となる行動が日中を中心にみられます。", "Kesulitan komunikasi dan perilaku yang menjadi masalah terutama muncul pada siang hari."),
    sentence("常時介護が必要なランクⅣとは区別します。", "Bedakan dari rank IV yang membutuhkan perawatan terus-menerus.")
  ])}
  ${choice("Pilihan 1", "Kehidupan sehari-hari mandiri", "is-wrong", [
    sentence("日常生活が自立している状態はランクⅠに近い内容です。", "Kehidupan mandiri lebih dekat dengan rank I."),
    sentence("ランクⅢaでは介護が必要です。", "Pada rank IIIa, perawatan dibutuhkan.")
  ])}
  ${choice("Pilihan 2", "Mandiri jika ada pengawasan", "is-wrong", [
    sentence("見守りがあれば自立できる状態はランクⅡに近い内容です。", "Mandiri dengan pengawasan lebih dekat dengan rank II."),
    sentence("ランクⅢaはそれより介護の必要性が高いです。", "Rank IIIa memiliki kebutuhan perawatan lebih tinggi.")
  ])}
  ${choice("Pilihan 3", "Kesulitan komunikasi terutama siang hari dan membutuhkan perawatan", "is-correct", [
    sentence("ランクⅢaは、日中を中心に意思疎通の困難さなどがあり、介護を必要とする状態です。", "Rank IIIa adalah kondisi dengan kesulitan komunikasi terutama siang hari dan membutuhkan perawatan."),
    sentence("この説明が最も適切です。", "Penjelasan ini paling tepat.")
  ])}
  ${choice("Pilihan 4", "Kesulitan komunikasi sering dan selalu membutuhkan perawatan", "is-wrong", [
    sentence("常に介護を必要とする状態はランクⅣに近い内容です。", "Selalu membutuhkan perawatan lebih dekat dengan rank IV."),
    sentence("Ⅲaの説明ではありません。", "Ini bukan penjelasan IIIa.")
  ])}
  ${choice("Pilihan 5", "Membutuhkan perawatan medis spesialis", "is-wrong", [
    sentence("専門医療の導入が必要な状態はランクMに関係します。", "Kondisi yang membutuhkan intervensi medis spesialis berkaitan dengan rank M."),
    sentence("ランクⅢaとは異なります。", "Ini berbeda dari rank IIIa.")
  ])}
  `),

  "2026-119": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("パーソン・センタード・ケアは、認知症の人を一人の人として尊重するケアです。", "Person-centered care adalah perawatan yang menghormati orang dengan demensia sebagai seorang individu."),
    sentence("病気や症状だけでなく、その人の生活歴、価値観、好み、その人らしさを大切にします。", "Bukan hanya penyakit atau gejala, tetapi riwayat hidup, nilai, preferensi, dan keunikan orang tersebut dihargai."),
    sentence("介護計画の見直しでは、Aさんらしさを支える方向性が適切です。", "Dalam meninjau care plan, arah yang tepat adalah mendukung keunikan A.")
  ])}
  ${choice("Pilihan 1", "Membuat manual berdasarkan kesamaan orang dengan demensia", "is-wrong", [
    sentence("共通点だけに着目すると、個別性が失われます。", "Jika hanya fokus pada kesamaan, individualitas akan hilang."),
    sentence("パーソン・センタード・ケアはその人らしさを重視します。", "Person-centered care menekankan keunikan orang tersebut.")
  ])}
  ${choice("Pilihan 2", "Mengobati demensia", "is-wrong", [
    sentence("認知症の治療は医療職の役割です。", "Pengobatan demensia adalah peran tenaga medis."),
    sentence("介護計画の方向性としては、その人の生活を支えることが中心です。", "Sebagai arah care plan, pusatnya adalah mendukung kehidupan orang tersebut.")
  ])}
  ${choice("Pilihan 3", "Mendukung keunikan orang dengan demensia", "is-correct", [
    sentence("その人らしさを支えることは、パーソン・センタード・ケアの中心です。", "Mendukung keunikan orang adalah inti person-centered care."),
    sentence("Aさんの介護計画を見直す方向性として最も適切です。", "Ini paling tepat sebagai arah peninjauan care plan A.")
  ])}
  ${choice("Pilihan 4", "Melindungi sebagai keberadaan khusus", "is-wrong", [
    sentence("特別な存在として保護するという考え方は、本人を一人の生活者として尊重する視点からずれます。", "Melindungi sebagai keberadaan khusus menyimpang dari sudut pandang menghormati orang sebagai individu yang hidup."),
    sentence("過度な保護ではなく、本人らしい生活を支えます。", "Bukan perlindungan berlebihan, tetapi mendukung kehidupan sesuai dirinya.")
  ])}
  ${choice("Pilihan 5", "Menghilangkan BPSD", "is-wrong", [
    sentence("BPSDをなくすことだけを目的にすると、本人の思いや背景を見落とします。", "Jika hanya bertujuan menghilangkan BPSD, perasaan dan latar belakang orang bisa terabaikan."),
    sentence("行動の背景を理解し、その人らしい支援を考えます。", "Pahami latar belakang perilaku dan pikirkan dukungan yang sesuai dirinya.")
  ])}
  `),

  "2026-120": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("S状結腸ストーマでは、大腸のかなり後半で便が排出されます。", "Pada stoma kolon sigmoid, feses keluar dari bagian akhir usus besar."),
    sentence("水分がある程度吸収された後なので、便は軟便から固形状になりやすいです。", "Karena air sudah cukup banyak diserap, feses cenderung lunak sampai berbentuk padat."),
    sentence("小腸や上行結腸に近いストーマほど、水様や粥状になりやすいです。", "Semakin dekat stoma ke usus halus atau kolon awal, feses lebih cenderung cair atau seperti bubur.")
  ])}
  ${choice("Pilihan 1", "Cair sampai bubur", "is-wrong", [
    sentence("水様から粥状は、小腸や上行結腸に近い場合に考えやすい性状です。", "Cair sampai bubur lebih mudah terjadi pada stoma dekat usus halus atau kolon awal."),
    sentence("S状結腸ストーマの正常時としては水分が多すぎます。", "Untuk stoma sigmoid normal, ini terlalu banyak air.")
  ])}
  ${choice("Pilihan 2", "Mengalir sampai cair", "is-wrong", [
    sentence("流動状から液状は、水分が多い便の性状です。", "Mengalir sampai cair menunjukkan feses dengan banyak air."),
    sentence("S状結腸では水分が吸収されているため適切ではありません。", "Pada sigmoid, air sudah diserap, sehingga ini tidak tepat.")
  ])}
  ${choice("Pilihan 3", "Setengah cair sampai bubur", "is-wrong", [
    sentence("半流動から粥状も、S状結腸ストーマとしてはやや水分が多い性状です。", "Setengah cair sampai bubur masih agak terlalu berair untuk stoma sigmoid."),
    sentence("より固形に近い便を考えます。", "Pikirkan feses yang lebih mendekati padat.")
  ])}
  ${choice("Pilihan 4", "Lumpur sampai lunak", "is-wrong", [
    sentence("泥状から軟便は、横行結腸や下行結腸などで考えやすい性状です。", "Lumpur sampai lunak lebih mudah dipikirkan pada kolon transversum atau desendens."),
    sentence("S状結腸ではさらに固形状に近くなります。", "Pada sigmoid, feses lebih mendekati bentuk padat.")
  ])}
  ${choice("Pilihan 5", "Lunak sampai padat", "is-correct", [
    sentence("S状結腸ストーマでは、水分吸収が進んだ後の便が排出されます。", "Pada stoma sigmoid, feses keluar setelah proses penyerapan air berjalan cukup jauh."),
    sentence("正常時の便は軟便から固形状が最も適切です。", "Pada kondisi normal, feses lunak sampai padat paling tepat.")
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
