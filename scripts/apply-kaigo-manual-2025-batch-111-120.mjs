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
  "2025-111": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("訪問介護計画の修正を目的としたカンファレンスでは、利用者の状態の変化やサービス内容から修正が必要な理由と問題点について話し合います。", "Dalam konferensi untuk merevisi rencana home-visit care, dibahas alasan dan masalah yang membuat revisi diperlukan berdasarkan perubahan kondisi pengguna dan isi layanan."),
    sentence("介護スタッフは、現場での出来事や記録、課題や解決策の提案など積極的な発言をすることが大切な役割となります。", "Peran penting staf care adalah aktif menyampaikan kejadian di lapangan, catatan, masalah, serta usulan solusi.")
  ])}
  ${choice("Pilihan 1", "Home helper menggantikan kegiatan memasak", "is-wrong", [
    sentence("Aさんから「もう一度ひとりで作れるようになりたい」といった言葉から調理を続けていく意思が感じられるため、調理の代行を提案することは適切ではありません。", "Dari ucapan A seperti ingin bisa memasak sendiri lagi, terlihat bahwa A masih ingin melanjutkan memasak; karena itu mengusulkan agar home helper menggantikan memasak tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Mengganti home helper yang bertugas", "is-wrong", [
    sentence("調理を中断した次の日にAさんから「今日も手伝って」と言葉を掛けられたこと、訪問介護員（ホームヘルパー）個人に対する不満を感じさせる記述がないことから担当する訪問介護員（ホームヘルパー）の交代は適切ではありません。", "Keesokan hari setelah A berhenti memasak, A mengatakan 'hari ini juga bantu saya', dan tidak ada deskripsi yang menunjukkan ketidakpuasan terhadap home helper secara pribadi; karena itu mengganti petugas tidak tepat.")
  ])}
  ${choice("Pilihan 3", "Menggunakan layanan pengantaran makanan", "is-wrong", [
    sentence("Aさんは調理することを放棄していないため、調理の機会が減ってしまう配食サービスの利用の提案は適切ではありません。", "A belum menyerah untuk memasak, sehingga mengusulkan layanan pengantaran makanan yang mengurangi kesempatan memasak tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Memanfaatkan alat bantu kesejahteraan untuk memasak", "is-correct", [
    sentence("麻痺のある右手で牛肉をうまく押さえることができなかったことが問題点として挙げられます。", "Masalahnya adalah A tidak dapat menahan daging sapi dengan baik menggunakan tangan kanan yang lumpuh."),
    sentence("問題を解決するために福祉用具を活用することで改善することも考えられるため適切な提案となります。", "Masalah ini mungkin dapat diperbaiki dengan memanfaatkan alat bantu kesejahteraan, sehingga ini merupakan usulan yang tepat.")
  ])}
  ${choice("Pilihan 5", "Mengurangi jumlah kunjungan", "is-wrong", [
    sentence("調理の自立という目的に対する介護サービスを撤回するような状況ではないため、訪問回数を削減するといったサービスの変更を提案することは適切ではありません。", "Situasinya belum menunjukkan bahwa layanan untuk tujuan mandiri memasak harus ditarik kembali; karena itu mengusulkan pengurangan jumlah kunjungan tidak tepat.")
  ])}
  `),

  "2025-112": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生活介護事業所は障害があり介護を必要とする方が、身体機能や生活能力の向上を目的に支援を受けられる施設です。", "Kantor layanan生活介護 adalah fasilitas bagi orang dengan disabilitas yang membutuhkan perawatan untuk menerima dukungan dengan tujuan meningkatkan fungsi tubuh dan kemampuan hidup."),
    sentence("この問題では、Bさんが排泄に失敗したこと、元気をなくして一人でいる様子があったことといった記述を読んでいくことで適切な解答を選択することができます。", "Pada soal ini, jawaban tepat dapat dipilih dengan membaca deskripsi bahwa B gagal eliminasi, kehilangan semangat, dan terlihat menyendiri.")
  ])}
  ${choice("Pilihan 1", "Hubungan dengan service management manager", "is-wrong", [
    sentence("問題文の中で、サービス管理責任者は母親からの考えを聞いたことが記されていますが、Bさんとの直接の関わりはみられていないことからも必要な情報を得られる関係ではないことがわかります。", "Dalam soal, service management manager hanya disebut mendengar pendapat ibu, tetapi tidak terlihat berhubungan langsung dengan B; karena itu hubungan ini bukan sumber informasi yang paling diperlukan.")
  ])}
  ${choice("Pilihan 2", "Hubungan dengan life support worker", "is-wrong", [
    sentence("生活支援員はBさんの排泄の失敗から一人でいたことまでの様子を観察し申し送りしたという、現場の状況を見ていた存在なので必要な情報として最優先する関係とはいえません。", "Life support worker sudah mengamati situasi lapangan dari kegagalan eliminasi B sampai B menyendiri dan sudah menyampaikan laporan; karena itu hubungan ini bukan informasi yang paling diprioritaskan.")
  ])}
  ${choice("Pilihan 3", "Hubungan dengan kepala kantor layanan", "is-wrong", [
    sentence("事業所長は、Bさんが一人でいることがあった後に本人からの気持ちを聞いたことが記されています。", "Kepala kantor layanan disebut mendengar perasaan B setelah B sempat menyendiri."),
    sentence("事務所長がBさんと接したのは、一人でいた後のことであるため必要な情報を得るための関係とはいえません。", "Karena kepala kantor layanan berhubungan dengan B setelah kejadian menyendiri, hubungan ini bukan sumber utama untuk memahami informasi yang diperlukan.")
  ])}
  ${choice("Pilihan 4", "Hubungan dengan pengguna lain", "is-correct", [
    sentence("問題ではBさんが他の利用者にからかわれ、しばらく一人でいる様子があったことが記されています。", "Dalam soal tertulis bahwa B diejek oleh pengguna lain dan setelah itu sempat menyendiri."),
    sentence("他の利用者との関係からBさんの当時の様子が理解できる可能性が一番高いため優先すべき情報となります。", "Karena hubungan dengan pengguna lain paling mungkin menjelaskan kondisi B saat itu, informasi ini harus diprioritaskan.")
  ])}
  ${choice("Pilihan 5", "Hubungan dengan ibu", "is-wrong", [
    sentence("母親とは意思疎通がとれ、互いに自分の意見を伝え合える関係性ということは読み取れます。", "Dapat dibaca bahwa B dan ibunya dapat saling berkomunikasi dan menyampaikan pendapat."),
    sentence("しかし今回の出来事でのBさんの様子は施設内のことであり、母親との関係が原因となっている様子もみられないため優先すべきものではありません。", "Namun kejadian kali ini terjadi di dalam fasilitas, dan tidak terlihat bahwa hubungan dengan ibu menjadi penyebabnya; karena itu bukan prioritas.")
  ])}
  `),

  "2025-113": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("個別支援計画の短期目標には「見守りのもと、トイレで排泄（はいせつ）ができる」とあります。", "Tujuan jangka pendek dalam rencana dukungan individual adalah dapat eliminasi di toilet dengan pengawasan."),
    sentence("Bさんは知的障害があることから、それが原因で排泄の失敗が起こってしまうため、それを回避するような働きかけが必要になってきます。", "Karena B memiliki disabilitas intelektual dan hal itu dapat menyebabkan kegagalan eliminasi, diperlukan pendekatan untuk mencegah kegagalan tersebut.")
  ])}
  ${choice("Pilihan 1", "Secara berkala mengecek bersama apakah prosedurnya sudah dipahami", "is-correct", [
    sentence("短期目標にあるように、Bさんがトイレで排泄できるような声かけや環境を作ってあげることが大切です。", "Seperti tujuan jangka pendeknya, penting membuat sapaan dan lingkungan yang membantu B dapat eliminasi di toilet.")
  ])}
  ${choice("Pilihan 2", "Menganjurkan eliminasi di rumah agar tidak eliminasi di kantor layanan", "is-wrong", [
    sentence("事業所でも排泄できるようにBさんに働きかけることが大切です。", "Yang penting adalah membantu B agar juga dapat eliminasi di kantor layanan.")
  ])}
  ${choice("Pilihan 3", "Mengatakan ini keinginan ibu dan menganjurkan penggunaan popok kertas", "is-wrong", [
    sentence("Bさんはトイレでの排泄を希望しているので、適切ではありません。", "B menginginkan eliminasi di toilet, sehingga ini tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Memasang portable toilet dan mengarahkan B eliminasi di sana", "is-wrong", [
    sentence("通常通りの日常生活を送ることを希望しているので、まずはトイレでの排泄ができるような働きかけをすることが大切です。", "Karena B ingin menjalani kehidupan sehari-hari seperti biasa, yang pertama penting dilakukan adalah membantu agar B dapat eliminasi di toilet.")
  ])}
  ${choice("Pilihan 5", "Menjadikan semua tindakan eliminasi sebagai bantuan penuh", "is-wrong", [
    sentence("見守りのもと排泄ができるBさんに対し全介助で対応することは、適切ではありません。", "B dapat eliminasi dengan pengawasan, sehingga memberikan bantuan penuh untuk semua proses tidak tepat.")
  ])}
  `),

  "2025-114": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("【ホーン・ヤールの重症度分類】では、パーキンソンの症状は以下のように分類されています。", "Dalam klasifikasi tingkat keparahan Hoehn-Yahr, gejala Parkinson diklasifikasikan sebagai berikut."),
    sentence("Ⅰ度：軽度の障害で、片側のみの手足のふるえや筋肉のこわばりが起きる", "Stadium I: gangguan ringan, tremor tangan atau kaki dan kekakuan otot hanya pada satu sisi."),
    sentence("Ⅱ度：両方の手足のふるえや両側の筋肉のこわばりが起きる", "Stadium II: tremor pada kedua tangan atau kaki dan kekakuan otot pada kedua sisi."),
    sentence("Ⅲ度：小刻み歩行や、歩き出しがすくんでしまう", "Stadium III: langkah kecil-kecil dan freezing saat mulai berjalan."),
    sentence("Ⅳ度：立ち上がりや歩行が困難", "Stadium IV: sulit berdiri dan berjalan."),
    sentence("Ⅴ度：歩行不可", "Stadium V: tidak dapat berjalan.")
  ])}
  ${choice("Pilihan 1", "Stadium I", "is-wrong", [
    sentence("方向転換や立ち止まりができないことから、片足のみの軽度障害ではないと考えられます。", "Karena tidak dapat berbalik arah atau berhenti, ini tidak dianggap sebagai gangguan ringan pada satu sisi saja.")
  ])}
  ${choice("Pilihan 2", "Stadium II", "is-wrong", [
    sentence("ステージIIでは、両足に症状はあっても歩行は比較的スムーズなので、適切ではありません。", "Pada stadium II, meskipun gejala ada pada kedua kaki, berjalan relatif masih lancar, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 3", "Stadium III", "is-correct", [
    sentence("方向転換や立ち止まりが困難であることから、歩行障害が進んでいると考えられるためこちらが適切です。", "Karena sulit berbalik arah dan berhenti, dapat dianggap gangguan berjalan sudah berkembang, sehingga ini tepat.")
  ])}
  ${choice("Pilihan 4", "Stadium IV", "is-wrong", [
    sentence("立ち止まりにくいという症状はあるが、まだ歩行は可能であるため適切ではありません。", "Ada gejala sulit berhenti, tetapi masih dapat berjalan, sehingga stadium IV tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Stadium V", "is-wrong", [
    sentence("Bさんは歩行可能であるため、適切ではありません。", "B masih dapat berjalan, sehingga stadium V tidak tepat.")
  ])}
  `),

  "2025-115": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護認定は、２週間〜１ヶ月程度で申請が降りる場合がほとんどですが、まれに調査などに時間がかかり認定が長引くことがあります。", "Sertifikasi perawatan biasanya keluar sekitar 2 minggu sampai 1 bulan, tetapi kadang prosesnya lebih lama karena survei atau pemeriksaan membutuhkan waktu."),
    sentence("その間の介護サービスも遡及申請ができるので、焦らず認定を待ちましょう。", "Layanan perawatan selama masa tunggu juga dapat diajukan secara retroaktif, jadi tunggu hasil sertifikasi tanpa panik.")
  ])}
  ${choice("Pilihan 1", "Mari konsultasi dengan dokter utama saat kunjungan berikutnya", "is-wrong", [
    sentence("主治医は申請時に必要な書類を支援しますが、介護認定には関与していません。", "Dokter utama membantu dokumen yang diperlukan saat pengajuan, tetapi tidak menentukan sertifikasi perawatan.")
  ])}
  ${choice("Pilihan 2", "Biasanya memakan waktu sekitar 1 bulan, jadi tunggu sekitar 2 minggu lagi", "is-correct", [
    sentence("こちらが適切です。", "Ini adalah respons yang tepat."),
    sentence("認定結果が降りるまで焦らず待ちましょう。", "Tunggu sampai hasil sertifikasi keluar tanpa terburu-buru.")
  ])}
  ${choice("Pilihan 3", "Konsultasi dengan petugas survei sertifikasi yang pernah datang ke rumah", "is-wrong", [
    sentence("認定は介護認定審査会が行うので、認定調査員は結果を受け取るのみです。", "Sertifikasi dilakukan oleh dewan pemeriksa sertifikasi perawatan, sedangkan petugas survei hanya menerima hasil.")
  ])}
  ${choice("Pilihan 4", "Untuk berjaga-jaga, ajukan sertifikasi ulang", "is-wrong", [
    sentence("介護認定の重複につながってしまう可能性があるため、適切ではありません。", "Ini tidak tepat karena dapat menyebabkan pengajuan sertifikasi perawatan yang tumpang tindih.")
  ])}
  ${choice("Pilihan 5", "Biasanya hasil sertifikasi seharusnya sudah keluar", "is-wrong", [
    sentence("利用者の不安を煽るような声掛けは適切ではありません。", "Ucapan yang memperbesar kecemasan pengguna tidak tepat.")
  ])}
  `),

  "2025-116": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("日々の症状の変化をメモとして残して受診時に活用することはとても効果的です。", "Mencatat perubahan gejala harian dan memanfaatkannya saat konsultasi medis sangat efektif."),
    sentence("パーキンソン病は進行性の疾患のため、記録として体の動きの変化や症状が起こる時間帯を記しておくことでより伝わりやすくなります。", "Karena Parkinson adalah penyakit progresif, mencatat perubahan gerak tubuh dan waktu munculnya gejala membuat informasi lebih mudah disampaikan.")
  ])}
  ${choice("Pilihan 1", "Waktu minum obat", "is-correct", [
    sentence("パーキンソン病では薬の効果が切れるタイミングや薬が効き目といったことが重要な情報となります。", "Pada Parkinson, waktu ketika efek obat habis dan seberapa efektif obat bekerja adalah informasi yang penting."),
    sentence("そのため、服薬の時間は症状の変化と一緒に伝えることの最優先項目です。", "Karena itu, waktu minum obat adalah hal paling prioritas untuk disampaikan bersama perubahan gejala.")
  ])}
  ${choice("Pilihan 2", "Waktu bangun tidur", "is-wrong", [
    sentence("起床の時間に変化や日常生活への影響があれば伝える必要がありますが、現在のAさんの状況からはみられないため不適切です。", "Jika ada perubahan waktu bangun atau dampaknya pada kehidupan sehari-hari, itu perlu disampaikan; tetapi pada kondisi A saat ini hal itu tidak terlihat, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 3", "Waktu makan", "is-wrong", [
    sentence("食事の時間とAさんの体の動きが悪くなる時間帯との繋がりがみられないため不適切です。", "Tidak terlihat hubungan antara waktu makan dan waktu ketika gerak tubuh A memburuk, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Waktu buang air besar", "is-wrong", [
    sentence("排便に関しての記述はなく、排便の時間とAさんの症状の変化は関係がないため適切ではありません。", "Tidak ada deskripsi tentang buang air besar, dan waktu buang air besar tidak berkaitan dengan perubahan gejala A, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Waktu mandi", "is-wrong", [
    sentence("入浴時に動きに変化があり不安を感じたことがあればメモとして残す必要はありますが、Aさんにはあてはまらないため優先度は低くなります。", "Jika ada perubahan gerak saat mandi dan menimbulkan kecemasan, hal itu perlu dicatat; tetapi ini tidak sesuai dengan kondisi A, sehingga prioritasnya rendah.")
  ])}
  `),

  "2025-117": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("以下は認知症患者に多い症状です。", "Berikut adalah gejala yang sering muncul pada pasien demensia."),
    sentence("違いを理解しましょう。", "Pahami perbedaannya."),
    sentence("妄想：「物取られ妄想」「被害妄想」など、現実では起きていないことを現実のように振る舞うこと", "Delusi: seperti delusi barang dicuri atau delusi merasa disakiti, yaitu memperlakukan sesuatu yang tidak terjadi seolah-olah nyata."),
    sentence("見当識障害：時間や場所など、生活環境や人物に対する記憶が曖昧になること", "Disorientasi: ingatan tentang waktu, tempat, lingkungan hidup, atau orang menjadi kabur."),
    sentence("失語：言葉が話せなくなること", "Afasia: menjadi tidak mampu berbicara dengan kata-kata."),
    sentence("遂行機能障害：物事を順序立てて行うことができなくなること", "Gangguan fungsi eksekutif: menjadi tidak mampu melakukan sesuatu secara berurutan."),
    sentence("観念失行：物の使い方や目的がわからなくなること", "Apraksia ideasional: menjadi tidak memahami cara menggunakan benda atau tujuan benda tersebut.")
  ])}
  ${choice("Pilihan 1", "Delusi", "is-wrong", [
    sentence("Cさんの妄想の症状についての記述がないため、適切ではありません。", "Tidak ada deskripsi tentang gejala delusi pada C, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Disorientasi", "is-correct", [
    sentence("「レクリェーションの時間を忘れる」「トイレの場所がわからない」は、見当識障害の症状の一つです。", "'Lupa waktu rekreasi' dan 'tidak tahu lokasi toilet' adalah salah satu gejala disorientasi.")
  ])}
  ${choice("Pilihan 3", "Afasia", "is-wrong", [
    sentence("Cさんの失語に対する記述がないため、適切ではありません。", "Tidak ada deskripsi tentang afasia pada C, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Gangguan fungsi eksekutif", "is-wrong", [
    sentence("遂行機能障害は高次脳機能障害に多い症状で、当てはまるような記述がないため適切ではありません。", "Gangguan fungsi eksekutif sering ditemukan pada gangguan fungsi otak tinggi, tetapi tidak ada deskripsi yang sesuai, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Apraksia ideasional", "is-wrong", [
    sentence("観念失行は高次脳機能障害に多い症状で、当てはまるような記述がないため適切ではありません。", "Apraksia ideasional sering ditemukan pada gangguan fungsi otak tinggi, tetapi tidak ada deskripsi yang sesuai, sehingga tidak tepat.")
  ])}
  `),

  "2025-118": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Cさんの生活背景から、ペットのオウムの存在は、Cさんの「生きがい」になっていると考えられます。", "Dari latar belakang kehidupan C, keberadaan burung beo peliharaan dapat dianggap sebagai sumber makna hidup bagi C."),
    sentence("施設に移るということはただでさえ生活環境が大きく変わってしまう要因になりますので、ペットの存在を奪ってしまうことはCさんのQOLの低下につながる可能性があります。", "Pindah ke fasilitas saja sudah merupakan perubahan besar pada lingkungan hidup; jika hewan peliharaannya juga dipisahkan, kualitas hidup C dapat menurun.")
  ])}
  ${choice("Pilihan 1", "Bagaimana kalau menghormati keinginan C yang menyayangi peliharaannya?", "is-correct", [
    sentence("こちらが適切です。", "Ini adalah respons yang tepat."),
    sentence("ペットと離れることでCさんが不安定になり、症状が悪化する可能性があります。", "Jika berpisah dari peliharaan, kondisi C dapat menjadi tidak stabil dan gejalanya dapat memburuk.")
  ])}
  ${choice("Pilihan 2", "C pergi ke fasilitas baru adalah prioritas utama", "is-wrong", [
    sentence("新しい施設に行くことで生活環境が変わりCさんの症状が悪化する可能性があります。", "Pindah ke fasilitas baru mengubah lingkungan hidup dan dapat memperburuk gejala C.")
  ])}
  ${choice("Pilihan 3", "Bagaimana kalau mendahulukan keinginan Anda?", "is-wrong", [
    sentence("介護支援において最も重要なのは本人の意思です。", "Dalam dukungan perawatan, yang paling penting adalah kehendak orang yang bersangkutan."),
    sentence("ペットと離れたくないというCさんの意思を尊重するのが最優先です。", "Prioritas utama adalah menghormati keinginan C yang tidak ingin berpisah dari peliharaannya.")
  ])}
  ${choice("Pilihan 4", "Memelihara peliharaan bukan kebutuhan prioritas tinggi bagi C", "is-wrong", [
    sentence("Cさんにとってペットの存在は生きがいなので、適切ではありません。", "Bagi C, keberadaan peliharaan adalah sumber makna hidup, sehingga pernyataan ini tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Yakinkan C agar menerima pindah ke fasilitas baru", "is-wrong", [
    sentence("Cさんにとって、施設に行くことよりもペットと暮らすことが重要だと考えられるため、適切ではありません。", "Bagi C, hidup bersama peliharaan tampaknya lebih penting daripada pindah ke fasilitas, sehingga ini tidak tepat.")
  ])}
  `),

  "2025-119": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("入所施設の細かい違いについて理解しましょう。", "Pahami perbedaan rinci antara fasilitas tempat tinggal."),
    sentence("経過的軽費老人ホーム（B型）：食事・介護サービスなしの住宅型施設（C型はあり）", "Transitional low-cost elderly home tipe B adalah fasilitas hunian tanpa layanan makan dan perawatan, sedangkan tipe C memiliki layanan tersebut."),
    sentence("介護医療院：介護・機能訓練などを行い、医療目的とした介護保険施設", "介護医療院 adalah fasilitas asuransi perawatan yang bertujuan medis dan menyediakan perawatan serta latihan fungsi."),
    sentence("介護老人保健施設：在宅復帰を目指し、介護・看護を行う入所が限定された施設", "介護老人保健施設 adalah fasilitas dengan masa tinggal terbatas untuk orang yang menargetkan kembali ke rumah, sambil menerima perawatan dan keperawatan."),
    sentence("養護老人ホーム：介護サービスなしの自立支援が目的の施設", "養護老人ホーム adalah fasilitas yang bertujuan mendukung kemandirian tanpa layanan perawatan."),
    sentence("介護付有料老人ホーム：24時間介護を受けられる施設", "介護付有料老人ホーム adalah fasilitas tempat seseorang dapat menerima perawatan 24 jam.")
  ])}
  ${choice("Pilihan 1", "Transitional low-cost elderly home tipe B", "is-wrong", [
    sentence("アルツハイマー型認知症を患っているCさんには介護サービスが必要です。", "C yang menderita demensia tipe Alzheimer membutuhkan layanan perawatan.")
  ])}
  ${choice("Pilihan 2", "介護医療院", "is-wrong", [
    sentence("Cさんはアルツハイマー型認知症ですが、医療が必要という記述はありません。", "C memiliki demensia tipe Alzheimer, tetapi tidak ada deskripsi bahwa ia membutuhkan perawatan medis.")
  ])}
  ${choice("Pilihan 3", "介護老人保健施設", "is-wrong", [
    sentence("介護老人保健施設は入所期間が限定されており、在宅復帰を目指す方の施設です。", "介護老人保健施設 memiliki masa tinggal terbatas dan ditujukan untuk orang yang ingin kembali tinggal di rumah.")
  ])}
  ${choice("Pilihan 4", "養護老人ホーム", "is-wrong", [
    sentence("養護老人ホームは自立支援を目指す方向けの施設です。", "養護老人ホーム adalah fasilitas untuk orang yang ditujukan mendapat dukungan kemandirian.")
  ])}
  ${choice("Pilihan 5", "介護付有料老人ホーム", "is-correct", [
    sentence("こちらが適切です。", "Ini adalah pilihan yang tepat."),
    sentence("24時間体制の介護支援を受けながら、在宅と同様生活することが可能です。", "Pengguna dapat hidup seperti di rumah sambil menerima dukungan perawatan 24 jam.")
  ])}
  `),

  "2025-120": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ベッカー型筋ジストロフィーは指定難病に分類されています。", "Distrofi otot tipe Becker diklasifikasikan sebagai penyakit sulit disembuhkan yang ditetapkan pemerintah."),
    sentence("原因", "Penyebabnya adalah sebagai berikut."),
    sentence("骨格筋に現れる遺伝子の異常により、細胞が変性・壊死", "Kelainan gen yang muncul pada otot rangka menyebabkan sel mengalami degenerasi dan nekrosis."),
    sentence("症状", "Gejalanya adalah sebagai berikut."),
    sentence("進行性の筋力低下", "Penurunan kekuatan otot yang progresif."),
    sentence("運動機能低下", "Penurunan fungsi motorik."),
    sentence("呼吸不全", "Gagal napas."),
    sentence("対応", "Penanganannya adalah sebagai berikut."),
    sentence("副腎皮質ステロイドの処方機能維持のためのリハビリテーション", "Pemberian kortikosteroid dan rehabilitasi untuk mempertahankan fungsi.")
  ])}
  ${choice("Pilihan 1", "Degenerasi serat otot", "is-correct", [
    sentence("こちらが適切です。", "Ini adalah pilihan yang tepat."),
    sentence("遺伝子異常により筋繊維が変性してしまいます。", "Kelainan gen menyebabkan serat otot mengalami degenerasi.")
  ])}
  ${choice("Pilihan 2", "Degenerasi saraf motorik", "is-wrong", [
    sentence("運動神経ではなく、筋肉そのものが変性していきます。", "Yang mengalami degenerasi bukan saraf motorik, melainkan otot itu sendiri.")
  ])}
  ${choice("Pilihan 3", "Degenerasi retina", "is-wrong", [
    sentence("網膜ではなく、筋肉および細胞が変性していきます。", "Yang mengalami degenerasi bukan retina, melainkan otot dan sel.")
  ])}
  ${choice("Pilihan 4", "Penurunan autoimun", "is-wrong", [
    sentence("筋力や運動機能が低下していきます。", "Yang menurun adalah kekuatan otot dan fungsi motorik.")
  ])}
  ${choice("Pilihan 5", "Degenerasi sel otak", "is-wrong", [
    sentence("脳細胞ではなく、筋肉細胞が変性していきます。", "Yang mengalami degenerasi bukan sel otak, melainkan sel otot.")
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
console.log(`Updated ${updated} manual 2025 explanations.`);
