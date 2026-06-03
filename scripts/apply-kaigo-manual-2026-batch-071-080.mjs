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
  "2026-071": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高齢になると、若いころより睡眠時間は短くなる傾向があります。", "Seiring bertambahnya usia, durasi tidur cenderung lebih pendek dibanding saat muda."),
    sentence("65歳の人の妥当な睡眠時間としては、約6時間が最も適切です。", "Untuk usia 65 tahun, durasi tidur yang wajar dalam konteks soal ini adalah sekitar 6 jam."),
    sentence("長すぎる睡眠時間や極端に短い睡眠時間は、妥当な目安とはいえません。", "Durasi yang terlalu panjang atau terlalu pendek bukan perkiraan yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "Sekitar 12 jam", "is-wrong", [
    sentence("約12時間は65歳の人の一般的な睡眠時間としては長すぎます。", "Sekitar 12 jam terlalu panjang sebagai durasi tidur umum untuk usia 65 tahun.")
  ])}
  ${choice("Pilihan 2", "Sekitar 10 jam", "is-wrong", [
    sentence("約10時間も高齢者の妥当な睡眠時間としては長めです。", "Sekitar 10 jam juga terlalu panjang sebagai durasi tidur wajar pada lansia.")
  ])}
  ${choice("Pilihan 3", "Sekitar 8 jam", "is-wrong", [
    sentence("約8時間は成人では目安になることがありますが、65歳ではやや長めに考えます。", "Sekitar 8 jam bisa menjadi acuan untuk orang dewasa, tetapi untuk usia 65 tahun cenderung agak panjang dalam soal ini.")
  ])}
  ${choice("Pilihan 4", "Sekitar 6 jam", "is-correct", [
    sentence("65歳の人の妥当な睡眠時間として、約6時間が最も適切です。", "Sebagai durasi tidur wajar untuk usia 65 tahun, sekitar 6 jam paling tepat."),
    sentence("加齢に伴って睡眠時間が短くなることを押さえましょう。", "Ingat bahwa durasi tidur cenderung lebih pendek seiring penuaan.")
  ])}
  ${choice("Pilihan 5", "Sekitar 4 jam", "is-wrong", [
    sentence("約4時間は短すぎ、健康的な睡眠時間の目安としては適切ではありません。", "Sekitar 4 jam terlalu pendek dan tidak tepat sebagai acuan tidur yang sehat.")
  ])}
  `),

  "2026-072": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("キューブラー・ロスは、死の受容プロセスを5段階で示しました。", "Kubler-Ross menjelaskan proses penerimaan kematian dalam 5 tahap."),
    sentence("順番は、否認、怒り、取引、抑うつ、受容です。", "Urutannya adalah penyangkalan, marah, tawar-menawar, depresi, lalu penerimaan."),
    sentence("抑うつは第4段階にあたります。", "Depresi atau 抑うつ adalah tahap ke-4.")
  ])}
  ${choice("Pilihan 1", "Tahap 1", "is-wrong", [
    sentence("第1段階は否認です。", "Tahap 1 adalah penyangkalan."),
    sentence("死を受け入れられず、『そんなはずはない』と思う段階です。", "Ini tahap ketika seseorang belum bisa menerima kematian dan merasa 'tidak mungkin'.")
  ])}
  ${choice("Pilihan 2", "Tahap 2", "is-wrong", [
    sentence("第2段階は怒りです。", "Tahap 2 adalah marah."),
    sentence("なぜ自分がという怒りが出やすい段階です。", "Pada tahap ini mudah muncul kemarahan seperti 'mengapa saya'.")
  ])}
  ${choice("Pilihan 3", "Tahap 3", "is-wrong", [
    sentence("第3段階は取引です。", "Tahap 3 adalah tawar-menawar."),
    sentence("何かと引き換えに状況を変えたいと考える段階です。", "Ini tahap ketika seseorang ingin menukar sesuatu agar keadaan berubah.")
  ])}
  ${choice("Pilihan 4", "Tahap 4", "is-correct", [
    sentence("第4段階が抑うつです。", "Tahap 4 adalah depresi."),
    sentence("喪失や死を現実として感じ、深い悲しみが現れる段階です。", "Pada tahap ini kehilangan atau kematian terasa nyata dan muncul kesedihan mendalam.")
  ])}
  ${choice("Pilihan 5", "Tahap 5", "is-wrong", [
    sentence("第5段階は受容です。", "Tahap 5 adalah penerimaan."),
    sentence("死を完全に喜ぶという意味ではなく、現実として受け止めていく段階です。", "Ini bukan berarti senang terhadap kematian, tetapi mulai menerima kenyataan.")
  ])}
  `),

  "2026-073": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ハヴィガーストは、人生の各時期に達成すべき発達課題を示しました。", "Havighurst menjelaskan tugas perkembangan yang perlu dicapai pada tiap tahap kehidupan."),
    sentence("中年期の発達課題には、成人としての市民的・社会的責任を達成することが含まれます。", "Pada masa dewasa madya, salah satu tugas perkembangannya adalah mencapai tanggung jawab sipil dan sosial sebagai orang dewasa."),
    sentence("選択肢の中には、児童期、青年期、老年期など別の時期の課題も混ざっています。", "Di pilihan lain terdapat tugas dari tahap lain seperti masa anak, remaja, atau lansia.")
  ])}
  ${choice("Pilihan 1", "Mengembangkan hati nurani, moral, dan nilai", "is-wrong", [
    sentence("良心や道徳心を発達させることは、主に児童期の発達課題として考えます。", "Mengembangkan hati nurani dan moral terutama dipikirkan sebagai tugas perkembangan masa anak."),
    sentence("中年期の課題としては適切ではありません。", "Ini tidak tepat sebagai tugas masa dewasa madya.")
  ])}
  ${choice("Pilihan 2", "Mencapai tanggung jawab sipil dan sosial sebagai orang dewasa", "is-correct", [
    sentence("成人としての市民的・社会的責任を果たすことは、中年期の発達課題です。", "Memenuhi tanggung jawab sipil dan sosial sebagai orang dewasa adalah tugas perkembangan masa dewasa madya."),
    sentence("家庭、仕事、地域社会での役割を担うことと関係します。", "Ini berkaitan dengan menjalankan peran dalam keluarga, pekerjaan, dan masyarakat.")
  ])}
  ${choice("Pilihan 3", "Memperoleh rumah yang memuaskan", "is-wrong", [
    sentence("満足できる住宅を確保することは、主に成人初期の課題として扱われます。", "Memperoleh tempat tinggal yang memuaskan terutama dibahas sebagai tugas masa dewasa awal."),
    sentence("中年期の代表的な課題ではありません。", "Ini bukan tugas khas masa dewasa madya.")
  ])}
  ${choice("Pilihan 4", "Mempelajari peran sosial laki-laki atau perempuan", "is-wrong", [
    sentence("男性あるいは女性の社会的役割を身につけることは、主に青年期の課題です。", "Mempelajari peran sosial laki-laki atau perempuan terutama merupakan tugas masa remaja."),
    sentence("中年期の課題とは時期が異なります。", "Tahap waktunya berbeda dari masa dewasa madya.")
  ])}
  ${choice("Pilihan 5", "Menemukan kelompok sosial yang cocok", "is-wrong", [
    sentence("気心の合う社交集団を見つけることは、老年期の課題として扱われます。", "Menemukan kelompok sosial yang cocok biasanya dibahas sebagai tugas masa lanjut usia."),
    sentence("中年期として最も適切な選択肢ではありません。", "Ini bukan pilihan yang paling tepat untuk masa dewasa madya.")
  ])}
  `),

  "2026-074": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("自閉症スペクトラム障害では、社会的コミュニケーションの困難と、こだわりや反復的な行動が特徴です。", "Autism spectrum disorder ditandai oleh kesulitan komunikasi sosial serta minat terbatas atau perilaku berulang."),
    sentence("同じ動作や行動を繰り返すことは、自閉症スペクトラム障害の特徴に当てはまります。", "Mengulang gerakan atau perilaku yang sama adalah ciri yang sesuai dengan ASD."),
    sentence("ほかの選択肢は、学習障害やADHDなどの特徴に近い内容です。", "Pilihan lain lebih dekat dengan gangguan belajar atau ADHD.")
  ])}
  ${choice("Pilihan 1", "Sulit mengeja dan keliru huruf mirip", "is-wrong", [
    sentence("文字のつづりや類似文字の誤りは、限局性学習症の特徴に近い内容です。", "Kesulitan ejaan dan salah huruf mirip lebih dekat dengan gangguan belajar spesifik."),
    sentence("自閉症スペクトラム障害の代表的特徴ではありません。", "Ini bukan ciri utama ASD.")
  ])}
  ${choice("Pilihan 2", "Mengulang gerakan atau perilaku yang sama", "is-correct", [
    sentence("同じ動作や行動を繰り返すことは、反復的な行動としてASDの特徴です。", "Mengulang gerakan atau perilaku yang sama adalah perilaku repetitif yang menjadi ciri ASD."),
    sentence("こだわりや常同行動として出題されることがあります。", "Ini sering muncul dalam soal sebagai keterikatan kuat atau perilaku stereotip.")
  ])}
  ${choice("Pilihan 3", "Sulit mempertahankan perhatian", "is-wrong", [
    sentence("注意の持続が難しいことは、ADHDの不注意の特徴に近いです。", "Sulit mempertahankan perhatian lebih dekat dengan gejala inatensi pada ADHD."),
    sentence("ASDの特徴として最も適切とはいえません。", "Ini bukan yang paling tepat sebagai ciri ASD.")
  ])}
  ${choice("Pilihan 4", "Tidak bisa menunggu giliran dan menyela", "is-wrong", [
    sentence("順番を待てずに割り込むことは、ADHDの衝動性の特徴に近いです。", "Tidak bisa menunggu giliran dan menyela lebih dekat dengan impulsivitas pada ADHD."),
    sentence("自閉症スペクトラム障害の代表的特徴とは異なります。", "Ini berbeda dari ciri utama ASD.")
  ])}
  ${choice("Pilihan 5", "Sulit membandingkan besar kecil angka", "is-wrong", [
    sentence("数の大小の比較が難しいことは、算数に関する学習障害に近い内容です。", "Sulit membandingkan besar kecil angka lebih dekat dengan gangguan belajar pada matematika."),
    sentence("ASDの特徴としては適切ではありません。", "Ini tidak tepat sebagai ciri ASD.")
  ])}
  `),

  "2026-075": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("健康な状態と要介護状態の中間にある状態をフレイルといいます。", "Kondisi di antara sehat dan membutuhkan perawatan disebut frailty atau フレイル."),
    sentence("フレイルは、身体的、心理的、社会的な弱りが重なって起こります。", "Frailty terjadi karena gabungan kelemahan fisik, psikologis, dan sosial."),
    sentence("早く気づいて支援すれば、改善や予防が期待できる点も重要です。", "Penting juga bahwa jika dikenali dan didukung sejak dini, kondisi ini bisa dicegah atau diperbaiki.")
  ])}
  ${choice("Pilihan 1", "Aging", "is-wrong", [
    sentence("エイジングは加齢そのものを表す言葉です。", "Aging berarti proses penuaan itu sendiri."),
    sentence("健康と要介護の中間状態を示す用語ではありません。", "Ini bukan istilah untuk kondisi antara sehat dan membutuhkan perawatan.")
  ])}
  ${choice("Pilihan 2", "Sarcopenia", "is-wrong", [
    sentence("サルコペニアは筋肉量や筋力が低下した状態です。", "Sarcopenia adalah kondisi penurunan massa dan kekuatan otot."),
    sentence("フレイルの一因になりますが、中間状態全体を示す用語ではありません。", "Ini dapat menjadi salah satu faktor frailty, tetapi bukan istilah untuk keseluruhan kondisi antara sehat dan perlu perawatan.")
  ])}
  ${choice("Pilihan 3", "Locomotive syndrome", "is-wrong", [
    sentence("ロコモティブシンドロームは、運動器の障害によって移動機能が低下した状態です。", "Locomotive syndrome adalah penurunan fungsi mobilitas akibat gangguan sistem gerak."),
    sentence("フレイルより範囲が限定されています。", "Cakupannya lebih terbatas daripada frailty.")
  ])}
  ${choice("Pilihan 4", "Homeostasis", "is-wrong", [
    sentence("ホメオスタシスは、体内環境を一定に保とうとする働きです。", "Homeostasis adalah fungsi tubuh untuk menjaga lingkungan internal tetap stabil."),
    sentence("健康と要介護の中間状態を示す言葉ではありません。", "Ini bukan istilah untuk kondisi antara sehat dan membutuhkan perawatan.")
  ])}
  ${choice("Pilihan 5", "Frailty", "is-correct", [
    sentence("フレイルは、健康と要介護状態の中間にある虚弱な状態です。", "Frailty adalah kondisi rentan/lemah di antara sehat dan membutuhkan perawatan."),
    sentence("介護予防の重要なキーワードです。", "Ini adalah kata kunci penting dalam pencegahan kebutuhan perawatan.")
  ])}
  `),

  "2026-076": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("セクシュアリティは、生殖機能だけでなく、その人らしさや親密さ、性的な関心も含む広い概念です。", "Seksualitas bukan hanya fungsi reproduksi, tetapi juga mencakup identitas diri, keintiman, dan minat seksual."),
    sentence("高齢になってもセクシュアリティがなくなるわけではありません。", "Menjadi lansia tidak berarti seksualitas hilang."),
    sentence("女性では加齢に伴うホルモン変化などにより、性交痛を感じやすくなることがあります。", "Pada perempuan, perubahan hormon akibat penuaan dapat membuat nyeri saat hubungan seksual lebih mudah terjadi.")
  ])}
  ${choice("Pilihan 1", "Lansia kehilangan minat seksual", "is-wrong", [
    sentence("高齢になると性への関心が必ずなくなるわけではありません。", "Menjadi lansia tidak berarti minat seksual pasti hilang."),
    sentence("決めつけた表現は不適切です。", "Pernyataan yang menggeneralisasi seperti ini tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Pada laki-laki hormon seks tetap terjaga", "is-wrong", [
    sentence("男性でも加齢に伴って性ホルモンの分泌は変化します。", "Pada laki-laki pun sekresi hormon seksual berubah seiring penuaan."),
    sentence("維持されると言い切るのは適切ではありません。", "Tidak tepat mengatakan bahwa hormon tersebut tetap terjaga begitu saja.")
  ])}
  ${choice("Pilihan 3", "Perempuan lansia lebih mudah merasakan nyeri saat hubungan seksual", "is-correct", [
    sentence("女性は加齢や閉経後の変化により、腟の乾燥などが起こりやすくなります。", "Pada perempuan, penuaan dan perubahan setelah menopause dapat menyebabkan kekeringan vagina."),
    sentence("そのため、性交痛を感じやすくなることがあります。", "Karena itu, nyeri saat hubungan seksual dapat lebih mudah terjadi.")
  ])}
  ${choice("Pilihan 4", "Seksualitas hilang bersamaan dengan hilangnya fungsi reproduksi", "is-wrong", [
    sentence("セクシュアリティは生殖機能だけを意味するものではありません。", "Seksualitas tidak hanya berarti fungsi reproduksi."),
    sentence("生殖機能が低下しても、その人のセクシュアリティは残ります。", "Walaupun fungsi reproduksi menurun, seksualitas seseorang tetap ada.")
  ])}
  ${choice("Pilihan 5", "Tidak ada perbedaan gender pada hasrat seksual lansia", "is-wrong", [
    sentence("性的欲求には個人差が大きく、性差もみられることがあります。", "Hasrat seksual sangat bervariasi antar individu dan bisa juga ada perbedaan gender."),
    sentence("性差はみられないと言い切るのは適切ではありません。", "Tidak tepat menyatakan bahwa tidak ada perbedaan gender sama sekali.")
  ])}
  `),

  "2026-077": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("マズローの欲求階層説では、生理的欲求、安全欲求、所属・愛情欲求、承認欲求、自己実現欲求の順に考えます。", "Dalam teori hierarki kebutuhan Maslow, urutannya adalah kebutuhan fisiologis, keamanan, rasa memiliki/cinta, penghargaan, dan aktualisasi diri."),
    sentence("Aさんは食事や睡眠、仕事には大きな問題がなく、同年代の同僚と深く話したいと思っています。", "A tidak punya masalah besar pada makan, tidur, atau pekerjaan, tetapi ingin punya rekan sebaya untuk bicara mendalam."),
    sentence("これは仲間やつながりを求める所属・愛情欲求に当てはまります。", "Ini sesuai dengan kebutuhan rasa memiliki dan kasih sayang, yaitu kebutuhan akan hubungan dan kelompok.")
  ])}
  ${choice("Pilihan 1", "Kebutuhan fisiologis", "is-wrong", [
    sentence("生理的欲求は、食事、睡眠、排泄など生命維持に関する欲求です。", "Kebutuhan fisiologis berkaitan dengan makan, tidur, eliminasi, dan kebutuhan hidup dasar."),
    sentence("Aさんは食事や睡眠を工夫できており、ここが主な課題ではありません。", "A sudah dapat mengatur makan dan tidur, jadi ini bukan masalah utamanya.")
  ])}
  ${choice("Pilihan 2", "Kebutuhan rasa memiliki dan cinta", "is-correct", [
    sentence("同年代の同僚がほしい、深く話せる相手がほしいという気持ちは、所属・愛情欲求です。", "Keinginan punya rekan sebaya dan orang untuk bicara mendalam adalah kebutuhan rasa memiliki dan cinta."),
    sentence("仲間や人間関係を求める段階に当てはまります。", "Ini sesuai dengan tahap mencari hubungan dan kelompok.")
  ])}
  ${choice("Pilihan 3", "Kebutuhan keamanan", "is-wrong", [
    sentence("安全欲求は、安心して生活したい、危険を避けたいという欲求です。", "Kebutuhan keamanan adalah keinginan hidup aman dan menghindari bahaya."),
    sentence("問題文では生活や勤務状況に問題はないとされています。", "Pada soal tertulis kehidupan dan pekerjaannya tidak bermasalah.")
  ])}
  ${choice("Pilihan 4", "Kebutuhan penghargaan", "is-wrong", [
    sentence("承認欲求は、他者から認められたい、評価されたいという欲求です。", "Kebutuhan penghargaan adalah keinginan diakui atau dinilai baik oleh orang lain."),
    sentence("Aさんは上司に認めてほしい気持ちはないと述べています。", "A menyatakan tidak ingin diakui oleh atasan.")
  ])}
  ${choice("Pilihan 5", "Kebutuhan aktualisasi diri", "is-wrong", [
    sentence("自己実現欲求は、自分の能力を生かし、より自分らしく成長したいという欲求です。", "Aktualisasi diri adalah keinginan menggunakan kemampuan dan berkembang sesuai diri sendiri."),
    sentence("今回の中心は自己実現ではなく、人とのつながりです。", "Fokus kasus ini bukan aktualisasi diri, tetapi hubungan dengan orang lain.")
  ])}
  `),

  "2026-078": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("予備力とは、体が負荷に対応するために持っている余力のことです。", "Reserve capacity atau 予備力 adalah cadangan kemampuan tubuh untuk menghadapi beban."),
    sentence("加齢により予備力が低下すると、階段を上るなど負荷がかかったときに息切れしやすくなります。", "Jika reserve capacity menurun karena penuaan, seseorang lebih mudah sesak saat ada beban seperti naik tangga."),
    sentence("普段は問題なくても、負荷がかかったときに弱さが出る点がポイントです。", "Poin pentingnya: saat kondisi biasa tampak baik, kelemahan muncul ketika tubuh mendapat beban.")
  ])}
  ${choice("Pilihan 1", "Reserve capacity", "is-correct", [
    sentence("予備力は、運動や病気などの負荷に対応する余力です。", "Reserve capacity adalah cadangan kemampuan untuk menghadapi beban seperti aktivitas fisik atau penyakit."),
    sentence("加齢に伴う息切れしやすさと関係するため、正解です。", "Karena berkaitan dengan mudah sesak akibat penuaan, ini jawaban benar.")
  ])}
  ${choice("Pilihan 2", "Daya adaptasi", "is-wrong", [
    sentence("適応力は、環境や状況の変化に慣れて対応する力です。", "Daya adaptasi adalah kemampuan menyesuaikan diri terhadap perubahan lingkungan atau keadaan."),
    sentence("階段で息切れしやすくなる現象の中心ではありません。", "Ini bukan konsep utama untuk mudah sesak saat naik tangga.")
  ])}
  ${choice("Pilihan 3", "Daya imun", "is-wrong", [
    sentence("免疫力は、感染などから体を守る力です。", "Daya imun adalah kemampuan tubuh melindungi diri dari infeksi dan sejenisnya."),
    sentence("運動負荷による息切れとは直接の中心概念ではありません。", "Ini bukan konsep langsung utama untuk sesak akibat beban aktivitas.")
  ])}
  ${choice("Pilihan 4", "Daya tahan/resistensi", "is-wrong", [
    sentence("抵抗力は、病気や外部刺激に抵抗する力として使われます。", "Resistensi adalah kemampuan melawan penyakit atau rangsangan luar."),
    sentence("階段を上ると息切れしやすい説明としては予備力が適切です。", "Untuk menjelaskan mudah sesak saat naik tangga, reserve capacity lebih tepat.")
  ])}
  ${choice("Pilihan 5", "Daya pemulihan", "is-wrong", [
    sentence("回復力は、疲労や病気から元に戻る力です。", "Daya pemulihan adalah kemampuan pulih dari lelah atau sakit."),
    sentence("負荷がかかった瞬間に息切れしやすくなる説明とは異なります。", "Ini berbeda dari penjelasan mudah sesak saat tubuh sedang mendapat beban.")
  ])}
  `),

  "2026-079": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高齢者は、複数の疾患を同時に持ちやすい特徴があります。", "Lansia cenderung memiliki beberapa penyakit sekaligus."),
    sentence("症状が典型的に出にくいことや、慢性疾患が多いことも特徴です。", "Gejala juga sering tidak khas, dan penyakit kronis banyak ditemukan."),
    sentence("一つの症状だけで判断せず、全身状態や複数の病気を考える視点が必要です。", "Jangan menilai hanya dari satu gejala; perlu melihat kondisi keseluruhan dan kemungkinan beberapa penyakit.")
  ])}
  ${choice("Pilihan 1", "Menunjukkan gejala khas", "is-wrong", [
    sentence("高齢者では、病気でも典型的な症状が出にくいことがあります。", "Pada lansia, gejala khas sering tidak muncul meskipun ada penyakit."),
    sentence("発熱や痛みがはっきり出ない場合もあります。", "Demam atau nyeri kadang tidak tampak jelas.")
  ])}
  ${choice("Pilihan 2", "Kehidupan menjadi aktif", "is-wrong", [
    sentence("疾患や症状があると、生活は活発になるより活動性が低下しやすくなります。", "Jika ada penyakit atau gejala, aktivitas lebih mudah menurun daripada menjadi aktif."),
    sentence("高齢者の疾患の特徴としては適切ではありません。", "Ini tidak tepat sebagai ciri penyakit pada lansia.")
  ])}
  ${choice("Pilihan 3", "Menjadi lebih sensitif terhadap nyeri", "is-wrong", [
    sentence("高齢者では痛みの訴えが弱かったり、症状がわかりにくかったりすることがあります。", "Pada lansia, keluhan nyeri bisa lemah atau gejala sulit dipahami."),
    sentence("痛みに敏感になると言い切るのは適切ではありません。", "Tidak tepat menyatakan pasti menjadi lebih sensitif terhadap nyeri.")
  ])}
  ${choice("Pilihan 4", "Mudah memiliki beberapa penyakit", "is-correct", [
    sentence("高齢者は、加齢や生活歴の影響で複数の疾患を持ちやすくなります。", "Lansia mudah memiliki beberapa penyakit karena penuaan dan riwayat hidup."),
    sentence("この記述が最も適切です。", "Pernyataan ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "Penyakit kronis sedikit", "is-wrong", [
    sentence("高齢者では慢性的な疾患が多くみられます。", "Pada lansia, penyakit kronis banyak ditemukan."),
    sentence("慢性的な疾患は少ないという説明は誤りです。", "Pernyataan bahwa penyakit kronis sedikit adalah salah.")
  ])}
  `),

  "2026-080": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは冬に電気毛布を常に使用し、入浴後でもあり、皮膚が乾燥しています。", "A selalu memakai selimut listrik saat musim dingin, baru mandi sehari sebelumnya, dan kulitnya kering."),
    sentence("乾燥した皮膚とかゆみ、引っかき傷があり、ほかの皮膚異常はみられません。", "Ada kulit kering, gatal, dan bekas garukan, tanpa kelainan kulit lain."),
    sentence("この状況では、老人性皮膚掻痒症が最も考えられます。", "Dalam situasi ini, senile pruritus atau gatal kulit pada lansia paling mungkin.")
  ])}
  ${choice("Pilihan 1", "Scabies berkrusta", "is-wrong", [
    sentence("角化型疥癬では、厚い角質や強い感染性が問題になります。", "Pada scabies berkrusta, masalahnya adalah penebalan keratin dan penularan yang kuat."),
    sentence("問題文には疥癬を疑う特徴的な皮疹や感染状況は示されていません。", "Soal tidak menunjukkan ruam khas atau situasi infeksi yang mencurigakan scabies.")
  ])}
  ${choice("Pilihan 2", "Herpes zoster", "is-wrong", [
    sentence("帯状疱疹では、片側に帯状の水疱や痛みが出ることが多いです。", "Herpes zoster sering menimbulkan lepuh seperti pita di satu sisi tubuh dan nyeri."),
    sentence("Aさんには水疱や片側性の強い痛みは示されていません。", "Pada A tidak dijelaskan adanya lepuh atau nyeri kuat satu sisi.")
  ])}
  ${choice("Pilihan 3", "Luka tekan", "is-wrong", [
    sentence("褥瘡は圧迫が続く部位に起こる皮膚・組織の損傷です。", "Luka tekan adalah kerusakan kulit/jaringan pada area yang terus tertekan."),
    sentence("今回の主な症状は乾燥とかゆみであり、褥瘡の説明とは合いません。", "Gejala utama kasus ini adalah kering dan gatal, tidak cocok dengan luka tekan.")
  ])}
  ${choice("Pilihan 4", "Senile pruritus", "is-correct", [
    sentence("老人性皮膚掻痒症は、高齢者の皮膚乾燥などによってかゆみが出る状態です。", "Senile pruritus adalah kondisi gatal pada lansia yang sering disebabkan kulit kering."),
    sentence("冬、電気毛布、入浴後、皮膚乾燥という条件がそろっているため、最も適切です。", "Karena ada faktor musim dingin, selimut listrik, setelah mandi, dan kulit kering, ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "Arteriosclerosis obliterans", "is-wrong", [
    sentence("閉塞性動脈硬化症では、下肢の冷感、しびれ、歩行時痛などが問題になります。", "Arteriosclerosis obliterans menimbulkan masalah seperti kaki dingin, baal, atau nyeri saat berjalan."),
    sentence("皮膚乾燥によるかゆみを中心とする今回の症状とは合いません。", "Ini tidak cocok dengan gejala utama pada soal, yaitu gatal akibat kulit kering.")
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
