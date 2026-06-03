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
    <p><strong>${title}</strong></p>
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
  "2025-061": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Mengisap dahak sambil memutar selang suction.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("口腔内の喀痰吸引は、介護福祉士が医師の指示のもと、安全に行う必要があり、粘膜損傷や感染のリスクを最小限に抑えるために正しい手技が求められます。", "Suction dahak di dalam rongga mulut harus dilakukan care worker berdasarkan instruksi dokter secara aman, dan teknik yang benar diperlukan untuk meminimalkan risiko luka mukosa dan infeksi.")
  ])}
  ${choice("Pilihan 1", "吸引圧は、利用者の体調によって介護福祉士が決める。", "is-wrong", [
    sentence("吸引圧は、あらかじめ医師の指示や施設の手順書で決められています。", "Tekanan suction sudah ditentukan sebelumnya oleh instruksi dokter atau prosedur fasilitas."),
    sentence("介護福祉士が独自に判断して吸引圧を変更することは認められていません。", "Care worker tidak diperbolehkan mengubah tekanan suction berdasarkan penilaian sendiri.")
  ])}
  ${choice("Pilihan 2", "吸引圧をかけた状態で、吸引チューブを挿入する。", "is-wrong", [
    sentence("吸引チューブを挿入するときは、吸引圧をかけずに口腔内へ入れます。", "Saat memasukkan selang suction, masukkan ke rongga mulut tanpa memberikan tekanan suction."),
    sentence("圧をかけたまま挿入すると、口腔内粘膜を傷つける可能性があります。", "Jika dimasukkan sambil diberi tekanan, mukosa rongga mulut dapat terluka.")
  ])}
  ${choice("Pilihan 3", "口蓋垂まで吸引チューブを挿入する。", "is-wrong", [
    sentence("口蓋垂の奥までチューブを挿入する必要はなく、かえって嘔吐反射や粘膜損傷を引き起こす危険があります。", "Tidak perlu memasukkan selang sampai ke belakang uvula; justru berisiko memicu refleks muntah dan luka mukosa.")
  ])}
  ${choice("Pilihan 4", "吸引チューブを回転させながら痰（たん）を吸引する。", "is-correct", [
    sentence("チューブを軽く回転させたり、動かしながら吸引することで、粘膜への吸着を防ぎ、効率的に痰を除去できます。", "Dengan memutar ringan atau menggerakkan selang saat suction, selang tidak menempel pada mukosa dan dahak dapat dikeluarkan lebih efektif."),
    sentence("また、吸引後はチューブ内の洗浄を行い、衛生管理を徹底することも大切です。", "Setelah suction, penting juga membersihkan bagian dalam selang dan menjaga kebersihan secara ketat.")
  ])}
  ${choice("Pilihan 5", "吸引後は洗浄水を吸引し、清浄綿でチューブを拭く。", "is-wrong", [
    sentence("吸引後は洗浄水を吸引してチューブ内部を洗浄するのは正しいですが、チューブの外側は通常消毒や交換を行います。", "Setelah suction, menyedot air pembersih untuk membersihkan bagian dalam selang memang benar, tetapi bagian luar selang biasanya didisinfeksi atau diganti.")
  ])}
  ${section("Kesimpulan", [
    sentence("喀痰吸引は、安全で確実に痰を除去するために、手順や方法に細心の注意が求められます。", "Suction dahak memerlukan perhatian sangat teliti pada prosedur dan metode agar dahak dapat dikeluarkan dengan aman dan pasti."),
    sentence("誤った手技は、粘膜損傷や感染のリスクを高めるため、正しい知識が必要です。", "Teknik yang salah meningkatkan risiko luka mukosa dan infeksi, sehingga pengetahuan yang benar diperlukan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-062": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Rasa perut kembung adalah sensasi perut terasa penuh atau tegang.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("消化器症状は、介護や医療の現場でも頻繁に見られ、体の異常を知らせる重要なサインです。", "Gejala pencernaan sering terlihat di bidang care dan medis, dan merupakan tanda penting yang memberi tahu adanya kelainan tubuh."),
    sentence("腹部膨満感は、腹部が張って苦しいと感じる状態で、腸内ガスや胃の働きなどが原因となります。", "Rasa perut kembung adalah kondisi perut terasa tegang dan tidak nyaman, biasanya disebabkan gas usus atau kerja lambung.")
  ])}
  ${choice("Pilihan 1", "腹部膨満感は、腹部が張る感覚のことである。", "is-correct", [
    sentence("腹部膨満感は、腹部が張って苦しい、または圧迫感があると感じる状態です。", "Rasa kembung adalah kondisi ketika perut terasa tegang, sesak, atau seperti tertekan."),
    sentence("ガスや液体の貯留、腸の運動異常などが原因で起こります。", "Ini terjadi karena penumpukan gas atau cairan, serta gangguan gerakan usus.")
  ])}
  ${choice("Pilihan 2", "しゃっくり（吃逆（きつぎゃく））は、胸膜の刺激で起こる現象である。", "is-wrong", [
    sentence("しゃっくりは、横隔膜のけいれん性収縮によって生じる現象です。", "Cegukan adalah fenomena yang terjadi karena kontraksi spasmodik diafragma."),
    sentence("胸膜の刺激ではなく、横隔神経の刺激が原因です。", "Penyebabnya adalah rangsangan saraf frenikus, bukan rangsangan pleura.")
  ])}
  ${choice("Pilihan 3", "胸やけは、飲食物による食道の熱傷のことである。", "is-wrong", [
    sentence("胸やけは、胃酸や胃内容物が食道に逆流して食道粘膜を刺激することにより、胸部に焼けるような感じがする症状です。", "Heartburn adalah gejala rasa terbakar di dada karena asam lambung atau isi lambung naik kembali ke esofagus dan merangsang mukosanya.")
  ])}
  ${choice("Pilihan 4", "げっぷ（噯気）は、咽頭にたまった空気が排出されることである。", "is-wrong", [
    sentence("げっぷは、胃にたまった空気が食道を通って口から排出される現象です。", "Sendawa adalah fenomena udara yang terkumpul di lambung keluar melalui esofagus dan mulut.")
  ])}
  ${choice("Pilihan 5", "嘔気（おうき）は、胃や腸の内容物が、食道を逆流して口外に吐き出されることである。", "is-wrong", [
    sentence("嘔気は、吐き気のことを指し、実際に嘔吐することではありません。", "Mual berarti rasa ingin muntah, bukan tindakan muntah itu sendiri.")
  ])}
  ${section("Kesimpulan", [
    sentence("消化器症状は頻繁に見られる症状なので、正しい理解と適切な対応が必要です。", "Gejala pencernaan sering terlihat, sehingga diperlukan pemahaman yang benar dan respons yang tepat."),
    sentence("症状の意味や原因を覚える必要があります。", "Makna dan penyebab gejala perlu diingat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-063": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Menyampaikan perasaan A kepada dokter dan perawat.</p>
  </section>
  ${section("Kondisi A", [
    sentence("Aさんは以下の状況です。", "A berada dalam situasi berikut."),
    sentence("・脳梗塞の後遺症で左片麻痺があり、施設で在宅復帰に向けたリハビリ中", "Ada hemiplegia kiri akibat sisa stroke infark serebral, dan sedang rehabilitasi di fasilitas untuk kembali ke rumah."),
    sentence("・嚥下障害がありため、経鼻経管栄養による栄養摂取", "Karena ada gangguan menelan, asupan gizi diberikan melalui nutrisi selang nasogastrik."),
    sentence("・経口摂取ができないことへの強い不満・ストレスがあり過去にチューブを抜去したことがある", "Ada ketidakpuasan dan stres kuat karena tidak bisa makan lewat mulut, dan dulu pernah melepas selang."),
    sentence("・「自分の口から食べたい。チューブを抜いてほしい」と訴えあり", "A mengatakan ingin makan dengan mulut sendiri dan ingin selangnya dilepas."),
    sentence("介護福祉士は、本人の意思を尊重し、チームにつなぐ役割があることがポイントです。", "Poinnya, care worker harus menghormati kehendak本人 dan menghubungkannya ke tim.")
  ])}
  ${choice("Pilihan 1", "チューブを抜かないようにAさんの右手を固定する。", "is-wrong", [
    sentence("身体拘束は原則禁止されています。", "Pengekangan fisik pada prinsipnya dilarang."),
    sentence("「緊急性」「一時性」「やむを得なさ」の３条件が必要です。", "Diperlukan tiga syarat: darurat, sementara, dan tidak dapat dihindari."),
    sentence("したがって、チームで検討し記録・計画を立てる必要があります。", "Karena itu, perlu dibahas oleh tim, dicatat, dan dibuat rencana.")
  ])}
  ${choice("Pilihan 2", "経管栄養が早く終わるように滴下速度を調節する。", "is-wrong", [
    sentence("滴下速度の調節は医療行為です。", "Mengatur kecepatan tetesan adalah tindakan medis."),
    sentence("介護福祉士が調節することは職務範囲を超えています。", "Care worker mengaturnya berarti melampaui ruang lingkup tugas.")
  ])}
  ${choice("Pilihan 3", "医師や看護師にAさんの思いを伝える。", "is-correct", [
    sentence("介護福祉士は、本人の意思や希望を尊重し、これを医療チームに伝えてチームケアに反映させる役割があります。", "Care worker berperan menghormati kehendak dan harapan本人, menyampaikannya kepada tim medis, dan memasukkannya ke team care."),
    sentence("チームで話し合い、改めて嚥下機能の評価を行ったり、経口摂取への可能性を検討するきっかけを作れます。", "Ini dapat menjadi pemicu tim berdiskusi, menilai ulang fungsi menelan, dan mempertimbangkan kemungkinan makan lewat mulut.")
  ])}
  ${choice("Pilihan 4", "Aさんに胃ろうの造設を提案する。", "is-wrong", [
    sentence("胃ろうの造設は医療行為の一環であり、医師が医学的評価を行った上で提案・説明すべきことです。", "Pembuatan gastrostomi adalah bagian tindakan medis, sehingga dokter harus mengusulkan dan menjelaskan setelah evaluasi medis."),
    sentence("また、Aさんの「口から食べたい」という希望とは一致していません。", "Selain itu, ini tidak sesuai dengan harapan A yang ingin makan dari mulut.")
  ])}
  ${choice("Pilihan 5", "Aさんに経口摂取を提案する。", "is-wrong", [
    sentence("経口摂取は、嚥下障害の状態やリスクを医師・言語聴覚士などの専門職が評価し、計画を立てた上で実施するものです。", "Makan lewat mulut harus dilakukan setelah dokter, terapis wicara, dan profesi terkait menilai kondisi serta risiko gangguan menelan lalu membuat rencana."),
    sentence("計画なしに提案すると、誤嚥や窒息のリスクにつながります。", "Jika diusulkan tanpa rencana, dapat menimbulkan risiko aspirasi dan tersedak.")
  ])}
  ${section("Kesimpulan", [
    sentence("本人の希望を尊重し、チームケアに生かし、安全かつ適切な方法でQOLの向上を目指すことが求められます。", "Diperlukan sikap menghormati harapan本人, memanfaatkannya dalam team care, dan meningkatkan QOL dengan cara aman serta tepat."),
    sentence("介護福祉士の職務範囲を守り、適切な連携・報告を心がけましょう。", "Jaga ruang lingkup tugas care worker dan biasakan koordinasi serta pelaporan yang tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-064": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Undang-Undang Asuransi Keperawatan membentuk sistem asuransi berdasarkan prinsip solidaritas bersama warga negara.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("介護福祉士は、支援の中で高齢者や障害者の権利擁護、福祉制度の理解、そして多職種・制度の連携が求められます。", "Dalam dukungan, care worker dituntut melakukan perlindungan hak lansia dan penyandang disabilitas, memahami sistem kesejahteraan, serta bekerja sama lintas profesi dan sistem."),
    sentence("そのため、主要な福祉関連法の理念や内容を理解しておくことが必要です。", "Karena itu, perlu memahami prinsip dan isi hukum kesejahteraan utama."),
    sentence("医療・福祉の役割分担に関わる法律問題は、職務範囲の理解を問われます。", "Soal hukum tentang pembagian peran medis dan kesejahteraan menanyakan pemahaman ruang lingkup tugas.")
  ])}
  ${choice("Pilihan 1", "「高齢者虐待防止法」は、福祉六法の1つである。", "is-wrong", [
    sentence("福祉六法とは、福祉制度の基盤となる法律のことです。", "Enam hukum kesejahteraan adalah hukum yang menjadi dasar sistem kesejahteraan."),
    sentence("「高齢者虐待防止法」は2005年に施行された比較的新しい法律です。", "Undang-Undang Pencegahan Kekerasan terhadap Lansia adalah hukum yang relatif baru dan berlaku sejak 2005.")
  ])}
  ${choice("Pilihan 2", "「障害者総合支援法」は、障害者基本計画の策定を義務づけている。", "is-wrong", [
    sentence("「障害者総合支援法」は、障害者の日常生活や社会生活の総合的支援を目的とした法律で、基本計画策定の義務は含まれていません。", "Undang-Undang Dukungan Komprehensif Penyandang Disabilitas bertujuan mendukung kehidupan sehari-hari dan sosial penyandang disabilitas, dan tidak memuat kewajiban menyusun rencana dasar."),
    sentence("障害者基本計画の策定は、障害者基本法に規定されています。", "Penyusunan Rencana Dasar Penyandang Disabilitas diatur dalam Undang-Undang Dasar Penyandang Disabilitas.")
  ])}
  ${choice("Pilihan 3", "社会福祉法によって、社会福祉士の定義が規定されている。", "is-wrong", [
    sentence("社会福祉法は、社会福祉事業の組織や運営、地域福祉計画等の基本的な枠組みを定めた法律であり、社会福祉士の定義そのものは含まれていません。", "Undang-Undang Kesejahteraan Sosial mengatur kerangka dasar organisasi dan operasional usaha kesejahteraan sosial serta rencana kesejahteraan地域, tetapi tidak memuat definisi social worker bersertifikat itu sendiri."),
    sentence("社会福祉士の定義は「社会福祉士及び介護福祉士法」に規定されています。", "Definisi social worker diatur dalam Undang-Undang Social Worker dan Care Worker.")
  ])}
  ${choice("Pilihan 4", "介護保険法は、国民の共同連帯の理念に基づいて介護保険制度を設けている。", "is-correct", [
    sentence("介護保険法の理念の一つに、「国民の共同連帯の理念に基づく社会保険方式による介護保険制度」があります。", "Salah satu prinsip Undang-Undang Asuransi Keperawatan adalah sistem asuransi keperawatan berbasis asuransi sosial berdasarkan prinsip solidaritas bersama warga negara."),
    sentence("国民が保険料を負担し合い、介護が必要になったときに支え合う仕組みです。", "Ini adalah mekanisme warga saling menanggung premi dan saling mendukung saat membutuhkan care.")
  ])}
  ${choice("Pilihan 5", "医師法によって、介護福祉の業務の一部として医行為が認められている。", "is-wrong", [
    sentence("医師法は医師の資格・業務について定められていますが、介護福祉士の医療行為を認めているわけではありません。", "Undang-Undang Dokter mengatur kualifikasi dan tugas dokter, tetapi bukan berarti mengizinkan tindakan medis oleh care worker.")
  ])}
  ${section("Kesimpulan", [
    sentence("医療・福祉・介護の業務範囲に関する法律問題は、現場でも役割理解にも直結します。", "Soal hukum tentang ruang lingkup kerja medis, kesejahteraan, dan care berhubungan langsung dengan pemahaman peran di lapangan."),
    sentence("どの法律に何が定められているかを混合しないように整理して覚えましょう。", "Susun dan ingatlah apa yang diatur dalam hukum mana agar tidak tertukar.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-065": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Care worker tidak boleh melakukan tindakan yang merusak kepercayaan profesinya.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("社会福祉士及び介護福祉士法によって、社会福祉士と介護福祉士の責務が示されています。", "Undang-Undang Social Worker dan Care Worker menunjukkan tanggung jawab social worker dan care worker."),
    sentence("これに加えて、それぞれの職能団体が示す倫理綱領や行動規範なども併せて把握することが、福祉士としての適切な行動に繋がります。", "Selain itu, memahami kode etik dan pedoman perilaku yang ditunjukkan organisasi profesi masing-masing akan terhubung pada tindakan yang tepat sebagai pekerja kesejahteraan.")
  ])}
  ${choice("Pilihan 1", "資質向上のために、5年に1回、資格更新研修を受けなければならない。", "is-wrong", [
    sentence("介護福祉士も社会福祉士も更新制ではありません。", "Care worker dan social worker bukan sistem sertifikasi yang harus diperbarui."),
    sentence("5年に１回の資格更新研修があるのは、介護支援専門員（ケアマネジャー）です。", "Yang memiliki pelatihan pembaruan kualifikasi setiap 5 tahun adalah care manager.")
  ])}
  ${choice("Pilihan 2", "社会福祉士の業務を介護福祉士が行うことは禁じられている。", "is-wrong", [
    sentence("社会福祉士及び介護福祉士法第48条第1項で「社会福祉士でない者は、社会福祉士という名称を使用してはならない。」とされています。", "Pasal 48 ayat 1 Undang-Undang Social Worker dan Care Worker menyebutkan bahwa orang yang bukan social worker tidak boleh menggunakan nama social worker."),
    sentence("これは、社会福祉士は試験に合格して登録したものが、社会福祉士を名乗ることができるという名称独占資格であり、業務独占ではないため業務を無資格者や他の資格者が行うことを禁止されていません。", "Ini berarti social worker adalah kualifikasi monopoli nama, yaitu hanya orang yang lulus ujian dan terdaftar boleh memakai nama itu; karena bukan monopoli pekerjaan, orang tanpa kualifikasi atau pemilik kualifikasi lain tidak dilarang melakukan tugasnya."),
    sentence("介護福祉士も同様に48条第2項で「介護福祉士でない者は、介護福祉士という名称を使用してはならない。」名称独占資格であることが明記されています。", "Care worker juga sama; Pasal 48 ayat 2 menyatakan orang yang bukan care worker tidak boleh menggunakan nama care worker, sehingga jelas ini kualifikasi monopoli nama.")
  ])}
  ${choice("Pilihan 3", "介護福祉士の信用を傷つける行為をしてはならない。", "is-correct", [
    sentence("社会福祉士及び介護福祉士法第45条第1項に「社会福祉士又は介護福祉士は、社会福祉士又は介護福祉士の信用を傷つけるような行為をしてはならない。」と明記されています。", "Pasal 45 ayat 1 Undang-Undang Social Worker dan Care Worker jelas menyatakan bahwa social worker atau care worker tidak boleh melakukan tindakan yang merusak kepercayaan terhadap social worker atau care worker.")
  ])}
  ${choice("Pilihan 4", "介護福祉士は、その業を辞した後は秘密保持義務が解除される。", "is-wrong", [
    sentence("社会福祉士及び介護福祉士法第46条第1項に「社会福祉士又は介護福祉士は、正当な理由がなく、その業務に関して知り得た人の秘密を漏らしてはならない。社会福祉士又は介護福祉士でなくなつた後においても、同様とする。」と明記されています。", "Pasal 46 ayat 1 menyatakan bahwa social worker atau care worker tidak boleh membocorkan rahasia orang yang diketahui dalam tugasnya tanpa alasan sah, dan hal yang sama berlaku setelah tidak lagi menjadi social worker atau care worker."),
    sentence("尚、同法第50条第1項で「第46条の規定に違反した者は、一年以下の拘禁刑又は三十万円以下の罰金に処する。」とされています。", "Selain itu, Pasal 50 ayat 1 menyebutkan pelanggar Pasal 46 dikenai hukuman kurungan paling lama satu tahun atau denda paling banyak 300.000 yen."),
    sentence("更には、個人情報保護法違反に該当する場合は情報を漏洩した本人だけでなく、その人が所属する事業者（法人）も罰則の対象となる「両罰規定」が設けられて、さらに重い罰則が定められています。", "Jika juga termasuk pelanggaran Undang-Undang Perlindungan Informasi Pribadi, tidak hanya pelaku kebocoran tetapi juga badan usaha tempatnya bekerja dapat dihukum melalui ketentuan hukuman ganda, dengan sanksi yang lebih berat.")
  ])}
  ${choice("Pilihan 5", "介護福祉士国家試験に合格した日から、介護福祉士を名乗ることができる。", "is-wrong", [
    sentence("社会福祉士及び介護福祉士法第42条第1項に「介護福祉士となる資格を有する者が介護福祉士となるには、介護福祉士登録簿に、氏名、生年月日その他厚生労働省令で定める事項の登録を受けなければならない。」と明記されていて、試験合格後に登録をして初めて介護福祉士を名乗ることができます。", "Pasal 42 ayat 1 menyatakan bahwa orang yang memiliki kualifikasi menjadi care worker harus mendaftarkan nama, tanggal lahir, dan hal lain yang ditetapkan kementerian dalam daftar registrasi care worker; jadi setelah lulus ujian, baru dapat menyebut diri care worker setelah registrasi.")
  ])}
  `),

  "2025-066": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Mengajak A menyiapkan makan malam bersama care worker.</p>
  </section>
  ${section("Kondisi A", [
    sentence("Aさんの状況を整理しましょう。", "Mari susun kondisi A."),
    sentence("・血管性認知症で認知機能の低下が進行中", "A mengalami demensia vaskular dan penurunan fungsi kognitif sedang berkembang."),
    sentence("・夕方になると帰宅願望が強くなり、興奮して歩き回る", "Saat sore, keinginan pulang menjadi kuat, lalu A gelisah dan berjalan mondar-mandir."),
    sentence("・生活歴（料理が好き、娘と食事の準備が楽しみだった）", "Riwayat hidupnya: suka memasak dan dulu senang menyiapkan makanan bersama anak perempuan."),
    sentence("この状況では、本人の不安の軽減、安心感の提供、生活歴を活かしたケアが求められます。", "Dalam situasi ini, dibutuhkan care yang mengurangi kecemasan本人, memberi rasa aman, dan memanfaatkan riwayat hidupnya.")
  ])}
  ${choice("Pilihan 1", "居室に鍵をかけて、自室で過ごしてもらう。", "is-wrong", [
    sentence("居室に戻るように促しても、Aさんの帰宅願望や役割意識への不安が解消されないため、逆に不安や興奮を高める可能性があります。", "Walaupun diminta kembali ke kamar, keinginan pulang dan kecemasan A tentang perannya tidak terselesaikan, sehingga justru dapat meningkatkan kecemasan dan kegelisahan.")
  ])}
  ${choice("Pilihan 2", "介護福祉職と一緒に、夕食の準備をしてもらう。", "is-correct", [
    sentence("Aさんの生活歴（料理が好き、娘と食事の準備が楽しみだった）を活かした対応です。", "Ini adalah respons yang memanfaatkan riwayat hidup A: suka memasak dan senang menyiapkan makanan bersama anak."),
    sentence("役割を担っているという満足感・安心感を得ることで、不安や興奮が落ち着く可能性があります。", "Dengan merasakan kepuasan dan rasa aman karena memiliki peran, kecemasan dan kegelisahan dapat mereda."),
    sentence("認知症ケアでは、不安の背景にある本人の思いに寄り添う姿勢が基本です。", "Dalam care demensia, dasar sikapnya adalah mendampingi pikiran本人 yang ada di balik kecemasan.")
  ])}
  ${choice("Pilihan 3", "杖（つえ）を預かり、低めの丸椅子に座ってもらう。", "is-wrong", [
    sentence("身体拘束に近い発想であり、不安や興奮を逆に高める可能性があります。", "Ini adalah cara pikir yang dekat dengan pengekangan fisik dan dapat meningkatkan kecemasan serta kegelisahan.")
  ])}
  ${choice("Pilihan 4", "介護福祉職の判断で、向精神薬を服用してもらう。", "is-wrong", [
    sentence("向精神薬の服用は医師の判断であり、介護職が判断・指示することはできません。", "Penggunaan obat psikotropika adalah keputusan dokter; care worker tidak boleh menilai atau memerintahkannya.")
  ])}
  ${choice("Pilihan 5", "ここがAさんの自宅であることを、理解してもらう。", "is-wrong", [
    sentence("認知症の方に「現実を理解させようとする」説明は、かえって混乱や不安を招く恐れがあります。", "Menjelaskan dengan tujuan memaksa orang dengan demensia memahami realitas justru dapat menyebabkan kebingungan dan kecemasan.")
  ])}
  ${section("Kesimpulan", [
    sentence("「帰宅願望」「役割意識」に対し、安心感を与える活動への参加を促す対応が適切です。", "Untuk keinginan pulang dan kesadaran peran, respons yang tepat adalah mengajak ikut kegiatan yang memberi rasa aman."),
    sentence("認知症ケアの基本である「その人らしさを支える」姿勢が求められます。", "Diperlukan sikap mendukung kepribadian orang tersebut, yang merupakan dasar care demensia.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-067": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Pergi ke dementia cafe dan melakukan senam.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("ICFの主要な２つの構成要素に「活動」と「参加」があります。", "Dua komponen utama ICF adalah aktivitas dan partisipasi."),
    sentence("活動：個人が課題や行為を遂行すること", "Aktivitas berarti individu melaksanakan tugas atau tindakan."),
    sentence("参加：生活や社会の中で役割を果たすこと", "Partisipasi berarti menjalankan peran dalam kehidupan atau masyarakat."),
    sentence("この設問は、認知症の支援において活動と参加が関連しているものを選ぶことがポイントです。", "Poin soal ini adalah memilih hal yang berkaitan dengan aktivitas dan partisipasi dalam dukungan demensia.")
  ])}
  ${choice("Pilihan 1", "若年性アルツハイマー型認知症があり、治療している。", "is-wrong", [
    sentence("治療は健康状態への介入であり、直接の活動や参加とは言えません。", "Pengobatan adalah intervensi terhadap kondisi kesehatan, dan tidak dapat disebut aktivitas atau partisipasi secara langsung.")
  ])}
  ${choice("Pilihan 2", "認知症カフェに通い、体操をしている。", "is-correct", [
    sentence("認知症カフェという社会的な場に出かけ、体操という身体活動を行っています。", "Orang tersebut pergi ke tempat sosial bernama dementia cafe dan melakukan aktivitas fisik berupa senam."),
    sentence("つまり、認知症カフェに通うという社会的役割・場への関わり→参加", "Artinya, pergi ke dementia cafe sebagai keterlibatan pada peran dan tempat sosial adalah partisipasi."),
    sentence("体操をするという特定の行為の遂行→活動", "Melakukan tindakan tertentu berupa senam adalah aktivitas."),
    sentence("です。", "Itulah penjelasannya.")
  ])}
  ${choice("Pilihan 3", "近所に住む長男が、買物を代行している。", "is-wrong", [
    sentence("本人の活動・参加ではなく、家族による代行なので、不適切です。", "Ini bukan aktivitas atau partisipasi本人, tetapi pengganti yang dilakukan keluarga, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "自宅にある広い庭を、バリアフリー化している。", "is-wrong", [
    sentence("環境因子への介入であり、本人の活動や参加の実際の遂行ではありません。", "Ini adalah intervensi pada faktor lingkungan, bukan pelaksanaan nyata aktivitas atau partisipasi本人.")
  ])}
  ${choice("Pilihan 5", "見当識障害があり、GPS装置を身に着けている。", "is-wrong", [
    sentence("GPS装置の着用は補助的環境因子であり、活動や参加そのものではありません。", "Memakai perangkat GPS adalah faktor lingkungan bantu, bukan aktivitas atau partisipasi itu sendiri.")
  ])}
  ${section("Kesimpulan", [
    sentence("活動は「個人レベルでの遂行能力」、参加は「社会的・生活的な場面での役割」とされています。", "Aktivitas adalah kemampuan pelaksanaan pada level individu, sedangkan partisipasi adalah peran dalam situasi sosial dan生活."),
    sentence("認知症の人の支援では、活動と参加の両立がQOLの向上に重要です。", "Dalam dukungan bagi orang dengan demensia, keseimbangan aktivitas dan partisipasi penting untuk meningkatkan QOL.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-068": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Membersihkan kamar tidur dengan sapu bersama pengguna yang biasa menyapu.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、介護保険制度における訪問介護員の業務範囲に関する理解を問うものです。", "Soal ini menanyakan pemahaman tentang ruang lingkup tugas home helper dalam sistem asuransi keperawatan."),
    sentence("その業務内容には明確な範囲と制限があり、個人の趣味・嗜好や家族のための家事など、制度上認められないサービスは含まれません。", "Isi tugasnya memiliki batas dan larangan yang jelas; layanan yang tidak diakui sistem seperti hobi pribadi, preferensi pribadi, atau pekerjaan rumah untuk keluarga tidak termasuk.")
  ])}
  ${choice("Pilihan 1", "利用者が大切にしている庭の植木に、水やりをする。", "is-wrong", [
    sentence("生活援助には含まれず、趣味・嗜好や家族の利益にあたる場合が多いため、不適切です。", "Ini tidak termasuk bantuan生活, dan sering termasuk hobi, preferensi, atau keuntungan keluarga, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "利用者が長年飼っている猫のペットフードを、購入してくる。", "is-wrong", [
    sentence("たとえ利用者にとって大切なペットでも、サービス対象ではありません。", "Walaupun peliharaan itu penting bagi pengguna, ini bukan target layanan.")
  ])}
  ${choice("Pilihan 3", "掃き掃除をする習慣のある利用者と一緒に、寝室をほうきで掃除する。", "is-correct", [
    sentence("日常生活の自立支援の観点から、利用者と一緒に掃除を行うことは適切なサービスです。", "Dari sudut dukungan kemandirian kehidupan sehari-hari, membersihkan bersama pengguna adalah layanan yang tepat."),
    sentence("生活援助の中で、掃除・洗濯・調理なども家事支援が含まれており、その他にも利用者の能力に応じた共同作業も含まれます。", "Dalam bantuan生活, dukungan pekerjaan rumah seperti bersih-bersih, mencuci, dan memasak termasuk, dan kerja bersama sesuai kemampuan pengguna juga termasuk.")
  ])}
  ${choice("Pilihan 4", "利用者と一緒に、近所のラーメン屋に行く。", "is-wrong", [
    sentence("外出の付き添いは、通院などの必要性がある場合は介護保険で認められることがありますが、単なる外食は対象外です。", "Pendampingan keluar rumah dapat diakui asuransi keperawatan jika ada kebutuhan seperti pergi berobat, tetapi sekadar makan di luar bukan target layanan.")
  ])}
  ${choice("Pilihan 5", "利用者のクレジットカードを預かって、買物を代行する。", "is-wrong", [
    sentence("金銭や貴重品の管理・預かりは、トラブル防止の観点から業務として認められていません。", "Mengelola atau menitipkan uang dan barang berharga tidak diakui sebagai tugas karena alasan pencegahan masalah."),
    sentence("買い物代行は現金をその場で受け取って行う場合に限られます。", "Belanja pengganti terbatas pada kasus menerima uang tunai di tempat.")
  ])}
  ${section("Kesimpulan", [
    sentence("介護保険制度における訪問介護員のサービス内容は、利用者本人の自立支援と日常生活援助に限定されています。", "Isi layanan home helper dalam sistem asuransi keperawatan terbatas pada dukungan kemandirian pengguna本人 dan bantuan kehidupan sehari-hari."),
    sentence("業務範囲を正しく把握することは、訪問介護員として適切なサービス提供を行う上で重要です。", "Memahami ruang lingkup tugas dengan benar penting agar home helper dapat memberikan layanan yang tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-069": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Undang-Undang Keselamatan dan Kesehatan Kerja mewajibkan pemeriksaan kesehatan minimal setahun sekali.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この設問は、介護従事者を守る制度や制度内容に関する理解を問うものです。", "Soal ini menanyakan pemahaman tentang sistem dan isinya untuk melindungi pekerja care."),
    sentence("労働者の健康・安全・労働条件を守るため、さまざまな制度が整備されています。", "Berbagai sistem disiapkan untuk melindungi kesehatan, keselamatan, dan kondisi kerja pekerja."),
    sentence("これらの恩恵を受けつつ、権利や職場環境について理解しておく必要があります。", "Sambil menerima manfaatnya, perlu memahami hak dan lingkungan kerja.")
  ])}
  ${choice("Pilihan 1", "労働安全衛生法では、年に1回以上の健康診断を行うことを義務づけている。", "is-correct", [
    sentence("労働安全衛生法では、事業者に対し、労働者に対して年１回以上の定期健康診断を実施することを義務付けています。", "Undang-Undang Keselamatan dan Kesehatan Kerja mewajibkan pemberi kerja melakukan pemeriksaan kesehatan berkala kepada pekerja minimal setahun sekali."),
    sentence("これは労働者の健康保持や疾病の早期発見・予防を目的としています。", "Tujuannya adalah menjaga kesehatan pekerja serta menemukan dan mencegah penyakit sejak dini.")
  ])}
  ${choice("Pilihan 2", "労働者災害補償保険法では、労働時間、賃金、休暇などの労働条件を定めている。", "is-wrong", [
    sentence("労働時間や賃金、休暇といった労働条件は、労働基準法で定められている内容です。", "Kondisi kerja seperti jam kerja, upah, dan cuti diatur dalam Undang-Undang Standar Ketenagakerjaan.")
  ])}
  ${choice("Pilihan 3", "環境基本法では、快適な職場環境の形成の促進を定めている。", "is-wrong", [
    sentence("環境基本法は、国土や自然環境の保全、公害防止などに関する基本的な方針を定めた法律です。", "Undang-Undang Dasar Lingkungan mengatur kebijakan dasar tentang pelestarian wilayah nasional dan lingkungan alam serta pencegahan polusi.")
  ])}
  ${choice("Pilihan 4", "介護休業は、対象家族1名につき、毎年93日間を取得できる。", "is-wrong", [
    sentence("介護休業は、対象家族１名につき通算９３日まで取得できる制度です。", "Cuti care adalah sistem yang dapat diambil sampai total 93 hari untuk satu anggota keluarga sasaran."),
    sentence("「毎年」ではありません。", "Ini bukan setiap tahun.")
  ])}
  ${choice("Pilihan 5", "出生時育児休業は、子の出生後から8週間取得できる。", "is-wrong", [
    sentence("2022年に新設された出生時育児休業は、子の出生後8週間以内に最大4週間まで取得できる制度です。", "Cuti pengasuhan saat kelahiran yang baru dibuat pada 2022 adalah sistem yang dapat diambil maksimal 4 minggu dalam 8 minggu setelah anak lahir.")
  ])}
  ${section("Kesimpulan", [
    sentence("介護従事者を守るための法制度は、身体的・精神的な健康の確保、労働条件の適正化、家族介護や育児との両立支援など、さまざまな側面で整備されています。", "Sistem hukum untuk melindungi pekerja care disiapkan dalam berbagai aspek, seperti memastikan kesehatan fisik dan mental, menyesuaikan kondisi kerja, serta mendukung keseimbangan dengan perawatan keluarga dan pengasuhan anak.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-070": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Memeriksa penggunaan alat bantu agar B bisa makan sendiri.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("今後、国籍や人種など多様なバックグラウンドを持つ人が日本で生活をしていくことが予想されています。", "Ke depan, diperkirakan orang dengan latar belakang beragam seperti kewarganegaraan dan ras akan hidup di Jepang."),
    sentence("異なる文化で育った人の介護にはより一層の工夫が必要で、そこで、パーソンセンタードケアが重要となります。", "Care bagi orang yang tumbuh dalam budaya berbeda membutuhkan lebih banyak penyesuaian; di sinilah person-centered care menjadi penting."),
    sentence("パーソンセンタードケアは、認知症の人を病気の側面だけでなく、一人の人間として尊重し、その人らしさを支えることを目指すケアの考え方です。", "Person-centered care adalah cara pikir care yang tidak melihat orang dengan demensia hanya dari sisi penyakit, tetapi menghormatinya sebagai manusia dan mendukung kepribadiannya."),
    sentence("勿論、認知症の人だけでなく、ケアを必要としている人へのケアも含めて大切な考え方です。", "Tentu saja, ini bukan hanya untuk orang dengan demensia, tetapi juga penting untuk semua orang yang membutuhkan care."),
    sentence("また、「日本介護福祉士会倫理綱領」において、「人種、信条、性別、社会的身分、心身の状況や経済状況など、どのような理由であっても差別的な言動や不平等な取扱いを行うことはせず、すべての人の基本的人権を最大限に尊重し、擁護します」と明記されています。", "Dalam Kode Etik Japan Association of Certified Care Workers juga tertulis bahwa apa pun alasannya, seperti ras, kepercayaan, jenis kelamin, status sosial, kondisi fisik-mental, atau kondisi ekonomi, tidak boleh ada ucapan/tindakan diskriminatif atau perlakuan tidak setara, dan hak asasi dasar semua orang dihormati serta dilindungi semaksimal mungkin.")
  ])}
  ${choice("Pilihan 1", "入所中は母語を使わずに、日本語を話すように伝える。", "is-wrong", [
    sentence("問題文で、Bさんが日本語が十分に理解できていないとされています。", "Dalam soal disebutkan bahwa B belum cukup memahami bahasa Jepang."),
    sentence("コミュニケーションを少しでも円滑にするための工夫としてICT機器の活用（スマートフォンなどで翻訳アプリを利用）したり、ピクトグラムなどの絵カードなどが考えられます。", "Agar komunikasi sedikit lebih lancar, dapat dipikirkan penggunaan perangkat ICT seperti aplikasi penerjemah di smartphone, atau kartu gambar seperti piktogram.")
  ])}
  ${choice("Pilihan 2", "居室の床に布団を敷いて、寝起きができるようにする。", "is-wrong", [
    sentence("身体機能面での不適切さ", "Ini tidak tepat dari sisi fungsi tubuh."),
    sentence("立ち上がりが不安定なBさんには、ベッドの方がスムーズに立ち上がり動作ができます。", "B yang berdirinya tidak stabil akan lebih mudah melakukan gerakan berdiri dari tempat tidur."),
    sentence("床に布団を敷いた状態にすることは、不適切です。", "Membuat kondisi tidur di futon di lantai tidak tepat."),
    sentence("文化的配慮での不適切さ", "Ini juga tidak tepat dari sisi pertimbangan budaya."),
    sentence("また、ベッドで就寝する文化であるヨーロッパで生まれ育ったBさんに日本的文化である床に布団を敷くという支援は不適切です。", "Selain itu, bagi B yang lahir dan besar di Eropa dengan budaya tidur di tempat tidur, dukungan berupa futon di lantai sebagai budaya Jepang tidak tepat.")
  ])}
  ${choice("Pilihan 3", "自分で食事ができるように、自助具の使用状況を確認する。", "is-correct", [
    sentence("在宅復帰を目指すには、自力での食事摂取は重要な要素です。", "Untuk menargetkan kembali ke rumah, makan secara mandiri adalah unsur penting."),
    sentence("自助具がBさんに適しているか？必要な食事量が維持できているか？", "Perlu diperiksa apakah alat bantu diri sesuai untuk B dan apakah jumlah makan yang dibutuhkan dapat dipertahankan."),
    sentence("などの確認が必要です。", "Hal-hal seperti itu perlu dikonfirmasi.")
  ])}
  ${choice("Pilihan 4", "ほかの利用者と同じ時間に食べ終えるように伝える。", "is-wrong", [
    sentence("利用者を中心に考え、その心情や習慣を中心に考えるパーソンセンタードケアに沿って支援するなら、本人の食事を食べていた時間、食べたい時間に合わせるべきです。", "Jika mendukung sesuai person-centered care yang berpusat pada pengguna serta perasaan dan kebiasaannya, waktu makan harus disesuaikan dengan waktu ia biasa makan atau ingin makan."),
    sentence("ただし、厚生労働省通知の「大量調理施設衛生管理マニュアル」では、調理後の食品は、調理終了後から２時間以内に喫食することが望ましい。と明記されています。", "Namun dalam Manual Manajemen Higiene Fasilitas Memasak Massal dari kementerian, tertulis bahwa makanan setelah dimasak sebaiknya dikonsumsi dalam 2 jam setelah selesai dimasak."),
    sentence("介護老人保健施設はこのマニュアルを遵守する努力義務があります。", "Fasilitas kesehatan lansia memiliki kewajiban berupaya mematuhi manual ini."),
    sentence("本人のニーズと食品衛生面のバランスを考え、時には持参品や冷凍食品を提供するなどの工夫も必要です。", "Perlu mempertimbangkan keseimbangan antara kebutuhan本人 dan higiene makanan, dan kadang perlu penyesuaian seperti menyediakan makanan bawaan atau makanan beku.")
  ])}
  ${choice("Pilihan 5", "日本の生活に合わせるように、余暇活動の内容は介護福祉職が判断する。", "is-wrong", [
    sentence("利用者を中心に考え、その心情や習慣を中心に考えるパーソンセンタードケアに沿って支援するなら、Bさんの嗜好に合わせた余暇活動も必要です。", "Jika mendukung sesuai person-centered care, kegiatan waktu luang juga perlu disesuaikan dengan kesukaan B."),
    sentence("ただし、今後のBさんの日本での生活を豊かにするため、Bさんへ個別の配慮をした（日本の歌に母国語のフリガナなどの）日本文化に触れる余暇活動をすることは、効果的と考えられます。", "Namun, untuk memperkaya kehidupan B di Jepang ke depan, kegiatan waktu luang yang mengenalkan budaya Jepang dengan pertimbangan individual, misalnya memberi furigana bahasa ibu pada lagu Jepang, dapat dianggap efektif.")
  ])}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated++;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2025 explanations.`);
