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
  "2025-051": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Gangguan gizi.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「栄養失調」です。", "Jawaban yang benar adalah \"malnutrisi\" atau gangguan gizi."),
    sentence("クローン病は消化管に慢性的な炎症を起こし、吸収障害（鉄、ビタミン、脂肪など）や下痢を引き起こすため、栄養障害がよくみられます。", "Penyakit Crohn menyebabkan peradangan kronis pada saluran cerna, mengakibatkan gangguan penyerapan seperti zat besi, vitamin, dan lemak serta diare, sehingga gangguan gizi sering terlihat."),
    sentence("進行すれば体重減少や貧血、成長障害（小児）を引き起こします。", "Jika berkembang, penyakit ini dapat menyebabkan penurunan berat badan, anemia, dan gangguan pertumbuhan pada anak.")
  ])}
  ${choice("Pilihan 1", "視力低下", "is-wrong", [
    sentence("視力低下を引き起こす代表的な疾患は、白内障、緑内障、糖尿病網膜症、メタノール中毒などがあります。", "Penyakit khas yang menyebabkan penurunan penglihatan antara lain katarak, glaukoma, retinopati diabetik, dan keracunan metanol.")
  ])}
  ${choice("Pilihan 2", "栄養障害", "is-correct", [
    sentence("クローン病は口から肛門までの消化管に慢性の炎症が起こる病気です。", "Penyakit Crohn adalah penyakit yang menyebabkan peradangan kronis pada saluran cerna dari mulut sampai anus."),
    sentence("特に小腸に多くみらるため、栄養吸収がうまくできなくなります。", "Karena sering terjadi khususnya di usus halus, penyerapan nutrisi menjadi tidak berjalan baik."),
    sentence("主な原因", "Penyebab utamanya adalah sebagai berikut."),
    sentence("1.小腸の炎症で吸収能力が低下", "1. Kemampuan penyerapan menurun karena peradangan usus halus."),
    sentence("2.慢性的な下痢", "2. Diare kronis."),
    sentence("3.食事制限", "3. Pembatasan makanan."),
    sentence("などです。", "Itulah beberapa penyebabnya.")
  ])}
  ${choice("Pilihan 3", "咳嗽（がいそう）", "is-wrong", [
    sentence("咳嗽を引き起こす代表的な疾患は、かぜ、インフルエンザ、肺炎などです。", "Penyakit khas yang menyebabkan batuk antara lain pilek, influenza, dan pneumonia."),
    sentence("咳と咳嗽の違い", "Perbedaan antara seki dan gaisou atau batuk."),
    sentence("「咳」は日常会話で使われる表現です。", "\"Seki\" adalah ungkapan yang dipakai dalam percakapan sehari-hari."),
    sentence("「咳嗽」は診断名やカルテなどで使われます。", "\"Gaisou\" digunakan dalam nama diagnosis atau catatan medis.")
  ])}
  ${choice("Pilihan 4", "運動失調", "is-wrong", [
    sentence("運動失調は神経疾患（小脳疾患、多発性硬化症）で見られる症状です。", "Ataksia atau gangguan koordinasi gerak adalah gejala yang terlihat pada penyakit saraf seperti penyakit serebelum dan multiple sclerosis."),
    sentence("手足の動きやバランスがうまく取れず、筋力低下による転倒や廃用症候群、寝たきりの原因になります。", "Gerakan tangan-kaki dan keseimbangan tidak berjalan baik, sehingga dapat menjadi penyebab jatuh akibat kelemahan otot, disuse syndrome, dan kondisi tirah baring.")
  ])}
  ${choice("Pilihan 5", "関節痛", "is-wrong", [
    sentence("関節痛を引き起こす代表的な疾患は、関節リウマチ、痛風、乾癬性関節炎などがあります。", "Penyakit khas yang menyebabkan nyeri sendi antara lain rheumatoid arthritis, asam urat, dan psoriatic arthritis.")
  ])}
  ${section("Kesimpulan", [
    sentence("1.小腸の炎症による吸収不良、慢性下痢、食事制限などが主な原因", "1. Penyebab utama adalah gangguan penyerapan akibat peradangan usus halus, diare kronis, dan pembatasan makanan."),
    sentence("2.とくに鉄、ビタミンB12、カルシウム、タンパク質不足に注意が必要", "2. Perlu perhatian khusus pada kekurangan zat besi, vitamin B12, kalsium, dan protein."),
    sentence("3.適切な栄養補給（経腸栄養、ビタミン補充、食事指導）が治療の重要な柱となります。", "3. Pemenuhan nutrisi yang tepat seperti nutrisi enteral, suplemen vitamin, dan bimbingan makan menjadi pilar penting terapi.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-052": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Sulit merencanakan dan melaksanakan tindakan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("遂行機能障害とは、行動の計画、目標設定、実行などの認知機能に障害がある状態です。", "Gangguan fungsi eksekutif adalah kondisi ketika fungsi kognitif untuk merencanakan tindakan, menetapkan tujuan, dan melaksanakannya terganggu."),
    sentence("脳血管障害、外傷性脳損傷、パーキンソン病などが主な原因疾患です。", "Penyebab utamanya antara lain gangguan pembuluh darah otak, cedera otak traumatis, dan penyakit Parkinson.")
  ])}
  ${choice("Pilihan 1", "些細（ささい）なことですぐに興奮して怒鳴る。", "is-wrong", [
    sentence("感情のコントロール障害、衝動性の特徴です。", "Ini adalah ciri gangguan kontrol emosi dan impulsivitas."),
    sentence("前頭葉、特に眼窩前頭皮質の損傷で見られます。", "Ini terlihat pada kerusakan lobus frontal, khususnya korteks orbitofrontal."),
    sentence("日常生活では、職場や家庭でトラブルが起きやすくなることがあります。", "Dalam kehidupan sehari-hari, masalah mudah terjadi di tempat kerja atau rumah.")
  ])}
  ${choice("Pilihan 2", "新しい知識を覚えることが困難である。", "is-wrong", [
    sentence("記憶障害（特に前向性健忘）の特徴です。", "Ini adalah ciri gangguan memori, khususnya amnesia anterograd."),
    sentence("海馬や側頭葉内部の障害で見られます。", "Ini terlihat pada gangguan hipokampus atau bagian dalam lobus temporal."),
    sentence("※遂行障害は主に「計画・実行」に関わる障害なので、直接的な記憶障害とは異なります。", "Catatan: gangguan fungsi eksekutif terutama berkaitan dengan perencanaan dan pelaksanaan, sehingga berbeda dari gangguan memori langsung.")
  ])}
  ${choice("Pilihan 3", "ぼんやりして周囲に注意を向け続けることが困難である。", "is-wrong", [
    sentence("注意障害の特徴です。", "Ini adalah ciri gangguan perhatian."),
    sentence("脳の広範なネットワーク（特に前頭葉と頭頂葉の連携）の障害で起こります。", "Ini terjadi akibat gangguan jaringan otak yang luas, khususnya kerja sama lobus frontal dan parietal."),
    sentence("日常生活では、会話中に話しがそれたり、作業中に集中が続かなくなるなどがあります。", "Dalam kehidupan sehari-hari, contohnya pembicaraan mudah melenceng saat bercakap atau konsentrasi tidak bertahan saat bekerja.")
  ])}
  ${choice("Pilihan 4", "行動を計画して実行することが困難である。", "is-correct", [
    sentence("日常生活で見られる例として、", "Contoh yang terlihat dalam kehidupan sehari-hari adalah sebagai berikut."),
    sentence("1.料理の手順を考えて調理ができない", "1. Tidak bisa memasak karena tidak dapat memikirkan urutan langkah memasak."),
    sentence("2.買い物で必要な物を買い忘れたり、余計な物を買ってしまう", "2. Saat belanja lupa membeli barang yang dibutuhkan atau membeli barang yang tidak perlu."),
    sentence("3.約束や予定を立てられない、守れない", "3. Tidak bisa membuat janji atau jadwal, atau tidak bisa menepatinya."),
    sentence("などがあります。", "Itulah beberapa contohnya."),
    sentence("治療法としては作業療法や計画立案の練習、メモ、タイマーなどの補助具の活用などがあります。", "Penanganannya antara lain terapi okupasi, latihan membuat rencana, serta penggunaan alat bantu seperti memo dan timer.")
  ])}
  ${choice("Pilihan 5", "言葉の表出や理解が困難である。", "is-wrong", [
    sentence("失語症の特徴です。", "Ini adalah ciri afasia."),
    sentence("言語の理解や出力の障害で、左半球の言語中枢の損傷で起こります。", "Ini adalah gangguan pemahaman atau produksi bahasa dan terjadi akibat kerusakan pusat bahasa di hemisfer kiri."),
    sentence("言葉が出てこない、出るが意味が通じないなどがあります。", "Contohnya kata tidak keluar, atau keluar tetapi maknanya tidak tersampaikan.")
  ])}
  ${section("Kesimpulan", [
    sentence("遂行機能障害は、目的の計画立て、順序通りの行動、状況に応じ適宜調整し目標を達成する能力（＝遂行機能）が障害される状態です。", "Gangguan fungsi eksekutif adalah kondisi terganggunya kemampuan merencanakan tujuan, bertindak sesuai urutan, menyesuaikan diri dengan situasi, dan mencapai tujuan."),
    sentence("作業療法や補助具の活用、環境調整を整えながらリハビリをします。", "Rehabilitasi dilakukan dengan terapi okupasi, penggunaan alat bantu, dan penyesuaian lingkungan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-053": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Tongkat putih memberi tahu sekitar bahwa orang tersebut memiliki hambatan penglihatan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("視覚障害とは、視力や視野の低下により、日常生活に支障が生じる状態です。", "Disabilitas penglihatan adalah kondisi ketika penurunan ketajaman atau lapang pandang menimbulkan hambatan dalam kehidupan sehari-hari."),
    sentence("白杖は、単なる歩行補助具だけではなく、周囲の人や車の運転者が気づくことで安全を確保する配慮が求められます。", "Tongkat putih bukan hanya alat bantu berjalan; keselamatan juga dijaga karena orang sekitar dan pengemudi kendaraan dapat menyadarinya.")
  ])}
  ${choice("Pilihan 1", "ロービジョンは、視覚情報をまったく得られない状態である。", "is-wrong", [
    sentence("ロービジョンは、「視力や視野に障害があり、眼鏡やコンタクトレンズを使用しても十分な視力が得られず、日常生活に支障をきたす状態」を指します。", "Low vision berarti kondisi adanya gangguan ketajaman atau lapang pandang, dan meskipun memakai kacamata atau lensa kontak tetap tidak memperoleh penglihatan yang cukup sehingga kehidupan sehari-hari terganggu.")
  ])}
  ${choice("Pilihan 2", "中途視覚障害者は、先天性の障害に比べて障害を受容しやすい。", "is-wrong", [
    sentence("中途視覚障害者は、視覚を喪失したことへの心理的ショックや喪失感が大きく、障害を受容するまでに時間がかかることが多いとされています。", "Orang yang mengalami disabilitas penglihatan di tengah kehidupan sering mengalami syok psikologis dan rasa kehilangan yang besar, sehingga penerimaan disabilitas sering membutuhkan waktu.")
  ])}
  ${choice("Pilihan 3", "白杖（はくじょう）には、視覚に障害があることを周囲に知らせる役目がある。", "is-correct", [
    sentence("白杖は、視覚障害者が安全に歩行するための道具であるとともに、「私は視覚に障害があります」と周囲に知らせるシンボル的役割も果たします。", "Tongkat putih adalah alat agar penyandang disabilitas penglihatan dapat berjalan aman, sekaligus berperan simbolis untuk memberi tahu sekitar bahwa saya memiliki hambatan penglihatan."),
    sentence("白杖の主な役割", "Peran utama tongkat putih adalah sebagai berikut."),
    sentence("1.地面の状態（段差、障害物、方向）を確認し、安全に歩行するための補助具です", "1. Alat bantu untuk memastikan kondisi permukaan seperti undakan, hambatan, dan arah agar dapat berjalan aman."),
    sentence("2.歩行者や運転者、周囲の人に配慮や協力を求めます", "2. Meminta perhatian dan kerja sama dari pejalan kaki, pengemudi, dan orang sekitar."),
    sentence("※白杖を頭の高さ以上に垂直に上げる行為は「ヘルプサイン」といって、助けやサポートが必要な状態です。", "Catatan: mengangkat tongkat putih secara vertikal lebih tinggi dari kepala disebut help sign, yang berarti membutuhkan bantuan atau dukungan.")
  ])}
  ${choice("Pilihan 4", "視覚障害を補うために、ペットの犬と一緒に外出する。", "is-wrong", [
    sentence("視覚障害を補うために訓練された犬は「盲導犬」であり、ペットの犬はその役割を果たせません。", "Anjing yang dilatih untuk membantu disabilitas penglihatan adalah anjing penuntun, sedangkan anjing peliharaan tidak dapat menjalankan peran itu.")
  ])}
  ${choice("Pilihan 5", "視覚障害者は、ガイドヘルパーの利用はできない。", "is-wrong", [
    sentence("視覚障害者はガイドヘルパーを利用できます。", "Penyandang disabilitas penglihatan dapat menggunakan guide helper."),
    sentence("外出時の支援や移動の介助を受けられる制度があります。", "Ada sistem untuk menerima dukungan saat keluar rumah dan bantuan berpindah.")
  ])}
  ${section("Kesimpulan", [
    sentence("白杖は、歩行を補助すると同時に、周囲に配慮を求める道具です。", "Tongkat putih membantu berjalan sekaligus menjadi alat untuk meminta perhatian sekitar."),
    sentence("道路交通法第14条では、白杖を持つ歩行者が横断歩道を渡ろうとしている場合、車両は一時停止しなければならないことが規定されています。", "Dalam Pasal 14 Undang-Undang Lalu Lintas Jalan, diatur bahwa kendaraan harus berhenti sementara jika pejalan kaki bertongkat putih hendak menyeberangi penyeberangan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-054": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Aspirasi atau tersedak masuk ke saluran napas.</p>
  </section>
  ${section("Poin kondisi A", [
    sentence("Aさんの状況のポイント", "Poin kondisi A adalah sebagai berikut."),
    sentence("・パーキンソン病と診断されている", "A didiagnosis penyakit Parkinson."),
    sentence("・ADLは全介助", "ADL membutuhkan bantuan penuh."),
    sentence("・最近、食事に時間がかかり、嫌がっている", "Belakangan makan membutuhkan waktu lama dan A tidak menyukainya."),
    sentence("・かすれ声が目立つ", "Suara serak tampak menonjol."),
    sentence("これらの情報から、特に食事や発声に関連した症状の進行やリスクに注目する必要があります。", "Dari informasi ini, perlu memperhatikan perkembangan gejala dan risiko yang berkaitan dengan makan dan suara.")
  ])}
  ${choice("Pilihan 1", "安静時振戦", "is-wrong", [
    sentence("パーキンソン病の初期症状として見られ、安静時に手指が小刻みに震える状態です。", "Ini terlihat sebagai gejala awal Parkinson, yaitu tangan atau jari bergetar kecil saat istirahat."),
    sentence("ただし、AさんはすでにADL全介助の状態なので、進行した段階では、筋固縮や姿勢反射障害の方が目立つことが多いです。", "Namun A sudah membutuhkan bantuan penuh ADL, sehingga pada tahap lanjut biasanya kekakuan otot dan gangguan refleks postur lebih menonjol."),
    sentence("この場面では、直接的な留意点ではありません。", "Dalam situasi ini, itu bukan poin perhatian langsung.")
  ])}
  ${choice("Pilihan 2", "筋固縮", "is-wrong", [
    sentence("パーキンソン病の代表的な症状です。", "Ini adalah gejala khas penyakit Parkinson."),
    sentence("筋肉がこわばり、関節の動きが制限される状態です。", "Ini adalah kondisi otot menjadi kaku dan gerak sendi terbatas."),
    sentence("筋固縮への理解は必要ですが、「食事に時間がかかる」「かすれ声」という状況に対しての最優先の留意点とは言えません。", "Memahami kekakuan otot memang perlu, tetapi untuk kondisi makan lama dan suara serak, ini bukan poin perhatian paling prioritas.")
  ])}
  ${choice("Pilihan 3", "仮面様顔貌", "is-wrong", [
    sentence("パーキンソン病の代表的な症状です。", "Ini juga gejala khas penyakit Parkinson."),
    sentence("顔の筋肉がこわばり、表情が乏しくなる症状です。", "Otot wajah menjadi kaku dan ekspresi wajah menjadi sedikit."),
    sentence("表情が乏しくなることで、コミュニケーションに影響しますが、「食事に時間がかかる」「かすれ声」という状況に対しての最優先の留意点とは言えません。", "Ekspresi yang berkurang memengaruhi komunikasi, tetapi bukan perhatian paling utama untuk kondisi makan lama dan suara serak.")
  ])}
  ${choice("Pilihan 4", "誤嚥（ごえん）", "is-correct", [
    sentence("パーキンソン病が進行すると、嚥下機能や咽頭の動きが低下し、誤嚥のリスクが高くなります。", "Jika Parkinson berkembang, fungsi menelan dan gerakan faring menurun, sehingga risiko aspirasi meningkat."),
    sentence("Aさんは「食事に時間がかかる」「かすれ声」とあり、これらは嚥下機能低下の兆候であり、誤嚥性肺炎を引き起こす可能性があります。", "Pada A terdapat makan lama dan suara serak; ini tanda penurunan fungsi menelan dan dapat menyebabkan pneumonia aspirasi."),
    sentence("よって、この状態で介護士がもっとも留意すべきは誤嚥防止の支援です。", "Karena itu, pada kondisi ini hal yang paling harus diperhatikan care worker adalah dukungan pencegahan aspirasi.")
  ])}
  ${choice("Pilihan 5", "便秘", "is-wrong", [
    sentence("パーキンソン病では自律神経の障害により便秘が起こりやすいです。", "Pada Parkinson, konstipasi mudah terjadi karena gangguan saraf otonom."),
    sentence("健康管理項目に含まれますが、「食事に時間がかかる」「かすれ声」という問題の対応として最優先ではありません。", "Ini termasuk item manajemen kesehatan, tetapi bukan prioritas utama untuk masalah makan lama dan suara serak.")
  ])}
  ${section("Kesimpulan", [
    sentence("・食事に時間がかかる、嫌がる→誤嚥機能低下が疑われる", "Makan lama dan menolak makan menunjukkan dugaan penurunan fungsi menelan dan risiko aspirasi."),
    sentence("・かすれ声→咽頭の動きが低下しているサインで、誤嚥のリスクが高い", "Suara serak adalah tanda gerakan faring menurun, sehingga risiko aspirasi tinggi."),
    sentence("介護職としては、食事の姿勢、食事形態の見直しなどが必要です。", "Sebagai care worker, perlu meninjau postur makan dan bentuk makanan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-055": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Melengkapi komunikasi dengan penulisan ringkas.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("聴覚障害とは、音を聞き取る能力が低下、または失われている状態を指します。", "Disabilitas pendengaran adalah kondisi kemampuan menangkap suara menurun atau hilang."),
    sentence("日常生活のさまざまな場面で困難が生じ、特にコミュニケーションや危険回避に影響を与えます。", "Kesulitan muncul dalam berbagai situasi sehari-hari, terutama memengaruhi komunikasi dan penghindaran bahaya."),
    sentence("支援方法", "Metode dukungannya antara lain sebagai berikut."),
    sentence("・補聴器、人工内耳", "Alat bantu dengar dan implan koklea."),
    sentence("・要約筆記", "Penulisan ringkas atau summary writing."),
    sentence("・手話", "Bahasa isyarat."),
    sentence("・筆談", "Komunikasi tertulis."),
    sentence("などがあります。", "Itulah beberapa contohnya.")
  ])}
  ${choice("Pilihan 1", "要約筆記によって意思疎通を補う。", "is-correct", [
    sentence("要約筆記とは、話し手の発言内容をその場で文字にして表示し、聴覚障害者に伝える方法です。", "Penulisan ringkas adalah metode menuliskan dan menampilkan isi ucapan pembicara di tempat itu juga agar tersampaikan kepada penyandang disabilitas pendengaran."),
    sentence("聴覚障害者の中には、音声情報を得ることが難しい人がいるため、講演会、会議、地域の行事なので広く活用されています。", "Karena sebagian penyandang disabilitas pendengaran sulit memperoleh informasi suara, metode ini digunakan luas dalam ceramah, rapat, dan kegiatan地域."),
    sentence("リアルタイムで筆記することで情報保障の役割を果たします。", "Dengan menulis secara real time, metode ini menjalankan peran jaminan akses informasi.")
  ])}
  ${choice("Pilihan 2", "軽度の聴覚障害を「ろう」という。", "is-wrong", [
    sentence("「ろう」は、聴覚レベルが高度～重度であり、補聴器を用いてもコミュニケーションが困難な状態を指します。", "\"Tuli\" menunjuk pada tingkat pendengaran berat sampai sangat berat, ketika komunikasi tetap sulit meskipun memakai alat bantu dengar.")
  ])}
  ${choice("Pilihan 3", "フラッシュベルは周囲の音を増幅させて伝える。", "is-wrong", [
    sentence("フラッシュベルは、音の代わりに「光」で知られる福祉機器です。", "Flash bell adalah alat kesejahteraan yang memberi tahu dengan cahaya sebagai pengganti suara."),
    sentence("電話の呼び出しやインターホンの音の代わりに強い光を点滅させ、聴覚障害者に知らせる役割があります。", "Alat ini menyalakan cahaya kuat berkedip sebagai pengganti dering telepon atau interkom untuk memberi tahu penyandang disabilitas pendengaran.")
  ])}
  ${choice("Pilihan 4", "手話は意思の伝達に役立たない。", "is-wrong", [
    sentence("手話は、聴覚障害者の重要なコミュニケーション手段の一つで、意思伝達に大いに役立ち、第一言語として使う人もいます。", "Bahasa isyarat adalah salah satu sarana komunikasi penting bagi penyandang disabilitas pendengaran, sangat membantu penyampaian kehendak, dan ada orang yang menggunakannya sebagai bahasa pertama.")
  ])}
  ${choice("Pilihan 5", "両耳の聴力レベルが40dBで身体障害者手帳が交付される。", "is-wrong", [
    sentence("身体障害者手帳の交付基準は、両耳の聴覚レベルが70ｄB以上の場合に該当します。", "Standar penerbitan buku penyandang disabilitas fisik berlaku jika tingkat pendengaran kedua telinga 70 dB atau lebih.")
  ])}
  ${section("Kesimpulan", [
    sentence("聴覚障害者のある方は安心して生活できるよう、視覚を活用した支援が重要です。", "Agar penyandang disabilitas pendengaran dapat hidup dengan aman, dukungan yang memanfaatkan penglihatan sangat penting."),
    sentence("コミュニケーション、危険察知の困難、社会的孤立を避けるために正しい知識、支援が求められます。", "Pengetahuan dan dukungan yang benar dibutuhkan untuk menghindari kesulitan komunikasi, kesulitan mendeteksi bahaya, dan isolasi sosial.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-056": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Pusat Dukungan Penyandang Gangguan Perkembangan.</p>
  </section>
  ${section("Poin kondisi B", [
    sentence("Bさんの状況のポイント", "Poin kondisi B adalah sebagai berikut."),
    sentence("・成人男性", "B adalah laki-laki dewasa."),
    sentence("・小学生のときに注意欠陥多動性障害（ADHD）が疑われた", "Saat SD pernah dicurigai memiliki ADHD."),
    sentence("・昼夜逆転", "Pola siang malam terbalik."),
    sentence("・アルバイトを無断欠勤している", "Tidak masuk kerja paruh waktu tanpa izin."),
    sentence("つまり、発達障害の可能性のある成人に対して、生活支援や社会適応のための相談・支援ができる機関が必要な状況です。", "Artinya, dibutuhkan lembaga yang dapat memberi konsultasi dan dukungan kehidupan serta adaptasi sosial kepada orang dewasa yang mungkin memiliki gangguan perkembangan.")
  ])}
  ${choice("Pilihan 1", "ハローワーク（公共職業安定所）", "is-wrong", [
    sentence("ハローワークは、就労支援や職業紹介、失業給付などを行う機関です。", "Hello Work adalah lembaga untuk dukungan kerja, pengenalan pekerjaan, dan tunjangan pengangguran."),
    sentence("発達障害の可能性がある場合は、適切な相談先ではありません。", "Jika ada kemungkinan gangguan perkembangan, ini bukan tempat konsultasi yang paling tepat.")
  ])}
  ${choice("Pilihan 2", "難病情報センター", "is-wrong", [
    sentence("難病情報センターは、特定疾患に関する情報提供や支援を行う機関です。", "Pusat Informasi Penyakit Sulit adalah lembaga yang memberi informasi dan dukungan tentang penyakit tertentu."),
    sentence("発達障害は難病には該当せず、適切な相談先ではありません。", "Gangguan perkembangan tidak termasuk penyakit sulit, sehingga ini bukan tempat konsultasi yang tepat.")
  ])}
  ${choice("Pilihan 3", "認知症カフェ", "is-wrong", [
    sentence("認知症カフェは、認知症がある人やその家族、地域の人が気軽に集まり情報交換や相談、交流ができる場所です。", "Kafe demensia adalah tempat orang dengan demensia, keluarga, dan warga sekitar dapat berkumpul santai untuk bertukar informasi, konsultasi, dan berinteraksi."),
    sentence("認知症に特化した場であり、適切な相談先ではありません。", "Tempat ini khusus untuk demensia, sehingga bukan tempat konsultasi yang tepat.")
  ])}
  ${choice("Pilihan 4", "放課後等デイサービス", "is-wrong", [
    sentence("放課後デイサービスは、主に就学中の障害児に対して、放課後や休日に療育や支援を行うサービスです。", "After-school day service terutama memberi terapi pendidikan dan dukungan bagi anak penyandang disabilitas yang masih sekolah, setelah sekolah atau pada hari libur."),
    sentence("Bさんは成人であり、対象ではありません。", "B adalah orang dewasa, sehingga bukan target layanan ini.")
  ])}
  ${choice("Pilihan 5", "発達障害者支援センター", "is-correct", [
    sentence("発達障害者支援センターは、発達障害がある人やその家族の相談に応じ、生活支援、就労支援、社会参加支援など幅広いサポートを行います。", "Pusat Dukungan Penyandang Gangguan Perkembangan menerima konsultasi dari orang dengan gangguan perkembangan dan keluarganya, serta memberi dukungan luas seperti dukungan kehidupan, kerja, dan partisipasi sosial."),
    sentence("成人の発達障害者にも対応しており、社会適応の困難さ、昼夜逆転に関する相談も可能です。", "Pusat ini juga menangani orang dewasa dengan gangguan perkembangan, dan dapat menerima konsultasi tentang kesulitan adaptasi sosial serta pola siang malam yang terbalik.")
  ])}
  ${section("Kesimpulan", [
    sentence("発達障害の疑いがあり、社会生活に困難をきたしている場合は、まずは専門的な相談と支援が必要です。", "Jika ada dugaan gangguan perkembangan dan kehidupan sosial menjadi sulit, pertama-tama dibutuhkan konsultasi serta dukungan profesional."),
    sentence("よって、発達障害者支援センターが最も適切です。", "Karena itu, Pusat Dukungan Penyandang Gangguan Perkembangan adalah yang paling tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-057": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Mengubah materi rapat menjadi kata yang mudah dipahami dan menjelaskan sebelumnya secara lisan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「知的障害者から申し出があったので、会議に参加するための資料をわかりやすい言葉に直して、事前に口頭で説明した」です。", "Jawaban yang benar adalah \"Karena ada permintaan dari penyandang disabilitas intelektual, materi untuk mengikuti rapat diubah ke kata-kata yang mudah dipahami dan dijelaskan secara lisan sebelumnya.\""),
    sentence("今回の問題は、「障害者差別解消法」の合理的配慮に関する問題になります。", "Soal ini membahas akomodasi yang layak dalam Undang-Undang Penghapusan Diskriminasi terhadap Penyandang Disabilitas."),
    sentence("施設やサービス提供者側の負担が重くなりすぎない範囲で、バリアを取り除くために必要な対応を合理的に行うものです。", "Akomodasi ini adalah tindakan yang diperlukan secara rasional untuk menghilangkan hambatan, selama tidak membuat beban pihak fasilitas atau penyedia layanan menjadi terlalu berat."),
    sentence("なので今回の選択肢の中では、上記の選択肢が適切となります。", "Karena itu, di antara pilihan soal ini, pilihan tersebut adalah yang tepat.")
  ])}
  ${choice("Pilihan 1", "車いすの身体障害者から、陳列棚にある商品を見せてほしいと言われたが、口頭で商品を説明した。", "is-wrong", [
    sentence("「陳列棚にある商品を見せてほしい」と話しているため、口頭で商品の説明をするのは不適切といえます。", "Karena orang tersebut meminta ditunjukkan barang di rak pajangan, hanya menjelaskan barang secara lisan dapat dikatakan tidak tepat.")
  ])}
  ${choice("Pilihan 2", "聴覚障害者の手話による注文がわからなかったので、最も人気のあるメニューを出した。", "is-wrong", [
    sentence("手話で注文しているのに、わからないから最も人気のあるメニューを提供する対応は不適切といえます。", "Padahal orang tersebut memesan dengan bahasa isyarat; memberi menu paling populer hanya karena tidak memahami pesanannya adalah respons yang tidak tepat.")
  ])}
  ${choice("Pilihan 3", "盲導犬を連れた視覚障害者が来店したが、動物嫌いの客から苦情を言われると思い、犬は店の中に入れないように頼んだ。", "is-wrong", [
    sentence("盲導犬の入店を拒む行為は、身体障害者補助犬法違反になるので不適切といえます。", "Menolak masuknya anjing penuntun melanggar Undang-Undang Anjing Bantuan bagi Penyandang Disabilitas Fisik, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "役所に相談に来た精神障害者から、多くの人の中だと不安になると言われたため、帰宅してもらった。", "is-wrong", [
    sentence("相談しに来ている精神障害者の方を帰宅させるのは不適切といえます。", "Meminta penyandang disabilitas mental yang datang untuk konsultasi pulang adalah respons yang tidak tepat.")
  ])}
  ${choice("Pilihan 5", "知的障害者から申し出があったので、会議に参加するための資料をわかりやすい言葉に直して、事前に口頭で説明した。", "is-correct", [
    sentence("今回の選択肢の中では、最も適切であるといえます。", "Di antara pilihan soal ini, ini dapat dikatakan paling tepat."),
    sentence("知的障害者は言葉の理解に困難を感じることがあるため、わかりやすい言葉に直して、事前に説明した方が理解しやすいでしょう。", "Penyandang disabilitas intelektual dapat mengalami kesulitan memahami kata-kata, sehingga akan lebih mudah dipahami jika materi diubah ke bahasa sederhana dan dijelaskan sebelumnya.")
  ])}
  ${section("Kesimpulan", [
    sentence("今回の問題は、各選択肢の障害者が求めている支援を理解しているかがポイントになります。", "Poin soal ini adalah apakah kita memahami dukungan yang diminta oleh penyandang disabilitas pada tiap pilihan."),
    sentence("また、関連した法律も合わせて理解しておくと良いでしょう。", "Selain itu, sebaiknya pahami juga hukum yang berkaitan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-058": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Saat keluarga beristirahat, penyandang disabilitas tetap dapat menjalani waktu sesuai dirinya.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("レスパイトとは「小休止」「息抜き」という意味です。", "Respite berarti jeda singkat atau mengambil napas."),
    sentence("レスパイトケアは、障害のある人の介護をしている家族などが、一時的に介護の負担を軽減し、心身のリフレッシュを図ることを目的としています。", "Respite care bertujuan membuat keluarga atau orang yang merawat penyandang disabilitas sementara mengurangi beban perawatan dan menyegarkan fisik serta mental."),
    sentence("これは単に「家族の休息のための一時預かり」にとどまらず、障害のある本人にとっても安心できる時間を過ごせるよう支援することが求められます。", "Ini bukan hanya penitipan sementara untuk istirahat keluarga, tetapi juga harus mendukung本人 penyandang disabilitas agar dapat menjalani waktu yang aman dan nyaman.")
  ])}
  ${choice("Pilihan 1", "障害者はサービスを利用せずに生活するべきである。", "is-wrong", [
    sentence("障害のある人やその家族が支援サービスを利用するのは、生活の質の維持や向上につながり、安心して暮らすために大切なことです。", "Penggunaan layanan dukungan oleh penyandang disabilitas dan keluarganya terhubung pada menjaga dan meningkatkan kualitas hidup, serta penting untuk hidup dengan aman."),
    sentence("負担を不必要に重くし、望ましくありません。", "Membuat beban menjadi berat tanpa perlu tidak diinginkan.")
  ])}
  ${choice("Pilihan 2", "利用中、家族は自宅で休まなくてはならない。", "is-wrong", [
    sentence("レスパイトケアの目的は、家族が心身のリフレッシュを図ることです。", "Tujuan respite care adalah menyegarkan fisik dan mental keluarga."),
    sentence("家族が自宅で休む必要はなく、旅行に行ったり趣味の時間を楽しんだりしても構いません。", "Keluarga tidak harus beristirahat di rumah; boleh pergi perjalanan atau menikmati waktu hobi.")
  ])}
  ${choice("Pilihan 3", "家族が障害者を預けて旅行に行くことは認められない。", "is-wrong", [
    sentence("レスパイトケアの本来の趣旨は、家族が介護から一時的に離れ、安心して休息やリフレッシュを得ることです。", "Maksud asli respite care adalah keluarga sementara menjauh dari perawatan dan memperoleh istirahat serta penyegaran dengan tenang."),
    sentence("旅行や休息も有効な方法の一つです。", "Perjalanan dan istirahat juga salah satu cara yang efektif.")
  ])}
  ${choice("Pilihan 4", "家族の休息が目的なので、障害者の施設利用は宿泊に限定される。", "is-wrong", [
    sentence("レスパイトケアは宿泊型サービスだけではなく、通所型、短時間など様々な形態で提供されます。", "Respite care tidak hanya layanan menginap, tetapi juga disediakan dalam berbagai bentuk seperti layanan datang harian dan waktu singkat."),
    sentence("家族の状況に応じて柔軟な対応がされるべきです。", "Respons harus fleksibel sesuai kondisi keluarga.")
  ])}
  ${choice("Pilihan 5", "家族が休息している間も、障害者が自分らしく過ごせるようにする。", "is-correct", [
    sentence("レスパイトケアは、家族の休息だけではなく、障害者本人にとっても安心でき、本人の希望に沿った時間が過ごせるようにすることが重要です。", "Respite care penting bukan hanya untuk istirahat keluarga, tetapi juga agar penyandang disabilitas本人 merasa aman dan dapat menjalani waktu sesuai harapannya."),
    sentence("家族のための支援であると同時に、障害者本人の生活の質を高める視点が欠かせません。", "Ini adalah dukungan untuk keluarga sekaligus membutuhkan sudut pandang meningkatkan kualitas hidup penyandang disabilitas本人.")
  ])}
  ${section("Kesimpulan", [
    sentence("家族の休息やリフレッシュを支援するとともに、障害のある本人が自分らしく充実した時間を過ごせることが大切です。", "Selain mendukung istirahat dan penyegaran keluarga, penting juga agar本人 penyandang disabilitas dapat menjalani waktu yang bermakna sesuai dirinya."),
    sentence("障害者や家族がともに安心し、支え合って暮らしていける社会の実現を目指す取り組みの一環です。", "Ini adalah bagian dari upaya mewujudkan masyarakat tempat penyandang disabilitas dan keluarga dapat hidup saling mendukung dengan aman.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-059": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 1. Jika napas tidak dapat dipastikan, segera mulai kompresi dada.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("胸骨圧迫は、心臓が血液を全身に送れなくなったとき、心臓を圧迫することで血液を脳や全身に送り、命をつなぐ重要な救命処置です。", "Kompresi dada adalah tindakan penyelamatan penting ketika jantung tidak bisa mengirim darah ke seluruh tubuh; dengan menekan jantung, darah dikirim ke otak dan seluruh tubuh untuk mempertahankan nyawa."),
    sentence("効果的な血流を確保するために非常に重要であり、誤った方法では救命率が下がるおそれがあります。", "Ini sangat penting untuk memastikan aliran darah yang efektif, dan cara yang salah dapat menurunkan peluang keselamatan.")
  ])}
  ${choice("Pilihan 1", "呼吸が確認できない場合は、すぐに圧迫を始める。", "is-correct", [
    sentence("意識がなく、呼吸が確認できない場合は、ただちに胸骨圧迫を開始することが推奨されています。", "Jika tidak sadar dan napas tidak dapat dipastikan, dianjurkan segera memulai kompresi dada.")
  ])}
  ${choice("Pilihan 2", "圧迫する部位は、胸骨の左側である。", "is-wrong", [
    sentence("正しい部位は、胸骨の下半分の中央部です。", "Bagian yang benar adalah tengah dari separuh bawah tulang dada."),
    sentence("心臓は胸の中央部にあり、胸骨の左側を圧迫しても適切に圧迫できません。", "Jantung berada di bagian tengah dada, sehingga menekan sisi kiri tulang dada tidak memberikan tekanan yang tepat.")
  ])}
  ${choice("Pilihan 3", "実施者の両手を重ねて、指先で圧迫する。", "is-wrong", [
    sentence("正しい圧迫方法は、両手を重ねて手のひらの付け根で圧迫することです。", "Cara menekan yang benar adalah menumpuk kedua tangan dan menekan dengan pangkal telapak tangan."),
    sentence("指先での圧迫は力が十分に伝わらず、効果的な血流が得られません。", "Menekan dengan ujung jari tidak menyalurkan kekuatan dengan cukup dan tidak menghasilkan aliran darah yang efektif.")
  ])}
  ${choice("Pilihan 4", "圧迫の深さは、胸が10cm沈むようにする。", "is-wrong", [
    sentence("成人の胸骨圧迫の推奨される深さは、約５ｃｍ以上、６ｃｍを超えない範囲です。", "Kedalaman kompresi dada yang dianjurkan untuk dewasa adalah sekitar 5 cm atau lebih, tetapi tidak lebih dari 6 cm."),
    sentence("深すぎると、肋骨や内臓を損傷するリスクが高くなります。", "Jika terlalu dalam, risiko merusak tulang rusuk dan organ dalam meningkat.")
  ])}
  ${choice("Pilihan 5", "1分間に60回を目安に圧迫する。", "is-wrong", [
    sentence("胸骨圧迫の適切な速さは、１分間に１００～１２０回のテンポです。", "Kecepatan kompresi dada yang tepat adalah tempo 100 sampai 120 kali per menit."),
    sentence("６０回では遅すぎて、十分な血流を確保できません。", "60 kali terlalu lambat dan tidak dapat memastikan aliran darah yang cukup.")
  ])}
  ${section("Kesimpulan", [
    sentence("胸骨圧迫は、迷わず、力強く、そして正しい方法で行うことが救命率を上げるための大切な方法です。", "Kompresi dada harus dilakukan tanpa ragu, kuat, dan dengan cara yang benar; ini cara penting untuk meningkatkan peluang keselamatan.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-060": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Dahak dikeluarkan dengan batuk atau membersihkan tenggorokan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("痰を喀出する仕組みについての問題です。", "Ini adalah soal tentang mekanisme mengeluarkan dahak."),
    sentence("痰は、分泌物や異物（ほこりや細菌など）が混ざったもので、異物を捕まえて体の奥に入らないようにしています。", "Dahak adalah campuran sekret dan benda asing seperti debu atau bakteri, yang menangkap benda asing agar tidak masuk lebih dalam ke tubuh."),
    sentence("つまり、咳反射によって体を守る役割を果たしています。", "Dengan kata lain, dahak berperan melindungi tubuh melalui refleks batuk.")
  ])}
  ${choice("Pilihan 1", "呼吸器官の内部は乾燥した状態になっている。", "is-wrong", [
    sentence("呼吸器官の内部は粘液で覆われており、異物の侵入を防ぐ働きをしています。", "Bagian dalam organ pernapasan dilapisi lendir dan berfungsi mencegah masuknya benda asing."),
    sentence("乾燥していると異物の除去がうまくできません。", "Jika kering, pengeluaran benda asing tidak dapat berjalan baik.")
  ])}
  ${choice("Pilihan 2", "気管の内部の表面には絨毛（じゅうもう）があり、分泌物の侵入を防いでいる。", "is-wrong", [
    sentence("器官の表面にあるのは線毛で、これが粘液とともに異物を外へ運ぶ役割を果たしています。", "Yang ada di permukaan saluran napas adalah silia, dan silia bersama lendir berperan membawa benda asing keluar."),
    sentence("絨毛は主に小腸などの消化器官の粘膜に存在し、栄養の吸収に関わるものです。", "Vili terutama terdapat pada mukosa organ pencernaan seperti usus halus dan berkaitan dengan penyerapan nutrisi.")
  ])}
  ${choice("Pilihan 3", "分泌物は、咽頭で吸収される。", "is-wrong", [
    sentence("分泌物は咽頭で吸収されるのではなく、通常は飲み込まれるか、咳などで体外に排出されます。", "Sekret tidak diserap di faring; biasanya ditelan atau dikeluarkan keluar tubuh melalui batuk dan sebagainya.")
  ])}
  ${choice("Pilihan 4", "痰は、咳（せき）や咳払（せきばら）いによって排出される。", "is-correct", [
    sentence("痰は気道にたまった分泌物や異物を、咳や痰払いの反射運動で排出させます。", "Dahak mengeluarkan sekret dan benda asing yang terkumpul di jalan napas melalui gerakan refleks batuk atau membersihkan tenggorokan."),
    sentence("咳反射は、呼吸器を清潔に保つ生体防御の1つです。", "Refleks batuk adalah salah satu pertahanan tubuh untuk menjaga saluran pernapasan tetap bersih.")
  ])}
  ${choice("Pilihan 5", "咳は、下垂体にある咳中枢（せきちゅうすう）によっておこる反射運動である。", "is-wrong", [
    sentence("咳の反射運動は延髄にある咳中枢で制限されています。", "Gerakan refleks batuk dikendalikan oleh pusat batuk yang berada di medulla oblongata."),
    sentence("下垂体はホルモンの分泌を行う内分泌器官で、咳の反射とは関係がありません。", "Kelenjar pituitari adalah organ endokrin yang mengeluarkan hormon dan tidak berkaitan dengan refleks batuk.")
  ])}
  ${section("Kesimpulan", [
    sentence("痰は、粘液と異物が混じったもので、咳払いによって排出されます。", "Dahak adalah campuran lendir dan benda asing, lalu dikeluarkan dengan membersihkan tenggorokan atau batuk."),
    sentence("粘液、線毛運動、咳払いの反射によって呼吸器を守っています。", "Sistem pernapasan dilindungi oleh lendir, gerakan silia, dan refleks batuk atau membersihkan tenggorokan.")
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
