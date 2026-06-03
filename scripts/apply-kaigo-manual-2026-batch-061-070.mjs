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
  "2026-061": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("比較的短い時間に起こる大きな感情の動きは、情動といいます。", "Perubahan emosi yang besar dan berlangsung relatif singkat disebut emosi/afek kuat atau 情動."),
    sentence("気分は、情動よりも弱く、比較的長く続く感情状態です。", "Mood atau 気分 lebih ringan daripada 情動 dan biasanya berlangsung lebih lama."),
    sentence("問題文の『短い時間』『大きな感情の動き』が正解を選ぶポイントです。", "Kata kunci soal adalah 'waktu singkat' dan 'gerakan emosi yang besar'.")
  ])}
  ${choice("Pilihan 1", "Conditioning", "is-wrong", [
    sentence("条件づけは、刺激と反応を結びつけて学習するしくみです。", "Conditioning adalah proses belajar yang menghubungkan stimulus dan respons."),
    sentence("感情の大きな動きそのものではありません。", "Ini bukan perubahan emosi yang besar itu sendiri.")
  ])}
  ${choice("Pilihan 2", "Memori jangka pendek", "is-wrong", [
    sentence("短期記憶は、短い時間だけ情報を保持する記憶です。", "Memori jangka pendek adalah kemampuan menyimpan informasi hanya dalam waktu singkat."),
    sentence("感情の動きではなく、記憶の働きです。", "Ini adalah fungsi memori, bukan perubahan emosi.")
  ])}
  ${choice("Pilihan 3", "Mood", "is-wrong", [
    sentence("気分は、比較的ゆるやかで長く続く感情状態です。", "Mood adalah keadaan perasaan yang relatif ringan dan berlangsung lebih lama."),
    sentence("問題文のような短時間の大きな感情変化とは異なります。", "Ini berbeda dari perubahan emosi besar dalam waktu singkat seperti pada soal.")
  ])}
  ${choice("Pilihan 4", "Pikiran", "is-wrong", [
    sentence("思考は、物事を考えたり判断したりする心の働きです。", "Pikiran adalah fungsi mental untuk berpikir dan menilai sesuatu."),
    sentence("感情の動きそのものを表す言葉ではありません。", "Ini bukan istilah untuk perubahan emosi itu sendiri.")
  ])}
  ${choice("Pilihan 5", "Emosi kuat/情動", "is-correct", [
    sentence("情動は、怒りや恐怖、喜びなどの強い感情が短時間に起こる状態です。", "情動 adalah keadaan ketika emosi kuat seperti marah, takut, atau senang muncul dalam waktu singkat."),
    sentence("問題文の説明に最も合うため、正解です。", "Karena paling sesuai dengan penjelasan pada soal, ini jawaban benar.")
  ])}
  `),

  "2026-062": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("脳では、神経細胞が情報伝達を担い、神経膠細胞は神経細胞を支える働きをします。", "Di otak, sel saraf berperan dalam transmisi informasi, sedangkan sel glia mendukung sel saraf."),
    sentence("セロトニンは、脳内で働く神経伝達物質の一つです。", "Serotonin adalah salah satu neurotransmiter yang bekerja di otak."),
    sentence("運動野は主に前頭葉にあり、視覚は主に後頭葉が関係します。", "Area motorik terutama berada di lobus frontal, sedangkan penglihatan terutama berkaitan dengan lobus oksipital.")
  ])}
  ${choice("Pilihan 1", "Sel saraf menopang sel glia", "is-wrong", [
    sentence("神経膠細胞が神経細胞を支えるのであり、逆ではありません。", "Sel glia yang menopang sel saraf, bukan sebaliknya."),
    sentence("支える役割をもつのは神経膠細胞です。", "Yang memiliki peran pendukung adalah sel glia.")
  ])}
  ${choice("Pilihan 2", "Sel glia mengatur transmisi informasi", "is-wrong", [
    sentence("情報伝達を主に担うのは神経細胞です。", "Yang terutama mengatur transmisi informasi adalah sel saraf."),
    sentence("神経膠細胞は神経細胞の保護や栄養、環境調整などを支えます。", "Sel glia mendukung perlindungan, nutrisi, dan pengaturan lingkungan sel saraf.")
  ])}
  ${choice("Pilihan 3", "Serotonin adalah neurotransmiter", "is-correct", [
    sentence("セロトニンは神経伝達物質の一つで、気分や睡眠などにも関係します。", "Serotonin adalah neurotransmiter dan berkaitan dengan mood serta tidur."),
    sentence("したがって、この記述は適切です。", "Karena itu, pernyataan ini tepat.")
  ])}
  ${choice("Pilihan 4", "Area motorik ada di lobus parietal", "is-wrong", [
    sentence("運動野は主に大脳の前頭葉にあります。", "Area motorik terutama berada di lobus frontal otak besar."),
    sentence("頭頂葉は体性感覚などに関係します。", "Lobus parietal berkaitan dengan sensasi tubuh dan fungsi sejenisnya.")
  ])}
  ${choice("Pilihan 5", "Hippocampus mengatur penglihatan", "is-wrong", [
    sentence("海馬は記憶に深く関係する部位です。", "Hippocampus sangat berkaitan dengan memori."),
    sentence("視覚を主につかさどるのは後頭葉です。", "Yang terutama mengatur penglihatan adalah lobus oksipital.")
  ])}
  `),

  "2026-063": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("肺動脈は、心臓から肺へ血液を送る血管です。", "Arteri pulmonalis adalah pembuluh yang membawa darah dari jantung ke paru-paru."),
    sentence("肺動脈には、酸素が少ない静脈血が流れています。", "Arteri pulmonalis membawa darah vena yang kandungan oksigennya rendah."),
    sentence("名前は動脈ですが、流れている血液は静脈血である点が重要です。", "Walaupun namanya arteri, poin pentingnya adalah darah yang mengalir di sana adalah darah vena.")
  ])}
  ${choice("Pilihan 1", "Jantung dikendalikan saraf somatik", "is-wrong", [
    sentence("心臓の働きは主に自律神経によって調整されます。", "Kerja jantung terutama diatur oleh saraf otonom."),
    sentence("体性神経は骨格筋の随意運動などに関係します。", "Saraf somatik berkaitan dengan gerakan sadar otot rangka.")
  ])}
  ${choice("Pilihan 2", "Arteri pulmonalis membawa darah vena", "is-correct", [
    sentence("肺動脈は右心室から肺へ向かい、静脈血を運びます。", "Arteri pulmonalis berjalan dari ventrikel kanan ke paru-paru dan membawa darah vena."),
    sentence("循環器の基本としてよく問われるポイントです。", "Ini adalah poin dasar sistem sirkulasi yang sering ditanyakan.")
  ])}
  ${choice("Pilihan 3", "Darah dari ventrikel kiri mengalir ke vena besar", "is-wrong", [
    sentence("左心室から出た血液は大動脈へ流れます。", "Darah dari ventrikel kiri mengalir ke aorta."),
    sentence("大静脈は全身から右心房へ血液を戻す血管です。", "Vena cava membawa darah dari seluruh tubuh kembali ke atrium kanan.")
  ])}
  ${choice("Pilihan 4", "Pembuluh limfa berisi darah", "is-wrong", [
    sentence("リンパ管を流れるのは血液ではなくリンパ液です。", "Yang mengalir dalam pembuluh limfa bukan darah, tetapi cairan limfa."),
    sentence("血管とリンパ管は役割が異なります。", "Pembuluh darah dan pembuluh limfa memiliki peran yang berbeda.")
  ])}
  ${choice("Pilihan 5", "Darah vena kaya oksigen", "is-wrong", [
    sentence("静脈血は一般に酸素が少なく、二酸化炭素を多く含む血液です。", "Darah vena umumnya rendah oksigen dan lebih banyak mengandung karbon dioksida."),
    sentence("酸素を多く含むのは動脈血です。", "Darah yang kaya oksigen adalah darah arteri.")
  ])}
  `),

  "2026-064": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("筋肉は、関節の動きや姿勢保持に応じて収縮します。", "Otot berkontraksi sesuai gerakan sendi dan kebutuhan mempertahankan postur."),
    sentence("立位を保持するときは、股関節を伸展させ体を支える大殿筋が関係します。", "Saat mempertahankan posisi berdiri, gluteus maximus yang mengekstensikan sendi panggul dan menopang tubuh berperan."),
    sentence("ほかの選択肢は、動きと働く筋肉の組み合わせがずれています。", "Pilihan lain tidak cocok antara gerakan dan otot yang bekerja.")
  ])}
  ${choice("Pilihan 1", "Saat berdiri, gluteus maximus berkontraksi", "is-correct", [
    sentence("大殿筋は股関節の伸展に関係し、立位保持でも働きます。", "Gluteus maximus berhubungan dengan ekstensi panggul dan bekerja saat mempertahankan berdiri."),
    sentence("この記述が適切です。", "Pernyataan ini tepat.")
  ])}
  ${choice("Pilihan 2", "Fleksi lutut memakai quadriceps", "is-wrong", [
    sentence("大腿四頭筋は主に膝を伸展させる筋肉です。", "Quadriceps terutama berfungsi mengekstensikan lutut."),
    sentence("膝の屈曲にはハムストリングスなどが関係します。", "Fleksi lutut berkaitan dengan hamstring dan otot lain.")
  ])}
  ${choice("Pilihan 3", "Fleksi siku memakai triceps", "is-wrong", [
    sentence("上腕三頭筋は主に肘を伸展させる筋肉です。", "Triceps terutama berfungsi mengekstensikan siku."),
    sentence("肘の屈曲には上腕二頭筋などが関係します。", "Fleksi siku berkaitan dengan biceps dan otot lain.")
  ])}
  ${choice("Pilihan 4", "Adduksi bahu memakai deltoid", "is-wrong", [
    sentence("三角筋は主に肩関節の外転に関係します。", "Deltoid terutama berkaitan dengan abduksi bahu."),
    sentence("肩関節の内転には大胸筋や広背筋などが関係します。", "Adduksi bahu berkaitan dengan pectoralis major, latissimus dorsi, dan lainnya.")
  ])}
  ${choice("Pilihan 5", "Plantar fleksi pergelangan kaki memakai tibialis anterior", "is-wrong", [
    sentence("前脛骨筋は足関節の背屈に関係します。", "Tibialis anterior berkaitan dengan dorsifleksi pergelangan kaki."),
    sentence("足関節の底屈には下腿三頭筋などが関係します。", "Plantar fleksi berkaitan dengan triceps surae dan otot lain.")
  ])}
  `),

  "2026-065": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("白内障は、水晶体が濁る病気です。", "Katarak adalah penyakit ketika lensa mata menjadi keruh."),
    sentence("水晶体が濁ると、見えにくい、かすむ、まぶしいなどの症状が出ます。", "Jika lensa keruh, dapat muncul gejala seperti sulit melihat, pandangan berkabut, atau silau."),
    sentence("白内障で問われたら、水晶体をまず思い出します。", "Jika ditanya tentang katarak, hal pertama yang perlu diingat adalah lensa mata.")
  ])}
  ${choice("Pilihan 1", "Retina", "is-wrong", [
    sentence("網膜は光を受け取る部位で、白内障で混濁する部位ではありません。", "Retina menerima cahaya, tetapi bukan bagian yang menjadi keruh pada katarak."),
    sentence("網膜の病気とは区別して覚えます。", "Ini perlu dibedakan dari penyakit retina.")
  ])}
  ${choice("Pilihan 2", "Kornea", "is-wrong", [
    sentence("角膜は目の表面にある透明な膜です。", "Kornea adalah lapisan transparan di permukaan mata."),
    sentence("白内障で濁るのは角膜ではなく水晶体です。", "Pada katarak, yang keruh bukan kornea, tetapi lensa.")
  ])}
  ${choice("Pilihan 3", "Koroid", "is-wrong", [
    sentence("脈絡膜は網膜の外側にあり、血管が豊富な膜です。", "Koroid berada di luar retina dan kaya pembuluh darah."),
    sentence("白内障の混濁部位ではありません。", "Ini bukan bagian yang keruh pada katarak.")
  ])}
  ${choice("Pilihan 4", "Badan vitreus", "is-wrong", [
    sentence("硝子体は眼球内を満たすゼリー状の組織です。", "Badan vitreus adalah jaringan seperti gel yang mengisi bola mata."),
    sentence("白内障で濁る部位としては適切ではありません。", "Ini bukan bagian yang tepat untuk kekeruhan pada katarak.")
  ])}
  ${choice("Pilihan 5", "Lensa mata", "is-correct", [
    sentence("白内障では水晶体が混濁します。", "Pada katarak, lensa mata menjadi keruh."),
    sentence("そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar.")
  ])}
  `),

  "2026-066": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("低栄養の高齢者では、食事量の低下や食べ方の偏りがみられることがあります。", "Pada lansia dengan malnutrisi, dapat terlihat penurunan jumlah makan atau pola makan yang tidak seimbang."),
    sentence("体重減少、筋力低下、疲れやすさなども低栄養のサインになります。", "Penurunan berat badan, kelemahan otot, dan mudah lelah juga dapat menjadi tanda malnutrisi."),
    sentence("選択肢では、偏りのある食べ方が最も適切です。", "Di antara pilihan, pola makan yang tidak seimbang adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "Produksi saliva meningkat", "is-wrong", [
    sentence("低栄養では、唾液分泌が増えるというより、口腔内の乾燥などが問題になることがあります。", "Pada malnutrisi, masalah yang lebih mungkin adalah mulut kering, bukan produksi saliva meningkat."),
    sentence("低栄養の特徴としては適切ではありません。", "Ini tidak tepat sebagai ciri malnutrisi.")
  ])}
  ${choice("Pilihan 2", "Gerak peristaltik usus meningkat", "is-wrong", [
    sentence("低栄養では活動量や摂取量が低下し、便秘などにつながることがあります。", "Pada malnutrisi, aktivitas dan asupan bisa menurun sehingga dapat berkaitan dengan konstipasi."),
    sentence("腸蠕動が亢進するとは限りません。", "Peristaltik usus tidak selalu meningkat.")
  ])}
  ${choice("Pilihan 3", "Makanan yang tercecer berkurang", "is-wrong", [
    sentence("低栄養では食べこぼしが減るとはいえません。", "Pada malnutrisi, tidak bisa dikatakan makanan tercecer akan berkurang."),
    sentence("むしろ食事動作や摂食機能の低下があると、食べこぼしが増えることもあります。", "Jika kemampuan makan menurun, makanan tercecer justru bisa bertambah.")
  ])}
  ${choice("Pilihan 4", "Pola makan tidak seimbang", "is-correct", [
    sentence("偏りのある食べ方は、栄養素の不足につながりやすい行動です。", "Pola makan tidak seimbang mudah menyebabkan kekurangan zat gizi."),
    sentence("低栄養の高齢者にみられる特徴として適切です。", "Ini tepat sebagai ciri yang dapat terlihat pada lansia dengan malnutrisi.")
  ])}
  ${choice("Pilihan 5", "Berat badan bertambah", "is-wrong", [
    sentence("低栄養では一般に体重減少が問題になります。", "Pada malnutrisi, masalah yang umum adalah penurunan berat badan."),
    sentence("体重が増えるという説明は合いません。", "Penjelasan berat badan bertambah tidak sesuai.")
  ])}
  `),

  "2026-067": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("皮膚の表皮には、外からの刺激や水分の蒸発を防ぐバリア機能があります。", "Epidermis memiliki fungsi barrier untuk melindungi dari rangsangan luar dan mencegah penguapan air."),
    sentence("このバリア機能の中心となるのが角質層です。", "Bagian utama yang menjalankan fungsi barrier ini adalah stratum korneum atau lapisan tanduk."),
    sentence("角質層は表皮の最も外側にあり、皮膚を守ります。", "Lapisan tanduk berada di bagian terluar epidermis dan melindungi kulit.")
  ])}
  ${choice("Pilihan 1", "Kelenjar keringat", "is-wrong", [
    sentence("汗腺は汗を分泌する器官で、表皮のバリア構造そのものではありません。", "Kelenjar keringat menghasilkan keringat, tetapi bukan struktur barrier epidermis itu sendiri."),
    sentence("汗の分泌とバリア機能は区別して考えます。", "Sekresi keringat dan fungsi barrier perlu dibedakan.")
  ])}
  ${choice("Pilihan 2", "Lapisan tanduk", "is-correct", [
    sentence("角質層は表皮の最外層で、皮膚のバリア機能を担います。", "Lapisan tanduk adalah lapisan terluar epidermis dan menjalankan fungsi barrier kulit."),
    sentence("乾燥や刺激から体を守る重要な構造です。", "Ini struktur penting yang melindungi tubuh dari kekeringan dan rangsangan.")
  ])}
  ${choice("Pilihan 3", "Lapisan basal", "is-wrong", [
    sentence("基底層は表皮の深い部分にあり、新しい細胞をつくる層です。", "Lapisan basal berada di bagian lebih dalam epidermis dan membentuk sel-sel baru."),
    sentence("バリア機能の中心ではありません。", "Ini bukan pusat fungsi barrier.")
  ])}
  ${choice("Pilihan 4", "Lapisan spinosum", "is-wrong", [
    sentence("有棘層は表皮を構成する層の一つですが、バリア機能の中心ではありません。", "Lapisan spinosum adalah salah satu lapisan epidermis, tetapi bukan pusat fungsi barrier."),
    sentence("問題では表皮のバリア構造を問うています。", "Soal menanyakan struktur barrier epidermis.")
  ])}
  ${choice("Pilihan 5", "Lapisan granulosum", "is-wrong", [
    sentence("顆粒層も表皮の層の一つですが、最も適切なのは角質層です。", "Lapisan granulosum juga bagian epidermis, tetapi yang paling tepat adalah lapisan tanduk."),
    sentence("外側で直接バリアとして働く層を選びます。", "Pilih lapisan luar yang langsung bekerja sebagai barrier.")
  ])}
  `),

  "2026-068": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("摂食嚥下の先行期は、食べ物を認識し、食べる準備をする段階です。", "Fase anticipatory atau 先行期 adalah tahap mengenali makanan dan bersiap untuk makan."),
    sentence("Aさんは配膳されても食事動作が始まりませんでしたが、献立や食材の説明で食べ始めました。", "A tidak mulai makan meskipun makanan disajikan, tetapi mulai makan setelah dijelaskan menu dan bahannya."),
    sentence("これは食べ物の認識や食べる意欲を支援した場面なので、先行期の支援です。", "Ini adalah dukungan pada pengenalan makanan dan motivasi makan, sehingga termasuk fase anticipatory.")
  ])}
  ${choice("Pilihan 1", "Fase anticipatory / sebelum makan", "is-correct", [
    sentence("先行期では、食べ物を見て認識し、食べる行動を始める準備をします。", "Pada fase anticipatory, seseorang mengenali makanan dan bersiap memulai makan."),
    sentence("献立や食材を説明して食べ始めたため、この期への支援です。", "Karena A mulai makan setelah penjelasan menu dan bahan makanan, dukungannya terjadi pada fase ini.")
  ])}
  ${choice("Pilihan 2", "Fase persiapan", "is-wrong", [
    sentence("準備期は、口に入れた食べ物を噛み、飲み込みやすい形にする段階です。", "Fase persiapan adalah tahap mengunyah makanan dalam mulut dan membentuk bolus agar mudah ditelan."),
    sentence("今回の支援は口の中での処理ではありません。", "Dukungan pada kasus ini bukan proses di dalam mulut.")
  ])}
  ${choice("Pilihan 3", "Fase oral", "is-wrong", [
    sentence("口腔期は、食塊を舌で咽頭へ送り込む段階です。", "Fase oral adalah tahap lidah mengirim bolus ke arah faring."),
    sentence("献立説明による食事開始とは異なります。", "Ini berbeda dari memulai makan karena penjelasan menu.")
  ])}
  ${choice("Pilihan 4", "Fase faring", "is-wrong", [
    sentence("咽頭期は、食べ物が咽頭を通って食道へ送られる段階です。", "Fase faring adalah tahap makanan melewati faring menuju esofagus."),
    sentence("嚥下反射などに関係する段階で、今回の支援とは違います。", "Ini berkaitan dengan refleks menelan dan berbeda dari dukungan pada soal.")
  ])}
  ${choice("Pilihan 5", "Fase esofagus", "is-wrong", [
    sentence("食道期は、食べ物が食道を通って胃へ運ばれる段階です。", "Fase esofagus adalah tahap makanan bergerak melalui esofagus menuju lambung."),
    sentence("食べ始めるための認識支援ではありません。", "Ini bukan dukungan pengenalan agar mulai makan.")
  ])}
  `),

  "2026-069": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("大腸では、便は盲腸、上行結腸、横行結腸、下行結腸、S状結腸、直腸の順に進みます。", "Di usus besar, feses bergerak dari sekum, kolon asendens, kolon transversum, kolon desendens, kolon sigmoid, lalu rektum."),
    sentence("横行結腸の次に便が通過するのは下行結腸です。", "Setelah kolon transversum, feses melewati kolon desendens."),
    sentence("大腸の流れを順番で覚えると解きやすい問題です。", "Soal ini mudah jika urutan aliran di usus besar dihafal.")
  ])}
  ${choice("Pilihan 1", "Sekum", "is-wrong", [
    sentence("盲腸は大腸の最初の部分です。", "Sekum adalah bagian awal usus besar."),
    sentence("横行結腸の後ではなく、上行結腸より前にあります。", "Letaknya bukan setelah kolon transversum, tetapi sebelum kolon asendens.")
  ])}
  ${choice("Pilihan 2", "Kolon asendens", "is-wrong", [
    sentence("上行結腸は横行結腸の前に便が通る部位です。", "Kolon asendens dilewati sebelum kolon transversum."),
    sentence("横行結腸の次ではありません。", "Ini bukan bagian setelah kolon transversum.")
  ])}
  ${choice("Pilihan 3", "Kolon desendens", "is-correct", [
    sentence("横行結腸の次に便が通るのは下行結腸です。", "Setelah kolon transversum, feses melewati kolon desendens."),
    sentence("その後、S状結腸、直腸へ進みます。", "Setelah itu feses bergerak ke kolon sigmoid dan rektum.")
  ])}
  ${choice("Pilihan 4", "Kolon sigmoid", "is-wrong", [
    sentence("S状結腸は下行結腸の次にあります。", "Kolon sigmoid berada setelah kolon desendens."),
    sentence("横行結腸の直後ではありません。", "Ini bukan bagian yang langsung setelah kolon transversum.")
  ])}
  ${choice("Pilihan 5", "Rektum", "is-wrong", [
    sentence("直腸は排便前に便がたまる大腸の終末部です。", "Rektum adalah bagian akhir usus besar tempat feses terkumpul sebelum buang air."),
    sentence("横行結腸の次に通過する部位ではありません。", "Ini bukan bagian yang dilewati segera setelah kolon transversum.")
  ])}
  `),

  "2026-070": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは半年前から急に便秘になり、便が細く、血液が付着することがあります。", "A tiba-tiba mengalami konstipasi sejak setengah tahun lalu, feses menjadi tipis, dan kadang ada darah."),
    sentence("急な便通の変化、腹部膨満、細い便、血便は大腸がんなどの病気を疑うサインです。", "Perubahan buang air mendadak, perut kembung, feses tipis, dan darah pada feses adalah tanda yang dapat mencurigakan penyakit seperti kanker usus besar."),
    sentence("生活習慣の改善だけで対応せず、医療機関の受診を促す必要があります。", "Jangan hanya menangani dengan perbaikan kebiasaan hidup; perlu menganjurkan pemeriksaan ke fasilitas medis.")
  ])}
  ${choice("Pilihan 1", "Menganjurkan minum air", "is-wrong", [
    sentence("便秘への一般的な対応として水分摂取は大切です。", "Asupan cairan memang penting sebagai respons umum terhadap konstipasi."),
    sentence("しかし今回は血便や細い便など受診が必要なサインがあります。", "Namun pada kasus ini ada tanda seperti darah pada feses dan feses tipis yang membutuhkan pemeriksaan medis.")
  ])}
  ${choice("Pilihan 2", "Menganjurkan serat makanan", "is-wrong", [
    sentence("食物繊維は一般的な便秘予防に役立ちます。", "Serat makanan membantu pencegahan konstipasi secara umum."),
    sentence("ただし、病気が疑われる症状があるため、まず受診を促します。", "Tetapi karena ada gejala yang mencurigakan penyakit, pertama anjurkan pemeriksaan medis.")
  ])}
  ${choice("Pilihan 3", "Menganjurkan jalan kaki atau olahraga", "is-wrong", [
    sentence("運動は便秘予防に役立つことがあります。", "Olahraga dapat membantu mencegah konstipasi."),
    sentence("今回のような急な便秘と血便がある場合、運動だけで対応するのは不適切です。", "Pada kasus dengan konstipasi mendadak dan darah pada feses, tidak tepat hanya menangani dengan olahraga.")
  ])}
  ${choice("Pilihan 4", "Melakukan pijat perut", "is-wrong", [
    sentence("腹部マッサージは便秘への支援として行われることがあります。", "Pijat perut kadang dilakukan sebagai dukungan untuk konstipasi."),
    sentence("しかし腹部膨満や血便がある場合、安易に行うべきではありません。", "Namun jika ada perut kembung dan darah pada feses, jangan dilakukan sembarangan.")
  ])}
  ${choice("Pilihan 5", "Menganjurkan pemeriksaan ke fasilitas medis", "is-correct", [
    sentence("急な便秘、細い便、血液の付着は重大な疾患の可能性があります。", "Konstipasi mendadak, feses tipis, dan darah pada feses dapat menunjukkan kemungkinan penyakit serius."),
    sentence("医療機関で原因を確認する必要があるため、この選択肢が最も適切です。", "Karena penyebabnya perlu diperiksa di fasilitas medis, pilihan ini paling tepat.")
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
