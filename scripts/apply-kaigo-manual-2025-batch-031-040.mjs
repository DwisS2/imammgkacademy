import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html = "") {
  const marker = '<details class="kaigo-id-original">';
  const start = html.indexOf(marker);
  if (start === -1) return html;
  const summaryEnd = html.indexOf("</summary>", start);
  const end = html.lastIndexOf("</details>");
  if (summaryEnd === -1 || end === -1) return html;
  return html.slice(summaryEnd + "</summary>".length, end).trim();
}

function escapeHtml(value = "") {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `
  <section class="${className}">
    <p><strong>${escapeHtml(title)}</strong></p>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return `
  <section class="kaigo-id-choice ${status === "BENAR" ? "is-correct" : "is-wrong"}">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">${status}</span>
      <strong>Pilihan ${escapeHtml(label)}. ${escapeHtml(heading)}</strong>
    </div>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml || "");
  const correct = question.choices.find((item) => item.id === question.correctChoiceId);
  return `
<div class="kaigo-id-explanation kaigo-id-manual">
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> ${escapeHtml(question.correctChoiceId)}. ${escapeHtml(correct?.html || "")}</p>
  </section>

  ${bodyHtml}

  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2025-031": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「生後9か月から1歳ごろに、指をさして自分の関心や欲求を他者に伝えられるようになる。」です。", "Jawaban yang benar adalah \"sekitar usia 9 bulan sampai 1 tahun, anak mulai bisa menunjuk dengan jari untuk menyampaikan minat atau keinginannya kepada orang lain\"."],
  ["この行動は「共同注意」と呼ばれ、周囲の人と視線や関心を共有しようとする働きです。", "Perilaku ini disebut perhatian bersama, yaitu fungsi untuk mencoba berbagi arah pandang dan minat dengan orang sekitar."],
  ["これは、言葉の発達や社会性の基盤となる、大切な第一歩とされています。", "Ini dianggap langkah pertama yang penting sebagai dasar perkembangan bahasa dan sosialitas."],
  ["たとえば、「ほら、あれ見て！」と相手に何かを伝えようとする場面を思い浮かべると、共同注意のイメージがつかみやすくなりますよ。", "Misalnya, jika membayangkan anak ingin memberi tahu orang lain, \"lihat itu!\", gambaran perhatian bersama akan lebih mudah dipahami."],
])}
${choice("1", "1歳半から2歳ごろに、ハイハイをして移動できるようになる。", "SALAH", [
  ["ハイハイの時期は、一般的に 生後7〜10か月ごろとされています。", "Masa merangkak umumnya sekitar usia 7-10 bulan."],
  ["1歳半になる頃には、ほとんどの子どもがつかまり立ちを経て、自力で歩き始めている時期です。", "Pada usia sekitar 1,5 tahun, sebagian besar anak sudah melewati berdiri sambil berpegangan dan mulai berjalan sendiri."],
])}
${choice("2", "生後9か月から1歳ごろに、指をさして自分の関心や欲求を他者に伝えられるようになる。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["指さしは、視線の先にあるものを誰かと共有するための行動で、「ことばの土台」になる大切な力です。", "Menunjuk adalah perilaku untuk berbagi sesuatu yang ada di arah pandang dengan orang lain, dan merupakan kemampuan penting yang menjadi dasar bahasa."],
  ["この働きは、周囲とのやりとりを始める第一歩でもあり、社会性の芽生えを示す重要なサインといえます。", "Fungsi ini juga menjadi langkah pertama untuk mulai berinteraksi dengan sekitar, dan dapat disebut tanda penting munculnya sosialitas."],
  ["そのため、この時期に指さしが見られない場合は、発達の遅れが疑われることもあり、専門的な支援や評価が必要になることがあります。", "Karena itu, jika pada masa ini belum tampak perilaku menunjuk, keterlambatan perkembangan dapat dicurigai dan dukungan atau evaluasi profesional mungkin diperlukan."],
])}
${choice("3", "子どもが使う言葉が急に増える語彙爆発は、5歳を過ぎたころに生じる。", "SALAH", [
  ["語彙爆発とは、1歳半〜2歳ごろに見られる現象です。", "Ledakan kosakata adalah fenomena yang terlihat sekitar usia 1,5-2 tahun."],
  ["それまで数語しか話さなかった子どもが、急にさまざまな言葉を覚え始め、語彙の数が一気に増えていく時期を指します。", "Ini menunjuk pada masa ketika anak yang sebelumnya hanya berbicara beberapa kata tiba-tiba mulai mengingat berbagai kata, dan jumlah kosakatanya meningkat pesat."],
  ["この時期は、周囲の言葉をどんどん吸収する力が高まるタイミングでもあるため、たくさん話しかけたり、言葉のやりとりを楽しんだりする関わりがとても大切ですよ。", "Pada masa ini, kemampuan menyerap kata dari sekitar meningkat, sehingga sangat penting banyak mengajak bicara dan menikmati interaksi bahasa."],
])}
${choice("4", "人見知りの反応は、2歳を過ぎたころに生じる。", "SALAH", [
  ["人見知りは、生後6〜9か月ごろに見られることが多い反応です。", "Takut pada orang asing sering terlihat sekitar usia 6-9 bulan."],
  ["この時期になると、母親など身近な人とそれ以外の人の区別がつき始め、知らない人に対して不安や警戒心を示すようになります。", "Pada masa ini, anak mulai membedakan orang dekat seperti ibu dari orang lain, lalu menunjukkan rasa cemas atau waspada terhadap orang yang tidak dikenal."],
  ["人見知りは、他者を認識できるようになった証でもあり、発達の一過程として自然な反応です。", "Takut pada orang asing juga merupakan bukti anak mulai bisa mengenali orang lain, dan merupakan reaksi alami dalam proses perkembangan."],
  ["一見ネガティブに見えるかもしれませんが、愛着の形成が順調に進んでいるサインと理解しておくと安心ですね。", "Walaupun sekilas tampak negatif, akan lebih aman memahaminya sebagai tanda pembentukan kelekatan berjalan baik."],
])}
${choice("5", "イヤイヤをしてすぐに泣く行動は、第二反抗期に生じる。", "SALAH", [
  ["このような行動は、第一次反抗期（1歳半〜3歳ごろ）に見られる特徴です。", "Perilaku seperti ini adalah ciri yang terlihat pada masa pembangkangan pertama, sekitar usia 1,5-3 tahun."],
  ["「魔の2歳児」とも呼ばれ、自我が芽生え始めることで、何でも「イヤ！」と反応するなど、自己主張が強くなる時期にあたります。", "Masa ini juga disebut terrible twos, ketika ego mulai muncul dan anak menjadi lebih kuat menyatakan diri, misalnya merespons apa pun dengan tidak mau."],
  ["第二反抗期は思春期の頃なので、混同しないように注意してください。", "Masa pembangkangan kedua terjadi sekitar masa pubertas, jadi hati-hati jangan tertukar."],
])}
${section("Kesimpulan", [
  ["発達段階に応じた子どもの行動を、「時期」とセットで理解することが重要です。", "Penting memahami perilaku anak sesuai tahap perkembangan bersama dengan waktunya."],
  ["特に、指さし・語彙爆発・人見知り・反抗期といったキーワードは、試験でも繰り返し問われやすい重要なテーマです。", "Khususnya kata kunci seperti menunjuk, ledakan kosakata, takut orang asing, dan masa pembangkangan adalah tema penting yang mudah ditanyakan berulang dalam ujian."],
  ["それぞれの行動が、子どものどんな発達のサインなのか、どの時期に現れるのかをイメージしながら覚えることで、知識がしっかり定着しますよ。", "Dengan mengingat sambil membayangkan setiap perilaku merupakan tanda perkembangan apa dan muncul pada masa kapan, pengetahuan akan melekat dengan kuat."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-032": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「活動性が高まる。」です。", "Jawaban yang benar adalah aktivitas meningkat."],
  ["神経性無食欲症では、著しい体重減少があるにもかかわらず、過剰な運動や落ち着きのなさが目立つことがあります。", "Pada anoreksia nervosa, meskipun terjadi penurunan berat badan yang mencolok, olahraga berlebihan dan kegelisahan dapat tampak menonjol."],
  ["エネルギーが極端に不足していても、本人はじっとしていられずに動き回ってしまうため、周囲がその深刻さに気づきにくくなることも少なくありません。", "Walaupun energi sangat kurang, orang tersebut tidak bisa diam dan terus bergerak, sehingga orang sekitar sering sulit menyadari keseriusannya."],
  ["「痩せているのに元気そうは、安心」ではなく、むしろ危険な兆候である可能性もあるという視点を持っておくことが大切です。", "Penting memiliki sudut pandang bahwa tampak berenergi walau sangat kurus bukan berarti aman, tetapi bisa menjadi tanda berbahaya."],
  ["見た目に惑わされず、行動と栄養状態のギャップに注目しましょう。", "Jangan tertipu penampilan; perhatikan jarak antara perilaku dan kondisi gizi."],
])}
${choice("1", "活動性が高まる。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["神経性無食欲症では、極端にやせているにもかかわらず、活動量が多くなることがよく見られます。", "Pada anoreksia nervosa, walaupun sangat kurus, aktivitas yang banyak sering terlihat."],
  ["これは、「もっと痩せなければいけない」という思い込みや、体重増加への強い不安感から、カロリーを消費しようとする行動に過剰に執着している状態と理解できます。", "Ini dapat dipahami sebagai kondisi terlalu terikat pada tindakan membakar kalori karena keyakinan harus lebih kurus atau rasa cemas kuat terhadap kenaikan berat badan."],
  ["見た目の痩せ具合だけでなく、心理的な背景や行動の異常さにも注目することが、早期発見と支援のカギになりますよ。", "Tidak hanya tingkat kurus secara tampilan, memperhatikan latar psikologis dan keanehan perilaku menjadi kunci deteksi dini dan dukungan."],
])}
${choice("2", "学童期に最も生じやすい。", "SALAH", [
  ["発症は、思春期から青年期にかけて集中しているのが特徴です。", "Ciri penyakit ini adalah onset terkonsentrasi dari masa pubertas sampai masa dewasa muda."],
  ["小学生の時期に発症することはまれであり、特に10代の女性に多く見られることを押さえておくと安心です。", "Onset pada masa SD jarang, dan perlu dipahami bahwa penyakit ini khususnya banyak terlihat pada perempuan usia belasan."],
  ["思春期の心と体の変化に対する不安や葛藤が背景にあることが多いため、発症時期は10代前半〜後半に集中する」と覚えておくと、選択肢の判断にも役立ちますよ。", "Karena latarnya sering berupa kecemasan dan konflik terhadap perubahan tubuh dan jiwa pada masa pubertas, mengingat onset terkonsentrasi pada awal sampai akhir usia belasan akan membantu menilai pilihan."],
])}
${choice("3", "太ることへの恐怖はみられない。", "SALAH", [
  ["この病気の核心にあるのは、「太ることへの強い恐怖心」です。", "Inti penyakit ini adalah rasa takut yang kuat terhadap menjadi gemuk."],
  ["そのため、たとえ体重が正常範囲にあっても、本人は「自分は太っている」と感じてしまい、さらに食事制限や運動を続けてしまう傾向があります。", "Karena itu, walaupun berat badan berada dalam rentang normal, orang tersebut merasa dirinya gemuk dan cenderung terus membatasi makan atau berolahraga."],
  ["見た目や数値ではなく、本人の「ゆがんだ自己評価」が症状を悪化させる要因となることを理解しておくと、問題の本質がつかみやすくなりますよ。", "Jika memahami bahwa penilaian diri yang terdistorsi, bukan tampilan atau angka, menjadi faktor yang memperburuk gejala, inti masalah akan lebih mudah ditangkap."],
])}
${choice("4", "低体重の深刻さを理解している。", "SALAH", [
  ["神経性無食欲症の人は、自分の体重の危険性に気づいていなかったり、その深刻さを過小評価していることが多く見られます。", "Orang dengan anoreksia nervosa sering tidak menyadari bahaya berat badannya sendiri atau meremehkan keseriusannya."],
  ["このような状態は、「病識がない」と表現されることがあり、本人が病気だという自覚を持っていない点が、治療や支援を難しくする要因となります。", "Kondisi seperti ini dapat disebut tidak memiliki kesadaran sakit, dan tidak adanya kesadaran bahwa dirinya sakit menjadi faktor yang membuat pengobatan dan dukungan sulit."],
])}
${choice("5", "多くが男性である。", "SALAH", [
  ["神経性無食欲症は、圧倒的に女性に多く見られる疾患です。", "Anoreksia nervosa adalah penyakit yang jauh lebih banyak terlihat pada perempuan."],
  ["もちろん、男性にも一定数の発症はありますが、全体に占める割合はごくわずかであることを押さえておきましょう。", "Tentu laki-laki juga dapat mengalami penyakit ini dalam jumlah tertentu, tetapi proporsinya dalam keseluruhan sangat kecil."],
])}
${section("Kesimpulan", [
  ["神経性無食欲症を理解するうえで大切なのは、外見だけでは見えにくい心理的背景に目を向けることです。", "Untuk memahami anoreksia nervosa, yang penting adalah memperhatikan latar psikologis yang sulit terlihat dari penampilan saja."],
  ["「やせているのに、もっとやせたいと思い込む」「体力がないのに、じっとしていられずに動き続ける」など、本人の認識と実際の状態にギャップがあることが特徴です。", "Ciri penyakit ini adalah adanya jarak antara persepsi orang tersebut dan kondisi nyata, misalnya sudah kurus tetapi yakin harus lebih kurus, atau tidak punya tenaga tetapi tidak bisa diam dan terus bergerak."],
  ["試験では、「病識の欠如」「過剰な運動」「太ることへの恐怖」「体重や食事に対する執着」などのキーワードが出てきたときに、この疾患を思い浮かべられるかどうかが正答のカギになります。", "Dalam ujian, ketika muncul kata kunci seperti kurang kesadaran sakit, olahraga berlebihan, takut gemuk, dan keterikatan pada berat badan atau makanan, kemampuan membayangkan penyakit ini menjadi kunci jawaban."],
  ["実際の事例や子ども・若者とのかかわりの中で「こういう子、いたかもしれない」と具体的にイメージしながら覚えると、知識がぐっと定着しやすくなりますよ。", "Jika mengingat sambil membayangkan secara konkret dari contoh nyata atau hubungan dengan anak dan remaja, pengetahuan akan jauh lebih mudah melekat."],
  ["自信を持って選べるように、行動と心理のつながりを意識しながら学んでいきましょう。", "Belajarlah sambil menyadari hubungan perilaku dan psikologi agar bisa memilih dengan percaya diri."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-033": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「自己防衛（装甲）型」です。", "Jawaban yang benar adalah tipe pertahanan diri atau tipe berlapis baja."],
  ["ライチャード（Reichard, S.）の高齢者適応の5つのタイプは、高齢者が引退後の生活にどのように心理的に適応していくかを示した分類です。", "Lima tipe adaptasi lansia menurut Reichard adalah klasifikasi yang menunjukkan bagaimana lansia menyesuaikan diri secara psikologis terhadap kehidupan setelah pensiun."],
  ["なかでも「自己防衛（装甲）型」は、老いや引退という現実を受け入れようとせず、若さや社会的地位に強くこだわり続けるという特徴があります。", "Di antaranya, tipe pertahanan diri memiliki ciri tidak mau menerima kenyataan berupa penuaan atau pensiun, dan terus sangat melekat pada kemudaan serta status sosial."],
])}
${choice("1", "外罰（憤慨）型", "SALAH", [
  ["このタイプは、世の中や他者に対して怒りを向けやすく、「自分だけが不公平な目にあっている」と感じて、外に不満をぶつける傾向があります。", "Tipe ini mudah mengarahkan kemarahan kepada masyarakat atau orang lain, merasa hanya dirinya yang diperlakukan tidak adil, dan cenderung melampiaskan ketidakpuasan ke luar."],
  ["しかし、Aさんのように誰かを責める描写がなく、行動も前向きで適応的である場合は、このタイプには当てはまりません。", "Namun, jika seperti Aさん tidak ada gambaran menyalahkan seseorang dan tindakannya juga positif serta adaptif, tipe ini tidak sesuai."],
  ["「不満を外に出しているかどうか」「怒りや攻撃性の矛先が他者に向いているか」に注目すると、判断しやすくなりますよ。", "Jika memperhatikan apakah ketidakpuasan dikeluarkan ke luar dan apakah arah kemarahan atau agresivitas menuju orang lain, penilaian menjadi lebih mudah."],
])}
${choice("2", "内罰（自責）型", "SALAH", [
  ["このタイプは、老いや環境の変化を自分の責任と感じやすく、引きこもったり落ち込んだりする傾向があります。", "Tipe ini mudah merasa penuaan atau perubahan lingkungan sebagai tanggung jawab dirinya sendiri, dan cenderung menarik diri atau menjadi murung."],
  ["しかし、Aさんは積極的に身体を動かし、他者とのつながりも大切にしていることから、このタイプには当てはまりません。", "Namun, Aさん aktif menggerakkan tubuh dan menghargai hubungan dengan orang lain, sehingga tipe ini tidak sesuai."],
  ["「自己を責めて閉じこもるか」「行動が消極的かどうか」を見極めると、適切なタイプを判断しやすくなりますよ。", "Jika menilai apakah ia menyalahkan diri dan menutup diri, atau apakah tindakannya pasif, tipe yang tepat lebih mudah ditentukan."],
])}
${choice("3", "円熟（成熟）型", "SALAH", [
  ["このタイプは、老いを自然なこととして受け入れ、状況の変化にも柔軟に対応できる「理想的な適応」を示すタイプです。", "Tipe ini menunjukkan adaptasi ideal, yaitu menerima penuaan sebagai hal alami dan dapat merespons perubahan situasi secara fleksibel."],
  ["一方で、Aさんは老いに対して不安や抵抗感を持ち、筋力トレーニングによってそれに抗おうとする姿勢が見られるため、このタイプとは少し異なります。", "Sebaliknya, Aさん memiliki kecemasan dan resistensi terhadap penuaan, serta terlihat mencoba melawannya dengan latihan otot, sehingga agak berbeda dari tipe ini."],
  ["「円熟（成熟）型は、受容と適応の姿勢」、「自己防衛型は、否認と回避の傾向」という視点で整理すると、判断がしやすくなりますよ。", "Jika disusun dengan sudut pandang tipe matang berarti sikap menerima dan beradaptasi, sedangkan tipe pertahanan diri berarti kecenderungan menyangkal dan menghindar, penilaian menjadi lebih mudah."],
])}
${choice("4", "自己防衛（装甲）型", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["このタイプは、老いを受け入れず、若さや過去の社会的役割に強く執着する傾向があります。", "Tipe ini tidak menerima penuaan dan cenderung sangat melekat pada kemudaan serta peran sosial masa lalu."],
  ["Aさんの「役員としての意識の強さ」や「若さへのこだわり」、「敬老の日に対する抵抗感」などは、まさにこのタイプに典型的な特徴といえます。", "Kesadaran kuat Aさん sebagai pengurus, keterikatan pada kemudaan, dan resistensi terhadap Hari Lansia adalah ciri khas tipe ini."],
  ["「今の自分を受け入れず、過去の自分にとどまろうとする姿勢」が見られたときは、自己防衛（装甲）型を思い出すとよいですよ。", "Saat terlihat sikap tidak menerima diri saat ini dan ingin tetap berada pada diri masa lalu, ingatlah tipe pertahanan diri."],
])}
${choice("5", "ロッキングチェアー（安楽椅子）型", "SALAH", [
  ["このタイプは、老後をのんびりと静かに過ごすことを好み、全体的に活動意欲が低めなのが特徴です。", "Tipe ini menyukai masa tua yang santai dan tenang, serta cirinya adalah motivasi aktivitas secara umum rendah."],
  ["しかし、Aさんは筋力トレーニングを日課とし、積極的に体を動かしているため、このタイプには当てはまりません。", "Namun, Aさん menjadikan latihan otot sebagai rutinitas harian dan aktif menggerakkan tubuh, sehingga tipe ini tidak sesuai."],
  ["「行動量が多く、積極的な生活スタイルかどうか」に注目すると、選択肢の判断がしやすくなりますよ。", "Jika memperhatikan apakah jumlah aktivitas banyak dan gaya hidupnya aktif, pilihan lebih mudah dinilai."],
])}
${section("Kesimpulan", [
  ["自己防衛（装甲）型＝老いへの抵抗・若さの維持というキーワードは、必ず押さえておきましょう。", "Tipe pertahanan diri sama dengan kata kunci resistensi terhadap penuaan dan mempertahankan kemudaan; ini wajib dipahami."],
  ["試験では、人物の行動や言動をもとに、その心理的適応タイプを問われる形式が多く見られます。", "Dalam ujian, sering terlihat bentuk soal yang menanyakan tipe adaptasi psikologis berdasarkan perilaku dan ucapan seseorang."],
  ["そのため、表面的な行動だけでなく、「その背景にある心理」を読み取る力が求められます。", "Karena itu, diperlukan kemampuan membaca psikologi di baliknya, bukan hanya perilaku permukaan."],
  ["それぞれのタイプを、実際の人物像や日常の場面と結びつけてイメージすることで、記憶に残りやすくなりますよ。", "Dengan menghubungkan tiap tipe dengan sosok orang nyata atau situasi sehari-hari, ingatan akan lebih mudah tersisa."],
  ["「どんな気持ちでその行動をとっているのか？」という視点を持つことが、正答への近道です。", "Memiliki sudut pandang perasaan apa yang mendorong tindakan itu adalah jalan dekat menuju jawaban benar."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-034": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「過去に得た知識を活用して問題を解決する能力である」です。", "Jawaban yang benar adalah kemampuan memecahkan masalah dengan memanfaatkan pengetahuan yang diperoleh di masa lalu."],
  ["結晶性知能とは、これまでの学習や経験を通じて蓄えられた知識や語彙力、判断力などを活用して問題を解決する力のことです。", "Kecerdasan terkristalisasi adalah kemampuan memecahkan masalah dengan menggunakan pengetahuan, kosakata, dan kemampuan menilai yang telah disimpan melalui pembelajaran dan pengalaman sebelumnya."],
  ["この力は、加齢の影響を受けにくく、年齢を重ねても比較的保たれやすいという特徴があります。", "Kemampuan ini memiliki ciri sulit dipengaruhi penuaan dan relatif mudah tetap terjaga walaupun usia bertambah."],
  ["たとえば、高齢者が豊富な経験をもとに冷静な判断をする場面を思い浮かべると、結晶性知能のイメージがつかみやすいかもしれませんね。", "Misalnya, jika membayangkan lansia membuat penilaian tenang berdasarkan pengalaman yang kaya, gambaran kecerdasan terkristalisasi mungkin lebih mudah ditangkap."],
])}
${choice("1", "感覚や運動に基づく知能である。", "SALAH", [
  ["この記述は、知能というよりも感覚運動機能に関する説明であり、結晶性知能とは関係がありません。", "Pernyataan ini lebih merupakan penjelasan tentang fungsi sensorimotor daripada kecerdasan, dan tidak berhubungan dengan kecerdasan terkristalisasi."],
  ["結晶性知能は、知識や経験を活かして判断・理解する力を指すため、身体的な動きや反応速度といった側面は含まれません。", "Kecerdasan terkristalisasi menunjuk pada kemampuan menilai dan memahami dengan memanfaatkan pengetahuan serta pengalaman, sehingga tidak mencakup gerakan fisik atau kecepatan reaksi."],
  ["「頭で考える力」か「体で動く力」かを切り分けて判断すると、混乱を避けやすくなりますよ。", "Jika memisahkan apakah ini kekuatan berpikir dengan kepala atau kekuatan bergerak dengan tubuh, kebingungan lebih mudah dihindari."],
])}
${choice("2", "過去に得た知識を活用して問題を解決する能力である。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["この説明は、まさに結晶性知能の定義にあたります。", "Penjelasan ini tepat sesuai definisi kecerdasan terkristalisasi."],
  ["語彙力や一般常識、人生経験からくる判断力や理解力など、過去の学習や経験を活かす力が結晶性知能の中心的な要素です。", "Kemampuan memanfaatkan pembelajaran dan pengalaman masa lalu, seperti kosakata, pengetahuan umum, daya penilaian, dan pemahaman dari pengalaman hidup, adalah unsur pusat kecerdasan terkristalisasi."],
  ["「年齢を重ねても保たれやすい知的能力＝結晶性知能」と覚えておくと、選択肢の判断がスムーズになりますよ。", "Jika mengingat kemampuan intelektual yang mudah tetap terjaga walau usia bertambah sama dengan kecerdasan terkristalisasi, pilihan lebih mudah dinilai."],
])}
${choice("3", "40～50歳で急激に低下する。", "SALAH", [
  ["急激に低下するのは、柔軟な思考力や処理速度といった流動性知能の方です。", "Yang menurun tajam adalah kecerdasan cair, seperti kemampuan berpikir fleksibel dan kecepatan memproses."],
  ["一方、結晶性知能は過去の学習や経験に基づく知識や判断力であり、加齢によっても比較的保たれやすいという特徴があります。", "Sebaliknya, kecerdasan terkristalisasi adalah pengetahuan dan daya penilaian berdasarkan pembelajaran serta pengalaman masa lalu, dan cirinya relatif mudah terjaga walaupun menua."],
])}
${choice("4", "知識や文化の影響よりも、生理的な老化の影響を受けやすい。", "SALAH", [
  ["結晶性知能は、知識や文化的背景、そして豊富な経験に支えられた知的能力です。", "Kecerdasan terkristalisasi adalah kemampuan intelektual yang ditopang oleh pengetahuan, latar budaya, dan pengalaman yang kaya."],
  ["そのため、加齢による影響を比較的受けにくく、年齢を重ねても安定して保たれる傾向があります。", "Karena itu, pengaruh penuaan relatif kecil dan kemampuan ini cenderung tetap stabil walau usia bertambah."],
])}
${choice("5", "その場で新しい問題を解決する能力である。", "SALAH", [
  ["これは流動性知能の説明です。", "Ini adalah penjelasan tentang kecerdasan cair."],
  ["結晶性知能とは別物なので、混同しないようにしてくださいね。", "Ini berbeda dari kecerdasan terkristalisasi, jadi jangan sampai tertukar."],
])}
${section("Kesimpulan", [
  ["結晶性知能と流動性知能の違いを理解しておくことは、とても大切です。", "Memahami perbedaan kecerdasan terkristalisasi dan kecerdasan cair sangat penting."],
  ["覚え方のポイントは、次のように整理するとわかりやすくなります。", "Poin cara mengingatnya akan lebih mudah jika disusun sebagai berikut."],
  ["「結晶性：知識や経験に基づく力・加齢に強い」", "Terkristalisasi: kekuatan berdasarkan pengetahuan dan pengalaman, kuat terhadap penuaan."],
  ["「流動性：柔軟な思考や処理力・加齢で低下しやすい」", "Cair: pemikiran fleksibel dan kemampuan memproses, mudah menurun karena penuaan."],
  ["知識に関する問題は、実生活の具体的な場面と結びつけて学ぶと理解が深まります。", "Soal tentang pengetahuan akan lebih dipahami jika dipelajari dengan menghubungkannya ke situasi konkret dalam kehidupan nyata."],
  ["たとえば、", "Misalnya:"],
  ["・ベテランの職人が経験から的確な判断をする → 結晶性知能", "Pengrajin veteran membuat keputusan tepat berdasarkan pengalaman: kecerdasan terkristalisasi."],
  ["・新しい道を一瞬で判断してルートを選ぶ → 流動性知能", "Menilai jalan baru seketika dan memilih rute: kecerdasan cair."],
  ["このように、「誰が」「どんなときに」その力を発揮しているのかをイメージしながら覚えることが、知識を確実に定着させるコツですよ。", "Dengan mengingat sambil membayangkan siapa menggunakan kemampuan itu dan dalam situasi apa, pengetahuan akan melekat lebih pasti."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-035": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「暗順応の時間が延長する。」です。", "Jawaban yang benar adalah waktu adaptasi gelap menjadi lebih panjang."],
  ["高齢になると、感覚機能は徐々に衰えていきます。", "Ketika menjadi lansia, fungsi indera secara bertahap menurun."],
  ["視覚の変化としてよく知られているのが、暗い場所に目が慣れるまでの時間が長くなる現象です。", "Perubahan penglihatan yang dikenal luas adalah fenomena waktu yang dibutuhkan mata untuk terbiasa di tempat gelap menjadi lebih lama."],
  ["これを「暗順応の延長」と呼びます。", "Ini disebut perpanjangan adaptasi gelap."],
  ["暗い場所での移動や環境の変化に対応しにくくなるため、高齢者の転倒リスクなどにもつながる重要な視覚変化として押さえておきましょう。", "Karena lansia menjadi sulit menyesuaikan diri saat bergerak di tempat gelap atau menghadapi perubahan lingkungan, pahami ini sebagai perubahan penglihatan penting yang berhubungan dengan risiko jatuh."],
])}
${choice("1", "皮膚感覚が敏感になる。", "SALAH", [
  ["加齢に伴って皮膚の神経受容器が減少するため、触覚・痛み・温度などの感覚は徐々に鈍くなる傾向があります。", "Seiring penuaan, reseptor saraf pada kulit berkurang, sehingga sensasi seperti sentuhan, nyeri, dan suhu cenderung perlahan menjadi tumpul."],
  ["その結果、軽い火傷や擦り傷などの異変にも気づきにくくなる場合があるため、介護や医療の現場では細かな観察が求められます。", "Akibatnya, perubahan seperti luka bakar ringan atau lecet bisa sulit disadari, sehingga observasi detail diperlukan di lapangan kaigo dan medis."],
])}
${choice("2", "高音域の聴力が高まる。", "SALAH", [
  ["高齢者では、まず高い音から聞こえにくくなるのが一般的です。", "Pada lansia, umumnya suara bernada tinggi menjadi sulit terdengar lebih dulu."],
  ["このような聴力の変化は「加齢性難聴」と呼ばれ、特に子どもの声や電子音など、周波数の高い音が聞き取りづらくなる傾向があります。", "Perubahan pendengaran seperti ini disebut gangguan pendengaran karena penuaan, dan suara berfrekuensi tinggi seperti suara anak atau bunyi elektronik cenderung sulit didengar."],
])}
${choice("3", "暗順応の時間が延長する。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["加齢によって網膜の感受性が低下すると、明るい場所から暗い場所に移った際に、目が慣れるまでの時間が長くなる傾向があります。", "Jika sensitivitas retina menurun karena penuaan, saat berpindah dari tempat terang ke tempat gelap, waktu sampai mata terbiasa cenderung lebih lama."],
  ["このような変化は「暗順応の延長」と呼ばれ、夜間の転倒リスクとも深く関係しているため、介護現場でも注意が必要なポイントです。", "Perubahan seperti ini disebut perpanjangan adaptasi gelap dan sangat berkaitan dengan risiko jatuh pada malam hari, sehingga perlu diperhatikan di lapangan kaigo."],
  ["視覚の変化は見落とされがちですが、転倒・不安・自立支援に大きく影響するため、早期に気づいて環境を整えることが大切ですよ。", "Perubahan penglihatan mudah terlewat, tetapi sangat memengaruhi jatuh, kecemasan, dan dukungan kemandirian, sehingga penting menyadarinya sejak awal dan menata lingkungan."],
])}
${choice("4", "味覚が敏感になる。", "SALAH", [
  ["加齢に伴って、味を感じる細胞である「味蕾（みらい）」の数は徐々に減少していきます。", "Seiring penuaan, jumlah taste buds, yaitu sel yang merasakan rasa, perlahan berkurang."],
  ["その結果、特に塩味や苦味が感じにくくなる傾向があり、味付けの濃い食事を好むようになることもあります。", "Akibatnya, khususnya rasa asin dan pahit cenderung sulit dirasakan, dan orang bisa menjadi lebih menyukai makanan berbumbu kuat."],
])}
${choice("5", "嗅覚が敏感になる。", "SALAH", [
  ["年齢を重ねると、嗅覚も徐々に鈍くなっていきます。", "Ketika usia bertambah, penciuman juga perlahan menjadi tumpul."],
  ["匂いに気づきにくくなることで、食欲の低下につながったり、ガス漏れなどの危険を察知しにくくなったりする場合もあるため注意が必要です。", "Karena sulit menyadari bau, hal ini bisa berhubungan dengan penurunan nafsu makan atau sulit menyadari bahaya seperti kebocoran gas, sehingga perlu perhatian."],
])}
${section("Kesimpulan", [
  ["加齢にともなって、感覚機能は基本的にすべて「低下する方向」に変化していきます。", "Seiring penuaan, fungsi indera pada dasarnya berubah ke arah menurun."],
  ["そのため、「敏感になる」「高くなる」といった表現が出てきたときは、一度立ち止まって本当にそうかどうかを考えてみることが大切です。", "Karena itu, ketika muncul ungkapan menjadi lebih sensitif atau meningkat, penting berhenti sejenak dan memikirkan apakah benar demikian."],
  ["特に視覚や聴覚の変化は、転倒や会話の困難など、日常生活に直結するため、介護職としても正しい理解が欠かせません。", "Khususnya perubahan penglihatan dan pendengaran langsung berkaitan dengan kehidupan sehari-hari seperti jatuh dan kesulitan bercakap-cakap, sehingga pemahaman benar sangat diperlukan bagi tenaga kaigo."],
  ["迷ったときは、「高齢者が実際に困ることって何だろう？」と日常の場面を思い浮かべながら選択肢を読むことで、自然と正答に近づけますよ。", "Saat ragu, bacalah pilihan sambil membayangkan situasi sehari-hari dan bertanya apa yang sebenarnya menyulitkan lansia; dengan begitu kita lebih dekat ke jawaban benar."],
  ["実生活とのつながりを意識して学ぶことが、知識の定着と応用力につながります。", "Belajar sambil menyadari hubungan dengan kehidupan nyata akan menguatkan ingatan dan kemampuan menerapkan pengetahuan."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-036": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「Bさんには、住み慣れた環境や仲間を喪失することへの不安がみられる。」です。", "Jawaban yang benar adalah \"pada Bさん terlihat kecemasan kehilangan lingkungan dan teman yang sudah akrab\"."],
  ["高齢期には、長年暮らしてきた地域や生活スタイルに対して、強い愛着が育まれていることがよくあります。", "Pada masa lansia, sering terbentuk keterikatan kuat terhadap daerah dan gaya hidup yang telah dijalani selama bertahun-tahun."],
  ["そのため、急な環境の変化は、不安や孤独感を引き起こす要因にもなりやすく、支援する側の丁寧な配慮が求められます。", "Karena itu, perubahan lingkungan yang mendadak mudah menjadi faktor penyebab kecemasan dan rasa kesepian, sehingga pihak yang membantu perlu memberi perhatian dengan hati-hati."],
  ["こうした問題に向き合う際は、本人の言葉や表情の裏にある「心の声」を読み取り、どのような思いや価値観を大切にして生活しているのかを想像することがとても大切です。", "Saat menghadapi masalah seperti ini, sangat penting membaca suara hati di balik ucapan dan ekspresi orang tersebut, lalu membayangkan perasaan dan nilai apa yang ia anggap penting dalam hidupnya."],
  ["「環境の変化にどう感じているか？」「その人らしさとは何か？」を意識することで、より深い理解と適切な関わりができるようになりますよ。", "Dengan menyadari bagaimana ia merasakan perubahan lingkungan dan apa yang menjadi dirinya, kita bisa memahami lebih dalam dan berinteraksi dengan lebih tepat."],
])}
${choice("1", "Bさんには、老性自覚はみられない。", "SALAH", [
  ["「白髪が増えた」「年をとったと感じている」といった発言から、本人が自身の変化を意識していることがわかります。", "Dari ucapan seperti rambut putih bertambah dan merasa sudah tua, dapat diketahui bahwa orang tersebut menyadari perubahan dirinya."],
  ["これは、自分が老いてきたことを自覚する「老性自覚」があると判断できるポイントです。", "Ini adalah poin untuk menilai adanya kesadaran lansia, yaitu menyadari bahwa dirinya menua."],
  ["老性自覚とは、「自分が年をとった」と感じる内面的な認識のこと。", "Kesadaran lansia berarti pengenalan batin bahwa diri sendiri sudah menua."],
  ["外見や体の変化への気づきが語られているときは、この概念を思い浮かべてみましょう。", "Ketika disebutkan kesadaran terhadap perubahan penampilan atau tubuh, bayangkan konsep ini."],
])}
${choice("2", "Bさんには、友人との死別による悲嘆がみられる。", "SALAH", [
  ["友人との死別という出来事はありましたが、それによって強い感情的な動揺や落ち込み（悲嘆）が生じている様子は描かれていません。", "Memang ada peristiwa berpisah karena kematian teman, tetapi tidak digambarkan adanya guncangan emosional kuat atau kemurungan akibat hal itu."],
  ["あくまで死別という事実が述べられているだけで、深い悲しみや心の痛みによる反応は読み取れないため、「悲嘆」に該当するとは言いがたい状況です。", "Yang disebutkan hanya fakta kematian, dan tidak dapat dibaca reaksi berupa kesedihan mendalam atau sakit hati, sehingga sulit disebut grief."],
  ["「喪失体験がある＝悲嘆」とは限らず、感情面の反応が伴っているかどうかが判断のカギになりますよ。", "Pengalaman kehilangan tidak selalu sama dengan grief; kuncinya adalah apakah disertai reaksi emosional."],
])}
${choice("3", "Bさんは、今、住んでいる環境や生活に適応できていない。", "SALAH", [
  ["地域での人間関係も良好で、ダンスサークルにも積極的に参加し、「今の暮らしに満足している」と明言していることからも、非常に前向きで充実した生活を送っていることがわかります。", "Hubungan sosial di daerahnya baik, ia aktif ikut klub dansa, dan jelas mengatakan puas dengan kehidupannya sekarang, sehingga dapat diketahui bahwa ia menjalani hidup yang sangat positif dan penuh."],
  ["これは、単に高齢期に適応しているというレベルを超え、生活そのものを楽しみ、自立した姿勢を保っている状態といえるでしょう。", "Ini dapat disebut kondisi yang melampaui sekadar beradaptasi pada masa lansia; ia menikmati kehidupan itu sendiri dan mempertahankan sikap mandiri."],
])}
${choice("4", "Bさんには、エイジズム（ageism）の考え方がみられる。", "SALAH", [
  ["エイジズムとは、「高齢者だからこうだろう」といった年齢に基づく偏見や差別的な考え方を指します。", "Ageism berarti prasangka atau cara berpikir diskriminatif berdasarkan usia, seperti menganggap seseorang pasti begini karena ia lansia."],
  ["この考え方を示しているのは、Bさん本人ではなく、「あと数年で認知症になるかもしれない」と発言した息子の方です。", "Yang menunjukkan cara berpikir ini bukan Bさん sendiri, tetapi anaknya yang mengatakan mungkin dalam beberapa tahun akan menjadi demensia."],
  ["この発言には、高齢者に対して一括りにした否定的な見方が含まれており、まさにエイジズム的な態度といえます。", "Ucapan ini mengandung pandangan negatif yang menyamaratakan lansia, sehingga dapat disebut sikap ageism."],
  ["「年齢＝能力の低下」と決めつけるような表現には要注意です。", "Hati-hati dengan ungkapan yang memastikan bahwa usia sama dengan penurunan kemampuan."],
  ["エイジズムは、相手の年齢ではなく個人としての姿を見る視点の欠如から生まれるものです。", "Ageism lahir dari kurangnya sudut pandang melihat seseorang sebagai individu, bukan hanya dari usianya."],
])}
${choice("5", "Bさんには、住み慣れた環境や仲間を喪失することへの不安がみられる。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["「東京には誰もいない」「ここが一番いい」という言葉からは、地域とのつながりや今の生活環境を大切に思う気持ちがにじみ出ています。", "Dari kata-kata seperti tidak ada siapa-siapa di Tokyo dan di sini yang paling baik, terlihat perasaan bahwa ia menghargai hubungan dengan daerahnya dan lingkungan hidupnya saat ini."],
  ["高齢者にとって、長年慣れ親しんだ場所で暮らし続けることは、精神的な安定や安心感につながる大切な要素です。", "Bagi lansia, terus tinggal di tempat yang sudah akrab selama bertahun-tahun adalah unsur penting yang berhubungan dengan stabilitas mental dan rasa aman."],
  ["生活の質を支えるのは、「どこで、誰と、どう暮らすか」。", "Yang menopang kualitas hidup adalah di mana, dengan siapa, dan bagaimana seseorang hidup."],
  ["環境の変化が不安や孤独につながることもあるという視点を忘れずに、本人の気持ちに寄り添う姿勢が求められますよ。", "Dibutuhkan sikap mendampingi perasaan orang tersebut tanpa melupakan sudut pandang bahwa perubahan lingkungan dapat berhubungan dengan kecemasan dan kesepian."],
])}
${section("Kesimpulan", [
  ["この問題で問われているのは、「本人の気持ちを尊重する姿勢」です。", "Yang ditanyakan dalam soal ini adalah sikap menghormati perasaan orangnya sendiri."],
  ["高齢者にとっては、身体的な変化だけでなく、心理的な適応や人間関係の維持といった側面も、生活の質（QOL）に大きく関わる重要な要素となります。", "Bagi lansia, bukan hanya perubahan fisik, tetapi juga adaptasi psikologis dan pemeliharaan hubungan manusia menjadi unsur penting yang sangat berkaitan dengan kualitas hidup."],
  ["問題文の中には、必ずヒントとなる言葉や描写が含まれています。", "Dalam teks soal, pasti ada kata atau gambaran yang menjadi petunjuk."],
  ["その背景にある感情や価値観に目を向けることが、選択肢を見極めるカギになります。", "Memperhatikan emosi dan nilai di baliknya menjadi kunci untuk membedakan pilihan."],
  ["本人の発言や行動から「本当は何を大切にしているのか」を読み取る力は、試験だけでなく日々の支援現場でも必ず役立ちますよ。", "Kemampuan membaca dari ucapan dan tindakan orang tersebut tentang apa yang sebenarnya ia anggap penting pasti berguna, bukan hanya dalam ujian tetapi juga di lapangan dukungan sehari-hari."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-037": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「難聴があるので、補聴器をつけてパソコン教室に通い始めた。」です。", "Jawaban yang benar adalah karena ada gangguan pendengaran, ia memakai alat bantu dengar dan mulai mengikuti kelas komputer."],
  ["サクセスフル・エイジング（successful aging）とは、単に長生きすることを意味するわけではありません。", "Successful aging bukan sekadar berarti hidup panjang."],
  ["心身の健康を保ちながら、社会とのつながりや役割を持ち続け、自分らしく充実した日々を送ることが重視されます。", "Yang ditekankan adalah menjaga kesehatan fisik dan mental, tetap memiliki hubungan serta peran dalam masyarakat, dan menjalani hari-hari yang penuh dengan cara sendiri."],
  ["そのためには、加齢による身体機能の変化を受け入れながらも、前向きに行動しようとする姿勢がとても大切です。", "Untuk itu, sangat penting memiliki sikap menerima perubahan fungsi tubuh karena penuaan sambil tetap mencoba bertindak positif."],
  ["「健康・つながり・自己実現」がそろってこそ、サクセスフル・エイジングです。", "Successful aging terwujud ketika kesehatan, hubungan, dan realisasi diri hadir bersama."],
  ["年齢を重ねても自分らしく生きる姿勢が、その本質です。選択肢ではこの視点を忘れずに読み取りましょう。", "Intinya adalah sikap tetap hidup sebagai diri sendiri walaupun usia bertambah; bacalah pilihan tanpa melupakan sudut pandang ini."],
])}
${choice("1", "長生きすることが、最大の目的である。", "SALAH", [
  ["サクセスフル・エイジングでは、寿命の長さそのものよりも「生活の質（QOL）」が重視されます。", "Dalam successful aging, kualitas hidup lebih ditekankan daripada panjang usia itu sendiri."],
  ["なかでも、自分の生き方に対する満足感や、社会とのつながりを持ち続けることが重要な評価軸となります。", "Di antaranya, rasa puas terhadap cara hidup sendiri dan terus memiliki hubungan dengan masyarakat menjadi poros penilaian penting."],
  ["「どれだけ生きるか」ではなく、「どう生きるか」に焦点を当てているのが、サクセスフル・エイジングの考え方です。", "Cara berpikir successful aging berfokus bukan pada seberapa lama hidup, tetapi bagaimana hidup."],
  ["選択肢を判断する際も、量ではなく質に注目する視点を忘れずに。", "Saat menilai pilihan, jangan lupa sudut pandang memperhatikan kualitas, bukan kuantitas."],
])}
${choice("2", "一人暮らしで、周囲の人と交流をしないようにしている。", "SALAH", [
  ["孤立した生活は、高齢者にとって心身の機能低下を招く大きなリスクとなります。", "Hidup terisolasi menjadi risiko besar yang mengundang penurunan fungsi fisik dan mental bagi lansia."],
  ["特に高齢期には、人とのつながりを保つことが心の安定や意欲の維持につながり、精神的な健康を支える大切な要素になります。", "Khususnya pada masa lansia, menjaga hubungan dengan orang lain berhubungan dengan kestabilan hati dan pemeliharaan motivasi, serta menjadi unsur penting yang menopang kesehatan mental."],
])}
${choice("3", "膝に痛みがあるので、一日中ベッド上で過ごすようにしている。", "SALAH", [
  ["身体の不調を理由に過度に活動を制限してしまうと、生活の自立度が低下しやすくなります。", "Jika aktivitas terlalu dibatasi karena kondisi tubuh yang tidak baik, tingkat kemandirian hidup mudah menurun."],
  ["そのため、痛みの程度に応じて、無理のない範囲で体を動かし続けることが大切です。", "Karena itu, penting tetap menggerakkan tubuh dalam batas yang tidak memaksa sesuai tingkat nyeri."],
])}
${choice("4", "難聴があるので、補聴器をつけてパソコン教室に通い始めた。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["身体機能の衰えに対して、工夫や道具を使って上手に補いながら、新しいことに挑戦しようとする姿勢は、まさにサクセスフル・エイジングの実践例といえます。", "Sikap menggunakan cara dan alat untuk menutupi penurunan fungsi tubuh dengan baik sambil mencoba hal baru dapat disebut contoh praktik successful aging."],
  ["「できないこと」にとらわれるのではなく、「どうすればできるか」を考えて行動することが、自分らしく前向きに生きる力につながります。", "Tidak terpaku pada hal yang tidak bisa dilakukan, tetapi berpikir bagaimana agar bisa dilakukan lalu bertindak, berhubungan dengan kekuatan hidup positif sebagai diri sendiri."],
])}
${choice("5", "歌を上手に歌えなくなったので、カラオケに誘われても行かないようにしている。", "SALAH", [
  ["できなくなったことばかりに目を向けて行動を控えるのではなく、今できる楽しみをどう維持するかを考える姿勢が大切です。", "Yang penting bukan menahan tindakan karena hanya melihat hal yang sudah tidak bisa dilakukan, tetapi sikap memikirkan cara mempertahankan kesenangan yang masih bisa dilakukan sekarang."],
  ["そのためには、工夫やサポートを取り入れながら、意欲や喜びを感じられる活動を続けていくことが求められます。", "Untuk itu, diperlukan terus melakukan aktivitas yang memberi motivasi dan kegembiraan sambil memakai penyesuaian dan dukungan."],
])}
${section("Kesimpulan", [
  ["サクセスフル・エイジングとは、加齢による変化を前向きに受け止めながら、生活の質（QOL）を保ち続けようとする姿勢を重視する考え方です。", "Successful aging adalah cara berpikir yang menekankan sikap menerima perubahan karena penuaan secara positif sambil terus menjaga kualitas hidup."],
  ["たとえ身体機能に衰えがあっても、補助具や支援を活用しながら、新たな活動に挑戦する姿勢がその象徴とされています。", "Walaupun ada penurunan fungsi tubuh, sikap memanfaatkan alat bantu atau dukungan sambil mencoba aktivitas baru dianggap sebagai simbolnya."],
  ["受験対策では、こうした抽象的な定義を具体的な行動例と結びつけて理解することが、得点力アップにつながります。", "Dalam persiapan ujian, memahami definisi abstrak seperti ini dengan menghubungkannya pada contoh perilaku konkret akan meningkatkan kemampuan mendapatkan skor."],
  ["高齢者支援では「できないこと」ではなく「できること」に目を向けることが大切です。", "Dalam dukungan lansia, penting memperhatikan hal yang masih bisa dilakukan, bukan hal yang tidak bisa dilakukan."],
  ["選択肢を読むときは、本人の意欲、社会参加、前向きな姿勢が保たれているかどうかに注目してみましょう。", "Saat membaca pilihan, perhatikan apakah motivasi orang tersebut, partisipasi sosial, dan sikap positif tetap terjaga."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-038": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「骨粗鬆症（osteoporosis）」です。", "Jawaban yang benar adalah osteoporosis."],
  ["老年症候群とは、加齢に伴って起こりやすい複数の健康問題が、同時にまたは連続して生じる状態を指します。", "Sindrom geriatri berarti kondisi ketika beberapa masalah kesehatan yang mudah terjadi karena penuaan muncul bersamaan atau berurutan."],
  ["代表的なものには、転倒や骨折、認知症、尿失禁、うつ、フレイル（虚弱）などが挙げられます。", "Contoh khasnya adalah jatuh, patah tulang, demensia, inkontinensia urine, depresi, dan frailty atau kelemahan."],
  ["これらは身体機能や生活の自立度を大きく左右する要因であり、介護や医療の現場では、「ちょっとした変化」に早く気づくことがとても重要です。", "Hal-hal ini sangat memengaruhi fungsi tubuh dan tingkat kemandirian hidup, sehingga di lapangan kaigo dan medis sangat penting cepat menyadari perubahan kecil."],
])}
${choice("1", "高血圧症（hypertension）", "SALAH", [
  ["高齢者によく見られる生活習慣病ではありますが、老年症候群の中心的な要因とはされていません。", "Hipertensi memang penyakit gaya hidup yang sering terlihat pada lansia, tetapi tidak dianggap faktor pusat sindrom geriatri."],
  ["たとえば、高血圧や脂質異常症などは加齢とともに増える傾向にありますが、すぐに生活機能の低下につながるわけではないため、老年症候群としては扱われにくいのです。", "Misalnya hipertensi dan dislipidemia cenderung meningkat seiring penuaan, tetapi tidak langsung menyebabkan penurunan fungsi hidup, sehingga sulit diperlakukan sebagai sindrom geriatri."],
  ["また、これらの病気は症状が自覚しにくいことも多く、気づかないうちに進行していることもあります。", "Selain itu, penyakit seperti ini sering sulit disadari gejalanya dan dapat berkembang tanpa diketahui."],
])}
${choice("2", "糖尿病（diabetes mellitus）", "SALAH", [
  ["糖尿病は、血糖値の管理が必要な慢性疾患ですが、老年症候群の中核とは位置づけられていません。", "Diabetes adalah penyakit kronis yang memerlukan pengelolaan gula darah, tetapi tidak ditempatkan sebagai inti sindrom geriatri."],
  ["たしかに、高齢者にとって糖尿病は身近な疾患であり、視力障害や腎機能低下、神経障害などの合併症を引き起こすことで、結果的にADL（日常生活動作）の低下に影響を及ぼすことがあります。", "Memang bagi lansia diabetes adalah penyakit yang dekat, dan dengan menimbulkan komplikasi seperti gangguan penglihatan, penurunan fungsi ginjal, dan gangguan saraf, akhirnya dapat memengaruhi penurunan ADL."],
  ["ただ、老年症候群とは「加齢に伴う複数の機能低下が重なり合う状態」であり、糖尿病自体はそれに直接含まれる疾患ではない点を押さえておきましょう。", "Namun, sindrom geriatri adalah kondisi tumpang tindih beberapa penurunan fungsi akibat penuaan, dan diabetes itu sendiri tidak langsung termasuk di dalamnya."],
])}
${choice("3", "骨粗鬆症（こつそしょうしょう）（osteoporosis）", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["加齢によって骨密度が低下し、転倒や骨折のリスクが高まる代表的な疾患です。", "Ini adalah penyakit khas ketika kepadatan tulang menurun karena penuaan dan risiko jatuh serta patah tulang meningkat."],
  ["この病気は、「老年症候群」の中核的な問題のひとつとして位置づけられており、日常生活の自立を脅かす重大な要因となります。", "Penyakit ini ditempatkan sebagai salah satu masalah inti sindrom geriatri dan menjadi faktor serius yang mengancam kemandirian kehidupan sehari-hari."],
  ["とくに高齢者では、ちょっとした転倒が寝たきりにつながることも少なくありません。", "Khususnya pada lansia, jatuh kecil pun tidak jarang berujung pada kondisi bedridden."],
  ["だからこそ、早期からの予防や対策が重要ですよ。", "Karena itu, pencegahan dan tindakan sejak dini sangat penting."],
])}
${choice("4", "心筋梗塞（myocardial infarction）", "SALAH", [
  ["命に関わる急性疾患ではありますが、「慢性的に生活機能が低下する」タイプの問題ではありません。", "Infark miokard memang penyakit akut yang berhubungan dengan nyawa, tetapi bukan jenis masalah ketika fungsi hidup menurun secara kronis."],
  ["一時的な対応や治療が必要になることはあっても、加齢とともにじわじわと進行し、生活全体に影響を及ぼす「老年症候群」とは性質が異なります。", "Walaupun perlu respons atau pengobatan sementara, sifatnya berbeda dari sindrom geriatri yang berkembang perlahan bersama penuaan dan memengaruhi seluruh kehidupan."],
  ["選択肢に迷ったときは、「長期的に生活機能へ影響するかどうか」を見極める視点を持つと、判断しやすくなりますよ。", "Saat bingung memilih, akan lebih mudah menilai jika memiliki sudut pandang apakah hal itu memengaruhi fungsi hidup dalam jangka panjang."],
])}
${choice("5", "脂質異常症（dyslipidemia）", "SALAH", [
  ["コレステロールの管理が必要な疾患ではありますが、老年症候群のように生活機能全体に直接的な影響を及ぼすものではありません。", "Dislipidemia adalah penyakit yang memerlukan pengelolaan kolesterol, tetapi tidak langsung memengaruhi seluruh fungsi hidup seperti sindrom geriatri."],
  ["健康維持にはもちろん重要ですが、「加齢によって複数の機能が低下し、生活全体に支障が出る」という老年症候群の定義とは異なる点に注意しましょう。", "Ini tentu penting untuk menjaga kesehatan, tetapi perhatikan bahwa ini berbeda dari definisi sindrom geriatri, yaitu beberapa fungsi menurun karena penuaan dan mengganggu kehidupan secara keseluruhan."],
])}
${section("Kesimpulan", [
  ["老年症候群では、「年齢のせい」と見過ごされがちな変化の中に、医療的な支援が必要なサインが隠れていることがあります。", "Dalam sindrom geriatri, tanda yang memerlukan dukungan medis dapat tersembunyi dalam perubahan yang mudah diabaikan sebagai akibat usia."],
  ["たとえば、「転びやすくなった」「歩き方が変わった」といった何気ない変化にも、骨粗鬆症やフレイルといった背景疾患が潜んでいる可能性があります。", "Misalnya, perubahan biasa seperti mudah jatuh atau cara berjalan berubah dapat menyimpan penyakit latar seperti osteoporosis atau frailty."],
  ["受験では、「高齢者によくあることだから」と安易に判断せず、その症状が生活機能に直接影響しているかどうかを軸に選択肢を整理していくと、正解に近づきやすくなりますよ。", "Dalam ujian, jangan mudah menilai hanya karena sering terjadi pada lansia; susun pilihan berdasarkan apakah gejala itu langsung memengaruhi fungsi hidup, maka jawaban benar lebih mudah ditemukan."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-039": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は、「共生」と「予防」を車の両輪として施策を推進していく。です。", "Jawaban yang benar adalah mendorong kebijakan dengan koeksistensi dan pencegahan sebagai dua roda kendaraan."],
  ["２019年に策定された「認知症施策推進大綱」では、認知症があっても安心して暮らせる社会の実現を目指し、「共生」と「予防」の両方を車の両輪として施策を進めることが基本方針として示されました。", "Dalam Garis Besar Promosi Kebijakan Demensia yang disusun tahun 2019, ditunjukkan kebijakan dasar untuk mendorong kebijakan dengan koeksistensi dan pencegahan sebagai dua roda kendaraan demi mewujudkan masyarakat yang membuat orang dengan demensia tetap bisa hidup aman."],
  ["この2つの柱は、それぞれが単独で成り立つものではなく、互いに補い合いながら、認知症になっても暮らしやすい社会をつくっていくための軸となります。", "Dua pilar ini tidak berdiri sendiri-sendiri, tetapi saling melengkapi dan menjadi poros untuk membentuk masyarakat yang mudah ditinggali walaupun seseorang mengalami demensia."],
  ["今後の認知症施策を学ぶうえで、この「共生」と「予防」のキーワードは必ず押さえておきたいポイントです。", "Dalam mempelajari kebijakan demensia ke depan, kata kunci koeksistensi dan pencegahan ini wajib dipahami."],
])}
${choice("1", "「共生」と「予防」を車の両輪として施策を推進していく。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["この表現は、「認知症施策推進大綱」の中でも特に重要なキーワードとして位置づけられています。", "Ungkapan ini ditempatkan sebagai kata kunci yang sangat penting dalam Garis Besar Promosi Kebijakan Demensia."],
  ["「共生」とは、たとえ認知症があっても、その人の尊厳が守られ、地域の中で自分らしく暮らし続けられること。", "Koeksistensi berarti walaupun seseorang memiliki demensia, martabatnya tetap dijaga dan ia dapat terus hidup sebagai dirinya sendiri di komunitas."],
  ["一方の「予防」とは、認知症の発症や進行をできる限り遅らせるための取り組みを意味しています。", "Sementara itu, pencegahan berarti upaya untuk sebisa mungkin memperlambat onset atau perkembangan demensia."],
  ["この2つの考え方をバランスよく推進していくことが、これからの認知症施策の柱となっているのです。", "Mendorong dua cara berpikir ini secara seimbang menjadi pilar kebijakan demensia ke depan."],
])}
${choice("2", "「予防」とは、「認知症（dementia）にならない」という意味である。", "SALAH", [
  ["「予防」といっても、認知症そのものを完全に防ぐという意味ではありません。", "Walaupun disebut pencegahan, artinya bukan mencegah demensia sepenuhnya."],
  ["ここでの「予防」は、", "Pencegahan di sini berarti:"],
  ["・発症をできるだけ遅らせること", "Menunda onset sebisa mungkin."],
  ["・進行をゆるやかにすること", "Memperlambat perkembangan."],
  ["この2つを含んでいます。", "Dua hal ini termasuk di dalamnya."],
  ["したがって、「認知症にならない」といった表現は、誤解を招きやすく不正確だという点に注意しておきましょう。", "Karena itu, perhatikan bahwa ungkapan tidak menjadi demensia mudah menimbulkan salah paham dan tidak akurat."],
])}
${choice("3", "「認知症高齢者等にやさしい地域づくり」を推進する7つの柱が示された。", "SALAH", [
  ["この内容は、2015年に策定された「新オレンジプラン」に盛り込まれていたものです。", "Isi ini dimasukkan dalam New Orange Plan yang disusun tahun 2015."],
  ["そのため、2019年の認知症施策推進大綱の説明としては不適切です。", "Karena itu, ini tidak tepat sebagai penjelasan Garis Besar Promosi Kebijakan Demensia tahun 2019."],
  ["認知症施策は、「オレンジプラン → 新オレンジプラン → 認知症施策推進大綱」と、段階的に進化しています。", "Kebijakan demensia berkembang bertahap dari Orange Plan, New Orange Plan, lalu Garis Besar Promosi Kebijakan Demensia."],
  ["どの施策がどの年代に出されたかを整理して覚えることが、迷わず選べるコツになりますよ。", "Menyusun dan mengingat kebijakan mana keluar pada tahun berapa menjadi cara agar bisa memilih tanpa bingung."],
])}
${choice("4", "「普及啓発・本人発信支援」として、家族が積極的に本人の意思を代弁することが示された。", "SALAH", [
  ["2019年の認知症施策推進大綱では、「本人の意思の尊重」が特に強調されています。", "Dalam Garis Besar Promosi Kebijakan Demensia tahun 2019, penghormatan terhadap keinginan orangnya sendiri sangat ditekankan."],
  ["たとえ家族であっても、本人の代わりに決めるのではなく、本人が自らの思いを表現できるよう支えることが基本姿勢とされています。", "Walaupun keluarga, sikap dasarnya bukan memutuskan menggantikan orang tersebut, tetapi mendukung agar ia dapat mengekspresikan pikirannya sendiri."],
  ["選択肢に「家族が代弁」「本人の声をくみ取る」などの表現が出てきたら、「本人主体の支援かどうか」に注目して判断しましょう。", "Jika dalam pilihan muncul ungkapan keluarga mewakili suara atau menangkap suara orangnya, nilailah dengan memperhatikan apakah dukungannya berpusat pada orang tersebut."],
  ["「本人の意思を大切にする」という視点を持つことが、正答へのカギになります！", "Memiliki sudut pandang menghargai keinginan orangnya sendiri menjadi kunci menuju jawaban benar."],
])}
${choice("5", "策定後は、毎年施策の進捗を確認することが示された。", "SALAH", [
  ["認知症施策推進大綱では、進捗状況の確認や内容の見直しを「概ね3年ごと」に行うとされています。", "Dalam Garis Besar Promosi Kebijakan Demensia, pemeriksaan progres dan peninjauan isi dilakukan kira-kira setiap 3 tahun."],
  ["「毎年見直す」といった表現は、実際の大綱の内容とは異なるため、誤答につながりやすいポイントです。", "Ungkapan meninjau setiap tahun berbeda dari isi sebenarnya, sehingga mudah mengarah pada jawaban salah."],
  ["問題文に「検証の頻度」が出てきたら、「概ね3年ごと」が正解ワードと覚えておきましょう。", "Jika soal menyinggung frekuensi pemeriksaan, ingat kata kunci benar adalah kira-kira setiap 3 tahun."],
  ["数字のひっかけに注意して、落ち着いて選択肢を見極めてくださいね！", "Hati-hati dengan jebakan angka dan nilailah pilihan dengan tenang."],
])}
${section("Kesimpulan", [
  ["「共生」と「予防」は、常にセットで押さえておくべきキーワードです。", "Koeksistensi dan pencegahan adalah kata kunci yang harus selalu dipahami sebagai satu set."],
  ["とくに、「車の両輪」という表現が出てきたら、認知症施策推進大綱の基本理念を指していると考えましょう。", "Khususnya jika muncul ungkapan dua roda kendaraan, anggap itu menunjuk pada prinsip dasar Garis Besar Promosi Kebijakan Demensia."],
  ["・「新オレンジプラン」との違い（年代・柱の数・主眼）", "Perbedaan dengan New Orange Plan, seperti tahun, jumlah pilar, dan fokus utama."],
  ["・本人の意思を尊重する姿勢が重視されていること", "Bahwa sikap menghormati keinginan orangnya sendiri ditekankan."],
  ["試験では、「制度の変遷」や「本人視点の支援」など、時代背景と制度の文脈を読み取る力が求められます。", "Dalam ujian, diperlukan kemampuan membaca latar zaman dan konteks sistem, seperti perubahan sistem dan dukungan dari sudut pandang orangnya sendiri."],
  ["用語だけでなく、「その言葉が示す時代の流れや価値観」もイメージできるようにしておくと安心ですよ。", "Akan lebih aman jika tidak hanya mengingat istilah, tetapi juga dapat membayangkan alur zaman dan nilai yang ditunjukkan oleh kata tersebut."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-040": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「心配ですね、一緒に探しませんか」です。", "Jawaban yang benar adalah \"Anda pasti khawatir ya, bagaimana kalau kita cari bersama?\""],
  ["認知症のある方への対応では、何よりも「安心感」を大切にすることが基本です。", "Dalam merespons orang dengan demensia, dasar yang paling penting adalah menghargai rasa aman."],
  ["たとえ本人の言葉が現実と異なっていたとしても、否定せず、まずは「その人の気持ちに寄り添う姿勢」が求められます。", "Walaupun ucapan orang tersebut berbeda dari kenyataan, jangan menyangkal; pertama-tama dibutuhkan sikap mendampingi perasaannya."],
  ["本人の不安や混乱に、安心できる応答で応えることが、信頼関係づくりの第一歩です。", "Menjawab kecemasan dan kebingungan orang tersebut dengan respons yang memberi rasa aman adalah langkah pertama membangun hubungan saling percaya."],
  ["「正すより、支える」", "\"Daripada membenarkan, lebih baik menopang.\""],
  ["この視点を忘れずに、日々のケアに活かしていきましょう。", "Jangan lupakan sudut pandang ini dan terapkan dalam care sehari-hari."],
])}
${choice("1", "「私を疑っているんですか」", "SALAH", [
  ["この言葉には、相手を責めるような印象を与える可能性があります。", "Kata-kata ini dapat memberi kesan menyalahkan lawan bicara."],
  ["その結果、BPSD（行動・心理症状）を悪化させる原因になることもあります。", "Akibatnya, ini dapat menjadi penyebab memburuknya BPSD atau gejala perilaku dan psikologis."],
  ["特に認知症のある方に対しては、感情を刺激する表現は避け、安心感を与える言葉を選ぶことが大切です。", "Khususnya kepada orang dengan demensia, penting menghindari ungkapan yang merangsang emosi dan memilih kata yang memberi rasa aman."],
  ["伝え方ひとつで、相手の反応も大きく変わります。", "Hanya dengan cara menyampaikan yang berbeda, respons lawan bicara dapat berubah besar."],
  ["「否定せず、責めず、共感的に」", "\"Tidak menyangkal, tidak menyalahkan, dan dengan empati.\""],
  ["この姿勢を大切にしましょう。", "Hargailah sikap ini."],
])}
${choice("2", "「置いた場所を忘れたんですか」", "SALAH", [
  ["記憶障害を直接指摘するような表現は避けましょう。", "Hindari ungkapan yang secara langsung menunjukkan gangguan memori."],
  ["たとえ事実であっても、その言葉が本人の自尊心を深く傷つける可能性があります。", "Walaupun itu fakta, kata-kata tersebut dapat melukai harga diri orang tersebut secara dalam."],
  ["認知症のある方が安心して過ごせる環境をつくるためには、できる限り尊厳を保ちながら接する姿勢が大切です。", "Untuk membuat lingkungan yang membuat orang dengan demensia merasa aman, penting berinteraksi sambil menjaga martabat sebisa mungkin."],
  ["「忘れている」ことよりも、「今その方が感じていること」に目を向けて、共感をもって寄り添いましょう。", "Daripada fokus pada fakta bahwa ia lupa, arahkan perhatian pada apa yang ia rasakan sekarang dan dampingi dengan empati."],
])}
${choice("3", "「心配ですね、一緒に探しませんか」", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["この選択肢は、本人の不安に寄り添いながら「共に行動する」姿勢を示しています。", "Pilihan ini menunjukkan sikap bertindak bersama sambil mendampingi kecemasan orang tersebut."],
  ["とくに「一緒に」という言葉は、安心感を与え、信頼関係を育むうえで非常に大切なフレーズです。", "Khususnya kata bersama adalah frasa yang sangat penting untuk memberi rasa aman dan menumbuhkan hubungan saling percaya."],
  ["「相手を一人にしない、置いていかない」", "\"Tidak membiarkan lawan bicara sendirian dan tidak meninggalkannya.\""],
  ["そんなメッセージが伝わる対応が、認知症ケアにおいては大きな意味を持ちます。", "Respons yang menyampaikan pesan seperti itu memiliki makna besar dalam care demensia."],
])}
${choice("4", "「ご飯を食べてから探してはどうですか」", "SALAH", [
  ["本人の不安が強く表れているときは、無理に食事へ誘導するよりも、まずは気持ちを落ち着ける対応が大切です。", "Saat kecemasan orang tersebut tampak kuat, yang penting adalah menenangkan perasaannya terlebih dahulu, bukan memaksanya diarahkan ke makan."],
  ["安心感が得られたあとであれば、自然と次の行動にもつなげやすくなります。", "Setelah rasa aman diperoleh, tindakan berikutnya akan lebih mudah terhubung secara alami."],
  ["「何をするか」よりも「どんな気持ちでいるか」に目を向けることが、認知症ケアの基本です。", "Dasar care demensia adalah memperhatikan perasaan orang tersebut, bukan hanya apa yang dilakukan."],
])}
${choice("5", "「ロッカーの上にあるのが見えないんですか」", "SALAH", [
  ["認知症ケアでは、「事実を伝えること」よりも「安心してもらうこと」が優先されます。", "Dalam care demensia, membuat orang merasa aman lebih diprioritaskan daripada menyampaikan fakta."],
  ["正論や現実をそのまま伝えると、かえって本人の混乱や不安を招くことがあります。", "Jika kebenaran atau realitas disampaikan apa adanya, hal itu justru dapat mengundang kebingungan dan kecemasan orang tersebut."],
  ["だからこそ、「正しさ」よりも「やさしさ」のある対応を心がけることが、信頼関係を築くうえでもとても大切です。", "Karena itu, dalam membangun hubungan saling percaya, sangat penting mengupayakan respons yang memiliki kelembutan daripada sekadar kebenaran."],
])}
${section("Kesimpulan", [
  ["認知症の方にとって、一番の支えは「安心できる人の存在」です。", "Bagi orang dengan demensia, dukungan terbesar adalah keberadaan orang yang memberi rasa aman."],
  ["「現実に合わせる」ことよりも、まずは本人の気持ちを受け止める姿勢が大切です。", "Daripada menyesuaikan orang tersebut pada realitas, yang lebih penting pertama-tama adalah menerima perasaannya."],
  ["そのうえで、一緒に悩んだり、そっと寄り添ったりすることが、信頼や安心感につながっていきます。", "Setelah itu, ikut memikirkan bersama atau mendampingi dengan lembut akan terhubung dengan kepercayaan dan rasa aman."],
  ["受験では、「どんな声かけが本人の気持ちに寄り添っているか？」という視点を持つと、迷わず正解にたどり着けますよ。", "Dalam ujian, jika memiliki sudut pandang ucapan seperti apa yang mendampingi perasaan orang tersebut, kita bisa mencapai jawaban benar tanpa bingung."],
], "kaigo-id-card kaigo-id-point")}
`),
};

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
let updated = 0;

for (const question of questions) {
  const render = manual[question.id];
  if (!render) continue;
  question.explanationHtml = render(question);
  updated += 1;
}

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} manual 2025 explanations.`);
