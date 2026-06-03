import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  "2024-051": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害の受容には、ショック期、否認期、混乱期、解決への努力期、受容期という段階があります。", "Penerimaan disabilitas memiliki tahap: syok, penyangkalan, kebingungan, usaha menuju penyelesaian, dan penerimaan."),
    sentence("受容期では、障害を自分の一部として受け止め、できることに目を向けて前向きに行動します。", "Pada tahap penerimaan, seseorang menerima disabilitas sebagai bagian dari dirinya dan mulai berfokus pada hal yang masih bisa dilakukan."),
    sentence("したがって、できることに目を向けて行動することが最も適切です。", "Karena itu, berfokus pada hal yang bisa dilakukan dan bertindak adalah jawaban paling tepat.")
  ])}
  ${choice("Pilihan 1", "障害の自覚がない", "is-wrong", [
    sentence("障害があるという自覚がない状態は、否認期に当たります。", "Tidak menyadari atau tidak mengakui adanya disabilitas termasuk tahap penyangkalan."),
    sentence("受容期の言動ではありません。", "Ini bukan perilaku pada tahap penerimaan.")
  ])}
  ${choice("Pilihan 2", "周囲に不満をぶつける", "is-wrong", [
    sentence("周囲に怒りや不満をぶつけることは、混乱期にみられます。", "Meluapkan kemarahan atau ketidakpuasan kepada sekitar terlihat pada tahap kebingungan."),
    sentence("不安や悲しみが怒りとして出ることがあります。", "Kecemasan atau kesedihan bisa muncul sebagai kemarahan.")
  ])}
  ${choice("Pilihan 3", "自分が悪いと悲観する", "is-wrong", [
    sentence("自分が悪いと悲観することも、混乱期の反応として考えます。", "Merasa pesimis dan menyalahkan diri sendiri juga dapat dipahami sebagai reaksi pada tahap kebingungan."),
    sentence("受容期の前向きな行動とは違います。", "Ini berbeda dari tindakan positif pada tahap penerimaan.")
  ])}
  ${choice("Pilihan 4", "価値観が転換し始める", "is-wrong", [
    sentence("価値観が転換し始めるのは、解決への努力期に近い状態です。", "Mulai terjadi perubahan nilai lebih dekat dengan tahap usaha menuju penyelesaian."),
    sentence("できることを見つけながら前向きになり始める時期です。", "Ini adalah masa mulai menjadi positif sambil menemukan hal yang masih bisa dilakukan."),
    sentence("受容期そのものとしては、選択肢5のほうが適切です。", "Sebagai tahap penerimaan itu sendiri, pilihan 5 lebih tepat.")
  ])}
  ${choice("Pilihan 5", "できることに目を向けて行動する", "is-correct", [
    sentence("受容期では、障害を自分の一部として受け止めます。", "Pada tahap penerimaan, disabilitas diterima sebagai bagian dari diri."),
    sentence("そのうえで、できることに目を向け、社会や家庭での役割を見出して行動します。", "Kemudian orang tersebut berfokus pada hal yang dapat dilakukan dan menemukan peran dalam keluarga atau masyarakat."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-052": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("統合失調症には、陽性症状、陰性症状、認知機能障害などがあります。", "Skizofrenia memiliki gejala positif, gejala negatif, dan gangguan fungsi kognitif."),
    sentence("特徴的な陽性症状には、幻覚や妄想があります。", "Gejala positif yang khas antara lain halusinasi dan delusi."),
    sentence("選択肢の中では、妄想が最も適切です。", "Di antara pilihan, delusi adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "振戦せん妄", "is-wrong", [
    sentence("振戦せん妄は、重いアルコール依存症の離脱症状などでみられます。", "Delirium tremens dapat terlihat pada gejala putus alkohol berat."),
    sentence("統合失調症の特徴的な症状ではありません。", "Ini bukan gejala khas skizofrenia.")
  ])}
  ${choice("Pilihan 2", "妄想", "is-correct", [
    sentence("妄想は、実際にはないことを強く信じ込む症状です。", "Delusi adalah gejala ketika seseorang sangat meyakini sesuatu yang tidak nyata."),
    sentence("統合失調症の陽性症状として代表的です。", "Ini merupakan gejala positif yang khas pada skizofrenia."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "強迫性障害", "is-wrong", [
    sentence("強迫性障害は、強い不安を打ち消すために確認や手洗いなどを繰り返す病気です。", "Gangguan obsesif kompulsif adalah kondisi ketika seseorang mengulang tindakan seperti mengecek atau mencuci tangan untuk meredakan kecemasan kuat."),
    sentence("統合失調症の特徴的な症状そのものではありません。", "Ini bukan gejala khas skizofrenia itu sendiri.")
  ])}
  ${choice("Pilihan 4", "抑うつ気分", "is-wrong", [
    sentence("抑うつ気分は、気持ちが落ち込む状態です。", "Mood depresif adalah keadaan perasaan yang turun atau sedih."),
    sentence("統合失調症で気分の落ち込みがみられることはありますが、特徴的な症状としては妄想や幻覚が重要です。", "Pada skizofrenia bisa ada penurunan mood, tetapi gejala khas yang penting adalah delusi dan halusinasi.")
  ])}
  ${choice("Pilihan 5", "健忘", "is-wrong", [
    sentence("健忘は、記憶が抜け落ちる状態です。", "Amnesia adalah kondisi hilangnya ingatan."),
    sentence("統合失調症では認知機能障害がみられることがありますが、健忘が特徴的症状とはいえません。", "Pada skizofrenia dapat terjadi gangguan kognitif, tetapi amnesia bukan gejala khas utamanya.")
  ])}
  `),

  "2024-053": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("糖尿病の三大合併症は、神経障害、網膜症、腎症です。", "Tiga komplikasi besar diabetes adalah neuropati, retinopati, dan nefropati."),
    sentence("Bさんには糖尿病性網膜症による視覚障害があり、末梢神経障害も出ています。", "B memiliki gangguan penglihatan akibat retinopati diabetik dan juga gejala neuropati perifer."),
    sentence("末梢神経障害では足の感覚が鈍くなり、傷に気づきにくく、潰瘍や壊疽につながることがあります。", "Pada neuropati perifer, sensasi kaki menurun sehingga luka sulit disadari dan dapat berkembang menjadi ulkus atau gangren."),
    sentence("そのため、足先の傷や壊疽などに注意します。", "Karena itu, perlu memperhatikan luka dan gangren pada ujung kaki.")
  ])}
  ${choice("Pilihan 1", "水晶体の白濁", "is-wrong", [
    sentence("水晶体の白濁は白内障の症状です。", "Kekeruhan lensa adalah gejala katarak."),
    sentence("糖尿病性網膜症とは、網膜の血管障害による視力低下や失明リスクのことです。", "Retinopati diabetik adalah risiko penurunan penglihatan atau kebutaan akibat gangguan pembuluh darah retina.")
  ])}
  ${choice("Pilihan 2", "口腔粘膜や外陰部の潰瘍", "is-wrong", [
    sentence("口腔粘膜や外陰部の潰瘍は、ベーチェット病などでみられる症状です。", "Ulkus pada mukosa mulut dan genital dapat terlihat pada penyakit Behcet."),
    sentence("糖尿病性末梢神経障害で最も注意する点ではありません。", "Ini bukan hal yang paling perlu diperhatikan pada neuropati perifer diabetik.")
  ])}
  ${choice("Pilihan 3", "振戦や筋固縮", "is-wrong", [
    sentence("振戦や筋固縮は、パーキンソン病などでみられる代表的症状です。", "Tremor dan kekakuan otot adalah gejala khas pada penyakit Parkinson dan sejenisnya."),
    sentence("糖尿病の合併症として最も注意する内容ではありません。", "Ini bukan hal utama yang harus diperhatikan sebagai komplikasi diabetes pada kasus ini.")
  ])}
  ${choice("Pilihan 4", "足先の傷や壊疽", "is-correct", [
    sentence("糖尿病性神経障害では、足先のしびれや感覚低下が起こります。", "Pada neuropati diabetik, dapat terjadi kebas dan penurunan sensasi pada ujung kaki."),
    sentence("小さな傷に気づかず、潰瘍や壊疽へ進むことがあります。", "Luka kecil bisa tidak disadari dan berkembang menjadi ulkus atau gangren."),
    sentence("介護福祉職は、足の皮膚状態を継続して確認することが大切です。", "Petugas介護 perlu memeriksa kondisi kulit kaki secara berkelanjutan.")
  ])}
  ${choice("Pilihan 5", "感音性難聴", "is-wrong", [
    sentence("感音性難聴は、内耳や聴神経などの障害で起こる難聴です。", "Tuli sensorineural terjadi karena gangguan telinga dalam atau saraf pendengaran."),
    sentence("糖尿病で難聴リスクが関係することはありますが、この事例で最も注意する点は足の病変です。", "Diabetes dapat berkaitan dengan risiko gangguan pendengaran, tetapi pada kasus ini yang paling perlu diperhatikan adalah perubahan pada kaki.")
  ])}
  `),

  "2024-054": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ALSは、体を動かす神経が障害され、筋力低下が進む病気です。", "ALS adalah penyakit ketika saraf motorik terganggu dan kelemahan otot makin berkembang."),
    sentence("進行すると、手足、飲み込み、発声、呼吸、痰の排出などが難しくなります。", "Saat berkembang, gerak tangan-kaki, menelan, berbicara, bernapas, dan mengeluarkan dahak menjadi sulit."),
    sentence("一方で、意識や感覚は保たれることが特徴です。", "Sebaliknya, kesadaran dan sensasi biasanya tetap terjaga."),
    sentence("そのため、身体の痛みがわかるという記述が最も適切です。", "Karena itu, pernyataan bahwa ia dapat merasakan nyeri tubuh adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "誤嚥せず食事できる", "is-wrong", [
    sentence("ALSでは、喉や舌の筋力が低下し、嚥下障害が起こることがあります。", "Pada ALS, otot tenggorokan dan lidah melemah sehingga dapat terjadi gangguan menelan."),
    sentence("症状が進行しているCさんが、誤嚥せず食事できると考えるのは適切ではありません。", "Tidak tepat menganggap C yang gejalanya sudah berkembang dapat makan tanpa risiko aspirasi.")
  ])}
  ${choice("Pilihan 2", "明瞭に話せる", "is-wrong", [
    sentence("ALSでは、口や舌の筋肉が弱くなり、構音障害が出ることがあります。", "Pada ALS, otot mulut dan lidah melemah sehingga dapat muncul gangguan artikulasi."),
    sentence("明瞭に話せるとは限りません。", "Tidak dapat dipastikan ia masih dapat berbicara jelas.")
  ])}
  ${choice("Pilihan 3", "身体の痛みがわかる", "is-correct", [
    sentence("ALSでは運動神経が障害されますが、感覚は保たれます。", "Pada ALS, saraf motorik terganggu, tetapi sensasi tetap terjaga."),
    sentence("そのため、痛みや触られた感覚は分かります。", "Karena itu, rasa nyeri dan sentuhan tetap dapat dirasakan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "自力で痰を排出できる", "is-wrong", [
    sentence("ALSが進行すると、呼吸筋や咳をする力も弱くなります。", "Saat ALS berkembang, otot pernapasan dan kekuatan batuk juga melemah."),
    sentence("痰を自力で出すことが難しくなることがあります。", "Mengeluarkan dahak sendiri dapat menjadi sulit.")
  ])}
  ${choice("Pilihan 5", "箸を上手に使える", "is-wrong", [
    sentence("ALSでは手足の筋力低下が進みます。", "Pada ALS, kelemahan otot tangan dan kaki berkembang."),
    sentence("症状が進んだ状態では、箸などの細かい動作も難しくなります。", "Pada kondisi yang sudah berkembang, gerakan halus seperti menggunakan sumpit menjadi sulit.")
  ])}
  `),

  "2024-055": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Dさんは、日常生活の金銭管理に支援を受けています。", "D menerima dukungan dalam pengelolaan uang sehari-hari."),
    sentence("社会福祉協議会の生活支援員が、銀行でのお金の引き出しや小遣い帳の記録を支援しています。", "Petugas dukungan hidup dari社会福祉協議会 membantu menarik uang di bank dan mencatat buku uang saku."),
    sentence("このような日常的な金銭管理を支援する事業は、日常生活自立支援事業です。", "Program yang mendukung pengelolaan uang sehari-hari seperti ini adalah日常生活自立支援事業.")
  ])}
  ${choice("Pilihan 1", "障害者相談支援事業", "is-wrong", [
    sentence("障害者相談支援事業は、障害福祉サービスの利用相談や情報提供などを行います。", "障害者相談支援事業 memberi konsultasi penggunaan layanan kesejahteraan disabilitas dan informasi terkait."),
    sentence("日常的な金銭管理を直接支援する事業としては適切ではありません。", "Ini bukan program yang secara langsung mendukung pengelolaan uang harian.")
  ])}
  ${choice("Pilihan 2", "自立生活援助事業", "is-wrong", [
    sentence("自立生活援助は、居宅を訪問して生活状況を確認し、必要な助言や連絡調整を行う支援です。", "自立生活援助 adalah dukungan dengan mengunjungi rumah, memeriksa kondisi hidup, memberi saran, dan melakukan koordinasi bila diperlukan."),
    sentence("この事例の中心である金銭管理支援とは違います。", "Ini berbeda dari inti kasus, yaitu dukungan pengelolaan uang.")
  ])}
  ${choice("Pilihan 3", "日常生活自立支援事業", "is-correct", [
    sentence("日常生活自立支援事業は、判断能力が十分でない人の福祉サービス利用や日常的金銭管理を支援します。", "日常生活自立支援事業 mendukung orang dengan kemampuan menilai yang kurang memadai dalam penggunaan layanan kesejahteraan dan pengelolaan uang sehari-hari."),
    sentence("社会福祉協議会が実施主体であり、生活支援員が支援します。", "Pelaksananya adalah社会福祉協議会, dan dukungan diberikan oleh petugas dukungan hidup."),
    sentence("この事例に最も合っています。", "Ini paling sesuai dengan kasus.")
  ])}
  ${choice("Pilihan 4", "成年後見制度利用支援事業", "is-wrong", [
    sentence("成年後見制度利用支援事業は、成年後見制度の利用を支援する事業です。", "成年後見制度利用支援事業 adalah program untuk membantu penggunaan sistem perwalian dewasa."),
    sentence("今回のような生活支援員による日常的な金銭管理支援とは異なります。", "Ini berbeda dari dukungan pengelolaan uang harian oleh petugas dukungan hidup pada kasus ini.")
  ])}
  ${choice("Pilihan 5", "日常生活用具給付等事業", "is-wrong", [
    sentence("日常生活用具給付等事業は、障害のある人に必要な用具を給付または貸与する事業です。", "日常生活用具給付等事業 adalah program pemberian atau peminjaman alat bantu yang diperlukan penyandang disabilitas."),
    sentence("金銭管理を支援する事業ではありません。", "Ini bukan program untuk mendukung pengelolaan uang.")
  ])}
  `),

  "2024-056": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害の特性に合わせて休憩時間を調整することは、社会参加の障壁を取り除くための調整です。", "Menyesuaikan waktu istirahat sesuai karakteristik disabilitas adalah penyesuaian untuk menghilangkan hambatan partisipasi sosial."),
    sentence("障害のある人が障害のない人と同じように権利を行使できるようにする配慮を、合理的配慮といいます。", "Penyesuaian agar penyandang disabilitas dapat menggunakan haknya setara dengan orang tanpa disabilitas disebut合理的配慮."),
    sentence("したがって、この問題の考え方は合理的配慮です。", "Jadi konsep dalam soal ini adalah合理的配慮.")
  ])}
  ${choice("Pilihan 1", "全人間的復権", "is-wrong", [
    sentence("全人間的復権は、リハビリテーションの理念に関係します。", "Pemulihan martabat manusia secara menyeluruh berkaitan dengan prinsip rehabilitasi."),
    sentence("身体的、精神的、社会的、職業的に人間らしく生きる権利を回復する考え方です。", "Ini adalah gagasan memulihkan hak untuk hidup manusiawi secara fisik, mental, sosial, dan pekerjaan."),
    sentence("休憩時間の調整という具体的配慮の説明としては合理的配慮が適切です。", "Untuk penyesuaian konkret seperti waktu istirahat,合理的配慮 lebih tepat.")
  ])}
  ${choice("Pilihan 2", "合理的配慮", "is-correct", [
    sentence("合理的配慮は、障害特性に合わせて必要な変更や調整を行うことです。", "合理的配慮 adalah melakukan perubahan atau penyesuaian yang diperlukan sesuai karakteristik disabilitas."),
    sentence("休憩時間の調整も、その人が平等に参加するための配慮になります。", "Penyesuaian waktu istirahat juga menjadi dukungan agar orang tersebut dapat berpartisipasi secara setara."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "自立生活運動", "is-wrong", [
    sentence("自立生活運動は、障害者自身の自己決定と地域での自立生活を重視する社会運動です。", "Gerakan hidup mandiri menekankan keputusan diri penyandang disabilitas dan hidup mandiri di masyarakat."),
    sentence("休憩時間の調整という考え方そのものではありません。", "Ini bukan istilah untuk penyesuaian waktu istirahat itu sendiri.")
  ])}
  ${choice("Pilihan 4", "意思決定支援", "is-wrong", [
    sentence("意思決定支援は、本人が自分の意思に基づいて選択できるよう支援することです。", "Dukungan pengambilan keputusan adalah membantu seseorang memilih berdasarkan kehendaknya sendiri."),
    sentence("障害特性に合わせた環境調整を示す用語としては合理的配慮が適切です。", "Untuk istilah penyesuaian lingkungan sesuai karakteristik disabilitas,合理的配慮 lebih tepat.")
  ])}
  ${choice("Pilihan 5", "共同生活援助", "is-wrong", [
    sentence("共同生活援助は、障害のある人がグループホームなどで共同生活を送るサービスです。", "共同生活援助 adalah layanan bagi penyandang disabilitas untuk hidup bersama di group home dan sejenisnya."),
    sentence("考え方ではなく、障害福祉サービスの一つです。", "Ini adalah salah satu layanan kesejahteraan disabilitas, bukan konsep penyesuaian.")
  ])}
  `),

  "2024-057": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害福祉サービスを利用するときには、本人の意向に基づいてサービス等利用計画案を作成します。", "Saat menggunakan layanan kesejahteraan disabilitas, rancangan rencana penggunaan layanan dibuat berdasarkan keinginan orang tersebut."),
    sentence("この計画案を作成する事業所には、相談支援専門員を置く必要があります。", "Kantor yang membuat rencana ini harus memiliki相談支援専門員."),
    sentence("介護保険のケアマネジャーと混同しないようにします。", "Jangan tertukar dengan care manager dalam介護保険.")
  ])}
  ${choice("Pilihan 1", "介護支援専門員", "is-wrong", [
    sentence("介護支援専門員は、介護保険サービスのケアプラン作成などに関わる専門職です。", "Care manager adalah profesi yang terkait penyusunan care plan untuk layanan介護保険."),
    sentence("障害福祉サービスのサービス等利用計画案を作る専門職としては適切ではありません。", "Ini bukan profesi yang tepat untuk membuat rancangan rencana penggunaan layanan障害福祉.")
  ])}
  ${choice("Pilihan 2", "社会福祉士", "is-wrong", [
    sentence("社会福祉士は、福祉や医療の場で相談援助を行う専門職です。", "社会福祉士 adalah profesi yang memberi bantuan konsultasi di bidang kesejahteraan dan medis."),
    sentence("サービス等利用計画案を作成する事業所に必ず置く専門職としては相談支援専門員です。", "Profesi yang harus ada di kantor pembuat rencana layanan adalah相談支援専門員.")
  ])}
  ${choice("Pilihan 3", "介護福祉士", "is-wrong", [
    sentence("介護福祉士は、介護現場で直接的な介護を行う専門職です。", "介護福祉士 adalah profesi yang memberikan perawatan langsung di lapangan介護."),
    sentence("サービス等利用計画案の作成を担う専門職ではありません。", "Ini bukan profesi yang bertanggung jawab membuat rancangan rencana penggunaan layanan.")
  ])}
  ${choice("Pilihan 4", "民生委員", "is-wrong", [
    sentence("民生委員は、地域住民の相談や見守りを行う地域の支援者です。", "民生委員 adalah pendukung masyarakat yang melakukan pemantauan dan konsultasi warga setempat."),
    sentence("サービス等利用計画案を作成する専門職ではありません。", "Ini bukan profesi pembuat rancangan rencana penggunaan layanan.")
  ])}
  ${choice("Pilihan 5", "相談支援専門員", "is-correct", [
    sentence("相談支援専門員は、障害福祉サービスの利用に関する計画作成や相談支援を行います。", "相談支援専門員 membuat rencana dan memberi dukungan konsultasi terkait penggunaan layanan kesejahteraan disabilitas."),
    sentence("サービス等利用計画案を作成する事業所に置く専門職です。", "Ini adalah profesi yang ditempatkan di kantor pembuat rancangan rencana penggunaan layanan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-058": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("家族の介護力とは、家族が介護を継続し、適切に支える力のことです。", "Kemampuan perawatan keluarga adalah kemampuan keluarga untuk terus memberikan dan mendukung perawatan secara tepat."),
    sentence("アセスメントでは、本人だけでなく、家族一人ひとりの状況と家族全体の生活を見る必要があります。", "Dalam asesmen, perlu melihat bukan hanya individu yang dirawat, tetapi kondisi tiap anggota keluarga dan kehidupan keluarga secara keseluruhan."),
    sentence("介護意欲、健康状態、時間、経済状況、住環境などを広く確認します。", "Hal yang diperiksa luas mencakup motivasi merawat, kesehatan, waktu, ekonomi, dan lingkungan rumah.")
  ])}
  ${choice("Pilihan 1", "障害者個人のニーズを重視", "is-wrong", [
    sentence("障害者本人のニーズはもちろん重要です。", "Kebutuhan penyandang disabilitas itu sendiri tentu penting."),
    sentence("しかし、家族の介護力を見るときは、本人だけでなく家族全体を見る必要があります。", "Namun saat menilai kemampuan perawatan keluarga, perlu melihat seluruh keluarga, bukan hanya orangnya.")
  ])}
  ${choice("Pilihan 2", "家族のニーズを重視", "is-wrong", [
    sentence("家族のニーズも大切な情報です。", "Kebutuhan keluarga juga informasi penting."),
    sentence("ただし、家族の介護力の評価では、ニーズだけでなく生活全体や負担状況も確認します。", "Namun dalam menilai kemampuan perawatan keluarga, yang dilihat bukan hanya kebutuhan, tetapi juga kehidupan menyeluruh dan beban perawatan.")
  ])}
  ${choice("Pilihan 3", "家族の主観の共通部分を重視", "is-wrong", [
    sentence("家族の感じ方を聞くことは必要です。", "Mendengar perasaan keluarga memang diperlukan."),
    sentence("しかし、主観の共通部分だけでなく、客観的に家族全体の状況を把握することが大切です。", "Namun yang penting bukan hanya bagian subjektif yang sama, melainkan memahami kondisi seluruh keluarga secara objektif.")
  ])}
  ${choice("Pilihan 4", "個人と家族全体の生活を見る", "is-correct", [
    sentence("家族を構成する一人ひとりの健康、時間、意欲、役割を確認します。", "Periksa kesehatan, waktu, motivasi, dan peran tiap anggota keluarga."),
    sentence("同時に、家族全体の生活、経済状況、住環境、介護負担も見ます。", "Pada saat yang sama, lihat kehidupan keluarga secara keseluruhan, ekonomi, lingkungan rumah, dan beban介護."),
    sentence("この広い視点が家族の介護力アセスメントに必要です。", "Sudut pandang luas ini diperlukan dalam asesmen kemampuan perawatan keluarga.")
  ])}
  ${choice("Pilihan 5", "支援者の価値観を基準にする", "is-wrong", [
    sentence("アセスメントは、支援者の価値観だけを基準にして行うものではありません。", "Asesmen tidak dilakukan berdasarkan nilai pribadi pendukung saja."),
    sentence("本人と家族の状況を客観的に理解することが必要です。", "Yang diperlukan adalah memahami kondisi orang tersebut dan keluarganya secara objektif.")
  ])}
  `),

  "2024-059": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("喀痰吸引等は、本来医師や看護師などが行う医行為にあたります。", "Suction dahak dan tindakan sejenis pada dasarnya termasuk tindakan medis yang dilakukan dokter atau perawat."),
    sentence("研修を修了した介護職員も、登録された事業所で一定の条件を満たせば実施できます。", "Petugas介護 yang menyelesaikan pelatihan dapat melakukannya bila bekerja di kantor terdaftar yang memenuhi syarat."),
    sentence("登録事業所には、医療関係者との連携体制を確保することが求められます。", "Kantor terdaftar wajib memastikan sistem kerja sama dengan tenaga medis.")
  ])}
  ${choice("Pilihan 1", "登録研修機関になる", "is-wrong", [
    sentence("登録研修機関は、喀痰吸引等を行う職員を養成する研修機関です。", "Lembaga pelatihan terdaftar adalah lembaga yang melatih staf untuk melakukan suction dahak dan tindakan sejenis."),
    sentence("訪問介護事業所が喀痰吸引等を実施するために、研修機関になる必要はありません。", "Kantor home care tidak harus menjadi lembaga pelatihan agar dapat terdaftar melakukan tindakan tersebut.")
  ])}
  ${choice("Pilihan 2", "医師の安全委員会に参加", "is-wrong", [
    sentence("安全委員会など安全に実施するための体制は、事業所側で整える必要があります。", "Sistem untuk pelaksanaan aman, seperti komite keselamatan, perlu disiapkan oleh pihak kantor layanan."),
    sentence("医師が設置する安全委員会に参加するという説明は適切ではありません。", "Pernyataan bahwa harus ikut komite keselamatan yang dibentuk dokter tidak tepat.")
  ])}
  ${choice("Pilihan 3", "計画書作成を看護師に依頼", "is-wrong", [
    sentence("喀痰吸引等計画書は、医師の指示書などをもとに作成します。", "Rencana suction dahak dibuat berdasarkan instruksi dokter dan informasi terkait."),
    sentence("看護師に作成を依頼すること自体が登録時に行うべき事項ではありません。", "Meminta perawat membuat rencana bukan hal utama yang harus dilakukan kantor saat registrasi.")
  ])}
  ${choice("Pilihan 4", "ケアマネジャーの文書指示", "is-wrong", [
    sentence("喀痰吸引等は医行為に関係するため、医師の指示に基づいて行います。", "Karena suction dahak berkaitan dengan tindakan medis, pelaksanaannya berdasarkan instruksi dokter."),
    sentence("介護支援専門員の文書指示で実施するものではありません。", "Tindakan ini bukan dilakukan berdasarkan instruksi tertulis care manager.")
  ])}
  ${choice("Pilihan 5", "医療関係者との連携体制確保", "is-correct", [
    sentence("喀痰吸引等を安全に行うには、医師や看護師など医療関係者との連携が不可欠です。", "Untuk melakukan suction dahak dengan aman, kerja sama dengan tenaga medis seperti dokter dan perawat sangat penting."),
    sentence("登録基準として、医療関係者との連携体制の確保が求められます。", "Sebagai syarat registrasi, harus ada sistem kerja sama dengan tenaga medis."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-060": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("呼吸器官は、空気を体内に取り入れ、肺でガス交換を行うための器官です。", "Organ pernapasan adalah organ untuk memasukkan udara ke tubuh dan melakukan pertukaran gas di paru."),
    sentence("気管は、喉から肺へ空気を送る通り道です。", "Trakea adalah jalur udara dari tenggorokan menuju paru-paru."),
    sentence("したがって、気管は空気の通り道であるという記述が正しいです。", "Jadi pernyataan bahwa trakea adalah jalur udara adalah benar.")
  ])}
  ${choice("Pilihan 1", "鼻腔は上葉・中葉・下葉に分かれる", "is-wrong", [
    sentence("上葉・中葉・下葉に分かれるのは右肺です。", "Yang terbagi menjadi lobus atas, tengah, dan bawah adalah paru kanan."),
    sentence("鼻腔の説明ではありません。", "Ini bukan penjelasan rongga hidung.")
  ])}
  ${choice("Pilihan 2", "咽頭は左右に分岐する", "is-wrong", [
    sentence("咽頭は、鼻や口の奥から食道・喉頭へ続く部分です。", "Faring adalah bagian belakang hidung dan mulut yang menuju esofagus dan laring."),
    sentence("左右に分岐するのは気管支です。", "Yang bercabang ke kanan dan kiri adalah bronkus.")
  ])}
  ${choice("Pilihan 3", "喉頭は食べ物の通り道", "is-wrong", [
    sentence("喉頭は、声帯を含み、空気の通り道に関係する部分です。", "Laring mengandung pita suara dan berkaitan dengan jalur udara."),
    sentence("食べ物の通り道は食道です。", "Jalur makanan adalah esofagus.")
  ])}
  ${choice("Pilihan 4", "気管は空気の通り道", "is-correct", [
    sentence("気管は、咽頭・喉頭の下から肺へ向かう空気の通り道です。", "Trakea adalah jalur udara dari bawah faring/laring menuju paru."),
    sentence("呼吸器官の基本構造として重要です。", "Ini penting sebagai struktur dasar sistem pernapasan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "肺は腹腔内にある", "is-wrong", [
    sentence("肺は胸腔内にあります。", "Paru-paru berada di rongga dada."),
    sentence("腹腔内には、胃や腸などの消化器、腎臓などが含まれます。", "Rongga perut berisi organ seperti lambung, usus, dan ginjal."),
    sentence("肺が腹腔内にあるという説明は誤りです。", "Pernyataan bahwa paru berada di rongga perut salah.")
  ])}
  `),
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
console.log(`Updated ${updated} manual 2024 explanations.`);
