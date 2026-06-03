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
  "2025-021": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「鼻毛は塵や埃を除去する」です。", "Jawaban yang benar adalah \"bulu hidung menghilangkan debu dan kotoran\"."],
  ["鼻は、単に空気の通り道ではありません。", "Hidung bukan sekadar jalan lewat udara."],
  ["実は、私たちの体を守るために働く、大切なフィルターのような役割を担っています。", "Sebenarnya, hidung berperan seperti filter penting yang bekerja untuk melindungi tubuh kita."],
  ["吸い込んだ空気をきれいにしながら、適度に温めたり湿らせたりして、体に負担がかからないよう調整してくれているのです。", "Hidung membersihkan udara yang dihirup, lalu menghangatkan dan melembapkannya secukupnya agar tidak membebani tubuh."],
  ["中でも鼻毛は、空気中に含まれる異物や細菌、ほこりなどが体内に入らないように防いでくれる重要な仕組みです。", "Di antaranya, bulu hidung adalah mekanisme penting yang mencegah benda asing, bakteri, debu, dan sejenisnya dalam udara masuk ke tubuh."],
  ["まさに、呼吸器を守る「最前線のフィルター」と言えるでしょう。", "Bulu hidung dapat disebut filter garis depan yang melindungi organ pernapasan."],
])}
${choice("1", "鼻腔（びくう）は前鼻道・中鼻道・後鼻道に分かれる。", "SALAH", [
  ["鼻腔は「上鼻道・中鼻道・下鼻道」に分かれています。", "Rongga hidung terbagi menjadi saluran hidung atas, tengah, dan bawah."],
  ["「前鼻道」「後鼻道」という表現は一般的ではありません。", "Istilah saluran hidung depan dan belakang tidak umum digunakan."],
])}
${choice("2", "鼻毛は塵（ちり）や埃（ほこり）を除去する。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["鼻の入口では、空気中に含まれるほこりやウイルス、花粉などを絡め取る働きがあります。", "Di pintu masuk hidung, ada fungsi menangkap debu, virus, serbuk sari, dan sejenisnya yang terkandung di udara."],
  ["こうした異物が体の中に入らないようにするための、大切な仕組みです。", "Ini adalah mekanisme penting agar benda asing seperti itu tidak masuk ke dalam tubuh."],
  ["鼻は呼吸器を守る第一の防御ラインとして、私たちの健康を支えているのです。", "Hidung menopang kesehatan kita sebagai garis pertahanan pertama yang melindungi organ pernapasan."],
])}
${choice("3", "鼻腔の奥は喉頭に直接つながっている。", "SALAH", [
  ["鼻腔の奥は、まず咽頭につながり、そこから喉頭へと続いています。", "Bagian dalam rongga hidung pertama-tama terhubung ke faring, lalu berlanjut ke laring."],
  ["この流れを正しく理解しておくことで、呼吸や発声の仕組みをより深くイメージできるようになりますよ。", "Dengan memahami alur ini secara benar, kita bisa membayangkan mekanisme pernapasan dan produksi suara dengan lebih dalam."],
])}
${choice("4", "鼻腔には毛細血管は少ない。", "SALAH", [
  ["鼻腔の内側には毛細血管が豊富に分布していて、吸い込んだ空気を温めたり湿らせたりする働きがあります。", "Di bagian dalam rongga hidung terdapat banyak kapiler yang berfungsi menghangatkan dan melembapkan udara yang dihirup."],
  ["そのため、鼻血が出やすい場所でもあります。", "Karena itu, bagian ini juga mudah mengalami mimisan."],
])}
${choice("5", "嗅細胞は外鼻孔にある。", "SALAH", [
  ["嗅細胞は鼻の最奥部にある「嗅裂（きゅうれつ）」という場所にあり、においの情報を感知するセンサーの役割を担っています。", "Sel penciuman berada di bagian paling dalam hidung yang disebut celah olfaktori, dan berperan sebagai sensor yang menangkap informasi bau."],
])}
${section("Kesimpulan", [
  ["「鼻の奥は喉頭につながっている」と覚えている方も多いかもしれませんが、正しくは「咽頭」を経由してから「喉頭」へと続いています。", "Banyak orang mungkin mengingat bahwa bagian dalam hidung terhubung ke laring, tetapi yang benar adalah melewati faring terlebih dahulu lalu berlanjut ke laring."],
  ["この順番をしっかり整理しておくことで、混乱しにくくなります。", "Jika urutan ini disusun dengan baik, kita tidak mudah bingung."],
  ["また、「嗅細胞」は鼻の奥深くにあり、外から見えるような場所には存在しません。", "Selain itu, sel penciuman berada jauh di dalam hidung dan tidak ada di tempat yang terlihat dari luar."],
  ["かなり奥まったところにあるという点も、覚えておきたい大切なポイントですよ。", "Poin bahwa letaknya cukup dalam juga penting untuk diingat."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-022": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「歯周ポケットの形成」です。", "Jawaban yang benar adalah pembentukan kantong periodontal."],
  ["歯周病は、歯と歯ぐきの間で起こる病気で、進行すると歯を支えている骨まで溶かしてしまうことがある、少し怖い病気です。", "Penyakit periodontal adalah penyakit yang terjadi di antara gigi dan gusi; jika berkembang, penyakit ini dapat melarutkan tulang yang menopang gigi, sehingga cukup menakutkan."],
  ["この病気の初期に見られるサイン、そして進行によって現れる代表的な症状のひとつに「歯周ポケットの形成」があります。", "Salah satu tanda awal penyakit ini dan salah satu gejala khas saat berkembang adalah pembentukan kantong periodontal."],
  ["歯周ポケットとは、歯と歯ぐきの間の溝が深くなった状態を指します。", "Kantong periodontal berarti kondisi ketika celah antara gigi dan gusi menjadi dalam."],
  ["健康な歯ぐきでは、歯と歯ぐきの間にごく浅い溝があるだけですが、歯周病が進むと、この部分に歯垢（プラーク）や歯石がたまり、炎症が起こります。", "Pada gusi yang sehat, hanya ada celah sangat dangkal antara gigi dan gusi, tetapi saat penyakit periodontal berkembang, plak dan karang gigi menumpuk di bagian ini dan menimbulkan peradangan."],
  ["その結果、溝がどんどん深くなっていきます。", "Akibatnya, celah tersebut semakin dalam."],
  ["さらに悪化すると、歯を支える骨（歯槽骨）が破壊されてしまい、最終的には歯が抜けてしまうこともあるのです。", "Jika semakin memburuk, tulang yang menopang gigi atau tulang alveolar dapat rusak, dan pada akhirnya gigi bisa tanggal."],
  ["高齢の利用者さんにとっては、こうしたお口のトラブルを防ぐことが、誤嚥性肺炎の予防にもつながります。", "Bagi pengguna layanan lansia, mencegah masalah mulut seperti ini juga berhubungan dengan pencegahan pneumonia aspirasi."],
  ["歯周病の症状を正しく理解しておくことは、日々のケアで小さな異変に気づくためにも、非常に大切な知識といえるでしょう。", "Memahami gejala penyakit periodontal dengan benar dapat disebut pengetahuan yang sangat penting agar kita bisa menyadari perubahan kecil dalam perawatan sehari-hari."],
])}
${choice("1", "歯のくぼみの形成", "SALAH", [
  ["これは虫歯によって歯の表面に穴があく現象です。", "Ini adalah fenomena terbentuknya lubang pada permukaan gigi akibat karies."],
  ["歯周病とは関係がありません。", "Ini tidak berhubungan dengan penyakit periodontal."],
])}
${choice("2", "歯の硬組織の軟化", "SALAH", [
  ["こちらも虫歯の症状であり、歯の表面が酸によって溶かされて柔らかくなることを指します。", "Ini juga gejala karies, yaitu permukaan gigi larut oleh asam dan menjadi lunak."],
])}
${choice("3", "歯髄の炎症・疼痛（とうつう）", "SALAH", [
  ["歯髄は歯の神経部分です。", "Pulpa gigi adalah bagian saraf gigi."],
  ["ここに炎症が起こって痛むのは「歯髄炎」と呼ばれ、歯周病とは異なる状態です。", "Peradangan dan nyeri pada bagian ini disebut pulpitis, dan merupakan kondisi yang berbeda dari penyakit periodontal."],
])}
${choice("4", "歯のエナメル質の侵蝕（しんしょく）", "SALAH", [
  ["これは、酸性の食品や胃酸の影響で歯の表面が溶ける「酸蝕症」に関連した症状です。", "Ini adalah gejala yang berkaitan dengan erosi asam, yaitu permukaan gigi larut karena pengaruh makanan asam atau asam lambung."],
  ["歯周病とは直接関係しません。", "Ini tidak berhubungan langsung dengan penyakit periodontal."],
])}
${choice("5", "歯周ポケットの形成", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["歯周病が進行すると歯ぐきの炎症によって歯と歯ぐきの間に深いすき間が生じます。", "Saat penyakit periodontal berkembang, peradangan gusi menimbulkan celah dalam antara gigi dan gusi."],
  ["この歯周ポケットは、歯周病の進行度を知るうえでとても重要なサインです。", "Kantong periodontal ini adalah tanda yang sangat penting untuk mengetahui tingkat perkembangan penyakit periodontal."],
])}
${section("Kesimpulan", [
  ["虫歯と歯周病は、どちらもよく知られたお口の病気ですが、実は原因も症状もまったく異なります。", "Karies dan penyakit periodontal sama-sama penyakit mulut yang dikenal luas, tetapi sebenarnya penyebab dan gejalanya benar-benar berbeda."],
  ["虫歯は「歯そのもの」が溶けていく病気であるのに対し、歯周病は「歯を支える組織」に炎症が起こる病気です。", "Karies adalah penyakit ketika gigi itu sendiri larut, sedangkan penyakit periodontal adalah penyakit ketika jaringan yang menopang gigi mengalami peradangan."],
  ["この違いをしっかり意識しておくと、選択肢で迷ったときにも正しく判断しやすくなりますよ。", "Jika perbedaan ini disadari dengan baik, kita lebih mudah menilai dengan benar saat bingung pada pilihan jawaban."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-023": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「唾液分泌」です。", "Jawaban yang benar adalah sekresi saliva."],
  ["唾液には、食べ物を口の中でまとめて飲み込みやすくする働きがあります。", "Saliva memiliki fungsi menyatukan makanan di dalam mulut agar lebih mudah ditelan."],
  ["また、口の中を潤して清潔に保つうえでも欠かせない存在です。", "Selain itu, saliva juga sangat diperlukan untuk melembapkan mulut dan menjaganya tetap bersih."],
  ["しかし、唾液の分泌が減ると、口の中が乾燥しやすくなり、口臭が強くなることがあります。", "Namun, jika sekresi saliva berkurang, mulut mudah menjadi kering dan bau mulut dapat menjadi kuat."],
  ["さらに、食べ物が喉を通りにくくなり、「水分がないと飲み込みづらい」と感じるようになることもあります。", "Selain itu, makanan menjadi sulit melewati tenggorokan dan orang dapat merasa sulit menelan tanpa cairan."],
])}
${choice("1", "咀嚼（そしゃく）", "SALAH", [
  ["歯の欠損も麻痺もなく、咀嚼の問題が示唆される情報は見られません。", "Tidak ada kehilangan gigi atau kelumpuhan, dan tidak terlihat informasi yang menunjukkan masalah mengunyah."],
  ["今回の状況からは判断材料が乏しいといえます。", "Dari situasi kali ini, bahan untuk menilai hal itu kurang."],
])}
${choice("2", "蠕動運動（ぜんどううんどう）", "SALAH", [
  ["胃や腸など消化管の働きであり、口臭や飲み込みの困難とは直接関係しません。", "Peristaltik adalah kerja saluran cerna seperti lambung dan usus, dan tidak berhubungan langsung dengan bau mulut atau kesulitan menelan."],
])}
${choice("3", "嗅覚", "SALAH", [
  ["嗅覚の低下によって自分の口臭に気づきにくくなることはありますが、他人から指摘されるような明らかな口臭の主な原因とは考えにくいです。", "Penurunan penciuman bisa membuat seseorang sulit menyadari bau mulutnya sendiri, tetapi sulit dianggap sebagai penyebab utama bau mulut jelas yang sampai ditunjukkan orang lain."],
])}
${choice("4", "唾液分泌", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["唾液が十分に出ないと、食べ物がまとまりにくくなり、喉を通りにくいと感じることがあります。", "Jika saliva tidak keluar cukup, makanan sulit menyatu dan dapat terasa sulit melewati tenggorokan."],
  ["さらに、口腔内が乾燥することで、細菌が繁殖しやすくなり、口臭の原因にもなります。", "Selain itu, ketika rongga mulut kering, bakteri mudah berkembang biak dan menjadi penyebab bau mulut."],
])}
${choice("5", "胃液分泌", "SALAH", [
  ["胃の中の消化に関わる働きであり、口臭や嚥下の困難とは直接の関連性は低いといえます。", "Ini adalah fungsi yang berkaitan dengan pencernaan di dalam lambung, sehingga hubungan langsungnya dengan bau mulut atau kesulitan menelan rendah."],
])}
${section("Kesimpulan", [
  ["「飲み込みにくい」という表現だけで、咀嚼や嚥下の機能に問題があると考えてしまうことがあります。", "Hanya dari ungkapan sulit menelan, kita kadang langsung berpikir ada masalah pada fungsi mengunyah atau menelan."],
  ["しかし、今回のように明確な身体的異常がない場合には、唾液の量や質の変化に目を向けることが大切です。", "Namun, jika tidak ada kelainan fisik yang jelas seperti kasus ini, penting memperhatikan perubahan jumlah dan kualitas saliva."],
  ["口臭や嚥下の違和感が同時に見られるときは、唾液分泌の低下を疑ってみましょう。", "Jika bau mulut dan rasa tidak nyaman saat menelan muncul bersamaan, curigailah penurunan sekresi saliva."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-024": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「外界と接する組織は表皮である」です。", "Jawaban yang benar adalah jaringan yang bersentuhan dengan dunia luar adalah epidermis."],
  ["皮膚は、外部の刺激や病原体から私たちの体を守ってくれる、大切なバリアです。", "Kulit adalah penghalang penting yang melindungi tubuh kita dari rangsangan luar dan patogen."],
  ["この皮膚は、「表皮・真皮・皮下組織」という三つの層で成り立っています。", "Kulit terdiri dari tiga lapisan: epidermis, dermis, dan jaringan subkutan."],
  ["なかでも最も外側にあるのが「表皮」です。", "Di antaranya, yang paling luar adalah epidermis."],
  ["紫外線や細菌、ほこりなどから体を守る役割を担っており、まさにバリアのような働きをしています。", "Epidermis berperan melindungi tubuh dari sinar ultraviolet, bakteri, debu, dan sejenisnya, sehingga benar-benar bekerja seperti penghalang."],
  ["私たちが普段、手で触れたり鏡で見たりしている肌の表面は、まさにこの表皮です。", "Permukaan kulit yang biasa kita sentuh dengan tangan atau lihat di cermin adalah epidermis ini."],
  ["そうイメージすると覚えやすいでしょう。", "Jika dibayangkan seperti itu, akan lebih mudah diingat."],
])}
${choice("1", "表皮の厚さは平均2.0mmである。", "SALAH", [
  ["表皮はとても薄く、およそ0.1〜0.2mm程度しかありません。", "Epidermis sangat tipis, hanya sekitar 0,1-0,2 mm."],
  ["「2.0mm」という厚さは皮膚全体の厚みであり、表皮の厚さとしては明らかに誤りです。", "Ketebalan 2,0 mm adalah ketebalan kulit secara keseluruhan, sehingga jelas salah jika disebut ketebalan epidermis."],
  ["数字に惑わされないようにしたいですね。", "Jangan sampai tertipu oleh angka."],
])}
${choice("2", "真皮には角質層がある。", "SALAH", [
  ["角質層は、表皮の中でも一番外側に位置しています。", "Stratum korneum berada di bagian paling luar dari epidermis."],
  ["真皮には含まれておらず、皮膚のバリア機能を担う大切な部分です。", "Stratum korneum tidak termasuk dermis dan merupakan bagian penting yang memegang fungsi penghalang kulit."],
  ["表皮が持つ構造の一部だと押さえておきましょう。", "Pahami bahwa ini adalah bagian dari struktur epidermis."],
])}
${choice("3", "外界と接する組織は表皮である。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["外部と直接ふれ合っているのは、皮膚の中でも表皮の角質層です。", "Bagian yang langsung bersentuhan dengan luar adalah stratum korneum pada epidermis kulit."],
  ["私たちは、この表皮を通じて空気や光、温度など、外の世界と直接触れています。", "Melalui epidermis ini, kita bersentuhan langsung dengan dunia luar seperti udara, cahaya, dan suhu."],
  ["表皮は、細菌やウイルス、化学物質など、外部からの侵入を防ぐ、まさに体の「バリア」としての役割を担っているんですよ。", "Epidermis berperan sebagai penghalang tubuh yang mencegah masuknya bakteri, virus, zat kimia, dan hal lain dari luar."],
  ["その役割の大切さを意識しておきたいですね。", "Kita perlu menyadari pentingnya peran tersebut."],
])}
${choice("4", "皮脂腺は皮下組織にある。", "SALAH", [
  ["皮脂腺は真皮の中に存在していて、毛穴を通じて皮脂を分泌します。", "Kelenjar sebasea berada di dalam dermis dan mengeluarkan sebum melalui pori-pori."],
  ["皮下組織は、皮膚の最も深い層で、脂肪がたくさんあって、体を温かく保ったり、クッションになったりする役割があります。", "Jaringan subkutan adalah lapisan terdalam kulit, mengandung banyak lemak, dan berperan menjaga tubuh tetap hangat serta menjadi bantalan."],
  ["皮下組織にはないので、場所のイメージを正確にしておくと安心です。", "Karena kelenjar sebasea tidak berada di jaringan subkutan, akan lebih aman jika gambaran lokasinya tepat."],
])}
${choice("5", "表皮の最表面は基底層である。", "SALAH", [
  ["基底層は表皮の一番下にある層です。", "Lapisan basal adalah lapisan paling bawah epidermis."],
  ["そこでは新しい皮膚細胞が日々生まれています。", "Di sana, sel kulit baru lahir setiap hari."],
  ["一方、最表面にあるのは角質層で、古い細胞が重なって外の刺激から守っています。", "Sebaliknya, yang berada di permukaan paling luar adalah stratum korneum, tempat sel lama bertumpuk dan melindungi dari rangsangan luar."],
  ["この上下関係、しっかり整理しておきましょう。", "Susun hubungan atas-bawah ini dengan baik."],
])}
${section("Kesimpulan", [
  ["皮膚の三層構造を正確に理解しておくことが大切です。", "Penting untuk memahami struktur tiga lapisan kulit secara tepat."],
  ["特に「表皮が外界と接し、その最表面が角質層である」という基本は何度も出題されます。", "Khususnya dasar bahwa epidermis bersentuhan dengan dunia luar dan permukaan terluarnya adalah stratum korneum sering ditanyakan."],
  ["構造の位置関係や役割をセットで覚えると、応用問題にも対応しやすくなりますよ。", "Jika mengingat hubungan posisi struktur dan perannya sebagai satu paket, kita lebih mudah menghadapi soal aplikasi."],
  ["図やイラストと一緒に確認しながら、感覚的にイメージをつかんでみてはいかがでしょうか？", "Cobalah menangkap gambaran secara intuitif sambil memeriksanya bersama diagram atau ilustrasi."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-025": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「血圧の上昇」です。", "Jawaban yang benar adalah kenaikan tekanan darah."],
  ["高温浴は、交感神経を刺激し、血圧を上昇させる作用があります。", "Mandi air panas bersuhu tinggi menstimulasi saraf simpatis dan memiliki efek menaikkan tekanan darah."],
  ["特に高齢者は、体温や感覚が鈍くなっていることが多く、自覚がないまま「熱いお湯が気持ちいい」と感じやすい傾向があります。", "Khususnya lansia sering memiliki suhu tubuh atau sensasi yang menurun, sehingga cenderung merasa air panas sangat nyaman tanpa menyadari risikonya."],
  ["しかし、高温浴による急激な血圧上昇や心拍数の増加は、心臓への負担が大きく、ヒートショックなど命に関わるリスクにもつながります。", "Namun, kenaikan tekanan darah dan peningkatan denyut jantung secara mendadak akibat mandi air panas memberi beban besar pada jantung dan dapat berhubungan dengan risiko yang mengancam nyawa seperti heat shock."],
  ["そのため、安全な湯温の管理と丁寧な説明が欠かせません。", "Karena itu, pengaturan suhu air yang aman dan penjelasan yang hati-hati sangat diperlukan."],
  ["この問題では、利用者が「熱いお湯に入りたい」と希望されたとき、介護福祉士としてどう説明し、安全を守るかという視点が問われています。", "Dalam soal ini, yang ditanyakan adalah sudut pandang bagaimana kaigo fukushishi menjelaskan dan menjaga keselamatan ketika pengguna layanan ingin masuk ke air panas."],
  ["特に「血圧の上昇」は、高齢者にとって見過ごせない重大なサインです。", "Khususnya kenaikan tekanan darah adalah tanda serius yang tidak boleh diabaikan pada lansia."],
  ["希望をそのまま受け入れるのではなく、なぜ危険なのかをわかりやすく伝える力が、介護の現場では求められます。", "Di lapangan kaigo, dibutuhkan kemampuan menjelaskan dengan mudah mengapa hal itu berbahaya, bukan hanya menerima keinginan pengguna layanan apa adanya."],
  ["「本人の意思を尊重しつつ、安全第一で対応する」", "\"Menghormati keinginan orang tersebut sambil tetap mengutamakan keselamatan.\""],
  ["この視点を常に意識しておきましょう。", "Sudut pandang ini perlu selalu disadari."],
])}
${choice("1", "血圧の上昇", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["高温浴では、交感神経が活発になり、血管が収縮します。", "Dalam mandi air panas bersuhu tinggi, saraf simpatis menjadi aktif dan pembuluh darah menyempit."],
  ["その影響で、血圧が急激に上昇することがあるため、特に高齢者にとっては心臓や血管への大きな負担となります。", "Akibatnya, tekanan darah dapat naik mendadak, sehingga terutama bagi lansia ini menjadi beban besar bagi jantung dan pembuluh darah."],
  ["こうしたリスクを防ぐためには、湯温の管理に加えて、入浴中のこまめな声かけや体調確認がとても重要です。", "Untuk mencegah risiko seperti ini, selain mengatur suhu air, sangat penting sering memberi suara dan memeriksa kondisi tubuh selama mandi."],
])}
${choice("2", "腸蠕動（ちょうぜんどう）の促進", "SALAH", [
  ["腸の動き（腸蠕動）は、副交感神経が優位なときに活発になります。", "Gerakan usus atau peristaltik menjadi aktif saat saraf parasimpatis dominan."],
  ["しかし、高温浴では交感神経が優位になるため、腸の動きはむしろ抑えられる傾向にあります。", "Namun, pada mandi air panas bersuhu tinggi, saraf simpatis menjadi dominan, sehingga gerakan usus justru cenderung ditekan."],
  ["「ぬるめ→リラックス→副交感神経」「熱め→興奮・緊張→交感神経」と覚えておくと、身体の反応をイメージしやすくなりますよ。", "Jika mengingat air hangat suam-suam kuku berarti rileks dan parasimpatis, sedangkan air panas berarti terangsang/tegang dan simpatis, reaksi tubuh akan lebih mudah dibayangkan."],
])}
${choice("3", "腎機能の促進", "SALAH", [
  ["入浴によって一時的に血流が増えることはありますが、高温浴によって腎機能そのものが促進されるわけではありません。", "Mandi dapat sementara meningkatkan aliran darah, tetapi mandi air panas bersuhu tinggi tidak berarti meningkatkan fungsi ginjal itu sendiri."],
  ["むしろ、高温による脱水や心臓への負担が、結果的に腎臓に悪影響を与えることもあるため、十分な注意が必要です。", "Sebaliknya, dehidrasi akibat suhu tinggi dan beban pada jantung dapat akhirnya berdampak buruk pada ginjal, sehingga perlu perhatian cukup."],
  ["「血流が増える＝機能が高まる」と短絡的に結びつけないようにしましょう。", "Jangan menghubungkan secara sederhana bahwa aliran darah bertambah berarti fungsi meningkat."],
  ["身体のバランスが崩れると、かえって臓器に負担がかかることもあると理解しておくことが大切です。", "Penting memahami bahwa jika keseimbangan tubuh terganggu, organ justru bisa terbebani."],
])}
${choice("4", "副交感神経の亢進（こうしん）", "SALAH", [
  ["副交感神経が優位になるのは、ぬるめの入浴（38〜40℃程度）のときです。", "Saraf parasimpatis menjadi dominan saat mandi air suam-suam kuku, sekitar 38-40 derajat Celsius."],
  ["このような入浴では、身体がリラックスしやすく、心拍や血圧も安定しやすくなります。", "Pada mandi seperti ini, tubuh lebih mudah rileks dan denyut jantung serta tekanan darah lebih mudah stabil."],
  ["一方、高温浴では交感神経が刺激されるため、身体は緊張状態になりやすく、リラックスとは逆の反応が起こります。", "Sebaliknya, pada mandi air panas bersuhu tinggi, saraf simpatis distimulasi sehingga tubuh mudah masuk kondisi tegang dan muncul reaksi kebalikan dari rileks."],
  ["したがって、「高温浴で副交感神経が優位になる」という選択肢は誤りです。", "Karena itu, pilihan yang menyatakan parasimpatis menjadi dominan saat mandi air panas bersuhu tinggi adalah salah."],
])}
${choice("5", "心機能の抑制", "SALAH", [
  ["高温浴は、心拍数を増やし、心臓の働きを活発にする方向に作用します。", "Mandi air panas bersuhu tinggi bekerja ke arah meningkatkan denyut jantung dan membuat kerja jantung lebih aktif."],
  ["つまり、心機能が抑制されるのではなく、むしろ心臓には大きな負担がかかるのです。", "Artinya, fungsi jantung bukan ditekan, tetapi justru jantung mendapat beban besar."],
  ["特に心疾患を抱える高齢者の場合は、血圧や心拍の変動が命に関わるリスクになることもあるため、慎重な対応が求められます。", "Khususnya pada lansia dengan penyakit jantung, perubahan tekanan darah dan denyut jantung dapat menjadi risiko yang mengancam nyawa, sehingga respons hati-hati diperlukan."],
])}
${section("Kesimpulan", [
  ["入浴温度が身体に与える影響を整理して覚えておくことは、とても重要です。", "Sangat penting menyusun dan mengingat pengaruh suhu mandi terhadap tubuh."],
  ["なかでも、交感神経と副交感神経の働きの違いは、入浴支援を行ううえで欠かせない基礎知識になります。", "Di antaranya, perbedaan kerja saraf simpatis dan parasimpatis adalah pengetahuan dasar yang tidak boleh kurang saat memberi dukungan mandi."],
  ["たとえ高温のお湯が気持ちよく感じられても、血圧や心拍数を上げるリスクがあることを忘れてはいけません。", "Walaupun air panas terasa nyaman, jangan lupa bahwa ada risiko menaikkan tekanan darah dan denyut jantung."],
  ["介護の現場では、「なぜぬるめのお湯をすすめるのか」を、利用者の体調や感覚に寄り添いながら、丁寧に説明できる力が求められるのです。", "Di lapangan kaigo, dibutuhkan kemampuan menjelaskan dengan hati-hati mengapa air suam-suam kuku disarankan sambil menyesuaikan dengan kondisi tubuh dan perasaan pengguna layanan."],
  ["単なる知識として覚えるのではなく、「この人にどう説明するか」をイメージして選択肢を見ると、正解が見えてきやすくなりますよ。", "Jangan hanya menghafal sebagai pengetahuan; jika melihat pilihan sambil membayangkan bagaimana menjelaskannya kepada orang ini, jawaban benar akan lebih mudah terlihat."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-026": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「小腸」です。", "Jawaban yang benar adalah usus halus."],
  ["小腸は、栄養素の大部分を吸収する重要な器官です。", "Usus halus adalah organ penting yang menyerap sebagian besar nutrisi."],
  ["消化された食べ物から、炭水化物・脂質・タンパク質・ビタミンなどの栄養素を効率よく取り込むはたらきがあります。", "Usus halus berfungsi mengambil nutrisi seperti karbohidrat, lemak, protein, dan vitamin secara efisien dari makanan yang telah dicerna."],
  ["その秘密は、小腸の内側にある「絨毛（じゅうもう）」と呼ばれる細かい突起です。", "Rahasianya adalah tonjolan halus di bagian dalam usus halus yang disebut vili."],
  ["これらがびっしりと並ぶことで吸収面積を広げ、栄養の取り込みを助けているのです。", "Vili yang berjajar rapat memperluas area penyerapan dan membantu pengambilan nutrisi."],
  ["「小腸は栄養吸収のプロ！」と覚えておくと、迷いにくくなりますよ。", "Jika mengingat usus halus sebagai ahlinya penyerapan nutrisi, kita tidak mudah bingung."],
])}
${choice("1", "胃", "SALAH", [
  ["胃は、食べ物を一時的に溜めておく働きがあり、主にタンパク質の消化を始める場所です。", "Lambung berfungsi menyimpan makanan sementara dan merupakan tempat utama dimulainya pencernaan protein."],
  ["ただし、栄養の吸収はほとんど行われません。", "Namun, penyerapan nutrisi hampir tidak dilakukan di lambung."],
])}
${choice("2", "小腸", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["小腸は、食べ物から栄養素を吸収する、私たちの体の中で最も重要な器官のひとつです。", "Usus halus adalah salah satu organ terpenting dalam tubuh kita untuk menyerap nutrisi dari makanan."],
  ["内部は「空腸」や「回腸」などに分かれており、全体の長さはおよそ6〜7メートルにもなります。", "Bagian dalamnya terbagi menjadi jejunum, ileum, dan lainnya; panjang keseluruhannya sekitar 6-7 meter."],
  ["この長さと構造が、効率的な栄養吸収を支えているのです。", "Panjang dan struktur inilah yang menopang penyerapan nutrisi secara efisien."],
])}
${choice("3", "直腸", "SALAH", [
  ["直腸は、排泄に備えて便を一時的に貯めておく場所です。", "Rektum adalah tempat menyimpan feses sementara untuk persiapan buang air besar."],
  ["そのため、栄養の吸収はほとんど行われません。", "Karena itu, penyerapan nutrisi hampir tidak dilakukan di sana."],
  ["消化・吸収の役割は、主に小腸で完結しています。", "Peran pencernaan dan penyerapan terutama selesai di usus halus."],
])}
${choice("4", "横行結腸", "SALAH", [
  ["横行結腸は大腸の一部であり、水分やミネラルなどの電解質を吸収する働きがあります。", "Kolon transversum adalah bagian dari usus besar dan berfungsi menyerap air serta elektrolit seperti mineral."],
  ["ただし、栄養素の吸収はほとんど行われません。", "Namun, penyerapan nutrisi hampir tidak dilakukan di sana."],
])}
${choice("5", "S状結腸", "SALAH", [
  ["S状結腸は、大腸の終末部にあたり、排泄に向けて便を蓄える役割を担っています。", "Kolon sigmoid adalah bagian akhir usus besar dan berperan menyimpan feses menuju proses buang air besar."],
  ["この部分でも、栄養の吸収は行われていません。", "Di bagian ini pun penyerapan nutrisi tidak dilakukan."],
])}
${section("Kesimpulan", [
  ["「消化される場所」と「吸収される場所」の違いを明確にしておくことが大切です。", "Penting untuk memperjelas perbedaan tempat pencernaan dan tempat penyerapan."],
  ["食べ物はまず胃で消化が始まりますが、体に必要な栄養素として吸収されるのは、主に小腸で行われます。", "Makanan pertama-tama mulai dicerna di lambung, tetapi penyerapan sebagai nutrisi yang dibutuhkan tubuh terutama dilakukan di usus halus."],
  ["この流れをしっかりイメージしながら覚えることで、記憶にも定着しやすくなりますよ。", "Jika mengingat alur ini sambil membayangkannya dengan jelas, pengetahuan lebih mudah melekat."],
  ["つい「胃で吸収されている」と思いがちですが、実際に体に取り込まれて役立つ形になるのは小腸での吸収です。", "Kita mudah mengira nutrisi diserap di lambung, tetapi sebenarnya nutrisi masuk ke tubuh dan menjadi bentuk yang berguna melalui penyerapan di usus halus."],
  ["「胃は、分解する場所」「小腸は、取り込む場所」と分けて考えることで、消化のしくみがぐっと理解しやすくなります。", "Dengan membedakan lambung sebagai tempat mengurai dan usus halus sebagai tempat mengambil nutrisi, mekanisme pencernaan menjadi jauh lebih mudah dipahami."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-027": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「記憶を整理し、定着させる。」です。", "Jawaban yang benar adalah mengatur dan memantapkan ingatan."],
  ["私たちの睡眠には、大きく分けて「レム睡眠」と「ノンレム睡眠」の2つの種類があります。", "Tidur kita secara garis besar terbagi menjadi dua jenis: tidur REM dan tidur non-REM."],
  ["これらは一晩のうちに周期的に繰り返され、それぞれが異なる大切な役割を担っています。", "Keduanya berulang secara siklus dalam satu malam dan masing-masing memiliki peran penting yang berbeda."],
  ["なかでもレム睡眠は、脳が比較的活発に働いている時間帯であり、日中に得た情報を整理し、必要な記憶として定着させる過程が行われています。", "Di antaranya, tidur REM adalah waktu ketika otak bekerja relatif aktif, dan berlangsung proses mengatur informasi yang diperoleh pada siang hari serta memantapkannya sebagai ingatan yang diperlukan."],
  ["つまり、学習した内容をしっかり覚えるためにも、レム睡眠は非常に重要なのです。", "Artinya, tidur REM sangat penting agar isi yang dipelajari dapat diingat dengan baik."],
  ["また、「よく眠れた」と感じるかどうかは、単に睡眠時間の長さだけでなく、レム睡眠とノンレム睡眠のバランスが適切に保たれているかどうかも関係しています。", "Selain itu, merasa sudah tidur nyenyak tidak hanya berkaitan dengan panjang waktu tidur, tetapi juga apakah keseimbangan tidur REM dan non-REM terjaga dengan tepat."],
  ["睡眠の質を考える上で、この二つの睡眠の違いはぜひ理解しておきたいですね。", "Dalam memikirkan kualitas tidur, perbedaan dua jenis tidur ini perlu dipahami."],
])}
${choice("1", "記憶を整理し、定着させる。", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["レム睡眠には、感情や知識の記憶を整理し、長期記憶として脳に残す働きがあります。", "Tidur REM memiliki fungsi mengatur ingatan tentang emosi dan pengetahuan, lalu menyimpannya di otak sebagai ingatan jangka panjang."],
  ["そのため、勉強をした日や強く印象に残る体験をした日こそ、質の良い睡眠をとることが大切です。", "Karena itu, justru pada hari belajar atau mengalami hal yang sangat berkesan, penting untuk mendapatkan tidur berkualitas baik."],
])}
${choice("2", "脳を休息させる。", "SALAH", [
  ["脳を休ませているのは、ノンレム睡眠のときです。", "Yang mengistirahatkan otak adalah tidur non-REM."],
  ["レム睡眠中の脳は、実は起きているときと同じように活動しています。", "Otak saat tidur REM sebenarnya aktif seperti saat terjaga."],
  ["この時間帯には夢を見ることが多く、記憶や感情の整理も行われています。", "Pada waktu ini, orang sering bermimpi dan pengaturan ingatan serta emosi juga dilakukan."],
  ["「眠っていることは、脳も休んでいる」と思いがちですが、レム睡眠ではむしろ脳は忙しく働いているという視点を持つと理解が深まりますよ。", "Kita cenderung berpikir bahwa saat tidur otak juga istirahat, tetapi pemahaman akan lebih dalam jika melihat bahwa pada tidur REM otak justru sibuk bekerja."],
])}
${choice("3", "入眠初期に出現する。", "SALAH", [
  ["眠りの最初に現れるのは「ノンレム睡眠」です。", "Yang muncul pertama pada awal tidur adalah tidur non-REM."],
  ["その後、およそ90分ほど経つと「レム睡眠」が訪れ、この2つのサイクルが一晩のうちに繰り返されていきます。", "Setelah sekitar 90 menit, tidur REM datang, dan dua siklus ini berulang sepanjang malam."],
  ["さらに特徴的なのは、眠りの後半になるにつれて、レム睡眠の時間が徐々に長くなっていくことです。", "Ciri lainnya adalah semakin masuk paruh akhir tidur, durasi tidur REM secara bertahap menjadi lebih panjang."],
  ["「深い眠りから始まり、だんだん夢に近づく」という流れをイメージすると、睡眠の構造がつかみやすくなりますよ。", "Jika membayangkan alur dimulai dari tidur dalam lalu perlahan mendekati mimpi, struktur tidur lebih mudah dipahami."],
])}
${choice("4", "成長ホルモンの分泌を促す。", "SALAH", [
  ["成長ホルモンが多く分泌されるのは、ノンレム睡眠の中でも特に深い段階である「徐波（じょは）睡眠」のときです。", "Hormon pertumbuhan banyak dikeluarkan saat tidur gelombang lambat, yaitu tahap yang sangat dalam pada tidur non-REM."],
  ["このホルモンは、子どもの成長を支えるだけでなく、大人にとっても体の修復や免疫機能の回復に欠かせません。", "Hormon ini tidak hanya mendukung pertumbuhan anak, tetapi juga penting bagi orang dewasa untuk perbaikan tubuh dan pemulihan fungsi imun."],
  ["「深い眠りは、体を整える時間」と覚えておくと、ノンレム睡眠の大切さがより実感できますよ。", "Jika mengingat tidur dalam sebagai waktu menata tubuh, pentingnya tidur non-REM akan lebih terasa."],
])}
${choice("5", "深い眠りの状態である。", "SALAH", [
  ["レム睡眠は「浅い眠り」の一種であり、これに対してノンレム睡眠の深い段階は「深睡眠」と呼ばれます。", "Tidur REM adalah salah satu jenis tidur dangkal, sedangkan tahap dalam pada tidur non-REM disebut tidur dalam."],
  ["レム睡眠中は、脳が活発に働いている状態のため、外部の刺激に反応しやすく、目覚めやすいのが特徴です。", "Saat tidur REM, otak aktif bekerja sehingga mudah bereaksi terhadap rangsangan luar dan mudah terbangun."],
])}
${section("Kesimpulan", [
  ["レム睡眠は「浅い眠り」で、記憶の整理を担う時間です。", "Tidur REM adalah tidur dangkal dan merupakan waktu untuk mengatur ingatan."],
  ["一方、ノンレム睡眠は「深い眠り」で、身体や脳の回復を助ける働きがあります。", "Sebaliknya, tidur non-REM adalah tidur dalam dan membantu pemulihan tubuh serta otak."],
  ["このように、それぞれの役割を整理して理解しておくことで、睡眠に関する問題で混乱しにくくなります。", "Dengan menyusun dan memahami peran masing-masing seperti ini, kita tidak mudah bingung dalam soal tentang tidur."],
  ["睡眠のメカニズムは、日常生活にも密接に関わるテーマです。", "Mekanisme tidur adalah tema yang sangat dekat dengan kehidupan sehari-hari."],
  ["眠っている間に何が起きているのかをイメージしながら覚えると、より記憶に定着しやすくなりますよ。", "Jika mengingat sambil membayangkan apa yang terjadi selama tidur, pengetahuan akan lebih mudah melekat."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-028": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「周期性四肢運動障害」です。", "Jawaban yang benar adalah gangguan gerakan tungkai periodik."],
  ["この障害は、睡眠中に脚が無意識にぴくぴくと動くのが特徴です。", "Gangguan ini memiliki ciri kaki bergerak-gerak kecil tanpa sadar saat tidur."],
  ["多くの場合、本人には自覚がなく、その影響は日中の強い眠気や睡眠の質の低下として現れます。", "Dalam banyak kasus, orangnya sendiri tidak sadar, dan dampaknya muncul sebagai rasa kantuk kuat pada siang hari atau penurunan kualitas tidur."],
  ["よく似た症状に「レストレスレッグス症候群（むずむず脚症候群）」がありますが、こちらは入眠前に脚がむずむずして動かしたくなるのが特徴です。", "Ada gejala mirip yaitu restless legs syndrome, tetapi cirinya adalah kaki terasa tidak nyaman sebelum tidur dan ingin digerakkan."],
  ["「いつ・どんな症状が出るか」で区別して覚えておくと、選択肢の判断がしやすくなりますよ。", "Jika mengingat dengan membedakan kapan dan gejala apa yang muncul, pilihan jawaban lebih mudah dinilai."],
])}
${choice("1", "ニコチン摂取", "SALAH", [
  ["ニコチンには覚醒作用があるため、就寝前の摂取は睡眠の質に影響を及ぼす可能性があります。", "Nikotin memiliki efek membangunkan, sehingga konsumsi sebelum tidur dapat memengaruhi kualitas tidur."],
  ["しかし、今回のような睡眠中の下肢の異常運動とは直接の関係がないため、原因としては適切ではありません。", "Namun, ini tidak berhubungan langsung dengan gerakan abnormal tungkai saat tidur seperti kasus ini, sehingga tidak tepat sebagai penyebab."],
])}
${choice("2", "レム睡眠行動障害", "SALAH", [
  ["この障害は、夢を見ているときに暴れるような大きな動きや叫び声などの言動が現れるのが特徴です。", "Gangguan ini berciri munculnya tindakan seperti gerakan besar seolah mengamuk atau berteriak saat bermimpi."],
  ["つまり、レム睡眠中に筋肉の緊張が十分に低下せず、夢の内容を実際の行動として表してしまう状態です。", "Artinya, saat tidur REM, ketegangan otot tidak turun cukup, sehingga isi mimpi muncul sebagai tindakan nyata."],
  ["そのため、Bさんのように「ぴくぴくとした小さな下肢の動き」が見られるケースには当てはまりません。", "Karena itu, ini tidak sesuai dengan kasus seperti Bさん yang menunjukkan gerakan kecil berkedut pada tungkai bawah."],
])}
${choice("3", "レストレスレッグス症候群", "SALAH", [
  ["この障害は、夜寝る前などに脚がむずむずして、動かさずにはいられないような不快感が出るのが特徴です。", "Gangguan ini berciri rasa tidak nyaman seperti kaki gelisah pada malam sebelum tidur, sehingga kaki ingin terus digerakkan."],
  ["そのため、主な症状は「入眠困難」であり、まだ眠りにつく前に起こるものです。", "Karena itu, gejala utamanya adalah sulit mulai tidur dan terjadi sebelum orang benar-benar tidur."],
  ["一方、Bさんのように、すでに入眠後に下肢の動きが見られるケースには当てはまらないため、この選択肢は不適切と判断できます。", "Sebaliknya, kasus seperti Bさん yang menunjukkan gerakan tungkai setelah sudah tertidur tidak sesuai, sehingga pilihan ini dapat dinilai tidak tepat."],
])}
${choice("4", "カフェイン摂取", "SALAH", [
  ["カフェインには覚醒作用があるため、就寝前の摂取は睡眠の質に影響を与える可能性があります。", "Kafein memiliki efek membangunkan, sehingga konsumsi sebelum tidur dapat memengaruhi kualitas tidur."],
  ["しかし、午後に1杯飲んだ程度で、睡眠中に見られるような「下肢のぴくぴくした動き」が引き起こされるとは考えにくく、今回の症状との関連性は薄いと言えます。", "Namun, sulit menganggap satu gelas pada sore hari menyebabkan gerakan tungkai berkedut saat tidur, sehingga hubungannya dengan gejala kali ini lemah."],
])}
${choice("5", "周期性四肢運動障害", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["睡眠中に脚が周期的に動くのが、この障害の特徴です。", "Ciri gangguan ini adalah kaki bergerak secara periodik saat tidur."],
  ["本人には自覚がないことが多く、そのために睡眠が断続的に妨げられ、質の低下や日中の強い眠気につながることがあります。", "Orangnya sendiri sering tidak sadar, sehingga tidur terputus-putus dan dapat menyebabkan penurunan kualitas tidur serta kantuk kuat pada siang hari."],
  ["こうした症状は、Bさんの状況と最もよく一致しており、この選択肢が適切と判断できます。", "Gejala seperti ini paling sesuai dengan kondisi Bさん, sehingga pilihan ini dapat dinilai tepat."],
])}
${section("Kesimpulan", [
  ["「いつ・どんなときに起きている症状か」を見極めることが、正しく選ぶための大切な視点です。", "Menilai kapan dan dalam kondisi apa gejala terjadi adalah sudut pandang penting untuk memilih dengan benar."],
  ["「入眠前の違和感」はレストレスレッグス症候群", "Rasa tidak nyaman sebelum mulai tidur adalah restless legs syndrome."],
  ["「睡眠中の動き」は周期性四肢運動障害", "Gerakan saat tidur adalah gangguan gerakan tungkai periodik."],
  ["このように、症状のタイミングと内容をセットで覚えておくと、選択肢を見極めやすくなりますよ。", "Jika mengingat waktu munculnya gejala dan isi gejalanya sebagai satu paket, pilihan jawaban lebih mudah dibedakan."],
  ["似たような用語に惑わされず、「どの時間帯に、どんな症状が出ているのか」に注目して、丁寧に読み解いていきましょう。", "Jangan tertipu istilah yang mirip; perhatikan pada waktu mana dan gejala apa yang muncul, lalu baca dengan teliti."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-029": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「延髄」です。", "Jawaban yang benar adalah medula oblongata."],
  ["呼吸中枢は延髄に存在します。", "Pusat pernapasan berada di medula oblongata."],
  ["延髄は、心臓の拍動・血圧の調整・嚥下・呼吸など、生命維持に直結する重要な働きを担う中枢です。", "Medula oblongata adalah pusat yang memegang fungsi penting yang langsung berhubungan dengan pemeliharaan kehidupan, seperti detak jantung, pengaturan tekanan darah, menelan, dan bernapas."],
  ["これらはすべて、私たちが意識しなくても常に体内で行われている基本的な機能であり、延髄がそれをコントロールしています。", "Semua itu adalah fungsi dasar yang selalu berlangsung dalam tubuh tanpa kita sadari, dan medula oblongata mengontrolnya."],
])}
${choice("1", "大脳", "SALAH", [
  ["大脳は、思考・記憶・感情・随意運動などを司る中枢です。", "Otak besar adalah pusat yang mengatur berpikir, ingatan, emosi, gerakan sadar, dan sejenisnya."],
  ["つまり、意識的な行動や判断に関わる部分であり、自律的に行われる呼吸の調節には関与していません。", "Dengan kata lain, ini bagian yang berkaitan dengan tindakan dan penilaian sadar, bukan pengaturan napas yang berlangsung otonom."],
])}
${choice("2", "中脳", "SALAH", [
  ["中脳は、主に視覚や聴覚に関する反射、そして運動の調整に関与しています。", "Otak tengah terutama terlibat dalam refleks terkait penglihatan dan pendengaran serta pengaturan gerakan."],
  ["呼吸を調整する働きはありません。", "Otak tengah tidak memiliki fungsi mengatur pernapasan."],
])}
${choice("3", "小脳", "SALAH", [
  ["小脳は、運動のバランスを保つことや、姿勢の安定をサポートする役割を担っています。", "Serebelum berperan menjaga keseimbangan gerakan dan mendukung kestabilan postur."],
  ["しかし、呼吸を調整する中枢は含まれていません。", "Namun, serebelum tidak mencakup pusat yang mengatur pernapasan."],
])}
${choice("4", "延髄", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["延髄には呼吸中枢が存在しており、呼吸のリズムを調整する重要な役割を果たしています。", "Di medula oblongata terdapat pusat pernapasan, dan bagian ini memegang peran penting mengatur ritme napas."],
  ["さらに、心拍数や血圧の調節にも深く関わるなど、まさに生命維持の司令塔といえる存在です。", "Selain itu, medula oblongata sangat terkait dengan pengaturan denyut jantung dan tekanan darah, sehingga dapat disebut pusat komando pemeliharaan kehidupan."],
])}
${choice("5", "脊髄", "SALAH", [
  ["脊髄は、脳からの指令を全身に伝える経路として重要な役割を担っています。", "Sumsum tulang belakang berperan penting sebagai jalur yang menyampaikan perintah dari otak ke seluruh tubuh."],
  ["呼吸中枢そのものは含まれていません。", "Namun, pusat pernapasan itu sendiri tidak berada di sumsum tulang belakang."],
])}
${section("Kesimpulan", [
  ["呼吸や心拍のように、私たちが意識せずに行っている生命活動は、「延髄」が調整しています。", "Aktivitas kehidupan yang kita lakukan tanpa sadar, seperti napas dan denyut jantung, diatur oleh medula oblongata."],
  ["「延髄は、命を守る中枢」というイメージを持つことで、記憶にも定着しやすくなりますよ。", "Jika membayangkan medula oblongata sebagai pusat yang melindungi nyawa, pengetahuan ini lebih mudah melekat."],
  ["もし選択肢の中に「大脳」や「小脳」が含まれていた場合は、それらが「意識的な運動」や「姿勢の調整」に関わる部位であるかどうかを、一度立ち止まって考えてみましょう。", "Jika dalam pilihan ada otak besar atau serebelum, berhentilah sejenak dan pikirkan apakah bagian itu berkaitan dengan gerakan sadar atau pengaturan postur."],
  ["そして、問題文に「呼吸」や「無意識の調整」といったキーワードが出てきたら、まず「延髄」を思い浮かべる習慣をつけておくことが、正解への近道になりますよ。", "Jika dalam soal muncul kata kunci seperti napas atau pengaturan tanpa sadar, biasakan pertama-tama membayangkan medula oblongata; itu jalan dekat menuju jawaban benar."],
], "kaigo-id-card kaigo-id-point")}
`),

  "2025-030": (q) => buildManual(q, `
${section("Penjelasan utama", [
  ["正解は「瞳孔散大・対光反射消失」です。", "Jawaban yang benar adalah pelebaran pupil dan hilangnya refleks cahaya."],
  ["脳の機能が完全に停止した「脳死」の状態では、脳幹がまったく働いていないことが前提となります。", "Pada kondisi mati otak, yaitu fungsi otak berhenti total, syarat dasarnya adalah batang otak sama sekali tidak bekerja."],
  ["その確認方法のひとつが、瞳孔が光に反応しない（対光反射の消失）という現象です。", "Salah satu cara memastikannya adalah fenomena pupil tidak bereaksi terhadap cahaya, yaitu hilangnya refleks cahaya."],
  ["これは、医学的な脳死判定において極めて重要な徴候のひとつとして位置づけられています。", "Ini ditempatkan sebagai salah satu tanda yang sangat penting dalam penentuan mati otak secara medis."],
])}
${choice("1", "呼吸不全", "SALAH", [
  ["呼吸不全は、肺や呼吸筋の機能低下によって起こることが多く、必ずしも脳の機能停止と直結するわけではありません。", "Gagal napas sering terjadi karena penurunan fungsi paru atau otot pernapasan, dan tidak selalu langsung berarti fungsi otak berhenti."],
  ["たしかに、脳幹の障害によって呼吸が止まることはありますが、それだけでは脳死の判定基準にはなりません。", "Memang, gangguan batang otak dapat menghentikan napas, tetapi hal itu saja tidak menjadi kriteria penentuan mati otak."],
])}
${choice("2", "溢流性尿失禁（いつりゅうせいにょうしっきん）", "SALAH", [
  ["この現象は、排尿に関わる神経系の障害や、膀胱の収縮力の低下が原因で起こるものです。", "Fenomena ini terjadi karena gangguan sistem saraf yang berkaitan dengan berkemih atau penurunan kemampuan kontraksi kandung kemih."],
  ["そのため、脳死とは直接的な関係がなく、脳幹機能の停止を示す徴候としては適切ではありません。", "Karena itu, ini tidak berhubungan langsung dengan mati otak dan tidak tepat sebagai tanda berhentinya fungsi batang otak."],
])}
${choice("3", "心停止", "SALAH", [
  ["心臓の停止は、主に循環器系のトラブルによって引き起こされるものです。", "Henti jantung terutama disebabkan oleh masalah sistem sirkulasi."],
  ["これは脳死とはまったく別の概念であり、両者を混同しないよう注意が必要です。", "Ini adalah konsep yang benar-benar berbeda dari mati otak, sehingga perlu hati-hati agar tidak mencampuradukkannya."],
  ["「心臓が止まった＝脳死」ではないという視点を持っておくことが、選択肢を正しく見極めるための鍵になりますよ。", "Memiliki sudut pandang bahwa henti jantung tidak sama dengan mati otak adalah kunci untuk menilai pilihan dengan benar."],
])}
${choice("4", "蠕動運動（ぜんどううんどう）の減弱", "SALAH", [
  ["腸の動きが鈍くなることはありますが、これは主に自律神経の働きによるものです。", "Gerakan usus bisa melemah, tetapi ini terutama disebabkan kerja saraf otonom."],
  ["たとえ腸管の活動が低下していても、脳の機能停止とは直接関係がなく、脳死の判定には用いられません。", "Walaupun aktivitas saluran usus menurun, hal itu tidak berhubungan langsung dengan berhentinya fungsi otak dan tidak digunakan untuk menentukan mati otak."],
])}
${choice("5", "瞳孔散大・対光反射消失", "BENAR", [
  ["正解。", "Ini jawaban benar."],
  ["これは、脳幹機能の完全な消失を示す最も重要なサインのひとつです。", "Ini adalah salah satu tanda paling penting yang menunjukkan hilangnya fungsi batang otak secara lengkap."],
  ["対光反射が消失しているということは、脳が外部からの刺激にまったく反応していない状態を意味しており、医学的な脳死判定において極めて重要な指標とされています。", "Hilangnya refleks cahaya berarti otak sama sekali tidak bereaksi terhadap rangsangan dari luar, dan ini dianggap indikator yang sangat penting dalam penentuan mati otak secara medis."],
])}
${section("Kesimpulan", [
  ["脳死を疑う場面では、瞳孔の大きさと光への反応の有無が、最も重要な観察ポイントとなります。", "Saat mencurigai mati otak, ukuran pupil dan ada tidaknya reaksi terhadap cahaya menjadi poin observasi paling penting."],
  ["医療現場においても、「光を当てて瞳孔が縮むかどうか（対光反射）」を確認することは、脳幹の機能を判断するための基本中の基本です。", "Di lapangan medis pun, memeriksa apakah pupil mengecil saat diberi cahaya atau refleks cahaya adalah dasar paling mendasar untuk menilai fungsi batang otak."],
  ["また、他の選択肢のような「身体機能が低下している」現象と、「脳の活動が完全に停止している」状態とでは、意味がまったく異なります。", "Selain itu, fenomena penurunan fungsi tubuh seperti pilihan lain memiliki arti yang benar-benar berbeda dari kondisi aktivitas otak berhenti total."],
  ["この違いをしっかりと区別しておくことが大切です。", "Penting untuk membedakan perbedaan ini dengan jelas."],
  ["脳幹＝生命維持の最終ラインという視点で選ぶと、迷いにくくなりますよ。", "Jika memilih dengan sudut pandang batang otak sebagai garis terakhir pemeliharaan kehidupan, kita tidak mudah bingung."],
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
