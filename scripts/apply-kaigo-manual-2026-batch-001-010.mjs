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
  "2026-001": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("社会福祉の理念を発展させた人物に関する問題です。", "Soal ini menanyakan tokoh yang mengembangkan konsep penting dalam kesejahteraan sosial."),
    sentence("人物名と提唱した理念を正しく結びつけることがポイントです。", "Kuncinya adalah mencocokkan tokoh dengan konsep yang benar.")
  ])}
  ${choice("Pilihan 1", "Bank-Mikkelsen mengusulkan Social Role Valorization", "is-wrong", [
    sentence("バンク−ミケルセンはノーマライゼーションの理念に関係する人物です。", "Bank-Mikkelsen berkaitan dengan konsep normalization, bukan Social Role Valorization.")
  ])}
  ${choice("Pilihan 2", "Nirje mengusulkan delapan prinsip normalization", "is-correct", [
    sentence("ニィリエはノーマライゼーションの8つの原理を提唱した人物です。", "Nirje adalah tokoh yang mengusulkan delapan prinsip normalization."),
    sentence("そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 3", "Wolfensberger mengusulkan reformasi Edel", "is-wrong", [
    sentence("ヴォルフェンスベルガーはソーシャルロール・バロリゼーションに関係する人物です。", "Wolfensberger berkaitan dengan Social Role Valorization."),
    sentence("エーデル改革を提唱した人物ではありません。", "Ia bukan tokoh yang mengusulkan reformasi Edel.")
  ])}
  ${choice("Pilihan 4", "Richmond mengusulkan tujuh prinsip casework", "is-wrong", [
    sentence("リッチモンドはケースワークの発展に大きく関わった人物です。", "Richmond memang tokoh penting dalam perkembangan casework."),
    sentence("しかし、ケースワークの7原則はバイスティックと結びつけて覚えます。", "Namun, tujuh prinsip casework dikaitkan dengan Biestek.")
  ])}
  ${choice("Pilihan 5", "Erikson mengusulkan ideologi independent living movement", "is-wrong", [
    sentence("エリクソンは心理社会的発達理論で知られる人物です。", "Erikson dikenal dengan teori perkembangan psikososial."),
    sentence("自立生活運動の理念を提唱した人物ではありません。", "Ia bukan tokoh yang mengusulkan ideologi independent living movement.")
  ])}
  `),

  "2026-002": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ALSの進行に伴う人工呼吸器の意思決定に関する問題です。", "Soal ini membahas pengambilan keputusan tentang ventilator pada ALS yang progresif."),
    sentence("本人の意思も家族の思いも大切なので、一方だけを押しつけず、話し合える場をつくることが重要です。", "Keinginan pasien dan perasaan keluarga sama-sama penting, sehingga yang tepat adalah menciptakan kesempatan untuk berdialog, bukan memaksakan salah satu pihak.")
  ])}
  ${choice("Pilihan 1", "Mengajak istri langsung menghormati keputusan A", "is-wrong", [
    sentence("Aさんの意思を尊重することは大切です。", "Menghormati keinginan A memang penting."),
    sentence("しかし、妻の気持ちを十分に受け止めずに結論へ進む対応になっています。", "Namun respons ini langsung menuju kesimpulan tanpa cukup menerima perasaan istri.")
  ])}
  ${choice("Pilihan 2", "Menyerahkan keputusan kepada dokter", "is-wrong", [
    sentence("医師の専門的助言は必要です。", "Saran medis dari dokter memang diperlukan."),
    sentence("しかし、本人と家族の意思決定を医師だけに任せるのは適切ではありません。", "Namun keputusan tentang hidup pasien tidak tepat jika diserahkan hanya kepada dokter.")
  ])}
  ${choice("Pilihan 3", "Mendukung pemasangan ventilator", "is-wrong", [
    sentence("妻の気持ちだけに寄り添い、Aさん本人の意思を軽視する対応です。", "Respons ini hanya mengikuti perasaan istri dan mengabaikan keinginan A sebagai pihak utama.")
  ])}
  ${choice("Pilihan 4", "Mengusulkan waktu untuk A dan istri saling membicarakan perasaan", "is-correct", [
    sentence("Aさんと妻が互いの思いを話し合う場をつくることが大切です。", "Yang penting adalah membuat kesempatan agar A dan istrinya dapat saling menyampaikan perasaan."),
    sentence("本人の自己決定を支えながら、家族の思いも受け止める対応です。", "Ini mendukung self-determination pasien sekaligus menerima perasaan keluarga.")
  ])}
  ${choice("Pilihan 5", "Mengarahkan ke informasi rumah sakit atau fasilitas", "is-wrong", [
    sentence("この場面の中心は入院先や施設探しではありません。", "Fokus situasi ini bukan mencari rumah sakit atau fasilitas."),
    sentence("まずは人工呼吸器について本人と妻が思いを共有することが必要です。", "Yang pertama diperlukan adalah A dan istrinya membicarakan perasaan mereka tentang ventilator.")
  ])}
  `),

  "2026-003": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護ロボットは職員を置き換えるためだけのものではありません。", "Robot perawatan bukan alat untuk sekadar menggantikan staf."),
    sentence("利用者の自立支援、QOL向上、職員の負担軽減などを目的に活用します。", "Robot digunakan untuk mendukung kemandirian pengguna, meningkatkan QOL, dan mengurangi beban staf.")
  ])}
  ${choice("Pilihan 1", "Standar jumlah staf dihapus", "is-wrong", [
    sentence("介護ロボットを導入しても、人員配置基準が撤廃されるわけではありません。", "Walaupun robot perawatan diterapkan, standar penempatan staf tidak otomatis dihapus.")
  ])}
  ${choice("Pilihan 2", "Cara pakai ditentukan oleh masing-masing staf", "is-wrong", [
    sentence("使用方法は施設のルールや安全管理に基づいて統一する必要があります。", "Cara penggunaan harus disatukan berdasarkan aturan fasilitas dan manajemen keselamatan.")
  ])}
  ${choice("Pilihan 3", "Diharapkan mendukung kemandirian dan meningkatkan kualitas hidup pengguna", "is-correct", [
    sentence("介護ロボットの導入は、利用者の自立支援や生活の質の向上につながることが期待されます。", "Penerapan robot perawatan diharapkan mendukung kemandirian dan meningkatkan kualitas hidup pengguna."),
    sentence("そのため、この選択肢が最も適切です。", "Karena itu, pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 4", "Tujuannya meminimalkan hubungan staf dan pengguna", "is-wrong", [
    sentence("介護ロボットは人との関わりをなくすためのものではありません。", "Robot perawatan bukan untuk menghilangkan hubungan manusia dalam care."),
    sentence("むしろ、必要な関わりをよりよくするために活用します。", "Justru robot dapat digunakan agar interaksi yang diperlukan menjadi lebih baik.")
  ])}
  ${choice("Pilihan 5", "巡回 tidak diperlukan lagi", "is-wrong", [
    sentence("ロボットを導入しても、職員による確認や巡回は必要です。", "Walaupun robot digunakan, pengecekan dan巡回 oleh staf tetap diperlukan.")
  ])}
  `),

  "2026-004": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("指定避難所では、要配慮者が情報を理解し、安全に生活できる支援が必要です。", "Di tempat evakuasi resmi, orang yang membutuhkan perhatian khusus perlu didukung agar dapat memahami informasi dan hidup dengan aman."),
    sentence("障害や高齢によって情報の受け取り方が異なるため、複数の方法で情報提供することが大切です。", "Karena cara menerima informasi berbeda menurut kondisi disabilitas atau usia lanjut, informasi perlu disampaikan dengan beberapa cara.")
  ])}
  ${choice("Pilihan 1", "Informasi memakai suara dan pictogram", "is-correct", [
    sentence("音声やピクトグラムを使うと、視覚や聴覚などの状況に応じて情報を伝えやすくなります。", "Dengan suara dan pictogram, informasi lebih mudah disampaikan sesuai kondisi penglihatan atau pendengaran."),
    sentence("要配慮者への生活支援として適切です。", "Ini tepat sebagai dukungan hidup bagi orang yang membutuhkan perhatian khusus.")
  ])}
  ${choice("Pilihan 2", "Tetap memakai sepatu di dalam避難所", "is-wrong", [
    sentence("土足で過ごすと衛生面や転倒リスクの問題があります。", "Memakai sepatu di dalam area tinggal dapat menimbulkan masalah kebersihan dan risiko jatuh.")
  ])}
  ${choice("Pilihan 3", "Makanan dibuat sama untuk semua orang demi kesetaraan", "is-wrong", [
    sentence("公平性は大切ですが、嚥下状態、アレルギー、病気などに応じた配慮が必要です。", "Kesetaraan memang penting, tetapi makanan perlu disesuaikan dengan kondisi menelan, alergi, penyakit, dan kebutuhan lainnya.")
  ])}
  ${choice("Pilihan 4", "Toilet jongkok lebih baik untuk pencegahan infeksi", "is-wrong", [
    sentence("要配慮者には和式便器が使いにくい場合があります。", "Toilet jongkok dapat sulit digunakan oleh orang yang membutuhkan perhatian khusus."),
    sentence("洋式や手すりなど、安全に使える環境が必要です。", "Diperlukan lingkungan yang aman, seperti toilet duduk dan pegangan.")
  ])}
  ${choice("Pilihan 5", "Ruang hidup dibatasi hanya pada area yang disekat", "is-wrong", [
    sentence("生活範囲を過度に限定すると、心身の負担や孤立につながります。", "Membatasi ruang hidup secara berlebihan dapat menambah beban fisik-mental dan menyebabkan isolasi.")
  ])}
  `),

  "2026-005": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ユニバーサルデザインは、できるだけ多くの人が使いやすいように考えるデザインです。", "Universal design adalah desain yang dibuat agar mudah digunakan oleh sebanyak mungkin orang."),
    sentence("特定の人だけではなく、年齢や障害の有無に関わらず使いやすいことを目指します。", "Tujuannya bukan hanya untuk kelompok tertentu, tetapi agar mudah digunakan tanpa memandang usia atau ada tidaknya disabilitas.")
  ])}
  ${choice("Pilihan 1", "Membuat desain yang aman dan mudah digunakan", "is-correct", [
    sentence("安全で使いやすいことはユニバーサルデザインの基本的な考え方です。", "Aman dan mudah digunakan adalah prinsip dasar universal design.")
  ])}
  ${choice("Pilihan 2", "Ditujukan untuk lansia yang membutuhkan perawatan", "is-wrong", [
    sentence("ユニバーサルデザインは要介護高齢者だけを対象にするものではありません。", "Universal design tidak hanya ditujukan untuk lansia yang membutuhkan perawatan.")
  ])}
  ${choice("Pilihan 3", "Mengutamakan standarisasi daripada respons individual", "is-wrong", [
    sentence("標準化だけを優先するのではなく、多様な人が使いやすい柔軟性が大切です。", "Bukan standarisasi saja yang diutamakan, tetapi fleksibilitas agar berbagai orang dapat menggunakannya.")
  ])}
  ${choice("Pilihan 4", "Mengutamakan kemudahan operasi bagi care worker", "is-wrong", [
    sentence("介護福祉職だけでなく、利用するすべての人にとって使いやすいことが重要です。", "Yang penting adalah mudah digunakan oleh semua orang, bukan hanya care worker.")
  ])}
  ${choice("Pilihan 5", "Mengutamakan keindahan desain", "is-wrong", [
    sentence("美しさも要素の一つですが、最優先は安全性や使いやすさです。", "Keindahan bisa menjadi salah satu unsur, tetapi prioritas utama adalah keselamatan dan kemudahan penggunaan.")
  ])}
  `),

  "2026-006": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("知的障害があり、外出や買い物の場面で行動上の支援が必要な事例です。", "Ini kasus orang dengan disabilitas intelektual yang membutuhkan dukungan perilaku saat keluar dan berbelanja."),
    sentence("本人が自分でタオルを選ぶというこだわりを尊重しながら、安全に買い物へ行けるサービスを考えます。", "Kita perlu menghormati keinginan orang tersebut untuk memilih handuk sendiri, sambil memikirkan layanan agar ia dapat berbelanja dengan aman.")
  ])}
  ${choice("Pilihan 1", "同行援護", "is-wrong", [
    sentence("同行援護は主に視覚障害のある人の外出を支援するサービスです。", "同行援護 terutama mendukung keluar rumah bagi orang dengan gangguan penglihatan."),
    sentence("この事例の中心は知的障害による行動面の支援です。", "Fokus kasus ini adalah dukungan perilaku akibat disabilitas intelektual.")
  ])}
  ${choice("Pilihan 2", "自立訓練（機能訓練）", "is-wrong", [
    sentence("機能訓練は身体機能の維持・向上が目的です。", "Latihan fungsi bertujuan mempertahankan dan meningkatkan fungsi tubuh."),
    sentence("買い物同行の支援としては適切ではありません。", "Ini tidak tepat sebagai dukungan untuk pergi berbelanja.")
  ])}
  ${choice("Pilihan 3", "自発的活動支援", "is-wrong", [
    sentence("自発的活動支援は地域生活支援事業の一つですが、本人の買い物外出を直接支える選択肢としては不十分です。", "Dukungan aktivitas sukarela termasuk layanan dukungan kehidupan masyarakat, tetapi tidak cukup tepat sebagai dukungan langsung untuk pergi berbelanja.")
  ])}
  ${choice("Pilihan 4", "自立生活援助", "is-wrong", [
    sentence("自立生活援助は一人暮らしなど地域での生活を支えるサービスです。", "Dukungan hidup mandiri mendukung kehidupan di masyarakat, misalnya tinggal sendiri."),
    sentence("今回の目的は、本人が買い物に行けるようにすることです。", "Tujuan kasus ini adalah agar orang tersebut dapat pergi berbelanja.")
  ])}
  ${choice("Pilihan 5", "行動援護", "is-correct", [
    sentence("行動援護は、知的障害などにより行動上の困難がある人の外出や移動を支援します。", "行動援護 mendukung keluar rumah dan mobilitas orang yang memiliki kesulitan perilaku, misalnya karena disabilitas intelektual."),
    sentence("本人がなじみの店でタオルを選べるようにする支援として適切です。", "Ini tepat untuk mendukung orang tersebut agar dapat memilih handuk di toko yang biasa ia datangi.")
  ])}
  `),

  "2026-007": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護保険制度における要支援者へのサービス内容を問う問題です。", "Soal ini menanyakan layanan untuk orang berstatus要支援 dalam sistem asuransi perawatan."),
    sentence("要支援者には、介護予防を目的としたサービスが利用できます。", "Orang berstatus要支援 dapat menggunakan layanan yang bertujuan pencegahan perawatan.")
  ])}
  ${choice("Pilihan 1", "夜間対応型訪問介護", "is-wrong", [
    sentence("夜間対応型訪問介護は要介護者向けの地域密着型サービスです。", "夜間対応型訪問介護 adalah layanan komunitas untuk orang berstatus要介護."),
    sentence("要支援者のサービスとしては適切ではありません。", "Ini tidak tepat sebagai layanan untuk orang berstatus要支援.")
  ])}
  ${choice("Pilihan 2", "介護予防住宅改修", "is-correct", [
    sentence("要支援者は、自宅で安全に移動するために介護予防住宅改修を利用できます。", "Orang berstatus要支援 dapat menggunakan renovasi rumah pencegahan perawatan agar dapat bergerak aman di rumah."),
    sentence("手すり設置や段差解消などが例になります。", "Contohnya pemasangan pegangan dan penghilangan perbedaan lantai.")
  ])}
  ${choice("Pilihan 3", "小規模多機能型居宅介護 untuk karaoke", "is-wrong", [
    sentence("小規模多機能型居宅介護は、通い・訪問・泊まりを組み合わせて生活を支えるサービスです。", "小規模多機能型居宅介護 menggabungkan layanan datang ke tempat, kunjungan, dan menginap untuk mendukung kehidupan."),
    sentence("趣味のカラオケに行く目的で利用するものではありません。", "Layanan ini bukan digunakan untuk tujuan pergi karaoke sebagai hobi.")
  ])}
  ${choice("Pilihan 4", "高齢者等終身サポート事業", "is-wrong", [
    sentence("身元保証や死後の財産処分は介護保険サービスの内容ではありません。", "Penjaminan identitas dan pengurusan harta setelah meninggal bukan isi layanan asuransi perawatan.")
  ])}
  ${choice("Pilihan 5", "日常生活自立支援事業", "is-wrong", [
    sentence("日常生活自立支援事業は福祉サービス利用援助や金銭管理などを支える制度です。", "日常生活自立支援事業 mendukung penggunaan layanan kesejahteraan dan pengelolaan uang."),
    sentence("介護保険制度のサービス内容として問われているため、この選択肢は適切ではありません。", "Karena soal menanyakan layanan dalam sistem asuransi perawatan, pilihan ini tidak tepat.")
  ])}
  `),

  "2026-008": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生活史を尊重した声かけでは、本人のこれまでの役割、地域とのつながり、望む暮らしを大切にします。", "Dalam komunikasi yang menghormati riwayat hidup, kita menghargai peran masa lalu, hubungan dengan masyarakat, dan cara hidup yang diinginkan orang tersebut."),
    sentence("Aさんは地域医療に貢献し、地域住民とのつながりを持ちながら自宅で暮らすことを望んでいます。", "A telah berkontribusi pada layanan medis setempat dan ingin tetap tinggal di rumah sambil menjaga hubungan dengan warga sekitar.")
  ])}
  ${choice("Pilihan 1", "Menitipkan tiga kucing kepada warga sekitar", "is-wrong", [
    sentence("猫との生活はAさんの暮らしの一部です。", "Hidup bersama kucing adalah bagian dari kehidupan A."),
    sentence("本人の意思を確認せずに手放す方向へ進めるのは適切ではありません。", "Tidak tepat mengarahkan agar A melepas kucingnya tanpa memastikan keinginannya.")
  ])}
  ${choice("Pilihan 2", "Memikirkan cara tetap tinggal di wilayah ini dengan bantuan tetangga", "is-correct", [
    sentence("地域住民とのつながりを活かし、Aさんが望む自宅生活を支える声かけです。", "Ini memanfaatkan hubungan dengan warga sekitar dan mendukung kehidupan di rumah yang diinginkan A."),
    sentence("生活史を尊重した対応として最も適切です。", "Ini paling tepat sebagai respons yang menghormati riwayat hidup A.")
  ])}
  ${choice("Pilihan 3", "Membiasakan diri menerima perawatan", "is-wrong", [
    sentence("本人の気持ちに寄り添うより、介護を受け入れるよう押しつける表現です。", "Kalimat ini lebih terkesan memaksa menerima perawatan daripada memahami perasaan A.")
  ])}
  ${choice("Pilihan 4", "Melupakan bahwa ia dulu dokter", "is-wrong", [
    sentence("医師として地域に貢献してきたことはAさんの大切な生活史です。", "Pengalaman sebagai dokter yang berkontribusi di masyarakat adalah riwayat hidup penting bagi A."),
    sentence("それを忘れるように言うのは尊重した対応ではありません。", "Menyuruhnya melupakan hal itu bukan respons yang menghormati.")
  ])}
  ${choice("Pilihan 5", "Menekankan kecemasan tinggal sendiri sampai akhir di rumah", "is-wrong", [
    sentence("不安を決めつける声かけになっています。", "Ini seperti menetapkan bahwa A pasti cemas."),
    sentence("本人の希望を支える方向の声かけではありません。", "Kalimat ini tidak mendukung keinginan A.")
  ])}
  `),

  "2026-009": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("在宅復帰に向けたカンファレンスでは、多職種の役割を正しく理解する必要があります。", "Dalam konferensi untuk kembali ke rumah, kita perlu memahami peran setiap profesi dengan benar."),
    sentence("自宅環境の確認や生活動作の調整には、作業療法士の関わりが重要です。", "Untuk mengecek lingkungan rumah dan menyesuaikan aktivitas kehidupan, keterlibatan occupational therapist penting.")
  ])}
  ${choice("Pilihan 1", "Dental hygienist membuat gigi palsu", "is-wrong", [
    sentence("義歯を作成するのは歯科医師や歯科技工士の役割です。", "Pembuatan gigi palsu adalah peran dokter gigi atau teknisi gigi."),
    sentence("歯科衛生士の主な役割は口腔衛生指導などです。", "Peran utama dental hygienist adalah bimbingan kebersihan mulut dan sejenisnya.")
  ])}
  ${choice("Pilihan 2", "Perawat meminjamkan kursi roda", "is-wrong", [
    sentence("車いすなど福祉用具の貸与は福祉用具専門相談員などが関わります。", "Peminjaman alat bantu seperti kursi roda melibatkan konsultan alat bantu kesejahteraan.")
  ])}
  ${choice("Pilihan 3", "Care manager membuat rencana home-visit care", "is-wrong", [
    sentence("介護支援専門員はケアプランを作成します。", "Care manager membuat care plan."),
    sentence("訪問介護計画は訪問介護事業所のサービス提供責任者などが作成します。", "Rencana home-visit care dibuat oleh service provision manager di kantor home-visit care.")
  ])}
  ${choice("Pilihan 4", "Konsultan alat bantu melakukan latihan fungsi tungkai", "is-wrong", [
    sentence("下肢の機能訓練は理学療法士などが中心に行います。", "Latihan fungsi tungkai terutama dilakukan oleh physiotherapist dan profesi terkait.")
  ])}
  ${choice("Pilihan 5", "Occupational therapist mengecek perbedaan tinggi di pintu masuk rumah", "is-correct", [
    sentence("作業療法士は、生活動作や住環境を確認し、在宅生活に必要な工夫を検討します。", "Occupational therapist mengecek aktivitas kehidupan dan lingkungan rumah, lalu mempertimbangkan penyesuaian yang diperlukan untuk hidup di rumah."),
    sentence("玄関の段差確認は在宅復帰支援として適切な役割です。", "Mengecek perbedaan tinggi di pintu masuk rumah adalah peran yang tepat dalam dukungan kembali ke rumah.")
  ])}
  `),

  "2026-010": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("リスクマネジメントでは、事故を個人の責任だけにせず、施設全体で予防・分析・改善を行います。", "Dalam risk management, kecelakaan tidak dilihat hanya sebagai tanggung jawab individu, tetapi dicegah, dianalisis, dan diperbaiki oleh seluruh fasilitas."),
    sentence("委員会や担当者の設置、記録、共有、再発防止が大切です。", "Hal penting adalah penetapan penanggung jawab dan komite, pencatatan, berbagi informasi, dan pencegahan berulang.")
  ])}
  ${choice("Pilihan 1", "Menempatkan penanggung jawab keselamatan dan mengadakan komite pencegahan kecelakaan secara berkala", "is-correct", [
    sentence("安全対策担当者を置き、事故発生予防のための委員会を定期的に開催することはリスクマネジメントとして適切です。", "Menempatkan penanggung jawab keselamatan dan mengadakan komite pencegahan kecelakaan secara berkala adalah risk management yang tepat.")
  ])}
  ${choice("Pilihan 2", "Keluhan keluarga diselesaikan care worker di tempat", "is-wrong", [
    sentence("苦情はその場の個人判断だけで処理せず、組織として記録・共有・対応する必要があります。", "Keluhan tidak boleh diselesaikan hanya berdasarkan keputusan individu di tempat; organisasi perlu mencatat, membagikan, dan merespons.")
  ])}
  ${choice("Pilihan 3", "Barang pribadi yang rusak diganti berdasarkan keputusan care worker", "is-wrong", [
    sentence("私物破損は自己判断で弁償せず、施設のルールに従って報告・対応します。", "Kerusakan barang pribadi tidak diganti berdasarkan keputusan sendiri, tetapi dilaporkan dan ditangani sesuai aturan fasilitas.")
  ])}
  ${choice("Pilihan 4", "Laporan insiden mandi diseragamkan secara lisan", "is-wrong", [
    sentence("インシデントは口頭だけでなく、記録として残し、職員間で共有することが重要です。", "Insiden tidak cukup disampaikan lisan; penting meninggalkan catatan dan membagikannya kepada staf.")
  ])}
  ${choice("Pilihan 5", "Menghindari ikut festival daerah untuk mencegah kecelakaan", "is-wrong", [
    sentence("事故防止のために生活や社会参加を過度に制限するのは適切ではありません。", "Membatasi kehidupan dan partisipasi sosial secara berlebihan demi mencegah kecelakaan tidak tepat."),
    sentence("リスクを評価し、安全に参加できる方法を考えることが大切です。", "Yang penting adalah menilai risiko dan mencari cara agar dapat berpartisipasi dengan aman.")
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
