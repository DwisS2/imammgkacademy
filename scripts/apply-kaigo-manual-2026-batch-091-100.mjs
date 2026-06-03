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
  "2026-091": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ソーシャルインクルージョンは、すべての人を社会の一員として包み込む考え方です。", "Social inclusion adalah cara berpikir yang merangkul semua orang sebagai anggota masyarakat."),
    sentence("障害のある人だけを別に扱うのではなく、障害のある人もない人も共に包摂する社会を目指します。", "Tujuannya bukan memisahkan orang dengan disabilitas, tetapi menciptakan masyarakat yang merangkul orang dengan dan tanpa disabilitas."),
    sentence("キーワードは『包摂』です。", "Kata kuncinya adalah inklusi atau 包摂.")
  ])}
  ${choice("Pilihan 1", "Masyarakat yang mengintegrasikan orang dengan dan tanpa disabilitas", "is-wrong", [
    sentence("統合は近い言葉ですが、ソーシャルインクルージョンの中心は包摂です。", "Integrasi memang mirip, tetapi inti social inclusion adalah inklusi/merangkul."),
    sentence("単に一緒にするだけでなく、排除されない社会をつくる考え方です。", "Bukan sekadar menyatukan, tetapi membangun masyarakat yang tidak mengecualikan siapa pun.")
  ])}
  ${choice("Pilihan 2", "Masyarakat yang melindungi dari pelanggaran hak", "is-wrong", [
    sentence("権利侵害から守ることは権利擁護の視点です。", "Melindungi dari pelanggaran hak adalah sudut pandang advokasi hak."),
    sentence("ソーシャルインクルージョンの説明としては限定的です。", "Ini terlalu terbatas sebagai penjelasan social inclusion.")
  ])}
  ${choice("Pilihan 3", "Masyarakat yang mendukung pengambilan keputusan", "is-wrong", [
    sentence("意思決定支援は、本人が自分で決めることを支える考え方です。", "Dukungan pengambilan keputusan adalah membantu orang menentukan pilihannya sendiri."),
    sentence("包摂社会そのものの説明ではありません。", "Ini bukan penjelasan langsung tentang masyarakat inklusif.")
  ])}
  ${choice("Pilihan 4", "Masyarakat yang memikirkan kepentingan terbaik", "is-wrong", [
    sentence("最善の利益は支援や判断の場面で大切な視点です。", "Kepentingan terbaik adalah sudut pandang penting dalam dukungan atau keputusan."),
    sentence("しかし、ソーシャルインクルージョンの中心語ではありません。", "Namun ini bukan kata inti social inclusion.")
  ])}
  ${choice("Pilihan 5", "Masyarakat yang merangkul orang dengan dan tanpa disabilitas", "is-correct", [
    sentence("障害のある人もない人も包摂する社会が、ソーシャルインクルージョンの考え方です。", "Masyarakat yang merangkul orang dengan dan tanpa disabilitas adalah konsep social inclusion."),
    sentence("そのため、この選択肢が最も適切です。", "Karena itu, pilihan ini paling tepat.")
  ])}
  `),

  "2026-092": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("知的障害は、発達期にあらわれる知的機能と適応行動の障害です。", "Disabilitas intelektual adalah gangguan fungsi intelektual dan perilaku adaptif yang muncul pada masa perkembangan."),
    sentence("原因が必ず明らかとは限らず、一般就労が不可能ともいえません。", "Penyebabnya tidak selalu jelas, dan bukan berarti pekerjaan umum mustahil."),
    sentence("支援の内容は、その人の能力や環境に合わせて考えます。", "Dukungan perlu disesuaikan dengan kemampuan dan lingkungan orang tersebut.")
  ])}
  ${choice("Pilihan 1", "Gangguan muncul pada masa perkembangan", "is-correct", [
    sentence("知的障害は発達期にあらわれることが特徴です。", "Ciri disabilitas intelektual adalah muncul pada masa perkembangan."),
    sentence("この記述が最も適切です。", "Pernyataan ini paling tepat.")
  ])}
  ${choice("Pilihan 2", "Penyebab selalu jelas", "is-wrong", [
    sentence("知的障害の原因は、必ず明らかになるとは限りません。", "Penyebab disabilitas intelektual tidak selalu dapat diketahui dengan jelas."),
    sentence("原因が不明な場合もあります。", "Ada kasus yang penyebabnya tidak diketahui.")
  ])}
  ${choice("Pilihan 3", "Pekerjaan umum mustahil", "is-wrong", [
    sentence("知的障害があっても、支援や環境調整によって一般就労できる人がいます。", "Orang dengan disabilitas intelektual tetap bisa bekerja di pekerjaan umum dengan dukungan dan penyesuaian lingkungan."),
    sentence("不可能と言い切るのは不適切です。", "Tidak tepat mengatakan mustahil.")
  ])}
  ${choice("Pilihan 4", "Tingkat療育手帳 ditentukan oleh障害支援区分", "is-wrong", [
    sentence("療育手帳の等級と障害支援区分は別の制度です。", "Tingkat療育手帳 dan障害支援区分 adalah sistem yang berbeda."),
    sentence("障害支援区分で療育手帳の等級を決めるわけではありません。", "Tingkat療育手帳 tidak ditentukan oleh障害支援区分.")
  ])}
  ${choice("Pilihan 5", "Tidak disertai keterlambatan perkembangan motorik", "is-wrong", [
    sentence("知的障害では、場合によって運動発達の遅れを伴うことがあります。", "Pada disabilitas intelektual, keterlambatan perkembangan motorik bisa menyertai pada beberapa kasus."),
    sentence("伴わないと言い切るのは適切ではありません。", "Tidak tepat menyatakan pasti tidak menyertai.")
  ])}
  `),

  "2026-093": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("脳血管障害は、脳梗塞や脳出血などにより脳が障害される病気です。", "Gangguan serebrovaskular adalah penyakit ketika otak terganggu akibat stroke iskemik, perdarahan otak, dan sejenisnya."),
    sentence("後遺症として片麻痺、言語障害、嚥下障害などが残ることがあります。", "Sebagai gejala sisa, dapat muncul hemiplegia, gangguan bahasa, gangguan menelan, dan lainnya."),
    sentence("片麻痺と言語障害の組み合わせから、脳の障害を考えるのがポイントです。", "Kombinasi hemiplegia dan gangguan bahasa mengarah pada gangguan otak.")
  ])}
  ${choice("Pilihan 1", "Gangguan serebrovaskular", "is-correct", [
    sentence("脳血管障害では、障害された脳の部位によって片麻痺や言語障害が残ることがあります。", "Pada gangguan serebrovaskular, hemiplegia atau gangguan bahasa dapat tersisa tergantung area otak yang terkena."),
    sentence("問題文の後遺症に最も合います。", "Ini paling sesuai dengan gejala sisa pada soal.")
  ])}
  ${choice("Pilihan 2", "Diabetes mellitus", "is-wrong", [
    sentence("糖尿病では、神経障害や網膜症、腎症などが問題になります。", "Pada diabetes, masalah yang sering muncul adalah neuropati, retinopati, nefropati, dan lainnya."),
    sentence("片麻痺や言語障害の代表的原因ではありません。", "Ini bukan penyebab khas hemiplegia dan gangguan bahasa.")
  ])}
  ${choice("Pilihan 3", "Cedera medula spinalis", "is-wrong", [
    sentence("脊髄損傷では、麻痺や感覚障害が起こりますが、言語障害は基本的な後遺症ではありません。", "Cedera medula spinalis dapat menyebabkan paralisis dan gangguan sensorik, tetapi gangguan bahasa bukan gejala sisa utamanya."),
    sentence("言語障害を伴う点から脳血管障害が適切です。", "Karena ada gangguan bahasa, gangguan serebrovaskular lebih tepat.")
  ])}
  ${choice("Pilihan 4", "COPD", "is-wrong", [
    sentence("慢性閉塞性肺疾患は呼吸器の病気です。", "COPD adalah penyakit sistem pernapasan."),
    sentence("息切れや咳、痰などが中心で、片麻痺や言語障害とは合いません。", "Gejala utamanya sesak, batuk, dan dahak; tidak sesuai dengan hemiplegia dan gangguan bahasa.")
  ])}
  ${choice("Pilihan 5", "Crohn disease", "is-wrong", [
    sentence("クローン病は消化管の炎症性疾患です。", "Crohn disease adalah penyakit inflamasi pada saluran cerna."),
    sentence("片麻痺や言語障害を伴う代表的な病態ではありません。", "Ini bukan kondisi khas yang menyebabkan hemiplegia dan gangguan bahasa.")
  ])}
  `),

  "2026-094": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("国際障害者年は1981年で、障害者の完全参加と平等がテーマでした。", "Tahun Penyandang Disabilitas Internasional adalah 1981, dengan tema partisipasi penuh dan kesetaraan."),
    sentence("これを契機に、日本でもノーマライゼーションの理念が徐々に浸透しました。", "Hal ini menjadi momentum masuknya konsep normalisasi secara bertahap di Jepang."),
    sentence("障害のある人も地域で普通の生活を送るという考え方が広がりました。", "Gagasan bahwa orang dengan disabilitas juga hidup normal di masyarakat mulai meluas.")
  ])}
  ${choice("Pilihan 1", "Pandangan melindungi penyandang sebagai orang lemah meluas", "is-wrong", [
    sentence("国際障害者年は、障害者を弱者として保護する考え方を広めたものではありません。", "Tahun ini bukan untuk menyebarkan pandangan bahwa penyandang disabilitas adalah orang lemah yang hanya dilindungi."),
    sentence("参加と平等、ノーマライゼーションが重要です。", "Yang penting adalah partisipasi, kesetaraan, dan normalisasi.")
  ])}
  ${choice("Pilihan 2", "Konsep normalisasi mulai meresap", "is-correct", [
    sentence("国際障害者年を契機に、ノーマライゼーションの理念が日本にも徐々に浸透しました。", "Tahun Penyandang Disabilitas Internasional menjadi momentum konsep normalisasi mulai meresap di Jepang."),
    sentence("この記述が最も適切です。", "Pernyataan ini paling tepat.")
  ])}
  ${choice("Pilihan 3", "Mengarah pada pembentukan Undang-Undang Kesejahteraan Fisik", "is-wrong", [
    sentence("身体障害者福祉法は1949年に制定されました。", "Undang-Undang Kesejahteraan Penyandang Disabilitas Fisik dibuat pada 1949."),
    sentence("1981年の国際障害者年より前です。", "Itu jauh sebelum tahun internasional 1981.")
  ])}
  ${choice("Pilihan 4", "Mulai pemberian layanan berdasarkan jenis disabilitas", "is-wrong", [
    sentence("障害種別ごとの制度は、国際障害者年を契機に始まったものではありません。", "Sistem berdasarkan jenis disabilitas bukan sesuatu yang baru dimulai karena tahun internasional tersebut."),
    sentence("問題の変化としてはノーマライゼーションが中心です。", "Perubahan yang dimaksud soal berpusat pada normalisasi.")
  ])}
  ${choice("Pilihan 5", "Berpindah dari措置制度 ke自立支援医療制度", "is-wrong", [
    sentence("措置制度から契約制度への移行や自立支援医療は、別の制度改正の流れです。", "Peralihan dari措置制度 ke sistem kontrak dan自立支援医療 adalah alur reformasi sistem yang berbeda."),
    sentence("国際障害者年を契機とする代表的変化ではありません。", "Ini bukan perubahan khas yang dipicu oleh tahun internasional tersebut.")
  ])}
  `),

  "2026-095": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ALSは運動ニューロンが障害され、全身の筋力低下が進行する難病です。", "ALS adalah penyakit sulit disembuhkan yang merusak neuron motorik dan menyebabkan kelemahan otot progresif."),
    sentence("嚥下に関わる筋肉が弱くなると、嚥下障害がみられます。", "Jika otot yang berkaitan dengan menelan melemah, muncul gangguan menelan."),
    sentence("一方で、感覚や眼球運動、排尿機能などは比較的保たれやすいとされます。", "Sebaliknya, sensasi, gerakan bola mata, dan fungsi berkemih relatif lebih sering tetap terjaga.")
  ])}
  ${choice("Pilihan 1", "Gangguan sensorik", "is-wrong", [
    sentence("ALSでは、感覚障害は通常みられにくいです。", "Pada ALS, gangguan sensorik biasanya sulit ditemukan."),
    sentence("主に運動機能が障害されます。", "Yang terutama terganggu adalah fungsi motorik.")
  ])}
  ${choice("Pilihan 2", "Inkontinensia", "is-wrong", [
    sentence("ALSでは排尿・排便機能は比較的保たれやすいとされます。", "Pada ALS, fungsi buang air kecil dan besar relatif sering tetap terjaga."),
    sentence("失禁は代表的症状ではありません。", "Inkontinensia bukan gejala khas.")
  ])}
  ${choice("Pilihan 3", "Gangguan menelan", "is-correct", [
    sentence("ALSでは嚥下に関わる筋肉が弱くなり、嚥下障害が起こることがあります。", "Pada ALS, otot yang berhubungan dengan menelan dapat melemah dan menyebabkan gangguan menelan."),
    sentence("誤嚥や栄養低下にも注意が必要です。", "Perlu waspada terhadap aspirasi dan penurunan nutrisi.")
  ])}
  ${choice("Pilihan 4", "Gangguan penglihatan", "is-wrong", [
    sentence("ALSでは眼球運動や視力は比較的保たれやすいとされます。", "Pada ALS, gerakan bola mata dan penglihatan relatif sering tetap terjaga."),
    sentence("視力障害は代表的症状ではありません。", "Gangguan penglihatan bukan gejala khas.")
  ])}
  ${choice("Pilihan 5", "Konstipasi", "is-wrong", [
    sentence("便秘が起こることはありますが、ALSによくみられる代表的症状としては嚥下障害が適切です。", "Konstipasi dapat terjadi, tetapi sebagai gejala khas ALS, gangguan menelan lebih tepat."),
    sentence("問題ではALSの特徴的症状を選びます。", "Soal meminta gejala khas ALS.")
  ])}
  `),

  "2026-096": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは長期入院から退院し、地域で一人暮らしを再開したいと希望しています。", "A ingin keluar dari rawat inap jangka panjang dan kembali hidup sendiri di masyarakat."),
    sentence("退院前に住居探しなど地域生活への移行を支援するのは、地域移行支援です。", "Dukungan sebelum keluar rumah sakit untuk mencari tempat tinggal dan berpindah ke kehidupan komunitas adalah 地域移行支援."),
    sentence("退院後の生活を定着させる地域定着支援とは時期と目的が異なります。", "Ini berbeda dari 地域定着支援 yang membantu mempertahankan kehidupan setelah tinggal di komunitas.")
  ])}
  ${choice("Pilihan 1", "Dukungan menetap di komunitas", "is-wrong", [
    sentence("地域定着支援は、地域生活を始めた後に緊急時対応などで生活を支える支援です。", "地域定着支援 adalah dukungan setelah mulai hidup di komunitas, seperti respons saat keadaan darurat."),
    sentence("Aさんはまだ退院前で、住居探しに不安があります。", "A masih sebelum keluar rumah sakit dan cemas mencari tempat tinggal.")
  ])}
  ${choice("Pilihan 2", "Dukungan hidup mandiri", "is-wrong", [
    sentence("自立生活援助は、一人暮らしなどをしている障害者に定期訪問などで生活を支えるサービスです。", "自立生活援助 mendukung penyandang disabilitas yang sudah hidup sendiri melalui kunjungan berkala dan sejenisnya."),
    sentence("退院前の地域生活への移行支援としては地域移行支援が適切です。", "Untuk dukungan perpindahan dari rumah sakit ke komunitas sebelum pulang, 地域移行支援 lebih tepat.")
  ])}
  ${choice("Pilihan 3", "Dukungan transisi ke komunitas", "is-correct", [
    sentence("地域移行支援は、入院・入所している人が地域生活へ移るための相談や住居確保などを支援します。", "地域移行支援 membantu konsultasi, pencarian tempat tinggal, dan hal lain agar orang yang dirawat/tinggal di fasilitas bisa pindah ke komunitas."),
    sentence("Aさんの希望に最も合う公的支援です。", "Ini dukungan publik yang paling sesuai dengan harapan A.")
  ])}
  ${choice("Pilihan 4", "生活介護", "is-wrong", [
    sentence("生活介護は、常時介護が必要な障害者に日中活動や介護を提供するサービスです。", "生活介護 menyediakan perawatan dan aktivitas siang hari bagi penyandang disabilitas yang membutuhkan perawatan terus-menerus."),
    sentence("住居探しや退院支援の中心ではありません。", "Ini bukan dukungan utama untuk mencari tempat tinggal atau keluar rumah sakit.")
  ])}
  ${choice("Pilihan 5", "同行援護", "is-wrong", [
    sentence("同行援護は、視覚障害のある人の外出を支援するサービスです。", "同行援護 adalah layanan pendampingan keluar rumah untuk orang dengan disabilitas penglihatan."),
    sentence("Aさんの統合失調症による退院支援とは合いません。", "Ini tidak sesuai dengan dukungan keluar rumah sakit untuk A dengan skizofrenia.")
  ])}
  `),

  "2026-097": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高次脳機能障害では、記憶障害、注意障害、遂行機能障害、社会的行動障害、病識低下などがみられます。", "Pada gangguan fungsi otak tinggi dapat muncul gangguan memori, perhatian, fungsi eksekutif, perilaku sosial, dan kurang kesadaran penyakit."),
    sentence("支援では、叱責や指摘を強めるより、環境調整や具体的な手がかりを用います。", "Dalam dukungan, lebih baik memakai penyesuaian lingkungan dan petunjuk konkret daripada memperkuat teguran atau kritik."),
    sentence("すぐ怒り出す社会的行動障害には、場面や話題を変えて落ち着ける支援が適切です。", "Untuk gangguan perilaku sosial berupa mudah marah, mengganti situasi atau topik agar emosi tenang adalah dukungan yang tepat.")
  ])}
  ${choice("Pilihan 1", "Hanya menjawab sekali saat bertanya berulang", "is-wrong", [
    sentence("記憶障害では、同じ質問を繰り返すことがあります。", "Pada gangguan memori, pertanyaan yang sama bisa diulang."),
    sentence("一度だけ答えるのではなく、メモや掲示などの手がかりを使って支援します。", "Bukan hanya menjawab sekali, tetapi gunakan petunjuk seperti catatan atau tulisan.")
  ])}
  ${choice("Pilihan 2", "Menegur keras setiap kali salah karena gangguan perhatian", "is-wrong", [
    sentence("注意障害でミスが多い人に強く注意すると、混乱や不安が強くなります。", "Menegur keras orang dengan gangguan perhatian yang sering salah dapat meningkatkan bingung dan cemas."),
    sentence("作業環境を整え、手順をわかりやすくする支援が必要です。", "Perlu mengatur lingkungan kerja dan membuat langkah lebih mudah dipahami.")
  ])}
  ${choice("Pilihan 3", "Mendorong agar melakukan dengan penilaian sendiri", "is-wrong", [
    sentence("遂行機能障害では、計画や手順を立てることが難しくなります。", "Pada gangguan fungsi eksekutif, sulit membuat rencana dan urutan langkah."),
    sentence("自分の判断だけを促すより、手順表や具体的指示が有効です。", "Daripada hanya menyuruh menilai sendiri, instruksi konkret atau daftar langkah lebih efektif.")
  ])}
  ${choice("Pilihan 4", "Mengubah situasi/topik agar emosi tenang", "is-correct", [
    sentence("社会的行動障害では、感情のコントロールが難しく、怒りやすくなることがあります。", "Pada gangguan perilaku sosial, kontrol emosi sulit dan orang bisa mudah marah."),
    sentence("場面や話題を変えて落ち着ける支援は適切です。", "Mengubah situasi atau topik agar tenang adalah dukungan yang tepat.")
  ])}
  ${choice("Pilihan 5", "Menunjukkan hal yang tidak bisa dilakukan", "is-wrong", [
    sentence("病識低下がある人にできないことを強く指摘すると、反発や不安につながります。", "Menunjukkan dengan keras hal yang tidak bisa dilakukan pada orang dengan kurang kesadaran penyakit dapat menimbulkan penolakan atau cemas."),
    sentence("本人が気づきやすいように、具体的で受け入れやすい支援を行います。", "Berikan dukungan konkret dan mudah diterima agar orang tersebut dapat menyadari secara bertahap.")
  ])}
  `),

  "2026-098": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("補装具は、身体機能を補い、日常生活や社会生活をしやすくするための用具です。", "Prosthetic/orthotic assistive devices atau 補装具 adalah alat untuk melengkapi fungsi tubuh dan memudahkan kehidupan sehari-hari serta sosial."),
    sentence("電動車椅子は、障害者総合支援法に規定する補装具に含まれます。", "Kursi roda elektrik termasuk 補装具 dalam Undang-Undang Dukungan Komprehensif Penyandang Disabilitas."),
    sentence("点字器やストーマ装具などは日常生活用具として扱われるものと区別します。", "Bedakan dari alat seperti alat tulis braille atau alat stoma yang diperlakukan sebagai alat kehidupan sehari-hari.")
  ])}
  ${choice("Pilihan 1", "Tempat tidur khusus", "is-wrong", [
    sentence("特殊寝台は介護保険の福祉用具などで扱われる用具です。", "Tempat tidur khusus ditangani sebagai alat kesejahteraan dalam sistem seperti asuransi perawatan."),
    sentence("ここで問われている補装具としては適切ではありません。", "Ini tidak tepat sebagai 補装具 yang ditanyakan di sini.")
  ])}
  ${choice("Pilihan 2", "Kursi roda elektrik", "is-correct", [
    sentence("電動車椅子は移動機能を補う補装具です。", "Kursi roda elektrik adalah 補装具 yang melengkapi fungsi mobilitas."),
    sentence("障害者総合支援法の補装具として適切です。", "Ini tepat sebagai 補装具 dalam sistem dukungan disabilitas.")
  ])}
  ${choice("Pilihan 3", "Alat tulis braille", "is-wrong", [
    sentence("点字器は日常生活用具として扱われるものです。", "Alat tulis braille termasuk alat kehidupan sehari-hari."),
    sentence("補装具として選ぶものではありません。", "Ini bukan yang dipilih sebagai 補装具.")
  ])}
  ${choice("Pilihan 4", "Alat hisap dahak elektrik", "is-wrong", [
    sentence("電気式たん吸引器は日常生活用具として扱われるものです。", "Alat hisap dahak elektrik termasuk alat kehidupan sehari-hari."),
    sentence("補装具ではありません。", "Ini bukan 補装具.")
  ])}
  ${choice("Pilihan 5", "Alat stoma", "is-wrong", [
    sentence("ストーマ装具も日常生活用具として扱われるものです。", "Alat stoma juga diperlakukan sebagai alat kehidupan sehari-hari."),
    sentence("問題の補装具としては電動車椅子が適切です。", "Untuk 補装具 pada soal ini, kursi roda elektrik yang tepat.")
  ])}
  `),

  "2026-099": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者支援では、相談支援専門員、サービス管理責任者、市町村などの役割を区別する必要があります。", "Dalam dukungan disabilitas, peran konsultan dukungan, service manager, dan pemerintah kota perlu dibedakan."),
    sentence("市町村は、地域生活支援事業を行う実施主体です。", "Pemerintah kota adalah pelaksana regional life support project atau 地域生活支援事業."),
    sentence("計画作成や区分決定の担当を混同しないことがポイントです。", "Poinnya adalah tidak mencampur siapa yang membuat rencana dan siapa yang menentukan klasifikasi.")
  ])}
  ${choice("Pilihan 1", "Care manager membuat service use plan", "is-wrong", [
    sentence("サービス等利用計画を作成するのは相談支援専門員です。", "Yang membuat service use plan adalah 相談支援専門員."),
    sentence("介護支援専門員は介護保険のケアプランを担当します。", "Care manager menangani care plan dalam asuransi perawatan.")
  ])}
  ${choice("Pilihan 2", "相談支援専門員 membuat individual support plan", "is-wrong", [
    sentence("個別支援計画を作成する中心はサービス管理責任者です。", "Yang berpusat dalam membuat individual support plan adalah service manager."),
    sentence("相談支援専門員はサービス等利用計画を作成します。", "相談支援専門員 membuat service use plan.")
  ])}
  ${choice("Pilihan 3", "基幹相談支援センター menentukan障害支援区分", "is-wrong", [
    sentence("障害支援区分の認定は市町村が行います。", "Penetapan障害支援区分 dilakukan oleh pemerintah kota."),
    sentence("基幹相談支援センターは地域の相談支援の中核的役割を担います。", "基幹相談支援センター berperan sebagai pusat inti dukungan konsultasi di daerah.")
  ])}
  ${choice("Pilihan 4", "地域包括支援センター menentukan要介護度", "is-wrong", [
    sentence("要介護認定は市町村が行います。", "Penetapan tingkat要介護 dilakukan oleh pemerintah kota."),
    sentence("地域包括支援センターが要介護度を決定するわけではありません。", "地域包括支援センター tidak menentukan tingkat要介護.")
  ])}
  ${choice("Pilihan 5", "Pemerintah kota melaksanakan地域生活支援事業", "is-correct", [
    sentence("地域生活支援事業は、市町村を中心に実施されます。", "地域生活支援事業 dilaksanakan terutama oleh pemerintah kota."),
    sentence("地域の実情に応じて障害者の生活を支える事業です。", "Ini adalah program yang mendukung kehidupan penyandang disabilitas sesuai kondisi daerah.")
  ])}
  `),

  "2026-100": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("自助具は、本人が日常生活動作をしやすくするために工夫された道具です。", "Alat bantu mandiri adalah alat yang dirancang agar seseorang lebih mudah melakukan aktivitas sehari-hari."),
    sentence("スプーンが握りにくい人に合わせて自助具を作成・調整する職種は作業療法士です。", "Profesi yang membuat atau menyesuaikan alat bantu untuk orang yang sulit menggenggam sendok adalah occupational therapist atau 作業療法士."),
    sentence("作業療法士は、食事、更衣、調理など生活行為の自立を支援します。", "Occupational therapist mendukung kemandirian aktivitas hidup seperti makan, berpakaian, dan memasak.")
  ])}
  ${choice("Pilihan 1", "Perawat", "is-wrong", [
    sentence("看護師は健康管理や医療的ケアを担います。", "Perawat menangani manajemen kesehatan dan perawatan medis."),
    sentence("自助具の作成職種として最も適切ではありません。", "Ini bukan profesi paling tepat untuk membuat alat bantu mandiri.")
  ])}
  ${choice("Pilihan 2", "Prosthetist/orthotist", "is-wrong", [
    sentence("義肢装具士は義肢や装具の作成を専門とします。", "Prosthetist/orthotist khusus membuat prostesis dan orthosis."),
    sentence("スプーンを握りやすくする日常生活の自助具では作業療法士が適切です。", "Untuk alat bantu aktivitas sehari-hari agar sendok mudah digenggam, occupational therapist lebih tepat.")
  ])}
  ${choice("Pilihan 3", "Fisioterapis", "is-wrong", [
    sentence("理学療法士は、歩行や基本動作、身体機能の回復を支援します。", "Fisioterapis mendukung berjalan, gerakan dasar, dan pemulihan fungsi tubuh."),
    sentence("自助具作成では作業療法士がより適切です。", "Untuk pembuatan alat bantu mandiri, occupational therapist lebih tepat.")
  ])}
  ${choice("Pilihan 4", "Occupational therapist", "is-correct", [
    sentence("作業療法士は、生活動作をしやすくするための自助具の作成や調整を行います。", "Occupational therapist membuat dan menyesuaikan alat bantu agar aktivitas sehari-hari lebih mudah."),
    sentence("スプーンを握りにくい人への支援として最も適切です。", "Ini paling tepat untuk membantu orang yang sulit menggenggam sendok.")
  ])}
  ${choice("Pilihan 5", "Terapis wicara", "is-wrong", [
    sentence("言語聴覚士は、言語、聴覚、嚥下などの支援を専門とします。", "Terapis wicara menangani dukungan bahasa, pendengaran, dan menelan."),
    sentence("スプーンを握るための自助具作成の中心職種ではありません。", "Ini bukan profesi utama untuk membuat alat bantu menggenggam sendok.")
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
