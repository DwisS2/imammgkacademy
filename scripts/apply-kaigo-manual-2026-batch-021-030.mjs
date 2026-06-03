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
  "2026-021": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("法定後見制度は、判断能力が不十分な人を法律面で支援する制度です。", "Sistem guardianship hukum mendukung secara hukum orang yang kemampuan mengambil keputusannya tidak cukup."),
    sentence("判断能力が十分ある人には、後見人をつけることはできません。", "Orang yang kemampuan mengambil keputusannya masih cukup tidak dapat diberi guardian.")
  ])}
  ${choice("Pilihan 1", "Orang di bawah 65 tahun tidak dapat menggunakan", "is-wrong", [
    sentence("法定後見制度は年齢だけで利用可否が決まる制度ではありません。", "Sistem ini tidak ditentukan hanya berdasarkan usia."),
    sentence("判断能力の状態が重要です。", "Yang penting adalah kondisi kemampuan mengambil keputusan.")
  ])}
  ${choice("Pilihan 2", "Orang dengan kemampuan判断 penuh tidak dapat diberi guardian", "is-correct", [
    sentence("判断能力が十分ある場合は、後見開始の対象にはなりません。", "Jika kemampuan mengambil keputusan masih cukup, orang tersebut bukan対象 untuk mulai guardianship."),
    sentence("そのため、この選択肢が正しいです。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 3", "Wali kota tidak dapat mengajukan審判", "is-wrong", [
    sentence("市町村長は必要に応じて後見開始の審判を請求できます。", "Wali kota dapat mengajukan pemeriksaan untuk memulai guardianship jika diperlukan.")
  ])}
  ${choice("Pilihan 4", "Badan hukum tidak dapat dipilih sebagai guardian", "is-wrong", [
    sentence("法人が成年後見人に選任されることもあります。", "Badan hukum juga dapat dipilih sebagai guardian dewasa.")
  ])}
  ${choice("Pilihan 5", "Guardian tidak dapat mengelola harta", "is-wrong", [
    sentence("後見人の重要な役割には財産管理があります。", "Salah satu peran penting guardian adalah mengelola harta.")
  ])}
  `),

  "2026-022": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("有料老人ホームは、高齢者に一定の生活支援サービスを提供する住まいです。", "Panti lansia berbayar adalah tempat tinggal yang menyediakan layanan dukungan hidup tertentu bagi lansia."),
    sentence("介護、食事、家事、健康管理のうち少なくとも一つを提供することがポイントです。", "Poinnya adalah menyediakan setidaknya satu dari layanan care, makanan, pekerjaan rumah, atau manajemen kesehatan.")
  ])}
  ${choice("Pilihan 1", "Memberikan minimal satu layanan: care, makanan, pekerjaan rumah, atau manajemen kesehatan", "is-correct", [
    sentence("有料老人ホームは、入居高齢者にこれらのうち1つ以上のサービスを提供します。", "Panti lansia berbayar menyediakan satu atau lebih dari layanan tersebut kepada lansia yang tinggal di sana."),
    sentence("そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 2", "Wajib menyediakan situational confirmation dan konsultasi hidup", "is-wrong", [
    sentence("状況把握サービスと生活相談サービスが義務づけられるのはサービス付き高齢者向け住宅の特徴です。", "Layanan pengecekan kondisi dan konsultasi kehidupan adalah kewajiban khas pada housing for elderly with services.")
  ])}
  ${choice("Pilihan 3", "Lansia mandiri tidak menjadi対象", "is-wrong", [
    sentence("有料老人ホームには自立した高齢者も入居できる場合があります。", "Lansia yang mandiri juga dapat tinggal di panti lansia berbayar, tergantung jenis dan ketentuan fasilitas.")
  ])}
  ${choice("Pilihan 4", "Dapat ditetapkan sebagai共生型サービス", "is-wrong", [
    sentence("有料老人ホームそのものは共生型サービスとして指定を受ける制度ではありません。", "Panti lansia berbayar itu sendiri bukan sistem yang ditetapkan sebagai共生型サービス.")
  ])}
  ${choice("Pilihan 5", "Di luar対象 penetapan asuransi perawatan", "is-wrong", [
    sentence("介護付き有料老人ホームは特定施設入居者生活介護の指定を受けることがあります。", "Panti lansia berbayar dengan care dapat memperoleh penetapan sebagai特定施設入居者生活介護.")
  ])}
  `),

  "2026-023": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生活困窮者自立支援法は、生活に困っている人の自立を支える制度です。", "Undang-undang dukungan kemandirian orang miskin mendukung orang yang mengalami kesulitan hidup agar dapat mandiri."),
    sentence("自立相談支援事業や住居確保給付金などが重要な事業です。", "Program pentingnya termasuk konsultasi kemandirian dan tunjangan jaminan tempat tinggal.")
  ])}
  ${choice("Pilihan 1", "Penyandang disabilitas dikecualikan", "is-wrong", [
    sentence("障害者であることを理由に対象から除外されるわけではありません。", "Penyandang disabilitas tidak dikecualikan hanya karena memiliki disabilitas.")
  ])}
  ${choice("Pilihan 2", "自立相談支援事業 tidak bisa委託 ke badan kesejahteraan sosial", "is-wrong", [
    sentence("自立相談支援事業は社会福祉法人などへ委託できます。", "Program konsultasi kemandirian dapat委託 kepada badan kesejahteraan sosial dan lembaga lain.")
  ])}
  ${choice("Pilihan 3", "自立相談支援事業 adalah program opsional bagi kota", "is-wrong", [
    sentence("自立相談支援事業は必須事業です。", "Program konsultasi kemandirian adalah program wajib.")
  ])}
  ${choice("Pilihan 4", "住居確保給付金 adalah program wajib bagi kota", "is-correct", [
    sentence("生活困窮者住居確保給付金の支給は必須事業です。", "Pemberian tunjangan jaminan tempat tinggal bagi orang miskin adalah program wajib."),
    sentence("住まいの確保は生活再建の土台になります。", "Menjamin tempat tinggal adalah dasar untuk membangun kembali kehidupan.")
  ])}
  ${choice("Pilihan 5", "Tanggung jawab prefektur tidak diatur", "is-wrong", [
    sentence("都道府県にも制度上の責務があります。", "Prefektur juga memiliki tanggung jawab dalam sistem ini.")
  ])}
  `),

  "2026-024": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生活保護の補足性の原理は、利用できる資産や能力などを活用したうえで保護を行う考え方です。", "Prinsip suplementer dalam bantuan hidup berarti perlindungan diberikan setelah aset, kemampuan, dan sumber yang tersedia dimanfaatkan terlebih dahulu."),
    sentence("生活保護は最後の安全網として位置づけられます。", "Bantuan hidup ditempatkan sebagai jaring pengaman terakhir.")
  ])}
  ${choice("Pilihan 1", "Perlindungan berdasarkan permohonan", "is-wrong", [
    sentence("これは申請保護の原則です。", "Ini adalah prinsip perlindungan berdasarkan permohonan, bukan prinsip suplementer.")
  ])}
  ${choice("Pilihan 2", "Perlindungan berdasarkan kebutuhan yang diukur standar nasional", "is-wrong", [
    sentence("これは基準及び程度の原則に関係します。", "Ini berkaitan dengan prinsip standar dan tingkat perlindungan.")
  ])}
  ${choice("Pilihan 3", "Perlindungan secepat mungkin sesuai kebutuhan individu", "is-wrong", [
    sentence("これは必要即応の原則に近い内容です。", "Ini lebih dekat dengan prinsip respons sesuai kebutuhan segera.")
  ])}
  ${choice("Pilihan 4", "Perlindungan setelah memanfaatkan aset dan kemampuan", "is-correct", [
    sentence("資産・能力などを活用したうえで保護を行うことが補足性の原理です。", "Memberikan perlindungan setelah memanfaatkan aset dan kemampuan adalah prinsip suplementer."),
    sentence("そのため、この選択肢が適切です。", "Karena itu, pilihan ini tepat.")
  ])}
  ${choice("Pilihan 5", "Perlindungan berdasarkan satuan rumah tangga", "is-wrong", [
    sentence("これは世帯単位の原則です。", "Ini adalah prinsip satuan rumah tangga.")
  ])}
  `),

  "2026-025": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんはショックを受け、利用者とかかわりたくない、眠れないというストレス反応が出ています。", "A mengalami shock dan muncul respons stres seperti tidak ingin berhubungan dengan pengguna serta tidak bisa tidur."),
    sentence("まず一人で抱え込まず、上司や同僚に相談することが大切です。", "Langkah pertama adalah tidak memendam sendiri, tetapi berkonsultasi dengan atasan atau rekan kerja.")
  ])}
  ${choice("Pilihan 1", "Menghadapi rasa sakit dan menyadari kurang belajar", "is-wrong", [
    sentence("自己反省は大切ですが、つらさを一人で抱え込む対応になりやすいです。", "Refleksi diri memang penting, tetapi respons ini mudah membuat A menanggung beban sendirian.")
  ])}
  ${choice("Pilihan 2", "Berusaha sepenuh tenaga agar keterampilan care meningkat", "is-wrong", [
    sentence("努力だけでストレスを取り除こうとすると、さらに負担が強くなる可能性があります。", "Jika stres diatasi hanya dengan usaha keras, beban dapat menjadi lebih berat.")
  ])}
  ${choice("Pilihan 3", "Minum alkohol setiap malam agar bisa tidur", "is-wrong", [
    sentence("飲酒は睡眠の質を下げ、依存などのリスクもあります。", "Alkohol menurunkan kualitas tidur dan memiliki risiko seperti ketergantungan.")
  ])}
  ${choice("Pilihan 4", "Menceritakan masalah kepada atasan atau rekan kerja dan menerima nasihat", "is-correct", [
    sentence("悩みを上司や同僚に話すことで、助言や支援を受けられます。", "Dengan menceritakan masalah kepada atasan atau rekan kerja, A dapat menerima nasihat dan dukungan."),
    sentence("ストレス対処として最初に行う方法として適切です。", "Ini tepat sebagai langkah awal mengatasi stres.")
  ])}
  ${choice("Pilihan 5", "Menilai diri tidak cocok menjadi care worker dan pindah kerja", "is-wrong", [
    sentence("すぐに転職を判断するのではなく、まず相談して支援を受けることが大切です。", "Bukan langsung memutuskan pindah kerja; yang penting pertama adalah berkonsultasi dan menerima dukungan.")
  ])}
  `),

  "2026-026": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("非言語的コミュニケーションは、言葉以外の方法で情報や気持ちを伝えることです。", "Komunikasi nonverbal adalah menyampaikan informasi atau perasaan dengan cara selain kata-kata."),
    sentence("指差し、表情、視線、身振りなどが代表例です。", "Contohnya menunjuk, ekspresi wajah, arah pandang, dan gestur.")
  ])}
  ${choice("Pilihan 1", "Berbicara pelan", "is-wrong", [
    sentence("ゆっくり話すことは言語的コミュニケーションの工夫です。", "Berbicara pelan adalah penyesuaian komunikasi verbal.")
  ])}
  ${choice("Pilihan 2", "Menyampaikan dengan suara besar", "is-wrong", [
    sentence("大きな声で話すことも言葉を使ったコミュニケーションです。", "Berbicara dengan suara besar tetap menggunakan kata-kata, jadi termasuk verbal.")
  ])}
  ${choice("Pilihan 3", "Menulis nomor kamar di kertas", "is-wrong", [
    sentence("文字で情報を伝えているため、非言語的コミュニケーションとはいえません。", "Karena menyampaikan informasi melalui tulisan, ini bukan komunikasi nonverbal dalam konteks soal.")
  ])}
  ${choice("Pilihan 4", "Mendekati A", "is-wrong", [
    sentence("近づくことも非言語的要素ですが、部屋の場所を伝える方法としては不十分です。", "Mendekat memang unsur nonverbal, tetapi tidak cukup untuk menunjukkan letak kamar.")
  ])}
  ${choice("Pilihan 5", "Menunjuk pintu kamar A", "is-correct", [
    sentence("ドアを指差すことで、言葉以外の方法で場所を伝えています。", "Dengan menunjuk pintu, care worker menyampaikan lokasi tanpa kata-kata."),
    sentence("そのため、非言語的コミュニケーションとして最も適切です。", "Karena itu, ini paling tepat sebagai komunikasi nonverbal.")
  ])}
  `),

  "2026-027": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("コンプライアンスとは、法令や社会的ルールを守ることです。", "Compliance berarti menaati hukum, peraturan, dan aturan sosial."),
    sentence("介護福祉施設では、利用者の権利保護や安全のためにも法令遵守が重要です。", "Di fasilitas care, kepatuhan hukum penting untuk melindungi hak pengguna dan menjaga keselamatan.")
  ])}
  ${choice("Pilihan 1", "Menaati hukum dan peraturan", "is-correct", [
    sentence("法令を遵守することがコンプライアンスの意味です。", "Menaati hukum dan peraturan adalah arti compliance.")
  ])}
  ${choice("Pilihan 2", "Menaikkan gaji", "is-wrong", [
    sentence("給与引き上げは労務管理の課題であり、コンプライアンスの意味ではありません。", "Kenaikan gaji adalah masalah manajemen tenaga kerja, bukan arti compliance.")
  ])}
  ${choice("Pilihan 3", "Mendorong kerja sama", "is-wrong", [
    sentence("連携促進はチームケアの視点です。", "Mendorong kerja sama adalah sudut pandang team care.")
  ])}
  ${choice("Pilihan 4", "Meningkatkan teknik care", "is-wrong", [
    sentence("介護技術向上は専門性向上の取り組みです。", "Peningkatan teknik care adalah usaha meningkatkan profesionalitas.")
  ])}
  ${choice("Pilihan 5", "Memperkuat sistem manajemen", "is-wrong", [
    sentence("管理体制強化は組織運営の話であり、コンプライアンスそのものの意味ではありません。", "Memperkuat sistem manajemen adalah masalah pengelolaan organisasi, bukan arti langsung compliance.")
  ])}
  `),

  "2026-028": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("支持的スーパービジョンは、職員の感情を受け止め、支えながら成長を促す関わりです。", "Supervisi suportif adalah pendekatan yang menerima perasaan staf, mendukungnya, dan mendorong pertumbuhan."),
    sentence("落ち込んでいる新人には、まず気持ちを理解しようとする姿勢が必要です。", "Untuk staf baru yang sedang jatuh mental, yang pertama diperlukan adalah sikap memahami perasaannya.")
  ])}
  ${choice("Pilihan 1", "Memeriksa lembar eliminasi bersama rekan kerja", "is-wrong", [
    sentence("確認作業は大切ですが、落ち込んでいるAさんへの支持的関わりとしては不十分です。", "Pengecekan memang penting, tetapi tidak cukup sebagai dukungan suportif untuk A yang sedang terpukul.")
  ])}
  ${choice("Pilihan 2", "Kepala fasilitas memberi instruksi pencegahan ulang", "is-wrong", [
    sentence("再発防止の指示は管理的な対応です。", "Instruksi pencegahan ulang adalah respons manajerial."),
    sentence("支持的スーパービジョンの中心ではありません。", "Ini bukan inti supervisi suportif.")
  ])}
  ${choice("Pilihan 3", "Atasan memahami perasaan A sambil確認 situasi", "is-correct", [
    sentence("Aさんの気持ちを理解しようとしながら状況を確認することは、支持的スーパービジョンとして適切です。", "Memahami perasaan A sambil確認 situasi adalah supervisi suportif yang tepat."),
    sentence("本人の不安や落ち込みを支えながら、次の対応につなげられます。", "Ini membantu mendukung kecemasan dan keterpurukan A sambil mengarah ke langkah berikutnya.")
  ])}
  ${choice("Pilihan 4", "Perawat mengecek kondisi pengguna setelahnya", "is-wrong", [
    sentence("利用者の状態確認は必要ですが、Aさんへのスーパービジョンではありません。", "Mengecek kondisi pengguna memang perlu, tetapi itu bukan supervisi terhadap A.")
  ])}
  ${choice("Pilihan 5", "Meninjau manual kerja dan atasan memperbaikinya", "is-wrong", [
    sentence("マニュアル見直しは管理・教育的対応です。", "Meninjau manual adalah respons manajemen atau edukatif."),
    sentence("Aさんの感情面を支える支持的対応とは異なります。", "Ini berbeda dari dukungan suportif terhadap sisi emosional A.")
  ])}
  `),

  "2026-029": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("自己開示とは、支援者が自分の情報や気持ちを適切に伝えることです。", "Self-disclosure adalah ketika pemberi dukungan menyampaikan informasi atau perasaannya sendiri secara tepat."),
    sentence("介護場面では、利用者との信頼関係をつくる目的で行います。", "Dalam situasi care, ini dilakukan untuk membentuk hubungan percaya dengan pengguna.")
  ])}
  ${choice("Pilihan 1", "Memanfaatkan alam bawah sadar diri", "is-wrong", [
    sentence("自己開示は潜在意識を活用する技術ではありません。", "Self-disclosure bukan teknik untuk memanfaatkan alam bawah sadar.")
  ])}
  ${choice("Pilihan 2", "Mengevaluasi hubungan percaya dengan pengguna", "is-wrong", [
    sentence("自己開示は評価のためではなく、関係形成のために用います。", "Self-disclosure digunakan bukan untuk evaluasi, tetapi untuk membentuk hubungan.")
  ])}
  ${choice("Pilihan 3", "Memberi tahu pengguna informasi tentang diri sendiri", "is-wrong", [
    sentence("表面的には自己開示の説明に近いですが、目的としては不十分です。", "Secara permukaan ini mirip definisi self-disclosure, tetapi sebagai tujuan belum cukup."),
    sentence("介護場面での目的は信頼関係形成です。", "Tujuan dalam situasi care adalah membentuk hubungan percaya.")
  ])}
  ${choice("Pilihan 4", "Membentuk hubungan percaya dengan pengguna", "is-correct", [
    sentence("適切な自己開示は、利用者が安心して話せる関係づくりにつながります。", "Self-disclosure yang tepat membantu membangun hubungan sehingga pengguna merasa aman untuk berbicara."),
    sentence("そのため、この選択肢が最も適切です。", "Karena itu, pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "Menganalisis diri secara mendalam dan objektif", "is-wrong", [
    sentence("これは自己覚知に近い内容です。", "Ini lebih dekat dengan self-awareness."),
    sentence("自己開示の目的ではありません。", "Ini bukan tujuan self-disclosure.")
  ])}
  `),

  "2026-030": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Bさんは複数の話題を次々に話しています。", "B membicarakan beberapa topik secara berturut-turut."),
    sentence("介護福祉職は話の内容をまとめて返しており、これは要約です。", "Care worker merangkum isi pembicaraan dan mengembalikannya kepada B; ini disebut summarizing atau要約.")
  ])}
  ${choice("Pilihan 1", "要約", "is-correct", [
    sentence("子どもの頃の思い出や体調の話をまとめて返答しています。", "Care worker merangkum pembicaraan tentang kenangan masa kecil dan kondisi tubuh."),
    sentence("そのため、行った技術は要約です。", "Karena itu, teknik yang digunakan adalah summarizing.")
  ])}
  ${choice("Pilihan 2", "承認", "is-wrong", [
    sentence("承認は相手の存在や気持ちを認める関わりです。", "承認 adalah mengakui keberadaan atau perasaan lawan bicara."),
    sentence("今回は内容を整理して返しているため、要約です。", "Pada kasus ini, isi pembicaraan dirapikan dan dikembalikan, jadi ini summarizing.")
  ])}
  ${choice("Pilihan 3", "賞賛", "is-wrong", [
    sentence("賞賛は相手をほめることです。", "Pujian berarti memuji orang lain."),
    sentence("A介護福祉職はBさんをほめているわけではありません。", "Care worker tidak sedang memuji B.")
  ])}
  ${choice("Pilihan 4", "共感", "is-wrong", [
    sentence("共感は相手の感情に寄り添う技術です。", "Empati adalah teknik menyertai perasaan lawan bicara."),
    sentence("今回は感情よりも話の内容をまとめています。", "Pada soal ini, care worker lebih merangkum isi pembicaraan daripada menanggapi emosi.")
  ])}
  ${choice("Pilihan 5", "同意", "is-wrong", [
    sentence("同意は相手の考えに賛成することです。", "Persetujuan berarti menyetujui pikiran lawan bicara."),
    sentence("この返答は賛成ではなく、話の整理です。", "Respons ini bukan persetujuan, tetapi penyusunan ringkasan pembicaraan.")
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
