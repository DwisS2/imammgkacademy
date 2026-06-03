import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html = "") {
  const marker = '<details class="kaigo-id-original">';
  const start = html.indexOf(marker);
  if (start === -1) return html;
  const summaryEnd = html.indexOf("</summary>", start);
  const end = html.lastIndexOf("</details>");
  if (summaryEnd === -1 || end === -1) return html;
  return html.slice(summaryEnd + "</summary>".length, end).trim();
}

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `
  <section class="${className}">
    <p><strong>${escapeHtml(title)}</strong></p>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return `
  <section class="kaigo-id-choice ${status === "BENAR" ? "is-correct" : "is-wrong"}">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">${status}</span>
      <strong>Pilihan ${escapeHtml(label)}. ${escapeHtml(heading)}</strong>
    </div>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml || "");
  const correct = question.choices.find((item) => item.id === question.correctChoiceId);

  return `
<div class="kaigo-id-explanation kaigo-id-manual">
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> ${escapeHtml(question.correctChoiceId)}. ${escapeHtml(correct?.html || "")}</p>
  </section>

  ${bodyHtml}

  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2025-011": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「地域ケア会議の開催」です。", "Jawaban yang benar adalah \"mengadakan rapat care komunitas\"."],
  ["地域包括支援センターは、高齢者の生活支援や介護予防の拠点として、多職種連携や地域づくりに関わる役割を担っています。", "Pusat dukungan komprehensif komunitas berperan sebagai pusat bantuan kehidupan lansia dan pencegahan kaigo, serta terlibat dalam kerja sama banyak profesi dan pembentukan komunitas."],
  ["その中で「地域ケア会議の開催」は、地域包括支援センターの中心的な業務の一つです。", "Di antara peran itu, mengadakan rapat care komunitas adalah salah satu tugas utama pusat dukungan komprehensif komunitas."],
  ["この会議では、介護や支援を必要とする高齢者の支援方法について多職種が話し合い、必要な連携や地域資源の活用方法を検討します。", "Dalam rapat ini, berbagai profesi membahas cara mendukung lansia yang membutuhkan kaigo atau bantuan, lalu mempertimbangkan kerja sama yang diperlukan dan cara memakai sumber daya daerah."],
  ["これにより、支援の質が高まり、結果として地域全体の福祉向上にもつながっていきます。", "Dengan begitu, kualitas dukungan meningkat dan akhirnya juga berhubungan dengan peningkatan kesejahteraan seluruh komunitas."],
])}
${choice("1", "地域ケア会議の開催", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["地域ケア会議は、地域包括支援センターが主体となって開催するものです。", "Rapat care komunitas diadakan dengan pusat dukungan komprehensif komunitas sebagai pihak utama."],
  ["この会議では、ケアマネジャーや保健師、社会福祉士、医療職などが集まり、支援方法や地域資源の活用について話し合います。", "Dalam rapat ini, care manager, perawat kesehatan masyarakat, pekerja sosial, tenaga medis, dan profesi lain berkumpul untuk membahas cara dukungan dan pemanfaatan sumber daya daerah."],
  ["個別の支援だけでなく、地域全体の課題解決にもつながる仕組みとして機能しています。", "Rapat ini berfungsi sebagai sistem yang tidak hanya membantu dukungan individual, tetapi juga penyelesaian masalah komunitas secara keseluruhan."],
  ["「多職種による協議」「支援方針の整理」「地域課題への対応」などの視点に注目すると、正答が選びやすくなりますよ。", "Jika memperhatikan sudut pandang seperti diskusi antarprofesi, penyusunan arah dukungan, dan respons terhadap masalah daerah, jawaban benar akan lebih mudah dipilih."],
])}
${choice("2", "施設サービスのケアプランの作成", "SALAH", [
  ["施設サービス計画（ケアプラン）を作成するのは、施設に配置されたケアマネジャーです。", "Yang membuat rencana layanan fasilitas atau care plan adalah care manager yang ditempatkan di fasilitas tersebut."],
  ["対象となるのは、介護老人福祉施設や介護老人保健施設などの入所者です。", "Sasarannya adalah penghuni fasilitas seperti fasilitas kesejahteraan lansia kaigo atau fasilitas kesehatan lansia kaigo."],
  ["一方、地域包括支援センターが作成するのは、在宅で暮らす要支援者などの予防ケアプランです。", "Sebaliknya, yang dibuat oleh pusat dukungan komprehensif komunitas adalah care plan pencegahan untuk orang yang membutuhkan dukungan dan tinggal di rumah."],
  ["「どの機関が、どの対象に対して、何を担うか」という視点で区別できると正解に近づけますよ。", "Jika bisa membedakan dari sudut pandang lembaga mana, untuk sasaran siapa, dan bertanggung jawab atas apa, kita akan lebih dekat ke jawaban benar."],
])}
${choice("3", "成年後見制度の申請", "SALAH", [
  ["成年後見制度の申請は、本人や親族、市町村長などが家庭裁判所に対して行うものです。", "Permohonan sistem perwalian dewasa dilakukan ke pengadilan keluarga oleh orangnya sendiri, keluarga, wali kota/kepala desa, dan pihak sejenis."],
  ["地域包括支援センターは、制度に関する情報提供や相談対応を担う機関であり、申請そのものを代行することはありません。", "Pusat dukungan komprehensif komunitas bertugas memberi informasi dan menerima konsultasi tentang sistem tersebut, tetapi tidak menggantikan pihak lain untuk mengajukan permohonan itu sendiri."],
  ["あくまで、申請をサポートする立場にあります。", "Posisinya hanya mendukung proses permohonan."],
])}
${choice("4", "介護認定審査会の設置", "SALAH", [
  ["介護認定審査会は、市町村（特別区を含む）が設置する機関です。", "Dewan pemeriksaan sertifikasi kaigo adalah lembaga yang dibentuk oleh kota/desa, termasuk distrik khusus."],
  ["この審査会は、要介護・要支援認定の審査判定を行う役割を担っており、介護保険制度における重要な判断機関となっています。", "Dewan ini berperan melakukan pemeriksaan dan penetapan untuk sertifikasi butuh kaigo atau butuh dukungan, sehingga menjadi lembaga penilaian penting dalam sistem asuransi kaigo."],
])}
${choice("5", "地域密着型サービスの事業者の指導・監督", "SALAH", [
  ["地域密着型サービス事業者を指導・監督する権限を持つのは、市町村（特別区を含む）が担っています。", "Kewenangan membimbing dan mengawasi penyedia layanan berbasis komunitas dipegang oleh kota/desa, termasuk distrik khusus."],
  ["一方で、地域包括支援センターは事業者と連携して支援にあたる機関であり、指導・監督の立場ではありません。", "Sebaliknya, pusat dukungan komprehensif komunitas adalah lembaga yang bekerja sama dengan penyedia layanan untuk memberi dukungan, bukan pihak yang membimbing dan mengawasi."],
  ["「監督する機関」と「連携して支援する機関」の違いを意識して選ぶことが大切ですよ。", "Penting untuk memilih sambil menyadari perbedaan antara lembaga yang mengawasi dan lembaga yang bekerja sama untuk mendukung."],
])}
${section("Kesimpulan", [
  ["地域包括支援センターの業務は、「総合相談支援」「権利擁護」「包括的・継続的ケアマネジメント支援」「介護予防ケアマネジメント」の4つの柱から成り立っています。", "Tugas pusat dukungan komprehensif komunitas terdiri dari empat pilar: dukungan konsultasi menyeluruh, perlindungan hak, dukungan care management yang komprehensif dan berkelanjutan, serta care management pencegahan kaigo."],
  ["選択肢を見るときは、この4つの視点から「何を担っているのか」を見極めることがポイントです。", "Saat melihat pilihan jawaban, poinnya adalah menilai tugas apa yang termasuk dari empat sudut pandang ini."],
  ["なかでも、「地域ケア会議」は多職種が連携して支援体制を整える、重要な役割のひとつです。", "Di antaranya, rapat care komunitas adalah salah satu peran penting untuk menata sistem dukungan melalui kerja sama banyak profesi."],
  ["似たような選択肢に惑わされないためには、地域包括支援センターの「役割の範囲」を正しく理解しておくことが大切ですよ。", "Agar tidak tertipu oleh pilihan yang mirip, penting untuk memahami dengan benar batas peran pusat dukungan komprehensif komunitas."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-012": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「第一号通所事業（通所型サービス）」です。", "Jawaban yang benar adalah \"usaha kunjungan siang kategori pertama atau layanan tipe day service\"."],
  ["この問題では、Bさんが何を感じていて、どんな生活を望んでいるのかに注目することが大切です。", "Dalam soal ini, penting untuk memperhatikan apa yang dirasakan Bさん dan kehidupan seperti apa yang ia inginkan."],
  ["Bさんは現在、要支援1で、ひとり暮らしを続けながら訪問型サービスを利用中です。", "Saat ini Bさん berstatus butuh dukungan 1, tinggal sendiri, dan sedang memakai layanan tipe kunjungan."],
  ["「これからも自宅で暮らしたいけれど、日中は話し相手がいなくて寂しい」と語っており、身体的な支援というよりも、心の面での支えを求めていることが読み取れます。", "Ia mengatakan ingin tetap tinggal di rumah, tetapi pada siang hari tidak ada teman bicara dan merasa kesepian; dari sini dapat dipahami bahwa ia membutuhkan dukungan mental, bukan terutama bantuan fisik."],
  ["このようなケースでは、人との交流ができる場を提供する通所型サービスが、もっとも自然な支援のかたちになります。", "Dalam kasus seperti ini, bentuk dukungan yang paling alami adalah layanan tipe datang ke tempat layanan yang menyediakan kesempatan berinteraksi dengan orang lain."],
  ["なかでも「第一号通所事業」は、要支援者を対象とした介護予防や生活支援のための通所サービスです。", "Di antara layanan tersebut, usaha day service kategori pertama adalah layanan datang ke tempat layanan untuk pencegahan kaigo dan dukungan kehidupan bagi orang yang membutuhkan dukungan."],
  ["軽度の機能訓練やレクリエーション、会話や交流を通じて、心身ともに元気を保てるように支援しています。", "Melalui latihan fungsi ringan, rekreasi, percakapan, dan interaksi, layanan ini membantu agar kondisi fisik dan mental tetap baik."],
])}
${choice("1", "認知症対応型共同生活介護（認知症高齢者グループホーム）", "SALAH", [
  ["このサービスは、認知症と診断され、要介護1以上の方が対象になります。", "Layanan ini ditujukan untuk orang yang telah didiagnosis demensia dan berstatus butuh kaigo 1 atau lebih."],
  ["Bさんは要支援1であり、また本人が自宅生活を望んでいるため、入居型サービスは適していません。", "Bさん berstatus butuh dukungan 1 dan ia sendiri ingin hidup di rumah, sehingga layanan tipe tinggal di fasilitas tidak cocok."],
])}
${choice("2", "介護老人福祉施設", "SALAH", [
  ["いわゆる「特養」と呼ばれる施設で、要介護3以上の方が原則対象です。", "Ini adalah fasilitas yang biasa disebut tokuyo, dan pada prinsipnya ditujukan untuk orang dengan status butuh kaigo 3 atau lebih."],
  ["Bさんの介護度や希望には合わないため、選ぶべき選択肢ではありません。", "Ini tidak sesuai dengan tingkat kaigo dan keinginan Bさん, sehingga bukan pilihan yang harus dipilih."],
])}
${choice("3", "第一号通所事業（通所型サービス）", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["このサービスは、要支援者が自宅で暮らし続けられるように、生活機能の維持や社会的なつながりを支援するものです。", "Layanan ini mendukung pemeliharaan fungsi kehidupan dan hubungan sosial agar orang yang membutuhkan dukungan dapat terus tinggal di rumah."],
  ["Bさんのように「人と話したい」「一人だと寂しい」と感じている方にとって、まさにふさわしいサービスです。", "Untuk orang seperti Bさん yang merasa ingin berbicara dengan orang lain dan kesepian saat sendiri, layanan ini sangat sesuai."],
])}
${choice("4", "夜間対応型訪問介護", "SALAH", [
  ["このサービスは、夜間に必要な訪問介護を提供するもので、排泄や体位変換などの身体介助が中心です。", "Layanan ini menyediakan kunjungan kaigo yang diperlukan pada malam hari, dengan pusat bantuan fisik seperti eliminasi dan perubahan posisi tubuh."],
  ["Bさんが求めているのは「日中の会話や交流」なので、方向性がずれています。", "Yang dicari Bさん adalah percakapan dan interaksi pada siang hari, sehingga arah layanan ini tidak sesuai."],
])}
${choice("5", "居宅療養管理指導", "SALAH", [
  ["これは、医師や薬剤師などが自宅に訪問して、療養生活の管理や服薬指導などを行う医療サービスです。", "Ini adalah layanan medis ketika dokter, apoteker, dan profesi sejenis mengunjungi rumah untuk mengelola kehidupan perawatan dan memberi arahan penggunaan obat."],
  ["交流や孤独感の軽減を目的とした支援にはつながりにくいため、不適切です。", "Karena sulit dikaitkan dengan dukungan yang bertujuan memberi interaksi atau mengurangi rasa kesepian, pilihan ini tidak tepat."],
])}
${section("Kesimpulan", [
  ["この問題では、Bさんの介護度（要支援）と本人の気持ち（自宅で暮らしたい）をきちんと読み取ることがポイントになります。", "Dalam soal ini, poinnya adalah membaca dengan tepat tingkat kaigo Bさん, yaitu butuh dukungan, dan perasaannya, yaitu ingin tinggal di rumah."],
  ["また、「寂しい」という感情に目を向けて、「では、どんな支援があればこの人は安心できるのか？」と考えてみることが大切です。", "Selain itu, penting untuk memperhatikan perasaan kesepian dan berpikir dukungan seperti apa yang membuat orang ini merasa aman."],
  ["「第一号通所事業」は、身体的な介助だけでなく、社会とのつながりを保つ場としての役割も果たしています。", "Usaha day service kategori pertama tidak hanya memberi bantuan fisik, tetapi juga berperan sebagai tempat menjaga hubungan dengan masyarakat."],
  ["支援とは、生活の手助けだけではなく、その人らしい日常をどう守るかという視点も忘れたくありませんね。", "Dukungan bukan hanya membantu kehidupan, tetapi juga perlu melihat bagaimana menjaga keseharian yang sesuai dengan orang tersebut."],
  ["迷ったときは、「このサービスは、今のこの人にとって本当に合っているのか？」と、自分自身に問いかけてみてください。", "Saat ragu, tanyakan pada diri sendiri apakah layanan ini benar-benar cocok untuk orang ini dalam kondisinya sekarang."],
  ["その感覚が、現場でも、試験でもきっと力になりますよ。", "Kepekaan seperti itu pasti berguna, baik di lapangan maupun dalam ujian."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-013": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「財源には、第1号被保険者の保険料と第2号被保険者の保険料が含まれる」です。", "Jawaban yang benar adalah \"sumber dana mencakup premi tertanggung golongan 1 dan premi tertanggung golongan 2\"."],
  ["介護保険制度は、65歳以上と40～64歳の人たちが保険料を納める仕組みになっており、その保険料と税金によって支えられています。", "Sistem asuransi kaigo adalah sistem ketika orang usia 65 tahun ke atas dan orang usia 40-64 tahun membayar premi, lalu sistem ini didukung oleh premi tersebut dan pajak."],
  ["つまり、第1号・第2号どちらの被保険者の保険料も、制度の大切な財源として組み込まれているということです。", "Artinya, premi dari tertanggung golongan 1 maupun golongan 2 sama-sama dimasukkan sebagai sumber dana penting sistem ini."],
  ["税金は国や都道府県、市町村がそれぞれの割合で負担していて、公費と保険料が半分ずつのイメージをもつとわかりやすくなります。", "Pajak ditanggung oleh negara, prefektur, dan kota/desa sesuai porsinya masing-masing; akan lebih mudah dipahami jika membayangkan dana publik dan premi masing-masing sekitar setengah."],
  ["財源構成の基本をしっかり押さえておきたいですね。", "Dasar komposisi sumber dana ini perlu dipahami dengan baik."],
])}
${choice("1", "第1号被保険者の保険料は、都道府県が徴収する。", "SALAH", [
  ["実際に保険料を徴収するのは、都道府県ではなく市区町村です。", "Yang benar-benar memungut premi bukan prefektur, tetapi kota/kabupaten/desa."],
  ["第1号被保険者にとっての保険者は市区町村であることを、ぜひ覚えておいてください。", "Ingatlah bahwa bagi tertanggung golongan 1, pihak asuransinya adalah kota/kabupaten/desa."],
])}
${choice("2", "第1号被保険者の保険料は、全国一律である。", "SALAH", [
  ["保険料は、各市区町村が独自に設定しています。", "Premi ditetapkan sendiri oleh tiap kota/kabupaten/desa."],
  ["そのため、地域によって金額に差が出るのが実情です。", "Karena itu, kenyataannya jumlah premi berbeda tergantung daerah."],
  ["一律ではないことを混同しないようにしましょう。", "Jangan sampai keliru menganggapnya seragam."],
])}
${choice("3", "第2号被保険者の保険料は、年金保険の保険料と合わせて徴収される。", "SALAH", [
  ["第2号被保険者（40～64歳）の保険料は、医療保険料と一緒に徴収されます。", "Premi tertanggung golongan 2, yaitu usia 40-64 tahun, dipungut bersama premi asuransi kesehatan."],
  ["「年金」という言葉に引っ張られやすいので、注意が必要です。", "Perlu hati-hati karena mudah tertarik oleh kata pensiun."],
])}
${choice("4", "財源には、第1号被保険者の保険料と第2号被保険者の保険料が含まれる。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["介護保険制度は、公費（税金）と両方の保険料で支えられていることを思い出せれば、自信をもって選べたのではないでしょうか。", "Jika ingat bahwa sistem asuransi kaigo didukung oleh dana publik atau pajak dan kedua jenis premi, pilihan ini bisa dipilih dengan yakin."],
])}
${choice("5", "介護保険サービスの利用者負担割合は、一律、1割である。", "SALAH", [
  ["利用者負担は現在、所得に応じて1〜3割に分かれています。", "Saat ini beban biaya pengguna dibagi menjadi 10-30 persen sesuai penghasilan."],
  ["以前は一律1割だった時期もありましたが、今は制度が変わってきている点に注意が必要ですね。", "Dulu pernah ada masa ketika beban biaya seragam 10 persen, tetapi sekarang sistemnya sudah berubah, jadi perlu hati-hati."],
])}
${section("Kesimpulan", [
  ["この問題で問われているのは、「制度の根っこを理解しているかどうか」です。", "Yang ditanyakan dalam soal ini adalah apakah kita memahami akar atau dasar sistemnya."],
  ["特に間違いやすいのが、「徴収するのはどこか」「保険料は全国一律か」「何と合わせて徴収されるか」といった部分です。", "Bagian yang sangat mudah salah adalah siapa yang memungut, apakah premi seragam nasional, dan bersama apa premi itu dipungut."],
  ["こうした「制度のしくみ」を、具体的なイメージと結びつけて整理しておくと、応用問題にも対応できるようになります。", "Jika mekanisme sistem seperti ini disusun dengan gambaran konkret, kita juga bisa menghadapi soal aplikasi."],
  ["受験のときは、こうした細かいひっかけが紛れている選択肢に対して、「あれ？これは本当に今の制度に合ってる？」と立ち止まって考える余裕をもてると安心です。", "Saat ujian, akan lebih aman jika punya ruang untuk berhenti dan berpikir, apakah pilihan yang mengandung jebakan kecil seperti ini benar-benar sesuai dengan sistem saat ini."],
  ["慌てずに、ひとつひとつの文章を読み解く力を育てていきましょう。", "Jangan terburu-buru; latih kemampuan membaca dan mengurai setiap kalimat satu per satu."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-014": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「2024年度（令和6年度）の民間企業の法定雇用率は、2.5％である。」です。", "Jawaban yang benar adalah \"pada tahun fiskal 2024 atau Reiwa 6, tingkat kerja wajib untuk perusahaan swasta adalah 2,5 persen\"."],
  ["「障害者の雇用の促進等に関する法律（障害者雇用促進法）」は、障害のある方が社会の一員として能力を発揮できるよう、企業に障害者の雇用を促すことを目的としています。", "Undang-undang tentang promosi kerja penyandang disabilitas bertujuan mendorong perusahaan mempekerjakan penyandang disabilitas agar mereka dapat menunjukkan kemampuan sebagai anggota masyarakat."],
  ["この法律では、一定規模以上の企業に対し「法定雇用率」以上の障害者を雇う義務が課されています。", "Dalam undang-undang ini, perusahaan dengan skala tertentu atau lebih diwajibkan mempekerjakan penyandang disabilitas minimal sesuai tingkat kerja wajib."],
  ["法定雇用率は社会の状況に応じて見直されており、2024年4月からは2.3％から2.5％に引き上げられました。", "Tingkat kerja wajib ditinjau sesuai kondisi masyarakat, dan sejak April 2024 dinaikkan dari 2,3 persen menjadi 2,5 persen."],
  ["さらに、2026年7月には2.7％へ引き上げ予定とされています。", "Selain itu, pada Juli 2026 direncanakan naik menjadi 2,7 persen."],
  ["介護福祉士としては、障害者の就労支援や社会参加を支える視点が求められます。", "Sebagai kaigo fukushishi, dibutuhkan sudut pandang untuk mendukung kerja dan partisipasi sosial penyandang disabilitas."],
  ["法定雇用率の変化は頻出ポイントなので、年度・割合・改正の流れを正確に覚えておきましょう。", "Perubahan tingkat kerja wajib sering keluar dalam ujian, jadi hafalkan dengan tepat tahun, persentase, dan alur revisinya."],
])}
${choice("1", "2024年度（令和6年度）の民間企業の法定雇用率は、2.5％である。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["厚生労働省の発表により、2024年（令和6年）4月1日から、民間企業の法定雇用率が2.3％から2.5％へ引き上げられました。", "Berdasarkan pengumuman Kementerian Kesehatan, Tenaga Kerja, dan Kesejahteraan, sejak 1 April 2024 atau Reiwa 6, tingkat kerja wajib perusahaan swasta dinaikkan dari 2,3 persen menjadi 2,5 persen."],
  ["この改正に伴い、障害者の雇用義務が生じる企業の対象も、従業員43.5人以上から40.0人以上へと拡大されています。", "Seiring revisi ini, perusahaan yang terkena kewajiban mempekerjakan penyandang disabilitas juga diperluas dari 43,5 karyawan atau lebih menjadi 40,0 karyawan atau lebih."],
  ["これは、より多くの企業で障害者の雇用が促進されるようにするための重要な変更点です。", "Ini adalah perubahan penting agar kerja penyandang disabilitas didorong di lebih banyak perusahaan."],
  ["数字の変化とその背景に着目して覚えておくと安心ですよ。", "Akan lebih aman jika mengingat perubahan angka beserta latar belakangnya."],
])}
${choice("2", "精神障害者は、法定雇用率の対象から除外されている。", "SALAH", [
  ["精神障害のある方は、2018年（平成30年）4月1日から、法定雇用率の算定対象に加わりました。", "Orang dengan disabilitas mental masuk dalam sasaran perhitungan tingkat kerja wajib sejak 1 April 2018 atau Heisei 30."],
  ["これにより、従来の身体障害者や知的障害者に加え、精神障害者も企業の雇用義務の対象とされています。", "Dengan ini, selain disabilitas fisik dan intelektual yang sudah ada sebelumnya, disabilitas mental juga menjadi sasaran kewajiban kerja perusahaan."],
  ["この変更は、精神障害のある方の就労機会を広げ、社会参加を後押しする大きな一歩となりました。", "Perubahan ini menjadi langkah besar untuk memperluas kesempatan kerja orang dengan disabilitas mental dan mendorong partisipasi sosial mereka."],
  ["対象の範囲がいつ・どのように広がったかを押さえておきましょう。", "Pahami kapan dan bagaimana cakupan sasarannya diperluas."],
])}
${choice("3", "2024年度（令和6年度）に、障害者の雇用義務が生じるのは、従業員101人以上の事業主である。", "SALAH", [
  ["2024年（令和6年）4月1日からは、民間企業の法定雇用率が2.5％になったため、従業員数が40.0人以上の事業主には、障害者を1人以上雇用する義務が発生します。", "Sejak 1 April 2024 atau Reiwa 6, tingkat kerja wajib perusahaan swasta menjadi 2,5 persen, sehingga pemberi kerja dengan 40,0 karyawan atau lebih wajib mempekerjakan minimal satu penyandang disabilitas."],
  ["なぜなら、40人 × 2.5％＝1人となり、この計算が法定雇用義務の基準になるからです。", "Alasannya, 40 orang x 2,5 persen = 1 orang, dan perhitungan ini menjadi dasar kewajiban kerja."],
  ["「何人以上の事業主が対象か」「計算根拠は何か」という視点で覚えておくと、試験でも迷いにくくなりますよ。", "Jika mengingat dari sudut pandang berapa jumlah karyawan minimal dan apa dasar perhitungannya, kita tidak mudah bingung dalam ujian."],
])}
${choice("4", "週所定労働時間が10時間以上20時間未満の労働は認められていない。", "SALAH", [
  ["2024年（令和6年）4月1日からは、法定雇用率の算定対象がさらに広がりました。", "Sejak 1 April 2024 atau Reiwa 6, sasaran perhitungan tingkat kerja wajib semakin diperluas."],
  ["これまでの「週20時間以上勤務する障害者」に加えて、週10時間以上20時間未満勤務の重度身体障害者・重度知的障害者・精神障害者も、0.5人としてカウントされるようになったのです。", "Selain penyandang disabilitas yang bekerja 20 jam atau lebih per minggu, penyandang disabilitas fisik berat, disabilitas intelektual berat, dan disabilitas mental yang bekerja 10 jam atau lebih tetapi kurang dari 20 jam per minggu juga dihitung sebagai 0,5 orang."],
  ["これは、長時間の勤務が難しい方にも就労のチャンスを広げるための大切な見直しです。", "Ini adalah peninjauan penting untuk memperluas kesempatan kerja bagi orang yang sulit bekerja dalam waktu panjang."],
  ["「対象となる障害の種類」や「0.5人としてカウント」という表現に注目して選ぶと、間違いを防げますよ。", "Jika memperhatikan jenis disabilitas yang menjadi sasaran dan ungkapan dihitung sebagai 0,5 orang, kesalahan dapat dicegah."],
])}
${choice("5", "2024年度（令和6年度）の事業主支援（助成金）は、2023年度（令和5年度）以前と同じである。", "SALAH", [
  ["2024年度（令和6年度）の障害者雇用に関する助成制度には、いくつかの大きな変更があります。", "Pada tahun fiskal 2024 atau Reiwa 6, sistem subsidi terkait kerja penyandang disabilitas memiliki beberapa perubahan besar."],
  ["たとえば、週10時間以上20時間未満の障害者を雇用する事業主への「特例給付金」は廃止されました。", "Misalnya, pembayaran khusus untuk pemberi kerja yang mempekerjakan penyandang disabilitas 10 jam atau lebih tetapi kurang dari 20 jam per minggu telah dihapus."],
  ["その一方で、新たな助成金制度の創設や、障害者雇用調整金・報奨金の支給額の見直しなどが行われています。", "Di sisi lain, dibuat sistem subsidi baru dan dilakukan peninjauan jumlah pembayaran seperti dana penyesuaian kerja penyandang disabilitas dan dana penghargaan."],
  ["つまり、2023年度以前と内容が大きく異なっているため、過去の情報に頼りすぎず、最新の制度を確認する姿勢がとても大切です。", "Dengan kata lain, isinya sangat berbeda dari tahun fiskal 2023 dan sebelumnya, sehingga sangat penting tidak terlalu bergantung pada informasi lama dan memeriksa sistem terbaru."],
  ["試験でも「制度改正」を問う問題が増えているので、こうした変更点は押さえておきましょう。", "Dalam ujian juga semakin banyak soal yang menanyakan revisi sistem, jadi pahami perubahan seperti ini."],
])}
${section("Kesimpulan", [
  ["この問題では、「障害者の雇用の促進等に関する法律（障害者雇用促進法）」の2024年（令和6年）の改正点が正確に理解できているかが問われています。", "Dalam soal ini, yang ditanyakan adalah apakah kita memahami dengan tepat poin revisi tahun 2024 atau Reiwa 6 pada Undang-undang Promosi Kerja Penyandang Disabilitas."],
  ["主なポイントは次のとおりです", "Poin utamanya adalah sebagai berikut."],
  ["・法定雇用率は、2024年4月から2.5％に引き上げられました。", "Tingkat kerja wajib dinaikkan menjadi 2,5 persen sejak April 2024."],
  ["・対象となる障害者には、身体・知的・精神のすべてが含まれます。", "Penyandang disabilitas yang menjadi sasaran mencakup semuanya: fisik, intelektual, dan mental."],
  ["・雇用義務の企業規模は、従業員40人以上に拡大されました。", "Skala perusahaan yang terkena kewajiban kerja diperluas menjadi 40 karyawan atau lebih."],
  ["・週10～20時間勤務の一部障害者は、0.5人分として算定されます。", "Sebagian penyandang disabilitas yang bekerja 10-20 jam per minggu dihitung sebagai 0,5 orang."],
  ["・助成制度は、給付金の廃止や新設・拡充などの見直しが進んでいます。", "Sistem subsidi sedang ditinjau, termasuk penghapusan pembayaran, pembentukan sistem baru, dan perluasan."],
  ["これらは、試験によく出題されるだけでなく、現場での就労支援や社会参加の支援にも直結する重要な知識です。", "Hal-hal ini tidak hanya sering keluar dalam ujian, tetapi juga pengetahuan penting yang langsung berhubungan dengan dukungan kerja dan partisipasi sosial di lapangan."],
  ["常に最新の制度改正を把握しておく意識を大切にしましょう。", "Jagalah kesadaran untuk selalu memahami revisi sistem terbaru."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-015": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「短期入所は介護給付の1つである」です。", "Jawaban yang benar adalah \"short stay adalah salah satu manfaat kaigo\"."],
  ["障害者総合支援法のサービスは、大きく「自立支援給付」と「地域生活支援事業」に分かれています。", "Layanan dalam Undang-undang Dukungan Komprehensif Penyandang Disabilitas secara garis besar dibagi menjadi manfaat dukungan kemandirian dan usaha dukungan kehidupan komunitas."],
  ["このうち「短期入所」は、自立支援給付の中の「介護給付」に位置づけられているサービスです。", "Di antaranya, short stay adalah layanan yang ditempatkan sebagai manfaat kaigo di dalam manfaat dukungan kemandirian."],
  ["短期入所は、在宅での介護が一時的に難しいときや、家族の休息（レスパイト）を目的として利用されます。", "Short stay digunakan ketika kaigo di rumah sementara sulit dilakukan atau untuk tujuan istirahat keluarga, yaitu respite."],
  ["制度の分類をしっかり整理しておくことが大切ですね。", "Penting untuk menyusun dan memahami klasifikasi sistem ini dengan baik."],
])}
${choice("1", "介護給付費の支給を受けるときに、障害支援区分の認定は不要である。", "SALAH", [
  ["介護給付を受けるには、障害支援区分の認定が必要となります。", "Untuk menerima manfaat kaigo, diperlukan sertifikasi kategori dukungan disabilitas."],
  ["どのくらいの支援が求められているかを、客観的に評価するための基準として用いられるため、認定は省略できません。", "Karena sertifikasi ini dipakai sebagai standar untuk menilai secara objektif seberapa besar dukungan yang dibutuhkan, proses sertifikasi tidak bisa dihilangkan."],
])}
${choice("2", "短期入所は介護給付の1つである。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["短期入所は、本人の心身状態や家庭の事情などに応じて、施設で短期間の生活支援を受けられるサービスとして提供されています。", "Short stay disediakan sebagai layanan ketika seseorang bisa menerima dukungan kehidupan jangka pendek di fasilitas sesuai kondisi fisik mental orang tersebut atau keadaan keluarga."],
  ["自宅での生活を続けるための大切な支援の一つです。", "Ini adalah salah satu dukungan penting agar kehidupan di rumah dapat terus dilanjutkan."],
])}
${choice("3", "地域生活支援事業は、国が実施主体である。", "SALAH", [
  ["地域生活支援事業を実際に運営するのは、市町村が中心となる自治体単位です。", "Yang benar-benar menjalankan usaha dukungan kehidupan komunitas adalah unit pemerintah daerah dengan kota/desa sebagai pusatnya."],
  ["国は制度設計や財政的な支援を行いますが、現場での実施は市町村が担っています。", "Negara membuat rancangan sistem dan memberi dukungan keuangan, tetapi pelaksanaan di lapangan ditanggung oleh kota/desa."],
])}
${choice("4", "自立支援給付は応益負担である。", "SALAH", [
  ["原則として、自立支援給付は「応能負担」、つまり所得に応じた負担となっています。", "Pada prinsipnya, manfaat dukungan kemandirian memakai beban sesuai kemampuan, yaitu beban biaya sesuai penghasilan."],
  ["「応益負担」と書かれていたら、ひっかけの可能性があると考えたほうが良いでしょう。", "Jika tertulis beban sesuai manfaat, sebaiknya anggap itu kemungkinan jebakan."],
])}
${choice("5", "行動援護は訓練等給付の1つである。", "SALAH", [
  ["行動援護は、介護給付に該当する支援です。", "Dukungan perilaku termasuk dalam manfaat kaigo."],
  ["特に、著しい行動上の困難がある方に対して、外出時などに必要な支援を提供するためのサービスとして位置づけられています。", "Layanan ini terutama ditempatkan sebagai layanan untuk memberi dukungan yang diperlukan saat keluar rumah dan sebagainya bagi orang yang memiliki kesulitan perilaku yang mencolok."],
])}
${section("Kesimpulan", [
  ["この問題では、障害者総合支援法の「サービスの種類」と「分類の違い」を正確に理解しているかが問われています。", "Dalam soal ini, yang ditanyakan adalah apakah kita memahami dengan tepat jenis layanan dan perbedaan klasifikasi dalam Undang-undang Dukungan Komprehensif Penyandang Disabilitas."],
  ["特に、「自立支援給付」と「地域生活支援事業」のどちらに属するかや、介護給付と訓練等給付の区別は、よく出題されるポイントです。", "Khususnya, apakah suatu layanan termasuk manfaat dukungan kemandirian atau usaha dukungan kehidupan komunitas, serta perbedaan manfaat kaigo dan manfaat pelatihan, adalah poin yang sering keluar."],
  ["また、負担のしくみや実施主体の違いなど、似たような言葉でも意味が異なるものが多いため、文面だけで判断せず、制度全体のつながりを意識しながら読み取る力が大切です。", "Selain itu, banyak istilah yang mirip tetapi artinya berbeda, seperti mekanisme beban biaya dan pihak pelaksana, sehingga penting untuk tidak menilai dari kalimat saja dan membaca sambil menyadari hubungan sistem secara keseluruhan."],
  ["少しずつでもいいので、「なぜこの分類になるのか？」を自分の言葉で説明できるようにしてみてくださいね。", "Walaupun sedikit demi sedikit, cobalah agar bisa menjelaskan dengan kata-kata sendiri mengapa layanan ini masuk klasifikasi tersebut."],
  ["それが本番での確かな力になりますよ。", "Itu akan menjadi kemampuan yang kuat saat ujian sebenarnya."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-016": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「保育所等訪問支援は、保育所等を訪問し、障害のある児童が集団生活に適応できるように専門的な支援を行う」です。", "Jawaban yang benar adalah \"dukungan kunjungan ke tempat seperti hoikuen dilakukan dengan mengunjungi hoikuen dan tempat sejenis, lalu memberi dukungan profesional agar anak dengan disabilitas dapat menyesuaikan diri dalam kehidupan kelompok\"."],
  ["「障害児支援」は、障害のある子どもたちが、その年齢や発達段階に応じた適切な支援を受けながら、地域社会で安心して生活し、成長していくための大切なサービスです。", "Dukungan anak dengan disabilitas adalah layanan penting agar anak-anak dengan disabilitas dapat hidup dengan aman di masyarakat dan berkembang sambil menerima dukungan yang sesuai dengan usia dan tahap perkembangan mereka."],
  ["この分野では、「障害者総合支援法」とは別に「児童福祉法」に基づくサービスが中心となるんですよ。", "Dalam bidang ini, layanan yang menjadi pusatnya didasarkan pada Undang-undang Kesejahteraan Anak, berbeda dari Undang-undang Dukungan Komprehensif Penyandang Disabilitas."],
  ["特に、保育所等訪問支援がどのような役割を持つサービスなのかを理解しておくことは重要です。", "Khususnya, penting untuk memahami peran layanan dukungan kunjungan ke hoikuen dan tempat sejenis."],
  ["このサービスは、子どもたちが集団生活の中で直面する困難を軽減し、より良い社会性を育むための専門的なサポートを提供するものなんですね。", "Layanan ini memberi dukungan profesional untuk mengurangi kesulitan yang dihadapi anak-anak dalam kehidupan kelompok dan membantu membentuk kemampuan sosial yang lebih baik."],
])}
${choice("1", "サービスを受けるには、療育手帳の取得が必要である。", "SALAH", [
  ["障害児支援の利用には、療育手帳の有無は関係ありません。", "Untuk menggunakan dukungan anak dengan disabilitas, ada atau tidaknya buku penyandang disabilitas intelektual tidak menjadi syarat."],
  ["必要なのは、市町村による障害児支援の「支給決定」であり、手帳は手続きの条件にはなっていないのです。", "Yang diperlukan adalah keputusan pemberian layanan dukungan anak dengan disabilitas oleh kota/desa; buku tersebut bukan syarat prosedur."],
])}
${choice("2", "放課後等デイサービスは、子ども・子育て支援法に基づく支援である。", "SALAH", [
  ["このサービスは「児童福祉法」に基づいて実施されています。", "Layanan ini dilaksanakan berdasarkan Undang-undang Kesejahteraan Anak."],
  ["障害のある学齢期の子どもたちが、学校が終わった後や長いお休みの期間中に利用できるサービスですね。", "Ini adalah layanan yang dapat digunakan anak usia sekolah dengan disabilitas setelah sekolah selesai atau selama libur panjang."],
  ["名前に「子ども」が入っているからといって、子ども・子育て支援法と結びつけてしまうのはよくある誤解ですね。", "Karena namanya mengandung kata anak, menghubungkannya dengan Undang-undang Dukungan Anak dan Pengasuhan Anak adalah salah paham yang sering terjadi."],
])}
${choice("3", "障害児通所支援の利用には、障害児支援利用計画の作成は不要である。", "SALAH", [
  ["障害児通所支援を利用する際には、障害児支援利用計画の作成が必要です。", "Saat menggunakan dukungan anak dengan disabilitas tipe datang ke tempat layanan, perlu dibuat rencana penggunaan dukungan anak dengan disabilitas."],
  ["これは、サービスが子どもや家庭の希望に沿ったものとなるよう、ケアマネジメントに相当する計画として重要な役割を果たします。", "Rencana ini berperan penting sebagai rencana yang setara dengan care management agar layanan sesuai dengan harapan anak dan keluarga."],
])}
${choice("4", "障害児入所支援は、すべての市町村が実施主体である。", "SALAH", [
  ["入所系サービスの一部は、都道府県が実施主体となる場合もあります。", "Sebagian layanan tipe masuk fasilitas dapat memiliki prefektur sebagai pihak pelaksana."],
  ["実施責任が市町村に限られているわけではないことを押さえておきましょう。", "Pahami bahwa tanggung jawab pelaksanaan tidak selalu terbatas pada kota/desa."],
])}
${choice("5", "保育所等訪問支援は、保育所等を訪問し、障害のある児童が集団生活に適応できるように専門的な支援を行う。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["この支援では、子どもが集団生活の中で自信を持って過ごせるように、環境調整や関わり方へのアドバイスが行われます。", "Dalam dukungan ini, dilakukan penyesuaian lingkungan dan pemberian saran tentang cara berinteraksi agar anak dapat menjalani kehidupan kelompok dengan percaya diri."],
  ["「地域で育てる支援」の一環として、とても意義深い取り組みといえます。", "Sebagai bagian dari dukungan untuk membesarkan anak di komunitas, ini dapat disebut upaya yang sangat bermakna."],
])}
${section("Kesimpulan", [
  ["この問題では、「どの法律に基づいて、どのような支援が、どんな対象に提供されるのか」を見極める力が求められます。", "Dalam soal ini, dibutuhkan kemampuan menilai berdasarkan hukum apa, dukungan seperti apa, dan kepada sasaran seperti apa layanan diberikan."],
  ["特に保育所等訪問支援のように、名称だけでは内容がイメージしにくいサービスについては、その役割をしっかり把握しておきましょう。", "Khususnya untuk layanan seperti dukungan kunjungan ke hoikuen dan tempat sejenis yang sulit dibayangkan hanya dari namanya, pahami perannya dengan baik."],
  ["障害児支援サービスの多くは、「障害者総合支援法」ではなく「児童福祉法」に基づいています。", "Banyak layanan dukungan anak dengan disabilitas didasarkan pada Undang-undang Kesejahteraan Anak, bukan Undang-undang Dukungan Komprehensif Penyandang Disabilitas."],
  ["この違いはぜひ押さえておいてくださいね。", "Perbedaan ini perlu benar-benar dipahami."],
  ["制度の全体像に触れていく中で、言葉だけにとらわれず、その背景や現場の姿も想像してみることが大切です。", "Saat mempelajari gambaran keseluruhan sistem, penting untuk tidak terpaku pada istilah saja, tetapi juga membayangkan latar belakang dan kondisi lapangannya."],
  ["用語の暗記ではなく、「誰のために、どんな支援をしているのか？」と考えながら学ぶと、自然と知識が自分のものになっていきますよ。", "Jika belajar sambil berpikir untuk siapa dan dukungan apa yang diberikan, bukan sekadar menghafal istilah, pengetahuan akan lebih alami menjadi milik sendiri."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-017": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「『高齢者住まい法』に基づく、高齢者のための住まいである」です。", "Jawaban yang benar adalah \"hunian untuk lansia berdasarkan Undang-undang Hunian Lansia\"."],
  ["サービス付き高齢者向け住宅、通称「サ高住」は、高齢者の方が安心して暮らせる住まいの一つとして、最近とても増えているのをご存じでしょうか。", "Apakah Anda tahu bahwa rumah untuk lansia dengan layanan, biasa disebut sakoju, akhir-akhir ini semakin banyak sebagai salah satu hunian agar lansia bisa hidup dengan aman?"],
  ["この住まいは、ただの部屋というだけでなく、安否確認や生活相談サービスがついてくるのが大きな特徴なんですよ。", "Ciri besar hunian ini adalah bukan sekadar kamar, tetapi disertai layanan pengecekan keselamatan dan konsultasi kehidupan."],
  ["この問題では、サ高住がどんな法律に基づいていて、どんなサービスを受けられるのかを理解しているかがポイントになります。", "Dalam soal ini, poinnya adalah apakah kita memahami sakoju didasarkan pada hukum apa dan layanan seperti apa yang bisa diterima."],
  ["「高齢者住まい法」（正式名称は「高齢者の居住の安定確保に関する法律」）に基づいて登録されているという点は、サ高住の一番基本的なところなので、しっかり覚えておきましょう。", "Sakoju terdaftar berdasarkan Undang-undang Hunian Lansia, nama resminya Undang-undang tentang Penjaminan Stabilitas Hunian Lansia; ini adalah dasar paling penting, jadi ingatlah dengan baik."],
])}
${choice("1", "「高齢者住まい法」に基づく、高齢者のための住まいである。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["サ高住はまさにこの法律のもとで登録され、運営されます。", "Sakoju memang terdaftar dan dijalankan berdasarkan hukum ini."],
  ["介護施設とは異なり、自立した生活を基本としながらも、見守りがある点が特徴です。", "Berbeda dari fasilitas kaigo, cirinya adalah tetap berlandaskan kehidupan mandiri tetapi ada pemantauan."],
])}
${choice("2", "65歳以上の者が、市町村の措置によって入居する。", "SALAH", [
  ["サ高住は、本人の意思で契約し入居する民間の住宅であり、市町村の「措置」によって入所が決まるわけではありません。", "Sakoju adalah hunian swasta yang dikontrak dan ditempati berdasarkan kehendak orangnya sendiri, bukan tempat masuk yang diputuskan melalui tindakan administratif kota/desa."],
  ["措置入所が適用されるのは、たとえば養護老人ホームのように、老人福祉法に基づいて設置された福祉施設です。", "Masuk melalui tindakan administratif berlaku misalnya untuk fasilitas kesejahteraan yang didirikan berdasarkan Undang-undang Kesejahteraan Lansia, seperti panti lansia perlindungan."],
  ["市町村が生活上の困難などを判断し、公的に入所させる形をとります。", "Dalam bentuk itu, kota/desa menilai kesulitan hidup dan memasukkan orang secara publik ke fasilitas."],
  ["一方、サ高住は「高齢者住まい法」に基づく住宅であり、契約によって利用が成立します。", "Sebaliknya, sakoju adalah hunian berdasarkan Undang-undang Hunian Lansia, dan penggunaannya terjadi melalui kontrak."],
  ["この点は、介護保険施設とも異なり、あくまで民間の賃貸住宅に近い存在として理解しておくとよいでしょう。", "Poin ini juga berbeda dari fasilitas asuransi kaigo, jadi pahamilah sebagai sesuatu yang lebih dekat dengan rumah sewa swasta."],
])}
${choice("3", "認知症高齢者を対象とした、共同生活の住居である。", "SALAH", [
  ["この説明は、認知症対応型共同生活介護（グループホーム）に当てはまります。", "Penjelasan ini cocok untuk kaigo kehidupan bersama bagi demensia atau group home."],
  ["サ高住では、認知症の有無に関係なく、基本的に個室で生活する仕組みです。", "Di sakoju, terlepas dari ada tidaknya demensia, pada dasarnya penghuni hidup di kamar pribadi."],
])}
${choice("4", "食事サービスの提供が義務づけられている。", "SALAH", [
  ["食事サービスは提供されることもありますが、義務ではありません。", "Layanan makan kadang disediakan, tetapi bukan kewajiban."],
  ["入居者が選択して利用するもので、絶対に用意されているわけではないのです。", "Layanan itu dipilih dan digunakan oleh penghuni, jadi tidak selalu pasti tersedia."],
])}
${choice("5", "介護サービスの提供が義務づけられている。", "SALAH", [
  ["サ高住そのものが介護施設ではないため、介護サービスは必要に応じて外部と契約する形になります。", "Karena sakoju itu sendiri bukan fasilitas kaigo, layanan kaigo dikontrak dengan pihak luar sesuai kebutuhan."],
  ["施設のように常に介護が提供される場所ではない、という点が大きな違いです。", "Perbedaan besarnya adalah sakoju bukan tempat yang selalu menyediakan kaigo seperti fasilitas."],
])}
${section("Kesimpulan", [
  ["サ高住は「施設」ではなく、「住まい」です。", "Sakoju bukan fasilitas, tetapi hunian."],
  ["ですから、そこに暮らす高齢者は、必要なサービスを自分で選びながら生活を組み立てていくことになります。", "Karena itu, lansia yang tinggal di sana menyusun kehidupan mereka sambil memilih sendiri layanan yang diperlukan."],
  ["つい「高齢者が暮らす場所＝介護付き」と思い込んでしまいがちですが、サ高住はあくまでも自立を前提とした生活の場です。", "Kita mudah mengira tempat tinggal lansia berarti selalu disertai kaigo, tetapi sakoju tetap merupakan tempat hidup yang berasumsi pada kemandirian."],
  ["安否確認と生活相談の提供が義務で、それ以外は選択制という点を意識しておくと、他のサービスとの違いがはっきりしてきますよ。", "Jika memahami bahwa yang wajib adalah pengecekan keselamatan dan konsultasi kehidupan, sedangkan lainnya bersifat pilihan, perbedaannya dengan layanan lain akan lebih jelas."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-018": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「医療保険制度」です。", "Jawaban yang benar adalah sistem asuransi kesehatan."],
  ["Cさんは、休日に自宅で趣味の作業中に脳出血を発症し、救急車で運ばれました。", "Cさん mengalami pendarahan otak saat melakukan kegiatan hobi di rumah pada hari libur, lalu dibawa dengan ambulans."],
  ["このように、病気やケガで治療を受ける際に、基本的に利用するのが「医療保険制度」です。", "Saat menerima pengobatan karena penyakit atau cedera seperti ini, sistem yang pada dasarnya digunakan adalah sistem asuransi kesehatan."],
  ["私たちは、会社員なら健康保険、自営業者なら国民健康保険といったように、いずれかの医療保険に入っていますよね。", "Kita biasanya masuk salah satu asuransi kesehatan, misalnya karyawan memakai asuransi kesehatan perusahaan dan pekerja mandiri memakai asuransi kesehatan nasional."],
  ["そのおかげで、医療費のほんの一部を自己負担するだけで済む仕組みになっています。", "Berkat itu, sistemnya membuat kita hanya perlu menanggung sebagian kecil biaya medis sendiri."],
  ["この問題では、Cさんが「休日に自宅で」「趣味の作業中」に病気になったという点がポイントになります。", "Dalam soal ini, poinnya adalah Cさん jatuh sakit di rumah pada hari libur saat melakukan kegiatan hobi."],
  ["これが「仕事中」や「通勤中」であれば、また別の制度が適用される可能性も出てくるため、状況をよく読み取ることが大切ですよ。", "Jika terjadi saat bekerja atau saat perjalanan kerja, sistem lain mungkin berlaku, sehingga penting membaca situasinya dengan baik."],
])}
${choice("1", "介護保険制度", "SALAH", [
  ["介護保険は、要介護や要支援と認定された人が、介護サービスを利用する際に適用されます。", "Asuransi kaigo berlaku ketika orang yang disertifikasi butuh kaigo atau butuh dukungan menggunakan layanan kaigo."],
  ["Cさんはまだ治療の段階にあり、対象にはなりません。", "Cさん masih berada pada tahap pengobatan, sehingga belum menjadi sasaran sistem ini."],
])}
${choice("2", "労働者災害補償保険制度", "SALAH", [
  ["労災保険は、仕事中や通勤中のけがや病気に対して適用されます。", "Asuransi kecelakaan kerja berlaku untuk cedera atau penyakit saat bekerja atau saat perjalanan kerja."],
  ["Cさんのように、自宅で趣味の作業中に発症したケースでは対象になりません。", "Dalam kasus seperti Cさん yang jatuh sakit saat melakukan hobi di rumah, sistem ini tidak menjadi sasaran."],
])}
${choice("3", "雇用保険制度", "SALAH", [
  ["雇用保険は、主に失業や休業に備えるための制度です。", "Asuransi ketenagakerjaan terutama merupakan sistem untuk menghadapi pengangguran atau cuti kerja."],
  ["医療費の支払いには使えません。", "Sistem ini tidak dipakai untuk membayar biaya medis."],
])}
${choice("4", "医療保険制度", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["日常生活で起きた病気やけがの治療費は、すべてこの制度によって支えられています。", "Biaya pengobatan untuk penyakit atau cedera yang terjadi dalam kehidupan sehari-hari didukung oleh sistem ini."],
  ["会社員であれば健康保険、自営業者なら国民健康保険が適用されます。", "Jika karyawan, asuransi kesehatan perusahaan berlaku; jika pekerja mandiri, asuransi kesehatan nasional berlaku."],
])}
${choice("5", "年金制度", "SALAH", [
  ["年金は、老後の生活費や障害・遺族への保障を目的とした制度です。", "Pensiun adalah sistem yang bertujuan menjamin biaya hidup masa tua serta perlindungan untuk disabilitas dan keluarga yang ditinggalkan."],
  ["医療費そのものには関与しません。", "Sistem ini tidak terlibat langsung dalam biaya medis itu sendiri."],
])}
${section("Kesimpulan", [
  ["「いつ、どこで、何をしていたときに起きたのか」を意識して制度を判断することが大切です。", "Penting menilai sistem dengan memperhatikan kapan, di mana, dan saat melakukan apa kejadian itu terjadi."],
  ["仕事中なら労災、介護サービス利用時なら介護保険ですが、今回のように私的な時間の発症で治療を受ける場面では、迷わず医療保険を選べるようにしておきたいですね。", "Jika terjadi saat bekerja maka asuransi kecelakaan kerja, jika saat memakai layanan kaigo maka asuransi kaigo, tetapi pada kasus sakit saat waktu pribadi seperti ini, kita perlu bisa memilih asuransi kesehatan tanpa ragu."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-019": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「扁桃体（へんとうたい）」です。", "Jawaban yang benar adalah amigdala."],
  ["脳には、色々な機能が特定の場所に集まって働いています。", "Di otak, berbagai fungsi bekerja dengan berkumpul pada lokasi tertentu."],
  ["これを「機能局在」と呼びます。", "Hal ini disebut lokalisasi fungsi."],
  ["扁桃体は、脳の奥深くにある小さなアーモンドのような形をした神経細胞の集まりです。", "Amigdala adalah kumpulan sel saraf berbentuk seperti almond kecil yang berada jauh di dalam otak."],
  ["恐怖や不安、喜びといった情動の処理や、その情動を伴う記憶の形成に深く関わっていることが知られています。", "Amigdala diketahui sangat berkaitan dengan pemrosesan emosi seperti takut, cemas, dan senang, serta pembentukan ingatan yang disertai emosi tersebut."],
  ["たとえば、怖い経験を思い出したときにドキドキする感覚も、扁桃体の働きによるものなんですね。", "Misalnya, rasa berdebar saat mengingat pengalaman menakutkan juga terjadi karena kerja amigdala."],
])}
${choice("1", "扁桃体（へんとうたい）", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["情動の中心的な役割を担っており、恐怖や怒りなどに対する反応や、記憶との結びつきにも関与します。", "Amigdala memegang peran pusat dalam emosi dan terlibat dalam respons terhadap rasa takut, marah, dan hubungan emosi dengan ingatan."],
])}
${choice("2", "小脳", "SALAH", [
  ["小脳は、主に運動の調整や体のバランスを保つこと、そして姿勢の制御に関わっています。", "Serebelum terutama berhubungan dengan pengaturan gerak, menjaga keseimbangan tubuh, dan pengendalian postur."],
  ["情動とは関係がありません。", "Ini tidak berkaitan dengan emosi."],
])}
${choice("3", "下垂体", "SALAH", [
  ["下垂体はホルモンの分泌をコントロールしており、身体の内分泌機能に関わる器官です。", "Kelenjar pituitari mengontrol sekresi hormon dan merupakan organ yang berkaitan dengan fungsi endokrin tubuh."],
  ["感情の処理とは直接つながっていません。", "Ini tidak langsung berhubungan dengan pemrosesan emosi."],
])}
${choice("4", "海馬", "SALAH", [
  ["記憶の形成に大きく関わる場所ですが、情動の中心というわけではありません。", "Hipokampus sangat berkaitan dengan pembentukan ingatan, tetapi bukan pusat emosi."],
  ["扁桃体とは近い位置にありますが、役割が異なります。", "Letaknya dekat dengan amigdala, tetapi perannya berbeda."],
])}
${choice("5", "視床下部", "SALAH", [
  ["視床下部は、体温や睡眠、食欲といった自律的な機能を調整しています。", "Hipotalamus mengatur fungsi otonom seperti suhu tubuh, tidur, dan nafsu makan."],
  ["情動と間接的に関係する部分はありますが、中心とは言えません。", "Ada bagian yang berhubungan tidak langsung dengan emosi, tetapi tidak dapat disebut pusat emosi."],
])}
${section("Kesimpulan", [
  ["海馬や視床下部も「感情と何か関係がありそう」と感じやすいですが、恐怖や不安などの感情を直接的に処理するのは扁桃体です。", "Hipokampus dan hipotalamus memang mudah terasa seolah berhubungan dengan emosi, tetapi yang langsung memproses emosi seperti takut dan cemas adalah amigdala."],
  ["つい混同しがちなところなので、「感情＝扁桃体」とイメージで覚えておくと安心ですね。", "Karena bagian ini mudah tertukar, lebih aman mengingat dengan gambaran emosi sama dengan amigdala."],
  ["この問題は、脳の主要な部位とそれぞれの働きを理解しているかどうかが鍵となります。", "Kunci soal ini adalah apakah kita memahami bagian utama otak dan fungsi masing-masing."],
  ["特に、人間の感情や行動に深く関わる大脳辺縁系（だいのうへんえんけい）の構造は、介護福祉士としてぜひ知っておきたい知識ですよ。", "Khususnya, struktur sistem limbik yang sangat berkaitan dengan emosi dan perilaku manusia adalah pengetahuan yang perlu diketahui sebagai kaigo fukushishi."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-020": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「三叉神経（さんさしんけい）」です。", "Jawaban yang benar adalah saraf trigeminal."],
  ["脳神経は、脳から直接出て、顔や首、内臓など、さまざまな体の部分の感覚や動き、分泌などをコントロールする神経であり、全部で12対もあるんですよ。", "Saraf kranial adalah saraf yang keluar langsung dari otak dan mengontrol sensasi, gerakan, sekresi, dan sebagainya pada berbagai bagian tubuh seperti wajah, leher, dan organ dalam; jumlahnya ada 12 pasang."],
  ["顔の感覚に関わる神経といえば、三叉神経です。", "Saraf yang berkaitan dengan sensasi wajah adalah saraf trigeminal."],
  ["名前の通り、目の周り、頬、下顎の3つの領域に分かれて顔の感覚を伝えるので、「三叉」という名前がつけられているんです。", "Sesuai namanya, saraf ini terbagi menjadi tiga area, yaitu sekitar mata, pipi, dan rahang bawah, lalu menyampaikan sensasi wajah, sehingga disebut trigeminal atau bercabang tiga."],
  ["三叉神経は、額や頬、あごなど、顔の広い範囲の触覚や痛み、温度などを脳に伝える働きをしています。", "Saraf trigeminal berfungsi menyampaikan sentuhan, nyeri, suhu, dan sensasi lain dari area wajah yang luas seperti dahi, pipi, dan dagu ke otak."],
  ["また、噛むときに使う筋肉の動きも一部つかさどっているので、感覚と運動の両方に関与する神経だと覚えておくと役立ちます。", "Selain itu, saraf ini juga sebagian mengatur gerakan otot yang digunakan saat mengunyah, jadi berguna untuk mengingat bahwa saraf ini terlibat dalam sensasi dan gerakan."],
])}
${choice("1", "嗅神経", "SALAH", [
  ["文字通り、嗅覚、つまり「におい」を感じ取る神経です。", "Sesuai tulisannya, saraf olfaktorius adalah saraf untuk penciuman, yaitu merasakan bau."],
  ["顔の皮膚の感覚とは関係がありません。", "Ini tidak berkaitan dengan sensasi kulit wajah."],
])}
${choice("2", "三叉神経（さんさしんけい）", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["額、頬、あごの感覚を脳に伝える役割を担っています。", "Saraf ini berperan menyampaikan sensasi dahi, pipi, dan dagu ke otak."],
  ["顔の感覚に関して最も中心的な神経です。", "Ini adalah saraf paling utama untuk sensasi wajah."],
])}
${choice("3", "顔面神経", "SALAH", [
  ["顔の表情筋を動かす運動神経です。", "Saraf fasialis adalah saraf motorik yang menggerakkan otot ekspresi wajah."],
  ["笑ったり、怒ったり、目を閉じたりといった顔の複雑な動きに関わっています。", "Saraf ini berkaitan dengan gerakan wajah yang kompleks seperti tersenyum, marah, dan menutup mata."],
  ["一部で味覚や涙腺、唾液腺の分泌にも関わりますが、皮膚の感覚とは異なります。", "Sebagian juga berkaitan dengan pengecapan, kelenjar air mata, dan sekresi kelenjar ludah, tetapi berbeda dari sensasi kulit."],
])}
${choice("4", "迷走神経", "SALAH", [
  ["心臓、肺、胃腸など、内臓の働きを調整する神経で、自律神経の中でも広い範囲を支配しています。", "Saraf vagus mengatur kerja organ dalam seperti jantung, paru-paru, dan saluran cerna, serta menguasai area luas dalam sistem saraf otonom."],
  ["顔の感覚とは無関係です。", "Ini tidak berhubungan dengan sensasi wajah."],
])}
${choice("5", "舌下神経", "SALAH", [
  ["舌を動かすための運動神経です。", "Saraf hipoglosus adalah saraf motorik untuk menggerakkan lidah."],
  ["感覚には直接関与していません。", "Saraf ini tidak terlibat langsung dalam sensasi."],
])}
${section("Kesimpulan", [
  ["「顔面神経」と聞くと、顔の感覚も含まれているように思えますが、実際には表情を動かす運動の神経です。", "Saat mendengar saraf fasialis, kita mungkin merasa itu mencakup sensasi wajah, tetapi sebenarnya itu saraf gerak untuk menggerakkan ekspresi wajah."],
  ["触覚、痛覚など顔の感覚の担当は「三叉神経」とはっきり区別して覚えておくと、問題に迷いにくくなりますよ。", "Jika mengingat dengan jelas bahwa sentuhan, nyeri, dan sensasi wajah lainnya ditangani oleh saraf trigeminal, kita tidak mudah bingung dalam soal."],
], "kaigo-id-card kaigo-id-point")}
`),
};

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
let updated = 0;

for (const question of questions) {
  const render = manual[question.id];
  if (!render) continue;
  question.explanationHtml = render(question);
  updated += 1;
}

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} manual 2025 explanations.`);
