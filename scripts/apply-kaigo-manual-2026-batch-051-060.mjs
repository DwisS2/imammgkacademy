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
  "2026-051": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは入所時には尿意や便意があり、自分でトイレに行くことができていました。", "Pada awal masuk, A masih memiliki keinginan buang air kecil/besar dan bisa pergi ke toilet sendiri."),
    sentence("最近トイレ以外で排泄するようになった原因は、認知機能の低下によってトイレの場所や意味がわかりにくくなったことだと考えられます。", "Perubahan sekarang kemungkinan terjadi karena penurunan fungsi kognitif membuat A sulit mengenali lokasi atau fungsi toilet."),
    sentence("そのため、本人がトイレを見つけやすい環境を整える支援が適切です。", "Karena itu, dukungan yang tepat adalah membuat lingkungan agar A lebih mudah menemukan toilet.")
  ])}
  ${choice("Pilihan 1", "Melakukan latihan otot dasar panggul", "is-wrong", [
    sentence("骨盤底筋訓練は尿失禁などで筋力を高める目的の訓練です。", "Latihan otot dasar panggul bertujuan meningkatkan kekuatan otot, misalnya pada inkontinensia urine."),
    sentence("今回の課題は筋力ではなく、認知機能の低下によるトイレの認識の問題です。", "Masalah pada kasus ini bukan kekuatan otot, tetapi pengenalan toilet akibat penurunan kognitif.")
  ])}
  ${choice("Pilihan 2", "Menggunakan popok kertas", "is-wrong", [
    sentence("紙おむつをすぐに使うと、本人がまだ持っている排泄能力を奪う可能性があります。", "Langsung menggunakan popok dapat mengurangi kesempatan A memakai kemampuan buang air yang masih dimiliki."),
    sentence("まずは自分でトイレに行けるように環境を調整することが大切です。", "Langkah awal yang lebih baik adalah menyesuaikan lingkungan agar A tetap dapat pergi ke toilet.")
  ])}
  ${choice("Pilihan 3", "Mengurangi asupan cairan harian", "is-wrong", [
    sentence("水分摂取量を減らすと脱水や便秘の危険があります。", "Mengurangi cairan dapat menimbulkan risiko dehidrasi dan konstipasi."),
    sentence("排泄の失敗を防ぐために水分を制限する対応は適切ではありません。", "Membatasi cairan hanya untuk mencegah salah tempat buang air bukan tindakan yang tepat.")
  ])}
  ${choice("Pilihan 4", "Mengajak ke toilet pada waktu yang sama dengan pengguna lain", "is-wrong", [
    sentence("排泄支援は、ほかの利用者と同じ時間ではなく、本人の生活リズムやサインに合わせて行います。", "Dukungan eliminasi harus mengikuti ritme dan tanda dari orang tersebut, bukan disamakan dengan pengguna lain."),
    sentence("Aさんの状態に合わせた個別支援になっていません。", "Pilihan ini belum menjadi dukungan individual sesuai kondisi A.")
  ])}
  ${choice("Pilihan 5", "Menempel tulisan 'Toilet' di pintu masuk toilet", "is-correct", [
    sentence("トイレの出入口に表示を貼ると、認知症のある人が場所を理解しやすくなります。", "Menempel tanda di pintu toilet membantu orang dengan demensia lebih mudah memahami lokasinya."),
    sentence("Aさんが自分で排泄できていた力を生かす支援なので、最も適切です。", "Ini memanfaatkan kemampuan A yang sebelumnya masih bisa buang air sendiri, sehingga paling tepat.")
  ])}
  `),

  "2026-052": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("下痢のときは、水分と電解質が失われやすく、脱水を防ぐことが重要です。", "Saat diare, cairan dan elektrolit mudah hilang, sehingga pencegahan dehidrasi sangat penting."),
    sentence("胃腸に刺激が少なく、体を冷やしにくい飲み物を選びます。", "Pilih minuman yang tidak banyak merangsang lambung dan usus serta tidak membuat tubuh kedinginan."),
    sentence("白湯は刺激が少なく、下痢時の水分補給として適しています。", "Air hangat adalah pilihan yang lembut dan cocok untuk hidrasi saat diare.")
  ])}
  ${choice("Pilihan 1", "Air hangat", "is-correct", [
    sentence("白湯は胃腸への刺激が少なく、体を冷やしにくい飲み物です。", "Air hangat minim rangsangan bagi pencernaan dan tidak mudah membuat tubuh dingin."),
    sentence("下痢をしている利用者の水分補給として最も適切です。", "Ini paling tepat sebagai cairan untuk pengguna yang sedang diare.")
  ])}
  ${choice("Pilihan 2", "Susu", "is-wrong", [
    sentence("牛乳は人によっては腸を刺激し、下痢を悪化させることがあります。", "Susu pada beberapa orang dapat merangsang usus dan memperburuk diare."),
    sentence("下痢時の基本的な水分補給としては適切ではありません。", "Ini bukan pilihan dasar yang tepat untuk hidrasi saat diare.")
  ])}
  ${choice("Pilihan 3", "Air soda", "is-wrong", [
    sentence("炭酸水は炭酸によって胃腸を刺激することがあります。", "Air bersoda dapat merangsang lambung dan usus karena kandungan karbonasinya."),
    sentence("下痢のときには避けたほうがよい飲み物です。", "Saat diare, minuman seperti ini sebaiknya dihindari.")
  ])}
  ${choice("Pilihan 4", "Kopi", "is-wrong", [
    sentence("コーヒーにはカフェインが含まれ、利尿作用や腸への刺激があります。", "Kopi mengandung kafein yang dapat bersifat diuretik dan merangsang usus."),
    sentence("脱水予防を考えると適切ではありません。", "Jika tujuannya mencegah dehidrasi, ini tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Air dingin", "is-wrong", [
    sentence("冷水は胃腸を冷やして刺激し、症状を悪化させる可能性があります。", "Air dingin dapat mendinginkan dan merangsang pencernaan, sehingga gejala bisa memburuk."),
    sentence("下痢時には白湯のような温かく刺激の少ない飲み物が適しています。", "Saat diare, minuman hangat dan ringan seperti air hangat lebih sesuai.")
  ])}
  `),

  "2026-053": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは軽度の認知症があり、少額の年金で一人暮らしをしています。", "A memiliki demensia ringan, hidup sendiri, dan hanya memiliki pensiun kecil."),
    sentence("未開封の健康食品が山積みになっていることから、金銭管理や買い物の判断に不安が出ていると考えられます。", "Banyaknya makanan kesehatan yang belum dibuka menunjukkan ada kekhawatiran pada pengelolaan uang dan keputusan belanja."),
    sentence("訪問介護員は本人の自己決定を尊重しながら、一緒に考える姿勢をとることが大切です。", "Home helper perlu menghormati keputusan A sambil mengajak A memikirkan masalahnya bersama.")
  ])}
  ${choice("Pilihan 1", "Mengatakan uangnya cukup, jadi tidak perlu khawatir", "is-wrong", [
    sentence("根拠なく安心させるだけでは、Aさんの困りごとの解決になりません。", "Menenangkan tanpa dasar tidak menyelesaikan masalah A."),
    sentence("実際にお金が足りないと相談しているため、状況を一緒に確認する必要があります。", "Karena A sedang berkonsultasi bahwa uangnya tidak cukup, situasinya perlu diperiksa bersama.")
  ])}
  ${choice("Pilihan 2", "Meminta tetangga dekat menyimpan dompet", "is-wrong", [
    sentence("近所の人に財布を預けることは、金銭トラブルや権利侵害につながるおそれがあります。", "Menitipkan dompet kepada tetangga dapat menimbulkan masalah uang dan pelanggaran hak."),
    sentence("親しい人であっても、安易に金銭管理を任せる対応は適切ではありません。", "Walaupun orangnya dekat, tidak tepat menyerahkan pengelolaan uang begitu saja.")
  ])}
  ${choice("Pilihan 3", "Helper mengunci dan mengelola dompet", "is-wrong", [
    sentence("訪問介護員が財布や鍵を管理することは、職務の範囲を超えています。", "Home helper mengelola dompet dan kunci berada di luar batas tugasnya."),
    sentence("本人の財産管理を勝手に行うことにもつながり、不適切です。", "Ini juga dapat berarti mengelola harta A tanpa kewenangan, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Mengajak memikirkan penggunaan uang bersama", "is-correct", [
    sentence("Aさんの相談を受け止め、お金の使い方を一緒に考える姿勢は本人の尊厳を守ります。", "Menerima keluhan A dan mengajak memikirkan penggunaan uang bersama menjaga martabat A."),
    sentence("軽度認知症の人に対して、できる力を生かしながら支援する対応です。", "Ini adalah dukungan yang memanfaatkan kemampuan yang masih dimiliki orang dengan demensia ringan."),
    sentence("そのため、この選択肢が最も適切です。", "Karena itu, pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "Menganjurkan cooling-off makanan kesehatan", "is-wrong", [
    sentence("クーリング・オフは訪問販売など一定の取引で使える制度です。", "Cooling-off adalah sistem yang dapat digunakan pada transaksi tertentu seperti penjualan door-to-door."),
    sentence("問題文では近所のスーパーで購入したとあり、まず勧める対応としては適切ではありません。", "Pada soal tertulis barang dibeli di supermarket sekitar, sehingga ini bukan respons pertama yang tepat.")
  ])}
  `),

  "2026-054": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("衣類の洗濯では、素材の性質と洗剤・漂白剤の種類を合わせて考えます。", "Saat mencuci pakaian, bahan kain harus dipikirkan bersama jenis deterjen atau pemutihnya."),
    sentence("綿の柄物には、色柄に比較的使いやすい酸素系漂白剤が適しています。", "Untuk kemeja katun bermotif, pemutih oksigen relatif lebih cocok karena lebih aman untuk warna dan motif."),
    sentence("塩素系漂白剤は色落ちしやすいため、柄物には注意が必要です。", "Pemutih klorin mudah membuat warna luntur, sehingga perlu hati-hati pada pakaian bermotif.")
  ])}
  ${choice("Pilihan 1", "Kemeja katun bermotif memakai pemutih oksigen", "is-correct", [
    sentence("酸素系漂白剤は、綿の柄物の漂白に比較的適しています。", "Pemutih oksigen relatif cocok untuk memutihkan pakaian katun bermotif."),
    sentence("色柄を傷めにくい方法として、この選択肢が正解です。", "Sebagai cara yang lebih tidak merusak warna/motif, pilihan ini benar.")
  ])}
  ${choice("Pilihan 2", "Jas hujan nilon diperas lama", "is-wrong", [
    sentence("ナイロンは乾きやすい素材で、長時間の脱水はしわや傷みの原因になります。", "Nilon mudah kering, dan pemerasan terlalu lama dapat menyebabkan kusut atau kerusakan."),
    sentence("脱水時間を長くする必要はありません。", "Tidak perlu memperpanjang waktu pemerasan.")
  ])}
  ${choice("Pilihan 3", "Sweater wol memakai mesin pengering", "is-wrong", [
    sentence("ウールは熱や摩擦で縮みやすい素材です。", "Wol mudah menyusut karena panas dan gesekan."),
    sentence("乾燥機を使うと縮みや型崩れが起こりやすくなります。", "Menggunakan pengering membuat risiko menyusut dan berubah bentuk lebih besar.")
  ])}
  ${choice("Pilihan 4", "Piyama rayon dibilas lama", "is-wrong", [
    sentence("レーヨンは水に弱く、長く水にさらすと縮みや型崩れが起こりやすい素材です。", "Rayon lemah terhadap air; terlalu lama terkena air dapat membuatnya menyusut atau berubah bentuk."),
    sentence("すすぎ時間を長くする方法は適切ではありません。", "Memperpanjang waktu bilas bukan cara yang tepat.")
  ])}
  ${choice("Pilihan 5", "Blus sutra memakai deterjen alkali lemah", "is-wrong", [
    sentence("絹はデリケートな素材で、アルカリに弱い性質があります。", "Sutra adalah bahan halus dan lemah terhadap alkali."),
    sentence("弱アルカリ性洗剤ではなく、中性洗剤を使うのが基本です。", "Prinsipnya gunakan deterjen netral, bukan deterjen alkali lemah.")
  ])}
  `),

  "2026-055": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは、できることは自分で行いたいと考えています。", "A ingin melakukan sendiri hal-hal yang masih bisa ia lakukan."),
    sentence("訪問介護員は、本人の自立を支える生活援助を行う必要があります。", "Home helper perlu melakukan bantuan kehidupan sehari-hari yang mendukung kemandirian A."),
    sentence("買ってきた食材が本人にとって調理しやすいか確認することは、本人の調理意欲と自立支援につながります。", "Memastikan bahan yang dibeli mudah dimasak oleh A mendukung motivasi memasak dan kemandiriannya.")
  ])}
  ${choice("Pilihan 1", "Membeli lebih banyak karena murah", "is-wrong", [
    sentence("買物リストより多く買うことは、本人の依頼内容を変えてしまう行為です。", "Membeli lebih banyak dari daftar berarti mengubah permintaan A."),
    sentence("安かったとしても、本人の意思を確認せずに数量を増やすのは不適切です。", "Walaupun murah, menambah jumlah tanpa konfirmasi kepada A tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Membiarkan A mengecek semua uang kembalian dan barang", "is-wrong", [
    sentence("本人にすべて任せるだけでは、生活援助としての確認や支援が不足します。", "Membiarkan A melakukan semuanya sendiri membuat pemeriksaan dan bantuan dari layanan menjadi kurang."),
    sentence("本人の力を生かしながら、必要なところは一緒に確認することが大切です。", "Yang penting adalah memanfaatkan kemampuan A sambil mengecek bersama pada bagian yang diperlukan.")
  ])}
  ${choice("Pilihan 3", "Membuang makanan kedaluwarsa dari kulkas", "is-wrong", [
    sentence("賞味期限切れの食材であっても、本人の持ち物を勝手に廃棄してはいけません。", "Walaupun kedaluwarsa, barang milik A tidak boleh dibuang tanpa izin."),
    sentence("まず本人に確認し、必要に応じて説明して同意を得ます。", "Pertama konfirmasi kepada A, jelaskan bila perlu, dan dapatkan persetujuan.")
  ])}
  ${choice("Pilihan 4", "Mengusulkan helper yang menulis daftar belanja berikutnya", "is-wrong", [
    sentence("買物リストをAさんが作れることは、本人のできる力です。", "Kemampuan A membuat daftar belanja adalah kemampuan yang masih dimilikinya."),
    sentence("訪問介護員が代わりに書くことを優先すると、自立支援から離れてしまいます。", "Jika helper mengambil alih penulisan daftar, itu menjauh dari prinsip dukungan kemandirian.")
  ])}
  ${choice("Pilihan 5", "Mengonfirmasi apakah ada bahan yang sulit dimasak", "is-correct", [
    sentence("購入した食材で調理しにくいものがないか確認することは、Aさんの調理を支える対応です。", "Mengonfirmasi apakah ada bahan yang sulit dimasak adalah dukungan untuk aktivitas memasak A."),
    sentence("本人ができることを続けられるように支援しているため、最も適切です。", "Ini membantu A terus melakukan hal yang masih bisa dilakukan, sehingga paling tepat.")
  ])}
  `),

  "2026-056": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("良質な睡眠には、生活リズム、適度な活動、寝室環境、入浴のタイミングが関係します。", "Tidur berkualitas dipengaruhi ritme hidup, aktivitas yang sesuai, lingkungan kamar, dan waktu mandi."),
    sentence("就寝の1〜2時間前に入浴すると、体温の変化によって眠りに入りやすくなります。", "Mandi 1-2 jam sebelum tidur membantu tubuh masuk ke kondisi mengantuk melalui perubahan suhu tubuh."),
    sentence("刺激が強すぎる運動や明るい照明、就寝直前の夜食は睡眠を妨げます。", "Olahraga terlalu berat, cahaya terang, dan makan tepat sebelum tidur dapat mengganggu tidur.")
  ])}
  ${choice("Pilihan 1", "Banyak olahraga intensitas tinggi pada siang hari", "is-wrong", [
    sentence("日中の活動は大切ですが、強度の高い運動を多く取り入れると疲労が強くなりすぎることがあります。", "Aktivitas siang hari penting, tetapi terlalu banyak olahraga intensitas tinggi dapat membuat kelelahan berlebihan."),
    sentence("高齢者や介護が必要な人には、無理のない活動量が必要です。", "Untuk lansia atau orang yang membutuhkan perawatan, aktivitas harus sesuai kemampuan.")
  ])}
  ${choice("Pilihan 2", "Makan malam kecil tepat sebelum tidur", "is-wrong", [
    sentence("就寝直前の夜食は胃腸を働かせ、寝つきを悪くすることがあります。", "Makan tepat sebelum tidur membuat pencernaan bekerja dan dapat membuat sulit tidur."),
    sentence("良質な睡眠のためには避けたい習慣です。", "Kebiasaan ini sebaiknya dihindari untuk tidur yang baik.")
  ])}
  ${choice("Pilihan 3", "Mandi 1-2 jam sebelum tidur", "is-correct", [
    sentence("入浴後に体温がゆるやかに下がることで、眠気が起こりやすくなります。", "Setelah mandi, suhu tubuh turun perlahan sehingga rasa kantuk lebih mudah muncul."),
    sentence("就寝の1〜2時間前の入浴は、良質な睡眠につながりやすい対応です。", "Mandi 1-2 jam sebelum tidur adalah tindakan yang mendukung tidur berkualitas.")
  ])}
  ${choice("Pilihan 4", "Menutup mata pada jam tetap walaupun tidak mengantuk", "is-wrong", [
    sentence("眠気がないまま無理に目を閉じても、かえって寝つけない不安が強くなることがあります。", "Memaksa menutup mata saat belum mengantuk justru dapat menambah kecemasan karena tidak bisa tidur."),
    sentence("睡眠リズムを整えることは大切ですが、無理に眠ろうとする対応は適切ではありません。", "Mengatur ritme tidur penting, tetapi memaksa diri tidur bukan respons yang tepat.")
  ])}
  ${choice("Pilihan 5", "Lampu tetap terang selama tidur", "is-wrong", [
    sentence("明るい照明は睡眠を妨げる刺激になります。", "Cahaya terang menjadi rangsangan yang mengganggu tidur."),
    sentence("安全に配慮しながら、寝室は落ち着いた明るさに整えます。", "Dengan tetap memperhatikan keselamatan, kamar tidur sebaiknya diatur dengan pencahayaan yang tenang.")
  ])}
  `),

  "2026-057": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは左片麻痺があり、仰臥位で背中が重く感じて眠れないと訴えています。", "A memiliki hemiplegia kiri dan mengeluh punggung terasa berat saat tidur telentang."),
    sentence("同じ姿勢が続くと圧迫感や苦痛が出やすいため、体位変換で安楽な姿勢を整えます。", "Jika posisi yang sama berlanjut, rasa tertekan dan tidak nyaman mudah muncul, sehingga perlu pengaturan posisi."),
    sentence("右側臥位にしてクッションを抱いてもらうと、麻痺側上肢を支え、安定した姿勢をとりやすくなります。", "Posisi miring kanan sambil memeluk bantal membantu menopang lengan sisi lumpuh dan membuat posisi lebih stabil.")
  ])}
  ${choice("Pilihan 1", "Posisi Fowler dan bantal pada tungkai kiri", "is-wrong", [
    sentence("背中が重いという訴えに対して、ファーラー位だけでは圧迫の軽減が十分とはいえません。", "Untuk keluhan punggung terasa berat, posisi Fowler saja belum cukup mengurangi tekanan."),
    sentence("左下肢だけにクッションを入れても、全身の安楽な体位調整にはなりにくいです。", "Bantal hanya pada tungkai kiri tidak cukup untuk mengatur kenyamanan seluruh tubuh.")
  ])}
  ${choice("Pilihan 2", "Bantal di bawah kedua lengan", "is-wrong", [
    sentence("両上肢を支えるだけでは、背中の圧迫感を十分に軽減できません。", "Menopang kedua lengan saja tidak cukup mengurangi rasa tertekan di punggung."),
    sentence("Aさんの訴えに対する最初の対応としては不十分です。", "Sebagai respons pertama terhadap keluhan A, ini kurang memadai.")
  ])}
  ${choice("Pilihan 3", "Bantal di bawah kedua lekuk lutut", "is-wrong", [
    sentence("膝窩部にクッションを入れ続けると、膝の拘縮や圧迫につながるおそれがあります。", "Meletakkan bantal terus-menerus di lekuk lutut dapat menyebabkan kontraktur lutut atau tekanan."),
    sentence("背中の重さを訴えるAさんへの適切な対応ではありません。", "Ini bukan tindakan yang tepat untuk A yang mengeluh punggung terasa berat.")
  ])}
  ${choice("Pilihan 4", "Posisi miring kanan dan memeluk bantal", "is-correct", [
    sentence("右側臥位にすると、左片麻痺のAさんは麻痺側を上にして安定しやすくなります。", "Dengan miring kanan, sisi lumpuh kiri berada di atas dan lebih mudah distabilkan."),
    sentence("クッションを抱くことで左上肢を支え、肩や体幹の負担を軽くできます。", "Memeluk bantal menopang lengan kiri dan mengurangi beban pada bahu serta tubuh."),
    sentence("背中の圧迫感を軽減する対応として最も適切です。", "Ini paling tepat untuk mengurangi rasa tertekan di punggung.")
  ])}
  ${choice("Pilihan 5", "Bantal pada kaki kanan", "is-wrong", [
    sentence("右下肢の足部だけにクッションを入れても、背中の重さや体幹の安定にはつながりにくいです。", "Bantal hanya pada kaki kanan tidak banyak membantu rasa berat di punggung atau stabilitas tubuh."),
    sentence("訴えに対する支援の焦点がずれています。", "Fokus bantuannya tidak sesuai dengan keluhan.")
  ])}
  `),

  "2026-058": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("終末期ケアでは、利用者本人の希望やその人らしさを大切にします。", "Dalam perawatan akhir hayat, keinginan pengguna dan kehidupan yang sesuai dirinya harus dihargai."),
    sentence("家族もケアの大切な対象であり、本人と家族が一緒に過ごせる時間を支えます。", "Keluarga juga menjadi bagian penting dari dukungan, dan waktu bersama antara pengguna dan keluarga perlu difasilitasi."),
    sentence("好きなものや食べたいものがある場合は、医療職と確認しながら家族に協力してもらうことが適切です。", "Jika ada makanan atau hal yang disukai, keluarga dapat diajak membantu sambil tetap dikonfirmasi dengan tenaga medis.")
  ])}
  ${choice("Pilihan 1", "Membatasi kunjungan keluarga agar tidak melihat penderitaan", "is-wrong", [
    sentence("苦しそうな姿を見せないために面会を控えてもらうことは、本人と家族の時間を奪う可能性があります。", "Membatasi kunjungan agar keluarga tidak melihat penderitaan dapat merampas waktu berharga pengguna dan keluarga."),
    sentence("終末期では、本人と家族の関係や希望を尊重することが大切です。", "Pada akhir hayat, hubungan dan harapan pengguna serta keluarga harus dihormati.")
  ])}
  ${choice("Pilihan 2", "Tidak menghubungi keluarga jika hubungannya kurang baik", "is-wrong", [
    sentence("関係が良好でない場合でも、一方的に連絡を取らないと決めるのは不適切です。", "Walaupun hubungan tidak baik, memutuskan sepihak untuk tidak menghubungi keluarga tidak tepat."),
    sentence("本人の意向を確認し、必要な支援を検討します。", "Perlu memastikan keinginan pengguna dan mempertimbangkan dukungan yang diperlukan.")
  ])}
  ${choice("Pilihan 3", "Meminta keluarga membawa makanan atau hal yang disukai", "is-correct", [
    sentence("好きなものや食べたいものを取り入れることは、その人らしい終末期を支える支援です。", "Menghadirkan makanan atau hal yang disukai mendukung akhir hayat yang sesuai dengan diri pengguna."),
    sentence("家族に持ってきてもらうことで、家族も本人を支えるケアに参加できます。", "Dengan meminta keluarga membawanya, keluarga juga dapat ikut mendukung perawatan pengguna."),
    sentence("安全面は医療職と確認しながら行う必要があります。", "Aspek keamanan tetap perlu dikonfirmasi bersama tenaga medis.")
  ])}
  ${choice("Pilihan 4", "Meminta keluarga memberi semangat saat nyeri", "is-wrong", [
    sentence("苦痛を訴えるときに励ますだけでは、苦痛の緩和にはつながりません。", "Saat pengguna mengeluh nyeri, memberi semangat saja tidak mengurangi penderitaan."),
    sentence("まず苦痛を受け止め、医療職と連携して緩和を考えます。", "Pertama terima keluhannya, lalu bekerja sama dengan tenaga medis untuk meredakan penderitaan.")
  ])}
  ${choice("Pilihan 5", "Tidak menyampaikan perubahan kondisi agar keluarga tidak cemas", "is-wrong", [
    sentence("体調の変化を伝えないことは、家族の意思決定や心の準備を妨げます。", "Tidak menyampaikan perubahan kondisi menghambat keputusan dan kesiapan batin keluarga."),
    sentence("必要な情報はわかりやすく、丁寧に共有することが大切です。", "Informasi penting harus dibagikan dengan jelas dan hati-hati.")
  ])}
  `),

  "2026-059": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("大切な人を亡くした家族には、悲嘆反応がみられることがあります。", "Keluarga yang kehilangan orang penting dapat mengalami reaksi berduka."),
    sentence("介護福祉職は、悲しみを自然な反応として受け止め、傾聴する姿勢が大切です。", "Care worker perlu menerima kesedihan sebagai reaksi alami dan mendengarkan dengan empati."),
    sentence("ただし、悲嘆が長期化して生活に大きな支障が出る場合は、専門職につなぐことが必要です。", "Namun, jika duka berkepanjangan dan sangat mengganggu kehidupan, perlu diarahkan ke profesional.")
  ])}
  ${choice("Pilihan 1", "Mulai terlibat setelah kesedihan tampak keluar", "is-wrong", [
    sentence("家族への支援は、悲しみが表出した時点からではなく、終末期や死亡前後から継続して行います。", "Dukungan keluarga tidak dimulai hanya ketika kesedihan tampak, tetapi berlanjut sejak akhir hayat dan sekitar waktu kematian."),
    sentence("悲しみを表に出さない家族にも配慮が必要です。", "Keluarga yang tidak menunjukkan kesedihan secara terbuka juga perlu diperhatikan.")
  ])}
  ${choice("Pilihan 2", "Lebih mengutamakan menyemangati daripada mendengarkan", "is-wrong", [
    sentence("悲嘆にある家族には、励ますよりもまず傾聴が大切です。", "Untuk keluarga yang berduka, mendengarkan lebih penting daripada langsung menyemangati."),
    sentence("無理な励ましは、気持ちを否定されたように感じさせることがあります。", "Semangat yang dipaksakan bisa membuat keluarga merasa perasaannya tidak diterima.")
  ])}
  ${choice("Pilihan 3", "Menganggap duka sebagai reaksi khusus/aneh", "is-wrong", [
    sentence("悲嘆は大切な人を失ったときに起こりうる自然な反応です。", "Duka adalah reaksi alami yang dapat terjadi saat kehilangan orang penting."),
    sentence("特異な反応として扱うのではなく、個人差を尊重して支えます。", "Jangan memperlakukannya sebagai reaksi aneh; hormati perbedaan tiap orang dan dukung mereka.")
  ])}
  ${choice("Pilihan 4", "Tidak menyentuh kenangan tentang almarhum", "is-wrong", [
    sentence("故人との思い出を語ることは、家族が悲しみを整理する助けになる場合があります。", "Membicarakan kenangan dengan almarhum dapat membantu keluarga memproses duka."),
    sentence("避けるのではなく、家族の気持ちに合わせて丁寧に関わります。", "Bukan dihindari, tetapi dibicarakan dengan hati-hati sesuai perasaan keluarga.")
  ])}
  ${choice("Pilihan 5", "Jika duka berkepanjangan, sarankan konsultasi ke spesialis", "is-correct", [
    sentence("悲嘆が長期化し、生活に支障が出る場合は専門的な支援が必要になることがあります。", "Jika duka berkepanjangan dan mengganggu kehidupan, dukungan profesional bisa diperlukan."),
    sentence("専門医等へ相談するよう助言することは、家族を守る適切な対応です。", "Menganjurkan konsultasi ke dokter spesialis atau profesional adalah respons yang tepat untuk melindungi keluarga.")
  ])}
  `),

  "2026-060": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("固定式歩行器は、両手で歩行器を持ち上げて前に置き、体重を支えながら歩く福祉用具です。", "Walker tetap digunakan dengan kedua tangan untuk mengangkat dan meletakkannya ke depan, lalu menopang berat badan saat berjalan."),
    sentence("そのため、両手の握力や上肢の力があり、短時間でも立位を保てる人に向いています。", "Karena itu, alat ini cocok untuk orang yang punya genggaman dan kekuatan lengan, serta mampu berdiri meski sebentar."),
    sentence("下肢を交互に出せない人や上肢に痛みが強い人には適していません。", "Tidak cocok untuk orang yang tidak bisa menggerakkan kaki bergantian atau punya nyeri kuat pada anggota gerak atas.")
  ])}
  ${choice("Pilihan 1", "Paraplegia dan tidak bisa menggerakkan kaki bergantian", "is-wrong", [
    sentence("固定式歩行器で歩くには、下肢を交互に出す動きが必要です。", "Berjalan dengan walker tetap membutuhkan kemampuan menggerakkan kaki secara bergantian."),
    sentence("下肢を交互に出せない人には適していません。", "Orang yang tidak bisa menggerakkan kaki bergantian tidak cocok menggunakan alat ini.")
  ])}
  ${choice("Pilihan 2", "Hemiplegia dengan kontraktur jari sisi lumpuh", "is-wrong", [
    sentence("固定式歩行器は両手でしっかり握って操作する必要があります。", "Walker tetap harus digenggam kuat dengan kedua tangan untuk digunakan."),
    sentence("麻痺側の指関節に拘縮があると、歩行器を安全に握ることが難しくなります。", "Jika jari sisi lumpuh mengalami kontraktur, sulit menggenggam walker dengan aman.")
  ])}
  ${choice("Pilihan 3", "Kekuatan kedua lengan lemah dan nyeri pergelangan tangan", "is-wrong", [
    sentence("固定式歩行器は上肢で体重を支えるため、腕の力と手関節の安定が必要です。", "Walker tetap menopang berat badan melalui lengan, sehingga perlu kekuatan lengan dan stabilitas pergelangan."),
    sentence("両上肢の筋力が弱く手関節に痛みがある人には負担が大きすぎます。", "Bagi orang dengan kedua lengan lemah dan nyeri pergelangan, bebannya terlalu besar.")
  ])}
  ${choice("Pilihan 4", "Genggaman kedua tangan terjaga dan mampu berdiri beberapa detik", "is-correct", [
    sentence("両手の握力が保たれていると、歩行器を安全に握って操作できます。", "Jika genggaman kedua tangan masih baik, walker dapat dipegang dan digunakan dengan aman."),
    sentence("数秒程度の立位保持ができれば、歩行器で体を支えながら移動する可能性があります。", "Jika mampu berdiri beberapa detik, ada kemungkinan bisa bergerak dengan dukungan walker."),
    sentence("固定式歩行器が適した利用者として最も適切です。", "Ini adalah pengguna yang paling sesuai untuk walker tetap.")
  ])}
  ${choice("Pilihan 5", "Fraktur tulang kaki kanan dan tidak boleh menumpu berat di kanan", "is-wrong", [
    sentence("右下肢に体重をかけられない人は、歩行器だけで安全に歩くことが難しい場合があります。", "Orang yang tidak boleh menumpu berat pada kaki kanan bisa sulit berjalan aman hanya dengan walker."),
    sentence("免荷が必要な場合は、状態に応じた別の移動手段を検討します。", "Jika perlu non-weight-bearing, perlu mempertimbangkan alat atau cara mobilitas lain sesuai kondisi.")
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
