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
  "2025-081": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Dapat mengurangi ketegangan peserta.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("介護の現場では、利用者同士や職員との関係をスムーズにするため、また活動への参加を促すためにレクリエーションを行うことがあります。", "Di lapangan care, rekreasi kadang dilakukan untuk melancarkan hubungan antar pengguna atau dengan staf, dan untuk mendorong partisipasi dalam kegiatan."),
    sentence("アイスブレーキングの主な目的は、以下のようなものです。", "Tujuan utama ice breaking adalah sebagai berikut."),
    sentence("・参加者の緊張を和らげる", "Meredakan ketegangan peserta."),
    sentence("・場の雰囲気を和らげる", "Melembutkan suasana tempat."),
    sentence("・相互理解や交流のきっかけをつくる", "Membuat pemicu saling memahami dan interaksi."),
    sentence("・活動への参加意欲を高める", "Meningkatkan kemauan ikut kegiatan.")
  ])}
  ${choice("Pilihan 1", "参加者の緊張感を軽減することができる。", "is-correct", [
    sentence("アイスブレーキングのもっとも基本的で重要な効果です。", "Ini adalah efek ice breaking yang paling dasar dan penting."),
    sentence("緊張や不安をほぐし、安心して活動に参加できるようにする効果があります。", "Efeknya adalah meredakan ketegangan dan kecemasan sehingga peserta dapat ikut kegiatan dengan aman."),
    sentence("例えば簡単な自己紹介や軽いゲームなどが行われます。", "Contohnya dilakukan perkenalan diri sederhana atau permainan ringan.")
  ])}
  ${choice("Pilihan 2", "活動内容を毎回固定して実施することができる。", "is-wrong", [
    sentence("アイスブレーキングは、参加者の状況やその日の雰囲気に合わせて内容を柔軟に変えることが求められます。", "Ice breaking perlu diubah secara fleksibel sesuai kondisi peserta dan suasana hari itu."),
    sentence("毎日同じ内容に固定してしまうと、マンネリ化して緊張をほぐす効果が薄れる効果があります。", "Jika isinya dibuat sama setiap hari, kegiatan menjadi monoton dan efek meredakan ketegangan bisa melemah.")
  ])}
  ${choice("Pilihan 3", "介護福祉職の負担を軽減することができる。", "is-wrong", [
    sentence("アイスブレーキングは、あくまで参加者の緊張をほぐすことや場の雰囲気を良くすることを目的としています。", "Ice breaking bertujuan meredakan ketegangan peserta dan memperbaiki suasana tempat, bukan terutama mengurangi beban care worker.")
  ])}
  ${choice("Pilihan 4", "利用者の参加を義務づけることができる。", "is-wrong", [
    sentence("介護の現場では、利用者様の意思を尊重することが基本です。", "Di lapangan care, dasar utamanya adalah menghormati kehendak pengguna."),
    sentence("アイスブレーキングによって場が和んだり参加しやすい雰囲気が生まれることはありますが、参加を義務付けることはできません。", "Ice breaking dapat membuat suasana lebih hangat dan mudah diikuti, tetapi tidak bisa mewajibkan partisipasi.")
  ])}
  ${choice("Pilihan 5", "勝敗を楽しむことができる。", "is-wrong", [
    sentence("勝敗を競うこと自体は一部のレクレーション活動での楽しみの一つですが、アイスブレーキングの目的は勝ち負けではありません。", "Menikmati menang kalah memang bisa menjadi bagian dari sebagian rekreasi, tetapi tujuan ice breaking bukan menang atau kalah.")
  ])}
  ${section("Kesimpulan", [
    sentence("アイスブレーキングの主な目的は、参加者の緊張を和らげ、場の雰囲気を温めることです。", "Tujuan utama ice breaking adalah meredakan ketegangan peserta dan menghangatkan suasana."),
    sentence("利用者様の自主性を尊重しその人らしい参加を促す視点が求められます。", "Diperlukan sudut pandang yang menghormati kemandirian pengguna dan mendorong partisipasi sesuai dirinya.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-082": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Oral care di atas tempat tidur menggunakan gargle basin.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、日常的に行う身支度・整容の介護の適切な知識と実践について問うものです。", "Soal ini menanyakan pengetahuan dan praktik yang tepat tentang bantuan berhias dan merapikan diri sehari-hari."),
    sentence("利用者様の清潔保持や快適さを保つための介護は、身体状況や環境に応じた適切な方法で行う必要があります。", "Care untuk menjaga kebersihan dan kenyamanan pengguna harus dilakukan dengan cara yang tepat sesuai kondisi tubuh dan lingkungan.")
  ])}
  ${choice("Pilihan 1", "ベッド上で行う口腔（こうくう）ケアは、ガーグルベースンを用いる。", "is-correct", [
    sentence("ガーグルベースンは、ベット上での口腔ケアの際、利用者様が口をゆすいだり、吐き出したりするのに使います。", "Gargle basin digunakan saat oral care di atas tempat tidur agar pengguna dapat berkumur atau membuang cairan dari mulut."),
    sentence("特にベット上では誤嚥予防のために半坐位を保ち、適切な用具を使用することが重要です。", "Khususnya di atas tempat tidur, penting mempertahankan posisi semi-duduk untuk mencegah aspirasi dan memakai alat yang tepat.")
  ])}
  ${choice("Pilihan 2", "総義歯の洗浄は、歯みがき剤を用いる。", "is-wrong", [
    sentence("歯磨き粉には研磨剤が含まれていることがあり、義歯に細かい傷がついて汚れが付きやすくなる原因になります。", "Pasta gigi bisa mengandung bahan abrasif, sehingga dapat membuat goresan kecil pada gigi palsu dan menyebabkan kotoran mudah menempel.")
  ])}
  ${choice("Pilihan 3", "耳垢（じこう）の除去は、ピンセットを用いる。", "is-wrong", [
    sentence("耳垢の除去にピンセットを使用するのは危険です。", "Menggunakan pinset untuk mengeluarkan kotoran telinga berbahaya."),
    sentence("耳の奥を傷つけたり、奥に押し込んでしまうリスクがあります。", "Ada risiko melukai bagian dalam telinga atau mendorong kotoran lebih dalam.")
  ])}
  ${choice("Pilihan 4", "ベッド上で行う洗顔は、冷水に浸して絞ったタオルを用いる。", "is-wrong", [
    sentence("高齢者は体温調節機能が低下しており、冷水は不快感や体調不良を招く可能性があります。", "Lansia mengalami penurunan fungsi pengaturan suhu tubuh, sehingga air dingin dapat menimbulkan rasa tidak nyaman atau kondisi tubuh memburuk."),
    sentence("体温に近いぬるま湯を使い、気持ちよく整容できるように配慮します。", "Gunakan air hangat mendekati suhu tubuh agar perawatan diri terasa nyaman.")
  ])}
  ${choice("Pilihan 5", "浴室で行う洗髪は、ドライシャンプーを用いる。", "is-wrong", [
    sentence("基本的には液体タイプのシャンプーを使用します。", "Pada dasarnya digunakan sampo cair."),
    sentence("ドライシャンプーは浴室での洗髪が困難な場合や、ベット上で洗髪できない時の代替手段です。", "Dry shampoo adalah alternatif saat keramas di kamar mandi sulit atau saat tidak bisa keramas di atas tempat tidur.")
  ])}
  ${section("Kesimpulan", [
    sentence("ガーグルベースンを用いることで安全に口腔ケアができ、誤嚥を防ぎます。", "Dengan gargle basin, oral care dapat dilakukan aman dan aspirasi dapat dicegah."),
    sentence("整容において正しい手順と道具を選ぶことが重要です。", "Dalam perawatan diri, penting memilih prosedur dan alat yang benar.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-083": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Tidak merokok di dekat orang yang menjalani terapi oksigen di rumah.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、障害や疾患の特性を理解しその人に応じた事故防止策が取れているかについてです。", "Soal ini menanyakan apakah kita memahami karakteristik disabilitas atau penyakit dan mampu mengambil tindakan pencegahan kecelakaan sesuai orang tersebut."),
    sentence("利用者様の心身の状態、疾患、障害特性に応じた環境調整や配慮を行うことで、転倒・火災・誤嚥・やけどなどの事故を防ぐ必要があります。", "Dengan menyesuaikan lingkungan dan memberi perhatian sesuai kondisi fisik-mental, penyakit, dan karakteristik disabilitas pengguna, kita perlu mencegah kecelakaan seperti jatuh, kebakaran, aspirasi, dan luka bakar."),
    sentence("適切な介護は、単に介助するだけではなく、安全を確保するという重要な目的があります。", "Care yang tepat bukan hanya membantu, tetapi juga memiliki tujuan penting memastikan keselamatan.")
  ])}
  ${choice("Pilihan 1", "パーキンソン病（Parkinson disease）の人には、低めのベッドを用意する。", "is-wrong", [
    sentence("パーキンソン病は、筋固縮や無動、姿勢反射障害などがあり、立ち上がりや動作開始に時間がかかります。", "Pada Parkinson ada kekakuan otot, akinesia, dan gangguan refleks postur, sehingga berdiri dan memulai gerakan memerlukan waktu."),
    sentence("低めのベットは、逆に立ち上がり動作を困難にし、転倒のリスクを高めます。", "Tempat tidur yang rendah justru membuat gerakan berdiri sulit dan meningkatkan risiko jatuh.")
  ])}
  ${choice("Pilihan 2", "認知症（dementia）の人には、ガスコンロを用意する。", "is-wrong", [
    sentence("認知症の人は、記憶障害や判断力低下があるため、ガスコンロの使用は火災ややけどなど重大な事故につながる危険性があります。", "Orang dengan demensia memiliki gangguan memori dan penurunan penilaian, sehingga penggunaan kompor gas berisiko menimbulkan kecelakaan serius seperti kebakaran dan luka bakar."),
    sentence("安全のため、ガスの元栓を閉める、ＩＨクッキングヒーターを用いる、見守りを強化する対応が適切です。", "Demi keselamatan, respons yang tepat adalah menutup katup utama gas, menggunakan kompor IH, atau memperkuat pengawasan.")
  ])}
  ${choice("Pilihan 3", "在宅酸素療法中の人のそばでは、喫煙しない。", "is-correct", [
    sentence("在宅酸素療法では、酸素濃度が高い環境が生まれやすく、火気の取り扱いは厳重な注意が必要です。", "Dalam terapi oksigen di rumah, lingkungan dengan konsentrasi oksigen tinggi mudah terbentuk, sehingga penggunaan api perlu sangat hati-hati."),
    sentence("酸素は助燃作用があるため、火が付くと一気に燃焼が広がり、火災や爆発の原因になります。", "Oksigen memiliki efek mempercepat pembakaran, sehingga jika api menyala, pembakaran dapat menyebar cepat dan menyebabkan kebakaran atau ledakan."),
    sentence("喫煙は絶対に避けましょう。", "Merokok harus benar-benar dihindari.")
  ])}
  ${choice("Pilihan 4", "視覚障害のある人には、洗体用に頭受け台を用意する。", "is-wrong", [
    sentence("視覚障害のある人への事故防止では、床や設備の位置、段差、障害物をなくし、触れて確認できる配置や音声案内などの工夫が求められます。", "Pencegahan kecelakaan bagi orang dengan disabilitas penglihatan membutuhkan penyesuaian seperti mengatur posisi lantai dan peralatan, menghilangkan undakan serta hambatan, membuat tata letak yang bisa dikonfirmasi dengan sentuhan, atau panduan suara."),
    sentence("頭受け台は、視覚障害の有無にかかわらず洗髪などで使われることがありますが、事故防止のために特別に用意するものではありません。", "Penyangga kepala dapat digunakan saat keramas tanpa memandang ada tidaknya disabilitas penglihatan, tetapi bukan alat khusus untuk pencegahan kecelakaan.")
  ])}
  ${choice("Pilihan 5", "聴覚障害のある人には、補高便座を用意する。", "is-wrong", [
    sentence("補高便座は、主に下肢の筋力低下や股関節・膝関節の可動域制限がある人の立ち座りを楽にするために使います。", "Dudukan toilet peninggi terutama digunakan untuk memudahkan duduk dan berdiri bagi orang dengan kelemahan otot tungkai atau keterbatasan rentang gerak sendi pinggul dan lutut."),
    sentence("聴覚障害そのものと補高便座の必要性は直接関係ありません。", "Disabilitas pendengaran itu sendiri tidak berhubungan langsung dengan kebutuhan dudukan toilet peninggi.")
  ])}
  ${section("Kesimpulan", [
    sentence("在宅酸素療法では、火気厳禁が絶対であり、喫煙は重大な事故につながるため適切な対応となります。", "Dalam terapi oksigen di rumah, larangan api mutlak diperlukan, dan merokok dapat menyebabkan kecelakaan serius, sehingga tidak merokok adalah respons yang tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-084": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Berjalan dengan urutan tongkat, kaki kanan, kaki kiri.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("杖は麻痺側の補助のために使用し、健側で持つのが原則です。", "Tongkat digunakan untuk membantu sisi lumpuh, dan pada prinsipnya dipegang di sisi sehat."),
    sentence("３動作歩行とは、以下の３つの動作を1つずつ順に行うのが原則です。", "Tiga langkah berjalan berarti melakukan tiga gerakan berikut satu per satu secara berurutan."),
    sentence("①杖を前に出す", "1. Majukan tongkat."),
    sentence("②麻痺側の足を出す", "2. Majukan kaki sisi lumpuh."),
    sentence("③健側の足を出す", "3. Majukan kaki sisi sehat."),
    sentence("この順序で歩行することで、麻痺側の足が前に出るときに杖が支えとなり、バランスを取りやすく転倒を防ぎます。", "Dengan urutan ini, saat kaki sisi lumpuh maju, tongkat menjadi penopang sehingga keseimbangan lebih mudah dijaga dan jatuh dapat dicegah.")
  ])}
  ${choice("Pilihan 1", "「杖（つえ）、右足、左足の順で歩きましょう」", "is-correct", [
    sentence("３動作歩行の基本に沿った正しい順序です。", "Ini urutan benar sesuai dasar tiga langkah berjalan."),
    sentence("最初に杖を出し、次に麻痺側を出し、最後に健側を出すことで常に麻痺側の足を杖と健側の足が支える形になります。", "Dengan mengeluarkan tongkat lebih dulu, lalu sisi lumpuh, lalu sisi sehat, kaki sisi lumpuh selalu didukung oleh tongkat dan kaki sisi sehat.")
  ])}
  ${choice("Pilihan 2", "「杖、左足、右足の順で歩きましょう」", "is-wrong", [
    sentence("この順序だと杖を出した後、健側の左足が先に出るため、麻痺側の右足が次に出る際に支えが少なくなり。転倒リスクが高まります。", "Dengan urutan ini, setelah tongkat maju kaki kiri sisi sehat keluar dulu, sehingga saat kaki kanan sisi lumpuh maju berikutnya, dukungan menjadi kurang dan risiko jatuh meningkat.")
  ])}
  ${choice("Pilihan 3", "「右足、左足、杖の順で歩きましょう」", "is-wrong", [
    sentence("右足を先に出すと、麻痺側の足を支えるものがなく不安定です。", "Jika kaki kanan keluar lebih dulu, tidak ada yang menopang kaki sisi lumpuh sehingga tidak stabil."),
    sentence("また、杖は最初に出すことで足の支持基底面を広げ、バランスを取る役割があります。", "Tongkat dikeluarkan lebih dulu untuk memperluas dasar tumpuan dan menjaga keseimbangan.")
  ])}
  ${choice("Pilihan 4", "「左足、杖、右足の順で歩きましょう」", "is-wrong", [
    sentence("健側の左足を先に出してしまうと、麻痺側の右足が出るときに十分な支持が得られません。", "Jika kaki kiri sisi sehat keluar lebih dulu, saat kaki kanan sisi lumpuh keluar dukungan yang cukup tidak diperoleh.")
  ])}
  ${choice("Pilihan 5", "「左足、右足、杖の順で歩きましょう」", "is-wrong", [
    sentence("杖は歩行動作の最初に出して、次に麻痺側の足、最後に健側の足という順序が正しいです。", "Urutan yang benar adalah tongkat dikeluarkan di awal gerakan berjalan, lalu kaki sisi lumpuh, dan terakhir kaki sisi sehat."),
    sentence("この順序では、杖の支えの役割を果たさず、転倒リスクが高まります。", "Dalam urutan ini, tongkat tidak menjalankan peran sebagai penopang dan risiko jatuh meningkat.")
  ])}
  ${section("Kesimpulan", [
    sentence("利用者様の安全な方向のために正しい順序を指導し、必要に応じて見守りや支援を行うことが大切です。", "Untuk arah berjalan yang aman bagi pengguna, penting mengajarkan urutan yang benar dan melakukan pengawasan atau bantuan bila perlu."),
    sentence("杖の出す順番や足の運びは事故防止の基本であり、正確な理解が求められます。", "Urutan mengeluarkan tongkat dan langkah kaki adalah dasar pencegahan kecelakaan dan perlu dipahami dengan tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-085": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Menggunakan sliding board untuk transfer dari posisi duduk ke kursi roda.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("ノーリフティングケアとは、介護者が人力で持ち上げない介護を意味します。", "No-lifting care berarti care yang tidak mengangkat pengguna dengan tenaga manusia."),
    sentence("介護者の身体的負担を軽減するだけではなく、利用者様にとっても無理のない、安全な介護を提供するためのものです。", "Ini bukan hanya mengurangi beban fisik caregiver, tetapi juga menyediakan care yang aman dan tidak memaksa bagi pengguna."),
    sentence("そのため、積極的に福祉用具を活用し、持ち上げる・抱えるといった行為を避けることが基本となります。", "Karena itu, dasarnya adalah aktif memakai alat kesejahteraan dan menghindari tindakan mengangkat atau menggendong.")
  ])}
  ${choice("Pilihan 1", "仰臥位（背臥位）の利用者を抱え上げて、端座位にする。", "is-wrong", [
    sentence("ノーリフティングケアでは、介護者が利用者様を抱え上げること自体を避けます。", "Dalam no-lifting care, caregiver menghindari tindakan mengangkat pengguna."),
    sentence("介護者の腰や背中に負担がかかり、事故やけがのリスクがあります。", "Ini memberi beban pada pinggang dan punggung caregiver serta berisiko kecelakaan dan cedera.")
  ])}
  ${choice("Pilihan 2", "仰臥位（背臥位）の利用者を手前に引きよせて、ストレッチャーに移乗する。", "is-wrong", [
    sentence("手前に引き寄せることは、人力で利用者様を引っ張ることを意味します。", "Menarik ke arah caregiver berarti menarik pengguna dengan tenaga manusia."),
    sentence("これもノーリフティングケアの理念に反し、介護者の腰の負担が大きく、利用者様の皮膚損傷のリスクも高まります。", "Ini juga bertentangan dengan prinsip no-lifting care, memberi beban besar pada pinggang caregiver, dan meningkatkan risiko luka kulit pengguna.")
  ])}
  ${choice("Pilihan 3", "端座位の利用者の体幹を抱きかかえて、車いすに移乗する。", "is-wrong", [
    sentence("体幹を抱きかかえる行為は、介護者の持ち上げ動作を伴うことになり、ノーリフティングケアの考えに反します。", "Memeluk batang tubuh pengguna melibatkan gerakan mengangkat oleh caregiver dan bertentangan dengan no-lifting care.")
  ])}
  ${choice("Pilihan 4", "端座位の利用者にスライディングボードを使用して、車いすに移乗する。", "is-correct", [
    sentence("スライディングボードは、座った姿勢で体重を滑らすように移動するための福祉用具です。", "Sliding board adalah alat kesejahteraan untuk berpindah dengan menggeser berat badan dalam posisi duduk."),
    sentence("利用者様も介護者も無理な力を使わず、滑らせる動作で移乗できます。", "Pengguna dan caregiver dapat transfer dengan gerakan menggeser tanpa menggunakan tenaga berlebihan.")
  ])}
  ${choice("Pilihan 5", "立位が困難な端座位の利用者に回転移動盤を使用して、車いすに移乗する。", "is-wrong", [
    sentence("回転移動盤は、身体の向きを変えやすくするメリットがありますが、立位が困難な人は立ち上がりの際にバランスをくずし転倒するリスクがあります。", "Turntable transfer board memang memudahkan mengubah arah tubuh, tetapi bagi orang yang sulit berdiri, saat berdiri ada risiko kehilangan keseimbangan dan jatuh.")
  ])}
  ${section("Kesimpulan", [
    sentence("スライディングボードは座ったまま移乗できる補助用具であり、盛り上げる・抱えるといった行為を排除し、ノーリフティングケアの基本方針を実現できます。", "Sliding board adalah alat bantu untuk transfer sambil tetap duduk, menghilangkan tindakan mengangkat atau menggendong, dan mewujudkan prinsip dasar no-lifting care."),
    sentence("福祉用具を正しく選び、活用する力が、介護の質向上に直結します。", "Kemampuan memilih dan memanfaatkan alat kesejahteraan dengan benar berhubungan langsung dengan peningkatan kualitas care.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-086": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Meminta pengguna menjadikan siku kanan sebagai tumpuan untuk mengangkat tubuh bagian atas.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、左片麻痺の利用者様を右側臥位から端座位にする際の適切な介護方法についてです。", "Soal ini tentang metode care yang tepat saat membantu pengguna dengan hemiplegia kiri dari posisi miring kanan menjadi duduk di tepi tempat tidur."),
    sentence("安全に起き上がるには、麻痺のない側をうまく使い、介護者が適切に支援することが大切です。", "Agar bangun dengan aman, penting menggunakan sisi yang tidak lumpuh dengan baik dan caregiver memberi dukungan yang tepat."),
    sentence("ポイントは、", "Poinnya adalah sebagai berikut."),
    sentence("・麻痺側ではなく健側を活用する", "Memanfaatkan sisi sehat, bukan sisi lumpuh."),
    sentence("・動作の順序を守る", "Menjaga urutan gerakan."),
    sentence("・頸部を支点にしない", "Tidak menjadikan leher sebagai titik tumpu."),
    sentence("・本人の力を活かし、必要な部分を補助する", "Memanfaatkan kemampuan本人 dan membantu bagian yang diperlukan.")
  ])}
  ${choice("Pilihan 1", "利用者に左手でベッド柵をつかむように伝える。", "is-wrong", [
    sentence("左片麻痺のため、左手は力が入らなかったり、思うように動かせなかったりします。", "Karena hemiplegia kiri, tangan kiri mungkin tidak bertenaga atau tidak dapat digerakkan sesuai keinginan."),
    sentence("このような支持は利用者様にとって困難で、場合によっては転倒や負担の原因になります。", "Dukungan seperti ini sulit bagi pengguna dan dapat menjadi penyebab jatuh atau beban.")
  ])}
  ${choice("Pilihan 2", "利用者に右肘を支点にして上体を起こしてもらう。", "is-correct", [
    sentence("右側は麻痺のない健側なので、右肘や右手を使って上肢を支え、起き上がることができます。", "Sisi kanan adalah sisi sehat tanpa lumpuh, sehingga pengguna dapat menopang tubuh atas dengan siku atau tangan kanan dan bangun."),
    sentence("介護者はその動きを補助する形で支援すると、利用者様の残存能力を活かした介護になります。", "Jika caregiver membantu gerakan itu, care tersebut memanfaatkan kemampuan yang masih tersisa pada pengguna.")
  ])}
  ${choice("Pilihan 3", "利用者の右脚をベッドから下ろす。", "is-wrong", [
    sentence("上体がまだ起きていない段階で脚だけをベットから下ろすと、バランスを崩して転倒する恐れがあります。", "Jika kaki saja diturunkan dari tempat tidur saat tubuh atas belum bangun, keseimbangan bisa hilang dan menyebabkan jatuh."),
    sentence("順序としては、まず上体を起こしてから脚を下ろすのが基本です。", "Urutan dasarnya adalah mengangkat tubuh atas dulu, lalu menurunkan kaki.")
  ])}
  ${choice("Pilihan 4", "利用者の頸部（けいぶ）を支えて上体を起こす。", "is-wrong", [
    sentence("頸部を支えると首への負担や怪我の原因となります。", "Menopang leher dapat membebani leher dan menyebabkan cedera."),
    sentence("上体を起こす際は、肩や背中、骨盤あたりを支えるのが基本です。", "Saat mengangkat tubuh atas, dasarnya adalah menopang sekitar bahu, punggung, atau panggul.")
  ])}
  ${choice("Pilihan 5", "端座位の利用者の右側に立って上体を支える。", "is-wrong", [
    sentence("設問は「右側臥位から端座位にする際の介護」を聞いています。", "Soal menanyakan care saat mengubah dari posisi miring kanan ke duduk di tepi tempat tidur."),
    sentence("この選択肢はすでに端座位になったあとの話です。", "Pilihan ini membahas kondisi setelah sudah menjadi duduk di tepi tempat tidur.")
  ])}
  ${section("Kesimpulan", [
    sentence("左片麻痺の利用者様は、右側をうまく活用することが重要です。", "Untuk pengguna dengan hemiplegia kiri, penting memanfaatkan sisi kanan dengan baik."),
    sentence("また、起き上がり動作では安全性と本人の能力を引き出す介護が求められます。", "Dalam gerakan bangun, dibutuhkan care yang aman dan menarik keluar kemampuan本人.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-087": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Menyikat gigi menjadi pencegahan infeksi.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("口腔ケアは、単に口の中をきれいにするだけではなく、全身の健康や生活の質を維持・向上させるために重要なケアです。", "Oral care bukan hanya membersihkan mulut, tetapi care penting untuk mempertahankan dan meningkatkan kesehatan seluruh tubuh serta kualitas hidup."),
    sentence("口腔ケアは以下のような役割があります。", "Oral care memiliki peran berikut."),
    sentence("・感染予防", "Pencegahan infeksi."),
    sentence("・摂食・嚥下機能の維持", "Mempertahankan fungsi makan dan menelan."),
    sentence("・口臭や不快感の軽減", "Mengurangi bau mulut dan rasa tidak nyaman."),
    sentence("・栄養摂取の改善", "Memperbaiki asupan gizi.")
  ])}
  ${choice("Pilihan 1", "うがいは、顔貌を整える。", "is-wrong", [
    sentence("うがいは口腔内の清潔を保つために行うもので、口腔内の細菌を洗い流し、感染予防や口臭予防に役立ちます。", "Berkumur dilakukan untuk menjaga kebersihan rongga mulut, membilas bakteri di dalam mulut, dan membantu mencegah infeksi serta bau mulut.")
  ])}
  ${choice("Pilihan 2", "歯みがきは、感染予防になる。", "is-correct", [
    sentence("歯磨きは、歯垢や食べかすを取り除き、口腔内の細菌数を減らすことで感染予防につながります。", "Menyikat gigi menghilangkan plak dan sisa makanan serta mengurangi jumlah bakteri dalam mulut, sehingga terhubung pada pencegahan infeksi."),
    sentence("特に高齢者や嚥下機能が低下している人には重要なケアです。", "Ini adalah care penting khususnya bagi lansia dan orang dengan fungsi menelan yang menurun.")
  ])}
  ${choice("Pilihan 3", "口腔内（こうくうない）の乾燥は、口臭を予防する。", "is-wrong", [
    sentence("口腔内が乾燥すると唾液の自浄作用が低下し、細菌が増殖しやすくなるため、口臭が原因となります。", "Jika rongga mulut kering, fungsi pembersihan alami air liur menurun dan bakteri mudah berkembang, sehingga menjadi penyebab bau mulut.")
  ])}
  ${choice("Pilihan 4", "唾液腺マッサージは、唾液の分泌を抑える。", "is-wrong", [
    sentence("唾液腺マッサージは、唾液の分泌を促す目的で行います。", "Pijat kelenjar ludah dilakukan untuk mendorong keluarnya air liur."),
    sentence("乾燥を防ぎ、口腔内の清潔を保つためのケアであり、分泌を抑えるものではありません。", "Ini adalah care untuk mencegah kekeringan dan menjaga kebersihan mulut, bukan untuk menekan sekresi.")
  ])}
  ${choice("Pilihan 5", "咀嚼機能（そしゃくきのう）の向上のために、タッピングを行う。", "is-wrong", [
    sentence("タッピングは嚥下反射を促すなどの目的で行われますが、咀嚼機能の向上には直接的ではありません。", "Tapping dilakukan untuk tujuan seperti merangsang refleks menelan, tetapi tidak langsung meningkatkan fungsi mengunyah."),
    sentence("咀嚼機能の向上では、口周りの筋力トレーニングや噛む練習などが効果的です。", "Untuk meningkatkan fungsi mengunyah, latihan otot sekitar mulut dan latihan menggigit lebih efektif.")
  ])}
  ${section("Kesimpulan", [
    sentence("口腔ケアは単なる清潔保持だけではなく、全身の健康管理の一環です。", "Oral care bukan hanya menjaga kebersihan, tetapi bagian dari manajemen kesehatan seluruh tubuh."),
    sentence("特に誤嚥性肺炎などの予防や、食事・会話といった日常生活の質の維持に直結します。", "Ini berhubungan langsung dengan pencegahan pneumonia aspirasi dan pemeliharaan kualitas hidup sehari-hari seperti makan dan berbicara.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-088": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Berkumur sebelum menyikat gigi.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("口腔ケアは、単なる口腔内の清潔保持だけではなく、誤嚥性肺炎予防、口臭や不快感の軽減、栄養摂取の支援、そしてQOLの維持向上に大切です。", "Oral care bukan hanya menjaga kebersihan mulut, tetapi penting untuk mencegah pneumonia aspirasi, mengurangi bau mulut dan rasa tidak nyaman, mendukung asupan gizi, serta mempertahankan dan meningkatkan QOL."),
    sentence("特に介護現場では、誤嚥や事故を防ぐため姿勢や手順が重要視されます。", "Khususnya di lapangan care, postur dan prosedur sangat diperhatikan untuk mencegah aspirasi dan kecelakaan.")
  ])}
  ${choice("Pilihan 1", "実施中は、利用者に顎を上げた姿勢をとってもらう。", "is-wrong", [
    sentence("顎を上げる姿勢は、喉の奥が開きやすくなり、口腔ケア中に唾液や洗浄液が気道に入りやすくなってしまいます。", "Postur mengangkat dagu membuat bagian belakang tenggorokan mudah terbuka, sehingga air liur atau cairan pembersih mudah masuk ke jalan napas saat oral care."),
    sentence("これにより誤嚥のリスクが高まるため、適切ではありません。", "Ini meningkatkan risiko aspirasi, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "総義歯は、上顎から下顎の順に外してもらう。", "is-wrong", [
    sentence("入れ歯は、下→上の順番で外します。", "Gigi palsu dilepas dengan urutan bawah lalu atas."),
    sentence("入れるときは上→下の順番になります。", "Saat memasang, urutannya atas lalu bawah.")
  ])}
  ${choice("Pilihan 3", "歯みがきの前に、うがいを行ってもらう。", "is-correct", [
    sentence("口腔内の残渣物、最近を取り除く効果があります。", "Ini efektif menghilangkan sisa di rongga mulut dan bakteri."),
    sentence("※利用者様により咽やすい方もいるので個別ケアに留意しましょう。", "Catatan: ada pengguna yang mudah tersedak, jadi perhatikan individual care.")
  ])}
  ${choice("Pilihan 4", "歯ブラシは、大きく動かして磨いてもらう。", "is-wrong", [
    sentence("歯ブラシは小刻みに細かく動かして磨くのが基本です。", "Dasarnya, sikat gigi digerakkan kecil-kecil secara halus."),
    sentence("大きく動かすと磨き残しが出やすく、歯肉を傷つける原因になります。", "Jika digerakkan besar, bagian yang tidak tersikat mudah tersisa dan dapat melukai gusi.")
  ])}
  ${choice("Pilihan 5", "舌ブラシは、舌先から咽頭に向かって動かしてもらう。", "is-wrong", [
    sentence("舌ブラシは、下の奥から舌先に向けて動かすのが適切な方法です。", "Sikat lidah yang tepat digerakkan dari bagian belakang lidah ke arah ujung lidah.")
  ])}
  ${section("Kesimpulan", [
    sentence("口腔ケアを実施する際は、誤嚥や自己を防ぐための安全な姿勢・順序・方法が大切です。", "Saat melakukan oral care, postur, urutan, dan metode yang aman penting untuk mencegah aspirasi dan kecelakaan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-089": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Saat keringat banyak, anjurkan minuman yang mengandung garam.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「汗の量が多いときは、塩分を含んだ飲み物を勧める」です。", "Jawaban yang benar adalah \"Saat jumlah keringat banyak, anjurkan minuman yang mengandung garam.\""),
    sentence("介護福祉職が行う水分補給には、適切な水分量と塩分補給が大切です。", "Dalam hidrasi yang dilakukan care worker, jumlah cairan yang tepat dan penggantian garam penting."),
    sentence("また、水分を取るタイミングにも気をつけなければなりません。", "Selain itu, waktu minum cairan juga harus diperhatikan.")
  ])}
  ${choice("Pilihan 1", "のどが渇いてから、水分を取るように伝える。", "is-wrong", [
    sentence("のどが渇いたと感じた時には、すでに体内の水分は不足している状態です。", "Saat merasa haus, cairan tubuh sebenarnya sudah kurang."),
    sentence("のどが渇かないうちに水分補給をしましょう。", "Lakukan hidrasi sebelum merasa haus.")
  ])}
  ${choice("Pilihan 2", "水でむせるときは、ゼリーの提供を控える。", "is-wrong", [
    sentence("ゼリーでも水分補給は可能です。", "Hidrasi juga bisa dilakukan dengan jelly."),
    sentence("水でむせる場合は、飲み込みやすいゼリーを活用しましょう。", "Jika tersedak dengan air, manfaatkan jelly yang lebih mudah ditelan.")
  ])}
  ${choice("Pilihan 3", "起床時は、水分摂取を控えるように伝える。", "is-wrong", [
    sentence("寝ている間にコップ1杯程度の水分が失われます。", "Selama tidur, tubuh kehilangan cairan sekitar satu gelas."),
    sentence("特に高齢者は、脱水症状が起こりやすいので、水分摂取を促しましょう。", "Khususnya lansia mudah mengalami dehidrasi, jadi dorong asupan cairan.")
  ])}
  ${choice("Pilihan 4", "食事のときの水分は、一日の水分摂取量から除く。", "is-wrong", [
    sentence("食事からの水分摂取量も考慮しましょう。", "Asupan cairan dari makanan juga perlu diperhitungkan."),
    sentence("食事分を含めた1日の水分の総摂取量を把握することが大切です。", "Penting memahami total asupan cairan sehari termasuk dari makanan.")
  ])}
  ${choice("Pilihan 5", "汗の量が多いときは、塩分を含んだ飲み物を勧める。", "is-correct", [
    sentence("汗の量が多い時は、体内の塩分も不足している状態です。", "Saat jumlah keringat banyak, garam dalam tubuh juga kurang."),
    sentence("水分摂取と共に、塩分補給も勧めましょう。", "Bersama asupan cairan, anjurkan juga penggantian garam.")
  ])}
  ${section("Kesimpulan", [
    sentence("今回は、介護が必要な人への熱中症対策として、水分補給の対応に関する問題でした。", "Soal ini tentang respons hidrasi sebagai pencegahan heatstroke bagi orang yang membutuhkan care."),
    sentence("こまめな水分補給と、個人個人に合わせた配慮を心がけましょう。", "Biasakan hidrasi sering dan perhatian yang disesuaikan tiap orang."),
    sentence("高齢者はのどの渇きを感じにくいので、渇きを感じる前に対応することが大切です。", "Lansia sulit merasakan haus, sehingga penting merespons sebelum mereka merasa haus.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-090": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Menyajikan makanan sedikit demi sedikit di piring.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("前頭側頭型認知症の方には、行動や感情のコントロールが難しくなることや、食行動の異常がみられることがあります。", "Pada orang dengan demensia frontotemporal, kontrol perilaku dan emosi dapat menjadi sulit, dan kelainan perilaku makan dapat terlihat."),
    sentence("咀嚼前に食べ物を詰め込むと、誤嚥や窒息のリスクが高まるため、適切な介護が求められます。", "Jika makanan dimasukkan terlalu banyak sebelum dikunyah, risiko aspirasi dan tersedak meningkat, sehingga care yang tepat diperlukan.")
  ])}
  ${choice("Pilihan 1", "取っ手つきのコップを準備する。", "is-wrong", [
    sentence("取っ手付きのコップは、手の力が弱い方や、持ちやすさが必要な方に向いています。", "Gelas bergagang cocok untuk orang dengan kekuatan tangan lemah atau yang membutuhkan alat yang mudah dipegang."),
    sentence("Aさんは今のところ道具の使用には問題がないため、不適切です。", "A saat ini tidak memiliki masalah dalam penggunaan alat, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "食器に少量ずつ盛りつけて提供する。", "is-correct", [
    sentence("食器に少量ずつ盛り付けることで、一度に口に入れる量を自然に制限でき、食事のペースを落ち着かせる助けになります。", "Dengan menyajikan sedikit demi sedikit di piring, jumlah yang masuk ke mulut dalam satu waktu dapat dibatasi secara alami dan membantu menenangkan tempo makan."),
    sentence("また、誤嚥や窒息のリスクを減らす効果が期待できます。", "Selain itu, efek mengurangi risiko aspirasi dan tersedak dapat diharapkan.")
  ])}
  ${choice("Pilihan 3", "すべての料理をテーブルの上に並べる。", "is-wrong", [
    sentence("テーブルの上にすべての料理を並べると、Aさんはさらに多くの料理を口に入れようとしてしまう可能性があります。", "Jika semua makanan disusun di atas meja, A mungkin akan mencoba memasukkan lebih banyak makanan ke mulut."),
    sentence("行動の抑制が難しくなる可能性がありため、不適切です。", "Karena pengendalian perilaku dapat menjadi sulit, ini tidak tepat.")
  ])}
  ${choice("Pilihan 4", "大きなスプーンに変更する。", "is-wrong", [
    sentence("大きなスプーンを使うと、一度に口に入れる量が増えてしまう可能性があります。", "Jika memakai sendok besar, jumlah yang masuk ke mulut sekaligus dapat bertambah.")
  ])}
  ${choice("Pilihan 5", "手で持って食べられる物を準備する。", "is-wrong", [
    sentence("手で持って食べれるものは、自立支援の観点で有効なこともありますが、Aさんの場合、口に次々と入れる行動が問題となっています。", "Makanan yang bisa dipegang tangan kadang efektif dari sudut dukungan kemandirian, tetapi pada kasus A masalahnya adalah perilaku memasukkan makanan terus-menerus ke mulut."),
    sentence("その行動をさらに助長する可能性があるため、不適切です。", "Karena dapat makin mendorong perilaku itu, pilihan ini tidak tepat.")
  ])}
  ${section("Kesimpulan", [
    sentence("食器に少量ずつ盛り付けることで、一度に口に入れる量を調整でき、誤嚥や窒息のリスクを減らすことが期待されます。", "Dengan menyajikan sedikit demi sedikit di piring, jumlah yang masuk ke mulut sekaligus dapat diatur dan risiko aspirasi serta tersedak dapat dikurangi."),
    sentence("食事の量やペースを調整する介護が求められます。", "Dibutuhkan care yang mengatur jumlah dan tempo makan.")
  ], "kaigo-id-card kaigo-id-point")}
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
